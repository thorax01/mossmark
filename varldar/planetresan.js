// Planetresan – genom teleskopet i Observatoriet (Skymningsskogen), när månen är tänd.
//
// Kometen Kaos har slungat iväg tre stjärnungar. Rädda Glimt, Blink och Tindra, så öppnas
// vägen till Solens bana. Rymdvarelserna berättar riktiga fakta om planeterna.
//
// Nya saker:
//   Kometen är en "orn" med komet: true. Den flyger runt solen i en bana (den prickade
//   ringen). Knuffa planeter ("sten" med planet: true) ut på banan – kraschar kometen in i
//   en planet blir den liggande en stund, och då kan man slå den.
// Elaka: meteoriter och drönare. Snälla: rymdvarelser och stjärnungar.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.planetresan = {
  ledtradar: [
    { inte: "glimtFri", text: "På Mars (väster om Rymdstationen): knuffa stenen åt höger, upp på plattan." },
    { inte: "blinkFri", text: "Vid Saturnus ringar (öster om Rymdstationen): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "halLas", text: "På Merkurius (väster om Jupiters måne) finns en kista med en nyckel. Den passar dörren i månens östra vägg." },
    { inte: "tindraFri", text: "Bakom den låsta dörren på Jupiters måne ligger Svarta hålets kammare. Prata med Tindra!" },
    { inte: "kometBesegrad", text: "Knuffa planeterna ut på kometens prickade bana. När kometen kraschar in i en planet blir den liggande – slå till!" },
    { text: "Rymden är lugn igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Planetresan",
  start: { rum: "stationen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "stationen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar i rymdstationens mjuka säte.", "Orbit: \"Blipp! Där är du. Akta dig för meteoriterna!\""],
  intro: [
    "Du tittar i teleskopet – och plötsligt svävar du ut bland stjärnorna!",
    "Du landar i en liten rymdstation. Genom fönstren syns planeter i alla färger.",
    "En komet susar förbi och skrattar: \"Alla stjärnor är MINA leksaker!\""
  ],
  farger: { T: "#c8643c", t: "#9e4a2c" },
  morker: 0.22, morkerFarg: "10,10,40",
  flugFlagga: "kometBesegrad",
  resa: { rum: "stationen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "meteoritgrottan", namn: "Meteoritgrottan", ledtrad: "I Rymdstationens södra vägg har en platta spruckit. Skjut på den!" }
  ],
  musik: "planet",
  golv: "o",

  rum: {
    stationen: {
      namn: "Rymdstationen",
      plats: [1, 2],
      inne: true,
      dorrar: [{ x: 12, y: 10, till: { rum: "meteoritgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "8888888778888888",
        "8777777777777778",
        "8777777777777778",
        "8778777777778778",
        "8777777777777778",
        "7777777777777777",
        "8777777777777778",
        "8778777777778778",
        "8777777777777778",
        "8777777777777778",
        "888888888888K888"
      ],
      saker: [
        { typ: "portal", figur: "teleskop", x: 2, y: 1, vaken: true, till: { varld: "skymningsskogen", rum: "observatoriet", x: 10.5, y: 7.4, riktning: "vanster", namn: "Skymningsskogen (Observatoriet)" } },
        { typ: "npc", namn: "Rymdvarelsen Orbit", figur: "alien", byt: { l: "c", g: "b" }, x: 5, y: 2, prat: [
          { om: "kometBesegrad", rader: ["Blipp! Kometen har lovat att bara flyga i sin egen bana nu. Tack!"] },
          { rader: [
            "Blipp! Hej! Jag är Orbit. Välkommen till min rymdstation!",
            "Kometen Kaos har slungat iväg tre stjärnungar: Glimt, Blink och Tindra.",
            "Glimt landade på Mars i väster och Blink vid Saturnus ringar i öster.",
            "Visste du att solen är en stjärna? Den är så stor att över en miljon jordklot skulle få plats i den!"
          ] }
        ] },
        { typ: "npc", namn: "Rymdvarelsen Nebula", figur: "alien", byt: { l: "P", g: "p" }, x: 11, y: 7, prat: [
          { om: "kometBesegrad", rader: ["Blopp! Nu lyser alla stjärnor på sina platser igen."] },
          { rader: [
            "Blopp! Jag är Nebula.",
            "En komet är en stor snöboll av is och damm. När den kommer nära solen får den en lång, lysande svans!",
            "Och bakom den spruckna plattan i södra väggen finns en grotta full av meteoriter..."
          ] }
        ] },
        { typ: "bagge", figur: "dronare", fart: 0.5, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_stationen" }
      ]
    },

    mars: {
      namn: "Mars",
      plats: [0, 2],
      jorden: [13.5, 0.6],
      platta: "glimtFri",
      grind: "glimtFri",
      plattaText: ["Stenen glider upp på plattan – klonk!", "Buren öppnas. Glimt är fri!"],
      golv: "S",
      karta: [
        "kkkkkkkkkkkkkkkk",
        "kSSSSSSSSSSSSSSk",
        "kSWWWWSSSSSS#SSk",
        "kSWSSWSSSSSSSSSk",
        "kSWSSWSSSSSSSSSk",
        "kSWGGWSSSSSSSSSS",
        "kSSSSSSSSSSSSSSk",
        "kSSSSSSSSSS_#SSk",
        "kSSSSSSSSSSSSSSk",
        "kSSS#SSSSSSSSSSk",
        "kkkkkkkkkkkkkkkk"
      ],
      saker: [
        { typ: "sten", byt: { e: "r", E: "R", L: "o" }, x: 6, y: 7 },
        { typ: "npc", namn: "Stjärnungen Glimt", figur: "stjarnunge", x: 3.5, y: 3.5, prat: [
          { om: "kometBesegrad", rader: ["Glimt glimt! Jag lyser starkast av alla nu!"] },
          { om: "glimtFri", rader: [
            "Glimt! Fri! Tack! Jag heter Glimt.",
            "Kometen flyger runt och runt solen i en bana. Man kan se banan som en prickad ring.",
            "Om en planet står i vägen kraschar den! Då kan du slå till."
          ] },
          { rader: [
            "Hjälp! Jag sitter fast i en gammal rymdbur!",
            "Den öppnas om stenen hamnar på plattan. Knuffa den åt höger!"
          ] }
        ] },
        { typ: "npc", namn: "Marsbon Rosti", figur: "alien", byt: { l: "o", g: "r" }, x: 12, y: 4, prat: [
          { rader: [
            "Blipp! Jag bor på Mars. Visste du att Mars är röd för att marken är full av rost?",
            "Om stenen fastnar kan du gå ut och in igen, så ligger den där den låg först."
          ] }
        ] },
        { typ: "bagge", figur: "meteor", fart: 0.6, poang: 15, x: 10, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "glimtFri", flagga: "kistaMars", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är röd som Mars."] }
      ]
    },

    saturnus: {
      namn: "Saturnus ringar",
      plats: [2, 2],
      jorden: [2.5, 0.6],
      grind: "blinkFri",
      malen: { flagga: "blinkFri", tid: 600, text: ["Alla tre måltavlorna blinkar!", "Isringen spricker – Blink är fri!"] },
      karta: [
        "kkkkkkkkkkkkkkkk",
        "kooooooooooooook",
        "koooooooooWWWWok",
        "koooooooooWooWok",
        "koooocooooWooWok",
        "ooooooooooWGGWok",
        "kooooooooooooook",
        "kooooooooooooook",
        "kooocooooooocook",
        "kooooooooooooook",
        "kkkkkkkkkkkkkkkk"
      ],
      saker: [
        { typ: "mal", x: 2, y: 8 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 8 },
        { typ: "npc", namn: "Stjärnungen Blink", figur: "stjarnunge", byt: { y: "c" }, x: 11.5, y: 3.5, prat: [
          { om: "kometBesegrad", rader: ["Blink blink! Nu blinkar jag av glädje!"] },
          { om: "blinkFri", rader: [
            "Blink! Tack! Jag heter Blink.",
            "Tindra, vår minsta, är inlåst vid Svarta hålet. Dörren finns på Jupiters måne.",
            "Nyckeln? Kometen tappade den på Merkurius!"
          ] },
          { rader: [
            "Blink! Hjälp! Jag har frusit fast i en isring!",
            "Ringen spricker om alla tre måltavlorna blinkar på en gång. Skjut på dem!",
            "Visste du att Saturnus ringar är gjorda av is och sten? Miljarder små bitar!"
          ] }
        ] },
        { typ: "bagge", figur: "meteor", fart: 0.6, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "dronare", fart: 0.5, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_saturnus" }
      ]
    },

    manen: {
      namn: "Jupiters måne",
      plats: [1, 1],
      jorden: [3.5, 0.6],
      grind: ["glimtFri", "blinkFri", "tindraFri"],
      las: {
        flagga: "halLas",
        lastText: ["Dörren är låst. Därinne lyser något svagt och snyftar."],
        oppnaText: ["Nyckeln passar! Dörren glider upp med ett väsande ljud."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "svartahalet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "kkkkkkkGGkkkkkkk",
        "kooooooooooooook",
        "koocooooooooocok",
        "kooooooooooooook",
        "kooooooooooooook",
        "oooooooooooooooL",
        "kooooooooooooook",
        "koocooooooooocok",
        "kooooooooooooook",
        "kooooooooooooook",
        "kkkkkkkookkkkkkk"
      ],
      saker: [
        { typ: "npc", namn: "Rymdvarelsen Jovi", figur: "alien", byt: { l: "y", g: "n" }, x: 10, y: 3, prat: [
          { om: "kometBesegrad", rader: ["Blipp! Jupiter är glad igen. Lyssna – han mullrar av glädje!"] },
          { rader: [
            "Blipp! Jag bor på en av Jupiters månar. Jupiter har nästan hundra månar!",
            "Porten norrut leder till Solens bana. Den öppnas när alla tre stjärnungarna är tillbaka.",
            "Jupiter är den största planeten. Den röda fläcken på den är en storm som har blåst i flera hundra år!"
          ] }
        ] },
        { typ: "bagge", figur: "meteor", jagar: true, fart: 0.55, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "dronare", fart: 0.5, poang: 15, x: 11, y: 8 }
      ]
    },

    merkurius: {
      namn: "Merkurius",
      plats: [0, 1],
      jorden: [13.5, 0.6],
      morker: 0.1, morkerFarg: "120,60,10",
      karta: [
        "kkkkkkkkkkkkkkkk",
        "koooooooooooFFok",
        "ko######oooooFok",
        "ko#oooo#ooocoook",
        "ko#oooo#oooooook",
        "ko#oooo#oooooooo",
        "ko###o##oooooook",
        "kooooooooooooook",
        "koooFooooocoooFk",
        "koooFFooooooooFk",
        "kkkkkkkkkkkkkkkk"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaMerkurius", innehall: "nyckel",
          text: ["Du hittade en nyckel som glöder av värme!", "Den passar nog dörren på Jupiters måne."] },
        { typ: "npc", namn: "Rymdvarelsen Hetta", figur: "alien", byt: { l: "o", g: "R" }, x: 12, y: 4, prat: [
          { om: "kistaMerkurius", rader: ["Blipp! Bra! Skynda dig till Jupiters måne!"] },
          { rader: [
            "Blipp! Jag bor på Merkurius, planeten närmast solen. Här är det jättevarmt på dagen!",
            "Men på natten blir det iskallt, för Merkurius har ingen luft som håller kvar värmen.",
            "Kometen tappade en nyckel innanför stenarna. Ingången är på södra sidan."
          ] }
        ] },
        { typ: "bagge", figur: "meteor", jagar: true, fart: 0.55, poang: 15, x: 10, y: 7 },
        { typ: "bagge", figur: "meteor", fart: 0.6, poang: 15, x: 6, y: 8 },
        { typ: "blomma", x: 9, y: 1, flagga: "blomma_merkurius" }
      ]
    },

    svartahalet: {
      namn: "Svarta hålets kammare",
      inne: true,
      morker: 0.5, morkerFarg: "10,0,30",
      karta: [
        "8888888888888888",
        "8777777777777778",
        "8778777777778778",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8778777777778778",
        "8777777777777778",
        "8777777777777778",
        "8888888QQ8888888"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "manen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Stjärnungen Tindra", figur: "stjarnunge", byt: { y: "P" }, x: 7.5, y: 2.5, prat: [
          { om: "kometBesegrad", rader: ["Tindra! Kometen sa förlåt. Han ville bara ha någon att leka med där ute i mörkret."] },
          { om: "tindraFri", rader: ["Tindra! Nu är vi alla tre fria! Porten till Solens bana står öppen!"] },
          { satt: "tindraFri", poang: 100, rader: [
            "Tindra! Du hittade mig! Det var så mörkt här vid svarta hålet!",
            "Jag heter Tindra. Är Glimt och Blink fria också? Hurra!",
            "Nu när vi alla tre är fria öppnas porten till Solens bana, norr om Jupiters måne.",
            "Knuffa planeterna ut på kometens bana, så kraschar han!"
          ] }
        ] },
        { typ: "bagge", figur: "dronare", jagar: true, fart: 0.5, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "dronare", jagar: true, fart: 0.5, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 5, y: 5, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 10, y: 5, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 2, y: 8, varde: 50, flagga: "halGuldA" },
        { typ: "guld", x: 13, y: 8, varde: 50, flagga: "halGuldB" }
      ]
    },

    solbanan: {
      namn: "Solens bana",
      plats: [1, 0],
      jorden: [13.5, 0.6],
      karta: [
        "kkkkkkkkkkkkkkkk",
        "kooooooooooooook",
        "kooooooooooooook",
        "kooooooooooooook",
        "kooooooooooooook",
        "kooooooooooooook",
        "kooooooooooooook",
        "kooooooooooooook",
        "kooooooooooooook",
        "kooooooooooooook",
        "kkkkkkkookkkkkkk"
      ],
      saker: [
        { typ: "dekor", figur: "solkalla", stor: true, platt: true, x: 7, y: 4, inte: "kometBesegrad" },
        { typ: "sten", figur: "planet_mars", planet: true, x: 7, y: 9, inte: "kometBesegrad" },
        { typ: "sten", figur: "planet_jupiter", planet: true, x: 2, y: 9, inte: "kometBesegrad" },
        { typ: "sten", figur: "planet_saturnus", planet: true, x: 13, y: 9, inte: "kometBesegrad" },
        { typ: "orn", figur: "komet", namn: "Kometen Kaos", x: 7, y: 2, hp: 3, flagga: "kometBesegrad", inte: "kometBesegrad",
          komet: true, pinnar: [[7, 5]],
          hjalpare: { namn: "Rymdvarelsen Orbit", figur: "alien", byt: { l: "c", g: "b" }, kast: "stjarna" },
          halsning: [
            "WHOOOSH! VEM ÄR DET SOM SVÄVAR I MIN BANA?",
            "Jag är Kometen Kaos, den snabbaste i hela solsystemet!",
            "Ingen kan fånga mig – jag flyger runt och runt och runt! Whoosh!"
          ],
          kraschText: ["KRASCH! Kometen flyger rakt in i planeten!", "Den ligger alldeles yr på marken. Slå till med käppen – eller skjut!"],
          kraschKort: "KRASCH! Slå till!",
          slut: [
            "Kometen Kaos snurrar långsammare och långsammare, och lägger sig till rätta.",
            "\"Phew... Jag ville bara ha någon att leka med. Det är så tomt och mörkt mellan planeterna.\"",
            "Stjärnungarna lyser upp runt honom. \"Vi kan leka med dig! Vi kan lysa upp vägen när du flyger!\"",
            "Kometen ler och viftar med sin glittrande svans. Han lovar att flyga i sin egen bana från och med nu."
          ] },
        { typ: "npc", namn: "Kometen Kaos", figur: "komet_sitt", stor: true, x: 7, y: 3, om: "kometBesegrad", prat: [
          { rader: [
            "Whoosh... förlåt för allt kaos, lilla vän.",
            "Ta min stjärnkarta som minne. Jag har ritat alla planeter på den."
          ] }
        ] },
        { typ: "npc", namn: "Stjärnungen Glimt", figur: "stjarnunge", x: 4, y: 6, om: "kometBesegrad", prat: [
          { rader: ["Glimt! Vi ska lysa upp kometens svans så att den glittrar ännu mer!"] }
        ] },
        { typ: "npc", namn: "Stjärnungen Blink", figur: "stjarnunge", byt: { y: "c" }, x: 11, y: 6, om: "kometBesegrad", prat: [
          { rader: ["Blink! Kom tillbaka och titta på stjärnorna!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "kometBesegrad", inte: "hjartaKomet", flagga: "hjartaKomet",
          text: ["Kometen tappade en hjärtbehållare!", "Den glittrar som stjärnstoft."] },
        { typ: "kista", x: 10, y: 9, om: "kometBesegrad", flagga: "kistaKomet", innehall: "stjarnkarta",
          text: ["Du fick stjärnkartan!", "Alla planeter och stjärnor finns på den."] }
      ]
    },

    meteoritgrottan: {
      namn: "Meteoritgrottan",
      inne: true,
      morker: 0.45, morkerFarg: "10,10,40",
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
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "stationen", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaMeteor", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den kom flygande från rymden för länge sedan."] },
        { typ: "guld", x: 5, y: 6, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 10, y: 6, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 7.5, y: 8, varde: 50, flagga: "meteorGuldA" },
        { typ: "npc", namn: "Rymdvarelsen Krater", figur: "alien", byt: { l: "e", g: "E" }, x: 12, y: 8, prat: [
          { rader: [
            "Blipp! Du hittade min samling! Alla de här stenarna har fallit från rymden.",
            "En sådan sten heter meteorit när den har landat. Ta kistan, du!"
          ] }
        ] }
      ]
    }
  }
};
