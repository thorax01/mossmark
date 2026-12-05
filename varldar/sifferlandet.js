// Sifferlandet – bakom Räkneboken på Ordtorget (Bokstavslandet), när Bläckplumpen är besegrad.
//
// Räknetrollet Krångel har rört till alla tal och fångat siffrorna Ett, Två och Tre.
// Rädda dem, så öppnas vägen till Krångels kammare.
//
// Nya saker:
//   Sifferklossar: "sten" med tal: n (figur "tal_n"). Rummets summor: [{ rutor, summa }] –
//   klossarna på plattorna i en grupp måste tillsammans bli summan.
//   "talskylt": en skylt med text ("+") eller grupp: n (visar "=" och gruppens summa).
//   Räknetrollet är en "haxa" med ord: true och tal: [...] – han blir yr när talet stämmer,
//   och byter tal varje gång han flyttar sig.
// Elaka: minustecken. Snälla: nollan Nolla, ugglor och sifferklossar.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.sifferlandet = {
  ledtradar: [
    { inte: "ettFri", text: "På Plusbacken (väster om Räknegården): knuffa sifferklossar till plattorna så att det blir 5 och 8." },
    { inte: "tvaFri", text: "På Summaängen (öster om Räknegården): tre klossar som tillsammans blir 9!" },
    { inte: "sifferLas", text: "I Gångerskogen (väster om Torget) finns en kista med en nyckel. Knuffa två klossar som blir 6." },
    { inte: "treFri", text: "Bakom den låsta dörren på Torget ligger Räknekammaren. Prata med Tre!" },
    { inte: "krangelBesegrad", text: "Räknetrollet blir yr när klossarna på plattorna blir talet på skylten. Han byter tal varje gång!" },
    { text: "Alla tal är på rätt plats igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Sifferlandet",
  start: { rum: "raknegarden", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "raknegarden", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar bredvid en stor nolla.", "Nolla: \"Hej igen! Noll problem, du är som ny!\""],
  intro: [
    "Räkneboken slår upp sina sidor – och du kliver rakt in i ett land av siffror.",
    "Överallt står stora sifferklossar, och marken är rutig som ett räknehäfte.",
    "Någonstans hörs en grinig röst: \"Två plus två är... FEM! Hehehe! Allt ska bli fel!\""
  ],
  farger: { T: "#eef3fa", t: "#cdd9e8" },
  flugFlagga: "krangelBesegrad",
  resa: { rum: "raknegarden", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "nollanshala", namn: "Nollans gömställe", ledtrad: "I Räknegårdens södra kant har en klippa spruckit. Skjut på den!" }
  ],
  musik: "siffra",
  golv: "S",

  rum: {
    raknegarden: {
      namn: "Räknegården",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "nollanshala", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "#######SS#######",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SS#SSSSSSSS#SS#",
        "#SSSSSSSSSSSSSS#",
        "SSSSSSSSSSSSSSSS",
        "#SSSSSSSSSSSSSS#",
        "#SS#SSSSSSSS#SS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "############K###"
      ],
      saker: [
        { typ: "portal", figur: "rakneboken", x: 2, y: 1, vaken: true, till: { varld: "bokstavslandet", rum: "ordtorget", x: 12, y: 3.9, riktning: "ner", namn: "Bokstavslandet (Ordtorget)" } },
        { typ: "npc", namn: "Nollan Nolla", figur: "tal_0", byt: { C: "y", c: "Y" }, x: 5, y: 2, prat: [
          { om: "krangelBesegrad", rader: ["Noll fel! Alla tal är rätt igen. Tack!"] },
          { rader: [
            "Hej! Jag är Nolla. Jag är ingenting – men utan mig blir tio bara ett!",
            "Räknetrollet Krångel har fångat Ett, Två och Tre.",
            "Ett är på Plusbacken i väster och Två på Summaängen i öster.",
            "Tre är inlåst i Räknekammaren, bakom en låst dörr på Torget."
          ] }
        ] },
        { typ: "npc", namn: "Ugglan Decimal", figur: "uggla", x: 10, y: 7, prat: [
          { om: "krangelBesegrad", rader: ["Hoo! Nu räknar alla rätt igen. Plus är plus och minus är minus."] },
          { rader: [
            "Hoo! Här knuffar man sifferklossar till plattorna.",
            "Står det 3 + 4 = 7, då ska klossarna tillsammans bli 7. Tre och fyra blir sju!",
            "Fastnar en kloss kan du gå ut och in igen. Då ligger alla där de låg först."
          ] }
        ] },
        { typ: "bagge", figur: "minus", fart: 0.5, poang: 15, x: 9, y: 9 },
        { typ: "blomma", x: 13, y: 8, flagga: "blomma_raknegarden" }
      ]
    },

    plusbacken: {
      namn: "Plusbacken",
      plats: [0, 2],
      platta: "ettFri",
      grind: "ettFri",
      plattaText: ["Klick! Båda talen stämmer.", "Gallret sjunker ner. Ett är fri!"],
      summor: [
        { rutor: [[5, 3], [7, 3]], summa: 5 },
        { rutor: [[5, 7], [7, 7]], summa: 8 }
      ],
      karta: [
        "################",
        "#SSSSSSSSSSWWWW#",
        "#SSSSSSSSSSWSSW#",
        "#SSSS_S_SSSWSSW#",
        "#SSSSSSSSSSWGGW#",
        "#SSSSSSSSSSSSSSS",
        "#SSSSSSSSSSSSSS#",
        "#SSSS_S_SSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "################"
      ],
      saker: [
        { typ: "talskylt", text: "+", x: 6, y: 3 },
        { typ: "talskylt", grupp: 0, x: 8, y: 3 },
        { typ: "talskylt", text: "+", x: 6, y: 7 },
        { typ: "talskylt", grupp: 1, x: 8, y: 7 },
        { typ: "sten", figur: "tal_1", tal: 1, x: 3, y: 2 },
        { typ: "sten", figur: "tal_2", tal: 2, x: 9, y: 5 },
        { typ: "sten", figur: "tal_3", tal: 3, x: 3, y: 8 },
        { typ: "sten", figur: "tal_4", tal: 4, x: 7, y: 5 },
        { typ: "sten", figur: "tal_5", tal: 5, x: 11, y: 8 },
        { typ: "sten", figur: "tal_6", tal: 6, x: 3, y: 5 },
        { typ: "npc", namn: "Ettan Ett", figur: "tal_1", byt: { C: "P", c: "r" }, x: 12.5, y: 2.5, prat: [
          { om: "krangelBesegrad", rader: ["Jag är nummer ett! Och du är nummer ett för mig!"] },
          { om: "ettFri", rader: [
            "Tack! Jag heter Ett.",
            "Räknetrollet tycker om att byta tal hela tiden. Titta noga på skylten när du slåss mot honom!"
          ] },
          { rader: [
            "Hjälp! Krångel har låst in mig!",
            "Gallret öppnas när båda talen stämmer: något plus något blir 5, och något plus något blir 8."
          ] }
        ] },
        { typ: "bagge", figur: "minus", fart: 0.5, poang: 15, x: 13, y: 8 },
        { typ: "kista", x: 13, y: 6, om: "ettFri", flagga: "kistaPlus", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Ett hjärta plus ett hjärta... blir fler hjärtan!"] }
      ]
    },

    summaangen: {
      namn: "Summaängen",
      plats: [2, 2],
      platta: "tvaFri",
      grind: "tvaFri",
      plattaText: ["Klick! Tre tal som blir nio.", "Gallret sjunker ner. Två är fri!"],
      summor: [
        { rutor: [[3, 3], [5, 3], [7, 3]], summa: 9 }
      ],
      karta: [
        "################",
        "#SSSSSSSSSSWWWW#",
        "#SSSSSSSSSSWSSW#",
        "#SS_S_S_SSSWSSW#",
        "#SSSSSSSSSSWGGW#",
        "SSSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "################"
      ],
      saker: [
        { typ: "talskylt", text: "+", x: 4, y: 3 },
        { typ: "talskylt", text: "+", x: 6, y: 3 },
        { typ: "talskylt", grupp: 0, x: 8, y: 3 },
        { typ: "sten", figur: "tal_1", tal: 1, x: 3, y: 6 },
        { typ: "sten", figur: "tal_2", tal: 2, x: 6, y: 6 },
        { typ: "sten", figur: "tal_3", tal: 3, x: 9, y: 6 },
        { typ: "sten", figur: "tal_4", tal: 4, x: 4, y: 8 },
        { typ: "sten", figur: "tal_6", tal: 6, x: 8, y: 8 },
        { typ: "npc", namn: "Tvåan Två", figur: "tal_2", byt: { C: "l", c: "g" }, x: 12.5, y: 2.5, prat: [
          { om: "krangelBesegrad", rader: ["Två är bättre än en – särskilt när vi är fria!"] },
          { om: "tvaFri", rader: [
            "Tack! Jag heter Två.",
            "Tre sitter i Räknekammaren. Nyckeln gömde Krångel i Gångerskogen!"
          ] },
          { rader: [
            "Hjälp! Det här gallret öppnas med tre tal som tillsammans blir 9.",
            "Klossarna kan bara knuffas in från ovan eller under, för skyltarna står emellan."
          ] }
        ] },
        { typ: "bagge", figur: "minus", fart: 0.5, poang: 15, x: 12, y: 8 },
        { typ: "bagge", figur: "minus", fart: 0.5, poang: 15, x: 2, y: 9 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_summaangen" }
      ]
    },

    torget: {
      namn: "Torget",
      plats: [1, 1],
      grind: ["ettFri", "tvaFri", "treFri"],
      las: {
        flagga: "sifferLas",
        lastText: ["Räknekammarens dörr är låst. Därinne hörs någon räkna: \"Ett, två, tre... tre, tre...\""],
        oppnaText: ["Nyckeln passar! Dörren öppnas med ett plingande klick."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "raknekammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "#######GG#######",
        "#SSSSSSSSSSSSSS#",
        "#S##SSSSSSSS##S#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "SSSSSSSSSSSSSSSL",
        "#SSSSSSSSSSSSSS#",
        "#S##SSSSSSSS##S#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#######SS#######"
      ],
      saker: [
        { typ: "npc", namn: "Fyran Fyra", figur: "tal_4", byt: { C: "c", c: "b" }, x: 10, y: 3, prat: [
          { om: "krangelBesegrad", rader: ["Nu stämmer det igen: två plus två är fyra. Det är ju jag!"] },
          { rader: [
            "Hej! Porten norrut leder till Krångels kammare. Den öppnas när Ett, Två och Tre är fria.",
            "Krångel blir yr av rätt svar. Han tål inte när någon räknar rätt!"
          ] }
        ] },
        { typ: "bagge", figur: "minus", fart: 0.5, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "minus", fart: 0.5, poang: 15, x: 11, y: 8 }
      ]
    },

    gangerskogen: {
      namn: "Gångerskogen",
      plats: [0, 1],
      platta: "gangerKlar",
      grind: "gangerKlar",
      plattaText: ["Klick! Ett plus fem blir sex.", "Gallret framför kistan sjunker ner."],
      summor: [
        { rutor: [[6, 4], [8, 4]], summa: 6 }
      ],
      karta: [
        "################",
        "#SSSSSSSSSSSSSS#",
        "#SWWWWSSSSSSSSS#",
        "#SWSSWSSSSSSSSS#",
        "#SWSSW_S_SSSSSS#",
        "#SWGGWSSSSSSSSSS",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "################"
      ],
      saker: [
        { typ: "talskylt", text: "+", x: 7, y: 4 },
        { typ: "talskylt", grupp: 0, x: 9, y: 4 },
        { typ: "sten", figur: "tal_1", tal: 1, x: 6, y: 7 },
        { typ: "sten", figur: "tal_2", tal: 2, x: 11, y: 2 },
        { typ: "sten", figur: "tal_3", tal: 3, x: 11, y: 7 },
        { typ: "sten", figur: "tal_5", tal: 5, x: 8, y: 7 },
        { typ: "kista", x: 3.5, y: 3.5, flagga: "kistaGanger", innehall: "nyckel",
          text: ["Du hittade en nyckel formad som en sjua!", "Den passar nog Räknekammarens dörr."] },
        { typ: "npc", namn: "Sexan Sex", figur: "tal_6", byt: { C: "o", c: "n" }, x: 13, y: 8, prat: [
          { om: "kistaGanger", rader: ["Bra räknat! Spring nu till Räknekammaren!"] },
          { rader: ["Hej! Det är jag som är talet på skylten – sex!", "Vilka två klossar blir sex tillsammans? Det finns flera svar... men bara några klossar här."] }
        ] },
        { typ: "bagge", figur: "minus", fart: 0.5, poang: 15, x: 12, y: 3 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_gangerskogen" }
      ]
    },

    raknekammaren: {
      namn: "Räknekammaren",
      inne: true,
      golv: "<",
      karta: [
        "HHHHHHHHHHHHHHHH",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "H<<<<<<<<<<<<<<H",
        "HHHHHHHOOHHHHHHH"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "torget", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Trean Tre", figur: "tal_3", byt: { C: "y", c: "o" }, x: 7.5, y: 2.5, prat: [
          { om: "krangelBesegrad", rader: ["Tre små siffror i en rad – och alla är glada!"] },
          { om: "treFri", rader: ["Nu är vi alla tre fria! Porten till Krångels kammare står öppen!"] },
          { satt: "treFri", poang: 100, rader: [
            "Du kom! Jag har räknat till tre tusen gånger här inne!",
            "Jag heter Tre. Är Ett och Två fria också? Ett, två, tre – hurra!",
            "Nu öppnas porten till Krångels kammare, norr om Torget.",
            "Han blir yr när klossarna blir talet på skylten. Men han byter tal varje gång han flyttar sig!"
          ] }
        ] },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "raknaGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "raknaGuldB" },
        { typ: "dekor", figur: "tal_7", x: 3, y: 2 },
        { typ: "dekor", figur: "tal_8", x: 12, y: 2 }
      ]
    },

    kammaren: {
      namn: "Krångels kammare",
      plats: [1, 0],
      summor: [
        { rutor: [[6, 6], [8, 6]], summa: 7 }
      ],
      karta: [
        "################",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSS_S_SSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#######SS#######"
      ],
      saker: [
        { typ: "talskylt", text: "+", x: 7, y: 6, inte: "krangelBesegrad" },
        { typ: "talskylt", grupp: 0, x: 9, y: 6, inte: "krangelBesegrad" },
        { typ: "sten", figur: "tal_1", tal: 1, x: 3, y: 8, inte: "krangelBesegrad" },
        { typ: "sten", figur: "tal_2", tal: 2, x: 5, y: 4, inte: "krangelBesegrad" },
        { typ: "sten", figur: "tal_3", tal: 3, x: 11, y: 8, inte: "krangelBesegrad" },
        { typ: "sten", figur: "tal_4", tal: 4, x: 3, y: 5, inte: "krangelBesegrad" },
        { typ: "sten", figur: "tal_5", tal: 5, x: 10, y: 4, inte: "krangelBesegrad" },
        { typ: "sten", figur: "tal_6", tal: 6, x: 12, y: 5, inte: "krangelBesegrad" },
        { typ: "haxa", figur: "krangel", namn: "Räknetrollet Krångel", x: 7, y: 1, hp: 3, flagga: "krangelBesegrad", inte: "krangelBesegrad",
          kast: "siffernoll", kastFarg: "255,120,120", ord: true, tal: [7, 9, 5], yrTid: 200,
          platser: [[2, 1], [11, 1], [7, 1]],
          hjalpare: { namn: "Nollan Nolla", figur: "tal_0", byt: { C: "y", c: "Y" }, kast: "siffra" },
          halsning: [
            "HEHEHE! VEM ÄR DET SOM KOMMER HIT OCH RÄKNAR RÄTT?",
            "Jag är Räknetrollet Krångel! Och du har släppt mina siffror!",
            "Här blir ett plus ett... ELVA! Och två plus två blir... GURKA! Hehehe!"
          ],
          igen: ["HEHE! Tillbaka för att räkna fel?"],
          skoldText: ["Käppen studsar mot hans kulram!", "Titta på skylten: knuffa två klossar till plattorna som tillsammans blir talet. Rätt svar gör honom alldeles yr!"],
          ordText: ["Rätt svar! Räknetrollet blir alldeles yr av att någon räknar rätt.", "Slå till nu!"],
          ordKort: "Rätt svar – slå till!",
          traffKort: ["Aj! Nu blir det ett nytt tal!", "Aj aj! Ett sista tal!"],
          slut: [
            "Räknetrollet Krångel sätter sig ner och räknar på fingrarna.",
            "\"Ett, två, tre... Hm. Jag gjorde fel med flit för att jag aldrig kunde räkna rätt. Alla skrattade åt mig.\"",
            "Siffrorna hoppar fram. \"Vi kan lära dig! Det är inte farligt att räkna fel – man lär sig av det!\"",
            "Krångel ler, för första gången på länge. Han lovar att räkna rätt från och med nu."
          ] },
        { typ: "npc", namn: "Räknetrollet Krångel", figur: "krangel", stor: true, x: 7, y: 1, om: "krangelBesegrad", prat: [
          { rader: [
            "Hm... sju plus tre är tio. Visst? VISST? Tack för att du lärde mig, lilla vän.",
            "Ta min kulram som minne. Den räknar alltid rätt."
          ] }
        ] },
        { typ: "npc", namn: "Ettan Ett", figur: "tal_1", byt: { C: "P", c: "r" }, x: 4, y: 5, om: "krangelBesegrad", prat: [
          { rader: ["Krångel ska få gå i räkneskolan med oss!"] }
        ] },
        { typ: "npc", namn: "Tvåan Två", figur: "tal_2", byt: { C: "l", c: "g" }, x: 11, y: 5, om: "krangelBesegrad", prat: [
          { rader: ["Kom tillbaka och räkna med oss!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "krangelBesegrad", inte: "hjartaKrangel", flagga: "hjartaKrangel",
          text: ["Krångel tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "krangelBesegrad", flagga: "kistaKrangel", innehall: "kulram",
          text: ["Du fick den gyllene kulramen!", "Med den blir det lätt att räkna ut vad som helst."] }
      ]
    },

    nollanshala: {
      namn: "Nollans gömställe",
      inne: true,
      morker: 0.4,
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
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "raknegarden", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaNollan", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Noll plus ett hjärta blir... ett hjärta till!"] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "nollGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "nollGuldB" },
        { typ: "npc", namn: "Nian Nio", figur: "tal_9", byt: { C: "p", c: "v" }, x: 12, y: 8, prat: [
          { rader: [
            "Oj, du hittade mitt gömställe! Jag är Nio – det största talet med bara en siffra.",
            "Ta kistan, du har räknat dig fram hit!"
          ] }
        ] }
      ]
    }
  }
};
