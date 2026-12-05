// Häcklabyrinten – bakom rosenbågen på Borggården (Silverslottet), när prinsessan är fri.
//
// Häcktrollet har låtit hela slottsträdgården växa igen och fångat trädgårdstomtarna
// Pelle, Pim och Pyssel. Rädda dem, så öppnas vägen till Häcktrollets trädgård.
//
// Nya saker:
//   "[" är en klippt häck som aldrig flyttar sig.
//   "(" är en häck med rosor – den står uppe när spaken är av.
//   ")" är en häck med blåklockor – den står uppe när spaken är på.
//   En "spak" byter alla häckar i rummet på en gång.
//   Häcktrollet är ett "troll" med fastna: ["(", ")"] och baraFastna – han blir bara yr när han
//   rusar in i en häck som just har rest sig, aldrig av vanliga väggar.
// Elaka: sniglar och getingar. Snälla: tomtar, trädgårdsmästaren Tora och en nyckelpiga.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.hacklabyrinten = {
  ledtradar: [
    { inte: "pelleFri", text: "I Labyrinten (väster om Rosenträdgården): spaken byter häckar. Dra i den på rätt ställe – det finns två spakar." },
    { inte: "pimFri", text: "I Rosenlabyrinten (öster om Rosenträdgården): tre spakar och tre häckar. Ta en häck i taget!" },
    { inte: "hackLas", text: "I Buskaget (väster om Fontängården) står en kista bakom en rosenhäck. Dra i spaken!" },
    { inte: "pysselFri", text: "Bakom den låsta dörren i Fontängården ligger Redskapsboden. Prata med Pyssel!" },
    { inte: "hacktrollBesegrad", text: "Spaken sitter mitt i den blå häcken. Stå på andra sidan häcken mot Häcktrollet, och dra i spaken när han tar sats!" },
    { text: "Trädgården blommar i ordning igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Häcklabyrinten",
  start: { rum: "rosentradgarden", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "rosentradgarden", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar bland rosorna.", "Tora: \"Där är du ju! Akta dig för törnena nästa gång.\""],
  intro: [
    "Rosenbågen prasslar – och du står i en stor trädgård full av höga, gröna häckar.",
    "Vissa häckar har röda rosor och andra blåa blommor. Det luktar sommar.",
    "Någonstans bakom häckarna hörs ett muller: \"GRÖNT! Allt ska växa igen! Ingen ska hitta ut!\""
  ],
  farger: {},
  flugFlagga: "hacktrollBesegrad",
  resa: { rum: "rosentradgarden", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "lusthuset", namn: "Det hemliga lusthuset", ledtrad: "I Rosenträdgårdens södra kant har en sten spruckit. Skjut på den!" }
  ],
  musik: "hack",

  rum: {
    rosentradgarden: {
      namn: "Rosenträdgården",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "lusthuset", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "[[[[[[[..[[[[[[[",
        "[..........[...[",
        "[..,,......[...[",
        "[..........[...[",
        "[..........[[([[",
        "................",
        "[..............[",
        "[...,,....,,...[",
        "[..............[",
        "[..............[",
        "[[[[[[[[[[[[K[[["
      ],
      saker: [
        { typ: "portal", figur: "rosport", x: 2, y: 1, vaken: true, till: { varld: "slottet", rum: "borggarden", x: 12, y: 8.9, riktning: "ner", namn: "Silverslottet (Borggården)" } },
        { typ: "spak", x: 9, y: 3 },
        { typ: "guld", x: 13, y: 2, varde: 100, flagga: "hackGuldOvning" },
        { typ: "npc", namn: "Trädgårdsmästaren Tora", figur: "tradgardsmastare", x: 5, y: 2, prat: [
          { om: "hacktrollBesegrad", rader: ["Tack! Nu klipper Häcktrollet häckarna åt mig i stället."] },
          { rader: [
            "Hej! Jag är Tora, trädgårdsmästare. Häcktrollet har tagit mina tre tomtar!",
            "Pelle är i Labyrinten i väster och Pim i Rosenlabyrinten i öster.",
            "Pyssel sitter i Redskapsboden, bakom en låst dörr i Fontängården.",
            "Ser du spaken? Den byter häckar: rosenhäckarna sjunker, och blåklockshäckarna reser sig."
          ] }
        ] },
        { typ: "npc", namn: "Nyckelpigan Pricka", figur: "nyckelpiga", x: 10, y: 7, prat: [
          { om: "hacktrollBesegrad", rader: ["Nu får jag sitta på rosorna i lugn och ro!"] },
          { rader: [
            "Hej! Häckar med rosor står uppe när spaken är av. Blåa står uppe när den är på.",
            "Dra i spaken där borta, så kan du gå in genom rosenhäcken!"
          ] }
        ] },
        { typ: "bagge", figur: "snigelond", byt: { p: "g", P: "l" }, fart: 0.3, hp: 2, poang: 15, x: 4, y: 8 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_rosentradgarden" }
      ]
    },

    labyrinten: {
      namn: "Labyrinten",
      plats: [0, 2],
      karta: [
        "[[[[[[[[[[[[[[[[",
        "[...[...[......[",
        "[...[...[......[",
        "[...(...[......[",
        "[...[...[......[",
        "[[)[[...).......",
        "[...[...[......[",
        "[...[...[......[",
        "[...[...[......[",
        "[...[...[......[",
        "[[[[[[[[[[[[[[[["
      ],
      saker: [
        { typ: "spak", x: 6, y: 2 },
        { typ: "spak", x: 2, y: 2 },
        { typ: "npc", namn: "Tomten Pelle", figur: "tomte", byt: { X: "r" }, x: 2, y: 8, prat: [
          { om: "hacktrollBesegrad", rader: ["Hej hopp! Jag har planterat tusen tulpaner i dag!"] },
          { om: "pelleFri", rader: ["Hej! Kom ihåg: Häcktrollet rusar rakt fram när han är arg. Rakt in i häckarna, om de reser sig!"] },
          { satt: "pelleFri", poang: 100, rader: [
            "Hej hopp! Du hittade igenom labyrinten! Jag heter Pelle.",
            "Häcktrollet lät häckarna växa runt mig så att jag inte kom ut.",
            "Tack! Nu går jag hem till Tora."
          ] }
        ] },
        { typ: "kista", x: 13, y: 8, om: "pelleFri", flagga: "kistaLabyrint", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den doftar rosor."] },
        { typ: "npc", namn: "Tomten Tuva", figur: "tomte", byt: { X: "P" }, x: 12, y: 2, prat: [
          { rader: ["Hej! Spaken byter ALLA häckar i rummet på en gång.", "Pelle är längst bort. Det finns en spak till inne i labyrinten!"] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 11, y: 7 }
      ]
    },

    rosenlabyrinten: {
      namn: "Rosenlabyrinten",
      plats: [2, 2],
      karta: [
        "[[[[[[[[[[[[[[[[",
        "[.....[...[....[",
        "[.....[...)....[",
        "[.....[...[....[",
        "[.....[...[....[",
        "......(...[[([[[",
        "[.....[...[....[",
        "[.....[...[....[",
        "[.....[...[....[",
        "[.....[...[....[",
        "[[[[[[[[[[[[[[[["
      ],
      saker: [
        { typ: "spak", x: 2, y: 2 },
        { typ: "spak", x: 8, y: 8 },
        { typ: "spak", x: 13, y: 2 },
        { typ: "npc", namn: "Tomten Pim", figur: "tomte", byt: { X: "b" }, x: 13, y: 8, prat: [
          { om: "hacktrollBesegrad", rader: ["Hej! Häcktrollet och jag har byggt en fågelholk!"] },
          { om: "pimFri", rader: ["Hej! Pyssel sitter i Redskapsboden. Häcktrollet gömde nyckeln i Buskaget!"] },
          { satt: "pimFri", poang: 100, rader: [
            "Hej hej! Tre spakar – och du klarade det! Jag heter Pim.",
            "Tack! Nu går jag hem till Tora."
          ] }
        ] },
        { typ: "kista", x: 12, y: 9, om: "pimFri", flagga: "kistaRosenlab", innehall: "skatt",
          text: ["Du hittade en skatt!", "Någon har grävt ner en kruka full av guld under rosorna."] },
        { typ: "bagge", figur: "snigelond", byt: { p: "g", P: "l" }, fart: 0.3, hp: 2, poang: 15, x: 3, y: 8 },
        { typ: "blomma", x: 8, y: 1, flagga: "blomma_rosenlab" }
      ]
    },

    fontangarden: {
      namn: "Fontängården",
      plats: [1, 1],
      grind: ["pelleFri", "pimFri", "pysselFri"],
      las: {
        flagga: "hackLas",
        lastText: ["Redskapsbodens dörr är låst. Därinne hörs någon som pysslar."],
        oppnaText: ["Nyckeln passar! Dörren knarrar upp och det luktar jord och krattor."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "redskapsboden", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "[[[[[[[GG[[[[[[[",
        "[..............[",
        "[.[[........[[.[",
        "[..............[",
        "[......,,......[",
        ".......,,......L",
        "[..............[",
        "[.[[........[[.[",
        "[..............[",
        "[..............[",
        "[[[[[[[..[[[[[[["
      ],
      saker: [
        { typ: "dekor", figur: "fontan", x: 7, y: 7, namn: "Fontänen", text: ["Fontänen porlar stilla. I vattnet syns en spegelbild av alla häckar."] },
        { typ: "npc", namn: "Trädgårdsmästaren Tage", figur: "tradgardsmastare", byt: { g: "b", T: "y" }, x: 10, y: 3, prat: [
          { om: "hacktrollBesegrad", rader: ["Häcktrollet klipper de finaste häckarna i hela kungariket nu!"] },
          { rader: [
            "Hej! Porten norrut leder till Häcktrollets trädgård. Den öppnas när alla tre tomtarna är fria.",
            "Han rusar rakt fram. Om en häck reser sig framför honom – PANG!"
          ] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "snigelond", byt: { p: "g", P: "l" }, fart: 0.3, hp: 2, poang: 15, x: 11, y: 8 }
      ]
    },

    buskaget: {
      namn: "Buskaget",
      plats: [0, 1],
      karta: [
        "[[[[[[[[[[[[[[[[",
        "[..............[",
        "[.[[[[...[[[...[",
        "[.[..(...[.....[",
        "[.[..[...[.)...[",
        "[.[[[[...[.[....",
        "[.........)[...[",
        "[...[[[[[[[[...[",
        "[..............[",
        "[..............[",
        "[[[[[[[[[[[[[[[["
      ],
      saker: [
        { typ: "spak", x: 10, y: 3 },
        { typ: "kista", x: 3.5, y: 3.5, flagga: "kistaBuskage", innehall: "nyckel",
          text: ["Du hittade en nyckel med en ros på!", "Den passar nog Redskapsbodens dörr."] },
        { typ: "npc", namn: "Tomten Tyra", figur: "tomte", byt: { X: "y" }, x: 13, y: 8, prat: [
          { om: "kistaBuskage", rader: ["Bra! Spring nu till Redskapsboden!"] },
          { rader: ["Hej! Häcktrollet gömde en nyckel bakom rosenhäcken.", "Spaken sitter inne i den lilla gången. Men akta – när den dras reser sig en blå häck!"] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 7, y: 8 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_buskaget" }
      ]
    },

    redskapsboden: {
      namn: "Redskapsboden",
      inne: true,
      golv: "<",
      karta: [
        "@@@@@@@@@@@@@@@@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@@@@@@@OO@@@@@@@"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "fontangarden", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Tomten Pyssel", figur: "tomte", byt: { X: "g" }, x: 7.5, y: 2.5, prat: [
          { om: "hacktrollBesegrad", rader: ["Hej! Häcktrollet har lovat att bara låta häckarna växa där de ska."] },
          { om: "pysselFri", rader: ["Nu är vi alla tre fria! Porten till Häcktrollets trädgård står öppen!"] },
          { satt: "pysselFri", poang: 100, rader: [
            "Hej! Du kom! Jag har pysslat med samma kratta i flera dagar.",
            "Jag heter Pyssel. Är Pelle och Pim fria också? Hurra!",
            "Nu öppnas porten till Häcktrollets trädgård, norr om Fontängården.",
            "Spaken sitter mitt i den blå häcken. Stå på andra sidan om trollet och dra i den när han tar sats!"
          ] }
        ] },
        { typ: "dekor", figur: "guldsax", x: 3, y: 2, platt: true },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "redskapGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "redskapGuldB" }
      ]
    },

    hacktradgarden: {
      namn: "Häcktrollets trädgård",
      plats: [1, 0],
      karta: [
        "[[[[[[[[[[[[[[[[",
        "[(............([",
        "[..............[",
        "[..............[",
        "[..............[",
        "[)))))).)))))))[",
        "[..............[",
        "[..............[",
        "[..............[",
        "[(............([",
        "[[[[[[[..[[[[[[["
      ],
      saker: [
        { typ: "spak", x: 7, y: 5 },
        { typ: "troll", figur: "hacktroll", namn: "Häcktrollet", x: 7, y: 1, hp: 3, flagga: "hacktrollBesegrad", inte: "hacktrollBesegrad",
          fastna: ["(", ")"], baraFastna: true, yrTid: 130, fastFarg: ["g", "l", "r"],
          hjalpare: { namn: "Trädgårdsmästaren Tora", figur: "tradgardsmastare", kast: "sol" },
          halsning: [
            "GRRUMF! VEM ÄR DET SOM KLIPPER I MIN TRÄDGÅRD?",
            "Jag är Häcktrollet! Och du har släppt mina tomtar!",
            "Allt ska växa vilt! Och dig ska jag springa omkull! GRRUMF!"
          ],
          igen: ["GRRUMF! Tillbaka för att bli överväxt?"],
          studsText: ["Häcktrollet studsar mot den gamla häcken.", "Han är för stark för vanliga häckar. Men om en ny häck reser sig precis framför honom...?", "Se till att den blå häcken är mellan dig och honom när han tar sats – och dra i spaken!"],
          fastText: ["PANG! Häcktrollet rusar rakt in i häcken som reste sig!", "Han är alldeles yr och har kvistar i håret. Dra i spaken igen och slå till!"],
          fastKort: "PANG! Slå till!",
          slut: [
            "Häcktrollet sätter sig ner med en duns, fullt av löv och kvistar.",
            "\"Grumf... Jag lät allt växa igen för att ingen någonsin klippte mig. Jag har varit så rufsig i hundra år.\"",
            "Tomtarna kommer springande med saxar och kammar. \"Vi klipper dig! Du blir jättefin!\"",
            "Häcktrollet ler när han ser sig själv i fontänen. Han lovar att låta trädgården vara fin och ordentlig."
          ] },
        { typ: "npc", namn: "Häcktrollet", figur: "hacktroll_1", stor: true, x: 7, y: 2, om: "hacktrollBesegrad", prat: [
          { rader: [
            "Grumf... titta vad fin jag blev! Tack, lilla vän.",
            "Ta min gyllene sax som minne. Den klipper de vackraste häckar."
          ] }
        ] },
        { typ: "npc", namn: "Tomten Pelle", figur: "tomte", byt: { X: "r" }, x: 3, y: 9, om: "hacktrollBesegrad", prat: [
          { rader: ["Hej hopp! Häcktrollet ska hjälpa oss att klippa hela trädgården!"] }
        ] },
        { typ: "npc", namn: "Tomten Pim", figur: "tomte", byt: { X: "b" }, x: 12, y: 9, om: "hacktrollBesegrad", prat: [
          { rader: ["Hej! Kom tillbaka och lek kurragömma i labyrinten!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 6, y: 6, om: "hacktrollBesegrad", inte: "hjartaHacktroll", flagga: "hjartaHacktroll",
          text: ["Häcktrollet tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 8, y: 6, om: "hacktrollBesegrad", flagga: "kistaHacktroll", innehall: "guldsax",
          text: ["Du fick den gyllene saxen!", "Den klipper de vackraste häckar."] }
      ]
    },

    lusthuset: {
      namn: "Det hemliga lusthuset",
      inne: true,
      morker: 0.25,
      golv: "<",
      karta: [
        "@@@@@@@@@@@@@@@@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@@@@@@@OO@@@@@@@"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "rosentradgarden", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaLusthus", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg under en hög med rosenblad."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "lusthusGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "lusthusGuldB" },
        { typ: "npc", namn: "Tomten Tindra", figur: "tomte", byt: { X: "p" }, x: 12, y: 8, prat: [
          { rader: [
            "Oj, du hittade mitt lusthus! Jag är Tindra, den minsta tomten i trädgården.",
            "Häcktrollet visste aldrig om det här stället. Ta kistan!"
          ] }
        ] }
      ]
    }
  }
};
