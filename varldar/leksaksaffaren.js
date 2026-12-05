// Leksaksaffären – bakom skyltfönstret på Stora torget (Tonstaden), när punkbandet spelar.
// När affären stänger på kvällen vaknar leksakerna till liv.
//
// Gubben i lådan har låst in tre leksaker. Rädda Nalle Brumma, Dockan Dora och
// Trähästen Tage, så öppnas vägen till Lekrummet.
//
// Nya saker:
//   Rutor: & = leksakshylla, * = byggklossar (går inte att gå igenom), < = parkettgolv.
//   Gubben i lådan är en "haxa" med gomTid: 70 – han gömmer sig i en av lådorna och
//   skramlar innan han hoppar upp. Slå honom när fjädern sviktar efter kastet.
//   "dekor": en sak som bara står där (lådorna). text = vad som sägs om man trycker A.
// Elaka: uppdragbara möss och studsbollar. Snälla: tennsoldater och alla leksaker.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.leksaksaffaren = {
  ledtradar: [
    { inte: "nalleFri", text: "På Klossavdelningen (väster om Butiksgolvet): knuffa den blå klossen åt höger, upp på plattan." },
    { inte: "doraFri", text: "Vid Dockskåpet (öster om Butiksgolvet): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "lagerLas", text: "Vid Tågbanan (väster om Kassadisken) finns en kista med en nyckel. Den passar dörren i Kassadiskens östra vägg." },
    { inte: "tageFri", text: "Bakom den låsta dörren vid Kassadisken ligger Lagret. Prata med Trähästen Tage!" },
    { inte: "gubbeBesegrad", text: "Gubben i lådan skramlar i en låda innan han hoppar upp. Spring dit – och slå honom när fjädern sviktar efter kastet!" },
    { text: "Leksakerna leker i fred igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Leksaksaffären",
  start: { rum: "butiksgolvet", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "butiksgolvet", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar bland mjuka gosedjur.", "Tapper: \"Givakt! Där är du ju. Se upp för mössen – de är uppdragna!\""],
  intro: [
    "Du kliver genom skyltfönstret – och plötsligt är allt jättestort. Du är lika liten som en leksak!",
    "Det är kväll och affären är stängd. Men leksakerna rör på sig...",
    "Från en låda längst in hörs ett knarrande skratt: \"Ha-HA! Nu är det JAG som bestämmer!\""
  ],
  flugFlagga: "gubbeBesegrad",
  resa: { rum: "butiksgolvet", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "hemligahyllan", namn: "Hemliga hyllan", ledtrad: "I Butiksgolvets södra kant har en hylla spruckit. Skjut på den!" }
  ],
  musik: "leksak",
  golv: "<",

  rum: {
    butiksgolvet: {
      namn: "Butiksgolvet",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "hemligahyllan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "&&&&&&&<<&&&&&&&",
        "&<<<<<<<<<<<<<<&",
        "&<<*<<<<<<<<<<<&",
        "&<<<<<<<<<<*<<<&",
        "&<<<<<<<<<<<<<<&",
        "<<<<<<<<<<<<<<<<",
        "&<<<<*<<<<<<<<<&",
        "&<<<<<<<<<<<*<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&&&&&&&&&&&&K&&&"
      ],
      saker: [
        { typ: "portal", figur: "skyltfonster", x: 2, y: 1, vaken: true, till: { varld: "tonstaden", rum: "storatorget", x: 12.5, y: 3.4, riktning: "vanster", namn: "Tonstaden (Stora torget)" } },
        { typ: "npc", namn: "Tennsoldaten Tapper", figur: "tennsoldat", x: 5, y: 3, prat: [
          { om: "gubbeBesegrad", rader: ["Givakt! Uppdraget slutfört! Gubben i lådan har lovat att bara skämta snällt nu."] },
          { rader: [
            "Givakt! Jag är Tapper, tennsoldat av första klass.",
            "Gubben i lådan har tagit över affären. Han har låst in tre leksaker: Nalle Brumma, Dockan Dora och Trähästen Tage.",
            "Nalle sitter på Klossavdelningen i väster och Dora vid Dockskåpet i öster.",
            "Om du slåss mot Gubben i lådan marscherar jag dit och kastar byggklossar på honom!"
          ] }
        ] },
        { typ: "npc", namn: "Tennsoldaten Trumpet", figur: "tennsoldat", byt: { B: "r", r: "b" }, x: 11, y: 7, prat: [
          { om: "gubbeBesegrad", rader: ["Tutelu! Nu spelar jag segermarschen!"] },
          { rader: [
            "Tutelu! Jag är Trumpet.",
            "Har du sett den spruckna hyllan i södra kanten? Det ekar bakom den..."
          ] }
        ] },
        { typ: "bagge", figur: "leksaksmus", fart: 0.6, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_butiksgolvet" }
      ]
    },

    klossar: {
      namn: "Klossavdelningen",
      plats: [0, 2],
      platta: "nalleFri",
      grind: "nalleFri",
      plattaText: ["Klossen glider upp på plattan – klick!", "Lådan runt Nalle Brumma öppnas. Han är fri!"],
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&<<<<<<<<<<<<<<&",
        "&<****<<<<<<*<<&",
        "&<*<<*<<<<<<<<<&",
        "&<*<<*<<<<<<<<<&",
        "&<*GG*<<<<<<<<<<",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<_*<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<*<<<<<<<<<<&",
        "&&&&&&&&&&&&&&&&"
      ],
      saker: [
        { typ: "portal", figur: "pusselportal", x: 13, y: 2, om: "gubbeBesegrad", till: { varld: "pussellandet", rum: "pusseltorget", x: 2, y: 2.4, riktning: "ner", namn: "Pussellandet" } },
        { typ: "sten", byt: { e: "b", E: "B", L: "c" }, x: 6, y: 7 },
        { typ: "npc", namn: "Nalle Brumma", figur: "nalle", x: 3.5, y: 3.5, prat: [
          { om: "gubbeBesegrad", rader: ["Brumm! Du är den bästa vännen en nalle kan ha."] },
          { om: "nalleFri", rader: [
            "Brumm! Fri! Tack! Jag är Nalle Brumma.",
            "Gubben i lådan gömmer sig i sina lådor. Lyssna – lådan skramlar innan han hoppar upp!",
            "Efter att han har kastat sina fjädrar sviktar han en stund. Då kan du vrida ner hans fjäder med käppen!"
          ] },
          { rader: [
            "Brumm! Hjälp! Jag sitter fast inne bland klossarna!",
            "Om den blå klossen hamnar på plattan öppnas det. Knuffa den åt höger – den glider tills den stöter i något."
          ] }
        ] },
        { typ: "npc", namn: "Leksaksroboten Robbie", figur: "robot", byt: { e: "r", c: "y" }, x: 12, y: 3, prat: [
          { rader: ["Pip-pip. Om klossen fastnar: gå ut och in igen. Då ligger den där den låg först. Pip."] }
        ] },
        { typ: "bagge", figur: "studsboll", fart: 0.7, poang: 15, x: 10, y: 4 },
        { typ: "kista", x: 13, y: 9, om: "nalleFri", flagga: "kistaKloss", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är mjuk som ett gosedjur."] }
      ]
    },

    dockskapet: {
      namn: "Dockskåpet",
      plats: [2, 2],
      grind: "doraFri",
      malen: { flagga: "doraFri", tid: 600, text: ["Alla tre måltavlorna ringer!", "Dockskåpets dörr slår upp – Dora är fri!"] },
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<WWWW<&",
        "&<<<<<<<<<W<<W<&",
        "&<<<<*<<<<W<<W<&",
        "<<<<<<<<<<WGGW<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<*<<<<<<*<<<&",
        "&<<<<<<<<<<<<<<&",
        "&&&&&&&&&&&&&&&&"
      ],
      saker: [
        { typ: "mal", x: 2, y: 8 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 8 },
        { typ: "npc", namn: "Dockan Dora", figur: "docka", x: 11.5, y: 3.5, prat: [
          { om: "gubbeBesegrad", rader: ["Nu har vi tebjudning i dockskåpet varje kväll. Du är bjuden!"] },
          { om: "doraFri", rader: [
            "Tack! Jag är Dockan Dora.",
            "Trähästen Tage är inlåst i Lagret. Dörren finns vid Kassadisken.",
            "Nyckeln? Gubben i lådan gömde den vid Tågbanan!"
          ] },
          { rader: [
            "Hjälp! Dockskåpets dörr öppnas bara om alla tre måltavlorna ringer på en gång.",
            "Skjut på dem med slangbellan! Men skynda dig – de tystnar efter en stund."
          ] }
        ] },
        { typ: "bagge", figur: "leksaksmus", fart: 0.6, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "studsboll", fart: 0.7, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_dockskapet" }
      ]
    },

    kassadisken: {
      namn: "Kassadisken",
      plats: [1, 1],
      grind: ["nalleFri", "doraFri", "tageFri"],
      las: {
        flagga: "lagerLas",
        lastText: ["Dörren till Lagret är låst. Därinne gnäggar någon ledsamt."],
        oppnaText: ["Nyckeln passar! Lagerdörren gnisslar upp."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "lagret", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "&&&&&&&GG&&&&&&&",
        "&<<<<<<<<<<<<<<&",
        "&<<*<<<<<<<<*<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "<<<<<<<<<<<<<<<L",
        "&<<<<<<<<<<<<<<&",
        "&<<*<<<<<<<<*<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&&&&&&&<<&&&&&&&"
      ],
      saker: [
        { typ: "npc", namn: "Snurran Sigrid", figur: "studsboll_1", byt: { b: "p", r: "P" }, x: 10, y: 3, prat: [
          { om: "gubbeBesegrad", rader: ["Snurr snurr! Jag är så glad att jag inte kan sluta snurra!"] },
          { rader: [
            "Snurr! Jag är Sigrid, en snurra.",
            "Porten norrut leder till Lekrummet. Den öppnas bara när alla tre leksakerna är fria.",
            "Gubben i lådan har fyra lådor att gömma sig i. Han skramlar alltid innan han hoppar upp!"
          ] }
        ] },
        { typ: "bagge", figur: "leksaksmus", jagar: true, fart: 0.55, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "studsboll", fart: 0.7, poang: 15, x: 11, y: 8 }
      ]
    },

    tagbanan: {
      namn: "Tågbanan",
      plats: [0, 1],
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&<<<<<<<<<<<<<<&",
        "&<+------+<<<<<&",
        "&<|******|<<*<<&",
        "&<|*<<<<*|<<<<<&",
        "&<|*<<<<*|<<<<<<",
        "&<|**<***|<<<<<&",
        "&<+------+<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<*<<<<<<*<<<&",
        "&&&&&&&&&&&&&&&&"
      ],
      saker: [
        { typ: "kista", x: 5, y: 4, flagga: "kistaTag", innehall: "nyckel",
          text: ["Du hittade en liten mässingsnyckel!", "Den passar nog dörren till Lagret vid Kassadisken."] },
        { typ: "npc", namn: "Lokföraren Lok", figur: "tennsoldat", byt: { B: "E", r: "e" }, x: 12, y: 2, prat: [
          { om: "kistaTag", rader: ["Tuut tuut! Bra! Spring nu till Lagret!"] },
          { rader: [
            "Tuut! Jag är Lok. Gubben i lådan gömde en nyckel mitt i min tågbana.",
            "Det finns en öppning i klossarna på södra sidan.",
            "Men akta dig för mössen. De springer runt, runt, runt!"
          ] }
        ] },
        { typ: "bagge", figur: "leksaksmus", jagar: true, fart: 0.55, poang: 15, x: 11, y: 6 },
        { typ: "bagge", figur: "leksaksmus", fart: 0.6, poang: 15, x: 6, y: 8 },
        { typ: "bagge", figur: "studsboll", fart: 0.7, poang: 15, x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_tagbanan" }
      ]
    },

    lagret: {
      namn: "Lagret",
      inne: true,
      morker: 0.3,
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&**<<<<<<<<<<**&",
        "&*<<<<<<<<<<<<*&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<*<<<<*<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&*<<<<<<<<<<<<*&",
        "&**<<<<<<<<<<**&",
        "&&&&&&&QQ&&&&&&&"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "kassadisken", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Trähästen Tage", figur: "trahast", x: 7, y: 2.5, prat: [
          { om: "gubbeBesegrad", rader: ["Gnägg! Gubben i lådan sa förlåt. Han tyckte bara att det var tråkigt att alltid vara instängd."] },
          { om: "tageFri", rader: ["Gnägg! Nu är vi alla tre fria! Porten till Lekrummet står öppen!"] },
          { satt: "tageFri", poang: 100, rader: [
            "Gnägg! Du hittade mig! Jag trodde att jag skulle stå här i dammet för alltid.",
            "Jag är Tage. Är Nalle och Dora fria också? Hurra!",
            "Nu när vi alla tre är fria öppnas porten till Lekrummet, norr om Kassadisken.",
            "Gubben i lådan har en fjäder. Varje gång du slår honom vrider du ner den ett varv!"
          ] }
        ] },
        { typ: "bagge", figur: "studsboll", fart: 0.7, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "studsboll", fart: 0.7, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 1.5, y: 5, varde: 50, flagga: "lagerGuldA" },
        { typ: "guld", x: 13.5, y: 5, varde: 50, flagga: "lagerGuldB" }
      ]
    },

    lekrummet: {
      namn: "Lekrummet",
      plats: [1, 0],
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&&&&&&&<<&&&&&&&"
      ],
      saker: [
        { typ: "dekor", figur: "lada", x: 2.5, y: 2.5, inte: "gubbeBesegrad" },
        { typ: "dekor", figur: "lada", x: 11.5, y: 2.5, inte: "gubbeBesegrad" },
        { typ: "dekor", figur: "lada", x: 2.5, y: 6.5, inte: "gubbeBesegrad" },
        { typ: "dekor", figur: "lada", x: 11.5, y: 6.5, inte: "gubbeBesegrad" },
        { typ: "haxa", figur: "gubbe", namn: "Gubben i lådan", x: 2, y: 1.5, hp: 3, flagga: "gubbeBesegrad", inte: "gubbeBesegrad",
          kast: "spiralfjader", kastFarg: "255,220,120", kastPunkt: [16, 8], gomTid: 70, yrTid: 60,
          platser: [[2, 1.5], [11, 1.5], [2, 5.5], [11, 5.5]],
          hjalpare: { namn: "Tennsoldaten Tapper", figur: "tennsoldat", kast: "kloss" },
          traffKort: ["Du vrider ner fjädern ett varv!", "Två varv! Ett kvar!"],
          halsning: [
            "HA-HA-HAAA! BOING! Vem vågar komma in i MITT lekrum?",
            "Jag är Gubben i lådan! Jag har suttit instängd i tusen år – nu är det JAG som bestämmer!",
            "Fånga mig om du kan! Jag hoppar upp där du minst anar det!"
          ],
          igen: ["BOING! Tillbaka för att leka kurragömma?"],
          skoldText: ["Gubben studsar på sin fjäder – käppen missar!", "Vänta tills han har kastat sina fjädrar. Då sviktar han en stund – slå till då!"],
          slut: [
            "Fjädern är nedvriden. Gubben sjunker ner i sin låda med ett litet \"boing\".",
            "\"Snyft... Jag ville bara leka. Men alla blir ju rädda när jag hoppar upp.\"",
            "Leksakerna kommer fram. \"Vi kan leka med dig! Men du får hoppa upp lite försiktigare.\"",
            "Gubben i lådan skrattar – ett snällt skratt den här gången. Han lovar att bara skämta snällt."
          ] },
        { typ: "npc", namn: "Gubben i lådan", figur: "gubbe", stor: true, x: 7, y: 2, om: "gubbeBesegrad", prat: [
          { rader: [
            "Boing! Förlåt för allt bus, lilla vän.",
            "Ta min speldosa som minne. Den spelar en vaggvisa när man öppnar locket."
          ] }
        ] },
        { typ: "npc", namn: "Nalle Brumma", figur: "nalle", x: 4, y: 5, om: "gubbeBesegrad", prat: [
          { rader: ["Brumm! Gubben i lådan är faktiskt jätterolig när han hoppar upp försiktigt."] }
        ] },
        { typ: "npc", namn: "Dockan Dora", figur: "docka", x: 11, y: 5, om: "gubbeBesegrad", prat: [
          { rader: ["Kom tillbaka på tebjudning! Vi har plats för en till."] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "gubbeBesegrad", inte: "hjartaGubbe", flagga: "hjartaGubbe",
          text: ["Gubben tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "gubbeBesegrad", flagga: "kistaGubbe", innehall: "speldosa",
          text: ["Du fick speldosan!", "Den spelar en vaggvisa när man öppnar locket."] }
      ]
    },

    hemligahyllan: {
      namn: "Hemliga hyllan",
      inne: true,
      morker: 0.4,
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&<<<<<<<<<<<<<<&",
        "&<<*<<<<<<<<*<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<*<<<<<<<<*<<&",
        "&<<<<<<<<<<<<<<&",
        "&<<<<<<<<<<<<<<&",
        "&&&&&&&QQ&&&&&&&"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "butiksgolvet", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaHylla", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg i en gammal leksakslåda."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "hyllaGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "hyllaGuldB" },
        { typ: "npc", namn: "Gamla nallen Gösta", figur: "nalle", byt: { n: "e", t: "L" }, x: 12, y: 8, prat: [
          { rader: [
            "Hm? Åh, en besökare. Jag är Gösta, den äldsta nallen i affären.",
            "Ingen har köpt mig på femtio år, men jag trivs här. Ta kistan, du!"
          ] }
        ] }
      ]
    }
  }
};
