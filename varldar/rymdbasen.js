// Rymdbasen – bakom portalen på Månens baksida (Djupgruvan, via raketen på Pärlstranden).
//
// Robotdrottningen Zirkonia har tagit över månbasen. Hon har stängt av strömmen till
// tre små robotar. Ge Bip, Bop och Bzzt ström igen, så öppnas vägen till Kommandobryggan.
//
// Nya saker:
//   Rutor: 7 = metallgolv, 8 = datorvägg.
//   Uttag: "mal" med snacka: true och kapp: true – de trycks in med käppen (inte slangbellan).
//   Zirkonias sköld får ström från uttagen. När sladdarna sitter i alla tre stängs skölden
//   av och hon blir yr. Uttagen hoppar ur när hon flyttar sig.
//   Kontrollrummet: spakar och röda/blå bommar (A/B). Huvudspaken lägger ner alla bommar.
// Elaka: drönare och studsande meteoritstenar. Snälla: robotar och gröna rymdvarelser.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.rymdbasen = {
  ledtradar: [
    { inte: "bipFri", text: "På Solpanelfältet (väster om Landningsplatsen): skjut alla tre solpanelerna med slangbellan innan de slocknar." },
    { inte: "bopFri", text: "På Kraterfältet (öster om Landningsplatsen): knuffa meteoriten åt vänster, upp på plattan." },
    { inte: "bzztFri", text: "I Kontrollrummet (väster om Basens hall): dra i spakarna så att bommarna byter plats, och ta dig fram till huvudspaken längst in." },
    { inte: "zirkoniaBesegrad", text: "Tryck in sladdarna i alla tre uttagen med käppen – då stängs Zirkonias sköld av och du kan slå henne." },
    { text: "Rymdbasen surrar lugnt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Rymdbasen",
  start: { rum: "landning", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "landning", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på det mjuka månstoftet.", "Zorp: \"Blipp! Där är du. Akta dig för meteoriterna – de studsar!\""],
  intro: [
    "Portalen slungar dig genom stjärnorna – och du landar mjukt på månen.",
    "Framför dig blinkar en stor rymdbas med antenner och runda fönster.",
    "En metallröst ekar ur högtalarna: \"INKRÄKTARE. ALLA ROBOTAR SKA LYDA ZIRKONIA.\""
  ],
  morker: 0.22, morkerFarg: "10,10,40",
  flugFlagga: "zirkoniaBesegrad",
  resa: { rum: "landning", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "stjarnkammaren", namn: "Stjärnkammaren", ledtrad: "I Landningsplatsens södra kant har en klippa spruckit. Skjut på den!" }
  ],
  musik: "rymd",
  golv: "o",

  rum: {
    landning: {
      namn: "Landningsplatsen",
      plats: [1, 2],
      jorden: [12.5, 0.6],
      dorrar: [{ x: 12, y: 10, till: { rum: "stjarnkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "kkkkkkkookkkkkkk",
        "kooooooooooooook",
        "koooocoooooocook",
        "kooooooooooooook",
        "kooooooooocooook",
        "oooooooooooooooo",
        "koocoooooooooook",
        "kooooooocooooook",
        "kooooooooooooook",
        "kkoooooooooookkk",
        "kkkkkkkkkkkkKkkk"
      ],
      saker: [
        { typ: "portal", figur: "raket", x: 2, y: 1, vaken: true, till: { varld: "djupgruvan", rum: "manbaksidan", x: 12.5, y: 4.4, riktning: "vanster", namn: "Månens baksida" } },
        { typ: "npc", namn: "Rymdvarelsen Zorp", figur: "alien", x: 6, y: 3, prat: [
          { om: "zirkoniaBesegrad", rader: ["Blipp blopp! Zirkonia har slutat bestämma över alla. Nu dansar robotarna i stället!"] },
          { rader: [
            "Blipp! Hej, jordbo! Jag är Zorp från stjärnan där borta.",
            "Robotdrottningen Zirkonia har tagit över basen. Hon stängde av strömmen till tre små robotar.",
            "Bip står på Solpanelfältet i väster och Bop på Kraterfältet i öster. Bzzt är kvar inne i basen.",
            "Om du slåss mot Zirkonia kommer jag och kastar rymdbultar på henne!"
          ] }
        ] },
        { typ: "bagge", figur: "meteor", fart: 0.6, poang: 15, x: 10, y: 7 },
        { typ: "blomma", x: 13, y: 3, flagga: "blomma_landning" }
      ]
    },

    solpaneler: {
      namn: "Solpanelfältet",
      plats: [0, 2],
      jorden: [3.5, 0.6],
      grind: "bipFri",
      malen: { flagga: "bipFri", tid: 600, text: ["Alla tre solpanelerna lyser!", "Strömmen surrar in i Bips laddare – han vaknar!"] },
      karta: [
        "kkkkkkkkkkkkkkkk",
        "kooooooooooooook",
        "ko88888ooooooook",
        "ko87778ooooooook",
        "ko87778ooocooook",
        "ko88G88ooooooooo",
        "kooooooooooooook",
        "koooooocoooooook",
        "kooooooooooooook",
        "kooooooooooooook",
        "kkkkkkkkkkkkkkkk"
      ],
      saker: [
        { typ: "mal", x: 9, y: 2 },
        { typ: "mal", x: 13, y: 8 },
        { typ: "mal", x: 3, y: 8 },
        { typ: "npc", namn: "Roboten Bip", figur: "robot", byt: { c: "E", y: "E", r: "E" }, x: 4, y: 3.5, inte: "bipFri", prat: [
          { rader: [
            "Bzz... ingen... ström...",
            "Sol... paneler... skjut... på... alla... tre... samtidigt..."
          ] }
        ] },
        { typ: "npc", namn: "Roboten Bip", figur: "robot", anim: ["robot", "robot_2"], animFart: 30, x: 4, y: 3.5, om: "bipFri", prat: [
          { om: "zirkoniaBesegrad", rader: ["BIP BIP! Jag har lärt mig dansa robotdansen! Titta!"] },
          { rader: [
            "BIP! Full ström! Tack, jordbo!",
            "Zirkonias sköld får ström från tre uttag i Kommandobryggan.",
            "Sladdarna måste tryckas in för hand – med käppen. Då stängs skölden av!"
          ] }
        ] },
        { typ: "bagge", figur: "dronare", fart: 0.55, poang: 15, x: 10, y: 5 },
        { typ: "bagge", figur: "meteor", fart: 0.6, poang: 15, x: 6, y: 8 },
        { typ: "kista", x: 13, y: 2, om: "bipFri", flagga: "kistaSolpanel", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den surrar av solenergi."] }
      ]
    },

    kraterfaltet: {
      namn: "Kraterfältet",
      plats: [2, 2],
      jorden: [13.5, 0.6],
      grind: "bopFri",
      platta: "bopFri",
      plattaText: ["Meteoriten glider upp på plattan – klonk!", "Plattan skickar ström till Bop. Hans pansar öppnas!"],
      karta: [
        "kkkkkkkkkkkkkkkk",
        "kooooooooooooook",
        "kooooooo88888ook",
        "kooooooo87778ook",
        "kooooooo87778ook",
        "oooooooo88G88ook",
        "kooooooooooooook",
        "koooc_oooooooook",
        "kooooooooooooook",
        "kooocoooooooocok",
        "kkkkkkkkkkkkkkkk"
      ],
      saker: [
        { typ: "sten", figur: "meteor_1", x: 10, y: 7 },
        { typ: "npc", namn: "Roboten Bop", figur: "robot", byt: { c: "E", y: "E", r: "E", e: "b" }, x: 10, y: 3.5, inte: "bopFri", prat: [
          { rader: [
            "Bzz... platta... meteorit... vänster...",
            "Om... den... fastnar... gå... ut... och... in... igen..."
          ] }
        ] },
        { typ: "npc", namn: "Roboten Bop", figur: "robot", byt: { e: "b" }, anim: ["robot", "robot_2"], animFart: 26, x: 10, y: 3.5, om: "bopFri", prat: [
          { om: "zirkoniaBesegrad", rader: ["BOP! Basen är vår igen! Vill du se mig snurra? WHEEE!"] },
          { rader: [
            "BOP! Tack för strömmen!",
            "Bzzt, min bror, är inlåst i Kontrollrummet i basen. Väster om den stora hallen.",
            "Där finns röda och blå bommar. När den ena är nere är den andra uppe!"
          ] }
        ] },
        { typ: "bagge", figur: "meteor", fart: 0.6, poang: 15, x: 4, y: 3 },
        { typ: "bagge", figur: "meteor", fart: 0.6, poang: 15, x: 12, y: 9 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_kraterfaltet" }
      ]
    },

    hallen: {
      namn: "Basens hall",
      plats: [1, 1],
      inne: true,
      grind: ["bipFri", "bopFri", "bzztFri"],
      karta: [
        "8888888GG8888888",
        "8777777777777778",
        "8787777777777878",
        "8777777777777778",
        "8777777777777778",
        "7777777777777778",
        "8777777777777778",
        "8787777777777878",
        "8777777777777778",
        "8777777777777778",
        "8888888778888888"
      ],
      saker: [
        { typ: "portal", figur: "skruvlada", x: 13, y: 4, om: "zirkoniaBesegrad", till: { varld: "robotverkstaden", rum: "verkstaden", x: 2, y: 2.4, riktning: "ner", namn: "Robotverkstaden" } },
        { typ: "npc", namn: "Rymdvarelsen Kosmo", figur: "alien", byt: { l: "c", g: "b" }, x: 11, y: 3, prat: [
          { om: "zirkoniaBesegrad", rader: ["Blopp! Tack! Zirkonia är faktiskt en ganska bra kock nu när hon är snäll."] },
          { rader: [
            "Blopp! Jag är Kosmo. Porten norrut leder till Kommandobryggan.",
            "Den öppnas bara när alla tre robotarna har ström igen. Det är Zirkonias säkerhetssystem.",
            "Hon skjuter laser! Men hennes sköld behöver ström från tre uttag..."
          ] }
        ] },
        { typ: "dekor", figur: "raket", x: 3, y: 3, text: ["En liten raket med texten \"MÅNBAS 1\" på sidan."] },
        { typ: "bagge", figur: "dronare", jagar: true, fart: 0.5, poang: 15, x: 5, y: 7 },
        { typ: "bagge", figur: "dronare", fart: 0.55, poang: 15, x: 11, y: 8 }
      ]
    },

    kontrollrummet: {
      namn: "Kontrollrummet",
      plats: [0, 1],
      inne: true,
      vaxelKlar: "bzztFri",
      karta: [
        "8888888888888888",
        "8777877778777778",
        "8777877778777778",
        "8777877778777778",
        "8777877778777778",
        "8777B7777A777777",
        "8777877778777778",
        "8777877778777778",
        "8777877778777778",
        "8777877778777778",
        "8888888888888888"
      ],
      saker: [
        { typ: "spak", x: 12, y: 8 },
        { typ: "spak", x: 6, y: 8 },
        { typ: "spak", flagga: "bzztFri", x: 2, y: 2, text: ["Du drar i huvudspaken. Alla lampor tänds!", "Strömmen surrar in i Bzzt – han vaknar!"] },
        { typ: "npc", namn: "Roboten Bzzt", figur: "robot", byt: { c: "E", y: "E", r: "E", e: "p" }, x: 2, y: 7, inte: "bzztFri", prat: [
          { rader: ["Bzz... huvud... spak... dra... i... den..."] }
        ] },
        { typ: "npc", namn: "Roboten Bzzt", figur: "robot", byt: { e: "p" }, anim: ["robot", "robot_2"], animFart: 22, x: 2, y: 7, om: "bzztFri", prat: [
          { om: "zirkoniaBesegrad", rader: ["BZZT! Vi tre ska bygga en raket och åka och hälsa på dig!"] },
          { rader: [
            "BZZT! Ström! Tack!",
            "Nu har alla tre robotarna ström. Porten till Kommandobryggan är öppen!",
            "Kom ihåg: tryck in sladdarna i uttagen med käppen. Då stängs Zirkonias sköld av!"
          ] }
        ] },
        { typ: "npc", namn: "Rymdvarelsen Pling", figur: "alien", byt: { l: "P", g: "p" }, x: 13, y: 2, prat: [
          { om: "bzztFri", rader: ["Blipp! Du klarade det! Huvudspaken lägger ner alla bommar för gott."] },
          { rader: [
            "Blipp! De röda bommarna är nere när de blåa är uppe, och tvärtom.",
            "Spakarna växlar dem. Det finns en spak här och en till längre in..."
          ] }
        ] },
        { typ: "bagge", figur: "dronare", fart: 0.5, poang: 15, x: 11, y: 3 },
        { typ: "blomma", x: 7, y: 2, flagga: "blomma_kontrollrummet" }
      ]
    },

    bryggan: {
      namn: "Kommandobryggan",
      plats: [1, 0],
      inne: true,
      morker: 0.3,
      karta: [
        "8888888888888888",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8777777777777778",
        "8888888778888888"
      ],
      saker: [
        { typ: "mal", snacka: true, kapp: true, figur: "uttag", x: 2, y: 8, inte: "zirkoniaBesegrad",
          kappText: ["Stenen studsar mot uttaget.", "Sladdarna måste tryckas in för hand. Gå fram och slå på uttaget med käppen!"] },
        { typ: "mal", snacka: true, kapp: true, figur: "uttag", x: 13, y: 8, inte: "zirkoniaBesegrad" },
        { typ: "mal", snacka: true, kapp: true, figur: "uttag", x: 7.5, y: 5.5, inte: "zirkoniaBesegrad" },
        { typ: "haxa", figur: "zirkonia", namn: "Robotdrottningen Zirkonia", x: 7, y: 1.5, hp: 3, flagga: "zirkoniaBesegrad", inte: "zirkoniaBesegrad",
          kast: "laser", kastFarg: "255,80,80", kastPunkt: [16, 8], kastStorlek: 3, snackor: true, snackTid: 600, yrTid: 170,
          kvarOrd: ["Ett uttag kvar!", "uttag kvar!"],
          platser: [[3, 1.5], [10, 1.5], [6.5, 1], [2, 3.5], [11, 3.5]],
          hjalpare: { namn: "Rymdvarelsen Zorp", figur: "alien", kast: "bult" },
          halsning: [
            "INKRÄKTARE UPPTÄCKT. IDENTIFIERA DIG.",
            "Jag är Zirkonia, drottning över alla robotar! Du har gett mina robotar ström utan lov!",
            "Min sköld är ogenomtränglig och min laser missar aldrig. Nästan aldrig."
          ],
          igen: ["INKRÄKTARE ÅTER UPPTÄCKT. STARTAR LASER."],
          skoldText: ["Käppen studsar mot en surrande sköld!", "Skölden får ström från tre uttag. Tryck in sladdarna i alla tre med käppen!"],
          slocknaText: ["Den sista sladden klickar i – och skölden fräser och slocknar!", "Zirkonia snurrar runt alldeles yr. Slå till med käppen nu!"],
          slocknaKort: "Skölden slocknar – slå till!",
          slut: [
            "Zirkonia sjunker ihop. Hennes ögon blinkar långsamt blått.",
            "\"OMSTART... OMSTART... Var är jag? Jag ville bara att basen skulle vara perfekt.\"",
            "Bip, Bop och Bzzt rullar in. \"Basen behöver inte vara perfekt, Zirkonia. Den behöver vara rolig!\"",
            "Zirkonia ler ett robotleende. Hon lovar att vara en snäll drottning – och att lära sig robotdansen."
          ] },
        { typ: "npc", namn: "Robotdrottningen Zirkonia", figur: "zirkonia", stor: true, x: 7, y: 1.5, om: "zirkoniaBesegrad", prat: [
          { rader: [
            "BLIPP. Tack för omstarten, jordbo.",
            "Ta min stjärnkristall som minne. Den lyser som en liten stjärna – och surrar när du är glad."
          ] }
        ] },
        { typ: "npc", namn: "Roboten Bip", figur: "robot", anim: ["robot", "robot_2"], animFart: 30, x: 4, y: 5, om: "zirkoniaBesegrad", prat: [
          { rader: ["BIP! Robotdans! Vänster, höger, snurr!"] }
        ] },
        { typ: "npc", namn: "Roboten Bop", figur: "robot", byt: { e: "b" }, anim: ["robot", "robot_2"], animFart: 26, x: 11, y: 5, om: "zirkoniaBesegrad", prat: [
          { rader: ["BOP! Kom tillbaka och hälsa på. Vi bjuder på rymdglass!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "zirkoniaBesegrad", inte: "hjartaZirkonia", flagga: "hjartaZirkonia",
          text: ["Zirkonia tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "zirkoniaBesegrad", flagga: "kistaZirkonia", innehall: "stjarnkristall",
          text: ["Du fick Zirkonias stjärnkristall!", "Den lyser som en liten stjärna."] }
      ]
    },

    stjarnkammaren: {
      namn: "Stjärnkammaren",
      inne: true,
      morker: 0.5, morkerFarg: "10,10,40",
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
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "landning", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaStjarn", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den glittrar som stjärnstoft."] },
        { typ: "guld", x: 4, y: 5, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 11, y: 5, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 5, y: 8, varde: 50, flagga: "stjarnGuldA" },
        { typ: "guld", x: 10, y: 8, varde: 50, flagga: "stjarnGuldB" },
        { typ: "npc", namn: "Rymdvarelsen Nova", figur: "alien", byt: { l: "y", g: "o" }, x: 12, y: 4, prat: [
          { rader: [
            "Blipp! Du hittade mitt gömställe!",
            "Här samlar jag stjärnstoft. Ta kistan – jag har redan fem hjärtan."
          ] }
        ] }
      ]
    }
  }
};
