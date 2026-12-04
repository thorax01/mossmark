// Sjörövarön – bakom skattkartan på Strandkanten (Solkusten), när fyren är tänd.
//
// Kapten Krokig och hans pirater har fångat tre papegojor. Rädda Polly, Kalle och Rosa,
// så öppnas vägen till piratskeppet.
//
// Nya saker:
//   "kanon": kanonen svänger sakta fram och tillbaka. Tryck A när den pekar rätt för att avfyra.
//   Kanonkulor flyger över vattnet. "mal" med kanon: true går bara att träffa med kanonkulor.
//   Master ("mal" med snacka: true, kanon: true) ger Kapten Krokig hans kraft. Fäll alla
//   tre, så ramlar han i vattnet och simmar i land vid yrPlats – yr och blöt.
// Elaka: pirater och krabbor. Snälla: papegojor, sköldpaddor och en gammal fyrvaktare.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.sjorovaron = {
  ledtradar: [
    { inte: "pollyFri", text: "I Palmlunden (väster om Skeppsbrottsstranden): knuffa kokosnöten åt höger, upp på plattan." },
    { inte: "kalleFri", text: "I Kanonviken (öster om Skeppsbrottsstranden): kanonen svänger fram och tillbaka – tryck A när den pekar mot en måltavla på skären." },
    { inte: "skattLas", text: "I Papegojskogen (väster om Piratbyn) finns en kista med en nyckel. Den passar dörren i Piratbyns östra vägg." },
    { inte: "rosaFri", text: "Bakom den låsta dörren i Piratbyn ligger Skattgrottan. Prata med Rosa!" },
    { inte: "krokigBesegrad", text: "Kanonen på stranden svänger fram och tillbaka. Tryck A när den pekar mot en mast – fäll alla tre! Då ramlar Kapten Krokig i vattnet och simmar i land – slå till!" },
    { text: "Ön är fredlig igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Sjörövarön",
  start: { rum: "stranden", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "stranden", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar i den varma sanden.", "Sigge: \"Ahoj! Där är du ju. Akta dig för piraterna, landkrabba!\""],
  intro: [
    "Skattkartan virvlar runt dig – och plötsligt står du på en solig ö med palmer.",
    "Ute på vattnet guppar ett piratskepp med svarta segel.",
    "En röst skrålar: \"Yo-ho! Alla papegojor är MINA nu!\""
  ],
  flugFlagga: "krokigBesegrad",
  resa: { rum: "stranden", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "smugglarhalan", namn: "Smugglarhålan", ledtrad: "I Skeppsbrottsstrandens södra kant har en klippa spruckit. Skjut på den!" }
  ],
  musik: "pirat",
  golv: "S",

  rum: {
    stranden: {
      namn: "Skeppsbrottsstranden",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "smugglarhalan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "YYYYYYYSSYYYYYYY",
        "YSSSSSSSSSSS~~~Y",
        "YSSSSSSSSSSS~~~Y",
        "YSS#SSSSSSSSS~~Y",
        "YSSSSSSSSSSSSSSY",
        "SSSSSSSSSSSSSSSS",
        "YSSSSSSSSSSSSSSY",
        "YSSSSSSSS=SSSSSY",
        "YSSSSSSSSSSS#SSY",
        "YSSSSSSSSSSSSSSY",
        "YYYYYYYYYYYYKYYY"
      ],
      saker: [
        { typ: "portal", figur: "skattkarta", x: 2, y: 1, vaken: true, till: { varld: "solkusten", rum: "strandkanten", x: 11.5, y: 7.4, riktning: "vanster", namn: "Solkusten (Strandkanten)" } },
        { typ: "npc", namn: "Sköldpaddan Sigge", figur: "groda", byt: { g: "G", l: "g", w: "L" }, x: 5, y: 2, prat: [
          { om: "krokigBesegrad", rader: ["Ahoj! Kapten Krokig har bytt sitt svarta segel mot ett randigt. Mycket gladare!"] },
          { rader: [
            "Ahoj, landkrabba! Jag är Sigge, den äldsta sköldpaddan på ön.",
            "Kapten Krokig och hans pirater har fångat tre papegojor: Polly, Kalle och Rosa.",
            "Polly sitter i Palmlunden i väster och Kalle i Kanonviken i öster.",
            "Rosa? Piraterna gömmer allt de stjäl i Skattgrottan, bakom en låst dörr i Piratbyn."
          ] }
        ] },
        { typ: "npc", namn: "Fyrvaktaren Fred", figur: "fiskare", x: 11, y: 4, prat: [
          { om: "krokigBesegrad", rader: ["Nu kan jag tända min fyr i lugn och ro. Tack, unga sjöfarare!"] },
          { rader: [
            "God dag. Jag är Fred, fyrvaktare sedan femtio år.",
            "Kapten Krokigs skepp har tre master. Utan dem är han bara en vanlig, våt pirat.",
            "Och den spruckna klippan i södra kanten? Där gömde smugglarna sina saker förr..."
          ] }
        ] },
        { typ: "bagge", figur: "pirat", fart: 0.45, hp: 2, poang: 20, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 4, flagga: "blomma_stranden_sjo" }
      ]
    },

    palmlunden: {
      namn: "Palmlunden",
      plats: [0, 2],
      platta: "pollyFri",
      grind: "pollyFri",
      plattaText: ["Kokosnöten rullar upp på plattan – klonk!", "Burens dörr slår upp. Polly är fri!"],
      karta: [
        "YYYYYYYYYYYYYYYY",
        "YSSSSSSSSSSSSSSY",
        "YSWWWWSSSSSSYSSY",
        "YSWSSWSSSSSSSSSY",
        "YSWSSWSSSSSSSSSY",
        "YSWGGWSSSSSSSSSS",
        "YSSSSSSSSSSSSSSY",
        "YSSSSSSSSSS_#SSY",
        "YSSSSSSSSSSSSSSY",
        "YSSSYSSSSSSSSSSY",
        "YYYYYYYYYYYYYYYY"
      ],
      saker: [
        { typ: "sten", byt: { e: "n", E: "N", L: "t" }, x: 6, y: 7 },
        { typ: "npc", namn: "Papegojan Polly", figur: "papegoja", x: 3.5, y: 3.5, prat: [
          { om: "krokigBesegrad", rader: ["Polly vill ha kex! Och Polly vill säga TACK!"] },
          { om: "pollyFri", rader: [
            "Kraa! Fri! Tack! Jag är Polly.",
            "Kapten Krokig står på sitt skepp ute i vattnet. Dit når ingen käpp.",
            "Men på stranden står en gammal kanon. Fäll hans master, så ramlar han i!"
          ] },
          { rader: [
            "Kraa! Hjälp! Piraterna låste in mig!",
            "Buren öppnas om kokosnöten hamnar på plattan. Knuffa den åt höger!"
          ] }
        ] },
        { typ: "npc", namn: "Krabban Krister", figur: "krabba_1", x: 12, y: 3, prat: [
          { rader: ["Knips! Jag är en snäll krabba. Om nöten fastnar kan du gå ut och in igen, så ligger den där den låg först."] }
        ] },
        { typ: "bagge", figur: "pirat", jagar: true, fart: 0.42, hp: 2, poang: 20, x: 10, y: 4 },
        { typ: "kista", x: 13, y: 9, om: "pollyFri", flagga: "kistaPalm", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg gömd under en palm."] }
      ]
    },

    kanonviken: {
      namn: "Kanonviken",
      plats: [2, 2],
      grind: "kalleFri",
      malen: { flagga: "kalleFri", tid: 900, text: ["Alla tre måltavlorna på skären är nerskjutna!", "Burens dörr springer upp – Kalle är fri!"] },
      karta: [
        "YYYYYYYYYYYYYYYY",
        "Y~~~~~~~~~~~~~~Y",
        "Y~~~~~~~S~~~~~~Y",
        "Y~~~~~~~~~~~~~~Y",
        "Y~~~S~~~~~~~S~~Y",
        "SSSSSSSSSSSSSSSY",
        "YSSSSSSSSSSSSSSY",
        "YSSSSSSSSSSWWWWY",
        "YSSSSSSSSSSGSSWY",
        "YSSSSSSSSSSWWWWY",
        "YYYYYYYYYYYYYYYY"
      ],
      saker: [
        { typ: "kanon", x: 8, y: 8 },
        { typ: "mal", kanon: true, x: 8, y: 2 },
        { typ: "mal", kanon: true, x: 4, y: 4 },
        { typ: "mal", kanon: true, x: 12, y: 4 },
        { typ: "npc", namn: "Papegojan Kalle", figur: "papegoja", byt: { r: "b", b: "y" }, x: 12.5, y: 8, prat: [
          { om: "krokigBesegrad", rader: ["Kraa! Kalle flyger högst av alla igen!"] },
          { om: "kalleFri", rader: [
            "Kraa! Tack! Jag är Kalle.",
            "Rosa, min syster, är inlåst i Skattgrottan. Dörren finns i Piratbyns östra vägg.",
            "Nyckeln gömde piraterna i Papegojskogen!"
          ] },
          { rader: [
            "Kraa! Hjälp! Buren öppnas om alla tre måltavlorna ute på skären blir träffade.",
            "Slangbellan räcker inte – använd kanonen! Den svänger sakta fram och tillbaka. Tryck A när den pekar rätt."
          ] }
        ] },
        { typ: "krabba", x: 4, y: 7 },
        { typ: "bagge", figur: "pirat", fart: 0.45, hp: 2, poang: 20, x: 5, y: 9 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_kanonviken" }
      ]
    },

    piratbyn: {
      namn: "Piratbyn",
      plats: [1, 1],
      grind: ["pollyFri", "kalleFri", "rosaFri"],
      las: {
        flagga: "skattLas",
        lastText: ["Dörren till Skattgrottan är låst. Därinne kraxar någon ledsamt."],
        oppnaText: ["Nyckeln passar! Den tunga dörren gnisslar upp."]
      },
      dorrText: ["Dörren är stängd. Därinne snarkar en pirat."],
      dorrar: [{ x: 15, y: 5, till: { rum: "skattgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "YYYYYYYGGYYYYYYY",
        "YSSSSSSSSSSSSSSY",
        "YSRRRSSSSSSRRRSY",
        "YS@d@SSSSSS@d@SY",
        "YSSSSSSSSSSSSSSY",
        "SSSSSSSSSSSSSSSL",
        "YSSSSSSSSSSSSSSY",
        "YSS#SSSSSSSS#SSY",
        "YSSSSSSSSSSSSSSY",
        "YSSSSSSSSSSSSSSY",
        "YYYYYYYSSYYYYYYY"
      ],
      saker: [
        { typ: "npc", namn: "Skeppskatten Smilla", figur: "igelkott", byt: { N: "o", n: "y" }, x: 8, y: 3, prat: [
          { om: "krokigBesegrad", rader: ["Mjau! Nu får jag äntligen sova på däck i lugn och ro."] },
          { rader: [
            "Mjau. Jag är Smilla, skeppskatt. Jag har rymt från skeppet!",
            "Porten norrut leder ner till piratskeppet. Den öppnas när alla tre papegojorna är fria.",
            "Kaptenen är bara stark när hans master står. Utan dem ramlar han i plurret!"
          ] }
        ] },
        { typ: "bagge", figur: "pirat", jagar: true, fart: 0.45, hp: 2, poang: 20, x: 4, y: 6 },
        { typ: "krabba", x: 11, y: 8 }
      ]
    },

    papegojskogen: {
      namn: "Papegojskogen",
      plats: [0, 1],
      karta: [
        "YYYYYYYYYYYYYYYY",
        "YSSSSSSSSSSSSSSY",
        "YSYYYYYYSSSSSSSY",
        "YSYSSSSYSSS#SSSY",
        "YSYSSSSYSSSSSSSY",
        "YSYSSSSYSSSSSSSS",
        "YSYYYSYYSSSSSSSY",
        "YSSSSSSSSSSSSSSY",
        "YSSS#SSSSS#SSSSY",
        "YSSSSSSSSSSSSSSY",
        "YYYYYYYYYYYYYYYY"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaPapegoj", innehall: "nyckel",
          text: ["Du hittade en rostig piratnyckel!", "Den passar nog Skattgrottans dörr i Piratbyn."] },
        { typ: "npc", namn: "Papegojan Pirre", figur: "papegoja", byt: { r: "g", b: "y" }, x: 12, y: 2, prat: [
          { om: "kistaPapegoj", rader: ["Kraa! Bra! Spring nu till Skattgrottan!"] },
          { rader: [
            "Kraa! Jag är Pirre. Piraterna gömde nyckeln innanför palmerna.",
            "Ingången är på södra sidan. Piraterna tål två slag – slå, backa och slå igen!"
          ] }
        ] },
        { typ: "bagge", figur: "pirat", jagar: true, fart: 0.42, hp: 2, poang: 20, x: 10, y: 7 },
        { typ: "bagge", figur: "pirat", fart: 0.45, hp: 2, poang: 20, x: 5, y: 8 },
        { typ: "krabba", x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_papegojskogen" }
      ]
    },

    skattgrottan: {
      namn: "Skattgrottan",
      inne: true,
      morker: 0.35,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WuuuuuuuuuuuuuuW",
        "Wuu#uuuuuuuu#uuW",
        "WuuuuuuuuuuuuuuW",
        "WuuuuuuuuuuuuuuW",
        "WuuuuuuuuuuuuuuW",
        "WuuuuuuuuuuuuuuW",
        "Wuu#uuuuuuuu#uuW",
        "WuuuuuuuuuuuuuuW",
        "WuuuuuuuuuuuuuuW",
        "WWWWWWWQQWWWWWWW"
      ],
      golv: "u",
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "piratbyn", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "npc", namn: "Papegojan Rosa", figur: "papegoja", byt: { r: "P", b: "p" }, x: 7.5, y: 2.5, prat: [
          { om: "krokigBesegrad", rader: ["Kraa! Kaptenen sa förlåt. Han ville bara ha någon som pratade med honom på de långa resorna."] },
          { om: "rosaFri", rader: ["Kraa! Nu är vi alla tre fria! Porten ner till skeppet står öppen!"] },
          { satt: "rosaFri", poang: 100, rader: [
            "Kraa! Du hittade mig! Jag trodde att jag skulle få sitta bland guldet för alltid.",
            "Jag är Rosa. Är Polly och Kalle fria också? Hurra!",
            "Nu när vi alla tre är fria öppnas porten ner till piratskeppet, norr om Piratbyn.",
            "Skjut ner masterna med kanonen på stranden! Då ramlar kaptenen i vattnet."
          ] }
        ] },
        { typ: "bagge", figur: "pirat", jagar: true, fart: 0.45, hp: 2, poang: 20, x: 3, y: 6 },
        { typ: "bagge", figur: "pirat", jagar: true, fart: 0.45, hp: 2, poang: 20, x: 12, y: 6 },
        { typ: "guld", x: 5, y: 5, varde: 50, flagga: "skattGuldA" },
        { typ: "guld", x: 10, y: 5, varde: 50, flagga: "skattGuldB" }
      ]
    },

    skeppet: {
      namn: "Piratskeppet",
      plats: [1, 0],
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~============~~",
        "~~============~~",
        "~~============~~",
        "~~============~~",
        "~~~~~~~~~~~~~~~~",
        "YSSSSSSSSSSSSSSY",
        "YSSSSSSSSSSSSSSY",
        "YSSSSSSSSSSSSSSY",
        "YSSSSSSSSSSSSSSY",
        "YYYYYYYSSYYYYYYY"
      ],
      saker: [
        { typ: "kanon", x: 8, y: 7, inte: "krokigBesegrad" },
        { typ: "mal", snacka: true, kanon: true, utanGlod: true, figur: "mast", x: 8, y: 2, inte: "krokigBesegrad" },
        { typ: "mal", snacka: true, kanon: true, utanGlod: true, figur: "mast", x: 4, y: 3, inte: "krokigBesegrad" },
        { typ: "mal", snacka: true, kanon: true, utanGlod: true, figur: "mast", x: 12, y: 3, inte: "krokigBesegrad" },
        { typ: "haxa", figur: "kapten", namn: "Kapten Krokig", x: 6, y: 1, hp: 3, flagga: "krokigBesegrad", inte: "krokigBesegrad",
          kast: "kula", kastFarg: "255,200,120", kastPunkt: [16, 10], snackor: true, snackTid: 900, yrTid: 200, yrPlats: [3, 6.5],
          kvarOrd: ["En mast kvar!", "master kvar!"],
          kanonText: ["Stenen studsar mot masten.", "Den är för tjock för slangbellan. Använd kanonen!"],
          platser: [[6, 1], [9.5, 1.5], [2.5, 2], [10.5, 2.5]],
          hjalpare: { namn: "Papegojan Polly", figur: "papegoja", kast: "mynt" },
          halsning: [
            "YO-HO-HO! VEM ÄR DET SOM STÅR PÅ MIN STRAND?",
            "Jag är Kapten Krokig, den fruktade sjörövaren! Och du har släppt mina papegojor!",
            "Här ute på mitt skepp når du mig aldrig, landkrabba! Ta det här!"
          ],
          igen: ["YO-HO! Tillbaka för mer kanonkulor?"],
          skoldText: ["Kapten Krokig står för långt ute på sitt skepp!", "Kanonen svänger fram och tillbaka. Tryck A när den pekar mot en mast!"],
          slocknaText: ["Den sista masten knakar och faller – PLASK! Kaptenen ramlar i vattnet!", "Han simmar i land, blöt och yr. Slå till med käppen nu!"],
          slocknaKort: "PLASK! Slå till!",
          slut: [
            "Kapten Krokig sätter sig i sanden och vrider ur sitt skägg.",
            "\"Blubb... Jag ville bara ha någon som pratade med mig på de långa resorna. Papegojor pratar ju!\"",
            "Papegojorna flyger fram. \"Vi pratar gärna med dig – om du frågar snällt och inte låser in oss!\"",
            "Kapten Krokig ler så att guldtanden blänker. Han lovar att bli en snäll sjörövare."
          ] },
        { typ: "npc", namn: "Kapten Krokig", figur: "kapten", stor: true, x: 3, y: 6.5, om: "krokigBesegrad", prat: [
          { rader: [
            "Ahoj, lilla sjöfarare. Förlåt för allt kanonskjutande.",
            "Ta min kikare som minne. Med den ser du ända bort till horisonten."
          ] }
        ] },
        { typ: "npc", namn: "Papegojan Polly", figur: "papegoja", x: 7, y: 7, om: "krokigBesegrad", prat: [
          { rader: ["Polly vill segla! Kaptenen har lovat att ta med oss överallt."] }
        ] },
        { typ: "npc", namn: "Papegojan Kalle", figur: "papegoja", byt: { r: "b", b: "y" }, x: 11, y: 7, om: "krokigBesegrad", prat: [
          { rader: ["Kraa! Kom tillbaka och åk med på en skattjakt!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "krokigBesegrad", inte: "hjartaKrokig", flagga: "hjartaKrokig",
          text: ["Kaptenen tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 9, om: "krokigBesegrad", flagga: "kistaKrokig", innehall: "kikare",
          text: ["Du fick Kapten Krokigs kikare!", "Med den ser man ända bort till horisonten."] }
      ]
    },

    smugglarhalan: {
      namn: "Smugglarhålan",
      inne: true,
      morker: 0.45,
      golv: "u",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WuuuuuuuuuuuuuuW",
        "WuuxuuuuuuuuxuuW",
        "WuuuuuuuuuuuuuuW",
        "WuuuuuuuuuuuuuuW",
        "WuuuuuuuuuuuuuuW",
        "WuuuuuuuuuuuuuuW",
        "WuuxuuuuuuuuxuuW",
        "WuuuuuuuuuuuuuuW",
        "WuuuuuuuuuuuuuuW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "stranden", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaSmuggel", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Smugglarna glömde den här för länge sedan."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "smuggelGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "smuggelGuldB" },
        { typ: "npc", namn: "Gamle smugglaren Sven", figur: "pirat_1", byt: { r: "e" }, x: 12, y: 8, prat: [
          { rader: [
            "Psst! Du hittade mitt gömställe. Jag har slutat smuggla – nu odlar jag tomater.",
            "Ta kistan, du. Jag behöver den inte längre."
          ] }
        ] }
      ]
    }
  }
};
