// Skymningsskogen – den andra världen, bakom portalen i Ljusets tempel.
//
// Här är det alltid skymning. Nattskuggan har slagit sönder månen och de tre
// skärvorna har fallit ner i skogen. Man behöver en lykta (Mor Vide i Lyktbyn),
// tre månskärvor (Svampdungen, Glimmergrottan och Dimträsket) och sedan modet
// att möta Nattskuggan på Månhöjden.
//
// Samma tecken som i mossmarken.js, plus:
//   D  gran              M  jättesvamp       m  lysande svampar (på gräs)
//   u  grottgolv         V  grottvägg        z  lysande svampar (på grottgolv)
//   Q  grottöppning (fungerar som dörr, se "dorrar")
//
// Nya saker:
//   fackla      lykta på stolpe. tand: true = lyser från början, tandOm: flagga.
//               Tänds med käppen (eller A) när man har en lykta.
//               Rummets "facklor": { flagga, tid, text } – när alla lyser sätts flaggan.
//               tid = hur många bilder (60 per sekund) en lykta lyser innan den slocknar.
//   fladdermus  fladdrar omkring och dyker ibland mot spelaren
//   skugga      Nattskuggan. Går bara att träffa nära en tänd lykta, och blåser ut lyktor.
//
// Rum kan ha "morker" (0–1) och "morkerTand" (mörker när världens ljus är tillbaka).
// Dörrar kan ha "kraver" + "nejText" (t.ex. en mörk grotta som kräver lykta).

window.VARLDAR = window.VARLDAR || {};

