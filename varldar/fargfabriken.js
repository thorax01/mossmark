// Färgfabriken – bakom färgburken i Labbhallen (Bubbellabbet), när Professor Galenius är besegrad.
//
// Gråmannen har sugit ut nästan all färg ur fabriken och fångat färgklickarna Röd, Gul och Blå.
// Rädda dem, så öppnas vägen till Gråmannens ateljé.
//
// Nya saker:
//   "farghink": doppa penseln (tryck A). Doppar man i två olika grundfärger blandas de:
//   röd + gul = orange, gul + blå = grön, röd + blå = lila.
//   "fargport": en målad port som öppnas när man har rätt färg på penseln.
//   Gråmannen är en "haxa" med fargKrav: [...] – slå honom med rätt färg på penseln, så blir han
//   yr. Pratbubblan visar vilken färg han inte tål.
// Elaka: gråa kladdar. Snälla: färgklickar, målaren Mona och en nalle.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.fargfabriken = {
  ledtradar: [
    { inte: "rodFri", text: "I Blandarsalen (väster om Entrén): blanda grönt (gul + blå) och lila (röd + blå) för att öppna portarna." },
    { inte: "gulFri", text: "I Torkrummet (öster om Entrén): först grönt, sedan orange (röd + gul). Den gula hinken står vid ingången." },
    { inte: "fargLas", text: "I Penselförrådet (väster om Fabrikshallen) står en kista bakom en lila port." },
    { inte: "blaFri", text: "Bakom den låsta dörren i Fabrikshallen ligger Pigmentkammaren. Prata med Blå!" },
    { inte: "gramanBesegrad", text: "Pratbubblan över Gråmannen visar vilken färg han inte tål. Blanda den och slå honom med penseln!" },
    { text: "Fabriken lyser i alla regnbågens färger! Se 🎒 för det som är kvar." }
  ],
  namn: "Färgfabriken",
  start: { rum: "entren", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "entren", x: 7.5, y: 5.4, riktning: "upp" },
  vaknaText: ["Du vaknar på det kladdiga golvet.", "Mona: \"Oj! Du fick visst lite färg i håret. Det klär dig!\""],
  intro: [
    "Färgburken välter – och du står i en stor fabrik med hinkar, penslar och rör överallt.",
    "Men allt ser blekt och grått ut, som ett gammalt fotografi.",
    "Längst in hörs en trött röst: \"Grått... allt ska bli grått. Grått är lugnt.\""
  ],
  farger: { T: "#f2f0ea", t: "#d4d0c6" },
  blekTill: "gramanBesegrad", blekStyrka: 0.3,
  flugFlagga: "gramanBesegrad",
  resa: { rum: "entren", x: 7.5, y: 5.4 },
  hemligheter: [
    { rum: "regnbagsrummet", namn: "Regnbågsrummet", ledtrad: "I Entréns södra vägg finns en spricka. Skjut på den!" }
  ],
  musik: "farg",
  golv: "S",

  rum: {
    entren: {
      namn: "Entrén",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "regnbagsrummet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWSSWWWWWWW",
        "WSSSSSSSSSSWSSSW",
        "WSSSSSSSSSSWSSSW",
        "WSSSSSSSSSSWWSWW",
        "WSSSSSSSSSSSSSSW",
        "SSSSSSSSSSSSSSSS",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWWWWWWKWWW"
      ],
      saker: [
        { typ: "portal", figur: "fargburk", x: 2, y: 1, vaken: true, till: { varld: "bubbellabbet", rum: "labbhallen", x: 12, y: 4.9, riktning: "ner", namn: "Bubbellabbet (Labbhallen)" } },
        { typ: "farghink", farg: "rod", x: 3, y: 7 },
        { typ: "farghink", farg: "gul", x: 5, y: 7 },
        { typ: "farghink", farg: "bla", x: 7, y: 7 },
        { typ: "fargport", farg: "orange", x: 13, y: 3, flagga: "ovningPort", text: ["Porten blir alldeles orange – och glider upp!", "Så funkar det: rätt färg öppnar porten."] },
        { typ: "guld", x: 13, y: 1, varde: 100, flagga: "fargGuldOvning" },
        { typ: "npc", namn: "Målaren Mona", figur: "malare", x: 5, y: 2, prat: [
          { om: "gramanBesegrad", rader: ["Titta på alla färger! Nu kan jag måla regnbågar igen."] },
          { rader: [
            "Hej! Jag är Mona, målare. Gråmannen har tagit färgklickarna Röd, Gul och Blå!",
            "Röd är i Blandarsalen i väster och Gul i Torkrummet i öster.",
            "Blå är inlåst i Pigmentkammaren, bakom en låst dörr i Fabrikshallen.",
            "Prova hinkarna här! Doppa penseln i röd och sedan i gul – vad blir det?"
          ] }
        ] },
        { typ: "npc", namn: "Nallen Nisse", figur: "nalle", x: 10, y: 7, prat: [
          { om: "gramanBesegrad", rader: ["Jag har blivit rosa! Det är min favoritfärg."] },
          { rader: [
            "Hej! Gråmannen har sugit ut färgen ur mig. Jag var brun förut!",
            "Portarna här öppnas bara med rätt färg. Den lilla porten där borta vill ha orange."
          ] }
        ] },
        { typ: "bagge", figur: "klick", byt: { B: "e" }, fart: 0.5, poang: 15, x: 10, y: 9 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_entren_farg" }
      ]
    },

    blandarsalen: {
      namn: "Blandarsalen",
      plats: [0, 2],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WSSSWSSSWSSSSSSW",
        "WSSSWSSSWSSSSSSW",
        "WSSSWSSSWSSSSSSW",
        "WSSSWSSSWSSSSSSW",
        "WSSSSSSSSSSSSSSS",
        "WSSSWSSSWSSSSSSW",
        "WSSSWSSSWSSSSSSW",
        "WSSSWSSSWSSSSSSW",
        "WSSSWSSSWSSSSSSW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "fargport", farg: "gron", x: 8, y: 5, flagga: "blandPortGron" },
        { typ: "fargport", farg: "lila", x: 4, y: 5, flagga: "blandPortLila" },
        { typ: "farghink", farg: "gul", x: 11, y: 2 },
        { typ: "farghink", farg: "bla", x: 13, y: 2 },
        { typ: "farghink", farg: "rod", x: 12, y: 8 },
        { typ: "npc", namn: "Färgklicken Röd", figur: "fargklick", byt: { X: "r" }, x: 2, y: 5, prat: [
          { om: "gramanBesegrad", rader: ["Plutt! Jag har målat alla rosor i trädgården röda!"] },
          { om: "rodFri", rader: ["Plutt! Kom ihåg: Gråmannen tål inte färger. Slå honom med den färg han är rädd för!"] },
          { satt: "rodFri", poang: 100, rader: [
            "Plutt! Du kom igenom båda portarna! Jag heter Röd.",
            "Gråmannen målade allt grått, och mig låste han in längst bort.",
            "Tack! Nu hoppar jag hem till Mona."
          ] }
        ] },
        { typ: "kista", x: 6, y: 2, om: "rodFri", flagga: "kistaBlandar", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är knallröd."] },
        { typ: "bagge", figur: "klick", byt: { B: "e" }, fart: 0.5, poang: 15, x: 11, y: 6 }
      ]
    },

    torkrummet: {
      namn: "Torkrummet",
      plats: [2, 2],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WSSSSSSWSSSWSSSW",
        "WSSSSSSWSSSWSSSW",
        "WSSSSSSWSSSWSSSW",
        "WSSSSSSWSSSWSSSW",
        "SSSSSSSSSSSSSSSW",
        "WSSSSSSWSSSWSSSW",
        "WSSSSSSWSSSWSSSW",
        "WSSSSSSWSSSWSSSW",
        "WSSSSSSWSSSWSSSW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "fargport", farg: "gron", x: 7, y: 5, flagga: "torkPortGron" },
        { typ: "fargport", farg: "orange", x: 11, y: 5, flagga: "torkPortOrange" },
        { typ: "farghink", farg: "gul", x: 3, y: 2 },
        { typ: "farghink", farg: "bla", x: 5, y: 8 },
        { typ: "farghink", farg: "rod", x: 9, y: 2 },
        { typ: "npc", namn: "Färgklicken Gul", figur: "fargklick", byt: { X: "y" }, x: 13, y: 5, prat: [
          { om: "gramanBesegrad", rader: ["Plutt! Jag har målat solen extra gul i dag!"] },
          { om: "gulFri", rader: ["Plutt! Blå sitter i Pigmentkammaren. Nyckeln gömde Gråmannen i Penselförrådet!"] },
          { satt: "gulFri", poang: 100, rader: [
            "Plutt plutt! Orange – min kusins färg! Jag heter Gul.",
            "Tack för att du kom! Nu skuttar jag hem till Mona."
          ] }
        ] },
        { typ: "npc", namn: "Penseln Pinne", figur: "pensel", x: 2, y: 8, prat: [
          { rader: ["Hej, jag är en pensel! Du har en sån också.", "Röd och gul blir orange. Men den röda hinken står bakom den gröna porten..."] }
        ] },
        { typ: "bagge", figur: "klick", byt: { B: "e" }, fart: 0.5, poang: 15, x: 4, y: 6 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_torkrummet" }
      ]
    },

    fabrikshallen: {
      namn: "Fabrikshallen",
      plats: [1, 1],
      grind: ["rodFri", "gulFri", "blaFri"],
      las: {
        flagga: "fargLas",
        lastText: ["Pigmentkammarens dörr är låst. Därinne hörs ett litet, blått plutt."],
        oppnaText: ["Nyckeln passar! Dörren öppnas med ett regnbågsfärgat klick."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "pigmentkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWGGWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSWWSSSSSSSSWWSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "SSSSSSSSSSSSSSSL",
        "WSSSSSSSSSSSSSSW",
        "WSWWSSSSSSSSWWSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWSSWWWWWWW"
      ],
      saker: [
        { typ: "npc", namn: "Målaren Melker", figur: "malare", byt: { r: "b", R: "B" }, x: 10, y: 3, prat: [
          { om: "gramanBesegrad", rader: ["Gråmannen målar också nu – i alla färger utom grått!"] },
          { rader: [
            "Hej! Porten norrut leder till Gråmannens ateljé. Den öppnas när alla tre färgklickarna är fria.",
            "Han tål inte färger. Titta på hans pratbubbla, så ser du vilken färg han är rädd för!"
          ] }
        ] },
        { typ: "bagge", figur: "klick", byt: { B: "e" }, fart: 0.5, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "klick", byt: { B: "e" }, fart: 0.5, poang: 15, x: 11, y: 8 }
      ]
    },

    penselforradet: {
      namn: "Penselförrådet",
      plats: [0, 1],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSWWWWSSSSSSSSSW",
        "WSWSSSSSSSSSSSSW",
        "WSWSSWSSSSSSSSSW",
        "WSWWWWSSSSSSSSSS",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "fargport", farg: "lila", x: 5, y: 3, flagga: "forradPort" },
        { typ: "kista", x: 3.5, y: 3.5, flagga: "kistaForrad", innehall: "nyckel",
          text: ["Du hittade en nyckel med färgstänk på!", "Den passar nog Pigmentkammarens dörr."] },
        { typ: "farghink", farg: "rod", x: 9, y: 7 },
        { typ: "farghink", farg: "bla", x: 12, y: 3 },
        { typ: "farghink", farg: "gul", x: 7, y: 8 },
        { typ: "npc", namn: "Nallen Nora", figur: "nalle", byt: { n: "p", N: "v" }, x: 13, y: 8, prat: [
          { om: "kistaForrad", rader: ["Bra! Spring nu till Pigmentkammaren!"] },
          { rader: ["Hej! Gråmannen låste in nyckeln bakom en lila port.", "Lila... det är ju min färg! Röd och blå, tror jag?"] }
        ] },
        { typ: "bagge", figur: "klick", byt: { B: "e" }, fart: 0.5, poang: 15, x: 10, y: 5 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_penselforradet" }
      ]
    },

    pigmentkammaren: {
      namn: "Pigmentkammaren",
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWOOWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "fabrikshallen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Färgklicken Blå", figur: "fargklick", byt: { X: "b" }, x: 7.5, y: 2.5, prat: [
          { om: "gramanBesegrad", rader: ["Plutt! Gråmannen målade himlen blå med mig. Den blev jättefin!"] },
          { om: "blaFri", rader: ["Plutt! Nu är vi alla tre fria! Porten till ateljén står öppen!"] },
          { satt: "blaFri", poang: 100, rader: [
            "Plutt! Du kom! Det var så grått och tråkigt här inne.",
            "Jag heter Blå. Är Röd och Gul fria också? Plutt-hurra!",
            "Nu öppnas porten till Gråmannens ateljé, norr om Fabrikshallen.",
            "Han tål inte färger! Blanda den färg han är rädd för och slå honom med penseln."
          ] }
        ] },
        { typ: "farghink", farg: "rod", x: 3, y: 2 },
        { typ: "farghink", farg: "bla", x: 12, y: 2 },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "pigmentGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "pigmentGuldB" }
      ]
    },

    ateljen: {
      namn: "Gråmannens ateljé",
      plats: [1, 0],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWSSWWWWWWW"
      ],
      saker: [
        { typ: "farghink", farg: "rod", x: 2, y: 8, inte: "gramanBesegrad" },
        { typ: "farghink", farg: "gul", x: 13, y: 8, inte: "gramanBesegrad" },
        { typ: "farghink", farg: "bla", x: 7, y: 9, inte: "gramanBesegrad" },
        { typ: "haxa", figur: "graman", namn: "Gråmannen", x: 7, y: 2, hp: 3, flagga: "gramanBesegrad", inte: "gramanBesegrad",
          kast: "graklick", kastFarg: "160,160,170", fargKrav: ["gron", "orange", "lila"], yrTid: 150,
          platser: [[3, 2], [10, 2], [7, 4], [3, 5], [10, 5]],
          hjalpare: { namn: "Målaren Mona", figur: "malare", kast: "farg" },
          halsning: [
            "Suck... VEM ÄR DET SOM KOMMER HIT MED ALLA SINA FÄRGER?",
            "Jag är Gråmannen. Och du har släppt mina färgklickar.",
            "Färger är så stökiga. Grått är lugnt. Allt ska bli grått!"
          ],
          igen: ["Suck... tillbaka med fler färger?"],
          fargText: ["Plask! Färgen stänker över Gråmannen!", "Han blir alldeles yr av alla färger. Slå till!"],
          fargKort: "Plask! Slå till!",
          traffKort: ["Aj! Rocken fick en färgfläck!", "Aj aj! Nu blir han färgglad!"],
          slut: [
            "Gråmannen tittar ner på sin rock. Den är full av grönt, orange och lila.",
            "\"Oj... Jag gjorde allt grått för att jag inte kunde se färger själv. Allt såg bara grått ut för mig.\"",
            "Färgklickarna hoppar upp på hans axlar. \"Nu ser du oss! Visst är vi fina?\"",
            "Gråmannen ler, och för första gången ser han regnbågen. Han lovar att aldrig göra något grått igen."
          ] },
        { typ: "npc", namn: "Gråmannen", figur: "graman", byt: { E: "p", e: "P" }, stor: true, x: 7, y: 2, om: "gramanBesegrad", prat: [
          { rader: [
            "Titta, lila! Och grönt! Och... vad heter den där? Orange! Tack, lilla vän.",
            "Ta min pensel som minne. Den målar i alla regnbågens färger på en gång."
          ] }
        ] },
        { typ: "npc", namn: "Färgklicken Röd", figur: "fargklick", byt: { X: "r" }, x: 4, y: 5, om: "gramanBesegrad", prat: [
          { rader: ["Plutt! Gråmannen ska lära sig måla med oss!"] }
        ] },
        { typ: "npc", namn: "Färgklicken Gul", figur: "fargklick", byt: { X: "y" }, x: 11, y: 5, om: "gramanBesegrad", prat: [
          { rader: ["Plutt! Kom tillbaka och måla med oss!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "gramanBesegrad", inte: "hjartaGraman", flagga: "hjartaGraman",
          text: ["Gråmannen tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "gramanBesegrad", flagga: "kistaGraman", innehall: "pensel",
          text: ["Du fick Regnbågspenseln!", "Den målar i alla regnbågens färger på en gång."] }
      ]
    },

    regnbagsrummet: {
      namn: "Regnbågsrummet",
      inne: true,
      morker: 0.3,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWOOWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "entren", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaRegnbage", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den skimrar i alla regnbågens färger."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "regnGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "regnGuldB" },
        { typ: "npc", namn: "Färgklicken Rosa", figur: "fargklick", byt: { X: "P" }, x: 12, y: 8, prat: [
          { rader: [
            "Plutt! Du hittade mitt gömställe! Jag är Rosa – röd och vit tillsammans.",
            "Gråmannen hittade aldrig hit. Ta kistan, du förtjänar den!"
          ] }
        ] }
      ]
    }
  }
};
