// Mossmarken – den första världen.
//
// HUR EN VÄRLD BYGGS (se även README.md):
//
// Varje rum är 16 rutor brett och 11 rutor högt. Rum med "plats: [kolumn, rad]"
// ligger i ett rutnät och man går mellan grannar genom att gå ut över kanten
// (se till att öppningarna i kanterna stämmer mellan grannarna).
// Rum utan plats (t.ex. inomhus) nås via "dorrar".
//
// Tecken i kartan:
//   .  gräs            ,  blommor          :  stig            S  sand
//   T  träd            #  klippa           I  rest sten       b  buske (kan röjas med käppen)
//   ~  vatten          n  näckros          =  bro             s  skylt (text i "skyltar")
//   R  tak             H  husvägg          d  husdörr
//   _  tryckplatta     G  grind (öppen när rummets "grind"-flagga är satt)
//   W  tempelvägg      P  tempelgolv       X  pelare          O  dörröppning
//   L  låst dörr (öppnas med en nyckel, sätter "las.flagga")
//
// Saker i rummet ("saker") – x och y räknas i rutor:
//   npc        namn, figur, prat     – prat är en lista; första raden vars villkor
//                                      stämmer används. Villkor: om / inte (flagga eller sak).
//                                      ger: sak att ge, gerText, satt: flagga att sätta.
//   sten       en sten som kan knuffas (på en tryckplatta sätts rummets "platta"-flagga)
//   klangsten  farg (bla/gron/guld) – slå i rummets "klang.ordning" för att sätta "klang.flagga"
//   kista      innehall, flagga, text
//   sak        sak (kapp/nyckel/ljussten/hjarta), flagga, text
//   bagge      liten skalbagge (fiende)
//   troll      halsning, slut, flagga, hp
//   piedestal  kraver, flagga, fore, efter, klar
//   portal     prat, och "till": {varld, rum, x, y} + "kraver" (flagga) för att resa vidare
// Alla saker kan ha "om" och "inte" för att bara synas ibland.
// Fler tecken och saker (lyktor, grottor, fladdermöss ...) beskrivs i skymningsskogen.js.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.mossmarken = {
  namn: "Mossmarken",
  start: { rum: "glantan", x: 8, y: 6, riktning: "ner" },
  vakna: { rum: "glantan", x: 7.5, y: 4.5, riktning: "ner" },
  vaknaText: ["Du vaknar i Gläntan med en filt över dig.", "Ylva: \"Vila lite, och försök igen när du har samlat dig.\""],
  intro: [
    "Du vaknar av fågelsång i Gläntan.",
    "Något är annorlunda. Ljuset över Mossmarken har blivit blekt, som en sommarkväll som glömt bort solen.",
    "Kanske vet gamla Ylva vad som har hänt. Hon brukar stå vid sin stuga."
  ],
  flugFlagga: "kristallTand",
  blekTill: "kristallTand", // i modern grafik är färgerna bleka tills ljuset är tillbaka
  musik: "lugn",

  rum: {
    glantan: {
      namn: "Gläntan",
      plats: [1, 1],
      karta: [
        "TTTTTTT::TTTTTTT",
        "T,.....::.....,T",
        "T..RRR.::..,...T",
        "T..HdH.::......T",
        "T.....:::...b..T",
        "::::::::::::::::",
        "T..,....:...b..T",
        "T.......:.,....T",
        "T.s.....:......T",
        "T,......:.....,T",
        "TTTTTTT::TTTTTTT"
      ],
      skyltar: {
        "2,8": ["GLÄNTAN", "Norrut: Stenringen. Västerut: Hagen.\nÖsterut: Bäcken. Söderut: Dammen."]
      },
      dorrText: ["Ylvas stuga. Det luktar nybakat bröd härinne."],
      saker: [
        { typ: "npc", namn: "Ylva", figur: "gumma", x: 6, y: 3, prat: [
          { inte: "kapp", rader: [
            "Nej men se, du är vaken! Bra.",
            "Ljuskristallen i Stenringen, norr om här, har slocknat. Därför är allt så blekt.",
            "Någon har tagit Ljusstenen som brukar vila i den. I natt hörde jag ett troll lufsa förbi österut...",
            "Och templets dörr är låst. Nyckeln gömdes i lunden bortom Hagen för länge sedan, sägs det.",
            "Ta min gamla käpp. Den är bra att röja buskar med – och att knacka på saker som behöver knackas på."
          ], ger: "kapp", gerText: ["Du fick Ylvas käpp!", "Tryck A (eller mellanslag) för att svinga den."] },
          { om: "kristallTand", rader: [
            "Känner du? Luften glittrar igen.", "Tack, lilla vandrare. Det här kommer Mossmarken att minnas länge.",
            "Och den gamla portalen i templet surrar, säger de. Vem vet vart den leder? Ta med dig käppen."
          ] },
          { om: "ljussten", rader: ["Är det... Ljusstenen? Skynda dig till templet i Stenringen, norrut!"] },
          { rader: [
            "Västerut ligger Hagen och bortom den lunden där ugglan Ruva bor. Österut rinner bäcken.",
            "Ta det lugnt. I Mossmarken är det ingen brådska."
          ] }
        ] }
      ]
    },

    hagen: {
      namn: "Hagen",
      plats: [0, 1],
      karta: [
        "TTTTTTTGGTTTTTTT",
        "T,....T..T....,T",
        "T..b..T..T..b..T",
        "T.....T..T.....T",
        "T...s..........T",
        "T.............::",
        "T..............T",
        "T..#_#.........T",
        "T..###...b.....T",
        "T,.......,....,T",
        "TTTTTTTTTTTTTTTT"
      ],
      grind: "hagGrind",
      platta: "hagGrind",
      plattaText: ["Det klickar under stenen. Uppe vid skogskanten gnisslar grinden upp!"],
      skyltar: {
        "4,4": ["En gammal inristad vers:", "\"Grinden vaknar av tyngd.\nStenen längtar hem till sin grop.\""]
      },
      saker: [
        { typ: "sten", x: 10, y: 6 },
        { typ: "bagge", x: 12, y: 3 },
        { typ: "bagge", x: 3, y: 2 }
      ]
    },

    lunden: {
      namn: "Sånglunden",
      plats: [0, 0],
      flugor: true,
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T,,....TT....,,T",
        "T..............T",
        "T...~~~...,....T",
        "T..~~~~~.......T",
        "T...~~~........T",
        "T,.............T",
        "T......,.......T",
        "TT............TT",
        "TTT,...::...,TTT",
        "TTTTTTT..TTTTTTT"
      ],
      klang: { ordning: ["bla", "gron", "guld"], flagga: "klangLost", text: ["Stenarna sjunger tillsammans. En kista stiger upp ur mossan!"] },
      saker: [
        { typ: "npc", namn: "Ruva", figur: "uggla", x: 3, y: 2, prat: [
          { om: "klangLost", rader: ["Hoo. Vackert sjöng de. Det var länge sedan sist."] },
          { inte: "kapp", rader: ["Hoo... Utan något att knacka med blir det ingen sång.", "Har du pratat med Ylva i Gläntan?"] },
          { rader: [
            "Hoo... en besökare. Jag är Ruva.",
            "De tre sångstenarna vaktar något gammalt. De vill sjunga i rätt ordning:",
            "Först den som är blå som sjön,\nsedan den som är grön som mossan,\nsist den som glöder som solen.",
            "Knacka på dem med käppen, så får du höra."
          ] }
        ] },
        { typ: "klangsten", farg: "bla", x: 11, y: 3 },
        { typ: "klangsten", farg: "gron", x: 9, y: 7 },
        { typ: "klangsten", farg: "guld", x: 5, y: 8 },
        { typ: "kista", x: 12, y: 6, om: "klangLost", flagga: "kistaLunden", innehall: "nyckel",
          text: ["Du hittade en gammal mässingsnyckel!", "Den ser ut att passa en stor dörr."] }
      ]
    },

    stenringen: {
      namn: "Stenringen",
      plats: [1, 0],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "TT..WWWWWWWW..TT",
        "T...WWWWWWWW...T",
        "T...WWWLLWWW...T",
        "T..I...::...I..T",
        "T....s.::......T",
        "T.I....::....I.T",
        "T......::......T",
        "T..I...::...I..T",
        "T,.....::.....,T",
        "TTTTTTT::TTTTTTT"
      ],
      las: {
        flagga: "tempelOppet",
        lastText: ["Dörren är låst. Ett stort nyckelhål tittar tillbaka på dig."],
        oppnaText: ["Nyckeln passar! Med ett djupt muller glider dörren upp."]
      },
      dorrar: [{ x: [7, 8], y: 3, till: { rum: "templet", x: 7.5, y: 8.5, riktning: "upp" } }],
      skyltar: { "5,5": ["LJUSETS TEMPEL", "Här vilar Mossmarkens kristall."] },
      saker: []
    },

    templet: {
      namn: "Ljusets tempel",
      inne: true,
      musik: "tempel",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWOOWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "stenringen", x: 7.5, y: 3.6, riktning: "ner" } }],
      saker: [
        // När kristallen är tänd tar portalen en till Skymningsskogen (varldar/skymningsskogen.js)
        { typ: "portal", x: 7.5, y: 1, kraver: "kristallTand",
          till: { varld: "skymningsskogen", rum: "portalglantan", x: 2, y: 2.3, riktning: "ner" },
          prat: [{ rader: ["En gammal stenport. Inuti är det mörkt och stilla.", "Den verkar sova."] }] },
        { typ: "piedestal", x: 7.5, y: 4, kraver: "ljussten", flagga: "kristallTand",
          fore: ["En tom piedestal. Här borde Ljusstenen vila.", "Utan den sover kristallen."],
          efter: [
            "Ljusstenen flammar upp! Ett varmt sken sprider sig genom templet och ut över hela Mossmarken.",
            "Fåglarna börjar sjunga igen. Små ljusflugor dansar i luften.",
            "Du har väckt ljuset i Mossmarken!",
            "Bakom piedestalen börjar den gamla portalen surra och skimra. Ställ dig framför den och tryck A om du vågar..."
          ],
          klar: ["Ljusstenen glöder lugnt och varmt."] }
      ]
    },

    backen: {
      namn: "Bäckstranden",
      plats: [2, 1],
      karta: [
        "TTTTTTTTTTT~~TTT",
        "T,......,.S~~S,T",
        "T.........S~~S.T",
        "T..b......S~~S.T",
        "T.........S~~S.T",
        ":::::::::::==:::",
        "T.........S~~S.T",
        "T....b....S~~S.T",
        "T,........S~~S.T",
        "T.....,...S~~S,T",
        "TTTTTTTTTTT~~TTT"
      ],
      saker: [
        { typ: "npc", namn: "Bo", figur: "fiskare", x: 9, y: 2, prat: [
          { om: "trollBesegrat", rader: ["Trollet sprang förbi mig alldeles nyss, med svansen mellan benen! Bra gjort.", "Fisken nappar bättre nu, tror jag."] },
          { rader: [
            "Hej på dig. Jag heter Bo. Jag metar, fast inget nappar idag.",
            "Det bor ett troll i gläntan bortom bron. Det har varit på dåligt humör i flera dagar.",
            "Ett råd: trollet är starkt men inte så klokt. När det tar sats och rusar mot dig – kliv åt sidan!",
            "Springer det huvudet före in i något hårt blir det yrt en stund. Det är då du ska knacka till det."
          ] }
        ] },
        { typ: "bagge", x: 6, y: 8 },
        { typ: "bagge", x: 3, y: 2 }
      ]
    },

    trollgantan: {
      namn: "Trollets glänta",
      plats: [3, 1],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T##....,.....##T",
        "T#............#T",
        "T..............T",
        "T....,.........T",
        ":..............T",
        "T.........,....T",
        "T..............T",
        "T#....,.......#T",
        "T##..........##T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "troll", namn: "Trollet", x: 7, y: 4, hp: 3, flagga: "trollBesegrat", inte: "trollBesegrat",
          halsning: [
            "GRRUMF! Vem trampar i MIN glänta?",
            "Den glittriga stenen är MIN nu! Den lyser så fint i min håla.",
            "Gå hem, lilla stövel! ...Inte? Då ska du få se!"
          ],
          slut: [
            "Trollet snurrar runt, tappar en glittrande sten och sätter sig tungt på rumpan.",
            "\"Aj då... Okej, okej. Du får ta den. Jag ville bara ha något fint att titta på.\"",
            "Trollet lufsar sakta iväg in i skogen."
          ] },
        { typ: "sak", sak: "ljussten", x: 7.5, y: 5, om: "trollBesegrat", inte: "tagitLjussten", flagga: "tagitLjussten",
          text: ["Du fick Ljusstenen!", "Den är varm i handen och lyser svagt. Den hör hemma i templet i norr."] }
      ]
    },

    dammen: {
      namn: "Näckrosdammen",
      plats: [1, 2],
      karta: [
        "TTTTTTT..TTTTTTT",
        "T,.....::.....,T",
        "T......::......T",
        "T..~~~~~~~~~...T",
        "T.~~n~~~~~n~~..T",
        "T.~~~~~n~~~~~..T",
        "T..~~~~~~~n~...T",
        "T..............T",
        "T,..........bbbT",
        "T.....,.....b.bT",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "npc", namn: "Kväk", figur: "groda", x: 2, y: 7, prat: [
          { om: "hjartaDammen", rader: ["Kväk! Nu glittrar det inte längre i buskarna. Bra!"] },
          { rader: [
            "Kväk. Jag heter Kväk. Det är inte så originellt, men det är mitt.",
            "Någonting glittrar bakom buskarna i sydöstra hörnet. Jag kommer inte åt det, jag har ju inga händer.",
            "Och kom ihåg: ett troll som är yrt i huvudet är ett snällt troll. Kväk."
          ] }
        ] },
        { typ: "sak", sak: "hjarta", x: 13, y: 9, inte: "hjartaDammen", flagga: "hjartaDammen",
          text: ["Du hittade en hjärtbehållare!", "Du orkar lite mer nu."] }
      ]
    }
  }
};
