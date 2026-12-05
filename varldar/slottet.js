// Silverslottet – öster om Stenringen i Mossmarken (via Slottsvägen).
//
// Häxan Grumla har låst in prinsessan Linnea i tornet och förvandlat
// riddarna till sten. Bryt två sigill (Biblioteket och Vapenkammaren) så öppnas
// porten till Stora salen. Besegra häxan, ta tornnyckeln och befria prinsessan.
//
// Nya tecken:  a  röd matta
// Nya saker:   haxa  häxan – går bara att träffa när hon är yr efter ett kast.
//                    { platser: [[x, y], ...] } = där hon kan dyka upp.
// En "grind" kan vara en lista med flaggor som alla måste vara satta.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.slottet = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "sigill1", text: "I Biblioteket (västerut): knuffa båda stenarna upp till tryckplattorna." },
    { inte: "sigill2", text: "I Vapenkammaren (österut): skjut på de tre sköldarna högt upp med slangbellan innan de slocknar." },
    { inte: "haxaBesegrad", text: "I Stora salen: häxan blir yr när hon har kastat sina tre kulor – slå henne då." },
    { inte: "prinsessaFri", text: "Ta nyckeln, gå genom dörren i Stora salens norra vägg och prata med prinsessan." },
    { text: "Skattkammaren väster om tornet står öppen – ta allt guld! Och portalen i Tornkammaren leder upp till Molnriket." }
  ],
  namn: "Silverslottet",
  start: { rum: "borggarden", x: 7.5, y: 8.4, riktning: "upp" },
  vakna: { rum: "borggarden", x: 7.5, y: 8.4, riktning: "upp" },
  vaknaText: ["Du vaknar på borggårdens kalla stenar.", "Pagen Pelle: \"Puh! Jag trodde häxan hade tagit dig också!\""],
  resa: { rum: "borggarden", x: 7.5, y: 8.4 },
  morker: 0.3, morkerTand: 0.05,
  blekTill: "prinsessaFri",
  flugFlagga: "prinsessaFri",
  musik: "tempel",

  rum: {
    borggarden: {
      namn: "Borggården",
      plats: [1, 2],
      inne: true,
      karta: [
        "WWWWWWWGGWWWWWWW",
        "W.....,::,.....W",
        "W.X....::....X.W",
        "W......::......W",
        "W......::......W",
        "::::::::::::::::",
        "W......::......W",
        "W.X....::....X.W",
        "W.,....::....,.W",
        "W......::......W",
        "WWWWWWWOOWWWWWWW"
      ],
      grind: ["sigill1", "sigill2"],
      dorrar: [{ x: [7, 8], y: 10, till: { varld: "mossmarken", rum: "slottsvagen", x: 5.5, y: 2.4, riktning: "ner" } }],
      saker: [
        { typ: "portal", figur: "rosport", x: 12, y: 8, om: "prinsessaFri", till: { varld: "hacklabyrinten", rum: "rosentradgarden", x: 2, y: 2.4, riktning: "ner", namn: "Häcklabyrinten" } },
        { typ: "portal", figur: "stadsklocka", x: 13, y: 4, om: "prinsessaFri", till: { varld: "klocktornet", rum: "urverkshallen", x: 2, y: 2.4, riktning: "ner", namn: "Klocktornet" } },
        { typ: "fackla", x: 5, y: 1, tand: true },
        { typ: "fackla", x: 10, y: 1, tand: true },
        { typ: "npc", namn: "Riddar Rune", figur: "riddare", x: 4, y: 3, prat: [
          { om: "prinsessaFri", rader: ["Jag kan röra mig igen! Tack, unge hjälte. Slottets portar står alltid öppna för dig."] },
          { rader: ["En riddare av sten. Hans ögon ser sorgsna ut, som om han ville säga något..."] }
        ] },
        { typ: "npc", namn: "Riddar Ragna", figur: "riddare", byt: { L: "C", e: "c" }, x: 11, y: 3, prat: [
          { om: "prinsessaFri", rader: ["Prinsessan är fri! Vi är skyldiga dig allt."] },
          { rader: ["En riddare av sten. Hon håller fortfarande sitt svärd högt."] }
        ] },
        { typ: "npc", namn: "Pagen Pelle", figur: "fiskare", byt: { y: "p", w: "y", t: "b" }, x: 9, y: 8, prat: [
          { om: "prinsessaFri", rader: ["Prinsessan Linnea är fri! Hela slottet sjunger!", "Hon sa att du får ta allt du vill ur skattkammaren. Allt!"] },
          { om: "haxaBesegrad", rader: ["Häxan är borta! Skynda dig upp i tornet – prinsessan väntar!"] },
          { rader: [
            "Hjälp! Jag är Pelle, prinsessans page.",
            "Häxan Grumla kom en natt och låste in prinsessan Linnea i tornet. Riddarna blev till sten!",
            "Porten till Stora salen är förseglad med två sigill – ett i Biblioteket, västerut, och ett i Vapenkammaren, österut.",
            "Om du bryter dem kan du nå häxan. Jag följer efter och hjälper till så gott jag kan!"
          ] }
        ] }
      ]
    },

    biblioteket: {
      namn: "Biblioteket",
      plats: [0, 2],
      inne: true,
      karta: [
        "WWWWWWWPPWWWWWWW",
        "WHHHHHHPPHHHHHHW",
        "WPPPPPPPPPPPPPPW",
        "WPP_PPPPPPPP_PPW",
        "WPPPPHHPPHHPPPPW",
        "WPPPPPPPPPPPPPPP",
        "WPPPPHHPPHHPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WHHHHHHHHHHHHHHW",
        "WWWWWWWWWWWWWWWW"
      ],
      platta: "sigill1",
      plattaText: ["Ett sigill på väggen flammar upp och spricker! Långt borta hörs ett klick från borggårdens port."],
      saker: [
        { typ: "portal", figur: "sagobok", x: 13, y: 7, om: "prinsessaFri", till: { varld: "bokstavslandet", rum: "forstasidan", x: 2, y: 2.4, riktning: "ner", namn: "Bokstavslandet" } },
        { typ: "sten", x: 3, y: 7 },
        { typ: "sten", x: 10, y: 7 },
        { typ: "npc", namn: "Bokmalen Berit", figur: "snigel", byt: { P: "b", p: "B", s: "T", S: "t" }, x: 7, y: 8, prat: [
          { om: "sigill1", rader: ["Bra! Ett sigill brutet. Det andra sitter i Vapenkammaren, på andra sidan borggården."] },
          { om: "kemiKlar", rader: ["Alkemisten säger att du kan dina grundämnen. Imponerande!"] },
          { rader: ["Sch! Det här är ett bibliotek.", "Trappan i norr leder upp till alkemistens kammare – där hänger en tavla med alla grundämnen.", "Sigillet bryts när båda tryckplattorna bär tyngd. Men stenarna är tunga, och hyllorna står i vägen...", "Om en sten fastnar fel kan du gå ut och komma tillbaka – då ligger allt som förut."] }
        ] }
      ]
    },

    alkemist: {
      namn: "Alkemistens kammare",
      plats: [0, 1],
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WHHHHHHHHHHHHHHW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPXPPaaaaPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWPPWWWWWWW"
      ],
      saker: [
        { typ: "fackla", x: 4, y: 2, tand: true },
        { typ: "fackla", x: 11, y: 2, tand: true },
        { typ: "tavla", x: 7.5, y: 2 },
        { typ: "portal", x: 13, y: 6, vaken: true, om: "kemiKlar", till: { varld: "bubbellabbet", rum: "entrehallen", x: 2, y: 2.4, riktning: "ner", namn: "Bubbellabbet" } },
        { typ: "npc", namn: "Alkemisten Agnes", figur: "gumma", byt: { p: "G", P: "g", L: "w" }, x: 4, y: 6, prat: [
          { om: "kemiKlar", inte: "labbHalsat", satt: "labbHalsat", rader: [
            "Du kan dina grundämnen! Då är du redo för nästa steg.",
            "Ser du portalen i hörnet? Den bubblar ända till Bubbellabbet. Där bor min gamle kollega Professor Galenius...",
            "...men jag har hört att han har blivit alldeles galen. Ta med dig skyddsglasögon!"
          ] },
          { om: "kemiPerfekt", rader: ["Alla rätt! Du är en riktig alkemist. Kom gärna tillbaka och öva på tavlan."] },
          { om: "kemiKlar", rader: ["Bra jobbat med grundämnena! Klarar du alla åtta rätt får du en extra belöning."] },
          { rader: [
            "Välkommen till min kammare! Jag är Agnes, slottets alkemist.",
            "På väggen hänger det periodiska systemet – alla grundämnen som världen är byggd av.",
            "Gå fram till tavlan och tryck A. Svarar du rätt på minst sex av åtta frågor får du en belöning!",
            "Du kan också bara utforska tavlan och se vad grundämnena heter."
          ] }
        ] }
      ]
    },

    vapenkammaren: {
      namn: "Vapenkammaren",
      plats: [2, 2],
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "PPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      malen: { flagga: "sigill2", tid: 240, text: ["Alla tre sköldarna lyser! Sigillet på väggen spricker med en skräll."] },
      saker: [
        { typ: "mal", x: 4, y: 0 },
        { typ: "mal", x: 8, y: 0 },
        { typ: "mal", x: 12, y: 0 },
        { typ: "bagge", x: 5, y: 6, byt: { p: "e", P: "L", E: "E" } },
        { typ: "bagge", x: 11, y: 4, byt: { p: "e", P: "L", E: "E" } },
        { typ: "npc", namn: "Vapensmeden Gnista", figur: "fiskare", byt: { y: "E", w: "n", t: "N" }, x: 2, y: 9, prat: [
          { om: "sigill2", rader: ["Sköldarna lyser! Du har ett gott öga."] },
          { rader: [
            "Sköldarna högst upp på väggen bär sigillet. Träffa alla tre innan de slocknar igen!",
            "De sitter för högt för en käpp. Något som flyger behövs."
          ] }
        ] }
      ]
    },

    storasalen: {
      namn: "Stora salen",
      plats: [1, 1],
      inne: true,
      karta: [
        "WWWWWWWLLWWWWWWW",
        "WPPXPPPaaPPPXPPW",
        "WPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "WPPXPPPaaPPPXPPW",
        "WPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "WPPXPPPaaPPPXPPW",
        "WPPPPPPaaPPPPPPW",
        "WPPPPPPaaPPPPPPW",
        "WWWWWWWaaWWWWWWW"
      ],
      las: {
        flagga: "tornOppet",
        lastText: ["En tung dörr upp till tornet. Den är låst – häxan har nyckeln."],
        oppnaText: ["Tornnyckeln passar! Dörren till tornet gnisslar upp."]
      },
      saker: [
        { typ: "fackla", x: 5, y: 1, tand: true },
        { typ: "fackla", x: 10, y: 1, tand: true },
        { typ: "haxa", namn: "Häxan Grumla", x: 7, y: 3, hp: 5, flagga: "haxaBesegrad", inte: "haxaBesegrad",
          platser: [[3, 2], [11, 2], [3, 6], [11, 6], [7, 3]],
          hjalpare: { namn: "Pagen Pelle", figur: "fiskare", byt: { y: "p", w: "y", t: "b" }, kast: "fisk" },
          halsning: [
            "Hihihi! Vem har brutit mina sigill?",
            "Prinsessan stannar i tornet, och riddarna förblir sten! Mitt slott nu!",
            "Min spegelsköld skyddar mig mot allt. Försök du bara!"
          ],
          slut: [
            "Häxan snurrar runt och hennes spegelsköld krasar som is.",
            "\"Nej, nej, NEJ! Mitt vackra slott!\"",
            "Hon försvinner i ett moln av lila rök. Kvar på mattan ligger en stor järnnyckel."
          ] },
        { typ: "sak", sak: "nyckel", x: 7.5, y: 5, om: "haxaBesegrad", inte: "tornNyckel", flagga: "tornNyckel",
          text: ["Du fick tornnyckeln!", "Dörren upp till tornet ligger i salens norra vägg."] },
        { typ: "ekosten", x: 2, y: 9, om: "prinsessaFri",
          boss: { typ: "haxa", namn: "Häxan Grumla", x: 7, y: 3, hp: 7, fart: 1.35, revansch: "haxa", platser: [[3, 2], [11, 2], [3, 6], [11, 6], [7, 3]],
            halsning: ["Hihihi! Trodde du att du blivit av med mig?", "Min nya spegelsköld är dubbelt så stark!"] } }
      ]
    },

    tornkammaren: {
      namn: "Tornkammaren",
      plats: [1, 0],
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPaaaaaaaaPPPW",
        "WPPPaPPPPPPaPPPW",
        "WPPPaPPPPPPaPPPW",
        "GPPPaPPPPPPaPPPW",
        "WPPPaaaaaaaaPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPaaPPPPXPW",
        "WPPPPPPaaPPPPPPW",
        "WWWWWWWPPWWWWWWW"
      ],
      grind: "prinsessaFri",
      saker: [
        { typ: "portal", x: 12, y: 7, vaken: true, om: "prinsessaFri", till: { varld: "molnriket", rum: "molnporten", x: 7.5, y: 6.4, riktning: "upp", namn: "Molnriket" } },
        { typ: "npc", namn: "Prinsessan Linnea", figur: "prinsessa", x: 7.5, y: 4, prat: [
          { om: "prinsessaFri", rader: [
            "Tack igen, min räddare! Slottet är ditt hem när du vill.",
            "Har du varit i skattkammaren? Dörren är västerut, här i tornet. Ta allt!",
            "Och portalen här i tornet har vaknat! Den leder upp till Molnriket, högt över molnen. Där har det varit så tyst på sistone..."
          ] },
          { rader: [
            "Äntligen! Någon har kommit!",
            "Jag är prinsessan Linnea. Häxan Grumla låste in mig här och förvandlade mina riddare till sten.",
            "Du har besegrat henne? Då är förbannelsen bruten!",
            "Hör du? Nere på borggården vaknar riddarna! Tack, tack, tack!",
            "Ta emot slottets tack: min ring, ett hjärta – och skattkammaren här bredvid står öppen för dig. Ta allt du orkar bära!"
          ], satt: "prinsessaFri", poang: 3000, ger: "ring",
            gerText: ["Du fick Linneas ring!", "Fler hjärtan att plocka upp – och de läker dubbelt så mycket."],
            ocksa: "hjarta", ocksaText: ["Du fick en hjärtbehållare av prinsessan!", "Du orkar mer nu."],
            fest: true, festText: "Prinsessan Linnea är fri!" }
        ] }
      ]
    },

    skattkammaren: {
      namn: "Skattkammaren",
      plats: [0, 0],
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPaaaaaaaaaaaaPW",
        "WPaPPPPPPPPPPaPW",
        "WPaPPPPPPPPPPaPW",
        "WPaPPPPPPPPPPaPP",
        "WPaPPPPPPPPPPaPW",
        "WPaaaaaaaaaaaaPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "guld", x: 7.5, y: 5, varde: 2000, flagga: "kronjuvelen", figur: "mansten",
          text: ["Du hittade Kronjuvelen!", "Den gnistrar i alla färger. +2000 poäng!"] },
        { typ: "guld", x: 4, y: 4, varde: 200, flagga: "slottGuld1" },
        { typ: "guld", x: 6, y: 3, varde: 200, flagga: "slottGuld2" },
        { typ: "guld", x: 9, y: 3, varde: 200, flagga: "slottGuld3" },
        { typ: "guld", x: 11, y: 4, varde: 200, flagga: "slottGuld4" },
        { typ: "guld", x: 4, y: 6, varde: 200, flagga: "slottGuld5" },
        { typ: "guld", x: 6, y: 6, varde: 200, flagga: "slottGuld6" },
        { typ: "guld", x: 9, y: 6, varde: 200, flagga: "slottGuld7" },
        { typ: "guld", x: 11, y: 6, varde: 200, flagga: "slottGuld8" },
        { typ: "guld", x: 2, y: 9, varde: 200, flagga: "slottGuld9" },
        { typ: "guld", x: 13, y: 9, varde: 200, flagga: "slottGuld10" },
        { typ: "guld", x: 7, y: 9, varde: 200, flagga: "slottGuld11" },
        { typ: "guld", x: 8, y: 1, varde: 200, flagga: "slottGuld12" },
        { typ: "kista", x: 7.5, y: 8, flagga: "kistaSlott", innehall: "skatt",
          text: ["Kistan är full av kungliga guldmynt!", "+500 poäng!"] }
      ]
    }
  }
};
