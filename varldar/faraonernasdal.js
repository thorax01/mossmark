// Faraonernas dal – bakom den nya portalen i Oasen (Hägringsöknen), som vaknar
// när källan porlar igen.
//
// Längs Nilen vilar drottning Kleopatras rubin längst in i den stora pyramiden.
// Mumiefaraon Grymhotep har vaknat och tagit pyramiden i besittning, och hans
// arga mumier vandrar omkring i dalen. Men alla mumier är inte arga: de snälla
// mumierna (cyan ögon) hjälper dig, de arga (röda ögon) jagar dig.
//
// Vägen: sångstenarna på Obelisktorget ger nyckeln till pyramidens port. Inne
// i pyramiden tänder man fyra facklor, hittar rätt väg genom Hieroglyfgångarna
// (följ den tända facklan), besegrar faraon och hittar rubinen i Kleopatras kammare.
//
// Arga mumier är "bagge" med figur "mumie_ond", jagar: true (går mot spelaren).
// smartaMonster: true gör att de hittar runt väggar och stenar i stället för att fastna.
// Faraon är en "haxa" med figur "faraon" (egna repliker: igen, skoldText).

window.VARLDAR = window.VARLDAR || {};

VARLDAR.faraonernasdal = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "obeliskKlang", text: "På Obelisktorget (norr om Nilstranden): läs hieroglyferna på skylten och knacka på sångstenarna i samma ordning. Då dyker en kista med en nyckel upp." },
    { inte: "pyramidLas", text: "Gå norrut till den stora pyramiden och lås upp porten med nyckeln från Obelisktorget." },
    { inte: "pyramidFacklor", text: "Inne i pyramiden: tänd alla fyra facklorna i Ingångsgången med din fackla eller lykta." },
    { inte: "faraonBesegrad", text: "I Hieroglyfgångarna: gå mot den tända facklan i varje rum. Mumiefaraon Grymhotep blir yr när han har kastat sina förbannelser – slå honom då." },
    { inte: "tagitRubin", text: "Kleopatras rubin ligger i kammaren bakom Faraonens sal." },
    { inte: "sfinxGrind", text: "Hos Sfinxen (väster om Obelisktorget): knuffa stenen åt vänster och sedan ner i gropen mellan klipporna." },
    { text: "Kleopatras rubin är hittad och mumierna kan vila i frid! Se 🎒 för det som är kvar." }
  ],
  namn: "Faraonernas dal",
  smartaMonster: true,
  start: { rum: "nilstranden", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "nilstranden", x: 7.5, y: 5.4, riktning: "upp" },
  vaknaText: ["Du vaknar i skuggan av en palm vid Nilen.", "Linda: \"Oj då! Vila lite. De arga mumierna är starka, men långsamma.\""],
  intro: [
    "Portalen blänker som vatten i solen – och du kliver ut på en strand vid en bred, lugn flod.",
    "Palmer och papyrus vajar i vinden. Långt bort i norr reser sig en väldig pyramid mot himlen.",
    "Något rör sig bakom en palm... en mumie! Men den vinkar glatt åt dig."
  ],
  farger: { T: "#e9cf8f", t: "#c79b58", g: "#6aa84f", G: "#3d7a3a", l: "#a4d36a", L: "#e6d3a0", e: "#c4a46a", E: "#8a6d3f" },
  morker: 0, morkerTand: 0.3, morkerFarg: "70,25,45", // när rubinen är hittad faller en varm solnedgång
  flugFlagga: "tagitRubin",
  resa: { rum: "nilstranden", x: 7.5, y: 5.4 },
  hemligheter: [
    { rum: "skarabegrottan", namn: "Skarabégrottan", ledtrad: "I Gravfältets nordöstra hörn växer ett taggsnår. Bakom det krafsar små skalbaggar." }
  ],
  musik: "nil",
  golv: "S",

  rum: {
    nilstranden: {
      namn: "Nilstranden",
      plats: [1, 2],
      karta: [
        "YYYYYYY::YYYYYYY",
        "Y.S..,.::..,..SY",
        "YSS....::.....SY",
        "Y..hh..::..b..SY",
        "Y.hhh..::.....SY",
        "Y......::......Y",
        "Y,....S::S....,Y",
        "YSSSSSSSSSSSSSSY",
        "~~~vv~~~~~~vv~~~",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "hagringsoknen", rum: "oasen", x: 13, y: 2.4, riktning: "ner", namn: "Hägringsöknen (Oasen)" } },
        { typ: "npc", namn: "Mumien Linda", figur: "mumie", anim: ["mumie", "mumie_2"], animFart: 50, x: 5, y: 5, prat: [
          { om: "tagitRubin", rader: ["Rubinen är hittad! Hör du? Hela dalen sjunger. Tack, vän – nu kan vi mumier vila i frid."] },
          { om: "faraonBesegrad", rader: ["Grymhotep är besegrad! Rubinen ligger i Kleopatras kammare, bakom hans sal. Skynda!"] },
          { om: "pyramidLas", rader: ["Pyramiden är öppen! Därinne är det mörkt, och gångarna ser likadana ut. Följ ljuset, sa min mormor alltid."] },
          { rader: [
            "Hej! Bli inte rädd – jag är en snäll mumie. Jag heter Linda. Det är för att jag är inlindad, förstår du.",
            "Här i dalen vilar drottning Kleopatras rubin, längst in i den stora pyramiden i norr.",
            "Men Mumiefaraon Grymhotep har vaknat. Han vill ha rubinen själv, och hans arga mumier vandrar runt överallt.",
            "Du känner igen dem på de röda ögonen. Vi snälla mumier har blå ögon.",
            "Pyramidens port är låst. Nyckeln gömde de gamla prästerna vid obeliskerna, norr om här."
          ] }
        ] },
        { typ: "blomma", x: 13, y: 1, flagga: "blomma_nilstranden" },
        { typ: "sak", sak: "hjarta", x: 11, y: 3, gomd: true, inte: "hjartaNilbuske", flagga: "hjartaNilbuske",
          text: ["Under busken låg en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "krabba", x: 4, y: 7, byt: { r: "g", R: "G" } },
        { typ: "krabba", x: 11, y: 7, byt: { r: "g", R: "G" } }
      ]
    },

    obeliskplatsen: {
      namn: "Obelisktorget",
      plats: [1, 1],
      klang: { ordning: ["bla", "guld", "gron", "guld"], flagga: "obeliskKlang", text: ["Obeliskerna sjunger prästernas gamla sång! Ur sanden stiger en kista."] },
      skyltar: { "3,4": ["Hieroglyfer, inristade i sten:", "Ögat (blått) – Solen (guld) –\nPapyrusen (grön) – Solen igen."] },
      karta: [
        "YYYYYYY::YYYYYYY",
        "Y,....S::S....,Y",
        "Y..I..S::S..I..Y",
        "Y.....S::S.....Y",
        "Y..s..S::S.....Y",
        "::::::::::::::::",
        "Y.....S::S.....Y",
        "Y..I..S::S..I..Y",
        "Y.....S::S.....Y",
        "Y,....S::S....,Y",
        "YYYYYYY::YYYYYYY"
      ],
      saker: [
        { typ: "klangsten", farg: "bla", x: 10, y: 3 },
        { typ: "klangsten", farg: "gron", x: 4, y: 7 },
        { typ: "klangsten", farg: "guld", x: 11, y: 8 },
        { typ: "kista", x: 12, y: 4, om: "obeliskKlang", flagga: "kistaObelisk", innehall: "nyckel",
          text: ["Du hittade en gammal nyckel av guld!", "Den är formad som en skarabé. Den passar säkert pyramidens port."] },
        { typ: "npc", namn: "Gamle mumien Ramsy", figur: "mumie", byt: { w: "T", L: "t" }, x: 13, y: 3, prat: [
          { om: "obeliskKlang", rader: ["Ahh, den gamla sången! Jag har inte hört den på tretusen år. Ta nyckeln till pyramiden, unga vän."] },
          { inte: "kapp", rader: ["Utan något att knacka med sjunger inga stenar."] },
          { rader: [
            "Hmm? En levande! Välkommen. Jag är Ramsy, den äldsta mumien i dalen. Lite dammig, men pigg.",
            "Prästerna gömde pyramidens nyckel här. Den kommer fram när obeliskernas sångstenar sjunger rätt sång.",
            "Sången står skriven på skylten, med hieroglyfer. Knacka på stenarna i samma ordning.",
            "Och akta dig för de rödögda. De går långsamt – men de ger aldrig upp."
          ] }
        ] },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.3, x: 4, y: 2 },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.3, x: 11, y: 6 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_obelisk" }
      ]
    },

    sfinxen: {
      namn: "Sfinxen",
      plats: [0, 1],
      grind: "sfinxGrind",
      platta: "sfinxGrind",
      plattaText: ["Stenen sjunker ner i gropen.", "Sfinxen blinkar långsamt – och en liten stenport i hörnet glider upp."],
      karta: [
        "YYYYYYYYYYYYYYYY",
        "Y.....#..#.....Y",
        "Y.....#..#.....Y",
        "Y..#...........Y",
        "Y..#_#.........Y",
        "Y..###.........:",
        "Y.........,....Y",
        "Y####..........Y",
        "Y#..G....h.....Y",
        "Y####....h...,.Y",
        "YYYYYYYYYYYYYYYY"
      ],
      saker: [
        { typ: "npc", namn: "Sfinxen", figur: "sfinx", stor: true, x: 7, y: 1, prat: [
          { om: "sfinxGrind", rader: ["Rätt svar, liten vandrare. Den som tänker innan den knuffar kommer långt."] },
          { rader: [
            "Jag är Sfinxen. Jag har vaktat dalen i femtusen år, och jag älskar gåtor.",
            "Här är en: Vad går på fyra ben på morgonen, på två mitt på dagen och på tre på kvällen?",
            "...Människan förstås! Hon kryper som liten, går som vuxen och tar en käpp när hon blir gammal. Som du, med din käpp.",
            "Nu en gåta utan ord: stenen där borta längtar hem till sin grop. Knuffa den åt vänster tills den stannar – och sedan nedåt.",
            "Den som löser den får det jag gömt i hörnet."
          ] }
        ] },
        { typ: "sten", x: 9, y: 3 },
        { typ: "kista", x: 2, y: 8, flagga: "kistaSfinx", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är dekorerad med sfinxens leende."] },
        { typ: "blomma", x: 13, y: 9, flagga: "blomma_sfinxen" }
      ]
    },

    gravfaltet: {
      namn: "Gravfältet",
      plats: [2, 1],
      grind: "gravMal",
      malen: { flagga: "gravMal", text: ["Båda skarabéerna lyser! Nere vid graven glider en stenport upp."] },
      dorrar: [{ x: 14, y: 1, till: { rum: "skarabegrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "YYYYYYYYYYYYYYYY",
        "Y..I...I...I..jY",
        "Y..............Y",
        "Y..............Y",
        "Y..............Y",
        ":..............Y",
        "Y..I...I...I...Y",
        "Y..............Y",
        "Y.....#GG#.....Y",
        "Y,....#..#.....Y",
        "YYYYYYYYYYYYYYYY"
      ],
      saker: [
        { typ: "mal", x: 2, y: 3 },
        { typ: "mal", x: 13, y: 3 },
        { typ: "kista", x: 7.5, y: 9, flagga: "kistaGravfaltet", innehall: "skatt",
          text: ["Du hittade en skatt!", "Guldsmycken från en glömd grav. +500 poäng!"] },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.3, x: 5, y: 4 },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.3, x: 10, y: 7 },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.3, x: 12, y: 2 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_gravfaltet" }
      ]
    },

    skarabegrottan: {
      namn: "Skarabégrottan",
      inne: true,
      golv: "u",
      morker: 0.5,
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuuSSSuuuuSSSuuV",
        "VuSSSSSuuSSSSSuV",
        "VuuSSSuuuuSSSuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuVVuuuuuuVVuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "gravfaltet", x: 14, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaSkarabe", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "En liten guldskarabé sitter fastklamrad på den."] },
        { typ: "guld", x: 4, y: 8, varde: 50, flagga: "skarabeGuld1", figur: "guldklimp" },
        { typ: "guld", x: 11, y: 8, varde: 50, flagga: "skarabeGuld2", figur: "guldklimp" },
        { typ: "fladdermus", x: 3, y: 5 },
        { typ: "fladdermus", x: 12, y: 5 }
      ]
    },

    pyramidporten: {
      namn: "Pyramidporten",
      plats: [1, 0],
      las: {
        flagga: "pyramidLas",
        lastText: ["Pyramidens port är låst. Nyckelhålet är format som en skarabé."],
        oppnaText: ["Skarabényckeln passar! Med ett dovt muller glider stenporten upp."]
      },
      dorrar: [{ x: [7, 8], y: 5, till: { rum: "gangen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "YYYYYYYWWYYYYYYY",
        "YSSSSSWWWWSSSSSY",
        "YSSSSWWWWWWSSSSY",
        "YSSSWWWWWWWWSSSY",
        "YSSWWWWWWWWWWSSY",
        "YSWWWWWLLWWWWWSY",
        "YSSSSSSSSSSSSSSY",
        "YYSSSSS::SSSSSYY",
        "YSSSSSS::SSSSSSY",
        "Y,SSSSS::SSSSS,Y",
        "YYYYYYY::YYYYYYY"
      ],
      saker: [
        { typ: "npc", namn: "Mumievakten Tutti", figur: "mumie", byt: { c: "y" }, x: 12, y: 7, prat: [
          { om: "faraonBesegrad", rader: ["Faraon är besegrad? Då är det äntligen lugnt i pyramiden. Tack!"] },
          { om: "pyramidLas", rader: ["Porten är öppen. Ta med något som lyser – och följ ljuset i gångarna, så går du inte vilse."] },
          { rader: [
            "Halt! ...Åh, förlåt. Jag trodde att du var en arg mumie. Jag är Tutti, pyramidens vakt.",
            "Grymhotep låste porten inifrån. Nyckeln? Den ska ligga hos obeliskerna, söder om här.",
            "Inne i pyramiden är det kolsvart. Och gångarna ser likadana ut åt alla håll."
          ] }
        ] },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.3, x: 3, y: 8 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_pyramidporten" }
      ]
    },

    gangen: {
      namn: "Ingångsgången",
      inne: true,
      morker: 0.75,
      musik: "tempel",
      golv: "P",
      grind: "pyramidFacklor",
      facklor: { flagga: "pyramidFacklor", text: ["Alla fyra facklorna brinner! Längst in glider en stenport upp."] },
      karta: [
        "WWWWWWWQQWWWWWWW",
        "WPPPPPPGGPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [
        { x: [7, 8], y: 10, till: { rum: "pyramidporten", x: 7.5, y: 6.4, riktning: "ner" } },
        { x: [7, 8], y: 0, till: { rum: "hieroglyf1", x: 7.5, y: 8.4, riktning: "upp" } }
      ],
      saker: [
        { typ: "fackla", x: 4, y: 3 },
        { typ: "fackla", x: 11, y: 3 },
        { typ: "fackla", x: 4, y: 7 },
        { typ: "fackla", x: 11, y: 7 },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.3, x: 7, y: 5 }
      ]
    },

    // Hieroglyfgångarna: tre rum som ser likadana ut. Den tända facklan visar rätt väg.
    hieroglyf1: {
      namn: "Hieroglyfgångarna",
      inne: true, labyrint: true,
      morker: 0.6,
      musik: "tempel",
      golv: "P",
      utgangar: { vanster: "hieroglyf2", hoger: "hieroglyf1" },
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPWWPPPPPPWWPPW",
        "WPPWPPPPPPPPWPPW",
        "PPPPPPPPPPPPPPPP",
        "WPPWPPPPPPPPWPPW",
        "WPPWWPPPPPPWWPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "gangen", x: 7.5, y: 2.4, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 4, tand: true },
        { typ: "fackla", x: 14, y: 4 },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.28, x: 10, y: 8 }
      ]
    },
    hieroglyf2: {
      namn: "Hieroglyfgångarna",
      inne: true, labyrint: true,
      morker: 0.6,
      musik: "tempel",
      golv: "P",
      utgangar: { upp: "hieroglyf3", vanster: "hieroglyf1", hoger: "hieroglyf1" },
      karta: [
        "WWWWWWWPPWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPWWPPPPPPWWPPW",
        "WPPWPPPPPPPPWPPW",
        "PPPPPPPPPPPPPPPP",
        "WPPWPPPPPPPPWPPW",
        "WPPWWPPPPPPWWPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "fackla", x: 6, y: 1, tand: true },
        { typ: "fackla", x: 1, y: 4 },
        { typ: "fackla", x: 14, y: 6 },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.28, x: 4, y: 8 }
      ]
    },
    hieroglyf3: {
      namn: "Hieroglyfgångarna",
      inne: true, labyrint: true,
      morker: 0.6,
      musik: "tempel",
      golv: "P",
      utgangar: { vanster: "hieroglyf1", hoger: "faraonenssal", ner: "hieroglyf2" },
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPWWPPPPPPWWPPW",
        "WPPWPPPPPPPPWPPW",
        "PPPPPPPPPPPPPPPP",
        "WPPWPPPPPPPPWPPW",
        "WPPWWPPPPPPWWPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWPPWWWWWWW"
      ],
      saker: [
        { typ: "fackla", x: 14, y: 4, tand: true },
        { typ: "fackla", x: 1, y: 4 },
        { typ: "fackla", x: 6, y: 9 },
        { typ: "bagge", figur: "mumie_ond", jagar: true, fart: 0.28, x: 10, y: 2 }
      ]
    },

    faraonenssal: {
      namn: "Faraonens sal",
      inne: true,
      morker: 0.35,
      musik: "tempel",
      golv: "P",
      grind: "faraonBesegrad",
      utgangar: { vanster: "hieroglyf3" },
      karta: [
        "WWWWWWWQQWWWWWWW",
        "WPPPPPPGGPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPaaPPPPPPW",
        "PPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 0, till: { rum: "kleopatra", x: 7.5, y: 8.4, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "fackla", x: 1, y: 9, tand: true },
        { typ: "fackla", x: 14, y: 9, tand: true },
        { typ: "haxa", figur: "faraon", namn: "Mumiefaraon Grymhotep", x: 7, y: 2, hp: 5, flagga: "faraonBesegrad", inte: "faraonBesegrad",
          platser: [[2, 1.5], [11, 1.5], [2, 6.5], [11, 6.5], [6.5, 2]],
          hjalpare: { namn: "Mumien Linda", figur: "mumie", kast: "snoboll" },
          halsning: [
            "HRRRAAAH! Vem stör faraonens sömn?",
            "Jag är Grymhotep, den mäktigaste faraon som någonsin lindats in!",
            "Kleopatras rubin är MIN. Ingen levande ska få se den!"
          ],
          igen: ["HRRAAH! Tillbaka igen? Mina förbannelser väntar på dig!"],
          skoldText: ["Faraon skyddas av en förbannelse!", "Vänta tills han har kastat sina tre förbannelser – då blir han yr en liten stund."],
          slut: [
            "Grymhotep snurrar runt – och hans bindlar börjar rulla upp sig, varv för varv.",
            "\"Hrraah... nej... jag ville bara ha något som glimmade...\"",
            "Kvar på golvet ligger bara en hög med gamla bindlar. Längst in glider en guldport upp."
          ] }
      ]
    },

    kleopatra: {
      namn: "Kleopatras kammare",
      inne: true,
      morker: 0.15,
      musik: "nil",
      golv: "P",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPXPPPaaaaPPPXPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "faraonenssal", x: 7.5, y: 2.4, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "fackla", x: 1, y: 9, tand: true },
        { typ: "fackla", x: 14, y: 9, tand: true },
        { typ: "sak", sak: "rubin", x: 7.5, y: 3.5, inte: "tagitRubin", flagga: "tagitRubin",
          text: [
            "Du hittade Kleopatras rubin!",
            "Den glöder varmt och rött, som solnedgången över Nilen. I hela pyramiden tänds ljus, ett efter ett.",
            "Ute i dalen vaknar de snälla mumierna och dansar. De arga mumierna somnar om – den här gången för gott."
          ] },
        { typ: "kista", x: 3.5, y: 8, flagga: "kistaKleopatra", innehall: "skatt",
          text: ["Du hittade drottningens skattkista!", "Den är fylld med guld och pärlor. +500 poäng!"] },
        { typ: "npc", namn: "Väktaren Nefi", figur: "mumie", byt: { c: "P" }, x: 11, y: 7, prat: [
          { om: "tagitRubin", rader: [
            "Drottning Kleopatra skulle ha varit så glad. Behåll rubinen – du har förtjänat den.",
            "Kom gärna tillbaka till dalen. Vid solnedgången är det vackrast."
          ] },
          { rader: [
            "Du klarade det! Jag är Nefi. Jag har vaktat drottningens kammare i tvåtusen år.",
            "Grymhotep ville ta rubinen, men nu är han bara en hög med bindlar.",
            "Rubinen ligger där på mattan. Ta den – den är din belöning."
          ] }
        ] }
      ]
    }
  }
};
