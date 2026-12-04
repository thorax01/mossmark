// Spökslottet – bakom spökporten i Svampdungen (Skymningsskogen), när månen är tänd.
//
// Greve Gnissel har låst in tre spökvalpar. Rädda Puff, Svisch och Bu, så öppnas vägen
// till Riddarsalen. Spökena i slottet är snälla – det är bara greven som är elak.
//
// Nya saker:
//   Greve Gnissel är en "haxa" med lykta: true. I hans sal lyser din spöklykta åt det håll
//   du tittar. Håll ljuset på honom tills mätaren är full – då sugs han nästan in och blir yr.
// Elaka: fladdermöss och flygande böcker. Snälla: spöken, spökvalpar och en pratande rustning.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.spokslottet = {
  ledtradar: [
    { inte: "puffFri", text: "I Biblioteket (väster om Slottsporten): knuffa stenen åt höger, upp på plattan." },
    { inte: "svischFri", text: "I Porträttsalen (öster om Slottsporten): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "kryptLas", text: "I Köket (väster om Stora trappan) finns en kista med en nyckel. Den passar dörren i Stora trappans östra vägg." },
    { inte: "buFri", text: "Bakom den låsta dörren vid Stora trappan ligger Kryptan. Prata med spökvalpen Bu!" },
    { inte: "greveBesegrad", text: "Titta mot Greve Gnissel så att spöklyktans ljus träffar honom. Håll kvar tills mätaren är full – då blir han yr!" },
    { text: "Slottet är mysigt kusligt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Spökslottet",
  start: { rum: "porten", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "porten", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på den kalla stigen framför slottet.", "Sigrid: \"Buuu! Förlåt, jag menade hej! Akta dig för fladdermössen.\""],
  intro: [
    "Spökporten knarrar upp – och du står framför ett gammalt slott i månskenet.",
    "Fönstren lyser svagt och någon spelar orgel långt därinne.",
    "Ett skratt ekar genom korridorerna: \"Mwahaha! Mina valpar ska ingen ta ifrån mig!\""
  ],
  farger: { g: "#4a5a48", G: "#2a3528", l: "#7a8c6a", e: "#6e6880", E: "#45405a", L: "#9a94ae" },
  morker: 0.3, morkerFarg: "20,10,50",
  flugFlagga: "greveBesegrad",
  resa: { rum: "porten", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "hemligagangen", namn: "Hemliga gången", ledtrad: "I Slottsportens södra kant har en sten spruckit. Skjut på den!" }
  ],
  musik: "spoke",

  rum: {
    porten: {
      namn: "Slottsporten",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "hemligagangen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWW::WWWWWWW",
        "D......::......D",
        "D..D...::...D..D",
        "D......::......D",
        "D......::......D",
        "::::::::::::::::",
        "D......::......D",
        "D..D...::......D",
        "D......::...D..D",
        "D,.....::......D",
        "DDDDDDDDDDDDKDDD"
      ],
      saker: [
        { typ: "portal", figur: "spokport", x: 2, y: 1, vaken: true, till: { varld: "skymningsskogen", rum: "svampdungen", x: 11.5, y: 4.4, riktning: "vanster", namn: "Skymningsskogen (Svampdungen)" } },
        { typ: "fackla", x: 5, y: 1, tand: true },
        { typ: "fackla", x: 10, y: 1, tand: true },
        { typ: "npc", namn: "Spöket Sigrid", figur: "spoke", anim: ["spoke", "spoke"], x: 5, y: 3, prat: [
          { om: "greveBesegrad", rader: ["Buuu-hu! Det är glädjetårar! Greven har lovat att sluta skrämmas."] },
          { rader: [
            "Buuu! Oj, förlåt. Jag är Sigrid, ett snällt spöke.",
            "Greve Gnissel har låst in tre spökvalpar: Puff, Svisch och Bu.",
            "Puff sitter i Biblioteket i väster och Svisch i Porträttsalen i öster.",
            "Om du slåss mot greven kommer jag och kastar ljus på honom!"
          ] }
        ] },
        { typ: "npc", namn: "Rustningen Rudolf", figur: "rustning", x: 11, y: 7, prat: [
          { om: "greveBesegrad", rader: ["Klonk klonk! Nu får jag äntligen stå och vakta i lugn och ro."] },
          { rader: [
            "Klonk! God afton. Jag är Rudolf, en rustning som kan prata.",
            "Greven tål inte ljuset från en spöklykta. Håll ljuset på honom länge nog, så blir han alldeles yr.",
            "Och bakom den spruckna stenen i södra kanten finns en hemlig gång..."
          ] }
        ] },
        { typ: "fladdermus", x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 3, flagga: "blomma_porten" }
      ]
    },

    biblioteket: {
      namn: "Biblioteket",
      plats: [0, 2],
      inne: true,
      platta: "puffFri",
      grind: "puffFri",
      plattaText: ["Stenen glider upp på plattan – klonk!", "En hylla glider åt sidan. Puff är fri!"],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W&&&&&&&&&&&&&&W",
        "WPWWWWPPPPPPPPPW",
        "WPWPPWPPPPPPPPPW",
        "WPWPPWPPPPPPPPPW",
        "WPWGGWPPPPPPPPPP",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPP_WPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPP&PPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "sten", x: 6, y: 7 },
        { typ: "fackla", x: 13, y: 2, tand: true },
        { typ: "npc", namn: "Spökvalpen Puff", figur: "spokvalp", x: 3.5, y: 3.5, prat: [
          { om: "greveBesegrad", rader: ["Vov vov! Det betyder tack på spökhundspråk!"] },
          { om: "puffFri", rader: [
            "Vov! Fri! Tack! Jag heter Puff.",
            "Greven svävar omkring och kastar spökbollar. Käppen biter inte på honom.",
            "Men i hans sal lyser spöklyktan. Titta på honom så att ljuset träffar – länge!"
          ] },
          { rader: [
            "Vov! Hjälp! Greven stängde in mig bakom bokhyllan!",
            "Hyllan glider undan om stenen hamnar på plattan. Knuffa den åt höger!"
          ] }
        ] },
        { typ: "npc", namn: "Uggla Ugo", figur: "uggla", x: 12, y: 4, prat: [
          { rader: ["Hoo. Om stenen fastnar kan du gå ut och in igen. Då ligger den där den låg först. Hoo."] }
        ] },
        { typ: "bagge", figur: "flygbok", fart: 0.55, poang: 15, x: 10, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "puffFri", flagga: "kistaBibliotek", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg gömd i en tjock bok."] }
      ]
    },

    portrattsalen: {
      namn: "Porträttsalen",
      plats: [2, 2],
      inne: true,
      grind: "svischFri",
      malen: { flagga: "svischFri", tid: 600, text: ["Alla tre porträtten blinkar!", "Ramen öppnas – Svisch är fri!"] },
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPWWWWPW",
        "WPPPPPPPPPWPPWPW",
        "WPPPPXPPPPWPPWPW",
        "PPPPPPPPPPWGGWPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPaaaaaaaaPPPW",
        "WPPPXPPPPPPXPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "mal", x: 2, y: 8 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 8 },
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "npc", namn: "Spökvalpen Svisch", figur: "spokvalp", byt: { P: "c" }, x: 11.5, y: 3.5, prat: [
          { om: "greveBesegrad", rader: ["Svisch svisch! Nu kan jag leka kurragömma i hela slottet!"] },
          { om: "svischFri", rader: [
            "Vov! Tack! Jag heter Svisch.",
            "Bu, vår minsta valp, är inlåst i Kryptan. Dörren finns vid Stora trappan.",
            "Nyckeln gömde greven i Köket!"
          ] },
          { rader: [
            "Vov! Hjälp! Jag sitter fast bakom en tavelram!",
            "Ramen öppnas om alla tre måltavlorna blinkar på en gång. Skjut på dem med slangbellan!"
          ] }
        ] },
        { typ: "bagge", figur: "flygbok", fart: 0.55, poang: 15, x: 6, y: 6 },
        { typ: "fladdermus", x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_portrattsalen" }
      ]
    },

    trappan: {
      namn: "Stora trappan",
      plats: [1, 1],
      inne: true,
      grind: ["puffFri", "svischFri", "buFri"],
      las: {
        flagga: "kryptLas",
        lastText: ["Kryptans dörr är låst. Därinne gnyr någon ledsamt."],
        oppnaText: ["Nyckeln passar! Dörren öppnas med ett långt knarr."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "kryptan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWGGWWWWWWW",
        "WPPPPPPaaPPPPPPW",
        "WPXPPPPaaPPPPXPW",
        "WPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "PPPPPPPaaPPPPPPL",
        "WPPPPPPaaPPPPPPW",
        "WPXPPPPaaPPPPXPW",
        "WPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "WWWWWWWPPWWWWWWW"
      ],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "npc", namn: "Spöket Sixten", figur: "spoke", byt: { w: "C" }, x: 10, y: 3, prat: [
          { om: "greveBesegrad", rader: ["Buuu! Greven bjuder alla spöken på te nu. Han är riktigt trevlig!"] },
          { rader: [
            "Buuu. Jag är Sixten, slottets äldsta spöke. Jag har spökat här i fyrahundra år.",
            "Trappan norrut leder upp till Riddarsalen. Porten öppnas bara när alla tre valparna är fria.",
            "Greven var snäll en gång. Han blev elak när ingen kom på hans fester längre..."
          ] }
        ] },
        { typ: "bagge", figur: "flygbok", jagar: true, fart: 0.5, poang: 15, x: 4, y: 6 },
        { typ: "fladdermus", x: 11, y: 8 }
      ]
    },

    koket: {
      namn: "Köket",
      plats: [0, 1],
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPWWWWWWPPPPPPPW",
        "WPWPPPPWPPPxPPPW",
        "WPWPPPPWPPPPPPPW",
        "WPWPPPPWPPPPPPPP",
        "WPWWWPWWPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPxPPPPPxPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaKok", innehall: "nyckel",
          text: ["Du hittade en stor järnnyckel med en dödskalle på!", "Den passar nog Kryptans dörr."] },
        { typ: "fackla", x: 13, y: 1, tand: true },
        { typ: "npc", namn: "Spökkocken Kalle", figur: "spoke", byt: { w: "w", k: "E" }, x: 12, y: 2, prat: [
          { om: "kistaKok", rader: ["Buuu! Bra! Spring nu till Kryptan och släpp ut lilla Bu!"] },
          { rader: [
            "Buuu! Jag är spökkocken. Jag lagar spöksoppa – den är genomskinlig!",
            "Greven gömde en nyckel i skafferiet här. Ingången är på södra sidan.",
            "Akta dig för de flygande böckerna. De är kokböcker och de är sura."
          ] }
        ] },
        { typ: "bagge", figur: "flygbok", jagar: true, fart: 0.5, poang: 15, x: 10, y: 6 },
        { typ: "fladdermus", x: 5, y: 8 },
        { typ: "bagge", figur: "flygbok", fart: 0.55, poang: 15, x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_koket" }
      ]
    },

    kryptan: {
      namn: "Kryptan",
      inne: true,
      morker: 0.5,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "trappan", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "npc", namn: "Spökvalpen Bu", figur: "spokvalp", byt: { P: "y" }, x: 7.5, y: 2.5, prat: [
          { om: "greveBesegrad", rader: ["Vov! Greven sa förlåt och kliade mig bakom öronen. Han är snäll egentligen!"] },
          { om: "buFri", rader: ["Vov vov! Nu är vi alla tre fria! Porten till Riddarsalen står öppen!"] },
          { satt: "buFri", poang: 100, rader: [
            "Vov! Du kom! Det var så mörkt och läskigt här nere!",
            "Jag heter Bu. Är Puff och Svisch fria också? Vov!",
            "Nu när vi alla tre är fria öppnas porten till Riddarsalen, norr om Stora trappan.",
            "Kom ihåg: titta på greven så att spöklyktan lyser på honom!"
          ] }
        ] },
        { typ: "fladdermus", x: 3, y: 6 },
        { typ: "fladdermus", x: 12, y: 6 },
        { typ: "guld", x: 5, y: 5, varde: 50, flagga: "kryptGuldA" },
        { typ: "guld", x: 10, y: 5, varde: 50, flagga: "kryptGuldB" }
      ]
    },

    riddarsalen: {
      namn: "Riddarsalen",
      plats: [1, 0],
      inne: true,
      morker: 0.4,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "WPXPPPPaaPPPPXPW",
        "WPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "WWWWWWWPPWWWWWWW"
      ],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "haxa", figur: "greve", namn: "Greve Gnissel", x: 7, y: 2, hp: 3, flagga: "greveBesegrad", inte: "greveBesegrad",
          kast: "spokboll", kastFarg: "180,230,255", kastPunkt: [16, 14], lykta: true, yrTid: 120,
          platser: [[3, 1.5], [11, 1.5], [7, 1], [3, 5], [11, 5]],
          hjalpare: { namn: "Spöket Sigrid", figur: "spoke", kast: "ljus" },
          halsning: [
            "MWAHAHA! VEM VÅGAR STÖRA GREVE GNISSEL MITT I NATTEN?",
            "Du har släppt mina spökvalpar! Dem skulle jag ha som husdjur för evigt!",
            "Ingen käpp i världen biter på ett spöke. Mwahaha!"
          ],
          igen: ["MWAHAHA! Tillbaka för att bli skrämd?"],
          skoldText: ["Käppen svischar rakt igenom greven!", "Titta på honom så att spöklyktans ljus träffar – och håll kvar tills mätaren är full."],
          lyktaText: ["Spöklyktan suger tag i greven – han snurrar runt och blir alldeles yr!", "Slå till med käppen nu!"],
          lyktaKort: "Lyktan drar i honom – slå till!",
          slut: [
            "Greve Gnissel sjunker ner på golvet och snyftar.",
            "\"Ingen kom på mina fester längre. Alla var rädda för mig. Jag ville bara ha sällskap...\"",
            "Spökvalparna kommer springande och slickar honom i ansiktet. Spökena svävar in.",
            "\"Vi kommer gärna på fest – om du lovar att vara snäll!\" Greven ler för första gången på hundra år."
          ] },
        { typ: "npc", namn: "Greve Gnissel", figur: "greve", stor: true, x: 7, y: 2, om: "greveBesegrad", prat: [
          { rader: [
            "Ehm. Förlåt för allt skrämmande, lilla vän.",
            "Ta spöklyktan som minne. På fredag har jag fest – du är bjuden!"
          ] }
        ] },
        { typ: "npc", namn: "Spökvalpen Puff", figur: "spokvalp", x: 4, y: 5, om: "greveBesegrad", prat: [
          { rader: ["Vov! Greven kastar pinne åt oss nu. Spökpinne!"] }
        ] },
        { typ: "npc", namn: "Spökvalpen Svisch", figur: "spokvalp", byt: { P: "c" }, x: 11, y: 5, om: "greveBesegrad", prat: [
          { rader: ["Vov vov! Kom på grevens fest på fredag!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "greveBesegrad", inte: "hjartaGreve", flagga: "hjartaGreve",
          text: ["Greven tappade en hjärtbehållare!", "Den är lite genomskinlig, men den fungerar."] },
        { typ: "kista", x: 10, y: 8, om: "greveBesegrad", flagga: "kistaGreve", innehall: "spoklykta",
          text: ["Du fick spöklyktan!", "Nu lyser den bara mysigt blått."] }
      ]
    },

    hemligagangen: {
      namn: "Hemliga gången",
      inne: true,
      morker: 0.55,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "porten", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaGang", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg bakom en spindelväv."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "gangGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "gangGuldB" },
        { typ: "npc", namn: "Spöket Gunilla", figur: "spoke", byt: { w: "P" }, x: 12, y: 8, prat: [
          { rader: [
            "Buuu? Åh, en besökare i min hemliga gång! Jag är Gunilla.",
            "Jag gömmer mig här när de andra spökena spelar för högt på orgeln. Ta kistan, du!"
          ] }
        ] }
      ]
    }
  }
};
