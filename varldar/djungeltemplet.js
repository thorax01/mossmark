// Djungeltemplet – bakom lianportalen i Dimträsket (Skymningsskogen), när månen är tänd.
//
// Jaguarstatyn Ixa har vaknat till liv och spärrat in tre papegojungar. Rädda Kiwi,
// Mango och Papaya, så öppnas vägen till Solsalen där statyn vaktar.
//
// Nya saker:
//   Rutor: 3 = ormbunke (går inte att gå igenom).
//   Speglar och solljus: "solstrale" skickar en solstråle, "spegel" vänder den (slå,
//   skjut eller tryck A för att vrida den), "ljusmal" sätter en flagga när strålen
//   träffar. En "haxa" med stralar: true blir yr av solljuset – aldrig av att kasta.
// Elaka: ormar och spindlar. Snälla: apor, papegojor, en elefant och en tukan.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.djungeltemplet = {
  ledtradar: [
    { inte: "kiwiFri", text: "I Spegelgläntan (väster om Djungelstigen): vrid de två speglarna så att solstrålen träffar den gröna stenen." },
    { inte: "mangoFri", text: "Vid Lianbron (öster om Djungelstigen): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "templetLas", text: "I Ormgropen (väster om Tempelgården) finns en kista med en nyckel. Den passar dörren i Tempelgårdens östra vägg." },
    { inte: "papayaFri", text: "Bakom den låsta dörren i Tempelgården sitter Papaya. Prata med henne!" },
    { inte: "jaguarBesegrad", text: "Jaguarstatyn tål inte solljus! Vrid speglarna i Solsalen så att solstrålen träffar henne – då kan du slå henne med käppen." },
    { text: "Djungeln är lugn igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Djungeltemplet",
  start: { rum: "djungelstigen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "djungelstigen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på den varma stigen.", "Ajax: \"Uh-uh-ah! Där är du! Ormarna är lömska idag.\""],
  intro: [
    "Du klättrar genom lianerna – och står plötsligt i en varm, grön djungel.",
    "Papegojor skriker, apor svingar sig och långt bort syns ett gammalt stentempel.",
    "Ur templet hörs ett mullrande morrande: \"Ingen får störa min sömn!\""
  ],
  farger: { G: "#1f5a2e", g: "#3f8f3c", l: "#7ccf4a", e: "#8f9a78", E: "#5f6b4c", L: "#b9c49c" },
  flugFlagga: "jaguarBesegrad",
  resa: { rum: "djungelstigen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "guldkammaren", namn: "Guldkammaren", ledtrad: "Djungelstigens södra kant har en sprucken sten. Den spricker om man skjuter på den." }
  ],
  musik: "djungel",

  rum: {
    djungelstigen: {
      namn: "Djungelstigen",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "guldkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTT::TTTTTTT",
        "T3.....::.....3T",
        "T......::......T",
        "T..3...::...b..T",
        "T......::......T",
        "::::::::::::::::",
        "T......::......T",
        "T..b...::...3..T",
        "T......::......T",
        "T3...........,3T",
        "TTTTTTTTTTTTKTTT"
      ],
      saker: [
        { typ: "portal", figur: "lianportal", x: 2, y: 1, vaken: true, till: { varld: "skymningsskogen", rum: "dimtrasket", x: 12.5, y: 9, riktning: "vanster", namn: "Skymningsskogen (Dimträsket)" } },
        { typ: "npc", namn: "Apan Ajax", figur: "apa", x: 5, y: 2, prat: [
          { om: "jaguarBesegrad", rader: ["Uh-uh-ah! Jaguarstatyn sover igen och papegojorna sjunger. Du är bäst!"] },
          { rader: [
            "Uh-uh-ah! Hej! Jag är Ajax, djungelns snabbaste apa.",
            "Jaguarstatyn i templet har vaknat. Hon har låst in tre papegojungar: Kiwi, Mango och Papaya.",
            "Kiwi sitter i Spegelgläntan i väster och Mango vid Lianbron i öster.",
            "Om du slåss mot statyn kommer jag och kastar bananer på henne!"
          ] }
        ] },
        { typ: "npc", namn: "Elefanten Elsa", figur: "elefant", stor: true, x: 10, y: 7, prat: [
          { om: "jaguarBesegrad", rader: ["Prrrut! Det är min glädjetrumpet. Djungeln är lugn igen!"] },
          { rader: [
            "Prrrut! God dag, lilla vän. Jag är Elsa.",
            "Jag är för stor för att komma in i templet, tyvärr.",
            "Men jag minns att de gamla byggarna använde speglar för att leda in solljuset. Jaguarstatyn tål inte sol!"
          ] }
        ] },
        { typ: "bagge", figur: "orm", fart: 0.4, hp: 2, poang: 15, x: 4, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_djungelstigen" }
      ]
    },

    spegelglantan: {
      namn: "Spegelgläntan",
      plats: [0, 2],
      grind: "kiwiFri",
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T........3.....T",
        "T..............T",
        "T..............T",
        "T...............",
        "T..............T",
        "TWWGGWW........T",
        "TW....W.....3..T",
        "TW....W........T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "solstrale", rikt: "ner", x: 3, y: 1 },
        { typ: "spegel", rikt: "/", x: 3, y: 5 },
        { typ: "spegel", rikt: "\\", x: 12, y: 5 },
        { typ: "ljusmal", flagga: "kiwiFri", x: 12, y: 2, text: ["Solstrålen träffar den gröna stenen – den lyser som en liten sol!", "Grinden till Kiwis bur glider upp."] },
        { typ: "npc", namn: "Papegojungen Kiwi", figur: "papegoja", byt: { r: "l", b: "y" }, x: 3.5, y: 8.5, prat: [
          { om: "jaguarBesegrad", rader: ["Kiwi kiwi! Jag kan säga tack på tre språk nu. Tack! Thank you! Kiwi!"] },
          { om: "kiwiFri", rader: [
            "Kiwi! Fri! Tack, tack!",
            "I Solsalen finns också speglar. Statyn blir alldeles yr när solen träffar henne.",
            "Men hon flyttar sig – så du måste vrida speglarna om och om igen!"
          ] },
          { rader: [
            "Kiwi! Hjälp! Grinden öppnas bara när solljuset träffar den gröna stenen.",
            "Slå på speglarna så vrider de sig. Den första ska skicka ljuset åt höger, den andra uppåt!"
          ] }
        ] },
        { typ: "npc", namn: "Tukanen Tuva", figur: "papegoja", byt: { r: "k", b: "w", y: "o" }, x: 8, y: 2, prat: [
          { rader: ["Kraa! Solstrålen studsar på speglarna som en boll på en vägg. Vrid, vrid, vrid!"] }
        ] },
        { typ: "bagge", figur: "orm", fart: 0.4, hp: 2, poang: 15, x: 9, y: 8 },
        { typ: "bagge", figur: "spinnare", fart: 0.5, poang: 15, x: 7, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "kiwiFri", flagga: "kistaSpegel", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är varm som solsken."] }
      ]
    },

    lianbron: {
      namn: "Lianbron",
      plats: [2, 2],
      grind: "mangoFri",
      malen: { flagga: "mangoFri", tid: 600, text: ["Alla tre kokosnötterna ramlar ner!", "Burens dörr studsar upp – Mango är fri!"] },
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T.........WWWW.T",
        "T.........W..W.T",
        "T...3.....W..W.T",
        "..........WGGW.T",
        "T..............T",
        "T~~~~~~=~~~~~..T",
        "T..............T",
        "T..3........3..T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "mal", x: 2, y: 9 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 9 },
        { typ: "npc", namn: "Papegojungen Mango", figur: "papegoja", byt: { r: "o", b: "g" }, x: 11.5, y: 3.5, prat: [
          { om: "jaguarBesegrad", rader: ["Mango mango! Nu flyger jag högst av alla!"] },
          { om: "mangoFri", rader: [
            "Mango! Tack!",
            "Papaya, min syster, sitter inlåst i Ormkammaren. Dörren finns i Tempelgårdens östra vägg.",
            "Nyckeln? Den gamla papegojan i Ormgropen vet var den är!"
          ] },
          { rader: [
            "Mango! Hjälp! Buren öppnas om alla tre kokosnötterna ramlar ner samtidigt.",
            "Skjut på dem med slangbellan! Stenarna flyger över floden."
          ] }
        ] },
        { typ: "bagge", figur: "orm", fart: 0.4, hp: 2, poang: 15, x: 5, y: 4 },
        { typ: "bagge", figur: "spinnare", fart: 0.5, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_lianbron" }
      ]
    },

    tempelgarden: {
      namn: "Tempelgården",
      plats: [1, 1],
      grind: ["kiwiFri", "mangoFri", "papayaFri"],
      las: {
        flagga: "templetLas",
        lastText: ["Stendörren är låst. Bakom den hörs ett ynkligt pip."],
        oppnaText: ["Nyckeln passar! Stendörren mullrar åt sidan."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "ormkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWGGWWWWWWW",
        "W..............W",
        "W.X..........X.W",
        "W..............W",
        "W......::......W",
        ".......::......L",
        "W......::......W",
        "W.X..........X.W",
        "W..............W",
        "W..3........3..W",
        "WWWWWWW::WWWWWWW"
      ],
      saker: [
        { typ: "npc", namn: "Gamle apan Bobo", figur: "apa", byt: { n: "e", N: "E" }, x: 10, y: 3, prat: [
          { om: "jaguarBesegrad", rader: ["Hm hm. Nu får statyn sova i tusen år till. Bra gjort, unga människa."] },
          { rader: [
            "Hm hm. Jag är Bobo, den äldsta apan i djungeln.",
            "Porten norrut leder till Solsalen. Den öppnas bara när alla tre papegojungarna är fria.",
            "Statyn är gjord av sten som har sovit i månljus. Solljus gör henne alldeles yr..."
          ] }
        ] },
        { typ: "bagge", figur: "orm", jagar: true, fart: 0.42, hp: 2, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "spinnare", fart: 0.5, poang: 15, x: 11, y: 8 }
      ]
    },

    ormgropen: {
      namn: "Ormgropen",
      plats: [0, 1],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T....3.........T",
        "T.WWWWWW.......T",
        "T.W....W...3...T",
        "T.W....W.......T",
        "T.W....W........",
        "T.WWW.WW.......T",
        "T..............T",
        "T...3.....3....T",
        "T..............T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaOrm", innehall: "nyckel",
          text: ["Du hittade en gammal stennyckel!", "Den har en jaguar inristad. Den passar nog dörren i Tempelgården."] },
        { typ: "npc", namn: "Papegojan Pelle", figur: "papegoja", x: 12, y: 2, prat: [
          { om: "kistaOrm", rader: ["Kraa! Bra! Spring nu till Tempelgården och lås upp dörren!"] },
          { rader: [
            "Kraa! Jag är Pelle, Papayas morfar.",
            "Statyn gömde nyckeln i den gamla ruinen här. Ormarna vaktar den.",
            "Ormarna tål två slag. Slå, backa och slå igen!"
          ] }
        ] },
        { typ: "bagge", figur: "orm", jagar: true, fart: 0.42, hp: 2, poang: 15, x: 10, y: 7 },
        { typ: "bagge", figur: "orm", fart: 0.4, hp: 2, poang: 15, x: 5, y: 8 },
        { typ: "bagge", figur: "spinnare", fart: 0.5, poang: 15, x: 13, y: 9 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_ormgropen" }
      ]
    },

    ormkammaren: {
      namn: "Ormkammaren",
      inne: true,
      morker: 0.3,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W3............3W",
        "W..............W",
        "W....X....X....W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W....X....X....W",
        "W..............W",
        "W3............3W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "tempelgarden", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Papegojungen Papaya", figur: "papegoja", byt: { r: "P", b: "p" }, x: 7.5, y: 2.5, prat: [
          { om: "jaguarBesegrad", rader: ["Papaya! Statyn sa förlåt. Hon hade bara mardrömmar."] },
          { om: "papayaFri", rader: ["Papaya! Porten till Solsalen är öppen nu! Kom ihåg: vrid speglarna!"] },
          { satt: "papayaFri", poang: 100, rader: [
            "Papaya! Du kom! Jag trodde att ormarna skulle äta upp mig!",
            "Är Kiwi och Mango fria också? Hurra!",
            "Nu när vi alla tre är fria öppnas porten till Solsalen, norr om Tempelgården.",
            "Statyn skjuter gröna stenar. Men när solljuset träffar henne blir hon alldeles yr!"
          ] }
        ] },
        { typ: "bagge", figur: "orm", jagar: true, fart: 0.44, hp: 2, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "orm", jagar: true, fart: 0.44, hp: 2, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 1.5, y: 5, varde: 50, flagga: "ormGuldA" },
        { typ: "guld", x: 13.5, y: 5, varde: 50, flagga: "ormGuldB" }
      ]
    },

    solsalen: {
      namn: "Solsalen",
      plats: [1, 0],
      morker: 0.25,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W3............3W",
        "WWWWWWW::WWWWWWW"
      ],
      saker: [
        { typ: "solstrale", rikt: "ner", x: 1, y: 1 },
        { typ: "spegel", rikt: "/", x: 1, y: 5, inte: "jaguarBesegrad" },
        { typ: "spegel", rikt: "\\", x: 13, y: 5, inte: "jaguarBesegrad" },
        { typ: "haxa", figur: "jaguar", namn: "Jaguarstatyn Ixa", x: 6, y: 4, hp: 3, flagga: "jaguarBesegrad", inte: "jaguarBesegrad",
          kast: "smaragd", kastFarg: "120,230,120", stralar: true, yrTid: 150,
          platser: [[12, 2], [12, 6], [6, 4]],
          hjalpare: { namn: "Apan Ajax", figur: "apa", kast: "banan" },
          halsning: [
            "VEM VÄCKER MIG UR MIN TUSENÅRIGA SÖMN?",
            "Jag är Ixa, templets väktare! Och du har släppt mina papegojor!",
            "Mina ögon skjuter smaragder. Ingen käpp i världen biter på sten!"
          ],
          igen: ["GRRR! Tillbaka för att bli förstenad?"],
          skoldText: ["Käppen studsar mot den hårda stenen!", "Vrid speglarna så att solstrålen träffar statyn – då blir hon yr."],
          slocknaText: ["Solstrålen träffar statyn – hon blinkar och vacklar!", "Nu är hon yr. Slå till med käppen!"],
          slocknaKort: "Solljuset träffar – slå till!",
          slut: [
            "Statyn sjunker ihop. Hennes ögon slutar lysa och blir mjukt gröna.",
            "\"Jag... jag hade mardrömmar i tusen år. Jag trodde att alla ville stjäla templets skatter.\"",
            "Papegojorna flyger in och sätter sig på hennes huvud. \"Vi vill bara bo här och sjunga!\"",
            "Ixa spinner som en stor katt. Hon lovar att vakta templet snällt – och låta papegojorna bo i det."
          ] },
        { typ: "npc", namn: "Jaguarstatyn Ixa", figur: "jaguar", stor: true, x: 7, y: 2, om: "jaguarBesegrad", prat: [
          { rader: [
            "Mrrr... Tack för att du väckte mig ur mardrömmen.",
            "Ta mitt ena smaragdöga som minne. Jag ser lika bra med ett – och det andra kan du ha."
          ] }
        ] },
        { typ: "npc", namn: "Papegojungen Kiwi", figur: "papegoja", byt: { r: "l", b: "y" }, x: 4, y: 5, om: "jaguarBesegrad", prat: [
          { rader: ["Kiwi! Ixa är jättemjuk när man klappar henne. För att vara en staty."] }
        ] },
        { typ: "npc", namn: "Papegojungen Mango", figur: "papegoja", byt: { r: "o", b: "g" }, x: 11, y: 5, om: "jaguarBesegrad", prat: [
          { rader: ["Mango! Kom tillbaka och hälsa på – vi bygger bo i templet!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "jaguarBesegrad", inte: "hjartaJaguar", flagga: "hjartaJaguar",
          text: ["Statyn tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "jaguarBesegrad", flagga: "kistaJaguar", innehall: "jaguaroga",
          text: ["Du fick Jaguarens smaragd!", "Den glittrar som solljus genom djungelns blad."] }
      ]
    },

    guldkammaren: {
      namn: "Guldkammaren",
      inne: true,
      morker: 0.45,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W..............W",
        "W..X........X..W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..X........X..W",
        "W..............W",
        "W3............3W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "djungelstigen", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaGuldkammare", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är gjord av guld från templets tid."] },
        { typ: "guld", x: 5, y: 5, varde: 50, flagga: "guldkamGuldA" },
        { typ: "guld", x: 10, y: 5, varde: 50, flagga: "guldkamGuldB" },
        { typ: "guld", x: 7.5, y: 7, varde: 50, flagga: "guldkamGuldC" },
        { typ: "npc", namn: "Fladdermusen Flaxa", figur: "fladdermus_1", x: 12, y: 8, prat: [
          { rader: ["Iiih! En besökare! Jag har vaktat guldet åt ingen i hundra år. Ta vad du vill!"] }
        ] }
      ]
    }
  }
};
