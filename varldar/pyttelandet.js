// Pyttelandet – bakom den stora röda svampen vid Näckrosdammen (Mossmarken).
// Svampen gör dig pytteliten, så grässtrån blir som träd och en småsten blir ett stenblock.
//
// Spindeldrottningen har snärjt tre nyckelpigor i sina nät. Rädda Prickan, Fläckan
// och Lilla Röd, så öppnas vägen till hennes näste.
//
// Nya saker:
//   Rutor: 1 = jättestrå (gräs), 2 = spindelnät (båda går inte att gå igenom).
//   Spindeldrottningen är ett "troll" med fastna: "2" – hon blir bara yr när hon
//   rusar in i ett spindelnät. Mot vanliga väggar studsar hon bara.
// Elaka: getingar och skalbaggar. Snälla: myror, humlor och nyckelpigor.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.pyttelandet = {
  ledtradar: [
    { inte: "prickanFri", text: "På Klöverbacken (väster om Maskrosängen): knuffa stenen åt höger, upp på plattan." },
    { inte: "flackanFri", text: "I Blåklocksgläntan (öster om Maskrosängen): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "silkeLas", text: "Inne i Myrstacken (väster om Rotgången) finns en kista med en nyckel. Den passar dörren i Rotgångens östra vägg." },
    { inte: "rodFri", text: "Bakom den låsta dörren i Rotgången sitter Lilla Röd fast. Prata med henne!" },
    { inte: "spindelBesegrad", text: "Spindeldrottningen fastnar i sina egna nät! Stå framför ett nät när hon rusar – och hoppa undan i sista stund." },
    { text: "Pyttelandet är tryggt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Pyttelandet",
  start: { rum: "maskrosangen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "maskrosangen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar under ett jättestort maskrosblad.", "Maja: \"Där är du ju! Akta dig för getingarna – de är stora som hästar här.\""],
  intro: [
    "Du kliver in under den röda svampen – och plötsligt krymper du!",
    "Grässtråna växer till träd och en nyckelpiga är lika stor som du.",
    "En liten myra springer fram: \"Hjälp! Spindeldrottningen har fångat våra vänner!\""
  ],
  farger: { l: "#9fe06a", e: "#8a7a5c", E: "#5e4f38", L: "#b8a684" },
  flugFlagga: "spindelBesegrad",
  resa: { rum: "maskrosangen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "daggrottan", namn: "Daggdroppsgrottan", ledtrad: "I Maskrosängens södra kant finns en sprucken sten. Skjut på den!" }
  ],
  musik: "pytte",

  rum: {
    maskrosangen: {
      namn: "Maskrosängen",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "daggrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "1111111..1111111",
        "1..............1",
        "1..M........,..1",
        "1..............1",
        "1.....m........1",
        "................",
        "1..........M...1",
        "1..,...........1",
        "1..............1",
        "1........m.....1",
        "111111111111K111"
      ],
      saker: [
        { typ: "portal", figur: "svampportal", x: 2, y: 1, vaken: true, till: { varld: "mossmarken", rum: "dammen", x: 12.5, y: 7, riktning: "vanster", namn: "Mossmarken (Näckrosdammen)" } },
        { typ: "npc", namn: "Myran Maja", figur: "myra", x: 5, y: 2, prat: [
          { om: "spindelBesegrad", rader: ["Hurra! Spindeldrottningen har lovat att bara fånga flugor nu. Tack, du lilla jätte!"] },
          { rader: [
            "Hej! Jag är Maja. Du är visst lika liten som vi nu!",
            "Spindeldrottningen har fångat tre nyckelpigor: Prickan, Fläckan och Lilla Röd.",
            "Prickan sitter fast på Klöverbacken i väster och Fläckan i Blåklocksgläntan i öster.",
            "Lilla Röd? Ingen vet. Fråga myrorna i Myrstacken – de vet allt."
          ] }
        ] },
        { typ: "npc", namn: "Humlan Hilda", figur: "humla", anim: ["humla", "humla_2"], animFart: 6, x: 11, y: 8, prat: [
          { om: "spindelBesegrad", rader: ["Bzzz! Nu kan jag flyga mellan blommorna utan att fastna i nät. Vilken dag!"] },
          { rader: [
            "Bzzz! Jag heter Hilda. Jag är rädd för Spindeldrottningen, men jag är modig också.",
            "Om du slåss mot henne kommer jag och kastar pollen i ögonen på henne!",
            "Har du sett den spruckna stenen i södra kanten? Den låter ihålig..."
          ] }
        ] },
        { typ: "bagge", figur: "skalbagge", fart: 0.35, hp: 2, poang: 15, x: 9, y: 7 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_maskrosangen" }
      ]
    },

    klover: {
      namn: "Klöverbacken",
      plats: [0, 2],
      platta: "prickanFri",
      grind: "prickanFri",
      plattaText: ["Stenen rullar upp på plattan – klonk!", "Spindelnätet runt Prickan går sönder. Hon är fri!"],
      karta: [
        "1111111111111111",
        "1..............1",
        "1.2222......3..1",
        "1.2..2.........1",
        "1.2..2.........1",
        "1.2GG2..........",
        "1..............1",
        "1.........._1..1",
        "1..............1",
        "1...3......,...1",
        "1111111111111111"
      ],
      saker: [
        { typ: "sten", x: 6, y: 7 },
        { typ: "npc", namn: "Nyckelpigan Prickan", figur: "nyckelpiga", x: 3.5, y: 3.5, prat: [
          { om: "spindelBesegrad", rader: ["Sju prickar och lika många tack! Du är den modigaste i hela Pyttelandet."] },
          { om: "prickanFri", rader: [
            "Fri! Tack! Jag heter Prickan.",
            "Spindeldrottningen är stark, men hon ser dåligt när hon rusar.",
            "Om hon springer rakt in i ett av sina egna nät fastnar hon. Då kan du slå till!"
          ] },
          { rader: [
            "Hjälp! Jag har fastnat i nätet!",
            "Ser du plattan där borta? Om stenen hamnar på den går nätet sönder.",
            "Knuffa stenen åt höger – den rullar tills den stöter i grässtrået."
          ] }
        ] },
        { typ: "npc", namn: "Myran Mats", figur: "myra", x: 12, y: 3, prat: [
          { om: "prickanFri", rader: ["Bra jobbat! Om stenen hade fastnat kunde du ha gått ut och in igen – då ligger den där den låg först."] },
          { rader: ["Jag skulle hjälpa till att knuffa, men jag bär redan tjugo gånger min egen vikt. Den här stenen klarar du!"] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.5, poang: 15, x: 10, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "prickanFri", flagga: "kistaKlover", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är pytteliten – men du också."] }
      ]
    },

    blaklocka: {
      namn: "Blåklocksgläntan",
      plats: [2, 2],
      grind: "flackanFri",
      malen: { flagga: "flackanFri", tid: 600, text: ["Alla tre blåklockorna klingar!", "Nätet runt Fläckan lossnar – hon är fri!"] },
      karta: [
        "1111111111111111",
        "1..............1",
        "1.........2222.1",
        "1.........2..2.1",
        "1....M....2..2.1",
        "..........2GG2.1",
        "1..............1",
        "1..............1",
        "1...,......M...1",
        "1..............1",
        "1111111111111111"
      ],
      saker: [
        { typ: "mal", byt: { r: "b", w: "c" }, x: 2, y: 8 },
        { typ: "mal", byt: { r: "b", w: "c" }, x: 7, y: 1 },
        { typ: "mal", byt: { r: "b", w: "c" }, x: 14, y: 8 },
        { typ: "npc", namn: "Nyckelpigan Fläckan", figur: "nyckelpiga", byt: { r: "o" }, x: 11.5, y: 3.5, prat: [
          { om: "spindelBesegrad", rader: ["Nu flyger vi hem allihop. Kom och hälsa på – vi har honungsdagg!"] },
          { om: "flackanFri", rader: [
            "Tack! Jag är Fläckan.",
            "Lilla Röd, min lillasyster, sitter inlåst i Spindelskafferiet. Dörren finns i Rotgångens östra vägg.",
            "Myrorna i Myrstacken har hittat en nyckel. Den ligger i deras kista!"
          ] },
          { rader: [
            "Hjälp! Nätet släpper bara om alla tre blåklockorna klingar på en gång.",
            "Skjut på dem med slangbellan! Men skynda dig – de tystnar efter en stund."
          ] }
        ] },
        { typ: "bagge", figur: "skalbagge", fart: 0.35, hp: 2, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "geting", fart: 0.5, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_blaklocka" }
      ]
    },

    rotgangen: {
      namn: "Rotgången",
      plats: [1, 1],
      grind: ["prickanFri", "flackanFri", "rodFri"],
      las: {
        flagga: "silkeLas",
        lastText: ["Dörren är låst. Bakom den hörs någon som gråter tyst."],
        oppnaText: ["Nyckeln passar! Dörren av bark knarrar upp."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "skafferiet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "1111111GG1111111",
        "1..............1",
        "1..M........M..1",
        "1..............1",
        "1..............1",
        "...............L",
        "1..............1",
        "1..3........3..1",
        "1..............1",
        "1..............1",
        "1111111..1111111"
      ],
      saker: [
        { typ: "npc", namn: "Gräshoppan Greta", figur: "groda", byt: { g: "l", G: "g" }, x: 10, y: 3, prat: [
          { om: "spindelBesegrad", rader: ["Hipp hopp! Nu kan jag hoppa ända upp till blommorna igen!"] },
          { rader: [
            "Hipp! Jag är Greta. Porten norrut leder till Spindelnästet.",
            "Den öppnas bara när alla tre nyckelpigorna är fria. Det är ett gammalt trolleri.",
            "Spindeldrottningen rusar rakt fram när hon är arg. Och hon ser inte sina egna nät..."
          ] }
        ] },
        { typ: "bagge", figur: "skalbagge", jagar: true, fart: 0.38, hp: 2, poang: 15, x: 5, y: 7 },
        { typ: "bagge", figur: "geting", fart: 0.5, poang: 15, x: 11, y: 8 }
      ]
    },

    myrstacken: {
      namn: "Myrstacken",
      plats: [0, 1],
      karta: [
        "1111111111111111",
        "1..............1",
        "1.#####.####...1",
        "1.#.........#..1",
        "1.#.........#..1",
        "1.#.........#...",
        "1.#.........#..1",
        "1.####...####..1",
        "1..............1",
        "1...3......3...1",
        "1111111111111111"
      ],
      saker: [
        { typ: "kista", x: 6, y: 4, flagga: "kistaMyr", innehall: "nyckel",
          text: ["Du hittade en liten nyckel av bärnsten!", "Den passar nog dörren i Rotgången."] },
        { typ: "npc", namn: "Myrdrottningen Mira", figur: "myra", byt: { N: "R", n: "r" }, x: 9, y: 5, prat: [
          { om: "kistaMyr", rader: ["Använd nyckeln väl, lilla vän. Lilla Röd väntar på dig."] },
          { rader: [
            "Välkommen till Myrstacken! Jag är drottning Mira.",
            "Mina myror hittade en nyckel vid Spindelskafferiet. Den ligger i kistan – ta den!",
            "Men akta dig för getingarna utanför. De vill äta upp vårt socker."
          ] }
        ] },
        { typ: "npc", namn: "Myran Mo", figur: "myra", x: 4, y: 3, prat: [
          { rader: ["Vi är tusen myror här inne. Jag har räknat. Två gånger!"] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.5, poang: 15, x: 4, y: 8 },
        { typ: "bagge", figur: "geting", jagar: true, fart: 0.45, poang: 15, x: 13, y: 3 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_myrstacken" }
      ]
    },

    skafferiet: {
      namn: "Spindelskafferiet",
      inne: true,
      morker: 0.3,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W22..........22W",
        "W2............2W",
        "W..............W",
        "W.....2..2.....W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W2............2W",
        "W22..........22W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "rotgangen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Nyckelpigan Lilla Röd", figur: "nyckelpiga", byt: { r: "R" }, x: 7.5, y: 2.5, prat: [
          { om: "spindelBesegrad", rader: ["Spindeldrottningen sa förlåt! Hon var bara ensam och hungrig."] },
          { om: "rodFri", rader: ["Nu är vi alla tre fria! Porten till Spindelnästet står öppen. Spring in i nät... nej, lura in HENNE i näten!"] },
          { satt: "rodFri", poang: 100, rader: [
            "Åh! Någon kom! Jag trodde att jag skulle bli spindelmat...",
            "Jag är Lilla Röd. Är Prickan och Fläckan fria? Vad bra!",
            "Nu när vi alla tre är fria öppnas porten till Spindelnästet, norr om Rotgången.",
            "Spindeldrottningen rusar mot dig när hon blir arg. Ställ dig framför ett nät och hoppa undan!"
          ] }
        ] },
        { typ: "bagge", figur: "spinnare", jagar: true, fart: 0.42, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "spinnare", jagar: true, fart: 0.42, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 1.5, y: 5, varde: 50, flagga: "skafferiGuldA", figur: "parla" },
        { typ: "guld", x: 13.5, y: 5, varde: 50, flagga: "skafferiGuldB", figur: "parla" }
      ]
    },

    nastet: {
      namn: "Spindelnästet",
      plats: [1, 0],
      morker: 0.25,
      karta: [
        "1111111111111111",
        "1....222222....1",
        "1..............1",
        "12............21",
        "12............21",
        "12............21",
        "12............21",
        "12............21",
        "1..............1",
        "1..............1",
        "1111111..1111111"
      ],
      saker: [
        { typ: "troll", figur: "spindel", namn: "Spindeldrottningen", x: 7, y: 3, hp: 3, flagga: "spindelBesegrad", inte: "spindelBesegrad",
          fastna: "2", hjalpare: { namn: "Humlan Hilda", figur: "humla", kast: "pollen" },
          halsning: [
            "SSSSS... Vem trampar i mitt näste?",
            "Jag är Spindeldrottningen! Och du har släppt alla mina nyckelpigor!",
            "Nu ska jag snurra in dig i silke – från topp till tå!"
          ],
          igen: ["Sssss... Tillbaka? Mitt nät väntar på dig."],
          studsText: ["Spindeldrottningen studsar mot väggen och skakar på huvudet.", "Hon blir bara fast om hon rusar in i ett av sina egna nät!"],
          fastText: ["Spindeldrottningen rusar rakt in i sitt eget nät – och sitter fast!", "Slå till med käppen nu!"],
          fastKort: "Hon fastnar i nätet – slå till!",
          slut: [
            "Spindeldrottningen trasslar in sig så mycket att hon ger upp.",
            "\"Sssnyft... Jag ville bara ha någon som kom på besök. Alla flyger ju sin väg när de ser mig.\"",
            "Nyckelpigorna kommer krypande. \"Vi kan komma på besök – om du lovar att aldrig fånga oss igen!\"",
            "Spindeldrottningen lovar. Hon ska bara fånga flugor från och med nu."
          ] },
        { typ: "npc", namn: "Spindeldrottningen", figur: "spindel", stor: true, x: 7, y: 2, om: "spindelBesegrad", prat: [
          { rader: [
            "Sss... Förlåt för allt bråk, lilla vän.",
            "Ta mitt finaste silke som minne. Det är starkare än stål – och mjukt som ett moln."
          ] }
        ] },
        { typ: "npc", namn: "Nyckelpigan Prickan", figur: "nyckelpiga", x: 4, y: 5, om: "spindelBesegrad", prat: [
          { rader: ["Spindeldrottningen har faktiskt jättefina nät när man tittar ordentligt."] }
        ] },
        { typ: "npc", namn: "Nyckelpigan Fläckan", figur: "nyckelpiga", byt: { r: "o" }, x: 11, y: 5, om: "spindelBesegrad", prat: [
          { rader: ["Kom och hälsa på i Blåklocksgläntan. Vi bjuder på honungsdagg!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "spindelBesegrad", inte: "hjartaSpindel", flagga: "hjartaSpindel",
          text: ["Spindeldrottningen tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "spindelBesegrad", flagga: "kistaSpindel", innehall: "silkesnystan",
          text: ["Du fick Spindeldrottningens silke!", "Ett skimrande nystan, mjukt som ett moln."] }
      ]
    },

    daggrottan: {
      namn: "Daggdroppsgrottan",
      inne: true,
      morker: 0.45,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "Wm............mW",
        "W..............W",
        "W..M........M..W",
        "W..............W",
        "W.....m..m.....W",
        "W..............W",
        "W..M........M..W",
        "W..............W",
        "Wm............mW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "maskrosangen", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaDagg", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den glittrar som en daggdroppe."] },
        { typ: "guld", x: 5, y: 8, varde: 50, flagga: "daggGuldA", figur: "parla" },
        { typ: "guld", x: 10, y: 8, varde: 50, flagga: "daggGuldB", figur: "parla" },
        { typ: "npc", namn: "Snigeln Dagny", figur: "snigel", x: 11, y: 5, prat: [
          { rader: [
            "Hej... på... dig... Jag... är... Dagny.",
            "Det... tog... mig... tre... år... att... komma... hit. Kistan... får... du... gärna... ta."
          ] }
        ] }
      ]
    }
  }
};
