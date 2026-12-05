// Bikupan – bakom bikupan i Äppelgården (Bondgården), när Räven Rufus är besegrad.
//
// Getingdrottningen har tagit över bikupan och fångat bina Surr, Summa och Honung.
// Rädda dem, så öppnas vägen till Getingboet.
//
// Nya saker:
//   "pollenblomma": skaka den (tryck A) så blir du gul av pollen.
//   "fro" med pollen: true är en stängd knopp. Med pollen slår den ut, och rutorna i rutor blir
//   till ("4" är en stor blomma man kan gå på, "=" en bro).
//   Rutor i bikupan: "0" vaxkakor (golv), "/" vaxvägg och "t" hål.
//   "honungskruka": tippa den (tryck A) så rinner honung ut på rutan pol.
//   Getingdrottningen är en "orn" med honung: true – dyker hon ner i honungen fastnar hon och
//   går att slå.
// Elaka: getingar. Snälla: bin, en humla och en nyckelpiga.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.bikupan = {
  ledtradar: [
    { inte: "surrFri", text: "I Vaxsalen (väster om Blomsterängen): hämta pollen från blomman och ge det till knopparna vid hålen." },
    { inte: "summaFri", text: "I Honungsförrådet (öster om Blomsterängen): det finns en pollenblomma på varje sida om första hålet." },
    { inte: "biLas", text: "På Ängsdungen (väster om Kupans mitt) ligger en kista på en ö. Knoppen vid dammen blir en bro!" },
    { inte: "honungFri", text: "Bakom den låsta dörren i Kupans mitt ligger Larvkammaren. Prata med Honung!" },
    { inte: "getingBesegrad", text: "Tippa en honungskruka och ställ dig i honungen. När Getingdrottningen dyker mot dig fastnar hon!" },
    { text: "Bikupan surrar glatt igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Bikupan",
  start: { rum: "blomsterangen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "blomsterangen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar bland blommorna.", "Humbert: \"Bzzz! Där är du. Vila lite, sen surrar vi vidare!\""],
  intro: [
    "Bikupan surrar till – och du blir så liten som ett bi, mitt på en äng full av blommor.",
    "Det doftar honung, men det är alldeles tyst. Inga bin surrar.",
    "Inifrån kupan hörs ett argt surrande: \"ZZZ! Kupan är MIN nu! All honung är MIN!\""
  ],
  farger: {},
  flugFlagga: "getingBesegrad",
  resa: { rum: "blomsterangen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "vaxkammaren", namn: "Vaxkammaren", ledtrad: "I Blomsterängens södra kant har en sten spruckit. Skjut på den!" }
  ],
  musik: "bikupa",

  rum: {
    blomsterangen: {
      namn: "Blomsterängen",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "vaxkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTT..TTTTTTT",
        "T..............T",
        "T..,,......,,..T",
        "T..............T",
        "T.....,..,.....T",
        "................",
        "T.....,..,.....T",
        "T..............T",
        "T..,,......,,..T",
        "T..............T",
        "TTTTTTTTTTTTKTTT"
      ],
      saker: [
        { typ: "portal", figur: "bikupa", x: 2, y: 1, vaken: true, till: { varld: "bondgarden", rum: "appelgarden", x: 3, y: 2.9, riktning: "ner", namn: "Bondgården (Äppelgården)" } },
        { typ: "pollenblomma", x: 4, y: 7 },
        { typ: "fro", figur: "knopp", figurKlar: "pollenblomma", pollen: true, x: 11, y: 7, flagga: "ovningKnopp", rutor: [],
          text: ["Knoppen slår ut i en stor, rosa blomma!", "Så funkar det: pollen från en blomma får knoppar att slå ut."] },
        { typ: "guld", x: 12, y: 8, varde: 50, om: "ovningKnopp", flagga: "knoppGuldOvning" },
        { typ: "npc", namn: "Humlan Humbert", figur: "humla", x: 5, y: 2, prat: [
          { om: "getingBesegrad", rader: ["Bzzz! Tack! Nu surrar hela ängen igen."] },
          { rader: [
            "Bzzz! Jag är Humbert. Getingdrottningen har tagit bina Surr, Summa och Honung!",
            "Surr är i Vaxsalen i väster och Summa i Honungsförrådet i öster.",
            "Honung sitter i Larvkammaren, bakom en låst dörr i Kupans mitt.",
            "Prova blomman där nere! Skaka den och bär pollenet till knoppen."
          ] }
        ] },
        { typ: "npc", namn: "Nyckelpigan Prick", figur: "nyckelpiga", x: 10, y: 3, prat: [
          { om: "getingBesegrad", rader: ["Sju prickar och glad i alla sju!"] },
          { rader: [
            "Hej! Jag har sju prickar. Getingdrottningen har inga – hon har ränder!",
            "Hon dyker ner mot den hon ser. Men honung är klibbig... mycket klibbig."
          ] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_blomsterangen" }
      ]
    },

    vaxsalen: {
      namn: "Vaxsalen",
      plats: [0, 2],
      inne: true,
      golv: "0",
      karta: [
        "////////////////",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt0000",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "////////////////"
      ],
      saker: [
        { typ: "pollenblomma", x: 13, y: 7 },
        { typ: "fro", figur: "knopp", figurKlar: "pollenblomma", pollen: true, x: 12, y: 3, flagga: "vaxKnoppA", rutor: [[11, 3], [10, 3]], till: "4",
          text: ["Knoppen slår ut – och stora blommor växer över hålet!"] },
        { typ: "fro", figur: "knopp", figurKlar: "pollenblomma", pollen: true, x: 9, y: 7, flagga: "vaxKnoppB", rutor: [[5, 7], [4, 7]], till: "4",
          text: ["Knoppen slår ut – och en blomsterbro växer över hålet!"] },
        { typ: "npc", namn: "Biet Surr", figur: "bi", x: 2, y: 5, prat: [
          { om: "getingBesegrad", rader: ["Bzz! Jag surrar runt hela dagen nu!"] },
          { om: "surrFri", rader: ["Bzz! Kom ihåg: honung är klibbig. Getingdrottningen fastnar i den!"] },
          { satt: "surrFri", poang: 100, rader: [
            "Bzz bzz! Du kom över hålen! Jag heter Surr.",
            "Getingdrottningen jagade ut oss ur vår egen kupa.",
            "Tack! Nu surrar jag hem till Humbert."
          ] }
        ] },
        { typ: "kista", x: 2, y: 8, om: "surrFri", flagga: "kistaVaxsal", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är söt som honung."] },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 7, y: 2 }
      ]
    },

    honungsforradet: {
      namn: "Honungsförrådet",
      plats: [2, 2],
      inne: true,
      golv: "0",
      karta: [
        "////////////////",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "0000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "/000tt0000tt000/",
        "////////////////"
      ],
      saker: [
        { typ: "pollenblomma", x: 1, y: 8 },
        { typ: "pollenblomma", x: 7, y: 2 },
        { typ: "fro", figur: "knopp", figurKlar: "pollenblomma", pollen: true, x: 3, y: 2, flagga: "honKnoppA", rutor: [[4, 2], [5, 2]], till: "4",
          text: ["Knoppen slår ut – och blommor växer över hålet!"] },
        { typ: "fro", figur: "knopp", figurKlar: "pollenblomma", pollen: true, x: 9, y: 8, flagga: "honKnoppB", rutor: [[10, 8], [11, 8]], till: "4",
          text: ["Knoppen slår ut – och en blomsterbro växer över hålet!"] },
        { typ: "npc", namn: "Biet Summa", figur: "bi", byt: { y: "o" }, x: 13, y: 5, prat: [
          { om: "getingBesegrad", rader: ["Bzz! Jag har gjort extra mycket honung i dag!"] },
          { om: "summaFri", rader: ["Bzz! Honung sitter i Larvkammaren. Getingdrottningen gömde nyckeln på Ängsdungen!"] },
          { satt: "summaFri", poang: 100, rader: [
            "Bzz! Du kom! Jag heter Summa.",
            "Jag har räknat alla vaxkakor medan jag väntade. Det är fyrahundratolv.",
            "Tack! Nu surrar jag hem."
          ] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 7, y: 7 },
        { typ: "blomma", x: 13, y: 9, flagga: "blomma_honungsforradet" }
      ]
    },

    kupansmitt: {
      namn: "Kupans mitt",
      plats: [1, 1],
      inne: true,
      golv: "0",
      grind: ["surrFri", "summaFri", "honungFri"],
      las: {
        flagga: "biLas",
        lastText: ["Larvkammarens dörr är låst. Därinne hörs ett litet surr."],
        oppnaText: ["Nyckeln passar! Vaxdörren glider upp och det doftar honung."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "larvkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "///////GG///////",
        "/00000000000000/",
        "/0//00000000//0/",
        "/00000000000000/",
        "/00000000000000/",
        "000000000000000L",
        "/00000000000000/",
        "/0//00000000//0/",
        "/00000000000000/",
        "/00000000000000/",
        "///////00///////"
      ],
      saker: [
        { typ: "npc", namn: "Biet Bertil", figur: "bi", byt: { y: "t" }, x: 10, y: 3, prat: [
          { om: "getingBesegrad", rader: ["Bzz! Getingdrottningen har lovat att bara äta från sina egna blommor."] },
          { rader: [
            "Bzz! Porten norrut leder till Getingboet. Den öppnas när alla tre bina är fria.",
            "Hon flyger högt och dyker snabbt. Men i honungen fastnar hon!"
          ] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 11, y: 8 }
      ]
    },

    angsdungen: {
      namn: "Ängsdungen",
      plats: [0, 1],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T.~~~~~~.......T",
        "T.~~~~~~.......T",
        "T.~..~~~.......T",
        "T.~..~~~........",
        "T.~~~~~~.......T",
        "T.~~~~~~.......T",
        "T..............T",
        "T..............T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "pollenblomma", x: 12, y: 8 },
        { typ: "fro", figur: "knopp", figurKlar: "pollenblomma", pollen: true, x: 8, y: 4, flagga: "angKnopp", rutor: [[7, 5], [6, 5], [5, 5]], till: "=",
          text: ["Knoppen slår ut – och stjälkarna växer ihop till en bro över dammen!"] },
        { typ: "kista", x: 3, y: 4, flagga: "kistaAng", innehall: "nyckel",
          text: ["Du hittade en nyckel av vax!", "Den passar nog Larvkammarens dörr."] },
        { typ: "npc", namn: "Fjärilen Fladdra", figur: "humla", byt: { y: "P", k: "p" }, x: 13, y: 3, prat: [
          { om: "kistaAng", rader: ["Fladder! Bra! Skynda dig till Larvkammaren!"] },
          { rader: ["Fladder! Getingdrottningen gömde en nyckel på ön.", "Knoppen vid dammen har så långa stjälkar... om den slog ut skulle de räcka ända över!"] }
        ] },
        { typ: "bagge", figur: "geting", fart: 0.6, poang: 15, x: 11, y: 6 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_angsdungen" }
      ]
    },

    larvkammaren: {
      namn: "Larvkammaren",
      inne: true,
      golv: "0",
      karta: [
        "////////////////",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "///////OO///////"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "kupansmitt", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Biet Honung", figur: "bi", byt: { y: "Y" }, x: 7.5, y: 2.5, prat: [
          { om: "getingBesegrad", rader: ["Bzz! Getingdrottningen fick smaka vår honung. Hon tyckte om den!"] },
          { om: "honungFri", rader: ["Bzz! Nu är vi alla tre fria! Porten till Getingboet står öppen!"] },
          { satt: "honungFri", poang: 100, rader: [
            "Bzz! Du kom! Det var så tyst här inne utan de andra.",
            "Jag heter Honung. Är Surr och Summa fria också? Bzz-hurra!",
            "Nu öppnas porten till Getingboet, norr om Kupans mitt.",
            "Tippa honungskrukorna och ställ dig i honungen. När hon dyker mot dig – klibbigt!"
          ] }
        ] },
        { typ: "honungskruka", x: 3, y: 2 },
        { typ: "guld", x: 4, y: 6, varde: 50, flagga: "larvGuldA" },
        { typ: "guld", x: 11, y: 6, varde: 50, flagga: "larvGuldB" }
      ]
    },

    getingboet: {
      namn: "Getingboet",
      plats: [1, 0],
      inne: true,
      golv: "0",
      karta: [
        "////////////////",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "///////00///////"
      ],
      saker: [
        { typ: "honungskruka", x: 3, y: 3, pol: [3, 4], inte: "getingBesegrad" },
        { typ: "honungskruka", x: 12, y: 3, pol: [12, 4], inte: "getingBesegrad" },
        { typ: "honungskruka", x: 7, y: 8, pol: [8, 8], inte: "getingBesegrad" },
        { typ: "orn", figur: "getingdrottning", namn: "Getingdrottningen", x: 7, y: 2, hp: 3, flagga: "getingBesegrad", inte: "getingBesegrad",
          honung: true, pinnar: [[7, 5]],
          hjalpare: { namn: "Humlan Humbert", figur: "humla", kast: "honungsdroppe" },
          halsning: [
            "ZZZZ! VEM ÄR DET SOM SURRAR I MITT BO?",
            "Jag är Getingdrottningen! Och du har släppt mina bin!",
            "All honung är min! Och nu ska jag sticka dig! ZZZ!"
          ],
          klibbText: ["Getingdrottningen dyker rakt ner i honungen – och fastnar!", "Vingarna klibbar ihop. Slå till!"],
          klibbKort: "Fast i honungen – slå till!",
          slut: [
            "Getingdrottningen sätter sig ner och slickar honung från vingarna.",
            "\"Mm... Det här var gott. Jag tog kupan för att jag aldrig hade smakat honung. Getingar gör ingen.\"",
            "Bina surrar fram. \"Vi kan ge dig honung! Om du lovar att inte sticka någon.\"",
            "Getingdrottningen nickar och ler. Hon lovar att vakta ängen i stället för att jaga bina."
          ] },
        { typ: "npc", namn: "Getingdrottningen", figur: "getingdrottning_1", stor: true, x: 7, y: 1, om: "getingBesegrad", prat: [
          { rader: [
            "Zzz... honung är verkligen det godaste som finns. Tack, lilla vän.",
            "Ta den här honungsburken som minne. Den tar aldrig slut."
          ] }
        ] },
        { typ: "npc", namn: "Biet Surr", figur: "bi", x: 4, y: 5, om: "getingBesegrad", prat: [
          { rader: ["Bzz! Getingdrottningen ska få en egen honungskaka!"] }
        ] },
        { typ: "npc", namn: "Biet Summa", figur: "bi", byt: { y: "o" }, x: 11, y: 5, om: "getingBesegrad", prat: [
          { rader: ["Bzz! Kom tillbaka och smaka vår honung!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "getingBesegrad", inte: "hjartaGeting", flagga: "hjartaGeting",
          text: ["Getingdrottningen tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "getingBesegrad", flagga: "kistaGeting", innehall: "honungsburk",
          text: ["Du fick honungsburken!", "Den är full av Bikupans godaste honung – och den tar aldrig slut."] }
      ]
    },

    vaxkammaren: {
      namn: "Vaxkammaren",
      inne: true,
      morker: 0.35,
      golv: "0",
      karta: [
        "////////////////",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "/00000000000000/",
        "///////OO///////"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "blomsterangen", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaVaxkammare", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den doftar bivax och sommar."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "vaxGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "vaxGuldB" },
        { typ: "npc", namn: "Biet Bissa", figur: "bi", byt: { y: "P" }, x: 12, y: 8, prat: [
          { rader: [
            "Bzz? Oj, du hittade mitt gömställe! Jag är Bissa, det enda rosa biet i hela världen.",
            "Ta kistan, du har förtjänat den!"
          ] }
        ] }
      ]
    }
  }
};
