// Postkontoret – bakom brevlådan på Notplatsen (Tonstaden), när punkbandet spelar.
//
// Paketmonstret har ätit upp all post och fångat brevduvorna Vips, Pilla och Flaxa.
// Rädda dem, så öppnas vägen till Paketmonstrets lager.
//
// Nya saker:
//   Rullband: "→", "←", "↑" och "↓". De bär både dig och paket åt pilens håll – så snabbt att
//   man inte kan gå emot dem. En "spak" vänder alla rullband i rummet.
//   Paket är stenar (figur "paket", atom: färg) som ska sorteras till plattor med samma färg.
//   Paketmonstret är en "haxa" med flaktar: true och kast: "paketkast" – paket som landar på ett
//   rullband åker med det, och träffar de monstret blir det yr. vandBand: true vänder tillbaka
//   banden varje gång det flyttar sig.
// Elaka: flygande kuvert. Snälla: brevduvor, brevbäraren Berit och postfröken Pia.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.postkontoret = {
  ledtradar: [
    { inte: "vipsFri", text: "I Sorteringen (väster om Posthallen): knuffa varje paket till rännan ovanför brevlådan med samma färg." },
    { inte: "pillaFri", text: "På Lastkajen (öster om Posthallen): rullbanden går bara åt ett håll. Dra i spaken för att vända dem!" },
    { inte: "postLas", text: "I Paketförrådet (väster om Postsalen) finns en kista med en nyckel. Vänd rullbandet med spaken." },
    { inte: "flaxaFri", text: "Bakom den låsta dörren i Postsalen ligger Duvslaget. Prata med Flaxa!" },
    { inte: "paketBesegrad", text: "Dra i spaken så att rullbanden går mot Paketmonstret. Då åker hans egna paket tillbaka till honom!" },
    { text: "All post kommer fram igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Postkontoret",
  start: { rum: "posthallen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "posthallen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar bland en hög med brev.", "Berit: \"Där är du ju! Du var visst felsorterad en stund.\""],
  intro: [
    "Brevlådan öppnar sig – och du åker ner genom en ränna, rakt in i ett stort postkontor.",
    "Rullband surrar åt alla håll, men de är tomma. Inte ett enda brev!",
    "Längst in hörs ett mumsande: \"MUMS! Paket, paket, mer paket! All post är MIN!\""
  ],
  farger: {},
  flugFlagga: "paketBesegrad",
  resa: { rum: "posthallen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "hittegods", namn: "Hittegodsrummet", ledtrad: "I Posthallens södra vägg finns en lös planka. Skjut på den!" }
  ],
  musik: "post",
  golv: "<",

  rum: {
    posthallen: {
      namn: "Posthallen",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "hittegods", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "HHHHHHH<<HHHHHHH",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<H<<<<<<<<H<<H",
        "H<<<<<<<<<<<<<<H",
        "<<<<<<<<<<<<<<<<",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<→→→→→→→→→<<<H",
        "H<<<<<<<<<<<<<<H",
        "HHHHHHHHHHHHKHHH"
      ],
      saker: [
        { typ: "portal", figur: "brevladaportal", x: 2, y: 1, vaken: true, till: { varld: "tonstaden", rum: "notplatsen", x: 13, y: 4.9, riktning: "ner", namn: "Tonstaden (Notplatsen)" } },
        { typ: "npc", namn: "Brevbäraren Berit", figur: "brevbarare", x: 5, y: 2, prat: [
          { om: "paketBesegrad", rader: ["Tack! Nu kommer alla brev fram igen – och i rätt låda!"] },
          { rader: [
            "Hej! Jag är Berit, brevbärare. Paketmonstret har ätit upp all post!",
            "Och han har fångat våra brevduvor: Vips, Pilla och Flaxa.",
            "Vips är i Sorteringen i väster och Pilla på Lastkajen i öster.",
            "Flaxa sitter i Duvslaget, bakom en låst dörr i Postsalen."
          ] }
        ] },
        { typ: "npc", namn: "Postfröken Pia", figur: "gumma", byt: { L: "y", p: "b", P: "c" }, x: 11, y: 4, prat: [
          { om: "paketBesegrad", rader: ["Frimärken, kuvert och paket – allt är på plats!"] },
          { rader: [
            "Hej! Akta dig för rullbanden. De är snabba – man kan inte gå emot dem!",
            "Prova bandet där nere. Det bär dig åt pilens håll."
          ] }
        ] },
        { typ: "bagge", figur: "kuvert", fart: 0.6, poang: 15, x: 9, y: 6 },
        { typ: "blomma", x: 13, y: 9, flagga: "blomma_posthallen" }
      ]
    },

    sorteringen: {
      namn: "Sorteringen",
      plats: [0, 2],
      platta: "vipsFri",
      grind: "vipsFri",
      plattaText: ["Klonk, klonk, klonk! Alla paket ligger vid rätt brevlåda.", "Gallret åker upp. Vips är fri!"],
      molekyl: [[4, 7, "rod"], [7, 7, "bla"], [10, 7, "gul"]],
      karta: [
        "HHHHHHHHHHHHHHHH",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<↓<<↓<<↓<<<<H",
        "HHHH↓HH↓HH↓H<<<H",
        "HHHH↓HH↓HH↓H<<<<",
        "HHHH↓HH↓HH↓H<<<H",
        "HGGH_<<_<<_<<<<H",
        "H<<H<<<<<<<<<<<H",
        "H<<H<<<<<<<<<<<H",
        "HHHHHHHHHHHHHHHH"
      ],
      saker: [
        { typ: "sten", figur: "paket", byt: { X: "r" }, atom: "rod", x: 2, y: 2 },
        { typ: "sten", figur: "paket", byt: { X: "b" }, atom: "bla", x: 9, y: 2 },
        { typ: "sten", figur: "paket", byt: { X: "y" }, atom: "gul", x: 13, y: 2 },
        { typ: "dekor", figur: "brevlada", byt: { X: "r" }, x: 4, y: 8 },
        { typ: "dekor", figur: "brevlada", byt: { X: "b" }, x: 7, y: 8 },
        { typ: "dekor", figur: "brevlada", byt: { X: "y" }, x: 10, y: 8 },
        { typ: "npc", namn: "Brevduvan Vips", figur: "brevduva", x: 1.5, y: 8.5, prat: [
          { om: "paketBesegrad", rader: ["Kuttra! Nu flyger jag med brev till hela världen igen!"] },
          { om: "vipsFri", rader: [
            "Kuttra! Tack! Jag heter Vips.",
            "Paketmonstret kastar paket. Om de landar på ett rullband åker de dit bandet går...",
            "Får du banden att gå mot honom – då får han sina egna paket i magen!"
          ] },
          { rader: [
            "Kuttra! Hjälp! Gallret öppnas när alla paket ligger vid rätt brevlåda.",
            "Knuffa ner paketen i rännorna ovanför lådorna. Rött till rött, blått till blått, gult till gult!"
          ] }
        ] },
        { typ: "npc", namn: "Sorteraren Sune", figur: "brevbarare", byt: { b: "g", B: "G" }, x: 13, y: 8, prat: [
          { rader: ["Hej! Om ett paket hamnar fel kan du gå ut och in igen.", "Då ligger alla paket där de låg från början."] }
        ] },
        { typ: "kista", x: 13, y: 6, om: "vipsFri", flagga: "kistaSortering", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den var adresserad till dig."] }
      ]
    },

    lastkajen: {
      namn: "Lastkajen",
      plats: [2, 2],
      karta: [
        "HHHHHHHHHHHHHHHH",
        "H<<HHHHHHHHH<<<H",
        "H<<HHHHH<<<H<<<H",
        "H<<HHHHH<<<H<<<H",
        "H<<HHHHH<<<H<<<H",
        "<<<→→→→→<<<←<<<H",
        "H<<HHHHH<<<H<<<H",
        "H<<HHHHH<<<H<<<H",
        "H<<HHHHH<<<H<<<H",
        "H<<HHHHHHHHH<<<H",
        "HHHHHHHHHHHHHHHH"
      ],
      saker: [
        { typ: "spak", x: 1, y: 8 },
        { typ: "spak", x: 9, y: 2 },
        { typ: "spak", x: 13, y: 2 },
        { typ: "npc", namn: "Brevduvan Pilla", figur: "brevduva", byt: { L: "w", e: "L" }, x: 13, y: 4, prat: [
          { om: "paketBesegrad", rader: ["Kuttra! Jag åker rullband för skojs skull nu!"] },
          { om: "pillaFri", rader: ["Kuttra! Flaxa sitter i Duvslaget. Paketmonstret gömde nyckeln i Paketförrådet!"] },
          { satt: "pillaFri", poang: 100, rader: [
            "Kuttra kuttra! Du kom förbi rullbanden! Jag heter Pilla.",
            "Spaken vänder alla band på en gång. Smart att dra i den mitt emellan!",
            "Tack! Nu flyger jag hem till Berit."
          ] }
        ] },
        { typ: "kista", x: 13, y: 8, om: "pillaFri", flagga: "kistaLastkaj", innehall: "skatt",
          text: ["Du hittade en skatt!", "Ett paket fullt av guldmynt – utan adress."] },
        { typ: "npc", namn: "Truckföraren Tore", figur: "brevbarare", byt: { b: "o", B: "R" }, x: 1, y: 2, prat: [
          { rader: [
            "Hej! Rullbanden går bara åt ett håll, och man kan inte gå emot dem.",
            "Spaken vänder ALLA band i rummet. Tänk efter var du drar i den!"
          ] }
        ] },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_lastkajen" }
      ]
    },

    postsalen: {
      namn: "Postsalen",
      plats: [1, 1],
      grind: ["vipsFri", "pillaFri", "flaxaFri"],
      las: {
        flagga: "postLas",
        lastText: ["Duvslagets dörr är låst. Därinne hörs ett litet kuttrande."],
        oppnaText: ["Nyckeln passar! Dörren glider upp med ett pling som en dörrklocka."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "duvslaget", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "HHHHHHHGGHHHHHHH",
        "H<<<<<<<<<<<<<<H",
        "H<HH<<<<<<<<HH<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "<<<<<<<<<<<<<<<L",
        "H<<<<<<<<<<<<<<H",
        "H<HH<<<<<<<<HH<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "HHHHHHH<<HHHHHHH"
      ],
      saker: [
        { typ: "npc", namn: "Postmästaren Per", figur: "brevbarare", byt: { b: "R", B: "N" }, x: 10, y: 3, prat: [
          { om: "paketBesegrad", rader: ["Paketmonstret har blivit vår bästa paketsorterare!"] },
          { rader: [
            "Hej! Porten norrut leder till Paketmonstrets lager. Den öppnas när alla tre duvorna är fria.",
            "Han kastar paket. Får du rullbanden att gå mot honom, åker paketen tillbaka!"
          ] }
        ] },
        { typ: "bagge", figur: "kuvert", fart: 0.6, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "kuvert", fart: 0.6, poang: 15, x: 11, y: 8 }
      ]
    },

    paketforradet: {
      namn: "Paketförrådet",
      plats: [0, 1],
      karta: [
        "HHHHHHHHHHHHHHHH",
        "H<<<HHHHHHHHH<<H",
        "H<<<HHHHHHHHH<<H",
        "H<<<HHHHHHHHH<<H",
        "H<<<HHHHHHHHH<<H",
        "H<<<→→→→→→→→→<<<",
        "H<<<HHHHHHHHH<<H",
        "H<<<HHHHHHHHH<<H",
        "H<<<HHHHHHHHH<<H",
        "H<<<HHHHHHHHH<<H",
        "HHHHHHHHHHHHHHHH"
      ],
      saker: [
        { typ: "spak", x: 14, y: 2 },
        { typ: "spak", x: 2, y: 2 },
        { typ: "kista", x: 2, y: 7, flagga: "kistaPaketforrad", innehall: "nyckel",
          text: ["Du hittade en nyckel med ett frimärke på!", "Den passar nog Duvslagets dörr."] },
        { typ: "npc", namn: "Lagerarbetaren Lisa", figur: "brevbarare", byt: { b: "p", B: "v" }, x: 14, y: 8, prat: [
          { om: "kistaPaketforrad", rader: ["Bra! Spring nu till Duvslaget!"] },
          { rader: ["Hej! Paketmonstret gömde en nyckel längst in.", "Bandet går fel håll. Spaken vänder det!"] }
        ] },
        { typ: "bagge", figur: "kuvert", fart: 0.6, poang: 15, x: 13, y: 3 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_paketforradet" }
      ]
    },

    duvslaget: {
      namn: "Duvslaget",
      inne: true,
      karta: [
        "HHHHHHHHHHHHHHHH",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "HHHHHHHOOHHHHHHH"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "postsalen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Brevduvan Flaxa", figur: "brevduva", byt: { L: "e", e: "E" }, x: 7.5, y: 2.5, prat: [
          { om: "paketBesegrad", rader: ["Kuttra! Paketmonstret bjöd på kakor. De var inslagna i fint papper!"] },
          { om: "flaxaFri", rader: ["Kuttra! Nu är vi alla tre fria! Porten till lagret står öppen!"] },
          { satt: "flaxaFri", poang: 100, rader: [
            "Kuttra! Du kom! Jag har inte flugit på flera dagar!",
            "Jag heter Flaxa. Är Vips och Pilla fria också? Kuttra-hurra!",
            "Nu öppnas porten till Paketmonstrets lager, norr om Postsalen.",
            "Dra i spaken så att banden går mot honom – då får han tillbaka sina paket!"
          ] }
        ] },
        { typ: "dekor", figur: "brevlada", byt: { X: "b" }, x: 3, y: 2 },
        { typ: "dekor", figur: "brevlada", byt: { X: "y" }, x: 12, y: 2 },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "duvGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "duvGuldB" }
      ]
    },

    lagret: {
      namn: "Paketmonstrets lager",
      plats: [1, 0],
      karta: [
        "HHHHHHHHHHHHHHHH",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<↓↓<<↓↓<<↓↓<<<H",
        "H<↓↓<<↓↓<<↓↓<<<H",
        "H<↓↓<<↓↓<<↓↓<<<H",
        "H<↓↓<<↓↓<<↓↓<<<H",
        "H<↓↓<<↓↓<<↓↓<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "HHHHHHH<<HHHHHHH"
      ],
      saker: [
        { typ: "spak", x: 13, y: 8, inte: "paketBesegrad" },
        { typ: "spak", x: 4, y: 9, inte: "paketBesegrad" },
        { typ: "haxa", figur: "paketmonster", namn: "Paketmonstret", x: 6, y: 1, hp: 3, flagga: "paketBesegrad", inte: "paketBesegrad",
          kast: "paketkast", kastFarg: "230,200,120", flaktar: true, vandBand: true, yrTid: 150,
          platser: [[2, 1], [6, 1], [10, 1]],
          hjalpare: { namn: "Brevduvan Vips", figur: "brevduva", kast: "brev" },
          halsning: [
            "MUMS MUMS! VEM ÄR DET SOM KOMMER HIT UTAN PAKET?",
            "Jag är Paketmonstret! Och du har släppt mina brevduvor!",
            "Här får du – ett paket, och ett paket, och ett paket! MUMS!"
          ],
          igen: ["MUMS! Tillbaka för fler paket?"],
          skoldText: ["Käppen studsar mot den hårda kartongen!", "Paketen som han kastar landar på rullbanden... Om banden gick mot honom i stället?"],
          vindText: ["Paketet åker rullband rakt tillbaka till Paketmonstret!", "BONK! Han blir alldeles yr. Slå till!"],
          vindKort: "BONK! Slå till!",
          vandKort: "Paketmonstret vänder tillbaka banden!",
          traffKort: ["Aj! Kartongen bucklas!", "Aj aj! Tejpen lossnar!"],
          slut: [
            "Paketmonstret sjunker ihop som en tom kartong.",
            "\"Snyft... Jag åt upp alla paket för att jag aldrig själv har fått ett enda paket. Aldrig någonsin.\"",
            "Brevduvorna flyger fram med ett litet paket med rosett. \"Här! Det här är till dig!\"",
            "Paketmonstret öppnar det försiktigt. Han ler och lovar att hjälpa till att sortera posten i stället."
          ] },
        { typ: "npc", namn: "Paketmonstret", figur: "paketmonster", stor: true, x: 7, y: 1, om: "paketBesegrad", prat: [
          { rader: [
            "Mums... nej, förlåt. Tack, lilla vän! Nu sorterar jag i stället för att äta.",
            "Ta mitt finaste frimärke som minne. Ett brev med det kommer alltid fram."
          ] }
        ] },
        { typ: "npc", namn: "Brevduvan Vips", figur: "brevduva", x: 3, y: 8, om: "paketBesegrad", prat: [
          { rader: ["Kuttra! Paketmonstret ska få ett paket varje födelsedag!"] }
        ] },
        { typ: "npc", namn: "Brevduvan Pilla", figur: "brevduva", byt: { L: "w", e: "L" }, x: 12, y: 8, om: "paketBesegrad", prat: [
          { rader: ["Kuttra! Skicka ett vykort till oss!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "paketBesegrad", inte: "hjartaPaket", flagga: "hjartaPaket",
          text: ["Paketmonstret tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 9, om: "paketBesegrad", flagga: "kistaPaket", innehall: "frimarke",
          text: ["Du fick guldfrimärket!", "Ett brev med det kommer alltid fram."] }
      ]
    },

    hittegods: {
      namn: "Hittegodsrummet",
      inne: true,
      morker: 0.35,
      karta: [
        "HHHHHHHHHHHHHHHH",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "HHHHHHHOOHHHHHHH"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "posthallen", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaHittegods", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Någon tappade den för länge sedan. Nu är den din."] },
        { typ: "sten", figur: "paket", byt: { X: "P" }, x: 3, y: 3 },
        { typ: "sten", figur: "paket", byt: { X: "g" }, x: 12, y: 3 },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "hittegodsGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "hittegodsGuldB" },
        { typ: "npc", namn: "Brevduvan Flinga", figur: "brevduva", byt: { L: "w", e: "C" }, x: 12, y: 8, prat: [
          { rader: [
            "Kuttra? Oj, du hittade hittegodsrummet! Jag är Flinga.",
            "Allt här har någon tappat. Ta kistan – den har väntat på dig."
          ] }
        ] }
      ]
    }
  }
};
