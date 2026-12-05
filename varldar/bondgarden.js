// Bondgården – bakom ladugårdsdörren i Hagen (Mossmarken), när Ljuskristallen lyser.
//
// Räven Rufus har tagit tre kycklingar. Rädda Pip, Pippi och Kvitt, så öppnas vägen
// till Rävgrytet.
//
// Nya saker:
//   Rutor: ^ = höbal (går inte att gå igenom). Högt gräs (h) gömmer dig.
//   Räven är en "haxa" med smyg: true. Hon tittar åt ett håll och vänder sig ibland
//   (ett "?" visar när hon snart vänder). Ser hon dig kastar hon kottar och springer iväg.
//   Smyg i det höga gräset och slå henne bakifrån!
// Elaka: rävungar och arga gäss. Snälla: en ko, en gris, en hund och kycklingar.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.bondgarden = {
  ledtradar: [
    { inte: "pipFri", text: "I Hönsgården (väster om Gårdsplanen): knuffa stenen åt höger, upp på plattan." },
    { inte: "pippiFri", text: "I Äppelgården (öster om Gårdsplanen): skjut alla tre äpplena med slangbellan innan de slutar lysa." },
    { inte: "logLas", text: "I Majsfältet (väster om Ladugården) finns en kista med en nyckel. Den passar dörren i Ladugårdens östra vägg." },
    { inte: "kvittFri", text: "Bakom den låsta dörren vid Ladugården ligger Höloftet. Prata med kycklingen Kvitt!" },
    { inte: "rufusBesegrad", text: "Räven ser dig om du går framför henne. Smyg i det höga gräset och slå henne bakifrån!" },
    { text: "Gården är lugn igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Bondgården",
  start: { rum: "gardsplanen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "gardsplanen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar i en mjuk höstack.", "Bamse: \"Voff! Där är du. Se upp för gässen – de nyper!\""],
  intro: [
    "Ladugårdsdörren knarrar – och du kliver ut på en solig bondgård.",
    "Det luktar hö och nybakat bröd. En ko råmar och en tupp galer.",
    "Men från skogskanten hörs ett lömskt skratt: \"Hehehe... en kyckling till middag!\""
  ],
  flugFlagga: "rufusBesegrad",
  resa: { rum: "gardsplanen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "jordkallaren", namn: "Jordkällaren", ledtrad: "I Gårdsplanens södra kant har en sten spruckit. Skjut på den!" }
  ],
  musik: "bonde",

  rum: {
    gardsplanen: {
      namn: "Gårdsplanen",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "jordkallaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTT::TTTTTTT",
        "T......::......T",
        "T......::..RRR.T",
        "T..^...::..@d@.T",
        "T......::......T",
        "::::::::::::::::",
        "T......::......T",
        "Tff....::...^..T",
        "T......::......T",
        "T,.....::....,.T",
        "TTTTTTTTTTTTKTTT"
      ],
      dorrText: ["Dörren är stängd. Därinne bakar bonden bröd."],
      saker: [
        { typ: "portal", figur: "ladugard", x: 2, y: 1, vaken: true, till: { varld: "mossmarken", rum: "hagen", x: 11.5, y: 7.4, riktning: "vanster", namn: "Mossmarken (Hagen)" } },
        { typ: "npc", namn: "Hunden Bamse", figur: "hund", x: 5, y: 2, prat: [
          { om: "rufusBesegrad", rader: ["Voff voff! Räven har lovat att aldrig mer ta våra kycklingar. Bra jobbat!"] },
          { rader: [
            "Voff! Hej! Jag är Bamse, gårdens vakthund.",
            "Räven Rufus har tagit tre kycklingar: Pip, Pippi och Kvitt. Jag somnade när jag skulle vakta...",
            "Pip är i Hönsgården i väster och Pippi i Äppelgården i öster.",
            "Om du jagar räven kommer jag och kastar ägg på henne!"
          ] }
        ] },
        { typ: "npc", namn: "Kossan Rosa", figur: "ko", x: 10, y: 7, prat: [
          { om: "rufusBesegrad", rader: ["Muuu! Nu får jag mjölk till hela gården igen. Och lugn och ro!"] },
          { rader: [
            "Muuu. Jag är Rosa.",
            "Räven ser jättebra – men bara åt det håll hon tittar. Och i det höga gräset syns ingen.",
            "Har du sett den spruckna stenen i södra kanten? Där är bondens gamla jordkällare."
          ] }
        ] },
        { typ: "bagge", figur: "gas", fart: 0.5, hp: 2, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 1, flagga: "blomma_gardsplanen" }
      ]
    },

    honsgarden: {
      namn: "Hönsgården",
      plats: [0, 2],
      platta: "pipFri",
      grind: "pipFri",
      plattaText: ["Stenen rullar upp på plattan – klonk!", "Hönshusets lucka öppnas. Pip är fri!"],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T.ffff......^..T",
        "T.f..f.........T",
        "T.f..f.........T",
        "T.fGGf..........",
        "T..............T",
        "T.........._^..T",
        "T..............T",
        "T...T..........T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "sten", x: 6, y: 7 },
        { typ: "npc", namn: "Kycklingen Pip", figur: "kyckling", x: 3.5, y: 3.5, prat: [
          { om: "rufusBesegrad", rader: ["Pip pip! Det betyder tack. Pip!"] },
          { om: "pipFri", rader: [
            "Pip! Fri! Tack! Jag heter Pip.",
            "Räven tittar åt ett håll och sedan åt andra hållet. Innan hon vänder sig blir hon fundersam – då syns ett frågetecken.",
            "Smyg dig på henne bakifrån, så kan du slå till!"
          ] },
          { rader: [
            "Pip! Hjälp! Räven stängde in mig i hönsgården!",
            "Luckan öppnas om stenen hamnar på plattan. Knuffa den åt höger!"
          ] }
        ] },
        { typ: "npc", namn: "Hönan Hulda", figur: "guldhona", byt: { y: "w", Y: "L", o: "o" }, x: 12, y: 4, prat: [
          { rader: ["Kluck! Om stenen fastnar kan du gå ut och in igen. Då ligger den där den låg först. Kluck!"] }
        ] },
        { typ: "bagge", figur: "ravunge", jagar: true, fart: 0.5, hp: 2, poang: 20, x: 10, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "pipFri", flagga: "kistaHons", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg i en rede bland äggen."] }
      ]
    },

    appelgarden: {
      namn: "Äppelgården",
      plats: [2, 2],
      grind: "pippiFri",
      malen: { flagga: "pippiFri", tid: 600, text: ["Alla tre äpplena ramlar ner!", "Korgen välter – Pippi är fri!"] },
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T.........ffff.T",
        "T.........f..f.T",
        "T....T....f..f.T",
        "..........fGGf.T",
        "T..............T",
        "T..T.......T...T",
        "T..............T",
        "T..hhh.....hhh.T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "portal", figur: "bikupa", x: 3, y: 2, om: "rufusBesegrad", till: { varld: "bikupan", rum: "blomsterangen", x: 2, y: 2.4, riktning: "ner", namn: "Bikupan" } },
        { typ: "mal", x: 2, y: 8 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 13, y: 8 },
        { typ: "npc", namn: "Kycklingen Pippi", figur: "kyckling", byt: { y: "o" }, x: 11.5, y: 3.5, prat: [
          { om: "rufusBesegrad", rader: ["Pippi pip! Nu kan vi leta mask i hela gården!"] },
          { om: "pippiFri", rader: [
            "Pip! Tack! Jag heter Pippi.",
            "Kvitt, vår minsta, är inlåst på Höloftet. Dörren finns vid Ladugården.",
            "Nyckeln? Räven tappade den i Majsfältet!"
          ] },
          { rader: [
            "Pip! Hjälp! Räven har satt en korg över mig!",
            "Korgen välter om alla tre äpplena ramlar ner på en gång. Skjut på dem med slangbellan!"
          ] }
        ] },
        { typ: "bagge", figur: "gas", fart: 0.5, hp: 2, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "ravunge", fart: 0.5, hp: 2, poang: 20, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_appelgarden" }
      ]
    },

    ladugarden: {
      namn: "Ladugården",
      plats: [1, 1],
      grind: ["pipFri", "pippiFri", "kvittFri"],
      las: {
        flagga: "logLas",
        lastText: ["Dörren till Höloftet är låst. Därinne piper någon ledsamt."],
        oppnaText: ["Nyckeln passar! Ladugårdsdörren knarrar upp."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "holoftet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTTGGTTTTTTT",
        "T..............T",
        "T.^^........^^.T",
        "T..............T",
        "T..............T",
        "...............L",
        "T..............T",
        "T..ff......ff..T",
        "T..............T",
        "T..............T",
        "TTTTTTT..TTTTTTT"
      ],
      saker: [
        { typ: "npc", namn: "Grisen Göran", figur: "marsipangris", x: 10, y: 3, prat: [
          { om: "rufusBesegrad", rader: ["Nöff nöff! Nu kan jag rulla mig i leran utan att vara orolig. Härligt!"] },
          { rader: [
            "Nöff! Jag är Göran, gårdens gris.",
            "Grinden norrut leder till Rävgrytet. Den öppnas när alla tre kycklingarna är hemma.",
            "Räven är listig. Men hon har inga ögon i nacken! Nöff."
          ] }
        ] },
        { typ: "bagge", figur: "gas", jagar: true, fart: 0.48, hp: 2, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "ravunge", fart: 0.5, hp: 2, poang: 20, x: 11, y: 8 }
      ]
    },

    majsfaltet: {
      namn: "Majsfältet",
      plats: [0, 1],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "Thhhhhhhhhhh...T",
        "Th^^^^^^hhhh...T",
        "Th^....^hhh....T",
        "Th^....^hh.....T",
        "Th^....^h.......",
        "Th^^^.^^h......T",
        "Thhhh.hhhh.....T",
        "Thhhh.hhhhh....T",
        "Thhhhhhhhhhh...T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaMajs", innehall: "nyckel",
          text: ["Du hittade en gammal ladugårdsnyckel!", "Den passar nog Höloftets dörr."] },
        { typ: "npc", namn: "Fågelskrämman Frans", figur: "fiskare", byt: { b: "y", B: "Y", s: "T" }, x: 12, y: 2, prat: [
          { om: "kistaMajs", rader: ["Hm hm. Bra. Spring nu till Höloftet!"] },
          { rader: [
            "Hm hm. Jag är Frans, fågelskrämma. Jag skrämmer inte ens en sparv.",
            "Räven tappade en nyckel innanför höbalarna. Ingången är på södra sidan.",
            "I det höga majset syns man inte. Bra att veta om man ska smyga!"
          ] }
        ] },
        { typ: "bagge", figur: "ravunge", jagar: true, fart: 0.48, hp: 2, poang: 20, x: 11, y: 6 },
        { typ: "bagge", figur: "gas", fart: 0.5, hp: 2, poang: 15, x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_majsfaltet" }
      ]
    },

    holoftet: {
      namn: "Höloftet",
      inne: true,
      morker: 0.3,
      golv: "=",
      karta: [
        "@@@@@@@@@@@@@@@@",
        "@^^==========^^@",
        "@^============^@",
        "@==============@",
        "@====^====^====@",
        "@==============@",
        "@==============@",
        "@==============@",
        "@^============^@",
        "@^^==========^^@",
        "@@@@@@@QQ@@@@@@@"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "ladugarden", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Kycklingen Kvitt", figur: "kyckling", byt: { y: "T" }, x: 7.5, y: 2.5, prat: [
          { om: "rufusBesegrad", rader: ["Kvitt! Räven sa förlåt. Hon hade bara så tråkigt ensam i skogen."] },
          { om: "kvittFri", rader: ["Kvitt kvitt! Nu är vi alla tre fria! Grinden till Rävgrytet står öppen!"] },
          { satt: "kvittFri", poang: 100, rader: [
            "Kvitt! Du hittade mig! Jag trodde att räven skulle komma tillbaka!",
            "Jag heter Kvitt. Är Pip och Pippi fria också? Kvitt!",
            "Nu när vi alla tre är fria öppnas grinden till Rävgrytet, norr om Ladugården.",
            "Göm dig i det höga gräset och smyg på räven bakifrån!"
          ] }
        ] },
        { typ: "bagge", figur: "ravunge", jagar: true, fart: 0.48, hp: 2, poang: 20, x: 3, y: 6 },
        { typ: "bagge", figur: "ravunge", jagar: true, fart: 0.48, hp: 2, poang: 20, x: 12, y: 6 },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "loftGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "loftGuldB" }
      ]
    },

    ravgrytet: {
      namn: "Rävgrytet",
      plats: [1, 0],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T..hhh....hhh..T",
        "T..hhh....hhh..T",
        "T......^^......T",
        "T..............T",
        "T..hhh....hhh..T",
        "T..hhh....hhh..T",
        "T......^^......T",
        "T..............T",
        "TTTTTTT..TTTTTTT"
      ],
      saker: [
        { typ: "haxa", figur: "rav", namn: "Räven Rufus", x: 6.5, y: 1, hp: 3, flagga: "rufusBesegrad", inte: "rufusBesegrad",
          kast: "kotte", kastFarg: "220,150,80", kastPunkt: [26, 8], smyg: true, vandTid: 170,
          platser: [[1, 4], [13, 4], [6.5, 1], [6.5, 5.5], [1, 7.5], [13, 7.5]],
          hjalpare: { namn: "Hunden Bamse", figur: "hund", kast: "agg" },
          halsning: [
            "Hehehe... VEM SMYGER I MITT GRYT?",
            "Jag är Räven Rufus, den listigaste i hela skogen! Och du har släppt mina kycklingar!",
            "Försök fånga mig om du kan! Jag ser allt – hehehe!"
          ],
          igen: ["Hehehe! Tillbaka för att bli lurad igen?"],
          seddText: ["Hehehe! Där är du! Jag ser dig!", "Räven kastar kottar och springer iväg. Göm dig i det höga gräset och smyg dig på henne bakifrån!"],
          seddKort: "Där är du!",
          skoldText: ["Räven ser dig komma och hoppar undan!", "Smyg dig på henne bakifrån – medan hon tittar åt andra hållet."],
          traffKort: ["Aj! Svansen!", "Aj aj! Öronen!"],
          slut: [
            "Räven Rufus sätter sig ner och slickar sin tass.",
            "\"Hmpf... Jag ville bara ha någon att leka med. Alla springer ju när de ser mig.\"",
            "Kycklingarna tittar fram. Bamse kommer springande. \"Du kan leka med oss – om du lovar att aldrig äta upp någon!\"",
            "Räven ler ett listigt men snällt leende. Hon lovar att bara äta bär från och med nu."
          ] },
        { typ: "npc", namn: "Räven Rufus", figur: "rav", stor: true, x: 7, y: 2, om: "rufusBesegrad", prat: [
          { rader: [
            "Hehe... förlåt för allt bus, lilla vän.",
            "Ta guldägget som minne. Jag har gömt det i två år – men nu får det komma hem till gården."
          ] }
        ] },
        { typ: "npc", namn: "Kycklingen Pip", figur: "kyckling", x: 4, y: 5, om: "rufusBesegrad", prat: [
          { rader: ["Pip! Räven är jättebra på kurragömma. Det visste vi inte!"] }
        ] },
        { typ: "npc", namn: "Hunden Bamse", figur: "hund", x: 11, y: 5, om: "rufusBesegrad", prat: [
          { rader: ["Voff! Jag ska aldrig somna på vakten igen. Nästan aldrig."] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "rufusBesegrad", inte: "hjartaRufus", flagga: "hjartaRufus",
          text: ["Räven tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 9, om: "rufusBesegrad", flagga: "kistaRufus", innehall: "guldagg",
          text: ["Du fick guldägget!", "Hönsen är väldigt stolta över det."] }
      ]
    },

    jordkallaren: {
      namn: "Jordkällaren",
      inne: true,
      morker: 0.45,
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "Vuu^uuuuuuuu^uuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "Vuu^uuuuuuuu^uuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      golv: "u",
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "gardsplanen", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaJordkallare", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg bredvid potatisen."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "jordGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "jordGuldB" },
        { typ: "npc", namn: "Mullvaden Molle", figur: "mullvad", x: 12, y: 8, prat: [
          { rader: [
            "Va? Vem där? Jag ser så dåligt. Jag är Molle, mullvad.",
            "Jag grävde mig in här av misstag. Ta kistan, jag hittar ändå inte ut med den."
          ] }
        ] }
      ]
    }
  }
};
