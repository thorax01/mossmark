// Grodträsket – bakom näckrosen i Lyktbyn (Skymningsskogen), när månen lyser.
//
// Krokodilen Klabbe har jagat bort grodorna och fångat tre grodyngel: Kvack, Plopp och Hoppsan.
// Rädda dem, så öppnas vägen till Krokodildammen.
//
// Nya saker:
//   "e" är ett stort näckrosblad. Kliver man på det börjar det sjunka och blir efter en stund
//   vatten ("w"). Efter en stund flyter det upp igen. Står man kvar för länge – plask!
//   Krokodilen är ett "troll" med plums: true och fastna: ["w"] – rusar han in i ett sjunket
//   blad plumsar han i och blir yr. Väggar gör honom inte yr (baraFastna).
// Elaka: myggor och sniglar. Snälla: grodor, en häger och en sköldpadda.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.grodtrasket = {
  ledtradar: [
    { inte: "kvackFri", text: "I Näckrosdammen (väster om Strandkanten): spring över näckrosbladen till ön. Stanna inte – de sjunker!" },
    { inte: "ploppFri", text: "I Vasskogen (öster om Strandkanten): skjut de tre måltavlorna med slangbellan. Ställ dig på näckrosbladen för att sikta!" },
    { inte: "grodLas", text: "I Myggmossen (väster om Grodbyn) ligger en kista på en ö. Hoppa över näckrosbladen dit." },
    { inte: "hoppsanFri", text: "Bakom den låsta dörren i Grodbyn ligger Grodhålan. Prata med Hoppsan!" },
    { inte: "klabbeBesegrad", text: "Spring över näckrosbladen så att de sjunker bakom dig. När Klabbe rusar efter dig plumsar han i!" },
    { text: "Grodorna kväker glatt i träsket igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Grodträsket",
  start: { rum: "strandkanten", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "strandkanten", x: 7.5, y: 8.4, riktning: "upp" },
  vaknaText: ["Du vaknar i det fuktiga gräset.", "Kväkla: \"Kvack! Där är du ju. Torka av dig lite!\""],
  intro: [
    "Näckrosen öppnar sig – och du står vid ett grönt, glittrande träsk.",
    "Stora näckrosblad flyter på vattnet, och trollsländor surrar förbi.",
    "Men inga grodor kväker. Ute i vattnet syns två ögon som glor: \"Snapp snapp! Träsket är MITT!\""
  ],
  farger: { g: "#4f9a52", l: "#8fcf6a" },
  flugFlagga: "klabbeBesegrad",
  resa: { rum: "strandkanten", x: 7.5, y: 8.4 },
  hemligheter: [
    { rum: "grodgrottan", namn: "Grodgrottan", ledtrad: "I Strandkantens södra kant har en klippa spruckit. Skjut på den!" }
  ],
  musik: "groda",

  rum: {
    strandkanten: {
      namn: "Strandkanten",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "grodgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "#######..#######",
        "#..............#",
        "#..h.......hh..#",
        "#.....~~~~.....#",
        "#....~~ee~~....#",
        ".....eeeeee.....",
        "#....~~ee~~....#",
        "#.....~~~~.....#",
        "#..hh.......h..#",
        "#..............#",
        "############K###"
      ],
      saker: [
        { typ: "portal", figur: "nackrosportal", x: 2, y: 1, vaken: true, till: { varld: "skymningsskogen", rum: "lyktbyn", x: 13, y: 5.9, riktning: "ner", namn: "Skymningsskogen (Lyktbyn)" } },
        { typ: "npc", namn: "Grodmamma Kväkla", figur: "groda", x: 5, y: 2, prat: [
          { om: "klabbeBesegrad", rader: ["Kvack kvack! Tack! Nu kan vi kväka hela natten igen."] },
          { rader: [
            "Kvack! Jag är Kväkla. Krokodilen Klabbe har tagit mina tre grodyngel!",
            "Kvack är på en ö i Näckrosdammen i väster, och Plopp i Vasskogen i öster.",
            "Hoppsan sitter i Grodhålan, bakom en låst dörr i Grodbyn.",
            "Akta dig på näckrosbladen – de sjunker en stund efter att man klivit på dem!"
          ] }
        ] },
        { typ: "npc", namn: "Hägern Hilding", figur: "hager", x: 12, y: 7, prat: [
          { om: "klabbeBesegrad", rader: ["Kraa. Klabbe har lovat att bara bada, inte jaga. Bra."] },
          { rader: [
            "Kraa. Jag är Hilding. Jag står still på ett ben och tänker.",
            "Krokodiler är tunga. Rusar Klabbe ut där ett näckrosblad har sjunkit – PLASK!"
          ] }
        ] },
        { typ: "bagge", figur: "mygga", fart: 0.6, poang: 15, x: 10, y: 9 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_strandkanten" }
      ]
    },

    nackrosdammen: {
      namn: "Näckrosdammen",
      plats: [0, 2],
      karta: [
        "################",
        "#~~~~~~~~~~~~..#",
        "#~...~~~~~~~~..#",
        "#~...~~~~~~~~..#",
        "#~...eeee~~~~..#",
        "#~~~~~~~e~~~~...",
        "#~~~~~~~eeeee..#",
        "#~~~~~~~~~~~~..#",
        "#~~~~~~~~~~~~..#",
        "#..............#",
        "################"
      ],
      saker: [
        { typ: "npc", namn: "Grodynglet Kvack", figur: "grodyngel", x: 3, y: 3, prat: [
          { om: "klabbeBesegrad", rader: ["Blubb! Titta, jag har fått små ben! Snart kan jag hoppa!"] },
          { om: "kvackFri", rader: ["Blubb! Kom ihåg: näckrosbladen flyter upp igen efter en stund."] },
          { satt: "kvackFri", poang: 100, rader: [
            "Blubb blubb! Du kom! Jag har simmat runt den här ön i flera dagar.",
            "Jag heter Kvack. Tack! Nu simmar jag hem till mamma.",
            "Vänta en stund innan du går tillbaka. Bladen behöver flyta upp igen."
          ] }
        ] },
        { typ: "kista", x: 2, y: 2, om: "kvackFri", flagga: "kistaDammen", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är blank och blöt som en groda."] },
        { typ: "npc", namn: "Sköldpaddan Sigge", figur: "skoldpaddsdrake", byt: { g: "n", G: "N" }, x: 13, y: 8, prat: [
          { rader: ["Hej... jag... är... Sigge. Jag... är... långsam.", "Men du... ska... vara... snabb. Spring... över... bladen!"] }
        ] },
        { typ: "bagge", figur: "mygga", fart: 0.6, poang: 15, x: 9, y: 9 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_nackrosdammen" }
      ]
    },

    vasskogen: {
      namn: "Vasskogen",
      plats: [2, 2],
      grind: "ploppFri",
      malen: { flagga: "ploppFri", tid: 600, text: ["Alla tre måltavlorna lyser!", "Burens galler åker upp – Plopp är fri!"] },
      karta: [
        "################",
        "#hh.......hWWWW#",
        "#..~~~~~~~~W..W#",
        "#..~~~e~~~~W..W#",
        "#..~~~e~~~~WGGW#",
        "...eeeeeeee....#",
        "#..~~~e~~~~....#",
        "#..~~~e~~~~....#",
        "#..~~~~~~~~..h.#",
        "#hh........hh..#",
        "################"
      ],
      saker: [
        { typ: "mal", x: 6, y: 1 },
        { typ: "mal", x: 6, y: 9 },
        { typ: "mal", x: 1, y: 3 },
        { typ: "npc", namn: "Grodynglet Plopp", figur: "grodyngel", byt: { G: "n" }, x: 12.5, y: 2.5, prat: [
          { om: "klabbeBesegrad", rader: ["Plopp! Jag har lärt mig blåsa bubblor!"] },
          { om: "ploppFri", rader: [
            "Plopp! Tack! Jag heter Plopp.",
            "Hoppsan är i Grodhålan. Klabbe gömde nyckeln i Myggmossen!"
          ] },
          { rader: [
            "Plopp! Buren öppnas om alla tre måltavlorna lyser samtidigt.",
            "Ställ dig på näckrosbladen ute i vattnet och sikta – men skynda dig innan bladet sjunker!"
          ] }
        ] },
        { typ: "bagge", figur: "snigelond", byt: { p: "g", P: "l" }, fart: 0.3, hp: 2, poang: 15, x: 13, y: 7 },
        { typ: "bagge", figur: "mygga", fart: 0.6, poang: 15, x: 8, y: 9 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_vasskogen" }
      ]
    },

    grodbyn: {
      namn: "Grodbyn",
      plats: [1, 1],
      grind: ["kvackFri", "ploppFri", "hoppsanFri"],
      las: {
        flagga: "grodLas",
        lastText: ["Grodhålans dörr är låst. Därinne hörs ett litet blubbande."],
        oppnaText: ["Nyckeln passar! Dörren av gammalt drivved gnisslar upp."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "grodhalan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "#######GG#######",
        "#..............#",
        "#.~~........~~.#",
        "#.~e........e~.#",
        "#......hh......#",
        ".......hh......L",
        "#..............#",
        "#.~e........e~.#",
        "#.~~........~~.#",
        "#..............#",
        "#######..#######"
      ],
      saker: [
        { typ: "npc", namn: "Grodfar Kvackel", figur: "groda", byt: { g: "G", l: "g" }, x: 10, y: 4, prat: [
          { om: "klabbeBesegrad", rader: ["Kvack! Klabbe har lovat att bara le med sina tänder, inte bita."] },
          { rader: [
            "Kvack! Porten norrut leder till Krokodildammen. Den öppnas när alla tre ynglen är fria.",
            "Klabbe rusar rakt fram när han är arg. Han tittar aldrig var han sätter fötterna!"
          ] }
        ] },
        { typ: "bagge", figur: "mygga", fart: 0.6, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "snigelond", byt: { p: "g", P: "l" }, fart: 0.3, hp: 2, poang: 15, x: 11, y: 8 }
      ]
    },

    myggmossen: {
      namn: "Myggmossen",
      plats: [0, 1],
      karta: [
        "################",
        "#~~~~~~~~~~~~~~#",
        "#~..~~~~~~~~~~~#",
        "#~..e~~~eeee~~~#",
        "#~~~e~~~e~~e~~~#",
        "#~~~eeeee~~e....",
        "#~~~~~~~~~~~...#",
        "#~~~~~~~~~~~...#",
        "#~~~~~~~~~~~...#",
        "#~~~~~~~~~~~...#",
        "################"
      ],
      saker: [
        { typ: "kista", x: 2, y: 2, flagga: "kistaMygg", innehall: "nyckel",
          text: ["Du hittade en nyckel av drivved!", "Den passar nog Grodhålans dörr."] },
        { typ: "npc", namn: "Trollsländan Tindra", figur: "humla", byt: { y: "c", k: "b" }, x: 13, y: 8, prat: [
          { om: "kistaMygg", rader: ["Bzz! Bra! Flyg nu till Grodhålan – ja, spring då!"] },
          { rader: ["Bzz! Klabbe gömde en nyckel på den lilla ön.", "Vägen dit slingrar sig. Spring och stanna inte!"] }
        ] },
        { typ: "bagge", figur: "mygga", fart: 0.6, poang: 15, x: 13, y: 6 },
        { typ: "blomma", x: 3, y: 2, flagga: "blomma_myggmossen" }
      ]
    },

    grodhalan: {
      namn: "Grodhålan",
      inne: true,
      morker: 0.3, morkerFarg: "10,40,20",
      golv: "u",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "Vuu~~uuuuuu~~uuV",
        "Vuu~~uuuuuu~~uuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "Vuu~~uuuuuu~~uuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "grodbyn", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Grodynglet Hoppsan", figur: "grodyngel", byt: { G: "o" }, x: 7.5, y: 2.5, prat: [
          { om: "klabbeBesegrad", rader: ["Hoppsan! Klabbe bar mig på ryggen genom hela träsket!"] },
          { om: "hoppsanFri", rader: ["Blubb! Nu är vi alla tre fria! Porten till dammen står öppen!"] },
          { satt: "hoppsanFri", poang: 100, rader: [
            "Hoppsan! Du kom! Det var så mörkt här inne.",
            "Jag heter Hoppsan. Är Kvack och Plopp fria också? Blubb-hurra!",
            "Nu öppnas porten till Krokodildammen, norr om Grodbyn.",
            "Spring över näckrosbladen så att Klabbe plumsar i när han rusar efter dig!"
          ] }
        ] },
        { typ: "guld", x: 5, y: 5, varde: 50, flagga: "grodGuldA" },
        { typ: "guld", x: 10, y: 5, varde: 50, flagga: "grodGuldB" }
      ]
    },

    krokodildammen: {
      namn: "Krokodildammen",
      plats: [1, 0],
      sjunkTid: 45, flytTid: 330,
      karta: [
        "################",
        "#..............#",
        "#.eeeeeeeeeeee.#",
        "#.eeeeeeeeeeee.#",
        "#.ee~~eeee~~ee.#",
        "#.ee~~eeee~~ee.#",
        "#.eeeeeeeeeeee.#",
        "#.eeeeeeeeeeee.#",
        "#..............#",
        "#..............#",
        "#######..#######"
      ],
      saker: [
        { typ: "troll", figur: "krokodil", namn: "Krokodilen Klabbe", x: 7, y: 1, hp: 3, flagga: "klabbeBesegrad", inte: "klabbeBesegrad",
          plums: true, fastna: ["w"], baraFastna: true, yrTid: 150, fastFarg: ["c", "C", "w"],
          hjalpare: { namn: "Hägern Hilding", figur: "hager", kast: "fisk" },
          halsning: [
            "SNAPP SNAPP! VEM ÄR DET SOM PLASKAR I MITT TRÄSK?",
            "Jag är Krokodilen Klabbe! Och du har släppt mina grodyngel!",
            "Nu ska jag jaga dig runt hela dammen! SNAPP!"
          ],
          igen: ["SNAPP! Tillbaka för att bli jagad?"],
          studsText: ["Klabbe studsar mot kanten.", "Spring över näckrosbladen! När de sjunker bakom dig och han rusar efter – plask!"],
          fastText: ["PLASK! Klabbe rusar rakt ut i vattnet där bladet sjönk!", "Han plaskar runt alldeles yr. Slå till!"],
          fastKort: "PLASK! Slå till!",
          slut: [
            "Krokodilen Klabbe kryper upp på stranden och suckar.",
            "\"Snyft... Jag jagade grodorna för att ingen ville leka med mig. Alla är rädda för mina tänder.\"",
            "Grodynglen simmar fram. \"Vi kan leka kull! Du är jättebra på att springa!\"",
            "Klabbe ler med alla sina tänder. Han lovar att bara leka – aldrig bita."
          ] },
        { typ: "npc", namn: "Krokodilen Klabbe", figur: "krokodil_1", stor: true, x: 7, y: 1, om: "klabbeBesegrad", prat: [
          { rader: [
            "Snapp... tack för att du lekte med mig, lilla vän. Det var roligt!",
            "Ta den här guldnäckrosen som minne. Jag hittade den på botten."
          ] }
        ] },
        { typ: "npc", namn: "Grodynglet Kvack", figur: "grodyngel", x: 3, y: 8, om: "klabbeBesegrad", prat: [
          { rader: ["Blubb! Klabbe är bäst på kull!"] }
        ] },
        { typ: "npc", namn: "Grodynglet Plopp", figur: "grodyngel", byt: { G: "n" }, x: 12, y: 8, om: "klabbeBesegrad", prat: [
          { rader: ["Plopp! Kom tillbaka och lek med oss!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "klabbeBesegrad", inte: "hjartaKlabbe", flagga: "hjartaKlabbe",
          text: ["Klabbe tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 9, om: "klabbeBesegrad", flagga: "kistaKlabbe", innehall: "guldnackros",
          text: ["Du fick guldnäckrosen!", "Den flyter, fast den är av metall!"] }
      ]
    },

    grodgrottan: {
      namn: "Grodgrottan",
      inne: true,
      morker: 0.45,
      golv: "u",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuuCuuuuuuuuCuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuCuuuuuuuuCuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "strandkanten", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaGrodgrotta", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den glittrar som daggdroppar."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "grodgrottaGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "grodgrottaGuldB" },
        { typ: "npc", namn: "Paddan Pomperipossa", figur: "groda", byt: { g: "n", l: "t", G: "N" }, x: 12, y: 8, prat: [
          { rader: [
            "Kroa! Oj, du hittade mitt gömställe. Jag är paddan Pomperipossa.",
            "Ta kistan du. Jag har allt jag behöver: mörker och flugor."
          ] }
        ] }
      ]
    }
  }
};
