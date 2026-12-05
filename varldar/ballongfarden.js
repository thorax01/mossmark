// Ballongfärden – bakom den lilla luftballongen vid Regnbågsbrunnen (Molnriket), när harpan klingar.
//
// Vindhäxan Virvla har blåst bort tre pappersdrakar – Fladder, Svirr och Snurra – till svävande öar.
// Rädda dem, så öppnas vägen till Virvlas virvel.
//
// Himlen är "~" (världens färger gör den himmelsblå). Man kan inte gå på himlen.
//
// Nya saker:
//   "ballong": tryck A vid ballongen för att kliva i. Den flyger med vinden från fläktarna och
//   svänger där en annan vind blåser. Den landar där nästa ruta är mark. Trycker man A på
//   ballongen när den har landat någon annanstans flyger den hem igen.
//   Virvla är en "haxa" med ballong: true – krockar ballongen med henne tumlar hon ner till
//   yrPlats och är yr en stund.
// Elaka: kråkor och måsar. Snälla: pappersdrakar, ballongskepparen Berta och måsen Max.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.ballongfarden = {
  ledtradar: [
    { inte: "fladderFri", text: "På Vindön (väster om Startön): vrid fläkten så att den blåser ballongen ut mot ön långt borta." },
    { inte: "svirrFri", text: "På Molnön (öster om Startön): tre fläktar. En blåser ballongen ut, en svänger den upp vid rätt ö – och en svänger den för tidigt." },
    { inte: "ballongLas", text: "På Fyrön (väster om Vindtorget) ligger en kista på en ö nere till vänster. Vrid fläkten mot himlen!" },
    { inte: "snurraFri", text: "Bakom den låsta dörren på Vindtorget ligger Drakverkstaden. Prata med Snurra!" },
    { inte: "virvlaBesegrad", text: "Styr ballongen rakt in i Virvla! Fläktarna på bryggorna svänger ballongen åt höger eller vänster." },
    { text: "Vinden blåser snällt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Ballongfärden",
  start: { rum: "starton", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "starton", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på den mjuka gräsmattan.", "Berta: \"Hoppsan! Du ramlade visst. Håll i dig i blåsten!\""],
  intro: [
    "Den lilla ballongen lyfter – och du svävar upp över molnen, högre och högre.",
    "Du landar på en ö som flyter i luften. Runt omkring finns fler öar, och vinden viner.",
    "Någonstans hörs ett skratt som ett vindpust: \"Hihuuu! Allt som kan flyga är MITT!\""
  ],
  farger: { b: "#9fcdf3", B: "#7fb2e3", c: "#e2f2fd", C: "#f4fbff" },
  flugFlagga: "virvlaBesegrad",
  resa: { rum: "starton", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "molnslottet", namn: "Molnslottet", ledtrad: "Längst ner till vänster på Startön har en klippa spruckit. Skjut på den!" }
  ],
  musik: "ballong",

  rum: {
    starton: {
      namn: "Startön",
      plats: [1, 2],
      dorrar: [{ x: 3, y: 10, till: { rum: "molnslottet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "~~~~~~~..~~~~~~~",
        "~~............~~",
        "~~.............~",
        "~~...T.....T...~",
        "~..............~",
        "................",
        "~..............~",
        "~...T......~~~~~",
        "~..........~~..~",
        "~~.........~~~~~",
        "~~~K~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "portal", figur: "ballongportal", x: 2, y: 1, vaken: true, till: { varld: "molnriket", rum: "regnbagsbrunnen", x: 13, y: 6.9, riktning: "ner", namn: "Molnriket (Regnbågsbrunnen)" } },
        { typ: "flakt", rikt: "upp", x: 9, y: 8 },
        { typ: "ballong", x: 11, y: 8 },
        { typ: "guld", x: 14, y: 8, varde: 100, flagga: "ballongGuldOvning" },
        { typ: "npc", namn: "Ballongskepparen Berta", figur: "skeppare", x: 6, y: 2, prat: [
          { om: "virvlaBesegrad", rader: ["Tack! Nu blåser vinden snällt, precis lagom för en ballongfärd."] },
          { rader: [
            "Hej! Jag är Berta, ballongskeppare. Vindhäxan Virvla har blåst bort tre pappersdrakar!",
            "Fladder är på Vindön i väster och Svirr på Molnön i öster.",
            "Snurra är inlåst i Drakverkstaden, bakom en låst dörr på Vindtorget.",
            "Prova min lilla ballong där nere! Vrid fläkten så att vinden blåser på den och tryck A vid ballongen."
          ] }
        ] },
        { typ: "npc", namn: "Måsen Max", figur: "mas", x: 12, y: 4, prat: [
          { om: "virvlaBesegrad", rader: ["Kli-kli! Nu kan jag sväva i lugn och ro."] },
          { rader: [
            "Kli-kli! Ballongen flyger dit vinden blåser. Där en annan vind blåser svänger den.",
            "Och vill du hem igen? Tryck bara A på ballongen. Den hittar alltid hem!"
          ] }
        ] },
        { typ: "bagge", figur: "krake", fart: 0.6, poang: 15, x: 7, y: 6 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_starton" }
      ]
    },

    vindon: {
      namn: "Vindön",
      plats: [0, 2],
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~....~~~~~~~~~~~",
        "~....~~~~~.....~",
        "~....~~~~~.....~",
        "~~~~~~~~~~.....~",
        "~~~~~~~~~~......",
        "~~~~~~~~~~.....~",
        "~~~~~~~~~~..T..~",
        "~~~~~~~~~~.....~",
        "~~~.~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "flakt", rikt: "upp", x: 11, y: 6 },
        { typ: "flakt", rikt: "upp", x: 3, y: 9 },
        { typ: "ballong", x: 9, y: 6 },
        { typ: "npc", namn: "Pappersdraken Fladder", figur: "flygdrake", byt: { X: "r" }, x: 2, y: 2, prat: [
          { om: "virvlaBesegrad", rader: ["Fladder fladder! Nu flyger jag bara när jag själv vill!"] },
          { om: "fladderFri", rader: ["Fladder! Virvla blir yr om ballongen krockar med henne. Styr rakt på!"] },
          { satt: "fladderFri", poang: 100, rader: [
            "Fladder! Du kom med ballongen! Jag heter Fladder.",
            "Virvla blåste mig hit, och snöret trasslade in sig.",
            "Tack! Nu seglar jag hem till Berta."
          ] }
        ] },
        { typ: "kista", x: 1, y: 1, om: "fladderFri", flagga: "kistaVindon", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är lätt som en fjäder."] },
        { typ: "npc", namn: "Måsen Mia", figur: "mas", x: 13, y: 3, prat: [
          { rader: ["Kli-kli! Ser du fläkten på den lilla ön där nere? Den blåser alltid uppåt.", "Kommer ballongen dit svänger den upp – mot ön långt borta!"] }
        ] },
        { typ: "bagge", figur: "krake", fart: 0.6, poang: 15, x: 13, y: 8 }
      ]
    },

    molnon: {
      namn: "Molnön",
      plats: [2, 2],
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~.....~~",
        "~~~~~~~~~.....~~",
        "~....~~~~~~~~~~~",
        "~....~~~~~~~~~~~",
        ".....~~~~~~~~~~~",
        "~....~~~~~~~~~~~",
        "~....~~~~~~~~~~~",
        "~.............~~",
        "~.............~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "flakt", rikt: "upp", x: 3, y: 7 },
        { typ: "flakt", rikt: "upp", x: 7, y: 9 },
        { typ: "flakt", rikt: "vanster", x: 10, y: 9 },
        { typ: "ballong", x: 5, y: 7, farg1: "b", farg2: "w" },
        { typ: "npc", namn: "Pappersdraken Svirr", figur: "flygdrake", byt: { X: "b" }, x: 12, y: 1, prat: [
          { om: "virvlaBesegrad", rader: ["Svirr! Jag har lärt mig göra loopar!"] },
          { om: "svirrFri", rader: ["Svirr! Snurra sitter i Drakverkstaden. Virvla gömde nyckeln på Fyrön!"] },
          { satt: "svirrFri", poang: 100, rader: [
            "Svirr svirr! Du hittade rätt väg! Jag heter Svirr.",
            "Tre fläktar och bara en rätt väg – det var smart!",
            "Tack! Nu seglar jag hem."
          ] }
        ] },
        { typ: "npc", namn: "Måsen Måns", figur: "mas", x: 12, y: 8, prat: [
          { rader: [
            "Kli-kli! Den mittersta fläkten svänger ballongen uppåt för tidigt – rakt ut i himlen!",
            "Vrid den åt ett annat håll, så kommer ballongen längre."
          ] }
        ] },
        { typ: "bagge", figur: "krake", fart: 0.6, poang: 15, x: 4, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_molnon" }
      ]
    },

    vindtorget: {
      namn: "Vindtorget",
      plats: [1, 1],
      grind: ["fladderFri", "svirrFri", "snurraFri"],
      las: {
        flagga: "ballongLas",
        lastText: ["Drakverkstadens dörr är låst. Därinne prasslar det som papper."],
        oppnaText: ["Nyckeln passar! Dörren blåser upp av sig själv."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "drakverkstaden", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "~~~~~~~GG~~~~~~~",
        "~..............~",
        "~.TT........TT.~",
        "~..............~",
        "~......,,......~",
        ".......,,......L",
        "~..............~",
        "~.TT........TT.~",
        "~..............~",
        "~..............~",
        "~~~~~~~..~~~~~~~"
      ],
      saker: [
        { typ: "npc", namn: "Ballongskepparen Bo", figur: "skeppare", byt: { n: "b", N: "B" }, x: 10, y: 3, prat: [
          { om: "virvlaBesegrad", rader: ["Virvla har lovat att bara blåsa när någon vill flyga drake."] },
          { rader: [
            "Hej! Porten norrut leder till Virvlas virvel. Den öppnas när alla tre drakarna är fria.",
            "Käppen biter inte på henne. Men en ballong rakt i magen – BOING!"
          ] }
        ] },
        { typ: "bagge", figur: "krake", fart: 0.6, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "mas", fart: 0.6, poang: 15, x: 11, y: 8 }
      ]
    },

    fyron: {
      namn: "Fyrön",
      plats: [0, 1],
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~.~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~....~",
        "~~~~~~~~~~~....~",
        "~~~~~~~~~~~.....",
        "~~~~~~~~~~~....~",
        "~...~~~~~~~....~",
        "~...~~~~~~~....~",
        "~...~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "flakt", rikt: "ner", x: 12, y: 4 },
        { typ: "flakt", rikt: "ner", x: 2, y: 1 },
        { typ: "ballong", x: 10, y: 4, farg1: "g", farg2: "y" },
        { typ: "kista", x: 1, y: 8, flagga: "kistaFyron", innehall: "nyckel",
          text: ["Du hittade en nyckel med ett litet propellerhuvud!", "Den passar nog Drakverkstadens dörr."] },
        { typ: "npc", namn: "Fyrvaktaren Fred", figur: "skeppare", byt: { n: "e", N: "E", r: "y" }, x: 13, y: 7, prat: [
          { om: "kistaFyron", rader: ["Bra! Flyg nu till Drakverkstaden!"] },
          { rader: ["Hej! Virvla gömde en nyckel på ön där nere.", "Fläkten på den lilla ön uppe till vänster blåser neråt. Kan ballongen komma dit?"] }
        ] },
        { typ: "bagge", figur: "mas", fart: 0.6, poang: 15, x: 13, y: 3 }
      ]
    },

    drakverkstaden: {
      namn: "Drakverkstaden",
      inne: true,
      golv: "<",
      karta: [
        "@@@@@@@@@@@@@@@@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@<<<<<<<<<<<<<<@",
        "@@@@@@@OO@@@@@@@"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "vindtorget", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Pappersdraken Snurra", figur: "flygdrake", byt: { X: "y" }, x: 7.5, y: 2.5, prat: [
          { om: "virvlaBesegrad", rader: ["Snurr! Virvla blåser oss högt upp – men bara när vi ber om det!"] },
          { om: "snurraFri", rader: ["Snurr! Nu är vi alla tre fria! Porten till virveln står öppen!"] },
          { satt: "snurraFri", poang: 100, rader: [
            "Snurr! Du kom! Jag har suttit fast i ett trassligt snöre så länge!",
            "Jag heter Snurra. Är Fladder och Svirr fria också? Snurr-hurra!",
            "Nu öppnas porten till Virvlas virvel, norr om Vindtorget.",
            "Styr ballongen rakt in i henne! Fläktarna på bryggorna svänger den åt sidan."
          ] }
        ] },
        { typ: "dekor", figur: "flygdrake", byt: { X: "l" }, x: 3, y: 2 },
        { typ: "dekor", figur: "flygdrake", byt: { X: "P" }, x: 12, y: 2 },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "drakGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "drakGuldB" }
      ]
    },

    virveln: {
      namn: "Virvlas virvel",
      plats: [1, 0],
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "~.~~~~~~~~~~~~.~",
        "~.~~~~~~~~~~~~.~",
        "~.~~~~~~~~~~~~.~",
        "~.~~~~~~~~~~~~.~",
        "~.~~~~~~~~~~~~.~",
        "~..............~",
        "~~~~~~...~~~~~~~"
      ],
      saker: [
        { typ: "flakt", rikt: "upp", x: 6, y: 10 },
        { typ: "flakt", rikt: "upp", x: 1, y: 4, inte: "virvlaBesegrad" },
        { typ: "flakt", rikt: "upp", x: 14, y: 4, inte: "virvlaBesegrad" },
        { typ: "ballong", x: 6, y: 8, farg1: "p", farg2: "P", inte: "virvlaBesegrad" },
        { typ: "haxa", figur: "virvla", namn: "Vindhäxan Virvla", x: 5, y: 2, hp: 3, flagga: "virvlaBesegrad", inte: "virvlaBesegrad",
          kast: "vindpust", kastFarg: "200,235,255", ballong: true, yrPlats: [4, 8], yrTid: 190,
          platser: [[5, 2], [1, 3], [11, 3]],
          hjalpare: { namn: "Måsen Max", figur: "mas", kast: "vind" },
          halsning: [
            "HIHUUU! VEM ÄR DET SOM FLYGER I MIN VIND?",
            "Jag är Vindhäxan Virvla! Och du har släppt mina pappersdrakar!",
            "Allt som flyger ska flyga dit JAG vill! Hihuuu!"
          ],
          igen: ["HIHUUU! Tillbaka för en ny storm?"],
          skoldText: ["Käppen når inte upp till henne!", "Hon svävar i luften... Om ballongen flög rakt in i henne?"],
          ballongText: ["BOING! Ballongen krockar rakt in i Virvla!", "Hon tumlar ner på ön alldeles yr. Spring dit och slå till!"],
          ballongKort: "BOING! Slå till!",
          traffKort: ["Aj! Vinden mojnar!", "Aj aj! Bara en bris kvar!"],
          slut: [
            "Vindhäxan Virvla landar mjukt på ön och vecklar ihop sin kjol.",
            "\"Puh... Jag blåste iväg drakarna för att ingen någonsin flög drake med mig. Jag är ju vinden!\"",
            "Pappersdrakarna fladdrar fram. \"Flyg med oss! Utan dig kan vi inte flyga alls!\"",
            "Virvla ler och blåser en mjuk bris. Hon lovar att bara blåsa när någon vill flyga."
          ] },
        { typ: "npc", namn: "Vindhäxan Virvla", figur: "virvla", stor: true, x: 6, y: 7, om: "virvlaBesegrad", prat: [
          { rader: [
            "Fffuuu... vad skönt att bara vara en snäll bris. Tack, lilla vän.",
            "Ta min vindros som minne. Den visar alltid åt vilket håll vinden blåser."
          ] }
        ] },
        { typ: "npc", namn: "Pappersdraken Fladder", figur: "flygdrake", byt: { X: "r" }, x: 3, y: 9, om: "virvlaBesegrad", prat: [
          { rader: ["Fladder! Virvla ska blåsa oss högst upp i himlen!"] }
        ] },
        { typ: "npc", namn: "Pappersdraken Svirr", figur: "flygdrake", byt: { X: "b" }, x: 12, y: 9, om: "virvlaBesegrad", prat: [
          { rader: ["Svirr! Kom tillbaka och flyg med oss!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "virvlaBesegrad", inte: "hjartaVirvla", flagga: "hjartaVirvla",
          text: ["Virvla tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 9, om: "virvlaBesegrad", flagga: "kistaVirvla", innehall: "vindros",
          text: ["Du fick Vindrosen!", "Den visar alltid åt vilket håll vinden blåser."] }
      ]
    },

    molnslottet: {
      namn: "Molnslottet",
      inne: true,
      morker: 0.2,
      golv: "S",
      karta: [
        "UUUUUUUUUUUUUUUU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "UUUUUUUOOUUUUUUU"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "starton", x: 3, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaMolnslott", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är mjuk som ett moln."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "molnslottGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "molnslottGuldB" },
        { typ: "npc", namn: "Pappersdraken Prisma", figur: "flygdrake", byt: { X: "p" }, x: 12, y: 8, prat: [
          { rader: [
            "Snurr? Oj, du hittade mitt molnslott! Jag är Prisma.",
            "Virvla hittade aldrig hit. Ta kistan, du har seglat långt!"
          ] }
        ] }
      ]
    }
  }
};
