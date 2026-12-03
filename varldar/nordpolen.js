// Nordpolen – bakom den nya portalen på Portalkrönet (Frostfjället), som vaknar
// när Vårklockan har ringt.
//
// Iskungen Kylvald har stulit Norrskenskristallen, och nu lyser inget norrsken
// över isen. Snälla pingviner ger ledtrådar, men farliga isbjörnar strövar
// omkring – de tål flera slag och är rädda för eld.
//
// Nya tecken:
//   N  isstaty – smälter bara av eld (facklan eller en eldsten). Under en staty
//      kan det ligga något gömt ("gomd") eller en hemlig gång (dorrar på rutan).
//   U  igloovägg av snöblock    J  igloons ingång (dorrar på rutan, tryck A)
// Isbjörnar är "bagge" med figur "isbjorn", hp (tål flera slag), skada och jagar.
// Iskungen är en "haxa" med figur "iskung", kast "istapp" och bara: "eld".

window.VARLDAR = window.VARLDAR || {};

VARLDAR.nordpolen = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "nyckelForrad", text: "I Igloobyn: gå in i igloon till höger (Förrådsigloon). Smält isstatyerna med facklan – under en av dem ligger en nyckel." },
    { inte: "isslottLas", text: "Lås upp porten till Isslottet, norr om Igloobyn, med nyckeln från Förrådsigloon." },
    { inte: "iskungBesegrad", text: "Iskungen Kylvald i Isslottet kastar istappar. När han har kastat blir han yr – bränn honom då med facklan eller en eldsten. Käppen biter inte på is." },
    { inte: "norrskenTand", text: "Lägg Norrskenskristallen på Norrskensaltaret mitt i Igloobyn." },
    { text: "Norrskenet lyser över Nordpolen! Smält fler isstatyer – många gömmer något. Se 🎒 för det som är kvar." }
  ],
  namn: "Nordpolen",
  start: { rum: "polarstranden", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "polarstranden", x: 7.5, y: 4.4, riktning: "upp" },
  vaknaText: ["Du vaknar i den mjuka snön.", "Pingo: \"Pip! Där är du ju! Isbjörnar är starka – håll avstånd och ta fram elden.\""],
  intro: [
    "Portalen virvlar som en snöstorm – och du står på en strand av is och snö.",
    "Det är kallt och tyst. Långt ute på havet flyter isflak, och någon har byggt igloor längre in.",
    "Himlen är mörk. Här borde norrskenet dansa... men det syns inte ett spår av det."
  ],
  farger: { g: "#e6eff6", G: "#b6cbdc", l: "#ffffff", T: "#d9e8f3", t: "#a9c3d8", b: "#2f6aa3", B: "#1d4a7a", c: "#9fd3ef" },
  morker: 0.1, morkerTand: 0.28, morkerFarg: "20,70,90", // när norrskenet är tänt lyser natten grönblå
  sno: true,
  flugFlagga: "norrskenTand",
  resa: { rum: "polarstranden", x: 7.5, y: 4.4 },
  hemligheter: [
    { rum: "norrskensgrottan", namn: "Norrskensgrottan", ledtrad: "En av isstatyerna i Isskulpturparkens nordöstra hörn står framför en gång. Den smälter bara av eld." }
  ],
  musik: "polar",

  rum: {
    polarstranden: {
      namn: "Polarstranden",
      plats: [1, 2],
      karta: [
        "DDDDDDD..DDDDDDD",
        "D..............D",
        "D..............D",
        "D...D.......N..D",
        "D..............D",
        "D......SS......D",
        "DSSSSSSSSSSSSSSD",
        "DSSSS~~~~SSSSSSD",
        "~~SS~~~~~~~SS~~~",
        "~~~~~~SS~~~~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "frostfjallet", rum: "portalkronet", x: 13, y: 2.4, riktning: "ner", namn: "Frostfjället (Portalkrönet)" } },
        { typ: "npc", namn: "Pingvinen Pingo", figur: "pingvin", anim: ["pingvin", "pingvin_2"], animFart: 30, x: 5, y: 4, prat: [
          { om: "norrskenTand", rader: ["Pip pip! Norrskenet! Titta så det dansar! Jag ska dansa också."] },
          { om: "iskungBesegrad", rader: ["Pip! Du har Norrskenskristallen! Lägg den på altaret i Igloobyn, norrut!"] },
          { rader: [
            "Pip! En besökare! Jag heter Pingo. Välkommen till Nordpolen!",
            "Iskungen Kylvald har tagit Norrskenskristallen och stängt in sig i sitt isslott. Sedan dess är himlen mörk.",
            "Och se upp för isbjörnarna! De är starka och tål flera slag. Men de är rädda för eld.",
            "Ser du isstatyn där borta? Isstatyer smälter bara av eld. Många av dem gömmer något – prova med din fackla!"
          ] }
        ] },
        { typ: "npc", namn: "Lilla Tuss", figur: "pingvin", byt: { E: "L" }, anim: ["pingvin", "pingvin_2"], animFart: 22, x: 10, y: 5, prat: [
          { rader: ["Pip! Jag är så liten att jag fortfarande är grå. Mamma säger att jag blir svart och vit när jag blir stor.", "Igloobyn ligger rakt norrut. Där bor hela min familj!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 12, y: 3, gomd: true, inte: "hjartaPolarstaty", flagga: "hjartaPolarstaty",
          text: ["Inne i isstatyn låg en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_polarstranden" }
      ]
    },

    igloobyn: {
      namn: "Igloobyn",
      plats: [1, 1],
      skyltar: { "11,9": ["IGLOOBYN", "Norrut: Isslottet. Västerut: Isskulpturparken.\nÖsterut: Isbjörnsslätten. Söderut: Polarstranden."] },
      dorrar: [
        { x: 4, y: 2, till: { rum: "igloo_pontus", x: 7.5, y: 8.4, riktning: "upp" } },
        { x: 11, y: 2, till: { rum: "igloo_forrad", x: 7.5, y: 8.4, riktning: "upp" } },
        { x: 3, y: 8, till: { rum: "igloo_tuss", x: 7.5, y: 8.4, riktning: "upp" } }
      ],
      dorrText: ["Igloon är tom."],
      karta: [
        "DDDDDDD..DDDDDDD",
        "D..UUU....UUU..D",
        "D..UJU....UJU..D",
        "D..............D",
        "D......SS......D",
        "......SSSS......",
        "D......SS......D",
        "D.UUU..........D",
        "D.UJU..........D",
        "D..........s...D",
        "DDDDDDD..DDDDDDD"
      ],
      saker: [
        { typ: "piedestal", x: 7.5, y: 4.6, kraver: "norrsken", flagga: "norrskenTand", sten: "norrsken", glodFarg: "l", ljusFarg: "120,255,190",
          fore: ["Norrskensaltaret. Isen är blank, och i mitten finns en tom fördjupning.", "Här ska Norrskenskristallen ligga."],
          efter: [
            "Du lägger Norrskenskristallen på altaret...",
            "...och ett grönt sken stiger mot himlen. Det fladdrar, skiftar i lila och blått och sprider sig över hela himlen.",
            "Norrskenet är tillbaka! Ur alla igloor kommer pingviner tultande för att titta.",
            "Du har tänt norrskenet över Nordpolen!"
          ],
          klar: ["Norrskenet dansar över isen, grönt och lila och blått."],
          slutBanner: "Norrskenet lyser igen!" },
        { typ: "npc", namn: "Pingvinvakten Pingla", figur: "pingvin", byt: { o: "y" }, x: 6, y: 7, prat: [
          { om: "isslottLas", rader: ["Porten till Isslottet är öppen! Glöm inte: Iskungen tål inte eld. Käppen biter inte på honom."] },
          { rader: [
            "Pip! Jag vaktar byn. Det är ett viktigt jobb, även om jag mest står still.",
            "Gamle Pontus bor i igloon till vänster. Han vet allt om Iskungen.",
            "Förrådsigloon till höger är full av isstatyer som Iskungen frös till. Någon gömde visst en nyckel där inne."
          ] }
        ] },
        { typ: "bagge", figur: "isbjorn", jagar: true, fart: 0.4, hp: 3, skada: 2, poang: 30, x: 13, y: 7 },
        { typ: "blomma", x: 14, y: 3, flagga: "blomma_igloobyn" }
      ]
    },

    igloo_pontus: {
      namn: "Pontus igloo",
      inne: true,
      golv: "S",
      morker: 0.2,
      karta: [
        "UUUUUUUUUUUUUUUU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSNSSSSSSSSNSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "UUUUUUUQQUUUUUUU"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "igloobyn", x: 4, y: 3.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "npc", namn: "Gamle Pontus", figur: "pingvin", byt: { E: "B" }, x: 7, y: 4, prat: [
          { om: "iskungBesegrad", rader: ["Du besegrade Kylvald! Han var inte alltid elak, vet du. Han ville bara att allt skulle vara kallt och stilla."] },
          { rader: [
            "Pip... sätt dig, sätt dig. Jag är Pontus, den äldsta pingvinen på Nordpolen.",
            "Iskungen Kylvald tycker inte om ljus. Därför tog han Norrskenskristallen och låste in sig i Isslottet, norr om byn.",
            "Han kastar istappar. Men efter varje kast blir han yr en stund – då ska du bränna honom med elden. Inget annat biter på is.",
            "Nyckeln till slottet? Den gömde vi i Förrådsigloon, under en av isstatyerna. Smält dem!"
          ] }
        ] },
        { typ: "kista", x: 12.5, y: 7, flagga: "kistaPontus", innehall: "skatt",
          text: ["Du hittade en skatt!", "Pontus gamla samling av blanka stenar. +500 poäng!"] },
        { typ: "blomma", x: 3, y: 3, gomd: true, flagga: "blomma_pontus" },
        { typ: "guld", x: 12, y: 3, varde: 50, flagga: "pontusGuld", figur: "guldklimp", gomd: true }
      ]
    },

    igloo_forrad: {
      namn: "Förrådsigloon",
      inne: true,
      golv: "S",
      morker: 0.3,
      karta: [
        "UUUUUUUUUUUUUUUU",
        "USSSSSSSSSSSSSSU",
        "USSNSSNSSNSSNSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSNSSNSSNSSNSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "UUUUUUUQQUUUUUUU"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "igloobyn", x: 11, y: 3.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 8, tand: true },
        { typ: "fackla", x: 14, y: 8, tand: true },
        { typ: "sak", sak: "nyckel", x: 9, y: 5, gomd: true, inte: "nyckelForrad", flagga: "nyckelForrad",
          text: ["Inne i isstatyn låg en nyckel!", "Den är gjord av blank is, men den smälter inte. Den passar säkert Isslottets port."] },
        { typ: "guld", x: 3, y: 2, varde: 30, flagga: "forradGuld1", figur: "guldklimp", gomd: true },
        { typ: "guld", x: 12, y: 2, varde: 30, flagga: "forradGuld2", figur: "guldklimp", gomd: true },
        { typ: "guld", x: 6, y: 5, varde: 30, flagga: "forradGuld3", figur: "guldklimp", gomd: true },
        { typ: "npc", namn: "Förrådspingvinen Fia", figur: "pingvin", byt: { o: "P" }, x: 4, y: 8, prat: [
          { om: "nyckelForrad", rader: ["Pip! Du hittade nyckeln! Jag visste att den låg i en av dem, men jag har ingen eld."] },
          { rader: [
            "Pip! Iskungen frös allt i mitt förråd till isstatyer. Fisk, filtar, allt!",
            "Och nyckeln till Isslottet ligger inne i någon av dem. Men vilken?",
            "Har du eld? Då kan du smälta dem."
          ] }
        ] }
      ]
    },

    igloo_tuss: {
      namn: "Familjen Tuss igloo",
      inne: true,
      golv: "S",
      morker: 0.2,
      karta: [
        "UUUUUUUUUUUUUUUU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "UNNNNNNNNNNNNNNU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "UUUUUUUQQUUUUUUU"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "igloobyn", x: 3, y: 9.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 8, tand: true },
        { typ: "kista", x: 7.5, y: 2, flagga: "kistaTuss", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är inslagen i en mjuk vante."] },
        { typ: "npc", namn: "Mamma Tuss", figur: "pingvin", x: 11, y: 7, prat: [
          { om: "kistaTuss", rader: ["Tack för att du smälte bort isväggen! Nu kommer vi åt vår kista igen."] },
          { rader: [
            "Pip! Har du sett min lilla Tuss? Hon springer alltid ner till stranden.",
            "Iskungen frös en hel vägg av isstatyer mitt i vårt hem, så vi kommer inte åt vår kista.",
            "Om du smälter bort en av dem får du det som ligger i kistan. Vi behöver bara vägen tillbaka."
          ] }
        ] }
      ]
    },

    isskulpturparken: {
      namn: "Isskulpturparken",
      plats: [0, 1],
      dorrar: [{ x: 14, y: 1, till: { rum: "norrskensgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "DDDDDDDDDDDDDDDD",
        "D..N...N...N..ND",
        "D..............D",
        "D.N...N...N....D",
        "D..............D",
        "D...N.....N.....",
        "D..............D",
        "D.N...N...N....D",
        "D..............D",
        "D..N...N...N...D",
        "DDDDDDDDDDDDDDDD"
      ],
      saker: [
        { typ: "blomma", x: 6, y: 3, gomd: true, flagga: "blomma_skulpturpark" },
        { typ: "sak", sak: "hjarta", x: 10, y: 7, gomd: true, inte: "hjartaSkulptur", flagga: "hjartaSkulptur",
          text: ["Inne i isstatyn låg en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "guld", x: 3, y: 1, varde: 30, flagga: "skulpturGuld1", figur: "guldklimp", gomd: true },
        { typ: "guld", x: 4, y: 5, varde: 30, flagga: "skulpturGuld2", figur: "guldklimp", gomd: true },
        { typ: "guld", x: 7, y: 9, varde: 30, flagga: "skulpturGuld3", figur: "guldklimp", gomd: true },
        { typ: "npc", namn: "Skulptören Isa", figur: "pingvin", byt: { o: "c" }, x: 8, y: 5, prat: [
          { rader: [
            "Pip! Välkommen till min skulpturpark! Fast... egentligen är det Iskungen som har frusit allt till statyer.",
            "Om du smälter dem hittar du kanske något fint. Folk tappade sina saker när de frös.",
            "Och statyn längst upp i nordöstra hörnet – den står precis framför en gammal gång. Det drar kallt bakom den."
          ] }
        ] },
        { typ: "bagge", figur: "isbjorn", jagar: true, fart: 0.4, hp: 3, skada: 2, poang: 30, x: 12, y: 8 }
      ]
    },

    norrskensgrottan: {
      namn: "Norrskensgrottan",
      inne: true,
      golv: "u",
      morker: 0.45,
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuCuuuuuuuuuuCuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuVVuuVVuuuuV",
        "VuuuuVuuuuVuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuCuuuuuuuuuuCuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "isskulpturparken", x: 14, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 5, flagga: "kistaNorrskensgrotta", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den skimrar grönt, som en liten bit norrsken."] },
        { typ: "guld", x: 3, y: 8, varde: 50, flagga: "norrGuld1", figur: "guldklimp" },
        { typ: "guld", x: 12, y: 8, varde: 50, flagga: "norrGuld2", figur: "guldklimp" },
        { typ: "fladdermus", x: 3, y: 3 },
        { typ: "fladdermus", x: 12, y: 6 }
      ]
    },

    isbjornsslatten: {
      namn: "Isbjörnsslätten",
      plats: [2, 1],
      karta: [
        "DDDDDDDDDDDDDDDD",
        "D..............D",
        "D..iiiiiiiiii..D",
        "D..iiiiiiiiii..D",
        "D..iiiiiSSiii..D",
        "...iiiiiSSiii..D",
        "D..iiiiiiiiii..D",
        "D..iiiiiiiiii..D",
        "D..iiiiiiiiiiN.D",
        "D..............D",
        "DDDDDDDDDDDDDDDD"
      ],
      saker: [
        { typ: "kista", x: 9, y: 4, flagga: "kistaIsbjorn", innehall: "skatt",
          text: ["Du hittade en skatt!", "Någon gömde guld mitt på isen. +500 poäng!"] },
        { typ: "blomma", x: 13, y: 8, gomd: true, flagga: "blomma_isbjornsslatten" },
        { typ: "bagge", figur: "isbjorn", jagar: true, fart: 0.42, hp: 3, skada: 2, poang: 30, x: 2, y: 2 },
        { typ: "bagge", figur: "isbjorn", jagar: true, fart: 0.42, hp: 3, skada: 2, poang: 30, x: 14, y: 4 },
        { typ: "bagge", figur: "isbjorn", jagar: true, fart: 0.42, hp: 3, skada: 2, poang: 30, x: 7, y: 9 },
        { typ: "npc", namn: "Pingvinen Pell", figur: "pingvin", byt: { o: "r" }, x: 1, y: 8, prat: [
          { om: "kistaIsbjorn", rader: ["Pip! Du kom ut till kistan på isen! Isbjörnarna halkar där ute, så där är man säker."] },
          { rader: [
            "Pip... tyst! Här bor isbjörnarna. De tål flera slag, men de är rädda för eld.",
            "Ute på isen står en kista, på den lilla snöön. På isen glider man tills man stöter i något.",
            "Gå längst upp, ställ dig rakt ovanför ön och kliv ut på isen. Då glider du ända fram!"
          ] }
        ] }
      ]
    },

    isslottet: {
      namn: "Isslottet",
      plats: [1, 0],
      las: {
        flagga: "isslottLas",
        lastText: ["Isslottets port är låst. Ett nyckelhål av is glittrar i mitten."],
        oppnaText: ["Isnyckeln passar! Porten knakar och glider upp."]
      },
      dorrar: [{ x: [7, 8], y: 4, till: { rum: "tronsalen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "DDDDDDDDDDDDDDDD",
        "D.UUU.UUUU.UUU.D",
        "D.UUUUUUUUUUUU.D",
        "D.UUUUUUUUUUUU.D",
        "D.UUUUULLUUUUU.D",
        "D......SS......D",
        "D.N....SS....N.D",
        "D......SS......D",
        "D......SS......D",
        "D......SS......D",
        "DDDDDDD..DDDDDDD"
      ],
      saker: [
        { typ: "npc", namn: "Kapten Kyla", figur: "pingvin", byt: { o: "b" }, x: 11, y: 7, prat: [
          { om: "iskungBesegrad", rader: ["Pip! Slottet är tyst nu. Iskungen har gett sig av, långt ut på isen."] },
          { rader: [
            "Pip! Jag är Kapten Kyla. Ingen pingvin vågar gå in i Isslottet.",
            "Därinne sitter Iskungen Kylvald. Han kastar vassa istappar – spring undan!",
            "När han har kastat blir han yr. Bränn honom då med elden. Käppen studsar bara."
          ] }
        ] },
        { typ: "guld", x: 2, y: 6, varde: 30, flagga: "slottGuld1", figur: "guldklimp", gomd: true },
        { typ: "guld", x: 13, y: 6, varde: 30, flagga: "slottGuld2", figur: "guldklimp", gomd: true },
        { typ: "bagge", figur: "isbjorn", jagar: true, fart: 0.4, hp: 3, skada: 2, poang: 30, x: 3, y: 8 }
      ]
    },

    tronsalen: {
      namn: "Tronsalen",
      inne: true,
      golv: "S",
      morker: 0.2,
      musik: "polar",
      karta: [
        "UUUUUUUUUUUUUUUU",
        "USSSSSSSSSSSSSSU",
        "USNSSSSSSSSSSNSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USSSSSSSSSSSSSSU",
        "USNSSSSSSSSSSNSU",
        "USSSSSSSSSSSSSSU",
        "UUUUUUUQQUUUUUUU"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "isslottet", x: 7.5, y: 5.4, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "fackla", x: 1, y: 9, tand: true },
        { typ: "fackla", x: 14, y: 9, tand: true },
        { typ: "haxa", figur: "iskung", namn: "Iskungen Kylvald", x: 7, y: 2, hp: 5, flagga: "iskungBesegrad", inte: "iskungBesegrad",
          kast: "istapp", bara: "eld",
          platser: [[3, 1.5], [10, 1.5], [3, 6], [10, 6], [6.5, 2]],
          hjalpare: { namn: "Pingvinen Pingo", figur: "pingvin", kast: "snoboll" },
          halsning: [
            "BRRRR! Vem vågar trampa in i mitt kalla, tysta slott?",
            "Jag är Iskungen Kylvald! Norrskenet var för ljust och för stökigt. Nu är det mörkt och stilla, som det ska vara.",
            "Vill du ha kristallen? Då får du först klara mina istappar!"
          ],
          igen: ["BRRR! Tillbaka? Mina istappar har blivit ännu vassare!"],
          skoldText: ["Iskungen skyddas av en sköld av frost!", "Vänta tills han har kastat sina istappar – då blir han yr en liten stund."],
          eldText: ["Käppen studsar mot isen!", "Iskungen är gjord av is. Bara eld kan skada honom – lägg facklan (eller eldstenarna) på B."],
          slut: [
            "Iskungen börjar droppa... och droppa... och krymper till en liten snögubbe.",
            "\"Brrr... okej. Ta kristallen. Lite ljus är kanske inte så farligt.\"",
            "Den lilla snögubben tultar iväg ut på isen. Där han satt glittrar något grönt."
          ] },
        { typ: "sak", sak: "norrsken", x: 7.5, y: 4.5, om: "iskungBesegrad", inte: "tagitNorrsken", flagga: "tagitNorrsken",
          text: ["Du fick Norrskenskristallen!", "Den skimrar grönt och lila. Den hör hemma på Norrskensaltaret i Igloobyn."] },
        { typ: "sak", sak: "hjarta", x: 7.5, y: 7, om: "iskungBesegrad", inte: "hjartaIskung", flagga: "hjartaIskung",
          text: ["Du hittade en hjärtbehållare bakom tronen!", "Du orkar lite mer nu."] }
      ]
    }
  }
};
