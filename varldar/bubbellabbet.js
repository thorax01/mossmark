// Bubbellabbet – kemins värld, bakom den nya portalen i Alkemistens kammare
// (Silverslottet), som vaknar när man har klarat alkemistens frågesport.
//
// Professor Galenius har gjort labbet galet: bunsenbrännarna och byretterna har
// blivit elaka, och atomerna vandrar vilse. Hjälp atomerna att bilda vatten och
// koldioxid, slå sönder bindningarna i Jättemolekylen och blanda till rätt syra
// vid blandningsbordet. Professor Galenius tål bara syra.
//
// Nya saker:
//   "molekyl": [[x, y, "o"], ...] i ett rum = varje tryckplatta kräver en viss
//   atom (en "sten" med atom: "h" | "o" | "c" | "n" och figur atom_h osv.).
//   Måltavlor (mal) kan ha figur, t.ex. "bindning".
// Elaka: bunsenbrännare och byretter ("bagge"). Snälla: provrör, kolvar, pipetter.
// Professor Galenius är en "haxa" med figur "forskare", kast "provror_kast" och bara: "syra".

window.VARLDAR = window.VARLDAR || {};

VARLDAR.bubbellabbet = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "vattenKlar", text: "I Vattenlabbet (väster om Labbhallen): knuffa atomerna upp på plattorna – väte (vit), syre (röd), väte (vit)." },
    { inte: "koldioxidKlar", text: "I Koldioxidrummet (öster om Labbhallen): knuffa atomerna åt höger till plattorna – syre, kol (svart), syre." },
    { inte: "molekylKollaps", text: "I Molekylsalen (norr om Labbhallen): skjut sönder alla fyra bindningarna med slangbellan innan de hinner läka – en uppifrån, en nerifrån och en från varje sida." },
    { inte: "syror", text: "Vid blandningsbordet i Labbhallen: svara rätt på minst 75 % av frågorna om syror och baser. Då får du syraflaskor." },
    { inte: "forskareBesegrad", text: "Professor Galenius kastar provrör. När han har kastat blir han yr – kasta syra på honom då (lägg syraflaskorna på B)." },
    { text: "Labbet är lugnt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Bubbellabbet",
  start: { rum: "entrehallen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "entrehallen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på det kalla kakelgolvet.", "Tuva: \"Bubbel! Där är du ju. Akta dig för bunsenbrännarna – de är heta!\""],
  intro: [
    "Portalen bubblar som en kokande kolv – och du står i ett skinande vitt laboratorium.",
    "Det luktar konstigt. Någonstans puttrar något, och långt bort hörs ett galet skratt.",
    "\"MUAHAHA! Min nya molekyl är snart klar!\""
  ],
  farger: { E: "#c6d0d6", e: "#eef3f6", v: "#aeb9c1", L: "#ffffff" },
  morker: 0,
  flugFlagga: "forskareBesegrad",
  resa: { rum: "entrehallen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "forradet", namn: "Kemikalieförrådet", ledtrad: "I Entréhallens östra vägg har kaklet spruckit. Den går sönder om man skjuter på den." }
  ],
  musik: "labb",
  golv: "P",

  rum: {
    entrehallen: {
      namn: "Entréhallen",
      plats: [1, 2],
      dorrar: [{ x: 15, y: 5, till: { rum: "forradet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWPPWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPK",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "slottet", rum: "alkemist", x: 13, y: 7.4, riktning: "ner", namn: "Silverslottet (Alkemistens kammare)" } },
        { typ: "npc", namn: "Provröret Tuva", figur: "provror", anim: ["provror", "provror_2"], animFart: 45, x: 5, y: 4, prat: [
          { om: "forskareBesegrad", rader: ["Bubbel bubbel! Professor Galenius är borta och labbet är lugnt. Nu kan vi forska i fred igen!"] },
          { rader: [
            "Bubbel! Hej! Jag är Tuva, ett provrör. Välkommen till Bubbellabbet!",
            "Professor Galenius har blivit alldeles galen. Han vill bygga världens största molekyl, och han har gjort bunsenbrännarna och byretterna elaka.",
            "Och atomerna! De vandrar vilse och kan inte hitta varandra. Hjälp dem att bilda molekyler i labben väster och öster om Labbhallen.",
            "Vi provrör, kolvar och pipetter är snälla. Fråga oss om du undrar något!"
          ] }
        ] },
        { typ: "bagge", figur: "bunsen", jagar: true, fart: 0.42, x: 11, y: 8 },
        { typ: "blomma", x: 13, y: 9, flagga: "blomma_entrehallen" }
      ]
    },

    labbhallen: {
      namn: "Labbhallen",
      plats: [1, 1],
      grind: ["vattenKlar", "koldioxidKlar"],
      karta: [
        "WWWWWWWGGWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "PPPPPPPPPPPPPPPP",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWPPWWWWWWW"
      ],
      saker: [
        { typ: "portal", figur: "fargburk", x: 12, y: 4, om: "forskareBesegrad", till: { varld: "fargfabriken", rum: "entren", x: 2, y: 2.4, riktning: "ner", namn: "Färgfabriken" } },
        { typ: "tavla", slag: "syror", x: 3, y: 1 },
        { typ: "npc", namn: "Kolven Kolbjörn", figur: "kolv", x: 12, y: 2, prat: [
          { om: "syror", rader: ["Plopp! Perfekt blandat! Syran biter på Professor Galenius – men bara när han är yr efter ett kast."] },
          { om: "molekylKollaps", rader: ["Plopp! Jättemolekylen är borta! Nu kan du gå till professorns labb. Men först behöver du syra – vid blandningsbordet där borta."] },
          { rader: [
            "Plopp! Jag är Kolbjörn, en kolv. Jag har blandat saker i hela mitt liv.",
            "Blandningsbordet där borta: svara rätt om syror och baser, så får du perfekta syraflaskor.",
            "Dörren norrut till Molekylsalen öppnas först när atomerna har bildat både vatten och koldioxid.",
            "Professor Galenius sitter längst in. Det enda som biter på honom är syra!"
          ] }
        ] },
        { typ: "bagge", figur: "bunsen", jagar: true, fart: 0.42, x: 4, y: 7 },
        { typ: "bagge", figur: "byrett", fart: 0.3, hp: 2, poang: 20, x: 10, y: 7 },
        { typ: "blomma", x: 13, y: 9, flagga: "blomma_labbhallen" }
      ]
    },

    vattenlabbet: {
      namn: "Vattenlabbet",
      plats: [0, 1],
      platta: "vattenKlar",
      molekyl: [[6, 3, "h"], [7, 3, "o"], [8, 3, "h"]],
      plattaText: ["H₂O! Två väteatomer och en syreatom håller varandra i händerna.", "Det blev VATTEN! Långt borta klickar en dörr i Labbhallen."],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPWWWPPPPPPW",
        "WPPPPP___PPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPP",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "sten", figur: "atom_h", atom: "h", x: 4, y: 6 },
        { typ: "sten", figur: "atom_o", atom: "o", x: 7, y: 7 },
        { typ: "sten", figur: "atom_h", atom: "h", x: 11, y: 6 },
        { typ: "npc", namn: "Pipetten Petra", figur: "pipett", x: 2, y: 8, prat: [
          { om: "vattenKlar", rader: ["Dripp! Vatten! Den viktigaste molekylen av alla. Utan den skulle ingen kunna leva."] },
          { rader: [
            "Dripp! Jag är Petra, en pipett. De här tre atomerna vill bli vatten, men de hittar inte rätt.",
            "Vatten är H₂O: två väteatomer (de vita) och en syreatom (den röda). Syret ska sitta i mitten.",
            "Knuffa upp dem på plattorna under bänken: vit, röd, vit. Gå runt atomerna så att du kan knuffa åt rätt håll.",
            "Fastnar en atom i ett hörn? Gå ut och in igen, så börjar de om."
          ] }
        ] },
        { typ: "kista", x: 13, y: 2, om: "vattenKlar", flagga: "kistaVatten", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den skvalpar lite, som om den vore fylld med vatten."] },
        { typ: "bagge", figur: "byrett", fart: 0.3, hp: 2, poang: 20, x: 12, y: 8 }
      ]
    },

    koldioxidrummet: {
      namn: "Koldioxidrummet",
      plats: [2, 1],
      platta: "koldioxidKlar",
      molekyl: [[12, 3, "o"], [12, 4, "c"], [12, 5, "o"]],
      plattaText: ["CO₂! Kolatomen håller en syreatom i varje hand.", "Det blev KOLDIOXID – det som växterna andas! Långt borta klickar en dörr i Labbhallen."],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPP_WPW",
        "WPPPPPPPPPPP_WPW",
        "PPPPPPPPPPPP_WPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "sten", figur: "atom_o", atom: "o", x: 8, y: 3 },
        { typ: "sten", figur: "atom_c", atom: "c", x: 5, y: 4 },
        { typ: "sten", figur: "atom_o", atom: "o", x: 9, y: 5 },
        { typ: "npc", namn: "Provröret Rune", figur: "provror", byt: { p: "b" }, x: 3, y: 8, prat: [
          { om: "koldioxidKlar", rader: ["Bubbel! Koldioxid! Träden kommer att älska den."] },
          { rader: [
            "Bubbel! Jag är Rune. Här ska det bli koldioxid, CO₂.",
            "Det är en kolatom (den svarta) mellan två syreatomer (de röda).",
            "Knuffa dem åt höger mot väggen, till plattorna: syre överst, kol i mitten, syre nederst."
          ] }
        ] },
        { typ: "bagge", figur: "bunsen", jagar: true, fart: 0.42, x: 10, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_koldioxid" }
      ]
    },

    molekylsalen: {
      namn: "Molekylsalen",
      plats: [1, 0],
      malen: { flagga: "molekylKollaps", tid: 900, text: ["KRASCH! Alla bindningar brister på en gång!", "Jättemolekylen faller isär i små, förvirrade atomer som tultar iväg åt varsitt håll. Längst in glider en dörr upp."] },
      dorrar: [{ x: [7, 8], y: 0, kraver: "molekylKollaps", nejText: ["Jättemolekylens glödande bindningar spärrar dörren.", "Skjut sönder alla fyra först!"], till: { rum: "forskarlabbet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWQQWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWPPWWWWWWW"
      ],
      saker: [
        { typ: "npc", namn: "Jättemolekylen", figur: "atom_c", stor: true, x: 3, y: 2, inte: "molekylKollaps", prat: [
          { rader: [
            "BZZZT! Vi är JÄTTEMOLEKYLEN! Professor Galenius byggde oss!",
            "Våra bindningar är de starkaste i världen. Ingen kan bryta dem!",
            "...om inte någon skjuter sönder alla fyra innan de hinner läka. Men det klarar ingen. BZZZT!"
          ] }
        ] },
        { typ: "npc", namn: "Jättemolekylen", figur: "atom_n", stor: true, x: 11, y: 2, inte: "molekylKollaps", prat: [{ rader: ["BZZT! Våra bindningar läker på bara några sekunder!"] }] },
        { typ: "npc", namn: "Jättemolekylen", figur: "atom_o", stor: true, x: 3, y: 6, inte: "molekylKollaps", prat: [{ rader: ["BZZT! Du är för långsam!"] }] },
        { typ: "npc", namn: "Jättemolekylen", figur: "atom_h", stor: true, x: 11, y: 6, inte: "molekylKollaps", prat: [{ rader: ["BZZT! Försök du bara!"] }] },
        { typ: "mal", figur: "bindning", x: 7.5, y: 2.5, inte: "molekylKollaps" },
        { typ: "mal", figur: "bindning", x: 7.5, y: 6.5, inte: "molekylKollaps" },
        { typ: "mal", figur: "bindning", x: 4, y: 4.5, inte: "molekylKollaps" },
        { typ: "mal", figur: "bindning", x: 11, y: 4.5, inte: "molekylKollaps" },
        { typ: "npc", namn: "Pipetten Pelle", figur: "pipett", byt: { r: "b" }, x: 13, y: 9, prat: [
          { om: "molekylKollaps", rader: ["Dripp! Den föll ihop! Nu är vägen till Professor Galenius fri."] },
          { rader: [
            "Dripp! Det där är Jättemolekylen. Fyra atomer som hålls ihop av fyra glödande bindningar.",
            "Skjut sönder bindningarna med slangbellan! Den översta når du uppifrån, den nedersta nerifrån och de andra från sidorna. Men de läker efter en stund – spring!",
            "Och se upp för bunsenbrännarna medan du siktar!"
          ] }
        ] },
        { typ: "sak", sak: "hjarta", x: 7.5, y: 8, om: "molekylKollaps", inte: "hjartaMolekyl", flagga: "hjartaMolekyl",
          text: ["Bland atomresterna låg en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "bagge", figur: "bunsen", jagar: true, fart: 0.38, x: 2, y: 9 },
        { typ: "bagge", figur: "byrett", fart: 0.3, hp: 2, poang: 20, x: 13, y: 4 }
      ]
    },

    forskarlabbet: {
      namn: "Professor Galenius labb",
      inne: true,
      morker: 0.15,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "molekylsalen", x: 7.5, y: 2.4, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "haxa", figur: "forskare", namn: "Professor Galenius", x: 7, y: 2, hp: 5, flagga: "forskareBesegrad", inte: "forskareBesegrad",
          kast: "provror_kast", bara: "syra",
          platser: [[3, 1.5], [10, 1.5], [3, 6], [10, 6], [6.5, 3]],
          hjalpare: { namn: "Kolven Kolbjörn", figur: "kolv", kast: "svamp" },
          halsning: [
            "MUAHAHAHA! En besökare i MITT labb?",
            "Jag är Professor Galenius, världens mest geniala – och lite galna – forskare!",
            "Du förstörde min Jättemolekyl! Nu ska du få smaka på mina bubblande provrör!"
          ],
          igen: ["MUAHAHA! Tillbaka för ett nytt experiment?"],
          skoldText: ["Professorn gömmer sig bakom en glasskärm!", "Vänta tills han har kastat sina provrör – då blir han yr en liten stund."],
          eldText: ["Det biter inte på professorn!", "Han har skyddsrock och skyddsglasögon. Bara syra hjälper – lägg syraflaskorna på B och kasta."],
          slut: [
            "Syran fräser på professorns skyddsrock. Han snurrar runt och tappar alla sina provrör.",
            "\"Nej, nej, mitt experiment! ...Okej, okej. Kanske var det inte så genialt att göra bunsenbrännarna elaka.\"",
            "Professor Galenius lovar att bara forska i fred från och med nu – och att alltid ha på sig skyddsglasögon."
          ] },
        { typ: "sak", sak: "hjarta", x: 7.5, y: 5, om: "forskareBesegrad", inte: "hjartaForskare", flagga: "hjartaForskare",
          text: ["Professorn tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 7.5, y: 8, om: "forskareBesegrad", flagga: "kistaForskare", innehall: "skatt",
          text: ["Professorns forskningsanslag!", "Han säger att du får det, som tack för att du räddade labbet. +500 poäng!"] }
      ]
    },

    forradet: {
      namn: "Kemikalieförrådet",
      inne: true,
      morker: 0.4,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPXPPPPXPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPXPPPPXPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "entrehallen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 4, flagga: "kistaForradet", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den stod på en hylla märkt \"MYCKET VIKTIGT\"."] },
        { typ: "guld", x: 3, y: 5, varde: 50, flagga: "forradGuldA", figur: "syraflaska" },
        { typ: "guld", x: 12, y: 5, varde: 50, flagga: "forradGuldB", figur: "syraflaska" },
        { typ: "npc", namn: "Provröret Rör-Rut", figur: "provror", byt: { p: "y" }, x: 11, y: 8, prat: [
          { rader: ["Bubbel! Hit kommer aldrig någon. Ta kistan – professorn har ändå glömt bort den."] }
        ] },
        { typ: "fladdermus", x: 4, y: 8 }
      ]
    }
  }
};
