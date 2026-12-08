// Robotverkstaden – bakom skruvlådan i Hallen (Rymdbasen), när Zirkonia är besegrad.
//
// Kugghjulet Gnissla har tagit över verkstaden och låst in robotvalparna Bult, Mutter och Skruva.
// Rädda dem, så öppnas vägen till Gnisslas kontrollrum.
//
// Nya saker:
//   "robot": en liten robot som går rakt fram när man trycker A på den. Tryck A igen så åker
//   den hem. "pil": en pilplatta på golvet (vrids med A eller käppen) – där svänger roboten.
//   "robotmal": en laddplatta. Kommer roboten dit sätts dess flagga.
//   Gnissla är en "haxa" med robot: true – hon blir avstängd (yr) när roboten trycker på
//   hennes av-knapp, alltså går in i henne.
// Elaka: kugghjul och drönare. Snälla: robotvalpar, roboten Rex och mekanikern Maja.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.robotverkstaden = {
  ledtradar: [
    { inte: "bultFri", text: "I Monteringen (väster om Verkstaden): vrid pilarna så att roboten går till laddplattan framför Bults bur." },
    { inte: "mutterFri", text: "I Kugghjulssalen (öster om Verkstaden): fyra pilar måste peka rätt. Följ roboten och vrid pilen där den går fel!" },
    { inte: "robotLas", text: "I Lagret (väster om Monteringshallen) står en kista bakom ett galler. Led roboten till laddplattan." },
    { inte: "skruvaFri", text: "Bakom den låsta dörren i Monteringshallen ligger Laddstationen. Prata med Skruva!" },
    { inte: "gnisslaBesegrad", text: "Vrid pilarna så att roboten går rakt in i Gnissla. Då trycker den på hennes av-knapp!" },
    { text: "Verkstaden surrar glatt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Robotverkstaden",
  start: { rum: "verkstaden", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "verkstaden", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på det svala metallgolvet.", "Rex: \"Pip-pip! Systemkontroll klar. Du fungerar igen!\""],
  intro: [
    "Skruvlådan öppnas – och du kliver in i en stor verkstad full av kugghjul och blinkande lampor.",
    "Små robotar står stilla överallt, som om någon har stängt av dem.",
    "Från ett kontrollrum hörs ett gnisslande: \"GNIIISSS! Alla robotar lyder MIG nu!\""
  ],
  farger: {},
  flugFlagga: "gnisslaBesegrad",
  resa: { rum: "verkstaden", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "reservdelar", namn: "Reservdelsrummet", ledtrad: "I Verkstadens södra vägg har en platta lossnat. Skjut på den!" }
  ],
  musik: "robot",
  golv: "7",

  rum: {
    verkstaden: {
      namn: "Verkstaden",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "reservdelar", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWW77WWWWWWW",
        "W77777777777777W",
        "W77777777777777W",
        "W77877777777877W",
        "W77777777777777W",
        "7777777777777777",
        "W77777777777777W",
        "W77877777777877W",
        "W77777777777777W",
        "W77777777777777W",
        "WWWWWWWWWWWWKWWW"
      ],
      saker: [
        { typ: "portal", figur: "skruvlada", x: 2, y: 1, vaken: true, till: { varld: "rymdbasen", rum: "hallen", x: 13, y: 4.9, riktning: "ner", namn: "Rymdbasen (Hallen)" } },
        { typ: "npc", namn: "Mekanikern Maja", figur: "brevbarare", byt: { b: "o", B: "n", y: "L" }, x: 5, y: 2, prat: [
          { om: "gnisslaBesegrad", rader: ["Tack! Nu bygger vi robotar som hjälper till igen, i stället för att lyda Gnissla.", "Har du sett datorlådan i hörnet? Därinne surrar ett helt moderkort – men det låter som om något är fel..."] },
          { rader: [
            "Hej! Jag är Maja, mekaniker. Gnissla har tagit över verkstaden!",
            "Hon har låst in tre robotvalpar: Bult, Mutter och Skruva.",
            "Bult är i Monteringen i väster och Mutter i Kugghjulssalen i öster.",
            "Skruva sitter i Laddstationen, bakom en låst dörr i Monteringshallen."
          ] }
        ] },
        { typ: "npc", namn: "Roboten Rex", figur: "robot", x: 11, y: 2, prat: [
          { om: "gnisslaBesegrad", rader: ["Pip-pip! Ny programmering: VARA GLAD. Status: klar!"] },
          { rader: [
            "Pip-pip! Jag är Rex. Prova den lilla roboten där nere!",
            "Tryck A på den, så går den rakt fram. Där den kliver på en pil svänger den.",
            "Vrid pilen så att roboten kommer fram till laddplattan. Pip!"
          ] }
        ] },
        { typ: "robot", x: 3, y: 9, rikt: "hoger" },
        { typ: "pil", x: 10, y: 9, rikt: "hoger" },
        { typ: "robotmal", x: 10, y: 6, flagga: "ovningRobot", text: ["Pip! Roboten kom fram till laddplattan!", "Så funkar det: vrid pilarna så att roboten går rätt väg."] },
        { typ: "guld", x: 12, y: 6, varde: 50, om: "ovningRobot", flagga: "robotGuldOvning" },
        { typ: "bagge", figur: "kugge", fart: 0.5, poang: 15, x: 7, y: 4 },
        { typ: "blomma", x: 14, y: 2, flagga: "blomma_verkstaden" },
        { typ: "portal", figur: "datorlada", x: 13, y: 8, om: "gnisslaBesegrad", till: { varld: "moderkortet", rum: "iopanelen", x: 7.5, y: 7.4, riktning: "upp", namn: "Moderkortet" } }
      ]
    },

    monteringen: {
      namn: "Monteringen",
      plats: [0, 2],
      grind: "bultFri",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W7777777777WWWWW",
        "W7777777777W77WW",
        "W7777777777W77WW",
        "W7777777777WGGWW",
        "W777777777777777",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "robot", x: 2, y: 8, rikt: "upp" },
        { typ: "pil", x: 2, y: 5, rikt: "vanster" },
        { typ: "pil", x: 9, y: 5, rikt: "ner" },
        { typ: "pil", x: 2, y: 3, rikt: "ner" },
        { typ: "pil", x: 5, y: 8, rikt: "upp" },
        { typ: "robotmal", x: 9, y: 3, flagga: "bultFri", text: ["Klick! Laddplattan lyser grönt.", "Burens galler åker upp. Bult är fri!"] },
        { typ: "npc", namn: "Robotvalpen Bult", figur: "robotvalp", x: 12.5, y: 2.5, prat: [
          { om: "gnisslaBesegrad", rader: ["Voff-pip! Jag kan sitta, rulla och ladda mig själv!"] },
          { om: "bultFri", rader: [
            "Voff-pip! Tack! Jag heter Bult.",
            "Gnissla svävar runt i kontrollrummet. Käppen biter inte på henne.",
            "Men hon har en av-knapp! Om roboten går rakt in i henne stängs hon av en stund."
          ] },
          { rader: ["Voff-pip! Hjälp! Buren öppnas om roboten kommer till laddplattan framför mig!"] }
        ] },
        { typ: "kista", x: 13, y: 7, om: "bultFri", flagga: "kistaMontering", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den surrar som en liten motor."] },
        { typ: "bagge", figur: "dronare", fart: 0.5, poang: 15, x: 7, y: 7 }
      ]
    },

    kugghjulssalen: {
      namn: "Kugghjulssalen",
      plats: [2, 2],
      grind: "mutterFri",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WWWWW7777777777W",
        "WW77W7777777777W",
        "WW77W7777777777W",
        "WWGGW7777777777W",
        "777777777777777W",
        "W77777877777777W",
        "W77778888777777W",
        "W77777777777777W",
        "W77777777777777W",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "robot", x: 13, y: 9, rikt: "upp" },
        { typ: "pil", x: 13, y: 6, rikt: "hoger" },
        { typ: "pil", x: 9, y: 6, rikt: "upp" },
        { typ: "pil", x: 9, y: 8, rikt: "hoger" },
        { typ: "pil", x: 3, y: 8, rikt: "vanster" },
        { typ: "robotmal", x: 3, y: 5, flagga: "mutterFri", text: ["Klick! Laddplattan lyser grönt.", "Burens galler åker upp. Mutter är fri!"] },
        { typ: "npc", namn: "Robotvalpen Mutter", figur: "robotvalp", byt: { L: "y", e: "Y" }, x: 2.5, y: 2.5, prat: [
          { om: "gnisslaBesegrad", rader: ["Voff-pip! Jag har fått nya, blanka hjul!"] },
          { om: "mutterFri", rader: [
            "Voff-pip! Tack! Jag heter Mutter.",
            "Skruva sitter i Laddstationen. Gnissla gömde nyckeln i Lagret!"
          ] },
          { rader: [
            "Voff-pip! Roboten måste gå runt de stora maskinerna.",
            "Följ den med blicken – där den går fel vrider du pilen!"
          ] }
        ] },
        { typ: "bagge", figur: "kugge", fart: 0.5, poang: 15, x: 11, y: 3 },
        { typ: "bagge", figur: "dronare", fart: 0.5, poang: 15, x: 6, y: 2 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_kugghjul" }
      ]
    },

    monteringshallen: {
      namn: "Monteringshallen",
      plats: [1, 1],
      grind: ["bultFri", "mutterFri", "skruvaFri"],
      las: {
        flagga: "robotLas",
        lastText: ["Laddstationens dörr är låst. Därinne hörs ett litet, ledset pip."],
        oppnaText: ["Nyckeln passar! Dörren glider åt sidan med ett pysande ljud."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "laddstationen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWGGWWWWWWW",
        "W77777777777777W",
        "W78877777777887W",
        "W77777777777777W",
        "W77777777777777W",
        "777777777777777L",
        "W77777777777777W",
        "W78877777777887W",
        "W77777777777777W",
        "W77777777777777W",
        "WWWWWWW77WWWWWWW"
      ],
      saker: [
        { typ: "npc", namn: "Roboten Robina", figur: "robot", byt: { e: "P", E: "p" }, x: 10, y: 3, prat: [
          { om: "gnisslaBesegrad", rader: ["Pip! Gnissla har lovat att bara gnissla när hon behöver olja."] },
          { rader: [
            "Pip! Porten norrut leder till Gnisslas kontrollrum. Den öppnas när alla tre valparna är fria.",
            "Gnissla flyttar sig hela tiden. Då får du vrida pilarna på nytt!"
          ] }
        ] },
        { typ: "bagge", figur: "kugge", fart: 0.5, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "dronare", fart: 0.5, poang: 15, x: 11, y: 8 }
      ]
    },

    lagret: {
      namn: "Lagret",
      plats: [0, 1],
      grind: "lagerOppet",
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W77777777777777W",
        "W7WWWW777777777W",
        "W7W77G777777777W",
        "W7W77G777777777W",
        "W7WWWW7777777777",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "robot", x: 13, y: 8, rikt: "vanster" },
        { typ: "pil", x: 8, y: 8, rikt: "ner" },
        { typ: "pil", x: 8, y: 3, rikt: "hoger" },
        { typ: "robotmal", x: 7, y: 3, flagga: "lagerOppet", text: ["Klick! Gallret framför kistan åker upp."] },
        { typ: "kista", x: 3.5, y: 3.5, flagga: "kistaLager", innehall: "nyckel",
          text: ["Du hittade en nyckel med ett kugghjul på!", "Den passar nog Laddstationens dörr."] },
        { typ: "npc", namn: "Roboten Ratta", figur: "robot", byt: { e: "c", E: "b" }, x: 12, y: 2, prat: [
          { om: "kistaLager", rader: ["Pip! Bra! Spring nu till Laddstationen!"] },
          { rader: ["Pip! Gnissla låste in nyckeln bakom ett galler.", "Gallret öppnas om roboten kommer fram till laddplattan bredvid."] }
        ] },
        { typ: "bagge", figur: "dronare", fart: 0.5, poang: 15, x: 11, y: 5 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_lagret" }
      ]
    },

    laddstationen: {
      namn: "Laddstationen",
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "WWWWWWWOOWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "monteringshallen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Robotvalpen Skruva", figur: "robotvalp", byt: { L: "P", e: "p" }, x: 7.5, y: 2.5, prat: [
          { om: "gnisslaBesegrad", rader: ["Voff-pip! Gnissla har lovat att leka med oss varje dag!"] },
          { om: "skruvaFri", rader: ["Voff-pip! Nu är vi alla tre fria! Porten till kontrollrummet står öppen!"] },
          { satt: "skruvaFri", poang: 100, rader: [
            "Voff-pip! Du kom! Mitt batteri höll nästan på att ta slut!",
            "Jag heter Skruva. Är Bult och Mutter fria också? Pip-hurra!",
            "Nu öppnas porten till Gnisslas kontrollrum, norr om Monteringshallen.",
            "Vrid pilarna så att roboten går rakt in i henne!"
          ] }
        ] },
        { typ: "robotmal", x: 4, y: 3 },
        { typ: "robotmal", x: 11, y: 3 },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "laddGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "laddGuldB" }
      ]
    },

    kontrollrummet: {
      namn: "Gnisslas kontrollrum",
      plats: [1, 0],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "WWWWWWW77WWWWWWW"
      ],
      saker: [
        { typ: "robot", x: 7, y: 9, rikt: "upp", inte: "gnisslaBesegrad" },
        { typ: "pil", x: 7, y: 4, rikt: "upp", inte: "gnisslaBesegrad" },
        { typ: "pil", x: 7, y: 7, rikt: "upp", inte: "gnisslaBesegrad" },
        { typ: "haxa", figur: "gnissla", namn: "Kugghjulet Gnissla", x: 6, y: 1, hp: 3, flagga: "gnisslaBesegrad", inte: "gnisslaBesegrad",
          kast: "bult", kastFarg: "220,220,200", robot: true, yrTid: 170,
          platser: [[6, 1], [2, 3], [11, 3], [2, 6], [11, 6]],
          hjalpare: { namn: "Roboten Rex", figur: "robot", kast: "skruv" },
          halsning: [
            "GNIIISSS! VEM ÄR DET SOM STÖR I MITT KONTROLLRUM?",
            "Jag är Kugghjulet Gnissla! Och du har släppt mina robotvalpar!",
            "Alla robotar ska lyda mig. Alla! GNIIISSS!"
          ],
          igen: ["GNISS! Tillbaka för mer bultar?"],
          skoldText: ["Käppen studsar mot det hårda kugghjulet!", "Hon har en av-knapp på magen... Om roboten går rakt in i henne stängs hon av en stund."],
          robotText: ["Roboten trycker på Gnisslas av-knapp – klick!", "Hon står alldeles still. Slå till!"],
          robotKort: "Klick! Av-knappen – slå till!",
          traffKort: ["Aj! Kuggarna skramlar!", "Aj aj! Hon börjar gnissla mindre!"],
          slut: [
            "Kugghjulet Gnissla snurrar långsammare och långsammare.",
            "\"Gnisss... Jag ville bara att någon skulle smörja mig. Jag har gnisslat i hundra år.\"",
            "Mekanikern Maja kommer springande med en oljekanna. Pyss, pyss!",
            "\"Åh... vad skönt.\" Gnissla slutar gnissla och lovar att hjälpa robotarna i stället."
          ] },
        { typ: "npc", namn: "Kugghjulet Gnissla", figur: "gnissla", stor: true, x: 7, y: 2, om: "gnisslaBesegrad", prat: [
          { rader: [
            "Snurr... snurr... utan ett enda gnissel! Tack, lilla vän.",
            "Ta min guldskiftnyckel som minne. Den passar alla muttrar i världen."
          ] }
        ] },
        { typ: "npc", namn: "Robotvalpen Bult", figur: "robotvalp", x: 4, y: 5, om: "gnisslaBesegrad", prat: [
          { rader: ["Voff-pip! Gnissla ska lära oss att snurra!"] }
        ] },
        { typ: "npc", namn: "Robotvalpen Mutter", figur: "robotvalp", byt: { L: "y", e: "Y" }, x: 11, y: 5, om: "gnisslaBesegrad", prat: [
          { rader: ["Voff-pip! Kom tillbaka och programmera oss igen!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "gnisslaBesegrad", inte: "hjartaGnissla", flagga: "hjartaGnissla",
          text: ["Gnissla tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "gnisslaBesegrad", flagga: "kistaGnissla", innehall: "skiftnyckel",
          text: ["Du fick guldskiftnyckeln!", "Den passar alla muttrar i hela världen."] }
      ]
    },

    reservdelar: {
      namn: "Reservdelsrummet",
      inne: true,
      morker: 0.4,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W77777777777777W",
        "W77877777777877W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77777777777777W",
        "W77877777777877W",
        "W77777777777777W",
        "W77777777777777W",
        "WWWWWWWOOWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "verkstaden", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaReservdel", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Någon har lagt den bland reservdelarna."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "reservGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "reservGuldB" },
        { typ: "npc", namn: "Roboten Rost", figur: "robot", byt: { e: "n", E: "N", L: "t" }, x: 12, y: 8, prat: [
          { rader: [
            "Pip... knarr... Oj, du hittade mig! Jag är Rost, den äldsta roboten i verkstaden.",
            "Ta kistan. Jag behöver den inte – jag har allt jag behöver här bland reservdelarna."
          ] }
        ] }
      ]
    }
  }
};
