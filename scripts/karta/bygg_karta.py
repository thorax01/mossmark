# Bygger Mossmark_karta_over_varldarna.docx i Thomas standardstil (python-docx).
#
# Använd: python -X utf8 scripts/karta/bygg_karta.py [utfil.docx]
# Kräver att kartbilderna och varldar.json finns i scripts/karta/kartor/
# (skapas av fanga_kartor.js). Se scripts/karta/README.md.
# Ny värld? Lägg till den i ORDNING nedan (id, hur man kommer dit, uppdraget).
import json, os, sys
from PIL import Image
from docx import Document
from docx.enum.section import WD_ORIENT, WD_SECTION
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, Cm, RGBColor, Emu

HAR = os.path.dirname(os.path.abspath(__file__))
KART = os.path.join(HAR, "kartor")
PROJEKT = os.path.dirname(os.path.dirname(HAR))
UT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(PROJEKT, "Mossmark_karta_over_varldarna.docx")
FONT = "Times New Roman"
ACCENT = RGBColor(0xB2, 0x22, 0x22)
D = json.load(open(os.path.join(KART, "varldar.json"), encoding="utf-8"))

doc = Document()

# ---------- Stilar ----------
def satt_font(style, size, bold=False, italic=False, color=None):
    style.font.name = FONT
    style.font.size = Pt(size)
    style.font.bold = bold
    style.font.italic = italic
    if color is not None:
        style.font.color.rgb = color
    rpr = style.element.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts"); rpr.append(rfonts)
    for a in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
        rfonts.set(qn(a), FONT)
    for a in ("w:asciiTheme", "w:hAnsiTheme", "w:cstheme", "w:eastAsiaTheme"):
        if rfonts.get(qn(a)) is not None:
            del rfonts.attrib[qn(a)]

normal = doc.styles["Normal"]
satt_font(normal, 12)
normal.paragraph_format.space_after = Pt(6)
normal.paragraph_format.line_spacing = 1.15
lang = OxmlElement("w:lang"); lang.set(qn("w:val"), "sv-SE"); normal.element.get_or_add_rPr().append(lang)

for namn, size, bold, italic, color, fore, efter in [
    ("Title", 20, True, False, ACCENT, 0, 12),
    ("Heading 1", 16, True, False, ACCENT, 18, 6),
    ("Heading 2", 14, True, False, ACCENT, 12, 6),
    ("Heading 3", 12, True, True, RGBColor(0, 0, 0), 10, 4),
]:
    st = doc.styles[namn]
    satt_font(st, size, bold, italic, color)
    st.paragraph_format.space_before = Pt(fore)
    st.paragraph_format.space_after = Pt(efter)
    st.paragraph_format.keep_with_next = True
    if namn == "Title":
        # Ta bort Words blå linje under titeln
        ppr = st.element.get_or_add_pPr()
        for b in ppr.findall(qn("w:pBdr")):
            ppr.remove(b)

# ---------- Sidor ----------
def a4(section, liggande=False):
    if liggande:
        section.orientation = WD_ORIENT.LANDSCAPE
        section.page_width, section.page_height = Cm(29.7), Cm(21.0)
    else:
        section.orientation = WD_ORIENT.PORTRAIT
        section.page_width, section.page_height = Cm(21.0), Cm(29.7)
    for m in ("top_margin", "bottom_margin", "left_margin", "right_margin"):
        setattr(section, m, Cm(2.54))

def sidnummer(section):
    p = section.footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for typ, text in (("begin", None), (None, " PAGE "), ("end", None)):
        r = p.add_run()
        if typ:
            f = OxmlElement("w:fldChar"); f.set(qn("w:fldCharType"), typ); r._r.append(f)
        else:
            t = OxmlElement("w:instrText"); t.set(qn("xml:space"), "preserve"); t.text = text; r._r.append(t)

a4(doc.sections[0])
sidnummer(doc.sections[0])

# ---------- Hjälpfunktioner ----------
def p(*delar):
    para = doc.add_paragraph()
    for d in delar:
        if isinstance(d, tuple):
            r = para.add_run(d[0]); r.bold = "b" in d[1]; r.italic = "i" in d[1]
        else:
            para.add_run(d)
    return para

