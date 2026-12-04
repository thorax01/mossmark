// Jättebönan – bakom bönstjälken i Backen (Mossmarken), när Ljuskristallen lyser.
//
// Jätten Bullerbom har tagit tre gyllene hönor upp till sitt slott i molnen. Rädda Gullan,
// Glittra och Goldie, så öppnas vägen till Jättens slott.
//
// Nya saker:
//   Rutor: % = bönranka (en bro av gröna rankor över himlen).
//   "fro": tryck A (eller slå) för att vattna fröet. Då växer rutorna i rutor till bönrankor.
//   Jätten är ett "troll" med vaggvisa: ["gron", "bla", "guld"]. Han blir aldrig yr av att
//   krocka – men spelar man klockblommorna (klangstenar) i rätt ordning somnar han.
// Elaka: kråkor och sniglar. Snälla: guldhönor, en mullvad och en fågelskrämma.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.jattebonan = {
  ledtradar: [
    { inte: "stjalkVuxen", text: "Vattna det stora fröet i Grönsakslandet (tryck A vid det), så växer bönstjälken upp till molnen." },
    { inte: "gullanFri", text: "I Trädgårdslandet (väster om Grönsakslandet): knuffa stenen åt höger, upp på plattan." },
    { inte: "glittraFri", text: "På Fågelskrämmans åker (öster om Grönsakslandet): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "skafferiLas", text: "På Molnfältet (väster om Molnbryggan) finns en kista med en nyckel. Vattna fröna så växer det broar dit." },
    { inte: "goldieFri", text: "Bakom den låsta dörren på Molnbryggans högra moln ligger Jättens skafferi. Prata med Goldie!" },
    { inte: "jatteBesegrad", text: "Spela klockblommorna i rätt ordning – grön, blå, guld – så somnar jätten. Slå till medan han sover!" },
    { text: "Molnen är fridfulla igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Jättebönan",
  start: { rum: "gronsakslandet", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "gronsakslandet", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar mellan morötterna.", "Molle: \"Va? Är det du? Akta dig för kråkorna – de är fräcka!\""],
  intro: [
    "Du kryper in under bönstjälkens blad – och kommer ut i en stor, grön trädgård.",
    "Högt ovanför, bland molnen, syns ett slott. Marken skakar: BOM... BOM...",
    "\"FI-FAJ-FO-FUM! Mina gyllene hönor ska värpa guld åt MIG!\""
  ],
  farger: { b: "#8fc8f0", B: "#6aa8dc", T: "#f4f8fc", t: "#d6e2ee" },
  flugFlagga: "jatteBesegrad",
  resa: { rum: "gronsakslandet", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "daggmaskgangen", namn: "Daggmaskarnas gång", ledtrad: "I Grönsakslandets södra kant har en sten spruckit. Skjut på den!" }
  ],
  musik: "bona",

  rum: {
    gronsakslandet: {
      namn: "Grönsakslandet",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "daggmaskgangen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T..ffff..ffff..T",
        "T..............T",
        "T..ffff..ffff..T",
        "................",
        "T..............T",
        "T..m.......m...T",
        "T..............T",
        "T,............,T",
        "TTTTTTTTTTTTKTTT"
      ],
      saker: [
        { typ: "portal", figur: "bonstjalk", x: 2, y: 1, vaken: true, till: { varld: "mossmarken", rum: "backen", x: 8, y: 8.4, riktning: "ner", namn: "Mossmarken (Backen)" } },
        { typ: "fro", flagga: "stjalkVuxen", x: 9.5, y: 1, rutor: [[7, 1], [8, 1], [7, 0], [8, 0]],
          text: ["Du vattnar fröet... det växer och växer!", "En jättelik bönstjälk klättrar ända upp till molnen!"] },
        { typ: "npc", namn: "Mullvaden Molle", figur: "mullvad", x: 5, y: 3, prat: [
          { om: "jatteBesegrad", rader: ["Va? Har jätten somnat för gott? Nej då, han har bara blivit snäll. Bra!"] },
          { om: "stjalkVuxen", rader: [
            "Va? Bönstjälken växte! Nu kan du klättra upp till molnen.",
            "Men först: jätten har tagit tre gyllene hönor. Gullan sitter fast i Trädgårdslandet i väster, Glittra på åkern i öster.",
            "Och Goldie är uppe hos jätten. Var försiktig!"
          ] },
          { rader: [
            "Va? Vem där? Jag är Molle, mullvad.",
            "Ser du det stora fröet där uppe? Om man vattnar det växer det en bönstjälk ända upp till molnen!",
            "Gå fram till fröet och tryck A. Det har regnat för lite i år."
          ] }
        ] },
        { typ: "npc", namn: "Fågelskrämman Fia", figur: "fiskare", byt: { b: "y", B: "Y", s: "T" }, x: 11, y: 7, prat: [
          { om: "jatteBesegrad", rader: ["Hm hm. Nu är det lugnt i trädgården igen. Även för en fågelskrämma."] },
          { rader: [
            "Hm hm. Jag är Fia, fågelskrämma. Kråkorna är inte rädda för mig.",
            "Uppe i molnen växer det broar om man vattnar fröna. Tryck A vid dem!",
            "Och bakom den spruckna stenen i södra kanten bor daggmaskarna..."
          ] }
        ] },
        { typ: "bagge", figur: "krake", fart: 0.55, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 3, flagga: "blomma_gronsakslandet" }
      ]
    },

    tradgarden: {
      namn: "Trädgårdslandet",
      plats: [0, 2],
      platta: "gullanFri",
      grind: "gullanFri",
      plattaText: ["Stenen rullar upp på plattan – klonk!", "Hönshusets dörr öppnas. Gullan är fri!"],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T.ffff......T..T",
        "T.f..f.........T",
        "T.f..f.........T",
        "T.fGGf..........",
        "T..............T",
        "T.........._T..T",
        "T..............T",
        "T...T....m.....T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "sten", x: 6, y: 7 },
        { typ: "npc", namn: "Guldhönan Gullan", figur: "guldhona", x: 3.5, y: 3.5, prat: [
          { om: "jatteBesegrad", rader: ["Kluck kluck! Jag ska värpa ett guldägg bara åt dig!"] },
          { om: "gullanFri", rader: [
            "Kluck! Fri! Tack! Jag heter Gullan.",
            "Jätten stampar så att marken skakar. Ingen käpp biter på honom.",
            "Men han älskar vaggvisor! Uppe i slottet finns tre klockblommor. Spela grön, blå och sist guld!"
          ] },
          { rader: [
            "Kluck! Hjälp! Jag sitter instängd!",
            "Dörren öppnas om stenen hamnar på plattan. Knuffa den åt höger!"
          ] }
        ] },
        { typ: "npc", namn: "Nyckelpigan Nora", figur: "nyckelpiga", x: 12, y: 4, prat: [
          { rader: ["Om stenen fastnar kan du gå ut och in igen. Då ligger den där den låg först."] }
        ] },
        { typ: "bagge", figur: "snigelond", fart: 0.3, hp: 2, poang: 15, x: 10, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "gullanFri", flagga: "kistaTradgard", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg bland jordgubbarna."] }
      ]
    },

    akern: {
      namn: "Fågelskrämmans åker",
      plats: [2, 2],
      grind: "glittraFri",
      malen: { flagga: "glittraFri", tid: 600, text: ["Alla tre måltavlorna klingar!", "Nätet faller – Glittra är fri!"] },
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T.........ffff.T",
        "T.........f..f.T",
        "T....T....f..f.T",
        "..........fGGf.T",
        "T..............T",
        "T..hhh.....hhh.T",
        "T..hhh.....hhh.T",
        "T..............T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "mal", x: 1, y: 9 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 9 },
        { typ: "npc", namn: "Guldhönan Glittra", figur: "guldhona", byt: { y: "o", Y: "R" }, x: 11.5, y: 3.5, prat: [
          { om: "jatteBesegrad", rader: ["Kluck! Nu glittrar jag av lycka!"] },
          { om: "glittraFri", rader: [
            "Kluck! Tack! Jag heter Glittra.",
            "Goldie, vår minsta, är inlåst i Jättens skafferi uppe i molnen. Dörren finns på Molnbryggan.",
            "Nyckeln ligger ute på Molnfältet. Vattna fröna så växer det broar dit!"
          ] },
          { rader: [
            "Kluck! Hjälp! Jätten slängde ett nät över mig!",
            "Nätet faller om alla tre måltavlorna klingar på en gång. Skjut på dem!"
          ] }
        ] },
        { typ: "bagge", figur: "krake", fart: 0.55, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "snigelond", fart: 0.3, hp: 2, poang: 15, x: 9, y: 9 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_akern" }
      ]
    },

    molnbryggan: {
      namn: "Molnbryggan",
      plats: [1, 1],
      golv: "S",
      grind: ["gullanFri", "glittraFri", "goldieFri"],
      las: {
        flagga: "skafferiLas",
        lastText: ["Skafferidörren är låst. Därinne kluckar någon ledsamt."],
        oppnaText: ["Nyckeln passar! Den stora dörren rullar upp."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "skafferi", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "~~~~~~~GG~~~~~~~",
        "~~~~~~SSSS~~~~~~",
        "~~~~~SSSSSS~~~~~",
        "~~~~~SSSSSS~~~~~",
        "~SSS~~SSSS~~SSS~",
        "SSSS~~~~~~~~SSSL",
        "~SSS~~~~~~~~SSS~",
        "~~~~~SSSSSS~~~~~",
        "~~~~~SSSSSS~~~~~",
        "~~~~~~SSSS~~~~~~",
        "~~~~~~~%%~~~~~~~"
      ],
      saker: [
        { typ: "fro", flagga: "broUpp", x: 6, y: 7, rutor: [[7, 6], [8, 6], [7, 5], [8, 5]],
          text: ["Bönrankorna växer uppåt och bildar en bro till molnet ovanför!"] },
        { typ: "fro", flagga: "broVanster", x: 5, y: 8, rutor: [[4, 7], [4, 6]],
          text: ["Bönrankorna slingrar sig bort till molnet åt vänster!"] },
        { typ: "fro", flagga: "broHoger", x: 10, y: 8, rutor: [[11, 7], [11, 6]],
          text: ["Bönrankorna slingrar sig bort till molnet åt höger!"] },
        { typ: "npc", namn: "Molnfåret Moln-Majken", figur: "bagge_1", byt: { p: "w", P: "C" }, x: 8, y: 2, prat: [
          { om: "jatteBesegrad", rader: ["Bääää! Jätten kliar mig bakom öronen nu. Han är faktiskt ganska mjuk."] },
          { rader: [
            "Bääää! Jag är Moln-Majken. Jag bor här uppe och ser ut som ett moln.",
            "Porten norrut leder till Jättens slott. Den öppnas när alla tre guldhönorna är fria.",
            "Fröna här växer till broar om man vattnar dem. Tryck A vid dem!"
          ] }
        ] },
        { typ: "bagge", figur: "krake", fart: 0.55, poang: 15, x: 7, y: 8 }
      ]
    },

    molnfaltet: {
      namn: "Molnfältet",
      plats: [0, 1],
      golv: "S",
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "~SSSS~~~~~~~~~~~",
        "~SSSS~~~~~~~~~~~",
        "~SSSS~~~~~~~SSS~",
        "~SSSS~~~~~~~SSSS",
        "~SSSS~~~~~~~SSS~",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "fro", flagga: "broFalt", x: 13, y: 4, rutor: [[11, 5], [10, 5], [9, 5], [8, 5], [7, 5], [6, 5], [5, 5]],
          text: ["Bönrankorna växer och växer – en lång bro över himlen!"] },
        { typ: "kista", x: 2, y: 3, flagga: "kistaMolnfalt", innehall: "nyckel",
          text: ["Du hittade jättens skafferinyckel!", "Den är stor som din arm. Den passar dörren på Molnbryggan."] },
        { typ: "npc", namn: "Svalan Svea", figur: "korp", byt: { E: "B", k: "k" }, x: 14, y: 6, prat: [
          { om: "kistaMolnfalt", rader: ["Kvitt! Bra! Flyg – jag menar spring – till skafferiet!"] },
          { rader: [
            "Kvitt! Jag är Svea, svala. Jag flyger högt bland molnen.",
            "Jätten gömde sin skafferinyckel på molnet där borta. Vattna fröet så växer det en bro!"
          ] }
        ] },
        { typ: "bagge", figur: "krake", fart: 0.55, poang: 15, x: 2, y: 5 },
        { typ: "blomma", x: 4, y: 6, flagga: "blomma_molnfaltet" }
      ]
    },

    skafferi: {
      namn: "Jättens skafferi",
      inne: true,
      morker: 0.25,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPxPPPPPPPPxPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPxPPPPPPPPxPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "molnbryggan", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Guldhönan Goldie", figur: "guldhona", byt: { y: "Y", Y: "n" }, x: 7.5, y: 2.5, prat: [
          { om: "jatteBesegrad", rader: ["Kluck! Jätten sa förlåt. Han ville bara ha någon som sjöng för honom när han skulle sova."] },
          { om: "goldieFri", rader: ["Kluck kluck! Nu är vi alla tre fria! Porten till Jättens slott står öppen!"] },
          { satt: "goldieFri", poang: 100, rader: [
            "Kluck! Du kom! Jag trodde att jätten skulle äta upp mig till middag!",
            "Jag heter Goldie. Är Gullan och Glittra fria också? Kluck!",
            "Nu när vi alla tre är fria öppnas porten till Jättens slott, norr om Molnbryggan.",
            "Spela klockblommorna i rätt ordning: grön, blå, guld. Då somnar jätten!"
          ] }
        ] },
        { typ: "bagge", figur: "snigelond", fart: 0.3, hp: 2, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "krake", fart: 0.55, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 5, y: 5, varde: 50, flagga: "skafferiGuld2A" },
        { typ: "guld", x: 10, y: 5, varde: 50, flagga: "skafferiGuld2B" }
      ]
    },

    slottet: {
      namn: "Jättens slott",
      plats: [1, 0],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWPPWWWWWWW"
      ],
      saker: [
        { typ: "klangsten", figur: "klockblomma", farg: "gron", x: 2, y: 8 },
        { typ: "klangsten", figur: "klockblomma", farg: "bla", x: 13, y: 8 },
        { typ: "klangsten", figur: "klockblomma", farg: "guld", x: 7.5, y: 1 },
        { typ: "troll", figur: "jatte", namn: "Jätten Bullerbom", x: 7, y: 4, hp: 3, flagga: "jatteBesegrad", inte: "jatteBesegrad",
          vaggvisa: ["gron", "bla", "guld"], yrTid: 160,
          hjalpare: { namn: "Guldhönan Gullan", figur: "guldhona", kast: "bona" },
          halsning: [
            "FI-FAJ-FO-FUM! VEM ÄR DET SOM KLÄTTRAT UPP I MITT SLOTT?",
            "Jag är Jätten Bullerbom! Och du har släppt mina guldhönor!",
            "Nu ska jag stampa så att du flyger ända ner till marken! BOM! BOM!"
          ],
          igen: ["BOM BOM! Tillbaka för att bli nedstampad?"],
          somnText: ["Grön, blå, guld... Jätten gäspar stort och somnar med ett snark!", "Slå till nu, innan han vaknar!"],
          somnKort: "Han somnar – slå till!",
          slut: [
            "Jätten Bullerbom sätter sig ner med en duns som får hela molnet att gunga.",
            "\"Snyft... Jag ville bara att någon skulle sjunga för mig när jag skulle sova. Jag har så svårt att somna.\"",
            "Guldhönorna flyger fram. \"Vi sjunger för dig varje kväll – om du låter oss bo i trädgården!\"",
            "Jätten ler ett jättestort leende. Han lovar att aldrig mer stampa på någon."
          ] },
        { typ: "npc", namn: "Jätten Bullerbom", figur: "jatte_1", stor: true, x: 7, y: 4, om: "jatteBesegrad", prat: [
          { rader: [
            "Hrrm. Förlåt för allt stampande, lilla vän.",
            "Ta min guldharpa som minne. Den spelar en vaggvisa alldeles själv."
          ] }
        ] },
        { typ: "npc", namn: "Guldhönan Gullan", figur: "guldhona", x: 4, y: 5, om: "jatteBesegrad", prat: [
          { rader: ["Kluck! Jätten snarkar så att molnen skakar. Det är ganska mysigt!"] }
        ] },
        { typ: "npc", namn: "Guldhönan Glittra", figur: "guldhona", byt: { y: "o", Y: "R" }, x: 11, y: 5, om: "jatteBesegrad", prat: [
          { rader: ["Kluck! Kom tillbaka och hälsa på oss här uppe!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "jatteBesegrad", inte: "hjartaJatte", flagga: "hjartaJatte",
          text: ["Jätten tappade en hjärtbehållare!", "Den är jättestor. Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 9, om: "jatteBesegrad", flagga: "kistaJatte", innehall: "guldharpa",
          text: ["Du fick guldharpan!", "Den spelar en vaggvisa alldeles själv."] }
      ]
    },

    daggmaskgangen: {
      namn: "Daggmaskarnas gång",
      inne: true,
      morker: 0.45,
      golv: "u",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuumuuuuuuuumuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuumuuuuuuuumuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "gronsakslandet", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaDaggmask", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Daggmaskarna har putsat den blank."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "daggmaskGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "daggmaskGuldB" },
        { typ: "npc", namn: "Daggmasken Doris", figur: "snigel", byt: { p: "P", P: "r" }, x: 12, y: 8, prat: [
          { rader: [
            "Hej hej! Jag är Doris, daggmask. Vi gräver gångar så att trädgården mår bra.",
            "Ta kistan! Den var i vägen för vår nya gång ändå."
          ] }
        ] }
      ]
    }
  }
};
