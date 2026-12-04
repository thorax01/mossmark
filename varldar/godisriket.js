// Godisriket – bakom pepparkakshuset i Molnträdgården (Molnriket), när harpan klingar.
//
// Gelégiganten har klistrat fast tre pepparkaksgubbar i sirap. Rädda Pelle, Pia och
// Putte, så öppnas vägen till Gelésalen.
//
// Nya saker:
//   Rutor: 9 = godisklubba (går inte att gå igenom). Väggarna är av choklad.
//   Gelégiganten är ett "troll" med frys: 3 – han blir aldrig yr av att krocka.
//   Skjut honom tre gånger med slangbellan (iskalla godisbitar), så stelnar han.
// Elaka: sura karameller och studsande geléhallon. Snälla: pepparkakor och marsipangrisar.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.godisriket = {
  ledtradar: [
    { inte: "pelleFri", text: "I Klubbskogen (väster om Sockertorget): knuffa chokladkulan åt höger, upp på plattan." },
    { inte: "piaFri", text: "På Sockerbitsbacken (öster om Sockertorget): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "bageriLas", text: "Uppe på Glassberget (väster om Saftfontänen) finns en kista med en nyckel. Den passar dörren i Saftfontänens östra vägg." },
    { inte: "putteFri", text: "Bakom den låsta dörren vid Saftfontänen ligger Bageriet. Prata med Putte!" },
    { inte: "geleBesegrad", text: "Skjut Gelégiganten tre gånger snabbt med slangbellan – då stelnar han och du kan slå honom med käppen." },
    { text: "Godisriket är sött och snällt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Godisriket",
  start: { rum: "sockertorget", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "sockertorget", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på en mjuk sockerkudde.", "Mona: \"Nöff! Där är du! Akta dig för karamellerna – de är sura idag.\""],
  intro: [
    "Du går in genom pepparkakshusets dörr – och kommer ut i ett land av godis!",
    "Träden är klubbor, marken är strösocker och det luktar kanel överallt.",
    "Det skakar i marken. Blubb. BLUBB. \"Allt godis är MITT!\""
  ],
  farger: { T: "#f6cddc", t: "#e8a2bf", e: "#8a5a3c", E: "#5c3a24", L: "#b07a52" },
  flugFlagga: "geleBesegrad",
  resa: { rum: "sockertorget", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "kolakallaren", namn: "Kolakällaren", ledtrad: "Sockertorgets södra kant har en sprucken bit. Skjut på den!" }
  ],
  musik: "godis",
  golv: "S",

  rum: {
    sockertorget: {
      namn: "Sockertorget",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "kolakallaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "9999999SS9999999",
        "9SSSSSSSSSSSSSS9",
        "9SS9SSSSSSSSSSS9",
        "9SSSSSSSSSS9SSS9",
        "9SSSSSSSSSSSSSS9",
        "SSSSSSSSSSSSSSSS",
        "9SSSS9SSSSSSSSS9",
        "9SSSSSSSSSSS9SS9",
        "9SSSSSSSSSSSSSS9",
        "9SSSSSSSSSSSSSS9",
        "999999999999K999"
      ],
      saker: [
        { typ: "portal", figur: "pepparkakshus", x: 2, y: 1, vaken: true, till: { varld: "molnriket", rum: "molntradgarden", x: 11.5, y: 5, riktning: "vanster", namn: "Molnriket (Molnträdgården)" } },
        { typ: "npc", namn: "Marsipangrisen Mona", figur: "marsipangris", x: 5, y: 3, prat: [
          { om: "geleBesegrad", rader: ["Nöff nöff! Gelégiganten bjöd alla på geléfest! Han är snäll när han inte är sur."] },
          { rader: [
            "Nöff! Hej! Jag är Mona. Välkommen till Godisriket!",
            "Gelégiganten har klistrat fast tre pepparkaksgubbar i sirap: Pelle, Pia och Putte.",
            "Pelle sitter i Klubbskogen i väster och Pia på Sockerbitsbacken i öster.",
            "Om du slåss mot Gelégiganten kommer jag och kastar strösocker på honom!"
          ] }
        ] },
        { typ: "npc", namn: "Klubban Klara", figur: "klubba", x: 11, y: 7, prat: [
          { om: "geleBesegrad", rader: ["Hihi! Nu snurrar jag av glädje. Titta, ränder!"] },
          { rader: [
            "Hihi! Jag är Klara, en klubba som kan prata. Inte så vanligt, va?",
            "Det finns en sprucken bit i Sockertorgets södra kant. Jag tror det luktar kola därinne...",
            "Och här i Godisriket blir stenarna i slangbellan iskalla som glass. Bra att veta!"
          ] }
        ] },
        { typ: "bagge", figur: "karamell", fart: 0.55, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_sockertorget" }
      ]
    },

    klubbskogen: {
      namn: "Klubbskogen",
      plats: [0, 2],
      platta: "pelleFri",
      grind: "pelleFri",
      plattaText: ["Chokladkulan rullar upp på plattan – klonk!", "Sirapen runt Pelle smälter bort. Han är fri!"],
      karta: [
        "9999999999999999",
        "9SSSSSSSSSSSSSS9",
        "9SWWWWSSSSSS9SS9",
        "9SWSSWSSSSSSSSS9",
        "9SWSSWSSSSSSSSS9",
        "9SWGGWSSSSSSSSSS",
        "9SSSSSSSSSSSSSS9",
        "9SSSSSSSSSS_9SS9",
        "9SSSSSSSSSSSSSS9",
        "9SSS9SSSSSSSSSS9",
        "9999999999999999"
      ],
      saker: [
        { typ: "sten", x: 6, y: 7 },
        { typ: "npc", namn: "Pepparkaksgubben Pelle", figur: "pepparkaka", x: 3.5, y: 3.5, prat: [
          { om: "geleBesegrad", rader: ["Knaprigt bra jobbat! Du är den modigaste i hela Godisriket."] },
          { om: "pelleFri", rader: [
            "Fri! Tack! Jag är Pelle.",
            "Gelégiganten är så mjuk att käppen bara studsar. Men om han blir kall stelnar han!",
            "Skjut honom tre gånger snabbt med slangbellan. Då blir han hård som is – och då kan du slå!"
          ] },
          { rader: [
            "Hjälp! Jag sitter fast i sirapen!",
            "Ser du plattan där borta? Om chokladkulan hamnar på den smälter sirapen.",
            "Knuffa kulan åt höger – den rullar tills den stöter i klubban."
          ] }
        ] },
        { typ: "npc", namn: "Lakritsen Lasse", figur: "klubba", byt: { r: "k", w: "E" }, x: 12, y: 3, prat: [
          { rader: ["Mm. Jag är lakrits. Alla tycker inte om mig, men jag är snäll ändå.", "Om kulan fastnar kan du gå ut och in igen. Då ligger den där den låg först."] }
        ] },
        { typ: "bagge", figur: "gele", fart: 0.5, poang: 15, x: 10, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "pelleFri", flagga: "kistaKlubb", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den smakar jordgubb."] }
      ]
    },

    sockerbitsbacken: {
      namn: "Sockerbitsbacken",
      plats: [2, 2],
      grind: "piaFri",
      malen: { flagga: "piaFri", tid: 600, text: ["Alla tre sockerbitarna glittrar!", "Sirapen runt Pia rinner bort – hon är fri!"] },
      karta: [
        "9999999999999999",
        "9SSSSSSSSSSSSSS9",
        "9SSSSSSSSSWWWWS9",
        "9SSSSSSSSSWSSWS9",
        "9SSSS9SSSSWSSWS9",
        "SSSSSSSSSSWGGWS9",
        "9SSSSSSSSSSSSSS9",
        "9SSSSSSSSSSSSSS9",
        "9SSS9SSSSSS9SSS9",
        "9SSSSSSSSSSSSSS9",
        "9999999999999999"
      ],
      saker: [
        { typ: "mal", x: 2, y: 8 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 8 },
        { typ: "npc", namn: "Pepparkaksflickan Pia", figur: "pepparkaka", byt: { r: "P" }, x: 11.5, y: 3.5, prat: [
          { om: "geleBesegrad", rader: ["Hurra! Nu bakar vi en jättetårta åt dig!"] },
          { om: "piaFri", rader: [
            "Tack! Jag är Pia.",
            "Putte, min lillebror, är inlåst i Bageriet. Dörren finns vid Saftfontänen.",
            "Nyckeln ligger i en kista uppe på Glassberget. Glass-Gustav vet var!"
          ] },
          { rader: [
            "Hjälp! Sirapen släpper bara om alla tre sockerbitarna glittrar på en gång.",
            "Skjut på dem med slangbellan! Men skynda dig – de slutar glittra efter en stund."
          ] }
        ] },
        { typ: "bagge", figur: "karamell", fart: 0.55, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "gele", fart: 0.5, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_sockerbitsbacken" }
      ]
    },

    saftfontanen: {
      namn: "Saftfontänen",
      plats: [1, 1],
      grind: ["pelleFri", "piaFri", "putteFri"],
      las: {
        flagga: "bageriLas",
        lastText: ["Bageriets dörr är låst. Det luktar nybakat därinne – och någon snyftar."],
        oppnaText: ["Nyckeln passar! Chokladdörren glider upp."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "bageriet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWGGWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSS9SSSSSSSS9SSW",
        "WSSSSSS~~SSSSSSW",
        "WSSSSSS~~SSSSSSW",
        "SSSSSSSSSSSSSSSL",
        "WSSSSSSSSSSSSSSW",
        "WSS9SSSSSSSS9SSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWSSWWWWWWW"
      ],
      saker: [
        { typ: "npc", namn: "Pepparkaksgumman Gerda", figur: "pepparkaka", byt: { n: "t", w: "y" }, x: 10, y: 2, prat: [
          { om: "geleBesegrad", rader: ["Nu kan vi baka igen! Kom tillbaka när du vill ha en kaka."] },
          { rader: [
            "Hej, lilla vän. Jag är Gerda, den äldsta pepparkakan i riket.",
            "Porten norrut leder till Gelésalen. Den öppnas bara när alla tre pepparkaksbarnen är fria.",
            "Gelégiganten är mjuk som pudding. Men kyla gör honom stel..."
          ] }
        ] },
        { typ: "bagge", figur: "gele", jagar: true, fart: 0.48, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "karamell", fart: 0.55, poang: 15, x: 11, y: 8 }
      ]
    },

    glassberget: {
      namn: "Glassberget",
      plats: [0, 1],
      karta: [
        "9999999999999999",
        "9SSSSSSSSSSSSSS9",
        "9SWWWWWWSSSSSSS9",
        "9SWSSSSWSSS9SSS9",
        "9SWSSSSWSSSSSSS9",
        "9SWSSSSWSSSSSSSS",
        "9SWWWSWWSSSSSSS9",
        "9SSSSSSSSSSSSSS9",
        "9SSS9SSSSS9SSSS9",
        "9SSSSSSSSSSSSSS9",
        "9999999999999999"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaGlass", innehall: "nyckel",
          text: ["Du hittade en nyckel av socker!", "Den passar nog Bageriets dörr vid Saftfontänen."] },
        { typ: "npc", namn: "Glass-Gustav", figur: "fiskare", byt: { b: "P", B: "r", n: "w" }, x: 12, y: 2, prat: [
          { om: "kistaGlass", rader: ["Bra! Spring nu till Bageriet och släpp ut Putte!"] },
          { rader: [
            "Hej hej! Jag är Glass-Gustav. Vill du ha en glass? Tyvärr, Gelégiganten åt upp allt.",
            "Han gömde en nyckel i chokladhuset här. Ingången är på södra sidan.",
            "Ett tips: här i Godisriket blir stenarna i din slangbella iskalla. Gelé tål inte kyla!"
          ] }
        ] },
        { typ: "bagge", figur: "gele", fart: 0.5, poang: 15, x: 10, y: 6 },
        { typ: "bagge", figur: "gele", jagar: true, fart: 0.48, poang: 15, x: 5, y: 8 },
        { typ: "bagge", figur: "karamell", fart: 0.55, poang: 15, x: 13, y: 8 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_glassberget" }
      ]
    },

    bageriet: {
      namn: "Bageriet",
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W9SSSSSSSSSSSS9W",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSxSSxSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "W9SSSSSSSSSSSS9W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "saftfontanen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Pepparkakspojken Putte", figur: "pepparkaka", byt: { r: "b" }, x: 7.5, y: 2, prat: [
          { om: "geleBesegrad", rader: ["Gelégiganten sa förlåt! Han ville bara ha någon att dela godiset med."] },
          { om: "putteFri", rader: ["Nu är vi alla tre fria! Porten till Gelésalen står öppen. Kom ihåg: skjut honom kall!"] },
          { satt: "putteFri", poang: 100, rader: [
            "Åh! Någon kom! Jag trodde att jag skulle bli uppäten...",
            "Jag är Putte. Är Pelle och Pia fria också? Hurra!",
            "Nu när vi alla tre är fria öppnas porten till Gelésalen, norr om Saftfontänen.",
            "Gelégiganten studsar bara när man slår honom. Skjut honom tre gånger med slangbellan först!"
          ] }
        ] },
        { typ: "bagge", figur: "karamell", jagar: true, fart: 0.5, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "karamell", jagar: true, fart: 0.5, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 2, y: 4, varde: 50, flagga: "bageriGuldA" },
        { typ: "guld", x: 13, y: 4, varde: 50, flagga: "bageriGuldB" }
      ]
    },

    gelesalen: {
      namn: "Gelésalen",
      plats: [1, 0],
      karta: [
        "9999999999999999",
        "9SSSSSSSSSSSSSS9",
        "9SSSSSSSSSSSSSS9",
        "9SS9SSSSSSSS9SS9",
        "9SSSSSSSSSSSSSS9",
        "9SSSSSSSSSSSSSS9",
        "9SSSSSSSSSSSSSS9",
        "9SS9SSSSSSSS9SS9",
        "9SSSSSSSSSSSSSS9",
        "9SSSSSSSSSSSSSS9",
        "9999999SS9999999"
      ],
      saker: [
        { typ: "troll", figur: "gelegigant", namn: "Gelégiganten", x: 7, y: 2, hp: 3, flagga: "geleBesegrad", inte: "geleBesegrad",
          frys: 3, yrTid: 90, fart: 0.85, frysByt: { r: "c", R: "b", P: "C" },
          hjalpare: { namn: "Marsipangrisen Mona", figur: "marsipangris", kast: "socker" },
          halsning: [
            "BLUBB BLUBB! VEM ÄR DET SOM SMYGER I MIN SAL?",
            "Jag är Gelégiganten! Allt godis i riket är MITT!",
            "Och du har släppt mina pepparkakor! Nu ska jag klistra fast dig också!"
          ],
          igen: ["BLUBB! Tillbaka för att bli klistrad?"],
          frysText: ["Brrrr! Gelégiganten blir blå av kyla och stelnar som is!", "Nu är han hård. Slå till med käppen!"],
          frysKort: "Han stelnar – slå till!",
          slut: [
            "Gelégiganten darrar och darrar – och sjunker ihop till en liten, snäll gelépöl.",
            "\"Blubb... Jag ville bara att någon skulle tycka om mig. Alla blir ju kladdiga när de kramar mig.\"",
            "Pepparkaksbarnen kommer springande. \"Vi tycker om dig! Kladdiga kramar är de bästa!\"",
            "Gelégiganten skakar av glädje. Han lovar att dela med sig av godiset till alla."
          ] },
        { typ: "npc", namn: "Gelégiganten", figur: "gelegigant_1", stor: true, x: 7, y: 2, om: "geleBesegrad", prat: [
          { rader: [
            "Blubb! Förlåt för allt klister, lilla vän.",
            "Ta den gyllene klubban som minne. Den smakar honung och tar aldrig slut!"
          ] }
        ] },
        { typ: "npc", namn: "Pepparkaksgubben Pelle", figur: "pepparkaka", x: 4, y: 5, om: "geleBesegrad", prat: [
          { rader: ["Gelégiganten kramas jättemjukt. Lite kladdigt, men mjukt!"] }
        ] },
        { typ: "npc", namn: "Pepparkaksflickan Pia", figur: "pepparkaka", byt: { r: "P" }, x: 11, y: 5, om: "geleBesegrad", prat: [
          { rader: ["Kom tillbaka och smaka vår jättetårta!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "geleBesegrad", inte: "hjartaGele", flagga: "hjartaGele",
          text: ["Gelégiganten tappade en hjärtbehållare!", "Den darrar lite. Du orkar mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "geleBesegrad", flagga: "kistaGele", innehall: "guldklubba",
          text: ["Du fick den gyllene klubban!", "Den smakar honung och tar aldrig slut."] }
      ]
    },

    kolakallaren: {
      namn: "Kolakällaren",
      inne: true,
      morker: 0.4,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSS9SSSSSSSS9SSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSS9SSSSSSSS9SSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "sockertorget", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaKola", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den luktar kola."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "kolaGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "kolaGuldB" },
        { typ: "npc", namn: "Kolabiten Kalle", figur: "karamell_1", byt: { l: "n", y: "t" }, x: 12, y: 8, prat: [
          { rader: [
            "Mmm, hej! Jag är Kalle, en kolabit. Jag gömmer mig här så att ingen äter upp mig.",
            "Ta kistan! Men lova att inte smaka på mig."
          ] }
        ] }
      ]
    }
  }
};
