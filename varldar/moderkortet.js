// Moderkortet – i datorlådan i Verkstaden (Robotverkstaden), när Gnissla är besegrad.
//
// Man krymper och susar in genom en USB-port. Minnesdrottningen RAMona och hennes elaka ramminnen
// har tagit över moderkortet: processorn är överhettad, grafikkortet är svart och hårddisken
// Harry har tappat sitt viktigaste datablock. Allt som finns på ett riktigt moderkort är med:
// processorsockel, kylfläns och CPU-fläkt, minnesplatser, PCIe-plats med grafikkort, kretsbrygga
// (chipset), spänningsregulatorer, kondensatorer, BIOS-krets, CMOS-batteri, SATA-uttag, M.2-plats
// med SSD, 24-polig strömkontakt, nätaggregat, I/O-panel med USB, och kablar överallt.
//
// Nya tecken i kartan:
//   ä  kretskort (golv)          ö  rad av svarta kretsar (vägg)     Ä  kondensator
//   Å  kylfläns                  $  kabelhärva                       Ö  minnesplats (lodrät)
//   ]  PCIe-plats (vågrät)       ?  vitt uttag (platta för 24-poliga kontakten och datablocket)
// Nya saker:
//   "sparr": spärren i änden av en minnesplats (vak = index i bossens platser). RAMona är en "haxa"
//   med sparrar: true – tryck på spärren under platsen där hon sitter så hoppar hon ur och blir yr.
//   "ror", "kalla" och "rormal" med el: true är kopparbanor med ström i stället för vattenrör.
// Elaka: ramminnen, dammtussar och gnistor. Snälla: hårddiskar, SSD:n, kretsarna och fläktarna.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.moderkortet = {
  ledtradar: [
    { inte: "stromPa", text: "I Strömkontakten (öster om I/O-panelen): knuffa den stora 24-poliga kontakten in i det vita uttaget. Då får moderkortet ström." },
    { inte: "cpuKyld", text: "Gå genom Kretsbryggan österut till Spänningsregulatorerna och sedan norrut till Processorsockeln. Vrid kopparbanorna så att strömmen når CPU-fläkten." },
    { inte: "gretaTand", text: "I Grafikkortsplatsen (väster om Kretsbryggan): skjut eller slå på den röda, gröna och blå pixeln innan de slocknar." },
    { inte: "harryRaddad", text: "I SATA-hamnen (väster om I/O-panelen) leder en öppning i västra väggen in i Hårddisken. Knuffa datablocket till det vita uttaget." },
    { inte: "ramonaBesegrad", text: "Porten norr om Kretsbryggan är öppen. I Minnesbanken: tryck på spärren under minnesplatsen där RAMona sitter – då hoppar hon ur!" },
    { text: "Moderkortet surrar som det ska igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Moderkortet",
  start: { rum: "iopanelen", x: 7.5, y: 7.4, riktning: "upp" },
  vakna: { rum: "iopanelen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på det varma kretskortet.", "Ljudkretsen Lalla: \"Pling-plong! Du startade om. Det gör datorer också ibland!\""],
  intro: [
    "Du kliver fram till datorlådan – och plötsligt krymper du och susar in genom en USB-port!",
    "Runt omkring dig ligger ett jättelikt kretskort med kopparvägar, kondensatorer och svarta kretsar.",
    "Långt borta hörs ett elakt fnitter: \"Hihi! Snart har jag glömt bort hela datorn. RAM-RAM-RAM!\""
  ],
  farger: {},
  flugFlagga: "ramonaBesegrad",
  resa: { rum: "iopanelen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "cmosfacket", namn: "CMOS-facket", ledtrad: "I BIOS-hörnans norra vägg har en krets fått en spricka. Skjut på den!" }
  ],
  musik: "dator",
  golv: "ä",

  rum: {
    iopanelen: {
      namn: "I/O-panelen",
      plats: [1, 2],
      karta: [
        "öööööööääööööööö",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öääääääääääääääö",
        "öääÅÅääääääÅÅääö",
        "ääääääääääääääää",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööööööööööö"
      ],
      saker: [
        { typ: "portal", figur: "usbport", x: 7.5, y: 9, vaken: true, till: { varld: "robotverkstaden", rum: "verkstaden", x: 13, y: 9.4, riktning: "ner", namn: "Robotverkstaden (Verkstaden)" } },
        { typ: "dekor", figur: "usbport", byt: { b: "r" }, x: 3, y: 9, text: ["Ett HDMI-uttag. Härifrån går bilden ut till skärmen."] },
        { typ: "dekor", figur: "usbport", byt: { b: "y" }, x: 12, y: 9, text: ["Ett nätverksuttag. Genom det pratar datorn med internet – med små blinkande ljus."] },
        { typ: "npc", namn: "Nätverkskretsen Nella", figur: "krets", byt: { E: "b" }, x: 4, y: 2, prat: [
          { om: "ramonaBesegrad", rader: ["Bip-bip! Nu skickar jag paket över internet igen. Tusentals i sekunden!"] },
          { rader: [
            "Hej! Jag är nätverkskretsen. Du har kommit in genom en USB-port på I/O-panelen.",
            "I/O betyder in och ut. Här sitter alla uttag på datorns baksida: USB, bild, ljud och nätverk.",
            "Men RAMona och hennes ramminnen har tagit över moderkortet! Prata med Kretsen Klara i Kretsbryggan, norrut."
          ] }
        ] },
        { typ: "npc", namn: "Ljudkretsen Lalla", figur: "krets", byt: { E: "p" }, x: 11, y: 2, prat: [
          { om: "ramonaBesegrad", rader: ["Pling-plong-pling! Hör du? Nu spelar högtalarna igen!"] },
          { rader: [
            "Pling-plong! Jag är ljudkretsen. Jag gör om ettor och nollor till musik och ljud.",
            "Ett moderkort är som en stad: alla delar sitter på det, och kopparbanorna är vägarna mellan dem.",
            "Strömmen kommer in i Strömkontakten, österut. Utan ström fungerar ingenting!"
          ] }
        ] },
        { typ: "bagge", figur: "dammtuss", fart: 0.4, poang: 10, x: 10, y: 7 }
      ]
    },

    kretsbryggan: {
      namn: "Kretsbryggan",
      plats: [1, 1],
      grind: ["cpuKyld", "gretaTand", "harryRaddad"],
      karta: [
        "öööööööGGööööööö",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öääääÅÅÅÅÅÅääääö",
        "öääääÅÅÅÅÅÅääääö",
        "ääääääääääääääää",
        "öääääääääääääääö",
        "öä$$ääääääää$$äö",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öööööööääööööööö"
      ],
      saker: [
        { typ: "npc", namn: "Kretsen Klara", figur: "krets", byt: { E: "G" }, x: 10, y: 6, prat: [
          { om: "ramonaBesegrad", rader: ["Nu går all trafik som den ska igen. Tack, lilla vän!"] },
          { omAlla: ["cpuKyld", "gretaTand", "harryRaddad"], rader: [
            "Processorn, grafikkortet och hårddisken fungerar! Porten norrut till Minnesbanken är öppen.",
            "RAMona sitter i en av minnesplatserna. Varje plats har en spärr i nedre änden.",
            "Tryck på spärren under just den plats där hon sitter, så hoppar hon ur! Så tar man ut ett riktigt ramminne också."
          ] },
          { rader: [
            "Hej! Jag är kretsbryggan – en chipset. Jag dirigerar trafiken mellan alla delar på moderkortet.",
            "Minnesdrottningen RAMona har ställt till allt. Tre vänner behöver hjälp:",
            "Processorn Cesar är överhettad – men först behöver moderkortet ström, från Strömkontakten i sydöst.",
            "Grafikkortet Greta i väster har slocknat, och hårddisken Harry i SATA-hamnen har tappat sitt viktigaste datablock.",
            "När alla tre fungerar öppnas porten norrut till Minnesbanken, där RAMona bor."
          ] }
        ] },
        { typ: "npc", namn: "Kondensatorn Konrad", figur: "kondensator", x: 4, y: 6, prat: [
          { rader: [
            "Tjenare! Jag är en kondensator. Vi står i långa rader över hela moderkortet.",
            "Vi sparar lite ström, som små burkar, och jämnar ut den så att den blir lugn och stadig.",
            "Ramminnena tycker att jag är tråkig. Men utan mig skulle datorn hicka hela tiden!"
          ] }
        ] },
        { typ: "bagge", figur: "ram", fart: 0.5, poang: 15, x: 3, y: 8 },
        { typ: "bagge", figur: "ram", fart: 0.5, poang: 15, x: 12, y: 1 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_kretsbryggan" }
      ]
    },

    stromkontakten: {
      namn: "Strömkontakten",
      plats: [2, 2],
      platta: "stromPa",
      plattTecken: "?",
      plattaText: [
        "KLICK! Den stora kontakten snäpper fast i uttaget.",
        "Det surrar till i hela moderkortet. Små lampor tänds överallt – nu finns det ström!",
        "Grinden till Spänningsregulatorerna, öster om Kretsbryggan, glider upp."
      ],
      dorrar: [{ x: 15, y: 5, till: { rum: "natagget", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "öööööööööööööööö",
        "öäääääää?ääääääö",
        "öäÄäääääääääÄääö",
        "öääääääääääääääö",
        "öä$$ääääääää$$äö",
        "äääääääääääääääO",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öääääääääääääääö",
        "öööööööööööööööö"
      ],
      saker: [
        { typ: "sten", figur: "kontakt24", x: 8, y: 7 },
        { typ: "npc", namn: "Kabeln Kalle", figur: "stromkontakt", x: 3, y: 7, prat: [
          { om: "stromPa", rader: ["Ström, ström, härliga ström! Nu kan resten av moderkortet vakna."] },
          { rader: [
            "Hallå där! Jag är en kabel från nätaggregatet. Ramminnena drog ut den stora kontakten!",
            "Det är den 24-poliga kontakten – den ger ström till hela moderkortet.",
            "Knuffa in den i det vita uttaget längst upp. Gå in i den och håll kvar, så flyttar den sig."
          ] }
        ] },
        { typ: "bagge", figur: "gnista", fart: 0.6, poang: 15, x: 12, y: 7 },
        { typ: "guld", x: 1, y: 9, varde: 50, flagga: "stromGuld" }
      ]
    },

    natagget: {
      namn: "Nätaggregatet",
      inne: true,
      morker: 0.25,
      karta: [
        "öööööööööööööööö",
        "öääääääääääääääö",
        "öäÅÅääääääääÅÅäö",
        "öäÅÅääääääääÅÅäö",
        "öääääääääääääääö",
        "öä$$$ääääää$$$äö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööOOööööööö"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "stromkontakten", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "dekor", figur: "chassiflakt_1", anim: ["chassiflakt_1", "chassiflakt_2", "chassiflakt_3"], animFart: 4, stor: true, x: 7, y: 1,
          text: ["Nätaggregatets stora fläkt. Den blåser ut den varma luften så att ingenting blir för hett."] },
        { typ: "npc", namn: "Fläkten Fläktis", figur: "chassiflakt_1", anim: ["chassiflakt_1", "chassiflakt_2", "chassiflakt_3"], animFart: 5, x: 4, y: 7, prat: [
          { rader: [
            "Vrrrrr! Hej! Jag är en fläkt. Vi suger in sval luft framtill och blåser ut varm luft baktill.",
            "Det här är nätaggregatet. Ur väggen kommer 230 volt växelström – det är alldeles för mycket för en dator!",
            "Nätaggregatet gör om den till låga, jämna spänningar: 12 volt, 5 volt och 3,3 volt. Vrrrr!"
          ] }
        ] },
        { typ: "kista", x: 12, y: 8, flagga: "kistaNatagg", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är alldeles varm av all ström."] },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_natagget" },
        { typ: "bagge", figur: "dammtuss", fart: 0.4, poang: 10, x: 10, y: 4 }
      ]
    },

    spanningen: {
      namn: "Spänningsregulatorerna",
      plats: [2, 1],
      grind: "stromPa",
      karta: [
        "öööööööääööööööö",
        "öääääääääääääääö",
        "öäÅÅÅääääääÅÅÅäö",
        "öäÄÄÄääääääÄÄÄäö",
        "öääääääääääääääö",
        "Gääääääääääääääö",
        "öääääääääääääääö",
        "öäÄÄäää$$äääÄÄäö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööööööööööö"
      ],
      saker: [
        { typ: "npc", namn: "Spolen Sigge", figur: "spole", x: 7.5, y: 4, prat: [
          { om: "cpuKyld", rader: ["Brumm! Processorn får precis lagom med ström nu. Inte för mycket, inte för lite."] },
          { rader: [
            "Brummm! Vi är spänningsregulatorer – spolar, kondensatorer och små kretsar som jobbar ihop.",
            "Processorn vill inte ha 12 volt. Den vill bara ha ungefär 1 volt! Vi gör om strömmen så att den passar.",
            "Processorn Cesar sitter norrut. Han är alldeles överhettad, för hans fläkt har ingen ström!"
          ] }
        ] },
        { typ: "bagge", figur: "gnista", fart: 0.6, poang: 15, x: 3, y: 5 },
        { typ: "bagge", figur: "gnista", fart: 0.6, poang: 15, x: 12, y: 8 },
        { typ: "bagge", figur: "ram", fart: 0.5, poang: 15, x: 11, y: 5 },
        { typ: "kista", x: 14, y: 9, flagga: "kistaSpanning", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den brummar svagt, precis som spolarna."] },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_spanningen" }
      ]
    },

    processorsockeln: {
      namn: "Processorsockeln",
      plats: [2, 0],
      karta: [
        "öööööööööööööööö",
        "öääääÅÅääÅÅääääö",
        "öäÄääÅÅääÅÅääÄäö",
        "öääääÅÅääÅÅääääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öääääääääääääÄäö",
        "öääääääääääääääö",
        "öööööööääööööööö"
      ],
      saker: [
        { typ: "npc", namn: "Processorn Cesar", figur: "cpu", byt: { L: "o", e: "r", w: "y" }, stor: true, x: 7, y: 1.4, inte: "cpuKyld", prat: [
          { rader: [
            "Puh... puh... Jag är processorn, datorns hjärna. Och jag är så... VARM! Nittiofyra grader!",
            "Jag räknar miljarder uträkningar varje sekund. Då blir man het, och min fläkt har ingen ström.",
            "Vrid kopparbanorna på golvet så att strömmen från fläktkontakten når fram till fläkten nedanför mig!"
          ] }
        ] },
        { typ: "npc", namn: "Processorn Cesar", figur: "cpu", stor: true, x: 7, y: 1.4, om: "cpuKyld", prat: [
          { om: "ramonaBesegrad", rader: ["Nu räknar jag i full fart igen: 3 miljarder svängningar i sekunden. Det kallas 3 gigahertz!"] },
          { satt: "cesarTack", inte: "cesarTack", poang: 100, rader: [
            "Ahhh, vilken skön bris! Nu är jag sval igen. Tack!",
            "Under mig sitter en kylfläns av metall som leder bort värmen, och fläkten blåser bort den.",
            "RAMona tror att hon är viktigast. Men utan mig finns det ingen som räknar – och utan hårddisken ingen som minns."
          ] },
          { rader: ["Kylflänsen, fläkten och lite kylpasta – det är allt en processor behöver för att må bra."] }
        ] },
        { typ: "rormal", el: true, figur: "chassiflakt_1", anim: ["chassiflakt_1", "chassiflakt_2", "chassiflakt_3"], x: 8, y: 4, flagga: "cpuKyld",
          prat: ["CPU-fläkten. Den står helt stilla – den behöver ström."],
          text: ["Vrrrrrr! CPU-fläkten börjar snurra!", "Sval luft blåser över kylflänsen, och Processorn Cesar slutar glöda."] },
        { typ: "kalla", el: true, figur: "stromkontakt", rikt: "hoger", x: 2, y: 8, namn: "Fläktkontakten",
          text: ["Det står CPU_FAN på kontakten. Härifrån ska fläkten få sin ström."] },
        { typ: "ror", el: true, form: "rak", x: 3, y: 8, rot: 1 },
        { typ: "ror", el: true, form: "horn", x: 4, y: 8, rot: 0 },
        { typ: "ror", el: true, form: "rak", x: 4, y: 7, rot: 0 },
        { typ: "ror", el: true, form: "horn", x: 4, y: 6, rot: 3 },
        { typ: "ror", el: true, form: "rak", x: 5, y: 6, rot: 0, last: true },
        { typ: "ror", el: true, form: "t", x: 6, y: 6, rot: 1 },
        { typ: "ror", el: true, form: "rak", x: 7, y: 6, rot: 1 },
        { typ: "ror", el: true, form: "horn", x: 8, y: 6, rot: 1 },
        { typ: "ror", el: true, form: "rak", x: 8, y: 5, rot: 0 },
        { typ: "bagge", figur: "gnista", fart: 0.6, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 14, y: 9, varde: 50, om: "cpuKyld", flagga: "cpuGuld" }
      ]
    },

    grafikkortet: {
      namn: "Grafikkortsplatsen",
      plats: [0, 1],
      malen: { flagga: "gretaTand", tid: 500, text: [
        "Röd, grön och blå lyser på en gång – och tillsammans blir de vitt!",
        "Grafikkortet Greta blinkar till. Hennes fläktar börjar snurra och hennes lampor lyser i alla färger."
      ] },
      karta: [
        "öööööööääööööööö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öä]]]]]]]]]]]]äö",
        "öääääääääääääääö",
        "öäääääääääääääää",
        "öääääääääääääääö",
        "öääää$$ää$$ääääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööääööööööö"
      ],
      saker: [
        { typ: "npc", namn: "Grafikkortet Greta", figur: "gpu", byt: { c: "E", P: "E", L: "E", e: "k" }, stor: true, x: 7, y: 1.6, inte: "gretaTand", prat: [
          { rader: [
            "... Det är så mörkt. Jag är grafikkortet, och jag ritar alla bilder på skärmen.",
            "Ramminnena släckte mina tre pixlar: den röda, den gröna och den blå.",
            "Alla färger på en skärm blandas av rött, grönt och blått ljus. Tänd alla tre på en gång – skjut eller slå på dem innan de slocknar!"
          ] }
        ] },
        { typ: "npc", namn: "Grafikkortet Greta", figur: "gpu", stor: true, x: 7, y: 1.6, om: "gretaTand", prat: [
          { om: "ramonaBesegrad", rader: ["Nu ritar jag 60 bilder varje sekund igen. Så snabbt att det ser ut som rörelse!"] },
          { satt: "gretaTack", inte: "gretaTack", poang: 100, rader: [
            "Jag ser färger igen! Tack!",
            "Jag har tusentals små räknekärnor. Var och en räknar ut färgen på några få pixlar – alla samtidigt.",
            "Jag sitter i PCIe-platsen. Det är den snabbaste vägen in till processorn."
          ] },
          { rader: ["Rött och grönt ljus blir gult. Rött och blått blir lila. Och alla tre blir vitt!"] }
        ] },
        { typ: "mal", figur: "pixel", lysByt: { L: "r", e: "R", w: "P" }, x: 2, y: 9 },
        { typ: "mal", figur: "pixel", lysByt: { L: "g", e: "G", w: "l" }, x: 7, y: 8 },
        { typ: "mal", figur: "pixel", lysByt: { L: "b", e: "B", w: "c" }, x: 13, y: 9 },
        { typ: "dekor", figur: "chassiflakt_1", anim: ["chassiflakt_1", "chassiflakt_2", "chassiflakt_3"], animFart: 4, x: 1, y: 1, om: "gretaTand",
          text: ["En chassifläkt. Den är på nu, och dess lampor lyser blått."] },
        { typ: "dekor", figur: "chassiflakt_1", x: 1, y: 1, byt: { c: "E", C: "e" }, inte: "gretaTand",
          text: ["En chassifläkt. Den står stilla."] },
        { typ: "bagge", figur: "ram", fart: 0.5, poang: 15, x: 11, y: 5 },
        { typ: "bagge", figur: "dammtuss", fart: 0.4, poang: 10, x: 4, y: 5 },
        { typ: "guld", x: 14, y: 1, varde: 50, om: "gretaTand", flagga: "gretaGuld" }
      ]
    },

    satahamnen: {
      namn: "SATA-hamnen",
      plats: [0, 2],
      dorrar: [{ x: 0, y: 5, till: { rum: "harddisken", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "öööööööääööööööö",
        "öääääääääääääääö",
        "öä]]]]ääääää$$äö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "Oäääääääääääääää",
        "öääääääääääääääö",
        "öäÄäää$$$äääÄääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööööööööööö"
      ],
      saker: [
        { typ: "dekor", figur: "usbport", byt: { L: "E", b: "r" }, x: 9, y: 9, text: ["Ett SATA-uttag. Här kopplas hårddiskar in med en platt röd kabel."] },
        { typ: "dekor", figur: "usbport", byt: { L: "E", b: "r" }, x: 11, y: 9, text: ["Ett SATA-uttag till. Det här är ledigt."] },
        { typ: "npc", namn: "Snabba Sassa", figur: "ssd", x: 3.5, y: 1.4, prat: [
          { om: "ramonaBesegrad", rader: ["Zip! Jag startade datorn på åtta sekunder. Rekord!"] },
          { rader: [
            "Zip-zip! Jag är en SSD och sitter i M.2-platsen. Jag minns saker även när strömmen är av.",
            "Jag har inga delar som snurrar – bara minneskretsar. Därför är jag supersnabb och helt tyst!",
            "Min kusin Harry är en hårddisk. Han bor bakom öppningen i västra väggen. Han behöver hjälp!"
          ] }
        ] },
        { typ: "npc", namn: "Hårddisken Hedda", figur: "harddisk", byt: { L: "C" }, x: 10, y: 4, prat: [
          { om: "harryRaddad", rader: ["Harry minns allt igen! Vi hårddiskar glömmer aldrig – inte ens om man drar ur sladden."] },
          { rader: [
            "Hej! Jag är Hedda, en hårddisk. Inuti mig snurrar blanka skivor, och en liten arm läser på dem.",
            "RAMona knuffade iväg Harrys viktigaste datablock – det som säger var allting ligger.",
            "Utan det minns han ingenting. Knuffa tillbaka det in i uttaget, inne hos honom!"
          ] }
        ] },
        { typ: "bagge", figur: "ram", fart: 0.5, poang: 15, x: 6, y: 5 },
        { typ: "guld", x: 14, y: 9, varde: 50, flagga: "sataGuld" }
      ]
    },

    harddisken: {
      namn: "Hårddisken",
      inne: true,
      platta: "harryRaddad",
      plattTecken: "?",
      plattaText: [
        "KLICK! Datablocket glider in i uttaget.",
        "Det snurrar till i hela hårddisken – vrrrm! Läsarmen sveper över skivan.",
        "Harry: \"Jag minns! Jag minns ALLT! Var allting ligger, varenda bild och varenda sång!\""
      ],
      karta: [
        "öööööööööööööööö",
        "öäääääääää?ääääö",
        "öäÅÅääääääääÅÅäö",
        "öäÅÅääääääääÅÅäö",
        "öääääääääääääääö",
        "öäääää$$äääääääö",
        "öääääääääääääääö",
        "öää$$ääääää$$ääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööOOööööööö"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "satahamnen", x: 1, y: 5, riktning: "hoger" } }],
      saker: [
        { typ: "sten", figur: "datablock", x: 4, y: 6 },
        { typ: "npc", namn: "Hårddisken Harry", figur: "harddisk", x: 7.5, y: 1.4, prat: [
          { om: "ramonaBesegrad", rader: ["Jag har sparat RAMonas minnen. Nu glömmer hon aldrig något viktigt igen."] },
          { om: "harryRaddad", satt: "harryTack", inte: "harryTack", poang: 100, rader: [
            "Tack, tack, tack! Nu minns jag var alla filer ligger.",
            "Ramminnet är datorns arbetsminne. Det är snabbt – men allt försvinner när strömmen går.",
            "Jag är långtidsminnet. Det jag sparar finns kvar i många år. Säg till om jag ska hjälpa dig mot RAMona!"
          ] },
          { om: "harryRaddad", rader: ["Vrrrm! Läsarmen sveper fram och tillbaka. Allt är där det ska vara."] },
          { rader: [
            "Ehh... vem är du? Vem är jag? Jag minns ingenting...",
            "Mitt viktigaste datablock har kommit bort. Det ska sitta i det vita uttaget.",
            "Kan du knuffa dit det? Gå in i det och håll kvar."
          ] }
        ] },
        { typ: "bagge", figur: "ram", fart: 0.5, poang: 15, x: 12, y: 5 },
        { typ: "bagge", figur: "ram", fart: 0.5, poang: 15, x: 2, y: 9 },
        { typ: "guld", x: 13, y: 9, varde: 50, flagga: "diskGuld" }
      ]
    },

    bioshornan: {
      namn: "BIOS-hörnan",
      plats: [0, 0],
      dorrar: [{ x: 3, y: 0, till: { rum: "cmosfacket", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "öööKöööööööööööö",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öääääääääääääääö",
        "öää$$ääääää$$ääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööääööööööö"
      ],
      saker: [
        { typ: "npc", namn: "BIOS-Berit", figur: "bioskrets", x: 7.5, y: 3, prat: [
          { om: "ramonaBesegrad", rader: ["Allt kontrollerat. Allt fungerar. Pip! Det betyder att datorn kan starta."] },
          { rader: [
            "Goddag, goddag. Jag är BIOS-kretsen – den äldsta och klokaste på hela moderkortet.",
            "När datorn startar är jag den som vaknar först. Jag kollar att processorn, minnet och allt annat finns på plats.",
            "Sedan ber jag hårddisken att starta resten. Men utan Harry blir det ingen start alls!",
            "Psst... min gamla vän, CMOS-batteriet, bor bakom en sprucken krets i norra väggen."
          ] }
        ] },
        { typ: "dekor", figur: "krets", byt: { E: "r" }, x: 12, y: 8, text: ["En liten bygel – en jumper. Flyttar man den kan man nollställa BIOS-inställningarna."] },
        { typ: "bagge", figur: "dammtuss", fart: 0.4, poang: 10, x: 4, y: 8 },
        { typ: "bagge", figur: "gnista", fart: 0.6, poang: 15, x: 11, y: 6 },
        { typ: "guld", x: 14, y: 1, varde: 50, flagga: "biosGuld" }
      ]
    },

    cmosfacket: {
      namn: "CMOS-facket",
      inne: true,
      morker: 0.35,
      karta: [
        "öööööööööööööööö",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öäÄääääääääääÄäö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööOOööööööö"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "bioshornan", x: 3, y: 1.4, riktning: "ner" } }],
      saker: [
        { typ: "npc", namn: "CMOS-batteriet Bettan", figur: "cmosbatteri", stor: true, x: 7, y: 2, prat: [
          { rader: [
            "Oj, besök! Jag är CMOS-batteriet, ett litet runt knappcellsbatteri.",
            "När datorn är avstängd och urdragen är det bara jag som jobbar. Jag håller klockan igång.",
            "Därför vet datorn vad klockan är när du startar den. Jag orkar i flera år!",
            "Ta kistan, lilla vän. Jag har vaktat den sedan datorn byggdes."
          ] }
        ] },
        { typ: "kista", x: 4, y: 6, flagga: "kistaCmos", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är rund och blank, som ett litet batteri."] },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "cmosGuldA" },
        { typ: "guld", x: 11, y: 8, varde: 50, flagga: "cmosGuldB" }
      ]
    },

    minnesbanken: {
      namn: "Minnesbanken",
      plats: [1, 0],
      karta: [
        "öööööööööööööööö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öääÖääÖääÖääÖääö",
        "öääÖääÖääÖääÖääö",
        "öääÖääÖääÖääÖääö",
        "öääÖääÖääÖääÖääö",
        "öääÖääÖääÖääÖääö",
        "öääääääääääääääö",
        "öääääääääääääääö",
        "öööööööääööööööö"
      ],
      saker: [
        { typ: "sparr", x: 3, y: 8, vak: 0, inte: "ramonaBesegrad" },
        { typ: "sparr", x: 6, y: 8, vak: 1, inte: "ramonaBesegrad" },
        { typ: "sparr", x: 9, y: 8, vak: 2, inte: "ramonaBesegrad" },
        { typ: "sparr", x: 12, y: 8, vak: 3, inte: "ramonaBesegrad" },
        { typ: "haxa", figur: "ramona", namn: "Minnesdrottningen RAMona", x: 5.5, y: 4, hp: 4, flagga: "ramonaBesegrad", inte: "ramonaBesegrad",
          kast: "bit", kastFarg: "120,220,255", kastPunkt: [16, 14], sparrar: true, yrTid: 170,
          platser: [[2.5, 4], [5.5, 4], [8.5, 4], [11.5, 4]],
          hjalpare: { namn: "Hårddisken Harry", figur: "harddisk", kast: "bit" },
          halsning: [
            "RAM-RAM-RAM! Vem är det som trampar i min Minnesbank?",
            "Jag är Minnesdrottningen RAMona, det snabbaste minnet i hela datorn!",
            "Och nu ska jag glömma bort dig – precis som jag glömmer allt annat. Hihihi!"
          ],
          igen: ["RAM-RAM! Har jag glömt dig redan? Nej, du är ju tillbaka!"],
          skoldText: ["Käppen studsar mot hennes blanka kylplåt!", "Hon sitter fast i en minnesplats. Varje plats har en vit spärr i nedre änden...", "Tryck på spärren under platsen där hon sitter!"],
          sparrText: ["Spärren fjädrar upp – och RAMona hoppar rakt ur minnesplatsen!", "Så tar man ut ett riktigt ramminne. Nu är hon yr – slå till!"],
          sparrKort: "Klick! Hon hoppar ur – slå till!",
          missText: ["Klick! Men den minnesplatsen är tom.", "Spärren som blinkar rött sitter under hennes plats."],
          missKort: "Klick! Den platsen är tom.",
          traffKort: ["Aj! Ettorna och nollorna skramlar!", "Aj aj! Hon börjar glömma vad hon höll på med!", "Nej! Mina bitar!"],
          slut: [
            "RAMona tappar fästet och rullar ner på kretskortet.",
            "\"Snyft... Varje gång strömmen går glömmer jag allt. Jag ville bara att någon skulle minnas mig.\"",
            "Hårddisken Harry rullar fram. \"Men jag kan ju minnas åt dig! Det är det jag är till för.\"",
            "RAMona tittar upp. \"Skulle du... spara mina minnen? På riktigt?\" Hon ler för första gången."
          ] },
        { typ: "npc", namn: "Minnesdrottningen RAMona", figur: "ramona", stor: true, x: 5.5, y: 3.6, om: "ramonaBesegrad", prat: [
          { rader: [
            "Ram-ram... förlåt för allt bråk. Nu sparar Harry det viktigaste, så jag behöver inte vara rädd.",
            "Jag är snabb men glömsk, och han är långsam men minns allt. Tillsammans blir vi en riktig dator!",
            "Ta mitt gyllene minne. Det glömmer aldrig någonting."
          ] }
        ] },
        { typ: "npc", namn: "Hårddisken Harry", figur: "harddisk", x: 9.5, y: 5, om: "ramonaBesegrad", prat: [
          { rader: ["Vrrrm! Allt sparat. Ingenting försvinner nu."] }
        ] },
        { typ: "npc", namn: "Processorn Cesar", figur: "cpu", x: 3, y: 9, om: "ramonaBesegrad", prat: [
          { rader: ["Hela datorn räknar, ritar och minns igen. Bra jobbat!"] }
        ] },
        { typ: "npc", namn: "Grafikkortet Greta", figur: "gpu", x: 12, y: 9, om: "ramonaBesegrad", prat: [
          { rader: ["Titta på mina lampor! Röd, grön, blå – och alla färger däremellan!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 7.5, y: 8.4, om: "ramonaBesegrad", inte: "hjartaRamona", flagga: "hjartaRamona",
          text: ["RAMona tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 14, y: 2, om: "ramonaBesegrad", flagga: "kistaRamona", innehall: "guldminne",
          text: ["Du fick det gyllene minnet!", "En minnessticka av guld som aldrig glömmer något – inte ens när strömmen går."] }
      ]
    }
  }
};
