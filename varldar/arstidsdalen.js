// Årstidsdalen – bakom lövträdet i Gläntan (Mossmarken), när Ljuskristallen lyser.
//
// Vinterkungen vill att det ska vara vinter för alltid. Han har fångat tre ekorrungar:
// Nötta, Kotte och Ludde. Rädda dem, så öppnas vägen till Vinterslottet.
//
// Nya saker:
//   arstider: true – världen har fyra årstider. "arstidsspak" byter till nästa (tryck A eller slå).
//   Rutor som ändras med årstiden: "~" vatten fryser till is på vintern, "p" näckrosor bär bara
//   på sommaren, "y" snödrivor finns bara på vintern och "l" lövväggar (löven faller på hösten
//   och vintern, då blir de kala kvistar "å" som man kan gå igenom).
//   Vinterkungen är en "haxa" med arstid: "sommar" – han smälter (blir yr) när det blir sommar.
// Elaka: snöflingor. Snälla: ekorrar, en igelkott, en uggla och en björn som sover.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.arstidsdalen = {
  ledtradar: [
    { inte: "nottaFri", text: "I Sjödalen (väster om Dalporten) sitter Nötta på en ö. Gör det till vinter, så fryser sjön – glid över isen!" },
    { inte: "kotteFri", text: "På Ängen (öster om Dalporten) är Kotte instängd bakom en lövvägg. På hösten faller löven – men på vintern ligger en snödriva i vägen." },
    { inte: "arstidLas", text: "I Granskogen (väster om Byn) ligger en nyckel bakom bäcken. Bäcken fryser på vintern, och då har lövväggen inga löv." },
    { inte: "luddeFri", text: "Bakom den låsta dörren i Byn ligger Ekorrboet. Prata med Ludde!" },
    { inte: "vinterkungBesegrad", text: "Vinterkungen smälter när det blir sommar. Dra i årstidsspaken två gånger: vinter, vår – sommar!" },
    { text: "Alla fyra årstiderna får komma och gå igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Årstidsdalen",
  start: { rum: "dalporten", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "dalporten", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar i det mjuka gräset.", "Hassel: \"Oj, där är du! Vila lite, sen fortsätter vi.\""],
  intro: [
    "Lövträdet prasslar – och du står i en dal där träden ser ut att inte riktigt veta vilken årstid det är.",
    "Det snöar lite på ena sidan och blommar på den andra.",
    "Långt borta, uppe vid ett slott av is, hörs en kall röst: \"Vinter! VINTER FÖR ALLTID!\""
  ],
  arstider: true,
  arstid: 0,
  farger: {},
  arstidFarger: {
    var: { g: "#62bd57", G: "#3a8a44", l: "#b6ea8a" },
    sommar: {},
    host: { g: "#c49c58", G: "#8c5a30", l: "#e8c872" },
    vinter: { g: "#e4ecf4", G: "#a6b6ca", l: "#ffffff" }
  },
  flugFlagga: "vinterkungBesegrad",
  resa: { rum: "dalporten", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "iden", namn: "Björnens ide", ledtrad: "I Dalportens södra kant har en klippa spruckit. Bakom den snarkar någon. Skjut på den!" }
  ],
  musik: "arstid",

  rum: {
    dalporten: {
      namn: "Dalporten",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "iden", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "#######..#######",
        "#..............#",
        "#..T.......T...#",
        "#..............#",
        "#.....,,,......#",
        "................",
        "#.....,,,......#",
        "#..T........T..#",
        "#..............#",
        "#..............#",
        "############K###"
      ],
      saker: [
        { typ: "portal", figur: "lovtrad", x: 2, y: 1, vaken: true, till: { varld: "mossmarken", rum: "glantan", x: 13, y: 2.9, riktning: "ner", namn: "Mossmarken (Gläntan)" } },
        { typ: "arstidsspak", x: 12, y: 4 },
        { typ: "npc", namn: "Ekorrmamma Hassel", figur: "ekorre", x: 5, y: 2, prat: [
          { om: "vinterkungBesegrad", rader: ["Tack! Nu får våren, sommaren, hösten och vintern turas om igen – som det ska vara."] },
          { rader: [
            "Hej! Jag är Hassel. Vinterkungen har tagit mina tre ungar: Nötta, Kotte och Ludde!",
            "Ser du spaken där borta? Den byter årstid: vår, sommar, höst och vinter.",
            "Varje årstid öppnar olika vägar. På vintern fryser sjöar, på hösten faller löven...",
            "Nötta är vid sjön i väster och Kotte på ängen i öster. Ludde är inlåst i Ekorrboet i Byn."
          ] }
        ] },
        { typ: "npc", namn: "Igelkotten Igor", figur: "igelkott", x: 10, y: 7, prat: [
          { om: "vinterkungBesegrad", rader: ["Snusss... nu kan jag äntligen sova min vintersömn i lugn och ro. När det är vinter, alltså."] },
          { rader: [
            "Snuss! Jag är Igor. Jag vet aldrig när jag ska gå i ide längre!",
            "Vinterkungen tål inte sommarsol. Han blir alldeles blöt och yr när isen smälter."
          ] }
        ] },
        { typ: "bagge", figur: "snoflinga", fart: 0.5, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 8, flagga: "blomma_dalporten" }
      ]
    },

    sjodalen: {
      namn: "Sjödalen",
      plats: [0, 2],
      karta: [
        "################",
        "#..T.......T...#",
        "#..~~~~~~~~~...#",
        "#.~~~~~~~~~~~..#",
        "#.~~~~...~~~~..#",
        "#.~~~~...~~~~...",
        "#.~~~~...~~~~..#",
        "#.~~~~~~~~~~~..#",
        "#..~~~~~~~~~...#",
        "#T.........T...#",
        "################"
      ],
      saker: [
        { typ: "arstidsspak", x: 14, y: 2 },
        { typ: "arstidsspak", x: 8, y: 6 },
        { typ: "npc", namn: "Ekorrungen Nötta", figur: "ekorre", byt: { n: "o", o: "y" }, x: 6, y: 5, prat: [
          { om: "vinterkungBesegrad", rader: ["Titta, jag kan simma till ön på sommaren nu! Plask!"] },
          { om: "nottaFri", rader: ["Tack för att du kom! Kom ihåg: Vinterkungen smälter när det blir sommar."] },
          { satt: "nottaFri", poang: 100, rader: [
            "Pip! Du kom över isen! Jag har suttit här på ön hela vintern.",
            "Jag heter Nötta. Tack! Nu springer jag hem till mamma.",
            "Psst... om du vill tillbaka över isen: gå rakt åt höger, så glider du ända fram."
          ] }
        ] },
        { typ: "kista", x: 7, y: 6, om: "nottaFri", flagga: "kistaSjodalen", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är kall som is – men värmer ändå."] },
        { typ: "npc", namn: "Ugglan Frost", figur: "uggla", x: 13, y: 8, prat: [
          { rader: ["Hoo! På vintern fryser sjön till blank is.", "Kliver du ut på isen glider du tills du kommer fram till något. Ön ligger rakt åt vänster härifrån!"] }
        ] },
        { typ: "bagge", figur: "snoflinga", fart: 0.5, poang: 15, x: 12, y: 9 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_sjodalen" }
      ]
    },

    angen: {
      namn: "Ängen",
      plats: [2, 2],
      karta: [
        "################",
        "#...T....#######",
        "#.........#....#",
        "#..T......#....#",
        "#.........#....#",
        ".........yl....#",
        "#.........#....#",
        "#.~~~~~~..#....#",
        "#.~~.ppp..#....#",
        "#.~~~~~~.#######",
        "################"
      ],
      saker: [
        { typ: "arstidsspak", x: 5, y: 2 },
        { typ: "npc", namn: "Ekorrungen Kotte", figur: "ekorre", byt: { n: "N", o: "t" }, x: 12, y: 4, prat: [
          { om: "vinterkungBesegrad", rader: ["Nu samlar jag nötter till vintern – men bara när det ÄR höst!"] },
          { om: "kotteFri", rader: ["Tack! Vinterkungens slott ligger norr om Byn."] },
          { satt: "kotteFri", poang: 100, rader: [
            "Pip pip! Löven föll och du kom in! Jag heter Kotte.",
            "Vinterkungen byggde lövväggen så att jag inte kunde komma ut.",
            "Tack! Nu ska jag hem till mamma Hassel."
          ] }
        ] },
        { typ: "kista", x: 4, y: 8, flagga: "kistaAngen", innehall: "skatt",
          text: ["Du hittade en skatt!", "Någon har gömt den på en liten ö i dammen."] },
        { typ: "npc", namn: "Ekorren Ek", figur: "ekorre", byt: { n: "e", o: "L" }, x: 7, y: 3, prat: [
          { rader: [
            "Hej! Lövväggen där borta har så tjocka löv på våren och sommaren.",
            "På hösten faller löven. Men på vintern ligger det en snödriva framför...",
            "Och näckrosorna i dammen bär bara på sommaren!"
          ] }
        ] },
        { typ: "bagge", figur: "snoflinga", fart: 0.5, poang: 15, x: 5, y: 5 },
        { typ: "blomma", x: 14, y: 8, flagga: "blomma_angen" }
      ]
    },

    byn: {
      namn: "Byn",
      plats: [1, 1],
      grind: ["nottaFri", "kotteFri", "luddeFri"],
      las: {
        flagga: "arstidLas",
        lastText: ["Ekorrboets dörr är låst. Därinne hörs ett litet pip."],
        oppnaText: ["Nyckeln passar! Dörren i den gamla eken knarrar upp."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "ekorrboet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "#######GG#######",
        "#..............#",
        "#.TT........TT.#",
        "#..............#",
        "#......,,......#",
        ".......,,......L",
        "#..............#",
        "#.TT........TT.#",
        "#..............#",
        "#..............#",
        "#######..#######"
      ],
      saker: [
        { typ: "arstidsspak", x: 4, y: 4 },
        { typ: "npc", namn: "Uggla Vinge", figur: "uggla", x: 10, y: 3, prat: [
          { om: "vinterkungBesegrad", rader: ["Hoo! Vinterkungen har lovat att bara komma på vintern. Det är ju då vintern ska vara!"] },
          { rader: [
            "Hoo! Porten norrut leder till Vinterkungens slott. Den öppnas när alla tre ungarna är fria.",
            "Han gör det till vinter så fort han kan. Men solen är hans svaghet!"
          ] }
        ] },
        { typ: "bagge", figur: "snoflinga", fart: 0.5, poang: 15, x: 5, y: 8 },
        { typ: "bagge", figur: "snoflinga", fart: 0.5, poang: 15, x: 11, y: 6 }
      ]
    },

    granskogen: {
      namn: "Granskogen",
      plats: [0, 1],
      karta: [
        "################",
        "#T.T.T.~~.T.T.T#",
        "#......~~......#",
        "#..T...~~..T...#",
        "#......~~......#",
        "#..llll~~.......",
        "#..l..l~~......#",
        "#..l..l~~...T..#",
        "#..llll~~......#",
        "#T.....~~..T...#",
        "################"
      ],
      saker: [
        { typ: "arstidsspak", x: 12, y: 3 },
        { typ: "arstidsspak", x: 2, y: 3 },
        { typ: "kista", x: 4, y: 7, flagga: "kistaGranskog", innehall: "nyckel",
          text: ["Du hittade en nyckel av björkträ!", "Den passar nog Ekorrboets dörr."] },
        { typ: "npc", namn: "Haren Hopp", figur: "ekorre", byt: { n: "L", o: "w", T: "P" }, x: 13, y: 8, prat: [
          { om: "kistaGranskog", rader: ["Bra! Spring nu till Ekorrboet i Byn!"] },
          { rader: [
            "Hej! Vinterkungen gömde en nyckel bakom lövväggen på andra sidan bäcken.",
            "Bäcken är för djup att vada i. Men om den fryser..."
          ] }
        ] },
        { typ: "bagge", figur: "snoflinga", fart: 0.5, poang: 15, x: 11, y: 6 },
        { typ: "blomma", x: 1, y: 2, flagga: "blomma_granskogen" }
      ]
    },

    ekorrboet: {
      namn: "Ekorrboet",
      inne: true,
      golv: "<",
      karta: [
        "@@@@@@@@@@@@@@@@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@@@@@@@OO@@@@@@@"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "byn", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Ekorrungen Ludde", figur: "ekorre", byt: { n: "R", o: "r" }, x: 7.5, y: 2.5, prat: [
          { om: "vinterkungBesegrad", rader: ["Pip! Vinterkungen kom och sa förlåt. Han fick en nöt av mig."] },
          { om: "luddeFri", rader: ["Pip! Nu är vi alla tre fria! Porten till slottet står öppen!"] },
          { satt: "luddeFri", poang: 100, rader: [
            "Pip! Du kom! Det var så kallt och ensamt här inne!",
            "Jag heter Ludde. Är Nötta och Kotte fria också? Hurra!",
            "Nu öppnas porten till Vinterkungens slott, norr om Byn.",
            "Dra i årstidsspaken där inne tills det blir sommar – då smälter han!"
          ] }
        ] },
        { typ: "dekor", figur: "kista_oppen", x: 3, y: 2, platt: true },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "ekorrGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "ekorrGuldB" }
      ]
    },

    vinterslottet: {
      namn: "Vinterslottet",
      plats: [1, 0],
      karta: [
        "################",
        "#U............U#",
        "#..............#",
        "#..............#",
        "#..............#",
        "#..............#",
        "#..............#",
        "#..............#",
        "#..............#",
        "#U............U#",
        "#######..#######"
      ],
      saker: [
        { typ: "arstidsspak", x: 3, y: 7, inte: "vinterkungBesegrad" },
        { typ: "arstidsspak", x: 12, y: 7, inte: "vinterkungBesegrad" },
        { typ: "haxa", figur: "vinterkung", namn: "Vinterkungen", x: 7, y: 2, hp: 3, flagga: "vinterkungBesegrad", inte: "vinterkungBesegrad",
          kast: "snoboll", kastFarg: "220,240,255", arstid: "sommar", yrTid: 160,
          platser: [[3, 2], [11, 2], [7, 4]],
          hjalpare: { namn: "Ekorrmamma Hassel", figur: "ekorre", kast: "kotte" },
          halsning: [
            "BRRR! VEM ÄR DET SOM TRAMPAR I MIN SNÖ?",
            "Jag är Vinterkungen! Och du har släppt mina ekorrungar!",
            "Här ska det vara vinter. Alltid. För evigt! Brrr!"
          ],
          igen: ["BRRR! Tillbaka för att frysa?"],
          skoldText: ["Käppen studsar mot den hårda isen!", "Han är gjord av is... Om det blev riktigt varmt skulle han kanske smälta?"],
          smaltText: ["Solen värmer – Vinterkungen börjar droppa och smälta!", "Han är alldeles blöt och yr. Slå till!"],
          smaltKort: "Han smälter – slå till!",
          vinterKort: "Vinterkungen blåser fram vintern igen!",
          traffKort: ["Aj! Isen spricker!", "Aj aj! Det droppar!"],
          slut: [
            "Vinterkungen smälter ihop till en liten, liten snögubbe.",
            "\"Droppande istappar... Jag ville bara inte att vintern skulle ta slut. Den är så vacker.\"",
            "Ekorrungarna hoppar fram. \"Vintern kommer ju tillbaka varje år! Och vi längtar alltid efter den.\"",
            "Snögubben ler. Han lovar att låta alla årstider få sin tur."
          ] },
        { typ: "npc", namn: "Vinterkungen", figur: "vinterkung", stor: true, x: 7, y: 2, om: "vinterkungBesegrad", prat: [
          { rader: [
            "Brr... tack för att du lät mig smälta lite, lilla vän. Det var skönt, faktiskt.",
            "Ta min krona som minne. Den smälter aldrig."
          ] }
        ] },
        { typ: "npc", namn: "Ekorrungen Nötta", figur: "ekorre", byt: { n: "o", o: "y" }, x: 4, y: 5, om: "vinterkungBesegrad", prat: [
          { rader: ["Pip! Nu vet alla årstider att de får komma tillbaka!"] }
        ] },
        { typ: "npc", namn: "Ekorrungen Kotte", figur: "ekorre", byt: { n: "N", o: "t" }, x: 11, y: 5, om: "vinterkungBesegrad", prat: [
          { rader: ["Pip! Kom tillbaka och lek med oss – vilken årstid du vill!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "vinterkungBesegrad", inte: "hjartaVinterkung", flagga: "hjartaVinterkung",
          text: ["Vinterkungen tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "vinterkungBesegrad", flagga: "kistaVinterkung", innehall: "vinterkrona",
          text: ["Du fick Vinterkronan!", "Den glittrar som frost i solen."] }
      ]
    },

    iden: {
      namn: "Björnens ide",
      inne: true,
      morker: 0.45,
      golv: "u",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuuCuuuuuuuuCuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuCuuuuuuuuCuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "dalporten", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaIden", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg varm och skön under björnens tass."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "idenGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "idenGuldB" },
        { typ: "npc", namn: "Björnen Brumma", figur: "bjorn", x: 11, y: 8, prat: [
          { rader: [
            "Zzz... hm? Är det vår redan? Nej, det är visst du.",
            "Ta kistan du, så sover jag lite till. Zzz..."
          ] }
        ] }
      ]
    }
  }
};
