// Havsdjupet – undervattensvärlden, bakom portalen på stranden i Fiskeläget
// (Solkusten), som vaknar när fyren är tänd.
//
// Kung Neptun har blivit grym. Han har fångat tre sjöjungfrur och gjort humrarna
// och krabborna elaka. Hans gyllene treudd sprutar eld – till och med under vattnet.
// Rädda Marina, Coralie och Naia, så öppnas porten till hans tronsal.
//
// Nya saker:
//   Rutor: r = korallrev, g = sjögräs (båda går inte att gå igenom).
//   "bubblor: true" i världen = bubblor som stiger mot ytan.
//   Kraftsnäckor: "mal" med snacka: true. En "haxa" med snackor: true blir aldrig
//   yr av att kasta – bara när man har skjutit ut alla kraftsnäckor i rummet.
//   Då slocknar treudden en lång stund. Snäckorna tänds igen när han flyttar sig.
// Elaka: humrar ("bagge" med figur hummer) och krabbor. Snälla: fiskar och sjöjungfrur.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.havsdjupet = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "marinaFri", text: "I Tångskogen (väster om Sandbotten): knuffa stenen upp på plattan, så öppnas Marinas korallbur." },
    { inte: "coralieFri", text: "På Korallrevet (öster om Sandbotten): skjut alla tre sjöstjärnorna med slangbellan innan tiden tar slut." },
    { inte: "parlLas", text: "I det sjunkna skeppet (väster om Ruintorget) finns en kista. Nyckeln i den passar dörren i Ruintorgets östra vägg." },
    { inte: "naiaFri", text: "Bakom den låsta dörren på Ruintorget sitter Naia fast. Prata med henne!" },
    { inte: "neptunBesegrad", text: "Kung Neptun skyddas av tre glödande kraftsnäckor. Skjut ut alla tre med slangbellan – då slocknar treudden och du kan slå honom med käppen." },
    { text: "Havet är lugnt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Havsdjupet",
  start: { rum: "sandbotten", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "sandbotten", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på den mjuka sandbottnen.", "Fenja: \"Blubb! Där är du ju. Simma försiktigt – humrarna nyper!\""],
  intro: [
    "Portalen drar ner dig som en virvel – plask! – och du sjunker sakta mot botten.",
    "Allt är blått och tyst. Fiskar glittrar förbi, och bubblor stiger mot ytan.",
    "Långt borta mullrar en djup röst: \"Ingen får lämna mitt rike!\""
  ],
  farger: { T: "#a6cbcf", t: "#7fadb6", G: "#1f5e4a", g: "#3f9a6e", l: "#7fd0a0", e: "#7d98a3", E: "#4d6670", L: "#b9cfd6" },
  morker: 0.22, morkerFarg: "10,50,110",
  bubblor: true,
  flugFlagga: "neptunBesegrad",
  resa: { rum: "sandbotten", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "blackfiskgrottan", namn: "Bläckfiskens grotta", ledtrad: "I Sandbottens södra kant har en korall spruckit. Den går sönder om man skjuter på den." }
  ],
  musik: "hav",
  golv: "S",

  rum: {
    sandbotten: {
      namn: "Sandbotten",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "blackfiskgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "rgrrgrrSSrrgrrgr",
        "gSSSSSSSSSSSSSSr",
        "rSSSSSSSSSSSgSSg",
        "rSSrSSSSSSSSSSSr",
        "gSSSSSSSSSSSSSSr",
        "SSSSSSSSSSSSSSSS",
        "rSSSSSSSSSSSSrSg",
        "gSSgSSSSSSSSSSSr",
        "rSSSSSSSSSSSSSSr",
        "rSSSSSSSSSSSSSSg",
        "rgrrgrrrrgrrKrgr"
      ],
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "solkusten", rum: "fiskelaget", x: 12.5, y: 7, riktning: "vanster", namn: "Solkusten (Fiskeläget)" } },
        { typ: "npc", namn: "Fisken Fenja", figur: "fisk", anim: ["fisk", "fisk_2"], animFart: 30, x: 5, y: 4, prat: [
          { om: "neptunBesegrad", rader: ["Blubb blubb! Kung Neptun är snäll igen och sjöjungfrurna sjunger. Tack, vän!"] },
          { rader: [
            "Blubb! Hej! Jag är Fenja. Välkommen till Havsdjupet!",
            "Kung Neptun har blivit alldeles grym. Han har fångat tre sjöjungfrur: Marina, Coralie och Naia.",
            "Och humrarna och krabborna lyder honom nu. De nyper allt som rör sig!",
            "Marina sitter fast i Tångskogen i väster, Coralie på Korallrevet i öster. Naia vet ingen var hon är.",
            "Vi fiskar är snälla. Fråga oss om du undrar något – och kalla på mig om du slåss mot Neptun!"
          ] }
        ] },
        { typ: "npc", namn: "Clownfisken Kim", figur: "fisk", byt: { y: "w" }, anim: ["fisk", "fisk_2"], animFart: 24, x: 11, y: 7, prat: [
          { om: "neptunBesegrad", rader: ["Blubb! Nu kan jag simma vart jag vill igen. Hela havet är vårt!"] },
          { rader: [
            "Blubb! Jag heter Kim. Jag gömmer mig mest bland sjöanemonerna.",
            "Har du sett korallen i södra kanten? Den har spruckit. Jag tror att det finns en grotta bakom...",
            "Men akta dig för krabborna. De går bara i sidled, så stå inte i vägen för dem!"
          ] }
        ] },
        { typ: "krabba", x: 9, y: 9 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_sandbotten" }
      ]
    },

    tangskogen: {
      namn: "Tångskogen",
      plats: [0, 2],
      platta: "marinaFri",
      grind: "marinaFri",
      plattaText: ["Stenen sjunker ner på plattan med ett dovt klonk.", "Korallburen glider upp – Marina är fri!"],
      karta: [
        "gggggggggggggggg",
        "gSSSSSSSSSSSSSSg",
        "gSrrrrSSSSSSSSSg",
        "gSrSSrSSSgSSSSSg",
        "gSrSSrSSSSSSSSSg",
        "gSrGGrSSSSSSSSSS",
        "gSSSSSSSSSgSSSSg",
        "gSSSSSSSSSSSSSSg",
        "gSSSSSSS_SSSSSSg",
        "gSSSSSSSrSSSSSSg",
        "gggggggggggggggg"
      ],
      saker: [
        { typ: "sten", x: 6, y: 6 },
        { typ: "npc", namn: "Sjöjungfrun Marina", figur: "sjojungfru", anim: ["sjojungfru", "sjojungfru_2"], animFart: 40, x: 3.5, y: 3.5, prat: [
          { om: "neptunBesegrad", rader: ["Tralala! Tack för att du räddade oss alla. Nu sjunger vi för hela havet!"] },
          { om: "marinaFri", rader: [
            "Tack, tack! Jag är fri! Jag är Marina.",
            "Kung Neptun fångade oss för att han ville att vi bara skulle sjunga för honom.",
            "Hans treudd sprutar eld, men den får sin kraft från tre glödande kraftsnäckor i tronsalen. Skjut ut snäckorna – då slocknar den!"
          ] },
          { rader: [
            "Hjälp! Jag sitter fast i den här korallburen!",
            "Ser du plattan i sanden? Om något tungt ligger på den går burens dörr upp.",
            "Knuffa stenen dit! Först åt höger och sedan nedåt."
          ] }
        ] },
        { typ: "npc", namn: "Sjöhästen Sixten", figur: "fisk", byt: { o: "y", y: "o" }, x: 12, y: 2, prat: [
          { om: "marinaFri", rader: ["Blubb! Marina är fri! Hon sjunger så vackert."] },
          { rader: [
            "Blubb. Jag är Sixten. Om stenen fastnar mot sjögräset: gå ut och in igen, så ligger den där den låg först."
          ] }
        ] },
        { typ: "bagge", figur: "hummer", fart: 0.32, hp: 2, poang: 20, x: 12, y: 5 },
        { typ: "krabba", x: 11, y: 8 },
        { typ: "kista", x: 13, y: 9, om: "marinaFri", flagga: "kistaTang", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Marina sjunger en liten sång för dig."] }
      ]
    },

    korallrevet: {
      namn: "Korallrevet",
      plats: [2, 2],
      grind: "coralieFri",
      malen: { flagga: "coralieFri", tid: 600, text: ["Alla tre sjöstjärnorna lyser!", "Nätet runt Coralie brister – hon är fri!"] },
      karta: [
        "rrrrrrrrrrrrrrrr",
        "rSSSSSSSSSSSSSSr",
        "rSSSSSSSSSrrrrSr",
        "rSSSSSSSSSrSSrSr",
        "rSSSrSSSSSrSSrSr",
        "SSSSSSSSSSrGGrSr",
        "rSSSSSSSSSSSSSSr",
        "rSSSSSSrSSSSSSSr",
        "rSSSSSSSSSSSSSSr",
        "rSSSSSSSSSSSSSSr",
        "rrrrrrrrrrrrrrrr"
      ],
      saker: [
        { typ: "mal", figur: "sjostjarna", lysByt: { o: "y" }, x: 2, y: 8 },
        { typ: "mal", figur: "sjostjarna", lysByt: { o: "y" }, x: 7, y: 1 },
        { typ: "mal", figur: "sjostjarna", lysByt: { o: "y" }, x: 14, y: 8 },
        { typ: "npc", namn: "Sjöjungfrun Coralie", figur: "sjojungfru", byt: { r: "y", R: "Y" }, anim: ["sjojungfru", "sjojungfru_2"], animFart: 40, x: 11.5, y: 3.5, prat: [
          { om: "neptunBesegrad", rader: ["Lalala! Havet är lugnt igen. Du är vår hjälte!"] },
          { om: "coralieFri", rader: [
            "Fri! Äntligen! Tack, jag heter Coralie.",
            "Naia, vår yngsta syster, är inlåst bakom en dörr på Ruintorget, norr om Sandbotten.",
            "Nyckeln? Neptun gömde den i det gamla skeppsvraket väster om torget."
          ] },
          { rader: [
            "Hjälp! Neptun har snärjt mig i ett magiskt nät!",
            "Nätet brister om alla tre sjöstjärnorna lyser på en gång. Skjut på dem med slangbellan!",
            "Men skynda dig – de slocknar igen efter en liten stund."
          ] }
        ] },
        { typ: "krabba", x: 5, y: 6 },
        { typ: "krabba", x: 9, y: 8 },
        { typ: "bagge", figur: "hummer", fart: 0.32, hp: 2, poang: 20, x: 12, y: 7 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_korallrevet" }
      ]
    },

    ruintorget: {
      namn: "Ruintorget",
      plats: [1, 1],
      grind: ["marinaFri", "coralieFri", "naiaFri"],
      las: {
        flagga: "parlLas",
        lastText: ["Dörren är låst. Bakom den hörs någon som sjunger sorgset."],
        oppnaText: ["Nyckeln passar! Den gamla stendörren glider upp i ett moln av sand."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "parlkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWGGWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSSrSSSSSSSSrSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "SSSSSSSSSSSSSSSL",
        "WSSSSSSSSSSSSSSW",
        "WSSrSSSSSSSSrSSW",
        "rSSSSSSSSSSSSSSr",
        "gSSSSSSSSSSSSSSg",
        "rgrrgrrSSrrgrrgr"
      ],
      saker: [
        { typ: "npc", namn: "Sköldpaddan Tora", figur: "groda", byt: { g: "G", l: "g", w: "L" }, x: 10, y: 3, prat: [
          { om: "neptunBesegrad", rader: ["Mmm... Jag har simmat i havet i trehundra år. Det här är den bästa dagen hittills."] },
          { rader: [
            "Mmm... Jag är Tora. Jag är mycket, mycket gammal.",
            "Porten norrut leder till Kung Neptuns tronsal. Den öppnas bara när alla tre sjöjungfrurna är fria.",
            "Neptun var snäll en gång, vet du. Något fick honom att bli arg och ensam..."
          ] }
        ] },
        { typ: "bagge", figur: "hummer", jagar: true, fart: 0.34, hp: 2, poang: 20, x: 4, y: 6 },
        { typ: "krabba", x: 10, y: 8 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_ruintorget" }
      ]
    },

    vraket: {
      namn: "Skeppsvraket",
      plats: [0, 1],
      karta: [
        "rrrrrrrrrrrrrrrr",
        "rSSSSSSSSSSSSSSr",
        "rSHHHHHHHHHHSSSr",
        "rSHSSSSSSSSHSSSr",
        "rSHSSSSSSSSHSSSr",
        "rSHSSSSSSSSSSSSS",
        "rSHSSSSSSSSHSSSr",
        "rSHHHHHHHHHHSSSr",
        "rSSSSSSSSSSSSSSr",
        "rSSgSSSSSSSgSSSr",
        "rrrrrrrrrrrrrrrr"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaVrak", innehall: "nyckel",
          text: ["Du hittade en gammal mässingsnyckel!", "Den är grön av havet. Den passar nog dörren på Ruintorget."] },
        { typ: "bagge", figur: "hummer", jagar: true, fart: 0.34, hp: 2, poang: 20, x: 8, y: 4 },
        { typ: "bagge", figur: "hummer", fart: 0.3, hp: 2, poang: 20, x: 13, y: 2 },
        { typ: "krabba", x: 6, y: 8 },
        { typ: "npc", namn: "Blåsfisken Bosse", figur: "fisk", byt: { o: "c", y: "w" }, anim: ["fisk", "fisk_2"], animFart: 34, x: 13, y: 9, prat: [
          { om: "kistaVrak", rader: ["Blubb! Du tog nyckeln? Modigt! Humrarna i skeppet är de argaste i hela havet."] },
          { rader: [
            "Blubb! Jag är Bosse. Det här skeppet sjönk för länge, länge sedan.",
            "Kung Neptun gömde en nyckel i kistan därinne. Men humrarna vaktar den.",
            "Humrarna tål två slag. Slå, backa och slå igen!"
          ] }
        ] }
      ]
    },

    parlkammaren: {
      namn: "Pärlkammaren",
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WrSSSSSSSSSSSSrW",
        "WSSSSSrSSrSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSrSSrSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WrSSSSSSSSSSSSrW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "ruintorget", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Sjöjungfrun Naia", figur: "sjojungfru", byt: { r: "p", c: "P", g: "p" }, anim: ["sjojungfru", "sjojungfru_2"], animFart: 40, x: 7.5, y: 3, prat: [
          { om: "neptunBesegrad", rader: ["Neptun bad om förlåtelse! Och nu sjunger vi alla tillsammans – han också."] },
          { om: "naiaFri", rader: ["Nu är vi alla tre fria! Porten till tronsalen står öppen. Kom ihåg: skjut ut kraftsnäckorna!"] },
          { satt: "naiaFri", poang: 100, rader: [
            "Åh! Någon kom! Jag trodde att ingen skulle hitta mig här.",
            "Jag är Naia. Är Marina och Coralie fria också? Vad bra!",
            "Nu när vi är fria allihop öppnas porten till Neptuns tronsal. Vi följer med och sjunger för dig!",
            "Neptun skrämde mig, men jag tror att han egentligen bara är ensam..."
          ] }
        ] },
        { typ: "bagge", figur: "hummer", jagar: true, fart: 0.36, hp: 2, poang: 20, x: 3, y: 6 },
        { typ: "bagge", figur: "hummer", jagar: true, fart: 0.36, hp: 2, poang: 20, x: 12, y: 6 },
        { typ: "guld", x: 1.5, y: 8, varde: 50, flagga: "parlGuldA", figur: "parla" },
        { typ: "guld", x: 13.5, y: 8, varde: 50, flagga: "parlGuldB", figur: "parla" }
      ]
    },

    tronsalen: {
      namn: "Neptuns tronsal",
      plats: [1, 0],
      morker: 0.3,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WrSSSSSSSSSSSSrW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WrSSSSSSSSSSSSrW",
        "WWWWWWWSSWWWWWWW"
      ],
      saker: [
        { typ: "mal", snacka: true, figur: "kraftsnacka", x: 2, y: 7, inte: "neptunBesegrad" },
        { typ: "mal", snacka: true, figur: "kraftsnacka", x: 13, y: 7, inte: "neptunBesegrad" },
        { typ: "mal", snacka: true, figur: "kraftsnacka", x: 7.5, y: 5.5, inte: "neptunBesegrad" },
        { typ: "haxa", figur: "neptun", namn: "Kung Neptun", x: 7, y: 1.5, hp: 3, flagga: "neptunBesegrad", inte: "neptunBesegrad",
          kast: "flamma", kastFarg: "255,150,60", kastPunkt: [26, 3], kastStorlek: 2, snackor: true, snackTid: 600, yrTid: 170,
          platser: [[3, 1.5], [10, 1.5], [6.5, 1], [2, 3.5], [11, 3.5]],
          hjalpare: { namn: "Fisken Fenja", figur: "fisk", kast: "fisk" },
          halsning: [
            "VEM VÅGAR SIMMA IN I MIN TRONSAL?",
            "Jag är Kung Neptun, härskare över alla hav! Och du har släppt mina sjöjungfrur!",
            "Nu ska du få känna på min treudd. Den sprutar eld – till och med här nere!"
          ],
          igen: ["HA! Tillbaka för att bli grillad?"],
          skoldText: ["Treudden glöder – Neptun är för stark nu!", "Kraftsnäckorna ger honom styrka. Skjut ut alla tre med slangbellan, så slocknar treudden."],
          slocknaText: ["Den sista kraftsnäckan slocknar – och treudden fräser till och slocknar!", "Neptun är alldeles yr. Slå till med käppen nu!"],
          slocknaKort: "Treudden slocknar – slå till!",
          slut: [
            "Neptun sjunker ner på sin tron. Treudden slocknar för gott, och det enda som kommer ur den är små bubblor.",
            "\"Jag... jag ville bara att någon skulle sjunga för mig. Ingen hälsar ju på mig här nere.\"",
            "Sjöjungfrurna simmar in. \"Men Neptun – vi sjunger gärna för dig. Du behöver bara fråga snällt!\"",
            "Kung Neptun ler för första gången på hundra år. Han släpper humrarna och krabborna fria och lovar att vara snäll."
          ] },
        { typ: "npc", namn: "Sjöjungfrun Marina", figur: "sjojungfru", anim: ["sjojungfru", "sjojungfru_2"], animFart: 40, x: 4, y: 4, om: "neptunBesegrad", prat: [
          { rader: ["Tralala! Neptun sjunger med oss nu. Han har faktiskt en ganska fin basröst!"] }
        ] },
        { typ: "npc", namn: "Kung Neptun", figur: "neptun", stor: true, x: 7, y: 1.5, om: "neptunBesegrad", prat: [
          { rader: [
            "Hrrm. Tack för att du fick mig att tänka om, lilla vän.",
            "Ta min treudd som minne. Jag behöver den inte längre – nu har jag vänner i stället."
          ] }
        ] },
        { typ: "npc", namn: "Sjöjungfrun Coralie", figur: "sjojungfru", byt: { r: "y", R: "Y" }, anim: ["sjojungfru", "sjojungfru_2"], animFart: 40, x: 11, y: 4, om: "neptunBesegrad", prat: [
          { rader: ["Lalala! Kom tillbaka och lyssna på oss när du vill!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 7, om: "neptunBesegrad", inte: "hjartaNeptun", flagga: "hjartaNeptun",
          text: ["Neptun tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 7, om: "neptunBesegrad", flagga: "kistaNeptun", innehall: "treudd",
          text: ["Du fick Neptuns treudd!", "Den är av rent guld. Nu sprutar den bara små, snälla bubblor."] }
      ]
    },

    blackfiskgrottan: {
      namn: "Bläckfiskens grotta",
      inne: true,
      morker: 0.45,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WrSSSSSSSSSSSSrW",
        "WSSSSSSSSSSSSSSW",
        "WSSrSSSSSSSSrSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSrSSSSSSSSrSSW",
        "WSSSSSSSSSSSSSSW",
        "WgSSSSSSSSSSSSgW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "sandbotten", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 4, flagga: "kistaBlack", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den var lite bläckig, men den fungerar."] },
        { typ: "guld", x: 3, y: 5, varde: 50, flagga: "blackGuldA", figur: "parla" },
        { typ: "guld", x: 12, y: 5, varde: 50, flagga: "blackGuldB", figur: "parla" },
        { typ: "npc", namn: "Bläckfisken Blomqvist", figur: "fisk", byt: { o: "p", y: "P" }, x: 11, y: 8, prat: [
          { rader: [
            "Blubb... Oj, du hittade mig. Jag sprutar bläck om jag blir rädd, men du verkar snäll.",
            "Ta kistan. Jag har vaktat den i hundra år och vet inte ens vad man gör med en hjärtbehållare."
          ] }
        ] },
        { typ: "krabba", x: 4, y: 8 }
      ]
    }
  }
};
