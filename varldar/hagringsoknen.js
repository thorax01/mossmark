// Hägringsöknen – bakom den nya portalen på Fyrudden (Solkusten), som vaknar
// när fyren är tänd.
//
// Källan mitt i Oasen har torkat ut. Skorpionkungen Stick har tagit
// Källdroppen och gömt sig längst in i Solpyramiden. Pyramidens port öppnas av
// en tryckplatta ute i Dynerna, och inne i gravkammaren måste fyra facklor
// tändas innan vägen till skorpionens håla går upp.
//
// Världens färger gör marken till sand och stenväggarna till sandsten. När
// källan porlar igen blir öknen grön ("fargerTand").

window.VARLDAR = window.VARLDAR || {};

VARLDAR.hagringsoknen = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "pyramidOppen", text: "I Dynerna (västerut): knuffa stenen åt höger och sedan upp i gropen mellan klipporna. Då öppnas pyramidens port." },
    { inte: "gravFacklor", text: "Inne i Solpyramiden (norr om Oasen): tänd alla fyra facklorna med din fackla eller lykta." },
    { inte: "stickBesegrad", text: "Skorpionkungen Stick: kliv undan när han rusar så att han krockar med en vägg eller pelare – slå honom när han är yr." },
    { inte: "oasKalla", text: "Lägg Källdroppen i den torra källan mitt i Oasen." },
    { text: "Källan porlar och öknen grönskar! Portalen i Oasens hörn leder nu till Faraonernas dal. Se 🎒 för det som är kvar." }
  ],
  namn: "Hägringsöknen",
  start: { rum: "oasen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "oasen", x: 7.5, y: 7.4, riktning: "upp" },
  vaknaText: ["Du vaknar i skuggan av en palm.", "Zahra: \"Solen här ute är stark. Drick lite vatten, och ta det lugnt.\""],
  intro: [
    "Portalen virvlar som en sandstorm – och du står i varm, gyllene sand.",
    "Palmerna prasslar i vinden. Långt bort skimrar luften, så att det ser ut som vatten.",
    "Mitt i oasen står en gammal källa. Den är alldeles torr."
  ],
  farger: { T: "#ecd08a", t: "#c99a55", g: "#a8a35c", G: "#6f6a37", l: "#d6cb80", L: "#e6d3a0", e: "#c4a46a", E: "#8a6d3f" },
  fargerTand: { T: "#ecd08a", t: "#c99a55", g: "#6fb54f", G: "#3b7a3a", l: "#a9df73", L: "#e6d3a0", e: "#c4a46a", E: "#8a6d3f" },
  blekTill: "oasKalla", blekStyrka: 0.2,
  flugFlagga: "oasKalla",
  resa: { rum: "oasen", x: 7.5, y: 7.4 },
  hemligheter: [
    { rum: "sandgrottan", namn: "Sandgrottan", ledtrad: "I Hägringens sydöstra hörn växer ett taggsnår. Bakom det rinner sand." }
  ],
  musik: "oken",
  golv: "S", // under palmer och klippor är det sand

  rum: {
    oasen: {
      namn: "Oasen",
      plats: [1, 1],
      karta: [
        "YYYYYYY::YYYYYYY",
        "Y.SSSSS::SSSSS.Y",
        "YSSSSSS::SSSSSSY",
        "YSSY::::::::YSSY",
        "YSS:SSSSSSSS:SSY",
        "::::SSSSSSSS::::",
        "YSS:SSSSSSSS:SSY",
        "YSSY::::::::YSSY",
        "YSSSSSSSSSSSSSSY",
        "Y,SSSSSSSSSSSS,Y",
        "YYYYYYYYYYYYYYYY"
      ],
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "solkusten", rum: "fyrudden", x: 3, y: 3.4, riktning: "ner", namn: "Solkusten (Fyrudden)" } },
        { typ: "portal", x: 13, y: 1, vaken: true, om: "oasKalla", till: { varld: "faraonernasdal", rum: "nilstranden", x: 2, y: 2.4, riktning: "ner", namn: "Faraonernas dal" } },
        { typ: "piedestal", x: 7.5, y: 4.6, kraver: "kalldroppe", flagga: "oasKalla", sten: "kalldroppe", glodFarg: "c", ljusFarg: "140,210,255",
          fore: ["Den gamla källan. Stenen är sprucken av torka, och det är tyst där vattnet borde porla.", "I mitten finns en liten grop, formad som en droppe."],
          efter: [
            "Du lägger Källdroppen i källan...",
            "...det bubblar, och sedan porlar klart vatten upp ur sanden!",
            "Runt omkring vaknar gräset. Palmerna sträcker på sig, och fåglar kommer flygande från alla håll.",
            "Du har väckt källan i Hägringsöknen!"
          ],
          klar: ["Källan porlar klart och svalt. Det luktar grönt."],
          slutBanner: "Källan porlar igen!" },
        { typ: "npc", namn: "Karavanledaren Zahra", figur: "gumma", byt: { p: "o", P: "y" }, x: 11, y: 8, prat: [
          { om: "oasKalla", rader: ["Vatten! Riktigt vatten! Nu kan karavanerna vila här igen. Tack, vandrare.",
            "Och se – den gamla karavanportalen i hörnet har vaknat. Den leder till Faraonernas dal vid den stora floden. Det sägs att Kleopatras rubin vilar där..."] },
          { om: "stickBesegrad", rader: ["Du har Källdroppen! Lägg den i källan, mitt i oasen."] },
          { om: "pyramidOppen", rader: ["Pyramidens port är öppen! Därinne är det mörkt – ta med något som lyser."] },
          { rader: [
            "Välkommen till Oasen, vandrare. Jag är Zahra, och jag leder karavanerna över öknen.",
            "Källan här har porlat i tusen år. Men Skorpionkungen Stick tog Källdroppen och kröp in i Solpyramiden, norrut.",
            "Pyramidens port är stängd. Det sägs att den öppnas av en sten som ligger ute i Dynerna, västerut.",
            "Och se upp för hägringar österut. Allt som glittrar är inte vatten... fast ibland är det det."
          ] }
        ] },
        { typ: "krabba", x: 12, y: 2, byt: { r: "o", R: "n" } }
      ]
    },

    dynerna: {
      namn: "Dynerna",
      plats: [0, 1],
      platta: "pyramidOppen",
      plattaText: ["Stenen sjunker ner i gropen med ett dovt klonk.", "Långt bort, norr om Oasen, mullrar en tung stenport upp!"],
      karta: [
        "################",
        "#SSSSSS##SSSSSS#",
        "#SS,SSSSSSS#SSS#",
        "#SSSSSSSSS#_#SS#",
        "#SS#SSSSSSSSSSS#",
        "#SSSSSSSSSSSSSSS",
        "#SSSSSS#SSSSSSS#",
        "#SSSSSSSSSSSSSS#",
        "#S#SSSSSSSSS#SS#",
        "#SSSSSSSSSSSSSS#",
        "################"
      ],
      saker: [
        { typ: "sten", x: 5, y: 4 },
        { typ: "sak", sak: "hjarta", x: 5, y: 4, gomd: true, inte: "hjartaDynerna", flagga: "hjartaDynerna",
          text: ["Under stenen låg en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "krabba", x: 7, y: 8, byt: { r: "o", R: "n" } },
        { typ: "krabba", x: 12, y: 6, byt: { r: "o", R: "n" } },
        { typ: "blomma", x: 3, y: 2, flagga: "blomma_dynerna" },
        { typ: "portal", x: 4, y: 9, vaken: true, om: "oasKalla", till: { varld: "kaktusdalen", rum: "stationen", x: 2, y: 2.4, riktning: "ner", namn: "Kaktusdalen" } },
        { typ: "npc", namn: "Ökensköldpaddan Saga", figur: "groda", byt: { g: "n", l: "y", w: "T" }, x: 13, y: 8, prat: [
          { om: "oasKalla", rader: ["Källan porlar! Och nere i hörnet har en gammal portal vaknat. Den luktar damm och hästar – den leder till Kaktusdalen."] },
          { om: "pyramidOppen", rader: ["Hörde du mullret? Pyramidens port är öppen. Det har inte hänt sedan min farmor var ung."] },
          { rader: [
            "Hej... jag är Saga. Jag har legat här i solen i hundra år. Det är skönt.",
            "Ser du gropen mellan klipporna där uppe? Den längtar efter en sten.",
            "Knuffa stenen åt höger tills den står under gropen. Sedan uppåt. Men knuffa den inte in i ett hörn – då sitter den fast.",
            "Går det fel kan du gå ut och komma tillbaka. Då ligger stenen där den låg från början."
          ] }
        ] }
      ]
    },

    pyramiden: {
      namn: "Solpyramiden",
      plats: [1, 0],
      grind: "pyramidOppen",
      dorrar: [{ x: [7, 8], y: 5, till: { rum: "gravkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "YYYYYYY##YYYYYYY",
        "YSSSSS####SSSSSY",
        "YSSSS######SSSSY",
        "YSSS########SSSY",
        "YSS##########SSY",
        "YS#####QQ#####SY",
        "YSSSSSSGGSSSSSSY",
        "YYSSSSS::SSSSSYY",
        "YSSSSSS::SSSSSSY",
        "Y,SSSSS::SSSSS,Y",
        "YYYYYYY::YYYYYYY"
      ],
      saker: [
        { typ: "krabba", x: 3, y: 8, byt: { r: "o", R: "n" } },
        { typ: "krabba", x: 12, y: 7, byt: { r: "o", R: "n" } },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_pyramiden" }
      ]
    },

    gravkammaren: {
      namn: "Gravkammaren",
      inne: true,
      morker: 0.75,
      musik: "tempel",
      grind: "gravFacklor",
      facklor: { flagga: "gravFacklor", text: ["Alla fyra facklorna brinner! Längst in glider en stenport upp."] },
      karta: [
        "WWWWWWWQQWWWWWWW",
        "WPPPPPPGGPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [
        { x: [7, 8], y: 10, till: { rum: "pyramiden", x: 7.5, y: 7.3, riktning: "ner" } },
        { x: [7, 8], y: 0, till: { rum: "skorpionhalan", x: 7.5, y: 8.4, riktning: "upp" } }
      ],
      saker: [
        { typ: "fackla", x: 4, y: 3 },
        { typ: "fackla", x: 11, y: 3 },
        { typ: "fackla", x: 4, y: 7 },
        { typ: "fackla", x: 11, y: 7 },
        { typ: "fladdermus", x: 6, y: 3 },
        { typ: "fladdermus", x: 9, y: 7 },
        { typ: "kista", x: 7.5, y: 5, om: "gravFacklor", flagga: "kistaGravkammaren", innehall: "skatt",
          text: ["Du hittade en skatt!", "Faraonernas glömda guld. +500 poäng!"] }
      ]
    },

    skorpionhalan: {
      namn: "Skorpionhålan",
      inne: true,
      morker: 0.3,
      musik: "troll",
      golv: "S",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WSSSSSSSSSSSSSSW",
        "WSSXSSSSSSSSXSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSXSSSSSSSSXSSW",
        "WSSSSSSSSSSSSSSW",
        "WSSSSSSSSSSSSSSW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "gravkammaren", x: 7.5, y: 2.4, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "troll", figur: "krabba_stor", byt: { r: "o", R: "n" }, namn: "Skorpionkungen Stick", x: 7, y: 3, hp: 3, flagga: "stickBesegrad", inte: "stickBesegrad",
          hjalpare: { namn: "Ökenmusen Pip", figur: "mullvad", kast: "snacka" },
          halsning: [
            "SSSST! Vem vågar störa Skorpionkungen i hans håla?",
            "Droppen? Den är MIN! Den håller min håla sval och skön.",
            "Gå härifrån, annars får du känna på min gadd!"
          ],
          igen: ["SSSST! Du igen? Min gadd är vassare än någonsin!"],
          slut: [
            "Skorpionkungen snurrar runt, tappar Källdroppen och lägger sig platt i sanden.",
            "\"Sssst... okej, okej. Ta den. Jag kan väl gräva en egen svalkande grop.\"",
            "Skorpionen kryper iväg genom en spricka i väggen."
          ] },
        { typ: "sak", sak: "kalldroppe", x: 7.5, y: 5, om: "stickBesegrad", inte: "tagitKalldroppe", flagga: "tagitKalldroppe",
          text: ["Du fick Källdroppen!", "Den är sval och blank och torkar aldrig. Den hör hemma i källan i Oasen."] },
        { typ: "sak", sak: "hjarta", x: 7.5, y: 7.5, om: "stickBesegrad", inte: "hjartaStick", flagga: "hjartaStick",
          text: ["Du hittade en hjärtbehållare i skorpionens håla!", "Du orkar lite mer nu."] }
      ]
    },

    hagringen: {
      namn: "Hägringen",
      plats: [2, 1],
      dorrar: [{ x: 14, y: 8, till: { rum: "sandgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "YYYYYYYYYYYYYYYY",
        "YSSSSSSSSSSSSSSY",
        "YSS~~~~~~SSSSSSY",
        "YS~~~~~~~~SShhSY",
        "YS~~vSSv~~SShhSY",
        "SS~~vSSv~~SSSSSY",
        "YS~~vvvv~~SSSSSY",
        "YSS~~vvv~SSSSSSY",
        "YSSSSSSSSSSSSSjY",
        "YS,SSSbSSSSbSSSY",
        "YYYYYYYYYYYYYYYY"
      ],
      saker: [
        { typ: "kista", x: 5.5, y: 4.5, flagga: "kistaHagring", innehall: "skatt",
          text: ["Kistan var ingen hägring!", "Den är full av glittrande guld. +500 poäng!"] },
        { typ: "npc", namn: "Ökenmusen Pip", figur: "mullvad", x: 12, y: 6, prat: [
          { om: "kistaHagring", rader: ["Pip! Kistan på ön var på riktigt? Och jag som trodde att det var en hägring!"] },
          { rader: [
            "Pip! Jag är Pip. Jag bor här ute där luften skimrar.",
            "Ser du ön mitt i vattnet? Där står en kista. Eller... det kanske bara är en hägring.",
            "Vattnet är djupt nästan överallt. Men där det är grunt kan man vada – om man har stövlar.",
            "Och i hörnet där borta växer ett taggsnår. Det rasslar av sand bakom det. Pip!"
          ] }
        ] },
        { typ: "krabba", x: 11, y: 2, byt: { r: "o", R: "n" } },
        { typ: "krabba", x: 9, y: 8, byt: { r: "o", R: "n" } },
        { typ: "blomma", x: 2, y: 9, flagga: "blomma_hagringen" }
      ]
    },

    sandgrottan: {
      namn: "Sandgrottan",
      inne: true,
      golv: "u",
      morker: 0.5,
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuuSSSuuuuSSSuuV",
        "VuSSSSSuuSSSSSuV",
        "VuuSSSuuuuSSSuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuVVuuuuuuVVuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "hagringen", x: 14, y: 7.3, riktning: "ner" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaSandgrottan", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den ligger i en hög av fin, varm sand."] },
        { typ: "guld", x: 4, y: 8, varde: 50, flagga: "sandGuld1", figur: "guldklimp" },
        { typ: "guld", x: 11, y: 8, varde: 50, flagga: "sandGuld2", figur: "guldklimp" },
        { typ: "fladdermus", x: 3, y: 5 },
        { typ: "fladdermus", x: 12, y: 5 }
      ]
    }
  }
};
