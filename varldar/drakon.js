// Drakön – bakom drakägget i Kanjonen (Kaktusdalen), när Svarte Sam är besegrad.
//
// Sotdraken har fångat tre drakungar i sina lavagrottor. Rädda Flamma, Glöd och Gnista,
// så öppnas vägen till Sotdrakens krater.
//
// Nya saker:
//   "flakt": en stor fläkt som blåser åt hållet rikt. Tryck A eller slå för att vrida den.
//   Sotdraken är en "haxa" med flaktar: true och kast: "rok". Rökbollar som hamnar i
//   vinden blåser med den – och träffar de draken nyser han och blir yr.
// Elaka: eldbollar och lavasniglar. Snälla: drakungar, salamandrar och en gammal sköldpaddsdrake.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.drakon = {
  ledtradar: [
    { inte: "flammaFri", text: "På Lavafältet (väster om Vulkanstranden): knuffa stenen åt höger, upp på plattan." },
    { inte: "glodFri", text: "I Askdalen (öster om Vulkanstranden): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "lavaLas", text: "I Askskogen (väster om Drakbyn) finns en kista med en nyckel. Den passar dörren i Drakbyns östra vägg." },
    { inte: "gnistaFri", text: "Bakom den låsta dörren i Drakbyn ligger Lavagrottan. Prata med drakungen Gnista!" },
    { inte: "sotdrakeBesegrad", text: "Vrid fläktarna (tryck A) så att vinden blåser mot Sotdraken. Då blåser hans egen rök tillbaka – och han nyser sig yr!" },
    { text: "Ön är varm men fridfull igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Drakön",
  start: { rum: "vulkanstranden", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "vulkanstranden", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar i den varma, svarta sanden.", "Sala: \"Ssss! Där är du. Akta dig för eldbollarna!\""],
  intro: [
    "Drakägget spricker – och du står på en ö där en vulkan pyser och ryker.",
    "Lavan glöder röd och luften är varm som i en bastu.",
    "Från vulkanens topp hörs ett hostande vrål: \"KOFF KOFF! Alla drakungar är MINA!\""
  ],
  farger: { T: "#8a7f74", t: "#6b6158" },
  morker: 0.12, morkerFarg: "90,30,10",
  flugFlagga: "sotdrakeBesegrad",
  resa: { rum: "vulkanstranden", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "kristallgrottan", namn: "Kristallgrottan", ledtrad: "I Vulkanstrandens södra kant har en klippa spruckit. Skjut på den!" }
  ],
  musik: "drake",
  golv: "S",

  rum: {
    vulkanstranden: {
      namn: "Vulkanstranden",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "kristallgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "#######SS#######",
        "#SSSSSSSSSSSFFF#",
        "#SSSSSSSSSSSSFF#",
        "#SS#SSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "SSSSSSSSSSSSSSSS",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSS#SSS#",
        "#FFSSSSSSSSSSSS#",
        "#FFFSSSSSSSSSSS#",
        "############K###"
      ],
      saker: [
        { typ: "portal", figur: "drakagg", x: 2, y: 1, vaken: true, till: { varld: "kaktusdalen", rum: "kanjonen", x: 11, y: 5, riktning: "vanster", namn: "Kaktusdalen (Kanjonen)" } },
        { typ: "npc", namn: "Salamandern Sala", figur: "salamander", x: 5, y: 2, prat: [
          { om: "sotdrakeBesegrad", rader: ["Ssss! Sotdraken har slutat hosta. Nu kan alla andas fritt på ön!"] },
          { rader: [
            "Ssss! Hej! Jag är Sala, salamander. Jag tål värmen – men du får akta dig!",
            "Sotdraken har fångat tre drakungar: Flamma, Glöd och Gnista.",
            "Flamma är på Lavafältet i väster och Glöd i Askdalen i öster.",
            "Gnista? Hon är inlåst i Lavagrottan, bakom en låst dörr i Drakbyn."
          ] }
        ] },
        { typ: "npc", namn: "Sköldpaddsdraken Torgny", figur: "skoldpaddsdrake", stor: true, x: 10, y: 6, prat: [
          { om: "sotdrakeBesegrad", rader: ["Hmmm. Tack, unga hjälte. Nu får vi gamla drakar vila i lugn och ro."] },
          { rader: [
            "Hmmm. Jag är Torgny, den äldsta draken på ön. Jag sprutar inte eld längre – bara ånga.",
            "Sotdraken sprutar svart rök. Men rök blåser åt det håll vinden blåser...",
            "I kratern finns stora fläktar. Vrid dem rätt, så får han sin egen rök i näsan!"
          ] }
        ] },
        { typ: "bagge", figur: "eldboll", fart: 0.6, poang: 15, x: 9, y: 9 },
        { typ: "blomma", x: 13, y: 4, flagga: "blomma_vulkanstranden" }
      ]
    },

    lavafaltet: {
      namn: "Lavafältet",
      plats: [0, 2],
      platta: "flammaFri",
      grind: "flammaFri",
      plattaText: ["Stenen glider upp på plattan – klonk!", "Lavagallret sjunker ner. Flamma är fri!"],
      karta: [
        "################",
        "#SSSSSSSSSSSSSS#",
        "#SWWWWSSSSSS#SS#",
        "#SWSSWSSSSSSSSS#",
        "#SWSSWSSSSSSSFF#",
        "#SWGGWSSSSSSSSSS",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSS_#SS#",
        "#SSSSSSSSSSSSSS#",
        "#FFFSSSSSSSSFFF#",
        "################"
      ],
      saker: [
        { typ: "sten", x: 6, y: 7 },
        { typ: "npc", namn: "Drakungen Flamma", figur: "drakunge", byt: { g: "r", l: "o", G: "R" }, x: 3.5, y: 3.5, prat: [
          { om: "sotdrakeBesegrad", rader: ["Fffff! Titta, jag kan spruta en liten låga! Tack för allt!"] },
          { om: "flammaFri", rader: [
            "Fff! Fri! Tack! Jag heter Flamma.",
            "Sotdraken svävar i kratern och sprutar rökbollar. Käppen biter inte på honom.",
            "Men om hans egen rök blåser tillbaka i näsan på honom nyser han sig alldeles yr!"
          ] },
          { rader: [
            "Fff! Hjälp! Jag sitter bakom ett galler!",
            "Gallret sjunker om stenen hamnar på plattan. Knuffa den åt höger!"
          ] }
        ] },
        { typ: "npc", namn: "Salamandern Sixten", figur: "salamander", byt: { o: "y", y: "o" }, x: 12, y: 3, prat: [
          { rader: ["Ssss! Om stenen fastnar kan du gå ut och in igen. Då ligger den där den låg först."] }
        ] },
        { typ: "bagge", figur: "eldboll", fart: 0.6, poang: 15, x: 10, y: 4 },
        { typ: "kista", x: 13, y: 8, om: "flammaFri", flagga: "kistaLava", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är varm som en sten i solen."] }
      ]
    },

    askdalen: {
      namn: "Askdalen",
      plats: [2, 2],
      grind: "glodFri",
      malen: { flagga: "glodFri", tid: 600, text: ["Alla tre måltavlorna glöder!", "Askmolnet lättar – Glöd är fri!"] },
      karta: [
        "################",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSWWWWS#",
        "#SSSSSSSSSWSSWS#",
        "#SSSS#SSSSWSSWS#",
        "SSSSSSSSSSWGGWS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSS#SSSSSS#SSS#",
        "#SSSSSSSSSSSSSS#",
        "################"
      ],
      saker: [
        { typ: "mal", x: 2, y: 8 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 8 },
        { typ: "npc", namn: "Drakungen Glöd", figur: "drakunge", byt: { g: "o", l: "y", G: "n" }, x: 11.5, y: 3.5, prat: [
          { om: "sotdrakeBesegrad", rader: ["Fff! Nu glöder jag av glädje!"] },
          { om: "glodFri", rader: [
            "Fff! Tack! Jag heter Glöd.",
            "Gnista, vår minsta syster, är inlåst i Lavagrottan. Dörren finns i Drakbyn.",
            "Nyckeln gömde Sotdraken i Askskogen!"
          ] },
          { rader: [
            "Fff! Hjälp! Sotdraken har stängt in mig i ett moln av aska!",
            "Det lättar om alla tre måltavlorna glöder på en gång. Skjut på dem med slangbellan!"
          ] }
        ] },
        { typ: "bagge", figur: "eldboll", fart: 0.6, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "snigelond", byt: { p: "r", P: "o" }, fart: 0.3, hp: 2, poang: 15, x: 9, y: 9 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_askdalen" }
      ]
    },

    drakbyn: {
      namn: "Drakbyn",
      plats: [1, 1],
      grind: ["flammaFri", "glodFri", "gnistaFri"],
      las: {
        flagga: "lavaLas",
        lastText: ["Lavagrottans dörr är låst. Därinne hörs ett litet fräsande."],
        oppnaText: ["Nyckeln passar! Stendörren glider åt sidan i ett moln av ånga."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "lavagrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "#######GG#######",
        "#SSSSSSSSSSSSSS#",
        "#S##SSSSSSSS##S#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSFFSSSSSS#",
        "SSSSSSSFFSSSSSSL",
        "#SSSSSSSSSSSSSS#",
        "#S##SSSSSSSS##S#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#######SS#######"
      ],
      saker: [
        { typ: "npc", namn: "Drakmamman Drava", figur: "drakunge", byt: { g: "p", l: "P", G: "v" }, x: 10, y: 3, prat: [
          { om: "sotdrakeBesegrad", rader: ["Tack, tack! Sotdraken har lovat att bara spruta vanlig eld från och med nu."] },
          { rader: [
            "Hej, lilla vän. Jag är Drava, drakungarnas mamma.",
            "Porten norrut leder till Sotdrakens krater. Den öppnas när alla tre ungarna är fria.",
            "Sotdraken var vår vän en gång. Han började hosta och blev sur, och nu sprutar han bara rök..."
          ] }
        ] },
        { typ: "bagge", figur: "eldboll", fart: 0.6, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "snigelond", byt: { p: "r", P: "o" }, fart: 0.3, hp: 2, poang: 15, x: 11, y: 8 }
      ]
    },

    askskogen: {
      namn: "Askskogen",
      plats: [0, 1],
      karta: [
        "################",
        "#SSSSSSSSSSSSSS#",
        "#S######SSSSSSS#",
        "#S#SSSS#SSSFSSS#",
        "#S#SSSS#SSSSSSS#",
        "#S#SSSS#SSSSSSSS",
        "#S###S##SSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSFSSSSSFSSSS#",
        "#SSSSSSSSSSSSSS#",
        "################"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaAsk", innehall: "nyckel",
          text: ["Du hittade en svart nyckel av lavasten!", "Den passar nog Lavagrottans dörr."] },
        { typ: "npc", namn: "Salamandern Sigrid", figur: "salamander", byt: { o: "r" }, x: 12, y: 2, prat: [
          { om: "kistaAsk", rader: ["Ssss! Bra! Spring nu till Lavagrottan!"] },
          { rader: [
            "Ssss! Jag är Sigrid. Sotdraken gömde en nyckel innanför stenarna.",
            "Ingången är på södra sidan. Akta dig för eldbollarna – de studsar!"
          ] }
        ] },
        { typ: "bagge", figur: "eldboll", fart: 0.6, poang: 15, x: 10, y: 7 },
        { typ: "bagge", figur: "snigelond", byt: { p: "r", P: "o" }, fart: 0.3, hp: 2, poang: 15, x: 5, y: 9 },
        { typ: "bagge", figur: "eldboll", fart: 0.6, poang: 15, x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_askskogen" }
      ]
    },

    lavagrottan: {
      namn: "Lavagrottan",
      inne: true,
      morker: 0.35, morkerFarg: "60,10,0",
      golv: "u",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VFuuuuuuuuuuuuFV",
        "VuuuuuuuuuuuuuuV",
        "VuuuFuuuuuuFuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuFuuuuuuFuuuV",
        "VuuuuuuuuuuuuuuV",
        "VFuuuuuuuuuuuuFV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "drakbyn", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Drakungen Gnista", figur: "drakunge", byt: { g: "y", l: "w", G: "o" }, x: 7.5, y: 2.5, prat: [
          { om: "sotdrakeBesegrad", rader: ["Fff! Sotdraken sa förlåt. Han hade ont i halsen i hundra år och ingen hjälpte honom."] },
          { om: "gnistaFri", rader: ["Fff! Nu är vi alla tre fria! Porten till kratern står öppen!"] },
          { satt: "gnistaFri", poang: 100, rader: [
            "Fff! Du kom! Det var så varmt och ensamt här inne!",
            "Jag heter Gnista. Är Flamma och Glöd fria också? Hurra!",
            "Nu när vi alla tre är fria öppnas porten till Sotdrakens krater, norr om Drakbyn.",
            "Vrid fläktarna så att vinden blåser mot honom! Då nyser han."
          ] }
        ] },
        { typ: "bagge", figur: "eldboll", fart: 0.6, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "eldboll", fart: 0.6, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 5, y: 5, varde: 50, flagga: "lavaGuldA" },
        { typ: "guld", x: 10, y: 5, varde: 50, flagga: "lavaGuldB" }
      ]
    },

    kratern: {
      namn: "Sotdrakens krater",
      plats: [1, 0],
      morker: 0.2, morkerFarg: "60,20,10",
      karta: [
        "################",
        "#FSSSSSSSSSSSSF#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#FSSSSSSSSSSSSF#",
        "#######SS#######"
      ],
      saker: [
        { typ: "flakt", rikt: "upp", x: 1, y: 5, inte: "sotdrakeBesegrad" },
        { typ: "flakt", rikt: "ner", x: 14, y: 5, inte: "sotdrakeBesegrad" },
        { typ: "flakt", rikt: "vanster", x: 8, y: 9, inte: "sotdrakeBesegrad" },
        { typ: "haxa", figur: "sotdrake", namn: "Sotdraken", x: 7, y: 1, hp: 3, flagga: "sotdrakeBesegrad", inte: "sotdrakeBesegrad",
          kast: "rok", kastFarg: "120,110,100", kastPunkt: [16, 18], flaktar: true, yrTid: 150,
          platser: [[11, 4], [3, 4], [7, 1]],
          hjalpare: { namn: "Drakungen Flamma", figur: "drakunge", byt: { g: "r", l: "o", G: "R" }, kast: "vatten" },
          halsning: [
            "KOFF KOFF! VEM ÄR DET SOM KLÄTTRAT UPP I MIN KRATER?",
            "Jag är Sotdraken! Och du har släppt mina drakungar! KOFF!",
            "Nu ska du få smaka på min svarta rök. Ingen käpp biter på en drake!"
          ],
          igen: ["KOFF! Tillbaka för mer rök?"],
          skoldText: ["Käppen studsar mot drakens hårda fjäll!", "Vrid fläktarna med A så att vinden blåser mot draken – då blåser hans egen rök tillbaka på honom."],
          vindText: ["Vinden blåser röken rakt tillbaka i drakens näsa!", "ATJOOO! Han nyser och blir alldeles yr. Slå till!"],
          vindKort: "ATJOO! Slå till!",
          traffKort: ["Aj! Fjällen skramlar!", "Aj aj! Röken tar slut!"],
          slut: [
            "Sotdraken nyser en sista gång – och ut kommer en liten, klar låga i stället för rök.",
            "\"Oj! Min eld är tillbaka! Jag har haft sot i halsen i hundra år och kunde inte spruta riktig eld.\"",
            "Drakungarna flyger fram och kramar honom. \"Vi visste att du var snäll egentligen!\"",
            "Sotdraken ler och blåser en ring av eld. Han lovar att vara öns snällaste drake."
          ] },
        { typ: "npc", namn: "Sotdraken", figur: "sotdrake", stor: true, x: 7, y: 1, om: "sotdrakeBesegrad", prat: [
          { rader: [
            "Hrrm... tack för att du blåste bort mitt sot, lilla vän.",
            "Ta mitt finaste fjäll som minne. Det är varmt som en liten brasa."
          ] }
        ] },
        { typ: "npc", namn: "Drakungen Flamma", figur: "drakunge", byt: { g: "r", l: "o", G: "R" }, x: 4, y: 5, om: "sotdrakeBesegrad", prat: [
          { rader: ["Fff! Sotdraken ska lära oss att spruta eldringar!"] }
        ] },
        { typ: "npc", namn: "Drakungen Glöd", figur: "drakunge", byt: { g: "o", l: "y", G: "n" }, x: 11, y: 5, om: "sotdrakeBesegrad", prat: [
          { rader: ["Fff! Kom tillbaka och hälsa på oss på Drakön!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "sotdrakeBesegrad", inte: "hjartaSotdrake", flagga: "hjartaSotdrake",
          text: ["Draken tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "sotdrakeBesegrad", flagga: "kistaSotdrake", innehall: "drakfjall",
          text: ["Du fick drakfjället!", "Det skimrar grönt och är varmt som en liten brasa."] }
      ]
    },

    kristallgrottan: {
      namn: "Kristallgrottan",
      inne: true,
      morker: 0.5,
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
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "vulkanstranden", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaKristall", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den glittrar som kristallerna runt omkring."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "kristallGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "kristallGuldB" },
        { typ: "npc", namn: "Drakungen Pyro", figur: "drakunge", byt: { g: "c", l: "C", G: "b" }, x: 12, y: 8, prat: [
          { rader: [
            "Fff? Oj, du hittade mitt gömställe! Jag är Pyro – den enda blå draken på ön.",
            "Jag gömde mig här när Sotdraken blev arg. Ta kistan, du har förtjänat den!"
          ] }
        ] }
      ]
    }
  }
};
