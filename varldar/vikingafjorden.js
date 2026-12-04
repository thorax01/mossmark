// Vikingafjorden – bakom vikingaskeppet i Krabbviken (Solkusten), när fyren är tänd.
//
// En storm har blåst iväg byns tre får, och Sjöormen i fjorden har blivit arg och
// skräms. Rädda Ulla, Bä och Molly, så öppnas vägen ner till fjorden.
//
// Nya saker:
//   Rutor: @ = timmervägg (vikingahus).
//   Skeppsklockor: "skeppsklocka" med vak: index i bossens platser. Ring i klockan
//   (slå, skjut eller tryck A). En "haxa" med klockor: true dyker efter varje kast –
//   men ringer man i en klocka kommer hon upp i just den vaken, alldeles förvirrad.
// Elaka: troll och vargar. Snälla: vikingabarn, korpar och får.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.vikingafjorden = {
  ledtradar: [
    { inte: "ullaFri", text: "På Fjällsluttningen (väster om Bryggan): knuffa stenen åt höger, upp på plattan." },
    { inte: "baFri", text: "På Strandängen (öster om Bryggan): skjut alla tre sköldarna med slangbellan innan de slocknar." },
    { inte: "langhusLas", text: "I Trollskogen (väster om Byn) finns en kista med en nyckel. Den passar dörren i Byns östra vägg." },
    { inte: "mollyFri", text: "Bakom den låsta dörren i Byn ligger Långhuset. Prata med fåret Molly!" },
    { inte: "ormBesegrad", text: "Ring i klockan vid en vak – då dyker Sjöormen upp just där, förvirrad. Slå henne med käppen!" },
    { text: "Fjorden ligger blank och stilla igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Vikingafjorden",
  start: { rum: "bryggan", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "bryggan", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på den kalla bryggan.", "Sigge: \"Hej, främling! Akta dig för vargarna – de är hungriga i vinter.\""],
  intro: [
    "Vikingaskeppet gungar till – och plötsligt seglar du in i en djup, blå fjord.",
    "Höga fjäll med snö på topparna, och en liten by med timmerhus och rök ur skorstenarna.",
    "Ur vattnet hörs ett väldigt plask. Något stort simmar under ytan..."
  ],
  farger: { T: "#e8eef2", t: "#c4d2dc", g: "#5c8f55", G: "#2f5a35", l: "#94c27a" },
  flugFlagga: "ormBesegrad",
  resa: { rum: "bryggan", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "rungrottan", namn: "Rungrottan", ledtrad: "I Bryggans södra kant har en klippa spruckit. Skjut på den!" }
  ],
  musik: "viking",

  rum: {
    bryggan: {
      namn: "Bryggan",
      plats: [1, 2],
      dorrText: ["Dörren är stängd. Det luktar nybakat bröd därinne."],
      dorrar: [{ x: 12, y: 10, till: { rum: "rungrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "DDDDDDD..DDDDDDD",
        "D..........~~~~D",
        "D..RRR.....~~~~D",
        "D..@d@......~~~D",
        "D..............D",
        "................",
        "D..............D",
        "D..f.......#...D",
        "D..f...........D",
        "D..........,...D",
        "DDDDDDDDDDDDKDDD"
      ],
      saker: [
        { typ: "portal", figur: "vikingaskepp", x: 2, y: 1, vaken: true, till: { varld: "solkusten", rum: "krabbviken", x: 12, y: 7.4, riktning: "ner", namn: "Solkusten (Krabbviken)" } },
        { typ: "npc", namn: "Vikingabarnet Sigge", figur: "viking", x: 7, y: 2, prat: [
          { om: "ormBesegrad", rader: ["Hurra! Sjöormen leker med oss i fjorden nu. Hon är bättre än en båt!"] },
          { rader: [
            "Hej, främling! Jag heter Sigge. Välkommen till Vikingafjorden!",
            "En storm blåste iväg våra tre får: Ulla, Bä och Molly.",
            "Ulla sprang upp på Fjällsluttningen i väster och Bä till Strandängen i öster.",
            "Och Sjöormen i fjorden har blivit arg. Ingen vågar fiska längre!"
          ] }
        ] },
        { typ: "npc", namn: "Korpen Hugin", figur: "korp", x: 10, y: 7, prat: [
          { om: "ormBesegrad", rader: ["Kraa! Jag ser allt från ovan. Och allt ser bra ut!"] },
          { rader: [
            "Kraa! Jag är Hugin. Jag flyger över hela fjorden och ser allt.",
            "Om du slåss mot Sjöormen kommer jag och kastar snöbollar på henne!",
            "Och den spruckna klippan i södra kanten? Det finns runor bakom den..."
          ] }
        ] },
        { typ: "bagge", figur: "varg", fart: 0.5, hp: 2, poang: 20, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_bryggan" }
      ]
    },

    fjallet: {
      namn: "Fjällsluttningen",
      plats: [0, 2],
      platta: "ullaFri",
      grind: "ullaFri",
      plattaText: ["Stenen rullar upp på plattan – klonk!", "Grinden till fållan öppnas. Ulla är fri!"],
      karta: [
        "DDDDDDDDDDDDDDDD",
        "D..............D",
        "D.ffff......#..D",
        "D.f..f.........D",
        "D.f..f.........D",
        "D.fGGf..........",
        "D..............D",
        "D.........._#..D",
        "D..............D",
        "D...D..........D",
        "DDDDDDDDDDDDDDDD"
      ],
      saker: [
        { typ: "sten", x: 6, y: 7 },
        { typ: "npc", namn: "Fåret Ulla", figur: "bagge_1", byt: { p: "w", P: "L" }, x: 3.5, y: 3.5, prat: [
          { om: "ormBesegrad", rader: ["Bääää! Tack för allt! Min ull är mjukare än någonsin."] },
          { om: "ullaFri", rader: [
            "Bääää! Fri! Tack! Jag är Ulla.",
            "Sjöormen dyker upp ur olika vakar i isen. Man vet aldrig var!",
            "Men jag hörde fiskarna säga att hon blir nyfiken när någon ringer i en klocka..."
          ] },
          { rader: [
            "Bääää! Jag har sprungit in i en fålla och kommer inte ut!",
            "Grinden öppnas om stenen hamnar på plattan. Knuffa den åt höger!"
          ] }
        ] },
        { typ: "npc", namn: "Vikingabarnet Astrid", figur: "viking", byt: { y: "o" }, x: 12, y: 4, prat: [
          { rader: ["Om stenen fastnar kan du gå ut och in igen. Då ligger den där den låg först. Det har pappa lärt mig!"] }
        ] },
        { typ: "bagge", figur: "varg", jagar: true, fart: 0.48, hp: 2, poang: 20, x: 9, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "ullaFri", flagga: "kistaFjall", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är varm som en ullsocka."] }
      ]
    },

    strandangen: {
      namn: "Strandängen",
      plats: [2, 2],
      grind: "baFri",
      malen: { flagga: "baFri", tid: 600, text: ["Alla tre sköldarna klingar!", "Grinden till fållan öppnas – Bä är fri!"] },
      karta: [
        "DDDDDDDDDDDDDDDD",
        "D..............D",
        "D.........ffff.D",
        "D.........f..f.D",
        "D....#....f..f.D",
        "..........fGGf.D",
        "D..............D",
        "D..#.......#...D",
        "D..............D",
        "D..D........D..D",
        "DDDDDDDDDDDDDDDD"
      ],
      saker: [
        { typ: "mal", x: 2, y: 9 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 9 },
        { typ: "npc", namn: "Fåret Bä", figur: "bagge_1", byt: { p: "L", P: "e" }, x: 11.5, y: 3.5, prat: [
          { om: "ormBesegrad", rader: ["Bä! Bä! Det betyder tack på fårspråk."] },
          { om: "baFri", rader: [
            "Bä! Tack!",
            "Molly, min syster, blev inlåst i Långhuset av trollen. Dörren finns i Byns östra vägg.",
            "Nyckeln? Trollen gömde den i Trollskogen!"
          ] },
          { rader: [
            "Bä! Fållan öppnas bara om alla tre sköldarna klingar på en gång.",
            "Skjut på dem med slangbellan! Men skynda dig – de tystnar efter en stund."
          ] }
        ] },
        { typ: "bagge", figur: "varg", fart: 0.5, hp: 2, poang: 20, x: 6, y: 6 },
        { typ: "bagge", figur: "vtroll", fart: 0.4, hp: 2, poang: 20, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_strandangen" }
      ]
    },

    byn: {
      namn: "Byn",
      plats: [1, 1],
      grind: ["ullaFri", "baFri", "mollyFri"],
      las: {
        flagga: "langhusLas",
        lastText: ["Långhusets dörr är låst. Därinne bräker någon ledsamt."],
        oppnaText: ["Nyckeln passar! Den tunga trädörren knarrar upp."]
      },
      dorrText: ["Dörren är stängd. Någon snarkar högt därinne."],
      dorrar: [{ x: 15, y: 5, till: { rum: "langhuset", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "DDDDDDDGGDDDDDDD",
        "D..............D",
        "D.RRR......RRR.D",
        "D.@d@......@d@.D",
        "D..............D",
        "...............L",
        "D..............D",
        "D..f........f..D",
        "D..............D",
        "D..............D",
        "DDDDDDD..DDDDDDD"
      ],
      saker: [
        { typ: "npc", namn: "Hövdingen Ragnhild", figur: "viking", byt: { b: "r", y: "Y" }, x: 7, y: 3, prat: [
          { om: "ormBesegrad", rader: ["Skål för dig, hjälte! Vi ska sjunga om dig i hundra år."] },
          { rader: [
            "Hej, främling. Jag är Ragnhild, hövding i byn.",
            "Porten norrut leder ner till fjorden. Den öppnas när alla tre fåren är hemma igen.",
            "Sjöormen dyker upp ur vakarna i isen. Förr ringde vi i skeppsklockorna när vi ville prata med henne..."
          ] }
        ] },
        { typ: "bagge", figur: "varg", jagar: true, fart: 0.5, hp: 2, poang: 20, x: 4, y: 6 },
        { typ: "bagge", figur: "vtroll", fart: 0.4, hp: 2, poang: 20, x: 11, y: 8 }
      ]
    },

    trollskogen: {
      namn: "Trollskogen",
      plats: [0, 1],
      karta: [
        "DDDDDDDDDDDDDDDD",
        "D....D.........D",
        "D.DDDDDD.......D",
        "D.D....D...#...D",
        "D.D....D.......D",
        "D.D....D........",
        "D.DDD.DD.......D",
        "D..............D",
        "D...#.....D....D",
        "D..............D",
        "DDDDDDDDDDDDDDDD"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaTroll", innehall: "nyckel",
          text: ["Du hittade en stor järnnyckel!", "Den passar nog Långhusets dörr i Byn."] },
        { typ: "npc", namn: "Korpen Munin", figur: "korp", byt: { E: "B" }, x: 12, y: 2, prat: [
          { om: "kistaTroll", rader: ["Kraa! Bra! Skynda dig till Långhuset!"] },
          { rader: [
            "Kraa! Jag är Munin, Hugins bror. Jag minns allt.",
            "Trollen gömde nyckeln innanför granarna. Ingången är på södra sidan.",
            "Trollen tål två slag. Slå, backa och slå igen!"
          ] }
        ] },
        { typ: "bagge", figur: "vtroll", jagar: true, fart: 0.42, hp: 2, poang: 20, x: 10, y: 7 },
        { typ: "bagge", figur: "vtroll", fart: 0.4, hp: 2, poang: 20, x: 5, y: 8 },
        { typ: "bagge", figur: "varg", fart: 0.5, hp: 2, poang: 20, x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_trollskogen" }
      ]
    },

    langhuset: {
      namn: "Långhuset",
      inne: true,
      morker: 0.3,
      karta: [
        "@@@@@@@@@@@@@@@@",
        "@uuuuuuuuuuuuuu@",
        "@uuuuuuuuuuuuuu@",
        "@uuuxuuuuuuxuuu@",
        "@uuuuuuuuuuuuuu@",
        "@uuuuuuuuuuuuuu@",
        "@uuuuuuuuuuuuuu@",
        "@uuuxuuuuuuxuuu@",
        "@uuuuuuuuuuuuuu@",
        "@uuuuuuuuuuuuuu@",
        "@@@@@@@QQ@@@@@@@"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "byn", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "npc", namn: "Fåret Molly", figur: "bagge_1", byt: { p: "t", P: "n" }, x: 7.5, y: 2.5, prat: [
          { om: "ormBesegrad", rader: ["Bäää! Sjöormen sa förlåt! Hon var bara ensam i den kalla fjorden."] },
          { om: "mollyFri", rader: ["Bäää! Nu är vi alla tre hemma! Porten ner till fjorden står öppen!"] },
          { satt: "mollyFri", poang: 100, rader: [
            "Bäää! Du kom! Trollen låste in mig och åt upp allt mitt hö!",
            "Jag är Molly. Är Ulla och Bä hemma också? Vad bra!",
            "Nu när vi alla tre är fria öppnas porten ner till fjorden, norr om Byn.",
            "Sjöormen dyker hela tiden. Men vid varje vak finns en skeppsklocka. Ring i den!"
          ] }
        ] },
        { typ: "bagge", figur: "vtroll", jagar: true, fart: 0.42, hp: 2, poang: 20, x: 3, y: 6 },
        { typ: "bagge", figur: "vtroll", jagar: true, fart: 0.42, hp: 2, poang: 20, x: 12, y: 6 },
        { typ: "guld", x: 1.5, y: 5, varde: 50, flagga: "langhusGuldA" },
        { typ: "guld", x: 13.5, y: 5, varde: 50, flagga: "langhusGuldB" }
      ]
    },

    fjorden: {
      namn: "Fjorden",
      plats: [1, 0],
      golv: "S",
      karta: [
        "DDDDDDDDDDDDDDDD",
        "DSSSSSSSSSSSSSSD",
        "DSSSSSSSSSSSSSSD",
        "DS~~SSSSSSSS~~SD",
        "DSSSSSSSSSSSSSSD",
        "DSSSSSSSSSSSSSSD",
        "DSSSSSSSSSSSSSSD",
        "DS~~SSSSSSSS~~SD",
        "DSSSSSSSSSSSSSSD",
        "DSSSSSSSSSSSSSSD",
        "DDDDDDDSSDDDDDDD"
      ],
      saker: [
        { typ: "skeppsklocka", vak: 0, x: 5, y: 3, inte: "ormBesegrad" },
        { typ: "skeppsklocka", vak: 1, x: 10, y: 3, inte: "ormBesegrad" },
        { typ: "skeppsklocka", vak: 2, x: 5, y: 7, inte: "ormBesegrad" },
        { typ: "skeppsklocka", vak: 3, x: 10, y: 7, inte: "ormBesegrad" },
        { typ: "haxa", figur: "sjoorm", namn: "Sjöormen Hafrún", x: 2, y: 2, hp: 3, flagga: "ormBesegrad", inte: "ormBesegrad",
          kast: "vattendroppe", kastFarg: "120,200,255", kastPunkt: [26, 4], kastStorlek: 2, klockor: true, yrTid: 120,
          platser: [[2, 2], [12, 2], [2, 6], [12, 6]],
          hjalpare: { namn: "Korpen Hugin", figur: "korp", kast: "snoboll" },
          halsning: [
            "SSSSPLASCH! VEM STÖR MIG I MIN FJORD?",
            "Jag är Sjöormen Hafrún! Jag har bott här sedan isen var ung!",
            "Ingen fångar mig – jag dyker hit och dit och dit och hit!"
          ],
          igen: ["SPLASCH! Tillbaka för att bli blöt?"],
          skoldText: ["Sjöormen dyker undan innan käppen hinner fram!", "Ring i klockan vid en vak – då kommer hon upp just där, alldeles förvirrad."],
          lockText: ["Ding dong! Sjöormen dyker upp precis vid klockan – och tittar sig förvirrad omkring!", "Slå till med käppen nu!"],
          lockKort: "Hon blir förvirrad – slå till!",
          slut: [
            "Sjöormen lägger huvudet på isen och suckar så att det bubblar.",
            "\"Jag ville bara att någon skulle komma och leka. Men alla blev rädda och slutade ringa i klockorna.\"",
            "Fåren och vikingabarnen kommer springande. \"Vi ringer varje dag om du lovar att vara snäll!\"",
            "Hafrún ler ett stort, tandlöst leende. Hon lovar att bara plaska snällt från och med nu."
          ] },
        { typ: "npc", namn: "Sjöormen Hafrún", figur: "sjoorm", stor: true, x: 2, y: 2, om: "ormBesegrad", prat: [
          { rader: [
            "Sssplask. Förlåt för allt skrämmande, lilla vän.",
            "Ta den gamla vikingahjälmen som minne. Den sjönk i fjorden för tusen år sedan."
          ] }
        ] },
        { typ: "npc", namn: "Vikingabarnet Sigge", figur: "viking", x: 7, y: 4, om: "ormBesegrad", prat: [
          { rader: ["Sjöormen lät mig rida på hennes rygg! Det var det bästa någonsin!"] }
        ] },
        { typ: "npc", namn: "Fåret Ulla", figur: "bagge_1", byt: { p: "w", P: "L" }, x: 9, y: 5, om: "ormBesegrad", prat: [
          { rader: ["Bääää! Fjorden är fin när ingen är arg."] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "ormBesegrad", inte: "hjartaOrm", flagga: "hjartaOrm",
          text: ["Sjöormen hittade en hjärtbehållare på botten!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 9, om: "ormBesegrad", flagga: "kistaOrm2", innehall: "vikingahjalm",
          text: ["Du fick vikingahjälmen!", "Den har horn – fast riktiga vikingar inte hade det."] }
      ]
    },

    rungrottan: {
      namn: "Rungrottan",
      inne: true,
      morker: 0.45,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W..............W",
        "W..#........#..W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..#........#..W",
        "W..............W",
        "W..............W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "bryggan", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaRun", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Runorna runt den lyser svagt."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "runGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "runGuldB" },
        { typ: "npc", namn: "Gamle Torvald", figur: "viking", byt: { y: "w", s: "S" }, x: 12, y: 8, prat: [
          { rader: [
            "Hm? En besökare i min grotta! Jag är Torvald, och jag ristar runor.",
            "Det här står det: \"Den som hittar hit får ta kistan.\" Så varsågod!"
          ] }
        ] }
      ]
    }
  }
};