def punkt(text, fet=None):
    para = doc.add_paragraph(style="List Bullet")
    if fet:
        para.add_run(fet).bold = True
    para.add_run(text)
    return para

def nummer(text):
    return doc.add_paragraph(text, style="List Number")

def ramar(tabell):
    tbl = tabell._tbl
    tblPr = tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for kant in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement("w:" + kant)
        e.set(qn("w:val"), "single"); e.set(qn("w:sz"), "4"); e.set(qn("w:space"), "0"); e.set(qn("w:color"), "A6A6A6")
        b.append(e)
    tblPr.append(b)

def skugga(cell, fill="F2F2F2"):
    tcPr = cell._tc.get_or_add_tcPr()
    s = OxmlElement("w:shd"); s.set(qn("w:val"), "clear"); s.set(qn("w:color"), "auto"); s.set(qn("w:fill"), fill)
    tcPr.append(s)

def tabell(rubriker, rader, bredder_cm):
    t = doc.add_table(rows=1, cols=len(rubriker))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    ramar(t)
    for i, r in enumerate(rubriker):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(r); run.bold = True
        skugga(c)
    for rad in rader:
        cells = t.add_row().cells
        for i, v in enumerate(rad):
            cells[i].text = ""
            para = cells[i].paragraphs[0]
            if isinstance(v, tuple):
                para.add_run(v[0]).bold = True
            else:
                para.add_run(v)
    for rad in t.rows:
        for i, w in enumerate(bredder_cm):
            rad.cells[i].width = Cm(w)
        for c in rad.cells:
            for para in c.paragraphs:
                para.paragraph_format.space_after = Pt(2)
                para.paragraph_format.line_spacing = 1.0
    # Upprepa rubrikraden på nya sidor
    trPr = t.rows[0]._tr.get_or_add_trPr()
    h = OxmlElement("w:tblHeader"); h.set(qn("w:val"), "true"); trPr.append(h)
    doc.add_paragraph()
    return t

def ny_sektion(liggande):
    s = doc.add_section(WD_SECTION.NEW_PAGE)
    a4(s, liggande)
    return s

def kartbild(fil, max_b_cm, max_h_cm):
    with Image.open(fil) as im:
        w, h = im.size
    skala = min(max_b_cm / w, max_h_cm / h)
    para = doc.add_paragraph()
    para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    para.paragraph_format.space_after = Pt(0)
    para.add_run().add_picture(fil, width=Cm(w * skala))

