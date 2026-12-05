// Molnriket – högt över Silverslottet. Portalen i Tornkammaren vaknar när
// prinsessan Linnea är fri.
//
// Vindharpan i Molnporten har tystnat: Stormfågeln Åskar har snott
// Regnbågsstenen som får harpan att spela. Utan den finns ingen regnbåge, och
// molnen blir blekare för varje dag. Vägen till Stormtoppen går över Vindbron,
// där röda och blå bommar spärrar vägen.
//
// Molnen är sand ("S") och himlen är vatten ("~") – världens färger gör dem
// vita och himmelsblå. Man kan inte gå på himlen.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.molnriket = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "bronKlar", text: "På Vindbron (norr om Molnporten): slå på spakarna en i taget när en bom står i vägen, och dra den stora spaken högst upp." },
    { inte: "askarBesegrad", text: "Stormfågeln Åskar på Stormtoppen: när han landar på en klippa – skjut på honom med slangbellan." },
    { inte: "harpaKlingar", text: "Lägg Regnbågsstenen i Vindharpan i Molnporten, söder om Vindbron." },
    { inte: "molnKlang", text: "I Molnträdgården (väster om Vindbron): knacka på sångstenarna i den ordning ugglan Snöa sjunger." },
    { text: "Molnriket lyser i regnbågens färger! Se 🎒 för det som är kvar." }
  ],
  namn: "Molnriket",
  start: { rum: "molnporten", x: 7.5, y: 6.4, riktning: "upp" },
  vakna: { rum: "molnporten", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på ett mjukt moln.", "Ulla: \"Bä-ä! Du föll visst lite. Molnen tar emot, de är snälla så.\""],
  intro: [
    "Portalen lyfter dig uppåt, uppåt – förbi slottstornet och rakt genom ett moln.",
    "Du landar mjukt. Marken är vit och fluffig, och runt omkring är det bara himmel.",
    "Någonstans hörs en harpa som försöker spela... men tonerna blir tysta innan de hinner fram."
  ],
  farger: { T: "#f7f9ff", t: "#c9d6ee", b: "#9fcdf3", B: "#7fb2e3", c: "#e2f2fd", g: "#a9d8b0", G: "#6fa883", l: "#d9f1cf" },
  fargerTand: { T: "#fffaf2", t: "#e7d3ec", b: "#a7d4f7", B: "#86b9e8", c: "#f3e4fb", g: "#a9d8b0", G: "#6fa883", l: "#d9f1cf" },
  blekTill: "harpaKlingar", blekStyrka: 0.3,
  flugFlagga: "harpaKlingar",
  resa: { rum: "molnporten", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "askgrottan", namn: "Åskgrottan", ledtrad: "I Regnbågsbrunnens nordöstra hörn växer ett taggsnår mitt i molnen. Bakom det mullrar det." }
  ],
  musik: "moln",
  golv: "S", // under klippor och buskar är det moln

  rum: {
    molnporten: {
      namn: "Molnporten",
      plats: [1, 2],
      karta: [
        "~~~~~~~SS~~~~~~~",
        "~~~SSSSSSSSSS~~~",
        "~~SSSSSSSSSSSS~~",
        "~SSSSSSSSSSSSSS~",
        "~SSSSSSSSSSSSSS~",
        "~SSSSSSSSSSSSSS~",
        "~~SSSSSSSSSSSS~~",
        "~~~SSSSSSSSSS~~~",
        "~~~~SSSSSSSS~~~~",
        "~~~~~SSSSSS~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "portal", x: 7.5, y: 8, vaken: true, till: { varld: "slottet", rum: "tornkammaren", x: 12, y: 8.4, riktning: "ner", namn: "Silverslottet (Tornkammaren)" } },
        { typ: "piedestal", x: 10, y: 2.4, kraver: "regnbagssten", flagga: "harpaKlingar", sten: "regnbagssten", glodFarg: "P", ljusFarg: "255,200,240",
          fore: ["Vindharpan. Strängarna är av vind, men de är alldeles stilla.", "I mitten finns en tom fattning – som för en sten som skimrar i alla färger."],
          efter: [
            "Du lägger Regnbågsstenen i harpan...",
            "...och vinden börjar spela. Tonerna rullar ut över molnen, och en regnbåge spänner sig över hela himlen.",
            "Molnen blir mjukt rosa och guldiga. Långt borta svarar fåglar med samma melodi.",
            "Du har fått Vindharpan att spela igen!"
          ],
          klar: ["Vindharpan spelar en mjuk melodi. Regnbågen lyser över molnen."],
          slutBanner: "Vindharpan spelar igen!" },
        { typ: "npc", namn: "Molnlammet Ulla", figur: "igelkott", byt: { N: "L", n: "w", s: "P" }, x: 4, y: 5, prat: [
          { om: "harpaKlingar", rader: ["Bä-ä! Hör du harpan? Jag har inte hört något så vackert på hundra moln-år."] },
          { om: "askarBesegrad", rader: ["Bä-ä! Du har Regnbågsstenen! Lägg den i harpan, här uppe vid molnkanten!"] },
          { om: "bronKlar", rader: ["Bommarna på Vindbron ligger nere! Nu kan du gå ända upp till Stormtoppen.", "Åskar är stark, men han måste vila ibland. Bä-ä!"] },
          { rader: [
            "Bä-ä! En besökare från marken! Jag heter Ulla och jag är ett molnlamm.",
            "Det här är Vindharpan. När den spelar lyser regnbågen över hela Molnriket.",
            "Men Stormfågeln Åskar tog Regnbågsstenen och flög upp till Stormtoppen. Nu är harpan tyst, och molnen blir blekare.",
            "Vägen dit går över Vindbron, norrut. Den är full av röda och blå bommar – när en går ner går en annan upp."
          ] }
        ] }
      ]
    },

    vindbron: {
      namn: "Vindbron",
      plats: [1, 1],
      vaxelKlar: "bronKlar",
      karta: [
        "~~~~~~~SS~~~~~~~",
        "~~~~~~~SSS~~~~~~",
        "~~~~~~~AA~~~~~~~",
        "~~~~~~SSS~~~~~~~",
        "~~~~~~~BB~~~~~~~",
        "~~~~~~~SSS~~~~~~",
        "~~~~~~~AA~~~~~~~",
        "SSSSSSSSSSSSSSSS",
        "~SSSSSSSSSSSSSS~",
        "~~~SSSSSSSSSS~~~",
        "~~~~~~~SS~~~~~~~"
      ],
      saker: [
        { typ: "spak", x: 11, y: 8 },
        { typ: "spak", x: 9, y: 5 },
        { typ: "spak", x: 6, y: 3 },
        { typ: "spak", x: 9, y: 1, flagga: "bronKlar",
          text: ["Du drar i den stora spaken. Alla bommar sjunker ner i molnen.", "Vindbron är öppen hela vägen till Stormtoppen!"] },
        { typ: "npc", namn: "Vindtärnan Tilda", figur: "hager", byt: { L: "w", e: "C", Y: "o", y: "y" }, x: 3, y: 8, prat: [
          { om: "bronKlar", rader: ["Tjirr! Bommarna ligger nere. Väster om bron sjunger stenarna i Molnträdgården, och österut ligger Regnbågsbrunnen."] },
          { rader: [
            "Tjirr! Ska du upp till Stormtoppen? Då måste du förbi bommarna.",
            "Slå på spaken här på bron. Gå så långt du kan, och slå på nästa spak när du står still framför en bom.",
            "Högst upp sitter den stora spaken. Den får alla bommar att lägga sig för gott."
          ] }
        ] }
      ]
    },

    molntradgarden: {
      namn: "Molnträdgården",
      plats: [0, 1],
      flugor: true,
      klang: { ordning: ["gron", "bla", "guld", "bla"], flagga: "molnKlang", text: ["Stenarna sjunger som vinden i harpan. Ett moln öppnar sig – och där ligger en kista!"] },
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~~SSSSSSSSSS~~~",
        "~~SS.,....,.SS~~",
        "~SS..........SS~",
        "~S...T....T...S~",
        "~S............S~",
        "~SS....::....SS~",
        "~SSSSSS::SSSSSSS",
        "~~SS.b.SSS.b.S~~",
        "~~~SSSSSSSSSS~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "klangsten", farg: "bla", x: 3, y: 3 },
        { typ: "klangsten", farg: "gron", x: 12, y: 3 },
        { typ: "klangsten", farg: "guld", x: 7, y: 6 },
        { typ: "portal", figur: "pepparkakshus", x: 13, y: 5, om: "harpaKlingar", till: { varld: "godisriket", rum: "sockertorget", x: 2, y: 2.4, riktning: "ner", namn: "Godisriket" } },
        { typ: "kista", x: 7.5, y: 2, om: "molnKlang", flagga: "kistaMolnKlang", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är mjuk som ett moln och varm som solen."] },
        { typ: "npc", namn: "Snöugglan Snöa", figur: "uggla", byt: { n: "L", t: "w", T: "C", N: "e" }, x: 2, y: 5, prat: [
          { om: "molnKlang", rader: ["Hoo... stenarna sjöng fint. Det var länge sedan någon kunde visan."] },
          { inte: "kapp", rader: ["Hoo... utan något att knacka med blir det ingen sång."] },
          { rader: [
            "Hoo... jag är Snöa. Jag lyssnar på vinden här i trädgården.",
            "De tre sångstenarna kan Vindharpans visa. Den går så här:",
            "Först den gröna som trädgården,\nsedan den blå som himlen,\nsedan den gyllene som solen,\nsist den blå en gång till.",
            "Knacka på dem med käppen, i den ordningen."
          ] }
        ] },
        { typ: "bagge", x: 10, y: 5, byt: { p: "w", P: "C", E: "b" } },
        { typ: "blomma", x: 12, y: 8, flagga: "blomma_molntradgarden" },
        { typ: "sak", sak: "hjarta", x: 11, y: 8, gomd: true, inte: "hjartaMolnbuske", flagga: "hjartaMolnbuske",
          text: ["Inne i molnbusken låg en hjärtbehållare!", "Du orkar lite mer nu."] }
      ]
    },

    regnbagsbrunnen: {
      namn: "Regnbågsbrunnen",
      plats: [2, 1],
      grind: "brunnMal",
      malen: { flagga: "brunnMal", text: ["Båda tavlorna lyser! Längst ner vid brunnen glider en grind upp."] },
      dorrar: [{ x: 13, y: 1, till: { rum: "askgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~SSSSSSSSSSSj~~",
        "~SSSSSSSSSSSSSS~",
        "~SS~~~~~~~~~~SS~",
        "~SS~~~~~~~~~~SS~",
        "~SS~~~~~~~~~~SS~",
        "~SSSSSSSSSSSSSS~",
        "SSSSSSSSSSSSSSS~",
        "~SSSSSS~G~SSSSS~",
        "~~~~~~~~S~~~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "portal", figur: "ballongportal", x: 13, y: 6, om: "harpaKlingar", till: { varld: "ballongfarden", rum: "starton", x: 2, y: 2.4, riktning: "ner", namn: "Ballongfärden" } },
        { typ: "mal", x: 5, y: 4 },
        { typ: "mal", x: 10, y: 4 },
        { typ: "kista", x: 8, y: 9, flagga: "kistaRegnbage", innehall: "skatt",
          text: ["Du hittade en skatt!", "Regnbågens gömda guld. +500 poäng!"] },
        { typ: "bagge", x: 12, y: 6, byt: { p: "w", P: "C", E: "b" } },
        { typ: "blomma", x: 2, y: 2, flagga: "blomma_regnbagsbrunnen" },
        { typ: "npc", namn: "Molnfisken Bubbla", figur: "groda", byt: { g: "c", G: "b", l: "w" }, x: 3, y: 6, prat: [
          { om: "kistaRegnbage", rader: ["Blubb! Du hittade guldet i brunnen. Det sägs att det ligger där regnbågen slutar."] },
          { rader: [
            "Blubb! Jag är Bubbla. Jag simmar i himlen – det är lättare än det låter.",
            "Ser du de två tavlorna ute i brunnen? Ingen kan gå dit. Men den som träffar båda öppnar grinden längst ner.",
            "Och taggsnåret i hörnet där uppe... bakom det mullrar det ibland. Som åska."
          ] }
        ] }
      ]
    },

    stormtoppen: {
      namn: "Stormtoppen",
      plats: [1, 0],
      musik: "troll",
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~SSSSSSSSSSSSSS~",
        "~SS#SSSSSSSS#SS~",
        "~SSSSSSSSSSSSSS~",
        "~SSSSSSSSSSSSSS~",
        "~SSSSSSSSSSSSSS~",
        "~SSSSSS#SSSSSSS~",
        "~SSSSSSSSSSSSSS~",
        "~SSSSSSSSSSSSSS~",
        "~~SSSSSSSSSSSS~~",
        "~~~~~~~SS~~~~~~~"
      ],
      saker: [
        { typ: "orn", namn: "Stormfågeln Åskar", x: 7, y: 2, hp: 4, flagga: "askarBesegrad", inte: "askarBesegrad", pinnar: [[3, 2], [12, 2], [7, 6]],
          byt: { L: "p", e: "E" },
          hjalpare: { namn: "Molnlammet Ulla", figur: "igelkott", byt: { N: "L", n: "w", s: "P" }, kast: "snoboll" },
          halsning: [
            "KRRA-BOOM! Vem klampar på mina moln?",
            "Jag är Stormfågeln Åskar! Regnbågsstenen är MIN nu – den glittrar så fint i mitt bo.",
            "Vill du ha den? Då får du fånga mig först!"
          ],
          slut: [
            "Åskar tappar några fjädrar och landar tungt på molnet.",
            "\"Krra... okej. Ta stenen. Jag ville bara ha något som glittrade.\"",
            "Stormfågeln skakar sig och flyger iväg – och för första gången på länge blir himlen lugn."
          ] },
        { typ: "sak", sak: "regnbagssten", x: 7.5, y: 4, om: "askarBesegrad", inte: "tagitRegnbage", flagga: "tagitRegnbage",
          text: ["Du fick Regnbågsstenen!", "Den skimrar i alla färger. Den hör hemma i Vindharpan i Molnporten."] },
        { typ: "sak", sak: "hjarta", x: 7.5, y: 8, om: "askarBesegrad", inte: "hjartaAskar", flagga: "hjartaAskar",
          text: ["Du hittade en hjärtbehållare i Åskars bo!", "Du orkar lite mer nu."] }
      ]
    },

    askgrottan: {
      namn: "Åskgrottan",
      inne: true,
      morker: 0.55,
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuCuuuuuuuuuuCuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuVVuuVVuuuuV",
        "VuuuuVuuuuVuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuCuuuuuuuuuuCuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "regnbagsbrunnen", x: 13, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 5, flagga: "kistaAskgrottan", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den surrar lite, som om det fanns en liten åska inuti."] },
        { typ: "fladdermus", x: 3, y: 3 },
        { typ: "fladdermus", x: 12, y: 6 },
        { typ: "guld", x: 3, y: 8, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 12, y: 8, varde: 20, figur: "stjarndamm" }
      ]
    }
  }
};
