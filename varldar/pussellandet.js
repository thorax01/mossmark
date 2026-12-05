// Pussellandet – bakom den stora pusselbiten på Klossavdelningen (Leksaksaffären), när Gubben i Lådan är besegrad.
//
// Pusselmästaren har blandat ihop hela landet och tagit pusselbitarna Hörnet, Kanten och Mitten.
// Rädda dem, så öppnas vägen till Pusselmästarens verkstad.
//
// Nya saker:
//   "kalla": en vattenkran som sprutar vatten åt hållet rikt.
//   "ror": ett rör (form: rak, horn, t eller kors) som vrids med A eller käppen. Rör med
//   last: true sitter fast. Vattnet rinner genom alla rör som hänger ihop.
//   "rormal": en fontän. Når vattnet fram sätts dess flagga.
//   Pusselmästaren är en "haxa" med ror: true – han blir yr när vattnet når fontänen i hans rum,
//   och blandar rören varje gång han flyttar sig.
// Elaka: studsbollar och leksaksmöss. Snälla: pusselbitar, dockor och en tennsoldat.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.pussellandet = {
  ledtradar: [
    { inte: "hornetFri", text: "I Rörverket (väster om Pusseltorget): vrid rören så att vattnet rinner från kranen till fontänen." },
    { inte: "kantenFri", text: "I Vattenlabyrinten (öster om Pusseltorget): T-röret delar vattnet åt två håll. Ett av hållen leder till fontänen." },
    { inte: "pusselLas", text: "I Bitlådan (väster om Pusselsalen) står en kista bakom ett galler. Få vattnet till fontänen!" },
    { inte: "mittenFri", text: "Bakom den låsta dörren i Pusselsalen ligger Pusselkammaren. Prata med Mitten!" },
    { inte: "pusselmastareBesegrad", text: "Få vattnet till fontänen i Pusselmästarens verkstad – då får han en dusch och blir yr!" },
    { text: "Hela Pussellandet är lagt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Pussellandet",
  start: { rum: "pusseltorget", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "pusseltorget", x: 7.5, y: 5.4, riktning: "upp" },
  vaknaText: ["Du vaknar på det rutiga golvet.", "Dora: \"Där är du! Du låg som en pusselbit som inte hittat sin plats.\""],
  intro: [
    "Pusselbiten vänder sig – och du står i ett land där marken är lagd av stora pusselbitar.",
    "Överallt ligger rör och kranar, men inget vatten rinner. Fontänerna är torra.",
    "Någonstans hörs ett fnissande: \"Hihi! Allt är ihopblandat! Ingen kommer att hitta rätt bit!\""
  ],
  farger: { T: "#eedfc6", t: "#cdb48e" },
  flugFlagga: "pusselmastareBesegrad",
  resa: { rum: "pusseltorget", x: 7.5, y: 5.4 },
  hemligheter: [
    { rum: "hornbiten", namn: "Hörnbitens gömställe", ledtrad: "I Pusseltorgets södra vägg sitter en bit snett. Skjut på den!" }
  ],
  musik: "pussel",
  golv: ";",

  rum: {
    pusseltorget: {
      namn: "Pusseltorget",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "hornbiten", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "*******;;*******",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;*;;;;;;;;*;;*",
        "*;;;;;;;;;;;;;;*",
        ";;;;;;;;;;;;;;;;",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "************K***"
      ],
      saker: [
        { typ: "portal", figur: "pusselportal", x: 2, y: 1, vaken: true, till: { varld: "leksaksaffaren", rum: "klossar", x: 13, y: 2.9, riktning: "ner", namn: "Leksaksaffären (Klossavdelningen)" } },
        { typ: "kalla", rikt: "hoger", x: 4, y: 8 },
        { typ: "ror", form: "rak", rot: 1, x: 5, y: 8 },
        { typ: "ror", form: "horn", rot: 0, x: 6, y: 8 },
        { typ: "rormal", x: 6, y: 7, flagga: "ovningRor", text: ["Fontänen sprutar! Vattnet hittade hela vägen fram.", "Så funkar det: vrid rören så att de hänger ihop."] },
        { typ: "guld", x: 8, y: 7, varde: 50, om: "ovningRor", flagga: "rorGuldOvning" },
        { typ: "npc", namn: "Dockan Dora", figur: "docka", x: 5, y: 2, prat: [
          { om: "pusselmastareBesegrad", rader: ["Tack! Nu passar alla bitar ihop igen."] },
          { rader: [
            "Hej! Jag är Dora. Pusselmästaren har tagit tre pusselbitar: Hörnet, Kanten och Mitten!",
            "Hörnet är i Rörverket i väster och Kanten i Vattenlabyrinten i öster.",
            "Mitten sitter i Pusselkammaren, bakom en låst dörr i Pusselsalen.",
            "Prova rören där nere! Vrid dem med A tills vattnet når fontänen."
          ] }
        ] },
        { typ: "npc", namn: "Tennsoldaten Tapper", figur: "tennsoldat", x: 11, y: 3, prat: [
          { om: "pusselmastareBesegrad", rader: ["Givakt! Alla fontäner sprutar. Uppdraget slutfört!"] },
          { rader: [
            "Givakt! Varje rör har öppningar. Vattnet rinner bara om öppningarna möts.",
            "Rör med stora skruvar sitter fast. Dem kan ingen vrida."
          ] }
        ] },
        { typ: "bagge", figur: "studsboll", fart: 0.6, poang: 15, x: 10, y: 6 },
        { typ: "blomma", x: 13, y: 8, flagga: "blomma_pusseltorget" }
      ]
    },

    rorverket: {
      namn: "Rörverket",
      plats: [0, 2],
      grind: "hornetFri",
      karta: [
        "****************",
        "*;;;;;;;;;;WWWW*",
        "*;;;;;;;;;;W;;W*",
        "*;;;;;;;;;;W;;W*",
        "*;;;;;;;;;;WGGW*",
        "*;;;;;;;;;;;;;;;",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "****************"
      ],
      saker: [
        { typ: "kalla", rikt: "hoger", x: 2, y: 3 },
        { typ: "ror", form: "rak", rot: 1, x: 3, y: 3 },
        { typ: "ror", form: "horn", rot: 0, x: 4, y: 3 },
        { typ: "ror", form: "rak", rot: 0, x: 4, y: 4 },
        { typ: "ror", form: "horn", rot: 2, x: 4, y: 5 },
        { typ: "ror", form: "rak", rot: 1, x: 5, y: 5 },
        { typ: "ror", form: "rak", rot: 1, x: 6, y: 5 },
        { typ: "ror", form: "horn", rot: 1, x: 7, y: 5 },
        { typ: "ror", form: "rak", rot: 0, x: 7, y: 4 },
        { typ: "rormal", x: 7, y: 3, flagga: "hornetFri", text: ["Fontänen sprutar!", "Burens galler åker upp. Hörnet är fri!"] },
        { typ: "npc", namn: "Pusselbiten Hörnet", figur: "pusselfigur", byt: { X: "r" }, x: 12.5, y: 2.5, prat: [
          { om: "pusselmastareBesegrad", rader: ["Jag är en hörnbit! Med mig börjar man alltid pusslet."] },
          { om: "hornetFri", rader: [
            "Tack! Jag heter Hörnet.",
            "Pusselmästaren är inte farlig – han tål bara inte vatten! Få vattnet till fontänen i hans verkstad."
          ] },
          { rader: ["Hjälp! Buren öppnas när vattnet når fontänen.", "Vattnet går från kranen, genom rören – men de pekar åt fel håll!"] }
        ] },
        { typ: "kista", x: 13, y: 8, om: "hornetFri", flagga: "kistaRorverk", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är formad som en pusselbit."] },
        { typ: "bagge", figur: "leksaksmus", fart: 0.6, poang: 15, x: 10, y: 8 }
      ]
    },

    vattenlabyrinten: {
      namn: "Vattenlabyrinten",
      plats: [2, 2],
      grind: "kantenFri",
      karta: [
        "****************",
        "*WWWW;;;;;;;;;;*",
        "*W;;W;;;;;;;;;;*",
        "*W;;W;;;;;;;;;;*",
        "*WGGW;;;;;;;;;;*",
        ";;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "****************"
      ],
      saker: [
        { typ: "kalla", rikt: "vanster", x: 13, y: 2 },
        { typ: "ror", form: "rak", rot: 1, x: 12, y: 2 },
        { typ: "ror", form: "horn", rot: 3, x: 11, y: 2 },
        { typ: "ror", form: "rak", rot: 1, x: 11, y: 3, last: true },
        { typ: "ror", form: "t", rot: 1, x: 11, y: 4 },
        { typ: "ror", form: "rak", rot: 1, x: 10, y: 4 },
        { typ: "ror", form: "horn", rot: 0, x: 9, y: 4 },
        { typ: "ror", form: "rak", rot: 1, x: 9, y: 5 },
        { typ: "ror", form: "horn", rot: 1, x: 9, y: 6 },
        { typ: "ror", form: "rak", rot: 0, x: 8, y: 6 },
        { typ: "rormal", x: 7, y: 6, flagga: "kantenFri", text: ["Fontänen sprutar!", "Burens galler åker upp. Kanten är fri!"] },
        { typ: "npc", namn: "Pusselbiten Kanten", figur: "pusselfigur", byt: { X: "g" }, x: 2.5, y: 2.5, prat: [
          { om: "pusselmastareBesegrad", rader: ["Jag är en kantbit! Jag håller ihop hela pusslet."] },
          { om: "kantenFri", rader: [
            "Tack! Jag heter Kanten.",
            "Mitten sitter i Pusselkammaren. Pusselmästaren gömde nyckeln i Bitlådan!"
          ] },
          { rader: [
            "Hjälp! Buren öppnas när vattnet når fontänen.",
            "Röret med tre öppningar delar vattnet. Bara en av vägarna leder rätt."
          ] }
        ] },
        { typ: "bagge", figur: "studsboll", fart: 0.6, poang: 15, x: 4, y: 8 },
        { typ: "bagge", figur: "leksaksmus", fart: 0.6, poang: 15, x: 13, y: 8 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_vattenlabyrint" }
      ]
    },

    pusselsalen: {
      namn: "Pusselsalen",
      plats: [1, 1],
      grind: ["hornetFri", "kantenFri", "mittenFri"],
      las: {
        flagga: "pusselLas",
        lastText: ["Pusselkammarens dörr är låst. Därinne hörs någon som letar efter sin plats."],
        oppnaText: ["Nyckeln passar! Dörren glider upp – klick, som en bit som faller på plats."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "pusselkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "*******GG*******",
        "*;;;;;;;;;;;;;;*",
        "*;**;;;;;;;;**;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        ";;;;;;;;;;;;;;;L",
        "*;;;;;;;;;;;;;;*",
        "*;**;;;;;;;;**;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*******;;*******"
      ],
      saker: [
        { typ: "npc", namn: "Nallen Pussel-Pelle", figur: "nalle", x: 10, y: 3, prat: [
          { om: "pusselmastareBesegrad", rader: ["Pusselmästaren lägger pussel med oss varje kväll nu!"] },
          { rader: [
            "Hej! Porten norrut leder till Pusselmästarens verkstad. Den öppnas när alla tre bitarna är fria.",
            "Han blandar rören varje gång han flyttar sig. Då får du vrida dem på nytt!"
          ] }
        ] },
        { typ: "bagge", figur: "studsboll", fart: 0.6, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "leksaksmus", fart: 0.6, poang: 15, x: 11, y: 8 }
      ]
    },

    bitladan: {
      namn: "Bitlådan",
      plats: [0, 1],
      grind: "bitladaOppen",
      karta: [
        "****************",
        "*;;;;;;;;;;;;;;*",
        "*;WWWW;;;;;;;;;*",
        "*;W;;G;;;;;;;;;*",
        "*;W;;G;;;;;;;;;*",
        "*;WWWW;;;;;;;;;;",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "****************"
      ],
      saker: [
        { typ: "kalla", rikt: "upp", x: 12, y: 9 },
        { typ: "ror", form: "horn", rot: 0, x: 12, y: 8 },
        { typ: "ror", form: "rak", rot: 1, x: 11, y: 8 },
        { typ: "ror", form: "horn", rot: 2, x: 10, y: 8 },
        { typ: "ror", form: "rak", rot: 0, x: 10, y: 7 },
        { typ: "ror", form: "kors", x: 10, y: 6 },
        { typ: "ror", form: "rak", rot: 0, x: 10, y: 5 },
        { typ: "ror", form: "horn", rot: 1, x: 10, y: 4 },
        { typ: "ror", form: "rak", rot: 1, x: 9, y: 4 },
        { typ: "ror", form: "rak", rot: 0, x: 8, y: 4 },
        { typ: "rormal", x: 7, y: 4, flagga: "bitladaOppen", text: ["Fontänen sprutar!", "Gallret framför kistan åker upp."] },
        { typ: "kista", x: 3.5, y: 3.5, flagga: "kistaBitlada", innehall: "nyckel",
          text: ["Du hittade en nyckel formad som en pusselbit!", "Den passar nog Pusselkammarens dörr."] },
        { typ: "npc", namn: "Dockan Daisy", figur: "docka", byt: { r: "b", R: "B" }, x: 13, y: 3, prat: [
          { om: "kistaBitlada", rader: ["Bra! Spring nu till Pusselkammaren!"] },
          { rader: ["Hej! Pusselmästaren låste in nyckeln bakom ett galler.", "Korsröret i mitten har fyra öppningar. Det spelar ingen roll hur det vrids!"] }
        ] },
        { typ: "bagge", figur: "leksaksmus", fart: 0.6, poang: 15, x: 5, y: 8 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_bitladan" }
      ]
    },

    pusselkammaren: {
      namn: "Pusselkammaren",
      inne: true,
      golv: "<",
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
        "&&&&&&&OO&&&&&&&"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "pusselsalen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Pusselbiten Mitten", figur: "pusselfigur", byt: { X: "y" }, x: 7.5, y: 2.5, prat: [
          { om: "pusselmastareBesegrad", rader: ["Jag är mittenbiten! Utan mig blir det ett hål mitt i bilden."] },
          { om: "mittenFri", rader: ["Nu är vi alla tre fria! Porten till verkstaden står öppen!"] },
          { satt: "mittenFri", poang: 100, rader: [
            "Du kom! Jag har letat efter min plats i hela kammaren!",
            "Jag heter Mitten. Är Hörnet och Kanten fria också? Hurra!",
            "Nu öppnas porten till Pusselmästarens verkstad, norr om Pusselsalen.",
            "Få vattnet till hans fontän – då får han en dusch och blir alldeles yr!"
          ] }
        ] },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "pusselGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "pusselGuldB" }
      ]
    },

    verkstaden: {
      namn: "Pusselmästarens verkstad",
      plats: [1, 0],
      karta: [
        "****************",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*;;;;;;;;;;;;;;*",
        "*******;;*******"
      ],
      saker: [
        { typ: "kalla", rikt: "hoger", x: 2, y: 8, inte: "pusselmastareBesegrad" },
        { typ: "ror", form: "rak", rot: 1, x: 3, y: 8, inte: "pusselmastareBesegrad" },
        { typ: "ror", form: "horn", rot: 2, x: 4, y: 8, inte: "pusselmastareBesegrad" },
        { typ: "ror", form: "rak", rot: 0, x: 4, y: 7, inte: "pusselmastareBesegrad" },
        { typ: "ror", form: "horn", rot: 1, x: 4, y: 6, inte: "pusselmastareBesegrad" },
        { typ: "ror", form: "rak", rot: 1, x: 5, y: 6, inte: "pusselmastareBesegrad" },
        { typ: "ror", form: "t", rot: 0, x: 6, y: 6, inte: "pusselmastareBesegrad" },
        { typ: "ror", form: "rak", rot: 1, x: 7, y: 6, inte: "pusselmastareBesegrad" },
        { typ: "rormal", x: 8, y: 6, inte: "pusselmastareBesegrad" },
        { typ: "haxa", figur: "pusselmastare", namn: "Pusselmästaren", x: 7, y: 2, hp: 3, flagga: "pusselmastareBesegrad", inte: "pusselmastareBesegrad",
          kast: "kula", kastFarg: "200,170,255", ror: true, yrTid: 170,
          platser: [[3, 2], [10, 2], [7, 1], [11, 6]],
          hjalpare: { namn: "Dockan Dora", figur: "docka", kast: "kloss" },
          halsning: [
            "HIHI! VEM ÄR DET SOM KOMMER HIT OCH LÄGGER PUSSEL?",
            "Jag är Pusselmästaren! Och du har släppt mina pusselbitar!",
            "Här ska ingenting passa ihop. Allt ska vara ihopblandat! Hihi!"
          ],
          igen: ["HIHI! Tillbaka för att bli ihopblandad?"],
          skoldText: ["Käppen studsar mot hans pusselrock!", "Ser du fontänen? Om vattnet når fram blir han alldeles blöt..."],
          rorText: ["Fontänen sprutar vatten rakt på Pusselmästaren!", "Han blir dyblöt och yr. Slå till!"],
          rorKort: "Plask! Slå till!",
          traffKort: ["Aj! Nu blandar jag rören igen!", "Aj aj! Bara en gång till!"],
          slut: [
            "Pusselmästaren sätter sig ner, dyblöt, och vrider ur sin hatt.",
            "\"Hihi... snyft. Jag blandade allt för att jag aldrig fick lägga klart ett pussel. Någon tog alltid sista biten.\"",
            "Pusselbitarna hoppar fram. \"Du får lägga den sista biten! Varsågod!\"",
            "Pusselmästaren lägger biten på plats och ler. Han lovar att hjälpa alla att hitta rätt bit."
          ] },
        { typ: "npc", namn: "Pusselmästaren", figur: "pusselmastare", stor: true, x: 7, y: 2, om: "pusselmastareBesegrad", prat: [
          { rader: [
            "Klick! Sista biten sitter. Tack, lilla vän!",
            "Ta den gyllene pusselbiten som minne. Den passar överallt."
          ] }
        ] },
        { typ: "npc", namn: "Pusselbiten Hörnet", figur: "pusselfigur", byt: { X: "r" }, x: 4, y: 5, om: "pusselmastareBesegrad", prat: [
          { rader: ["Pusselmästaren lägger hörnen först – precis som man ska!"] }
        ] },
        { typ: "npc", namn: "Pusselbiten Kanten", figur: "pusselfigur", byt: { X: "g" }, x: 11, y: 5, om: "pusselmastareBesegrad", prat: [
          { rader: ["Kom tillbaka och lägg pussel med oss!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "pusselmastareBesegrad", inte: "hjartaPussel", flagga: "hjartaPussel",
          text: ["Pusselmästaren tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "pusselmastareBesegrad", flagga: "kistaPusselmastare", innehall: "guldpussel",
          text: ["Du fick den gyllene pusselbiten!", "Den passar överallt."] }
      ]
    },

    hornbiten: {
      namn: "Hörnbitens gömställe",
      inne: true,
      morker: 0.35,
      golv: "<",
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
        "&&&&&&&OO&&&&&&&"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "pusseltorget", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaHornbit", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg gömd under en bit som satt snett."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "hornbitGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "hornbitGuldB" },
        { typ: "npc", namn: "Pusselbiten Glipan", figur: "pusselfigur", byt: { X: "p" }, x: 12, y: 8, prat: [
          { rader: [
            "Oj, du hittade mig! Jag är Glipan – biten som aldrig passar någonstans.",
            "Men här passar jag perfekt. Ta kistan, du!"
          ] }
        ] }
      ]
    }
  }
};