# ---------- Innehåll ----------
ORDNING = [
    ("mossmarken", "Här börjar äventyret.", "Tänd Ljuskristallen i Stenringen igen."),
    ("skymningsskogen", "Portalen i Ljusets tempel (Mossmarken), när Ljuskristallen lyser.", "Laga Månljuset av tre månskärvor och tänd månen på Månhöjden."),
    ("frostfjallet", "Portalen på Månhöjden (Skymningsskogen), när månen lyser.", "Hämta kläppen och ring i Vårklockan på Klocktoppen."),
    ("solkusten", "Portalen på Klocktoppen (Frostfjället), när Vårklockan har ringt.", "Ta tillbaka Solstenen från Kung Klo och tänd fyren."),
    ("underjorden", "Trappan i Ljusets tempel (Mossmarken), när alla fyra världar lyser.", "Besegra Mörkerhjärtat i Hjärtkammaren – spelets sista strid."),
    ("djupgruvan", "Brunnen i Gläntan (Mossmarken).", "Hitta rätt väg genom gruvgångarna till Pärlstranden – och res till månen."),
    ("slottet", "Slottsvägen öster om Stenringen (Mossmarken).", "Bryt två sigill, besegra häxan Grumla och befria prinsessan Linnea."),
    ("bubbellabbet", "Portalen i Alkemistens kammare (Silverslottet), när man har klarat alkemistens frågesport.", "Hjälp atomerna bilda vatten och koldioxid, slå sönder Jättemolekylen och besegra Professor Galenius med syra."),
    ("molnriket", "Portalen i Tornkammaren (Silverslottet), när prinsessan är fri.", "Ta tillbaka Regnbågsstenen från Stormfågeln Åskar och få Vindharpan att spela."),
    ("hagringsoknen", "Portalen på Fyrudden (Solkusten), när fyren är tänd.", "Ta tillbaka Källdroppen från Skorpionkungen Stick och väck källan i Oasen."),
    ("tonstaden", "Portalen i Sånglunden (Mossmarken), när Ljuskristallen lyser.", "Hitta rockbandets ackord och punkbandets toner, ta Cellons stråke och ge den till det coolaste punkbandet."),
    ("nordpolen", "Portalen i Portalkrönets hörn (Frostfjället), när Vårklockan har ringt.", "Hitta nyckeln i igloorna, besegra Iskungen Kylvald med eld och tänd norrskenet igen."),
    ("kaktusdalen", "Portalen i Dynerna (Hägringsöknen), när källan porlar.", "Valla hem tre kor, få sheriffens nyckel och besegra Svarte Sam med tomma flaskor."),
    ("havsdjupet", "Portalen på stranden i Fiskeläget (Solkusten), när fyren är tänd.", "Rädda sjöjungfrurna Marina, Coralie och Naia, skjut ut kraftsnäckorna och besegra Kung Neptun."),
    ("pyttelandet", "Den röda svampen vid Näckrosdammen (Mossmarken), när Ljuskristallen lyser.", "Bli pytteliten, rädda nyckelpigorna Prickan, Fläckan och Lilla Röd och lura Spindeldrottningen in i hennes egna nät."),
    ("djungeltemplet", "Lianportalen i Dimträsket (Skymningsskogen), när månen lyser.", "Rädda papegojungarna Kiwi, Mango och Papaya, vrid speglarna och led solljuset till Jaguarstatyn Ixa."),
    ("dinosauriedalen", "Fossilet på Pärlstranden (Djupgruvan).", "Knuffa tillbaka tre dinosaurieägg till sina bon och lura Kung Tyrannus att rusa in i stenpelarna."),
    ("rymdbasen", "Portalen på Månens baksida (Djupgruvan, via raketen).", "Ge robotarna Bip, Bop och Bzzt ström igen och tryck in sladdarna som stänger av Zirkonias sköld."),
    ("godisriket", "Pepparkakshuset i Molnträdgården (Molnriket), när harpan klingar.", "Rädda pepparkaksbarnen Pelle, Pia och Putte och frys Gelégiganten med slangbellan."),
    ("leksaksaffaren", "Skyltfönstret på Stora torget (Tonstaden), när punkbandet spelar.", "Rädda Nalle Brumma, Dockan Dora och Trähästen Tage och vrid ner fjädern på Gubben i lådan."),
    ("vikingafjorden", "Vikingaskeppet i Krabbviken (Solkusten), när fyren är tänd.", "Hämta hem fåren Ulla, Bä och Molly och ring i skeppsklockorna så att Sjöormen dyker upp där du vill."),
    ("klocktornet", "Stadsklockan på Borggården (Silverslottet), när prinsessan är fri.", "Rädda gökarna Kuku, Tick och Tack och stoppa tiden med tidsspaken när Urverksugglan dyker."),
    ("sjorovaron", "Skattkartan på Strandkanten (Solkusten), när fyren är tänd.", "Rädda papegojorna Polly, Kalle och Rosa och fäll Kapten Krokigs master med kanonen."),
    ("cirkusen", "Cirkustältet i Punkkvarteret (Tonstaden), när punkbandet spelar.", "Rädda lejonet Leo, sjöelefanten Selma och clownen Bubbel och hitta den riktiga Trollkarlen Hokus – den med skugga."),
    ("spokslottet", "Spökporten i Svampdungen (Skymningsskogen), när månen lyser.", "Rädda spökvalparna Puff, Svisch och Bu och fånga Greve Gnissel med spöklyktans ljus."),
    ("bondgarden", "Ladugårdsdörren i Hagen (Mossmarken), när Ljuskristallen lyser.", "Rädda kycklingarna Pip, Pippi och Kvitt och smyg dig på Räven Rufus bakifrån."),
    ("bokstavslandet", "Sagoboken i Biblioteket (Silverslottet), när prinsessan är fri.", "Stava SOL och KATT för att rädda bokstäverna A, B och C, och skräm Bläckplumpen med ordet TVÅL."),
    ("planetresan", "Teleskopet i Observatoriet (Skymningsskogen), när månen lyser.", "Rädda stjärnungarna Glimt, Blink och Tindra och knuffa planeter i vägen för Kometen Kaos."),
    ("jattebonan", "Bönstjälken i Backen (Mossmarken), när Ljuskristallen lyser.", "Vattna fröna så att bönrankor växer till broar, rädda guldhönorna och sjung Jätten Bullerbom till sömns."),
    ("drakon", "Drakägget i Kanjonen (Kaktusdalen), när Svarte Sam är besegrad.", "Rädda drakungarna Flamma, Glöd och Gnista och vrid fläktarna så att Sotdraken får sin egen rök i näsan."),
    ("arstidsdalen", "Lövträdet i Gläntan (Mossmarken), när Ljuskristallen lyser.", "Byt årstid med spaken: is på vintern, näckrosor på sommaren och nakna lövväggar på hösten. Vinterkungen smälter när det blir sommar."),
    ("sifferlandet", "Räkneboken på Ordtorget (Bokstavslandet), när Bläckplumpen är besegrad.", "Knuffa sifferklossar så att talen stämmer och rädda Ett, Två och Tre. Räknetrollet Krångel blir yr av rätt svar."),
    ("robotverkstaden", "Skruvlådan i Hallen (Rymdbasen), när Zirkonia är besegrad.", "Vrid pilarna så att roboten går rätt väg, rädda robotvalparna och led roboten rakt in i Kugghjulet Gnissla."),
    ("moderkortet", "Datorlådan i Verkstaden (Robotverkstaden), när Gnissla är besegrad.", "Koppla in strömmen, kyl processorn, tänd grafikkortets pixlar och hjälp hårddisken att minnas. Tryck på spärren under minnesplatsen där RAMona sitter så hoppar hon ur."),
    ("grodtrasket", "Näckrosen i Lyktbyn (Skymningsskogen), när månen lyser.", "Spring över näckrosblad som sjunker, rädda grodynglen och få Krokodilen Klabbe att plumsa i."),
    ("fargfabriken", "Färgburken i Labbhallen (Bubbellabbet), när Professor Galenius är besegrad.", "Blanda färger så att portarna öppnas, rädda färgklickarna och måla Gråmannen i den färg han inte tål."),
    ("postkontoret", "Brevlådan på Notplatsen (Tonstaden), när punkbandet spelar.", "Sortera paket, åk rullband och vänd dem med spaken, så att Paketmonstret får sina egna paket tillbaka."),
    ("pussellandet", "Pusselbiten på Klossavdelningen (Leksaksaffären), när Gubben i Lådan är besegrad.", "Vrid rören så att vattnet når fontänerna och rädda pusselbitarna. Pusselmästaren blir yr av en dusch."),
    ("bikupan", "Bikupan i Äppelgården (Bondgården), när Räven Rufus är besegrad.", "Bär pollen till knopparna så att blommor växer över hålen. Getingdrottningen fastnar i honungen."),
    ("ballongfarden", "Luftballongen vid Regnbågsbrunnen (Molnriket), när harpan klingar.", "Vrid fläktarna och flyg luftballong mellan öarna. Krocka med Vindhäxan Virvla så att hon tumlar ner."),
    ("hacklabyrinten", "Rosenbågen på Borggården (Silverslottet), när prinsessan är fri.", "Spakar byter vilka häckar som står uppe. Häcktrollet rusar in i häcken som reser sig framför honom."),
    ("faraonernasdal", "Portalen i Oasens hörn (Hägringsöknen), när källan porlar.", "Ta dig in i den stora pyramiden, besegra Mumiefaraon Grymhotep och hitta Kleopatras rubin."),
]
saknas = [v for v in D if v not in [o[0] for o in ORDNING]]
if saknas:
    sys.exit("Lägg till dessa världar i ORDNING först: " + ", ".join(saknas))
