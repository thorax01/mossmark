// Frostfjället – den tredje världen, bakom den nya portalen på Månhöjden
// (vaknar när månen är tänd i Skymningsskogen).
//
// Vintern har fastnat. Vårklockan på Klocktoppen kan inte ringa eftersom
// kläppen är borta – den ligger i en kista på andra sidan den isiga dammen.
// Ring i klockan så smälter snön.
//
// Nya tecken:
//   i  is – man glider tills man stöter i något (stenar glider också)
//   h  högt gräs (här frostigt)   v  grunt vatten (kräver stövlar)
// Världen kan ha "sno: true" (snöfall) och "snoTill" (flagga som får snön att sluta),
// och "fargerTand" = färger när världens flagga (flugFlagga) är satt.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.frostfjallet = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "klapp", text: "I Isdammen (västerut): kliv ut på isen från översta raden till höger, glid vänster, sedan ner och sedan vänster igen." },
    { inte: "varTand", text: "Ta kläppen till Vårklockan på Klocktoppen, norrut." },
    { inte: "besokt_solkusten", text: "En portal har vaknat bredvid Vårklockan på Klocktoppen." },
    { text: "Det viktigaste på Frostfjället är klart! Frosse vill gärna smaka bröd... Se 🎒 för det som är kvar." }
  ],
  namn: "Frostfjället",
  start: { rum: "portalkronet", x: 2, y: 2.3, riktning: "ner" },
  vakna: { rum: "portalkronet", x: 5, y: 4.6, riktning: "ner" },
  vaknaText: ["Du vaknar i en mjuk snödriva.", "Snöfrid: \"Oj, där var du! Kom in i värmen en stund... ja, eller ut i kylan igen då.\""],
  intro: [
    "Portalen blåser ut dig i en virvel av snö.",
    "Allt är vitt och tyst. Granarna bär tunga snötäcken, och luften glittrar av frost.",
    "Någonstans långt borta hörs en klocka som försöker ringa – men det blir bara ett dovt klonk."
  ],
  // Snö på gräs och träd. När Vårklockan ringer tar sommarens färger över igen.
  farger: { g: "#d6e2ec", G: "#9fb2c4", l: "#f4f9ff", t: "#b8a48c", T: "#e9dfcf" },
  fargerTand: {},
  sno: true, snoTill: "varTand",
  blekTill: "varTand",
  flugFlagga: "varTand",
  resa: { rum: "portalkronet", x: 2, y: 2.3 },
  hemligheter: [
    { rum: "ornnastet", namn: "Örnnästet", ledtrad: "En sprucken klippa i Isdammens nordöstra hörn – där har en stor örn sitt näste." },
    { rum: "skafferiet", namn: "Isskafferiet", ledtrad: "I Frostskogens sydvästra hörn växer ett frostigt snår som bara eld biter på." }
  ],
  musik: "frost",

  rum: {
    portalkronet: {
      namn: "Portalkrönet",
      plats: [1, 1],
      karta: [
        "DDDDDDD::DDDDDDD",
        "D.::...::......D",
        "D.::...::...h..D",
        "D......::..hhh.D",
        "D,.....::......D",
        "::::::::::::::::",
        "D...h..::....,.D",
        "D..hhs.::......D",
        "D......::...b..D",
        "D,.....::......D",
        "DDDDDDD::DDDDDDD"
      ],
      skyltar: { "5,7": ["PORTALKRÖNET", "Norrut: Klocktoppen. Västerut: Isdammen.\nÖsterut: Frostskogen. Söderut: Frosses glänta."] },
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "skymningsskogen", rum: "manhojden", x: 10, y: 2.4, riktning: "ner" } },
        { typ: "portal", x: 13, y: 1, vaken: true, om: "varTand", till: { varld: "nordpolen", rum: "polarstranden", x: 2, y: 2.4, riktning: "ner", namn: "Nordpolen" } },
        { typ: "npc", namn: "Snöfrid", figur: "igelkott", byt: { N: "L", n: "w", s: "P" }, x: 5, y: 3, prat: [
          { om: "varTand", rader: [
            "Hör du? Bäckarna porlar och fåglarna har kommit tillbaka!",
            "Våren är här, tack vare dig. Jag ska ta min första promenad utan halsduk på hundra år.",
            "Uppe vid klockan har den första solrosen slagit ut, och bredvid den glittrar en portal som luktar salt och sol...",
            "Och här i hörnet har en ny portal vaknat. Den är iskall – den leder ända till Nordpolen, säger pingvinerna."
          ] },
          { om: "klapp", rader: ["Du har kläppen! Skynda dig upp till Klocktoppen, norrut, och ring i Vårklockan!"] },
          { rader: [
            "Brrr! En besökare! Välkommen till Frostfjället. Jag heter Snöfrid.",
            "Här har det varit vinter i flera år. Vårklockan på Klocktoppen ska ringa in våren – men någon har tagit kläppen.",
            "Jag såg en kista glida iväg över isen i Isdammen, västerut. Kanske ligger kläppen i den?",
            "Och i hörnet vid Isdammen finns en sprucken klippa. Därinne har en stor örn sitt näste, säger de.",
            "Isen är hal. Den som kliver ut på den glider tills något står i vägen."
          ] }
        ] },
        { typ: "bagge", x: 12, y: 8, byt: { p: "c", P: "C", E: "b" } }
      ]
    },

    isdammen: {
      namn: "Isdammen",
      plats: [0, 1],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..TTTTTTTTT..KT",
        "T..Ti#iiiiii...T",
        "T..Tiiiiiiii...T",
        "T..Tiiiiiiii.s.T",
        "T...iiiii#ii...:",
        "T..Tii#iiiii...T",
        "T..Tiiiiii~i...T",
        "T..Tiiiiiiii...T",
        "T..TTTTTTTTT...T",
        "TTTTTTTTTTTTTTTT"
      ],
      dorrar: [{ x: 14, y: 1, till: { rum: "ornnastet", x: 7.5, y: 8.4, riktning: "upp" } }],
      skyltar: { "13,4": ["En frostig skylt:", "\"Den som glider stannar först när något står i vägen.\nTänk efter innan du kliver ut.\""] },
      saker: [
        { typ: "kista", x: 1, y: 3, flagga: "kistaIsdammen", innehall: "klapp",
          text: ["Du hittade Vårklockans kläpp!", "Den är tung och kall. Nu behöver den bara komma upp till Klocktoppen."] },
        { typ: "blomma", x: 2, y: 8, flagga: "blomma_isdammen" }
      ]
    },

    frostskogen: {
      namn: "Frostskogen",
      plats: [2, 1],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T,...TT..TT...,T",
        "T....TTGGTT....T",
        "T..............T",
        "T..iiiiiiiiii..T",
        ":..iiiiiiiiii..T",
        "T..iiiii#iiii..T",
        "T..iiiiiiiiii..T",
        "T..iiiiiiiiii_.T",
        "Tj.....#.....,.T",
        "TTTTTTTTTTTTTTTT"
      ],
      dorrar: [{ x: 1, y: 9, till: { rum: "skafferiet", x: 7.5, y: 8.4, riktning: "upp" } }],
      grind: "frostGrind",
      platta: "frostGrind",
      plattaText: ["Stenen glider upp på plattan med ett klonk. Mellan träden i norr gnisslar en grind upp!"],
      saker: [
        { typ: "sten", x: 2, y: 6 },
        { typ: "kista", x: 7.5, y: 1, flagga: "kistaFrost", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är varm, trots kylan. Du orkar lite mer nu."] },
        { typ: "blomma", x: 13, y: 9, flagga: "blomma_frostskogen" },
        { typ: "npc", namn: "Pälle", figur: "uggla", byt: { n: "L", t: "w", T: "C", N: "e" }, x: 13, y: 3, prat: [
          { om: "notblad", rader: [
            "Hoo... en visa? Till mig?",
            "Hoo-hoo-hooo... hoo-hooo! Den är så vacker att jag nästan smälter.",
            "Här, ta en iskristall. Den smälter aldrig – precis som minnet av den här visan."
          ], tar: "notblad", satt: "notBytt", poang: 50, ger: "iskristall", gerText: ["Du fick en iskristall!", "Den är iskall men smälter aldrig. Bra för den som behöver hålla något kallt."] },
          { om: "frostGrind", rader: ["Hoo! Snyggt knuffat. Stenen gled precis dit den skulle."] },
          { rader: [
            "Hoo. Jag är Pälle, snöuggla. Den där grinden öppnas om stenen hamnar på plattan i sydost.",
            "Men stenen glider ju på isen, hoo... och stannar bara när den stöter i något.",
            "Om den fastnar fel kan du gå härifrån och komma tillbaka. Då ligger allt som förut."
          ] }
        ] }
      ]
    },

    frossesglanta: {
      namn: "Frosses glänta",
      plats: [1, 2],
      karta: [
        "DDDDDDD::DDDDDDD",
        "D.RRR..::...hhhD",
        "D.HdH..::...hhhD",
        "D......::....hhD",
        "D.hh...::......D",
        "D.hhh..::..b...D",
        "D......::......D",
        "D..b...::....b.D",
        "D.,....::...hh,D",
        "D......::..bhhhD",
        "DDDDDDDDDDDDDDDD"
      ],
      dorrText: ["Frosses stuga. Det hörs en snarkning därinne... nej, det var visst Frosse själv, utanför."],
      dorrar: [{ x: 3, y: 2, till: { rum: "monsterkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      saker: [
        { typ: "npc", namn: "Frosse", figur: "troll_1", stor: true, anim: ["troll_1", "troll_3"], animFart: 45, byt: { G: "L", g: "w", l: "w", m: "w", M: "L", S: "C", y: "b" }, x: 9.5, y: 4.5, prat: [
          { om: "frosseTack", rader: ["Brödet var det godaste jag har ätit! Jag ska lära mig baka själv. Hur svårt kan det vara?"] },
          { om: "brod", rader: [
            "Vad luktar så gott?! Är det... är det BRÖD?",
            "Mmm... MMMM! Det är varmt och mjukt och... jag gråter lite. Av glädje.",
            "Tack, lilla vän. Ta den här – jag hittade den i en snödriva för länge sedan."
          ], tar: "brod", satt: "frosseTack", poang: 150, ger: "hjarta", gerText: ["Du fick en hjärtbehållare av Frosse!", "Den är kall, men den värmer inombords."] },
          { om: "frosseVillBrod", rader: [
            "Har du hittat något bröd? Snöfrid säger att det är varmt och mjukt och luktar som ett hem.",
            "Kanske bakar någon bröd i en annan värld?"
          ] },
          { om: "varTand", rader: ["Våren! Jag har aldrig sett gräs förut. Det kittlas under fötterna!"], satt: "frosseVillBrod" },
          { satt: "frosseVillBrod", rader: [
            "HOHO! En liten gäst! Var inte rädd, jag är Frosse. Jag är stor, men jag är snäll.",
            "Jag har bott här i snön i hela mitt liv. Snöfrid säger att det finns något som heter vår. Det låter konstigt.",
            "Psst... jag gömde en hjärtbehållare i en snöig buske här för länge sedan. Men jag har glömt vilken.",
            "Och i det höga gräset uppe i nordost blänker det ibland till.",
            "Förresten... Snöfrid har berättat om något som heter bröd. Varmt och mjukt. Jag skulle så gärna vilja smaka..."
          ] }
        ] },
        { typ: "sak", sak: "hjarta", x: 11, y: 9, gomd: true, inte: "hjartaFrosse", flagga: "hjartaFrosse",
          text: ["I busken låg en hjärtbehållare!", "Frosse hade rätt. Du orkar lite mer nu."] },
        { typ: "blomma", x: 13, y: 1, gomd: true, flagga: "blomma_frosse" },
        { typ: "bagge", x: 4, y: 7, byt: { p: "c", P: "C", E: "b" } },
        { typ: "bagge", x: 12, y: 6, byt: { p: "c", P: "C", E: "b" } }
      ]
    },

    ornnastet: {
      namn: "Örnnästet",
      inne: true,
      morker: 0.12,
      karta: [
        "################",
        "#.....,........#",
        "#..#........#..#",
        "#..............#",
        "#.....,........#",
        "#..............#",
        "#......#.......#",
        "#..............#",
        "#.,..........,.#",
        "#..............#",
        "#######QQ#######"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "isdammen", x: 14, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "orn", namn: "Frostörnen", x: 7, y: 2, hp: 4, flagga: "ornBesegrad", inte: "ornBesegrad", pinnar: [[3, 2], [12, 2], [7, 6]],
          hjalpare: { namn: "Pälle", figur: "uggla", byt: { n: "L", t: "w", T: "C", N: "e" }, kast: "snoboll" },
          halsning: [
            "KRIIIEH! En liten varelse i mitt näste!",
            "Jag är Frostörnen. Ingen käpp i världen når upp till mig!",
            "Försök du, så får vi se vem som fryser först!"
          ],
          slut: [
            "Frostörnen skakar sina fjädrar och landar tungt på klippan.",
            "\"Kriieh... Du är modig, och du siktar bra. Jag ger mig.\"",
            "Örnen breder ut vingarna och svävar ut genom en spricka i taket. Kvar i nästet glittrar något."
          ] },
        { typ: "sak", sak: "hjarta", x: 7.5, y: 4, om: "ornBesegrad", inte: "hjartaOrn", flagga: "hjartaOrn",
          text: ["Du hittade en hjärtbehållare i örnens näste!", "Du orkar lite mer nu."] },
        { typ: "ekosten", x: 2, y: 8, om: "ornBesegrad",
          boss: { typ: "orn", namn: "Frostörnen", x: 7, y: 2, hp: 6, fart: 1.3, revansch: "orn", pinnar: [[3, 2], [12, 2], [7, 6]],
            halsning: ["KRIIIEH! Du väckte mig igen!", "Nu flyger jag snabbare än vinden!"] } }
      ]
    },

    skafferiet: {
      namn: "Isskafferiet",
      inne: true,
      morker: 0.15,
      karta: [
        "################",
        "#..............#",
        "#.iiiiiiiiiiii.#",
        "#.iiiiii#iiiii.#",
        "#.iiiiiiiiiiii.#",
        "#.i#iiiiiiii#i.#",
        "#.iiiiiiiiiiii.#",
        "#.iiiiiiiiiiii.#",
        "#..............#",
        "#..............#",
        "#######QQ#######"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "frostskogen", x: 1, y: 7.9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7, y: 4, flagga: "kistaSkafferi", innehall: "skatt",
          text: ["Du hittade en skatt!", "Frosses hemliga förråd av frusna guldbär. +500 poäng!"] },
        { typ: "npc", namn: "Isharen Hopp", figur: "igelkott", byt: { N: "w", n: "L", s: "P" }, x: 13, y: 9, prat: [
          { rader: ["Wiii! Isen här är perfekt för att åka kana.", "Har du varit på Solkusten? I Strandkantens sydöstra hörn, vid palmerna, växer taggiga snår..."] }
        ] }
      ]
    },

    monsterkammaren: {
      namn: "Mönsterkammaren",
      inne: true,
      morker: 0.1,
      musik: "tempel",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WHHHHHHHHHHHHHHW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWOOWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "frossesglanta", x: 3, y: 3.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 4, y: 2, tand: true },
        { typ: "fackla", x: 11, y: 2, tand: true },
        { typ: "tavla", slag: "monster", x: 7.5, y: 2 },
        { typ: "npc", namn: "Snöigelkotten Flinga", figur: "igelkott", byt: { N: "C", n: "w", s: "P" }, x: 4, y: 6, prat: [
          { om: "monsterPerfekt", rader: ["Wiii! Alla rätt! Du ser mönster bättre än en iskristall."] },
          { om: "monsterKlar", rader: ["Bra! Mönstren blir nya varje gång – klarar du alla sex rätt får du en extra belöning."] },
          { rader: [
            "Wiii, en gäst! Jag heter Flinga. Frosse låter mig bo här och lägga mönster av iskristaller.",
            "På isväggen finns ett rutnät med 3 × 3 rutor. Figurerna följer regler genom raderna – form, antal, färg och fyllning.",
            "Den sista rutan saknas. Kan du se vilken figur som ska vara där?",
            "Fem rätt av sex ger en belöning! Och mönstren blir nya varje gång du spelar."
          ] }
        ] }
      ]
    },

    klocktoppen: {
      namn: "Klocktoppen",
      plats: [1, 0],
      karta: [
        "DDDDDDDDDDDDDDDD",
        "DD#..........#DD",
        "D#............#D",
        "D....I....I....D",
        "D..............D",
        "D......::......D",
        "D.....::::.....D",
        "D..I..::::..I..D",
        "D......::......D",
        "D#.....::.....#D",
        "DDDDDDD::DDDDDDD"
      ],
      saker: [
        { typ: "blomma", x: 2, y: 2, flagga: "blomma_klocktoppen" },
        { typ: "sak", sak: "solros", x: 12, y: 4, om: "varTand", inte: "solrosHittad", flagga: "solrosHittad",
          text: ["Du hittade en solros!", "Den första blomman på Frostfjället efter vintern. Den vänder sig mot ljuset."] },
        { typ: "portal", x: 11, y: 1, om: "varTand", vaken: true,
          till: { varld: "solkusten", rum: "strandkanten", x: 2, y: 2.3, riktning: "ner" } },
        { typ: "piedestal", x: 7.5, y: 1.6, figur: "klocka", figurFore: { Y: "c", y: "C" }, sten: false,
          kraver: "klapp", flagga: "varTand", glodFarg: "y", ljusFarg: "255,230,150", ljud: "klocka",
          fore: ["Vårklockan. Den är täckt av rimfrost och saknar kläpp.", "Utan kläpp blir det bara ett dovt klonk när vinden tar i den."],
          efter: [
            "Du hänger kläppen i Vårklockan och ger den en knuff...",
            "DONG... DONG... Klangen rullar ut över hela fjället.",
            "Snön börjar glittra och smälta. Bäckar porlar fram, och gräset tittar upp ur drivorna.",
            "Du har ringt in våren på Frostfjället!",
            "En solros slår ut bredvid klockan, och en gammal portal börjar glittra. Det doftar salt hav ur den..."
          ],
          klar: ["Vårklockan glänser i solen. Den ringer lite av sig själv när vinden blåser."],
          slutBanner: "En ny portal har vaknat!" }
      ]
    }
  }
};