VARLDAR.skymningsskogen = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "lykta", text: "Gå söderut till Lyktbyn och prata med Mor Vide. Hon har en lykta åt dig." },
    { inte: "svampFacklor", text: "I Svampdungen (västerut): tänd alla tre lyktorna med käppen, snabbt efter varandra – de slocknar efter en stund." },
    { inte: "grottGrind", text: "Glimmergrottan ligger i Svampdungens klippa. Knuffa båda stenarna till varsin platta." },
    { inte: "klangTrask", text: "I Dimträsket (österut): Toves visa i Lyktbyn ger ordningen – guld, blå, grön, blå." },
    { inte: "skarvorKlara", text: "Du behöver tre månskärvor: i Svampdungen, i Glimmergrottan och i Dimträsket." },
    { inte: "skuggaBesegrad", text: "Gå norrut till Månhöjden. Nattskuggan går bara att träffa nära en tänd lykta – stå vid en lykta tills den kommer dit, och slå." },
    { inte: "manTand", text: "Lägg Månljuset i Månlyktan på Månhöjden." },
    { inte: "besokt_frostfjallet", text: "En ny portal har vaknat på Månhöjden." },
    { text: "Det viktigaste i Skymningsskogen är klart! Se 🎒 → Karta och Hemligheter för det som är kvar." }
  ],
  namn: "Skymningsskogen",
  start: { rum: "portalglantan", x: 2, y: 2.3, riktning: "ner" },
  vakna: { rum: "portalglantan", x: 5, y: 4.6, riktning: "ner" },
  vaknaText: ["Du vaknar i mossan bredvid portalen.", "Tindra: \"Där är du ju! Vila lite. Skogen springer ingenstans.\""],
  intro: [
    "Portalen surrar, världen snurrar – och plötsligt står du i en blå, tyst skog.",
    "Här verkar det alltid vara skymning. Svampar lyser svagt i mossan, men himlen är mörk och någon måne syns inte till.",
    "En liten igelkott med en ryggsäck kikar nyfiket på dig."
  ],
  // Gräs och träd får blågröna toner i den här världen
  farger: { g: "#3f7468", G: "#22423f", l: "#79b39a", t: "#a59a8c", T: "#cdc2ae" },
  morker: 0.42, morkerTand: 0.12, morkerFarg: "12,10,40",
  flugFlagga: "manTand",
  resa: { rum: "portalglantan", x: 2, y: 2.3 },
  hemligheter: [
    { rum: "glodgrottan", namn: "Glödgrottan", ledtrad: "En sprucken klippa i Svampdungens nordvästra hörn. Den går inte att slå sönder med en käpp." },
    { rum: "glimmerkallaren", namn: "Glimmerkällaren", ledtrad: "I Lyktbyns sydvästra hörn, där lyktorna inte når, frodas ett taggsnår." }
  ],
  musik: "skymning",

  rum: {
    portalglantan: {
      namn: "Portalgläntan",
      plats: [1, 1],
      karta: [
        "DDDDDDDGGDDDDDDD",
        "D.::...::.s,..mD",
        "D.::...::......D",
        "D......::...m..D",
        "D,.....::......D",
        "::::::::::::::::",
        "D.hhm..::......D",
        "D..s...::..hh,.D",
        "D......::..mhh.D",
        "Dm.....::.....,D",
        "DDDDDDD::DDDDDDD"
      ],
      grind: "skarvorKlara",
      skyltar: {
        "10,1": ["MÅNHÖJDEN", "Grinden öppnas bara för den som bär månens ljus."],
        "3,7": ["PORTALGLÄNTAN", "Västerut: Svampdungen. Österut: Dimträsket.\nSöderut: Lyktbyn. Norrut: Månhöjden."]
      },
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "mossmarken", rum: "templet", x: 7.5, y: 2.4, riktning: "ner" } },
        { typ: "npc", namn: "Tindra", figur: "igelkott", x: 5, y: 3, prat: [
          { om: "manTand", rader: [
            "Titta upp! Månen lyser igen.",
            "Tack, vandrare. Nu hittar alla hem i Skymningsskogen. Portalen här tar dig tillbaka till Mossmarken när du vill.",
            "Och har du sett? Uppe på Månhöjden har en ny portal vaknat. Det blåser kallt ur den..."
          ] },
          { om: "skarvorKlara", rader: [
            "Du har Månljuset! Grinden till Månhöjden står öppen nu.",
            "Men akta dig för Nattskuggan där uppe. Den tål inte starkt ljus – lura den nära en tänd lykta!"
          ] },
          { om: "lykta", rader: [
            "Bra, du har en lykta! Med den kan du tända andra lyktor – svinga käppen mot dem.",
            "Månens skärvor föll ner på tre platser: i Svampdungen i väster, i grottan bakom den, och i Dimträsket i öster."
          ] },
          { rader: [
            "Oj! Kom du genom den gamla portalen? Ingen har gjort det på hundra år!",
            "Jag heter Tindra. Jag samlar svampar och sorgsna historier.",
            "Här är den sorgligaste: för tre nätter sedan svepte Nattskuggan förbi och slog sönder månen. Skärvorna regnade ner över skogen.",
            "Utan månen hittar ingen hem, och det blir mörkare för varje natt.",
            "Gå söderut till Lyktbyn och fråga efter Mor Vide. Hon har lyktor till alla som behöver."
          ] }
        ] }
      ]
    },

    lyktbyn: {
      namn: "Lyktbyn",
      plats: [1, 2],
      morker: 0.5, morkerTand: 0.15,
      musik: "lykta",
      karta: [
        "DDDDDDD::DDDDDDD",
        "D.RRR..::..RRR.D",
        "D.HdH..::..HdH.D",
        "D......::......D",
        "D..::::::::::..D",
        "D..:...,,...:..D",
        "D..:.......s:..D",
        "D..::::::::::..D",
        "D.,..........bbD",
        "Dj....m......b,D",
        "DDDDDDDDDDDDDDDD"
      ],
      dorrText: ["Det lyser varmt i fönstret, men dörren är stängd."],
      dorrar: [{ x: 1, y: 9, till: { rum: "glimmerkallaren", x: 7.5, y: 8.4, riktning: "upp" } },
               { x: 12, y: 2, till: { rum: "observatoriet", x: 7.5, y: 8.4, riktning: "upp" } }],
      skyltar: { "11,6": ["LYKTBYN", "Här lyser det alltid.\nI huset till höger bor Räknemästaren – knacka på!"] },
      saker: [
        { typ: "portal", figur: "nackrosportal", x: 13, y: 5, om: "manTand", till: { varld: "grodtrasket", rum: "strandkanten", x: 2, y: 2.4, riktning: "ner", namn: "Grodträsket" } },
        { typ: "sak", sak: "hjarta", x: 14, y: 8, gomd: true, inte: "hjartaLyktbyn", flagga: "hjartaLyktbyn",
          text: ["Bakom busken låg en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "blomma", x: 13, y: 9, gomd: true, flagga: "blomma_lyktbyn" },
        { typ: "fackla", x: 6, y: 3, tand: true },
        { typ: "fackla", x: 9, y: 3, tand: true },
        { typ: "fackla", x: 3, y: 8, tand: true },
        { typ: "fackla", x: 12, y: 8, tand: true },
        { typ: "npc", namn: "Mor Vide", figur: "gumma", byt: { p: "b", P: "c" }, x: 5, y: 5, prat: [
          { inte: "lykta", rader: [
            "Nämen, en främling! Och utan lykta, i den här mörka skogen?",
            "Jag är Mor Vide. Jag tänder byns lyktor varje kväll – fast det har blivit tungt sedan månen försvann.",
            "Här, ta den här. Den slocknar aldrig, och med den kan du tända andra lyktor.",
            "Knacka bara på dem med käppen."
          ], ger: "lykta", gerText: ["Du fick en lykta!", "Den lyser upp runt dig. Svinga käppen mot en släckt lykta för att tända den."] },
          { om: "brev", rader: [
            "Vad är det där? Ett brev... Den här handstilen känner jag igen!",
            "Ylva! Min lillasyster Ylva! Hon lever, och hon minns mig!",
            "Jag gick genom portalen när jag var ung och hittade aldrig tillbaka. Här blev jag kvar och tände lyktor.",
            "Tack, kära du. Ta mina gamla vadarstövlar – med dem kan du gå i grunt vatten. Jag vadar inte så mycket nuförtiden.",
            "Och hälsa Ylva att jag har det bra."
          ], tar: "brev", satt: "brevLevererat", poang: 150, ger: "stovlar",
            gerText: ["Du fick vadarstövlar!", "Nu kan du vada genom grunt, ljusare vatten. Kanske finns det platser du inte kunnat nå förut?"] },
          { om: "manTand", rader: ["Jag behöver knappt tända lyktorna längre. Vilken härlig natt!"] },
          { rader: [
            "Grottan i Svampdungen är kolsvart. Utan lyktan hade du inte vågat dig in där.",
            "Sölve säger att det ekar bakom den spruckna klippan i dungens hörn. Men den går nog inte att slå sönder med en käpp.",
            "Här i byn slocknar lyktorna aldrig – men ute i skogen är det annorlunda."
          ] }
        ] },
        { typ: "npc", namn: "Tove", figur: "fiskare", byt: { y: "r", w: "P" }, x: 10, y: 5, prat: [
          { om: "fjader", rader: [
            "En uggelfjäder! Den blir en perfekt penna.",
            "Nu kan jag äntligen skriva ner min nya visa... skriv, skriv... Klart!",
            "Ta notbladet, det är till dig. Sjung den för någon som behöver muntras upp."
          ], tar: "fjader", satt: "fjaderBytt", poang: 50, ger: "notblad", gerText: ["Du fick Toves notblad!", "En visa om en snöuggla som längtar efter sång."] },
          { om: "klangTrask", rader: ["Hörde du hur stenarna sjöng? Min visa! De kom ihåg den!"] },
          { rader: [
            "Tralala... Jag är Tove. Jag brukar spela fiol, men idag sjunger jag bara.",
            "Det här är Månens visa. Den sägs få sångstenarna i Dimträsket att vakna:",
            "\"Först solen som somnar,\nsen sjön som är blå,\nsen mossan som sover,\nsist sjön igen – så!\"",
            "Jag vet inte riktigt vad den betyder. Men den är fin."
          ] }
        ] },
        { typ: "npc", namn: "Lill-Måns", figur: "igelkott", byt: { N: "E", n: "e" }, x: 8, y: 8, prat: [
          { om: "manTand", rader: ["Du var på Månhöjden! Och du kom tillbaka! Jag ska också bli äventyrare."] },
          { rader: ["Mamma säger att man inte får gå upp till Månhöjden.", "Där bor Nattskuggan! Den är rädd för ljus, men den är ändå läskig."] }
        ] }
      ]
    },

    svampdungen: {
      namn: "Svampdungen",
      plats: [0, 1],
      morker: 0.55, morkerTand: 0.2,
      flugor: true,
      karta: [
        "DDDDDDDDDDDDDDDD",
        "DK#Q##MM...m.MMD",
        "D.....M....m...D",
        "D.m.........m..D",
        "DM......m......D",
        "D.....m........:",
        "D..m......hh.M.D",
        "DM......m.hh...D",
        "D...m......m...D",
        "DMM.......m..MMD",
        "DDDDDDDDDDDDDDDD"
      ],
      facklor: { flagga: "svampFacklor", tid: 540, text: ["Alla tre lyktorna brinner! Mitt i dungen glittrar något till."] },
      dorrar: [{ x: 3, y: 1, kraver: "lykta", nejText: ["Grottan är kolsvart.", "Utan något som lyser vågar du inte gå in."],
                 till: { rum: "grottan", x: 7.5, y: 8.4, riktning: "upp" } },
               { x: 1, y: 1, kraver: "lykta", nejText: ["Det är kolsvart därinne."], till: { rum: "glodgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      saker: [
        { typ: "portal", figur: "spokport", x: 13, y: 4, om: "manTand", till: { varld: "spokslottet", rum: "porten", x: 2, y: 2.4, riktning: "ner", namn: "Spökslottet" } },
        { typ: "blomma", x: 14, y: 8, flagga: "blomma_svamp" },
        { typ: "fackla", x: 2, y: 2 },
        { typ: "fackla", x: 13, y: 2 },
        { typ: "fackla", x: 4, y: 9 },
        { typ: "kista", x: 8, y: 5, om: "svampFacklor", flagga: "kistaSvamp", innehall: "skarva",
          text: ["Du hittade en månskärva!", "Den är sval och lyser som frost i månsken."] },
        { typ: "npc", namn: "Sölve", figur: "snigel", x: 11, y: 7, prat: [
          { om: "solveTack", rader: ["Solrosen... lyser... varje... dag.", "Den... är... min... bästa... vän.", "Tack... vän."] },
          { om: "solros", rader: [
            "Är... det... en... SOLROS?!",
            "Den... ser... ju... ut... som... en... liten... sol...",
            "Jag... har... burit... på... den... här... i... hundra... år.", "Långsamt.", "Nu... är... den... din."
          ], tar: "solros", satt: "solveTack", poang: 150, ger: "hjarta", gerText: ["Du fick en hjärtbehållare av Sölve!", "Den är lite slemmig, men fin."] },
          { om: "svampFacklor", rader: [
            "Sååå... fint... ljus...",
            "Men... riktigt... solsken... har... jag... aldrig... sett.",
            "Det... sägs... att... det... finns... blommor... som... ser... ut... som... solen.", "Solrosor.", "Tänk... att... få... se... en..."
          ] },
          { inte: "lykta", rader: ["Hej... jag... heter... Sölve.", "Lyktorna... här... är... släckta.", "Mor... Vide... i... byn... har... eld."] },
          { rader: [
            "Lyktorna... här... slocknar... fort.",
            "Tänd... alla... tre... innan... den... första... slocknar.",
            "Själv... hinner... jag... aldrig."
          ] }
        ] }
      ]
    },

    grottan: {
      namn: "Glimmergrottan",
      inne: true,
      morker: 0.94,
      morkerFarg: "4,4,14",
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VVVVVVuuuuVVVVVV",
        "VVVVVVuzuuVVVVVV",
        "VVVVVVVGGVVVVVVV",
        "VuuuuuuuuuuuuzuV",
        "Vu_uuuuuuuuu_uuV",
        "VuuuuVVuuVVuuuuV",
        "VuuuuVuuuuVuuuuV",
        "VzuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuzV",
        "VVVVVVVQQVVVVVVV"
      ],
      grind: "grottGrind",
      platta: "grottGrind",
      plattaText: ["Båda stenarna ligger på plats. Längre in i grottan gnisslar en grind upp!"],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "svampdungen", x: 3, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "blomma", x: 9, y: 2, flagga: "blomma_grotta" },
        { typ: "sten", x: 2, y: 7 },
        { typ: "sten", x: 13, y: 8 },
        { typ: "fladdermus", x: 4, y: 8 },
        { typ: "fladdermus", x: 11, y: 4 },
        { typ: "kista", x: 7.5, y: 1.2, flagga: "kistaGrotta", innehall: "skarva",
          text: ["Du hittade en månskärva!", "Den surrar svagt, som om den längtar efter de andra."] }
      ]
    },

    glodgrottan: {
      namn: "Glödgrottan",
      inne: true,
      morker: 0.92,
      morkerFarg: "4,4,14",
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VVVVVVuuuuVVVVVV",
        "VVVVVVuuuuVVVVVV",
        "VVVVVVVGGVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuuVVuuuuuuVVuuV",
        "VuuVVuuzuuuVVuuV",
        "VuuuuuuuuuuuuuuV",
        "VzuuuuuuuuuuuuzV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      grind: "glodMal",
      malen: { flagga: "glodMal", tid: 300, text: ["Alla tre tavlorna glöder på en gång! Grinden längst in gnisslar upp."] },
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "svampdungen", x: 1, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "mal", x: 1, y: 3 },
        { typ: "mal", x: 14, y: 3 },
        { typ: "mal", x: 3, y: 5 },
        { typ: "fladdermus", x: 5, y: 8 },
        { typ: "fladdermus", x: 10, y: 4 },
        { typ: "kista", x: 7.5, y: 1.2, flagga: "kistaGlodgrotta", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den glöder svagt, som grottans svampar."] }
      ]
    },

    glimmerkallaren: {
      namn: "Glimmerkällaren",
      inne: true,
      golv: "u",
      morker: 0.9,
      morkerFarg: "4,4,14",
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuzuuuuuuuuzuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVjVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuzuuuuuuuuuuzuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "lyktbyn", x: 2, y: 8.8, riktning: "ner" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 1.4, flagga: "kistaGlimmer", innehall: "skatt",
          text: ["Du hittade en skatt!", "En kista full av glimmersten. +500 poäng!"] },
        { typ: "fladdermus", x: 4, y: 6 },
        { typ: "fladdermus", x: 11, y: 7 },
        { typ: "npc", namn: "Källarspindeln Vilma", figur: "bagge_1", byt: { p: "E", P: "e", E: "k" }, x: 12, y: 8, prat: [
          { rader: ["Sss... ännu ett taggsnår blockerar vägen längre in.", "Och har du hört? På Frostfjället, i Frostskogens sydvästra hörn, växer ett frostigt snår..."] }
        ] }
      ]
    },

    observatoriet: {
      namn: "Räknemästarens observatorium",
      inne: true,
      morker: 0.2,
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
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "lyktbyn", x: 12, y: 3.3, riktning: "ner" } }],
      saker: [
        { typ: "portal", figur: "teleskop", x: 12, y: 7, om: "manTand", till: { varld: "planetresan", rum: "stationen", x: 2, y: 2.4, riktning: "ner", namn: "Planetresan" } },
        { typ: "fackla", x: 4, y: 2, tand: true },
        { typ: "fackla", x: 11, y: 2, tand: true },
        { typ: "tavla", slag: "matte", x: 7.5, y: 2 },
        { typ: "npc", namn: "Räknemästaren Ugo", figur: "uggla", byt: { n: "E", t: "L", T: "w" }, x: 4, y: 5, prat: [
          { om: "mattePerfekt", rader: ["Hoo! Alla rätt! Du skulle kunna räkna ut stjärnornas banor."] },
          { om: "matteKlar", rader: ["Hoo, bra räknat! Klarar du alla sex rätt får du en extra belöning."] },
          { rader: [
            "Hoo... en besökare! Jag är Ugo, Räknemästaren. Härifrån räknar jag ut hur stjärnorna rör sig.",
            "På griffeltavlan har jag skrivit mina favoritformler.",
            "Gå fram till tavlan och tryck A. Jag förklarar varje formel, och du väljer rätt svar bland fyra.",
            "Fem rätt av sex ger en belöning. Hoo!"
          ] }
        ] }
      ]
    },

    dimtrasket: {
      namn: "Dimträsket",
      plats: [2, 1],
      morker: 0.45, morkerTand: 0.15,
      flugor: true,
      karta: [
        "DDDDDDDDDDDDDDDD",
        "D,b..~~~~~..m..D",
        "Dbb.~~~~~~~....D",
        "D..~~~n~~~~~...D",
        "D..~~~~~~~n~...D",
        ":::=========:::D",
        "D..~~~~~~~~~...D",
        "D...~~n~S~~....D",
        "D....~~vv~..,..D",
        "D,..........m..D",
        "DDDDDDDDDDDDDDDD"
      ],
      klang: { ordning: ["guld", "bla", "gron", "bla"], flagga: "klangTrask", text: ["Stenarna sjunger Månens visa! Ur dimman stiger en kista upp."] },
      saker: [
        { typ: "klangsten", farg: "bla", x: 12, y: 2 },
        { typ: "klangsten", farg: "gron", x: 2, y: 8 },
        { typ: "klangsten", farg: "guld", x: 9, y: 9 },
        { typ: "kista", x: 13, y: 4, om: "klangTrask", flagga: "kistaTrask", innehall: "skarva",
          text: ["Du hittade en månskärva!", "Den är blank som is och darrar lite i handen."] },
        { typ: "npc", namn: "Hedda", figur: "hager", x: 14, y: 7, prat: [
          { om: "klangTrask", rader: ["Kraa. Vackert. Dimman lättar lite när stenarna sjunger."] },
          { rader: [
            "Kraa. Jag är Hedda. Jag står här och väntar på fisk. Det kan ta år.",
            "Sångstenarna i träsket är gamla. De kan bara en enda visa.",
            "Spelkvinnan Tove i Lyktbyn kan den visan, sägs det. Kraa."
          ] }
        ] },
        { typ: "sak", sak: "hjarta", x: 1, y: 1, inte: "hjartaTrask", flagga: "hjartaTrask",
          text: ["Du hittade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "sak", sak: "spo", x: 8, y: 7, inte: "spoHittat", flagga: "spoHittat",
          text: ["Du hittade ett fiskespö!", "Det har \"BO\" inristat i handtaget. Har du träffat någon som heter Bo?"] },
        { typ: "blomma", x: 7, y: 8, flagga: "blomma_trask" },
        { typ: "portal", figur: "lianportal", x: 14, y: 9, om: "manTand", till: { varld: "djungeltemplet", rum: "djungelstigen", x: 2, y: 2.4, riktning: "ner", namn: "Djungeltemplet" } },
        { typ: "fladdermus", x: 4, y: 9 },
        { typ: "bagge", x: 1, y: 6 }
      ]
    },

    manhojden: {
      namn: "Månhöjden",
      plats: [1, 0],
      morker: 0.7, morkerTand: 0.1,
      karta: [
        "DDDDDDDDDDDDDDDD",
        "DD##........##DD",
        "D#............#D",
        "D..I........I..D",
        "D..............D",
        "D......::......D",
        "D......::......D",
        "D..I...::...I..D",
        "D......::......D",
        "D#.....::.....#D",
        "DDDDDDD::DDDDDDD"
      ],
      saker: [
        { typ: "ekosten", x: 4, y: 2, om: "skuggaBesegrad",
          boss: { typ: "skugga", namn: "Nattskuggan", x: 7, y: 3.5, hp: 5, fart: 1.45, revansch: "skugga",
            halsning: ["Sssss... Du väckte mig ur min sköna sten.", "Den här gången blåser jag ut dina lyktor ännu snabbare..."] } },
        { typ: "portal", x: 10, y: 1, om: "manTand", vaken: true,
          till: { varld: "frostfjallet", rum: "portalkronet", x: 2, y: 2.3, riktning: "ner" } },
        { typ: "fackla", x: 2, y: 4, tand: true },
        { typ: "fackla", x: 13, y: 4, tand: true },
        { typ: "fackla", x: 2, y: 8, tand: true },
        { typ: "fackla", x: 13, y: 8, tand: true },
        { typ: "piedestal", x: 7.5, y: 1.4, kraver: "manljus", flagga: "manTand", sten: "manljus", ljusFarg: "200,220,255",
          sparr: "skuggaBesegrad", sparrText: ["Nattskuggan sveper runt Månlyktan. Du kommer inte fram!"],
          fore: ["Månlyktan. Den är tom och kall.", "Här borde månens ljus vila."],
          efter: [
            "Du lägger Månljuset i lyktan. Det blir alldeles tyst...",
            "...och sedan stiger ett silvrigt sken mot himlen. Där uppe tänds månen igen, rund och vit.",
            "Ljusflugor väller fram ur mossan. Långt nere i Lyktbyn hörs någon jubla.",
            "Du har fört tillbaka månen till Skymningsskogen!",
            "Bredvid Månlyktan börjar en gammal portal att glittra som frost. En kall vind blåser ut ur den...",
            "(Portalen i Portalgläntan tar dig hem till Mossmarken när du vill.)"
          ],
          klar: ["Månljuset strålar lugnt ut över skogen."],
          slutBanner: "En ny portal har vaknat!" },
        { typ: "skugga", namn: "Nattskuggan", x: 7, y: 3.5, hp: 3, flagga: "skuggaBesegrad", inte: "skuggaBesegrad",
          hjalpare: { namn: "Tindra", figur: "igelkott", kast: "svamp" },
          halsning: [
            "Sssss... Ett litet ljussken. Hur... irriterande.",
            "Det var jag som slog sönder månen. Mörkret är så mycket skönare.",
            "Och dina små lyktor ska jag blåsa ut, en efter en..."
          ],
          slut: [
            "Nattskuggan fångas i lyktornas sken och krymper ihop till en liten, darrande skugga.",
            "\"Sss... så ljust... Jag ville bara att någon skulle se mig...\"",
            "Skuggan smyger in under en sten. Där är det mörkt och tryggt, och där får den stanna."
          ] }
      ]
    }
  }
};