ANTAL = ["noll", "en", "två", "tre", "fyra", "fem", "sex", "sju", "åtta", "nio", "tio", "elva", "tolv"]

doc.add_paragraph("Mossmark – karta över världarna", style="Title")
p("Här är alla " + (ANTAL[len(ORDNING)] if len(ORDNING) < len(ANTAL) else str(len(ORDNING))) + " världar i Mossmark som stora kartor, så att du kan följa äventyret utan att behöva kisa på telefonen. "
  "Kartorna är bilder direkt ur spelet, med varje rum ritat precis som det ser ut när man kommer dit första gången.")

doc.add_heading("Så läser du kartorna", level=1)
punkt("Varje ruta på kartan är ett rum, med rummets namn i hörnet.")
punkt("Rum som ligger bredvid varandra hänger ihop: går du ut genom kanten i ett rum kommer du in i rummet bredvid.")
punkt("Längst ner står de rum som man når genom en dörr, en trappa eller en grotta: hus, grottor och gömda platser.")
punkt("Gömda platser (hemliga rum) är märkta i tabellerna. Ofta ligger de bakom ett taggsnår eller en sprucken klippa.")
punkt("Kistor, stjärnblommor, figurer och bossar syns på kartan där de finns innan man har hittat dem.")

doc.add_heading("Världarna i spelordning", level=1)
p("De fem första världarna är huvudäventyret. Resten är extra världar som man kan besöka när man vill – fast de flesta öppnas först när man har klarat en viss värld.")
tabell(["", "Värld", "Hur man kommer dit", "Uppdraget"],
       [(str(i + 1), (D[v]["namn"],), dit, mal) for i, (v, dit, mal) in enumerate(ORDNING)],
       [0.9, 3.8, 5.3, 5.9])

