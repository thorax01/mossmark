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
// Fler tecken och saker (lyktor, grottor, fladdermöss ...) beskrivs i skymningsskogen.js
// och frostfjallet.js. Några som används här:
//   h  högt gräs (går att gå igenom och slå av)   v  grunt vatten (kräver stövlar)
//   blomma   stjärnblomma att samla, flagga = unikt namn
//   gomd: true   saken syns först när busken/gräset under den är borta eller stenen flyttad
// I "prat" kan en rad också ha tar: sak (figuren tar saken) och poang: antal.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.mossmarken = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "kapp", text: "Prata med Ylva vid stugan i Gläntan. Hon har något åt dig." },
    { inte: "hagGrind", text: "I Hagen, västerut från Gläntan: knuffa stenen ner i gropen bland de grå stenarna. Då öppnas grinden i norr." },
    { inte: "klangLost", text: "I Sånglunden, norr om Hagen: knacka på sångstenarna i ordningen blå, grön, guld." },
    { om: "kistaLunden", inte: "tempelOppet", text: "Nyckeln passar templets dörr i Stenringen, norr om Gläntan. Gå in i dörren med nyckeln." },
    { inte: "kistaLunden", text: "Kistan i Sånglunden dyker upp när sångstenarna har sjungit rätt." },
    { inte: "trollBesegrat", text: "Trollet bor österut, bortom Bäckstranden. Kliv åt sidan när det rusar. När det krockar med något blir det yrt – slå då!" },
    { inte: "kristallTand", text: "Ta Ljusstenen till piedestalen i templet i Stenringen." },
    { inte: "besokt_skymningsskogen", text: "Portalen bakom piedestalen i templet är vaken. Gå fram till den och tryck A." },
    { text: "Det viktigaste i Mossmarken är klart! Se 🎒 → Karta och Hemligheter för det som är kvar – till exempel en brunn i Gläntan och ett slott öster om Stenringen." }
  ],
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
  resa: { rum: "templet", x: 7.5, y: 2.4 }, // dit snabbresor till Mossmarken går
  // Hemliga rum med ledtrådar (visas på sakskärmen). Ett rum räknas när man har varit där.
  hemligheter: [
    { rum: "mossgrottan", namn: "Mossgrottan", ledtrad: "En av buskarna i Hagen låter ihålig när man knackar på den." },
    { rum: "skalbaggsgropen", namn: "Skalbaggsgropen", ledtrad: "Ett stenblock i Bäckstrandens nordvästra hörn. Något som smäller behövs." },
    { rum: "ravgrytet", namn: "Rävgrytet", ledtrad: "I Sånglundens nordöstra hörn växer ett taggsnår som ingen käpp biter på." },
    { rum: "vindgrottan", namn: "Vindgrottan", ledtrad: "I Trollets glänta, längst åt öster, viskar vinden bakom ett taggsnår. Där ligger något som kan bära dig mellan världarna." }
  ],
  musik: "lugn",

  rum: {
    akademin: {
      namn: "Kunskapsakademin",
      inne: true,
      morker: 0.05,
      musik: "tempel",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WHHHHHHHHHHHHHHW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWOOWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "glantan", x: 4, y: 4.3, riktning: "ner" } }],
      saker: [
        { typ: "tavla", slag: "geografi", x: 1.5, y: 2 },
        { typ: "tavla", slag: "ord", x: 4.5, y: 2 },
        { typ: "tavla", slag: "engelska", x: 7.5, y: 2 },
        { typ: "tavla", slag: "klocka", x: 10.5, y: 2 },
        { typ: "tavla", slag: "musik", x: 13.5, y: 2 },
        { typ: "tavla", slag: "medaljer", x: 7.5, y: 5.5 },
        { typ: "fackla", x: 2, y: 8, tand: true },
        { typ: "fackla", x: 13, y: 8, tand: true },
        { typ: "npc", namn: "Magister Kväk", figur: "groda", x: 3, y: 6, prat: [
          { rader: [
            "Kväk! Välkommen till Kunskapsakademin. Ylva lånar ut sin stuga till mig – hon var själv lärare en gång.",
            "Tavlorna längs väggen: geografi, ordgåtor, engelska, klockan och musikminnet. Gå fram och tryck A.",
            "Varje ämne har tre nivåer. Minst 75 % rätt ger brons på Lätt, silver på Medel och guld på Svår.",
            "Medaljtavlan mitt i rummet visar alla dina medaljer – också för kemin, formlerna och mönstren ute i världen.",
            "Och den som tar guld får en hjärtbehållare. Kväk!"
          ] }
        ] }
      ]
    },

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
        "T.......:.,.hh.T",
        "T.s.....:...hhhT",
        "T,hh....:.....,T",
        "TTTTTTT::TTTTTTT"
      ],
      skyltar: {
        "2,8": ["GLÄNTAN", "Norrut: Stenringen. Västerut: Hagen.\nÖsterut: Bäcken. Söderut: Dammen."]
      },
      dorrText: ["Ylvas stuga. Det luktar nybakat bröd härinne."],
      dorrar: [{ x: 4, y: 3, till: { rum: "akademin", x: 7.5, y: 8.4, riktning: "upp" } }],
      saker: [
        { typ: "portal", figur: "lovtrad", x: 13, y: 2, om: "kristallTand", till: { varld: "arstidsdalen", rum: "dalporten", x: 2, y: 2.4, riktning: "ner", namn: "Årstidsdalen" } },
        { typ: "blomma", x: 12, y: 4, gomd: true, flagga: "blomma_glantan" },
        { typ: "brunn", x: 10, y: 2, till: { varld: "djupgruvan", rum: "gruvingangen", x: 7.5, y: 6.4, riktning: "ner" },
          text: ["En gammal brunn. Den är torr – och längst ner skymtar gamla gruvgångar.", "Du klättrar ner för den rangliga stegen..."] },
        { typ: "npc", namn: "Ylva", figur: "gumma", x: 6, y: 3, prat: [
          { inte: "kapp", rader: [
            "Nej men se, du är vaken! Bra.",
            "Ljuskristallen i Stenringen, norr om här, har slocknat. Därför är allt så blekt.",
            "Någon har tagit Ljusstenen som brukar vila i den. I natt hörde jag ett troll lufsa förbi österut...",
            "Och templets dörr är låst. Nyckeln gömdes i lunden bortom Hagen för länge sedan, sägs det.",
            "Ta min gamla käpp. Den är bra att röja buskar med – och att knacka på saker som behöver knackas på."
          ], ger: "kapp", gerText: ["Du fick Ylvas käpp!", "Tryck A (eller mellanslag) för att svinga den."] },
          { om: "trollBesegrat", inte: "facklaGiven", rader: [
            "Du skrämde bort trollet! Då har du förtjänat den här.",
            "Min gamla fackla. Med den kan du bränna bort buskar och taggsnår – de gömmer ofta saker.",
            "Och det sägs att det finns hemliga rum i varje värld. Titta på dina saker (🎒), där kan du se ledtrådarna."
          ], satt: "facklaGiven", ger: "fackla", gerText: ["Du fick Ylvas fackla!", "Lägg den på B (sakskärmen eller V). Den bränner buskar, gräs och taggsnår."] },
          { om: "brevLevererat", inte: "ylvaTack", rader: [
            "Du har träffat Vide?! Min syster lever!",
            "Och hon tänder lyktor i en by där det alltid är skymning... Det låter precis som henne.",
            "Tack, lilla vandrare. Ta det här – du behöver det mer än jag."
          ], satt: "ylvaTack", poang: 150, ger: "hjarta", gerText: ["Du fick en hjärtbehållare av Ylva!", "Du orkar lite mer nu."] },
          { om: "kristallTand", inte: "brevGivet", rader: [
            "Känner du? Luften glittrar igen. Tack, lilla vandrare.",
            "Och den gamla portalen i templet surrar, säger de...",
            "När jag var ung försvann min syster Vide genom den portalen. Ingen vet vart hon tog vägen.",
            "Om du någonsin hittar henne – ge henne det här."
          ], satt: "brevGivet", ger: "brev", gerText: ["Du fick Ylvas brev!", "Det är förseglat med röd vax och luktar kanel."] },
          { omAlla: ["kristallTand", "manTand", "varTand", "fyrTand"], inte: "besokt_underjorden", rader: [
            "Har du hört? Golvet i Ljusets tempel har öppnat sig. En trappa leder ner i mörkret...",
            "Och därifrån hörs ett dunkande. Var försiktig, lilla vandrare."
          ] },
          { om: "parla", rader: [
            "Oj, en pärla från havet! Vet du vad... jag syr något åt dig.",
            "*syr, syr, syr*",
            "Varsågod: en mantel, med pärlan som spänne. Den skyddar dig mot hårda slag."
          ], tar: "parla", satt: "mantelSydd", poang: 200, ger: "mantel", gerText: ["Du fick Ylvas mantel!", "Nu tar du bara halva skadan när något träffar dig."] },
          { om: "frosseVillBrod", inte: "brodGivet", rader: [
            "En jätte som aldrig har smakat bröd? Det kan vi inte ha!",
            "Här, ta en limpa. Den kom ur ugnen alldeles nyss."
          ], satt: "brodGivet", ger: "brod", gerText: ["Du fick en limpa nybakat bröd!", "Den är varm och doftar kardemumma."] },
          { om: "ylvaTack", inte: "prinsessaFri", rader: [
            "Vide och jag skriver brev till varandra nu. Portalen är en fin brevlåda!",
            "Förresten – öster om Stenringen ligger Silverslottet. Det sägs att prinsessan sitter inlåst där..."
          ] },
          { om: "kristallTand", rader: [
            "Det här kommer Mossmarken att minnas länge.",
            "Har du hittat min syster Vide på andra sidan portalen? Ge henne brevet om du gör det."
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
        "T..b..T..T..q..T",
        "T.....T..T.hhh.T",
        "T...s..........T",
        "T.............::",
        "T....hhh.......T",
        "T..#_#.........T",
        "T..###...b.....T",
        "T,.hhh...,..hh,T",
        "TTTTTTTTTTTTTTTT"
      ],
      grind: "hagGrind",
      platta: "hagGrind",
      dorrar: [{ x: 12, y: 2, till: { rum: "mossgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      plattaText: ["Det klickar under stenen. Uppe vid skogskanten gnisslar grinden upp!"],
      skyltar: {
        "4,4": ["En gammal inristad vers:", "\"Grinden vaknar av tyngd.\nStenen längtar hem till sin grop.\""]
      },
      saker: [
        { typ: "portal", figur: "ladugard", x: 13, y: 7, om: "kristallTand", till: { varld: "bondgarden", rum: "gardsplanen", x: 2, y: 2.4, riktning: "ner", namn: "Bondgården" } },
        { typ: "sten", x: 10, y: 6 },
        // Gömd under stenen – syns när man har knuffat bort den
        { typ: "sak", sak: "hjarta", x: 10, y: 6, gomd: true, inte: "hjartaHagen", flagga: "hjartaHagen",
          text: ["Under stenen låg en hjärtbehållare!", "Du orkar lite mer nu."] },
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
        "T.............jT",
        "T...~~~...,....T",
        "T..~~~~~.......T",
        "T...~~~........T",
        "T,hh...........T",
        "T.hh...,.......T",
        "TT............TT",
        "TTT,...::...,TTT",
        "TTTTTTT..TTTTTTT"
      ],
      dorrar: [{ x: 14, y: 2, till: { rum: "ravgrytet", x: 7.5, y: 8.4, riktning: "upp" } }],
      koder: [{ ordning: ["guld", "bla", "guld", "gron", "gron"], flagga: "guldkappKod",
        text: ["Stenarna sjunger en uråldrig melodi, långsam och vacker...", "Ur marken stiger ett gyllene sken som virvlar runt din käpp!"],
        ger: "guldkapp", gerText: ["Du fick Guldkäppen!", "Käppen slår nu dubbelt så hårt på bossar."] }],
      klang: { ordning: ["bla", "gron", "guld"], flagga: "klangLost", text: ["Stenarna sjunger tillsammans. En kista stiger upp ur mossan!"] },
      saker: [
        { typ: "npc", namn: "Ruva", figur: "uggla", x: 3, y: 2, prat: [
          { om: "knapp", rader: [
            "Hoo! Vad är det som glimmar? En knapp! Den skulle passa perfekt i mitt bo.",
            "Får jag byta? Du kan få en av mina finaste fjädrar."
          ], tar: "knapp", satt: "knappBytt", poang: 50, ger: "fjader", gerText: ["Du bytte till dig en uggelfjäder!", "Den är mjuk som moln. Någon som skriver kanske behöver en penna?"] },
          { om: "kristallTand", rader: ["Hoo. Hör du? Bakom mig klingar en ny portal. Den leder till Tonstaden, där all musik bor... eller bodde."] },
          { om: "klangLost", rader: ["Hoo. Vackert sjöng de. Det var länge sedan sist."] },
          { inte: "kapp", rader: ["Hoo... Utan något att knacka med blir det ingen sång.", "Har du pratat med Ylva i Gläntan?"] },
          { rader: [
            "Hoo... en besökare. Jag är Ruva.",
            "De tre sångstenarna vaktar något gammalt. De vill sjunga i rätt ordning:",
            "Först den som är blå som sjön,\nsedan den som är grön som mossan,\nsist den som glöder som solen.",
            "Knacka på dem med käppen, så får du höra.",
            "Hoo... och en av buskarna i Hagen låter ihålig när man knackar på den."
          ] }
        ] },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_lunden" },
        { typ: "portal", x: 12, y: 1, vaken: true, om: "kristallTand", till: { varld: "tonstaden", rum: "notplatsen", x: 2, y: 2.4, riktning: "ner", namn: "Tonstaden" } },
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
        "T....s.::.....::",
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
      skyltar: { "5,5": ["LJUSETS TEMPEL", "Här vilar Mossmarkens kristall.\nÖsterut: Slottsvägen."] },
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
        { typ: "portal", figur: "trappa", x: 7.5, y: 7, omAlla: ["kristallTand", "manTand", "varTand", "fyrTand"],
          till: { varld: "underjorden", rum: "trappsalen", x: 7.5, y: 3.6, riktning: "ner" } },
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

    slottsvagen: {
      namn: "Slottsvägen",
      plats: [2, 0],
      karta: [
        "TWWWWWWWWWT~~TTT",
        "TWWWWOOWWWT~~TTT",
        "T....::...S~~S.T",
        "T,...::.s.S~~S.T",
        "T....::...S~~S,T",
        ":::::::...S~~S.T",
        "T.........S~~S.T",
        "T..,......S~~S.T",
        "T.........S~~S,T",
        "T,.....,..S~~S.T",
        "TTTTTTTTTTT~~TTT"
      ],
      dorrar: [{ x: [5, 6], y: 1, till: { varld: "slottet", rum: "borggarden", x: 7.5, y: 8.4, riktning: "upp" } }],
      skyltar: { "8,3": ["SILVERSLOTTET", "Prinsessan Linnea har inte synts på länge.\nRiddarna står stilla som stenar..."] },
      saker: [
        { typ: "npc", namn: "Vandraren Vilgot", figur: "fiskare", byt: { y: "n", w: "g", t: "G" }, x: 8, y: 6, prat: [
          { om: "prinsessaFri", rader: ["Har du hört? Prinsessan Linnea är fri! Det var väl du som gjorde det?"] },
          { rader: [
            "Det där är Silverslottet. Förr var det fullt av musik.",
            "Men nu sägs det att en häxa har låst in prinsessan i tornet. Ingen vågar gå in.",
            "Om någon kunde befria henne skulle belöningen bli enorm, säger de."
          ] }
        ] }
      ]
    },

    backen: {
      namn: "Bäckstranden",
      plats: [2, 1],
      dorrar: [{ x: 1, y: 1, till: { rum: "skalbaggsgropen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTTTTTT~~TTT",
        "TQT.....,.S~~S,T",
        "TZ........S~~S.T",
        "T..b......S~~S.T",
        "T.........S~~S.T",
        ":::::::::::==:::",
        "T.........S~~S.T",
        "T....b....S~~S.T",
        "T,.hhh....S~~S.T",
        "T.....,...S~~S,T",
        "TTTTTTTTTTT~~TTT"
      ],
      saker: [
        { typ: "portal", figur: "bonstjalk", x: 8, y: 7, om: "kristallTand", till: { varld: "jattebonan", rum: "gronsakslandet", x: 2, y: 2.4, riktning: "ner", namn: "Jättebönan" } },
        { typ: "npc", namn: "Bo", figur: "fiskare", x: 9, y: 2, prat: [
          { om: "spoTillbaka", rader: ["Med mitt gamla spö nappar det som aldrig förr! Tack igen, vännen."] },
          { om: "spo", rader: [
            "Är det... mitt fiskespö?! Var i hela friden hittade du det?",
            "I ett träsk i en annan värld? Bäcken måste vara mycket längre än jag trodde!",
            "Här, ta den här. Den fastnade i mitt nät för länge sedan, och jag har aldrig vetat vad jag ska göra med den."
          ], tar: "spo", satt: "spoTillbaka", poang: 150, ger: "hjarta", gerText: ["Du fick en hjärtbehållare av Bo!", "Du orkar lite mer nu."] },
          { om: "trollBesegrat", rader: [
            "Trollet sprang förbi mig alldeles nyss, med svansen mellan benen! Bra gjort.",
            "Fast nu har jag inget att fiska med. Mitt spö drev iväg med strömmen igår.",
            "Bäcken rinner ner i marken bortom trollets glänta. Vem vet vart den tar vägen..."
          ] },
          { rader: [
            "Hej på dig. Jag heter Bo. Jag metar, fast inget nappar idag.",
            "Det bor ett troll i gläntan bortom bron. Det har varit på dåligt humör i flera dagar.",
            "Ett råd: trollet är starkt men inte så klokt. När det tar sats och rusar mot dig – kliv åt sidan!",
            "Springer det huvudet före in i något hårt blir det yrt en stund. Det är då du ska knacka till det."
          ] }
        ] },
        { typ: "bagge", x: 6, y: 8 },
        { typ: "bagge", x: 3, y: 2 },
        { typ: "sak", sak: "hjarta", x: 3, y: 3, gomd: true, inte: "hjartaBacken", flagga: "hjartaBacken",
          text: ["Busken gömde en hjärtbehållare!", "Du orkar lite mer nu."] }
      ]
    },

    trollgantan: {
      namn: "Trollets glänta",
      plats: [3, 1],
      dorrar: [{ x: 14, y: 4, till: { rum: "vindgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T##....,.....##T",
        "T#............#T",
        "T..............T",
        "T....,........jT",
        ":..............T",
        "T.hh......,.hh.T",
        "T..............T",
        "T#....,.......#T",
        "T##..........##T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "troll", namn: "Trollet", x: 7, y: 4, hp: 3, flagga: "trollBesegrat", inte: "trollBesegrat",
          hjalpare: { namn: "Bo", figur: "fiskare", kast: "fisk" },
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
        { typ: "blomma", x: 12, y: 2, flagga: "blomma_troll" },
        { typ: "ekosten", x: 7.5, y: 2, om: "trollBesegrat",
          boss: { typ: "troll", namn: "Trollet", x: 7, y: 4, hp: 5, fart: 1.35, skal: true, revansch: "troll",
            halsning: ["GRRUMF! Du väckte mig! Och nu har jag skaffat HJÄLM!", "Din lilla käpp biter inte på den här gången!"] } },
        { typ: "sak", sak: "ljussten", x: 7.5, y: 5, om: "trollBesegrat", inte: "tagitLjussten", flagga: "tagitLjussten",
          text: ["Du fick Ljusstenen!", "Den är varm i handen och lyser svagt. Den hör hemma i templet i norr."] }
      ]
    },

    ravgrytet: {
      namn: "Rävgrytet",
      inne: true,
      golv: "u",
      morker: 0.85,
      musik: "grotta",
      facklor: { flagga: "ravFacklor", text: ["Alla fyra facklorna brinner! Mitt i grytet glittrar en kista."] },
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuuVVVVuuVVVVuuV",
        "VuuVuuuuuuuuVuuV",
        "VuuVuuuuuuuuVuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuVuuuuuuuuVuuV",
        "VuuVuuuuuuuuVuuV",
        "VuuVVVVuuVVVVuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "lunden", x: 14, y: 3.2, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1 },
        { typ: "fackla", x: 14, y: 1 },
        { typ: "fackla", x: 1, y: 9 },
        { typ: "fackla", x: 14, y: 9 },
        { typ: "kista", x: 7.5, y: 5, om: "ravFacklor", flagga: "kistaRav", innehall: "skatt",
          text: ["Du hittade en skatt!", "Rävens gömda guldmynt glimmar i facklornas sken. +500 poäng!"] },
        { typ: "npc", namn: "Räven Rask", figur: "igelkott", byt: { N: "o", n: "r", s: "w", S: "L" }, x: 5, y: 4, prat: [
          { om: "ravFacklor", rader: ["Du hittade mitt gömställe! Ta guldet, jag har mer på andra ställen.", "Ett tips: i Lyktbyn, där lyktorna inte når, frodas ett taggsnår..."] },
          { rader: ["Vem där? Ingen har hittat mitt gryt förut!", "Det är så mörkt här. Tänd mina fyra facklor i hörnen, så ska du få se något fint."] }
        ] }
      ]
    },

    vindgrottan: {
      namn: "Vindgrottan",
      inne: true,
      golv: "u",
      morker: 0.5,
      musik: "tempel",
      drag: "upp",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuzuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuusV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VzuuuuuuuuuuuuzV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      skyltar: { "14,5": ["Inristat i stenen:", "\"Vinden sjunger sin sång:\nmossa, sol, sjö – och sol igen.\""] },
      klang: { ordning: ["gron", "guld", "bla", "guld"], flagga: "vindKlang", text: ["Stenarna sjunger vindens sång. En virvel av luft lyfter fram en kista!"] },
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "trollgantan", x: 13, y: 4.4, riktning: "ner" } }],
      saker: [
        { typ: "klangsten", farg: "bla", x: 3, y: 3 },
        { typ: "klangsten", farg: "gron", x: 12, y: 3 },
        { typ: "klangsten", farg: "guld", x: 7, y: 6 },
        { typ: "kista", x: 7.5, y: 1.4, om: "vindKlang", flagga: "kistaFlojt", innehall: "flojt",
          text: ["Du hittade Vindflöjten!", "Spela den (lägg den på B, eller tryck Spela på sakskärmen) så bär vinden dig till vilken värld du vill av dem du har besökt."] }
      ]
    },

    skalbaggsgropen: {
      namn: "Skalbaggsgropen",
      inne: true,
      golv: "u",
      morker: 0.35,
      musik: "troll",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VzuuuuuuuuuuuuzV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "backen", x: 1, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "utmaning", id: "skalbagg", namn: "Skalbaggsgropen", slag: "monster", antal: 12, tid: 45, x: 7.5, y: 1.5,
          pris: "hjarta", prisText: ["Du fick en hjärtbehållare!", "Gropens gamla belöning till den som klarar utmaningen."],
          text: ["En gammal sten med en sandklocka inristad.", "Besegra tolv monster innan sanden har runnit ut – 45 sekunder!"] }
      ]
    },

    mossgrottan: {
      namn: "Mossgrottan",
      inne: true,
      morker: 0.55,
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VVVVVuuuuuuVVVVV",
        "VVVVVuuzuuuVVVVV",
        "VVVVVVVGGVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuzuuuuuuuuuuzuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VzuuuuuuuuuuuuzV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      grind: "mossMal",
      malen: { flagga: "mossMal", text: ["Båda tavlorna lyser! Med ett skrapande ljud glider grinden upp."] },
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "hagen", x: 12, y: 3.2, riktning: "ner" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 6, flagga: "kistaSlangbella", innehall: "slangbella",
          text: ["Du hittade en slangbella!", "Skjut med B (X på tangentbordet). Pröva på tavlorna högst upp på väggen!"] },
        { typ: "mal", x: 2, y: 3 },
        { typ: "mal", x: 13, y: 3 },
        { typ: "kista", x: 7.5, y: 1.2, flagga: "kistaMossgrotta", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Grottan var visst inte så tom som den såg ut."] }
      ]
    },

    dammen: {
      namn: "Näckrosdammen",
      plats: [1, 2],
      karta: [
        "TTTTTTT..TTTTTTT",
        "T,.....::.....,T",
        "T.hhh..::..hh..T",
        "T..~~~~~~~~~...T",
        "T.~~n~~S~~n~~..T",
        "T.~~~~~v~~~~~..T",
        "T..~~~~v~~n~...T",
        "T..............T",
        "T,..........bbbT",
        "T.....,.....b.bT",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "npc", namn: "Kväk", figur: "groda", x: 2, y: 7, prat: [
          { inte: "knappGiven", rader: [
            "Kväk! Titta vad jag hittade på botten av dammen: en glänsande knapp!",
            "Jag har inga fickor, så du får den. Kanske vill någon som gillar glittriga saker byta till sig den?"
          ], satt: "knappGiven", ger: "knapp", gerText: ["Du fick en glänsande knapp!", "Den blänker som guld."] },
          { om: "hjartaDammen", rader: ["Kväk! Nu glittrar det inte längre i buskarna. Bra!"] },
          { rader: [
            "Kväk. Jag heter Kväk. Det är inte så originellt, men det är mitt.",
            "Någonting glittrar bakom buskarna i sydöstra hörnet. Jag kommer inte åt det, jag har ju inga händer.",
            "Och kom ihåg: ett troll som är yrt i huvudet är ett snällt troll. Kväk."
          ] }
        ] },
        { typ: "blomma", x: 7, y: 4, flagga: "blomma_dammen" },
        { typ: "portal", figur: "svampportal", x: 14, y: 7, om: "kristallTand", till: { varld: "pyttelandet", rum: "maskrosangen", x: 2, y: 2.4, riktning: "ner", namn: "Pyttelandet" } },
        { typ: "sak", sak: "hjarta", x: 13, y: 9, inte: "hjartaDammen", flagga: "hjartaDammen",
          text: ["Du hittade en hjärtbehållare!", "Du orkar lite mer nu."] }
      ]
    }
  }
};