for vid, dit, mal in ORDNING:
    v = D[vid]
    ny_sektion(False)
    doc.add_heading(v["namn"], level=1)
    if v["intro"]:
        q = doc.add_paragraph()
        q.paragraph_format.left_indent = Cm(1)
        q.add_run(" ".join(v["intro"])).italic = True
    p(("Så kommer du hit: ", "b"), dit)
    p(("Uppdraget: ", "b"), mal)
    steg = v["ledtradar"][:-1] if len(v["ledtradar"]) > 1 else v["ledtradar"]
    if steg:
        doc.add_heading("Ledtrådar från spelet", level=2)
        p("Samma ledtrådar som 💡-knappen i menyn ger, en i taget när man har fastnat:")
        for s in steg:
            punkt(s)

    doc.add_heading("Rummen", level=2)
    rader = []
    ordnade = sorted(v["rum"], key=lambda r: (r["plats"] is None, (r["plats"] or [0, 0])[1], (r["plats"] or [0, 0])[0]))
    for r in ordnade:
        if vid == "djupgruvan" and r["namn"] == "Gruvgångarna" and any(x[0] == ("Gruvgångarna",) for x in rader):
            continue
        delar = []
        if r["boss"]: delar.append("Boss: " + ", ".join(r["boss"]))
        if r["npc"]: delar.append("Här bor: " + ", ".join(dict.fromkeys(r["npc"])))
        if r["gator"]: delar.append("Gåta: " + ", ".join(r["gator"]))
        saker = []
        if r["kistor"]: saker.append(f"{r['kistor']} " + ("kista" if r["kistor"] == 1 else "kistor"))
        if r["hjartan"]: saker.append(f"{r['hjartan']} hjärtbehållare")
        if r["blommor"]: saker.append(f"{r['blommor']} stjärnblomma" if r["blommor"] == 1 else f"{r['blommor']} stjärnblommor")
        if saker: delar.append("Att hitta: " + ", ".join(saker))
        if vid == "djupgruvan" and r["namn"] == "Gruvgångarna":
            delar.append("Fyra gångar som ser likadana ut. Följ rälsen!")
        namn = r["namn"] + (" (hemligt rum)" if r["hemlig"] else "")
        rader.append(((namn,), ". ".join(delar) + "." if delar else "Ett lugnt ställe att gå igenom."))
    tabell(["Rum", "Vad som finns där"], rader, [4.6, 11.3])

    if v["hemligheter"]:
        doc.add_heading("Hemliga rum", level=2)
        for h in v["hemligheter"]:
            punkt(" " + h["ledtrad"], fet=h["namn"] + ":")

    # Kartsidan: liggande A4
    ny_sektion(True)
    doc.add_heading("Karta: " + v["namn"], level=2)
    kartbild(os.path.join(KART, vid + ".jpg"), 24.6, 14.4)

doc.save(UT)
print("sparad", UT)
