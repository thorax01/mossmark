// Kaktusdalen – vilda västern, bakom den nya portalen i Dynerna (Hägringsöknen),
// som vaknar när källan i Oasen porlar igen.
//
// Svarte Sams skurkgäng har skrämt iväg cowboyarnas kor. Knuffa korna tillbaka
// in i hagarna (en ko på varje tryckplatta). När alla tre är hemma ger sheriffen
// dig nyckeln till Saloon Gyllene Sporren, där Svarte Sam håller till.
// Svarte Sam är seg som läder: det enda som biter på honom är tomma flaskor,
// som bartendern i Saloon Lyckohästen ger dig.
//
// Nya tecken:  E kaktus   f trästaket   x saloonbord   = trägolv (bryggplankor)
// Korna är "sten" med figur "ko". Skurkar är "bagge" med figur "skurk".
// Svarte Sam är en "haxa" med figur "bandit", kast "hastsko" och bara: "flaska".

window.VARLDAR = window.VARLDAR || {};

VARLDAR.kaktusdalen = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "ko1Hemma", text: "På Västra ranchen (väster om Huvudgatan): knuffa kon uppåt in i hagen, på rutan mellan staketen." },
    { inte: "ko2Hemma", text: "I Kaktusöknen (öster om Huvudgatan): knuffa kon åt höger in i hagen." },
    { inte: "ko3Hemma", text: "I Kanjonen (norr om Huvudgatan): knuffa kon uppåt in i hagen." },
    { inte: "sheriffNyckel", text: "Alla kor är hemma! Gå till sheriffen i Sheriffkontoret på Huvudgatan." },
    { inte: "flaskor", text: "Hämta tomma flaskor hos bartendern i Saloon Lyckohästen (huset till vänster på Huvudgatan)." },
    { inte: "samBesegrad", text: "Svarte Sam i Saloon Gyllene Sporren: när han har kastat sina hästskor blir han yr – kasta tomma flaskor på honom då (lägg flaskorna på B)." },
    { text: "Kaktusdalen är fri från skurkar! Se 🎒 för det som är kvar." }
  ],
  namn: "Kaktusdalen",
  start: { rum: "stationen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "stationen", x: 7.5, y: 5.4, riktning: "upp" },
  vaknaText: ["Du vaknar på perrongen med hatten över ögonen.", "Knut: \"Hoppsan, cowboy! Skurkarna är tuffa. Ta det lugnt.\""],
  intro: [
    "Portalen virvlar som ett dammoln – och du står på en liten järnvägsstation mitt i öknen.",
    "Solen gassar. En tumbleweed rullar förbi, och någonstans råmar en ko alldeles för långt hemifrån.",
    "Längre norrut ligger en dammig gata med salooner. Det luktar bönor och äventyr."
  ],
  farger: { g: "#c8a25a", G: "#8e6c33", l: "#e3c47f", T: "#e2b97c", t: "#b88a4f", L: "#c9a06a", e: "#8c5c33", E: "#5c3b20" },
  morker: 0, morkerTand: 0.3, morkerFarg: "90,40,30", // när Svarte Sam är besegrad faller en röd solnedgång
  flugFlagga: "samBesegrad",
  resa: { rum: "stationen", x: 7.5, y: 5.4 },
  hemligheter: [
    { rum: "guldgruvan", namn: "Guldgruvan", ledtrad: "I Kanjonens nordöstra del finns en sprucken klippa. Den går sönder om man skjuter på den." }
  ],
  musik: "western",

  rum: {
    stationen: {
      namn: "Stationen",
      plats: [1, 2],
      skyltar: { "2,6": ["KAKTUSDALEN", "Norrut: Huvudgatan med salooner och sheriff."] },
      karta: [
        "##E####::####E##",
        "#..............#",
        "#..E...........#",
        "#......::...E..#",
        "#......::......#",
        "#......::......#",
        "#.s....::......#",
        "----------------",
        "#..............#",
        "#.....E....E...#",
        "################"
      ],
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "hagringsoknen", rum: "dynerna", x: 4, y: 8.4, riktning: "upp", namn: "Hägringsöknen (Dynerna)" } },
        { typ: "npc", namn: "Konduktören Knut", figur: "fiskare", byt: { y: "B", w: "y", t: "b" }, x: 10, y: 5, prat: [
          { om: "samBesegrad", rader: ["Tuut tuut! Nu när Svarte Sam är borta kan tågen gå i tid igen. Tack, cowboy!"] },
          { rader: [
            "Tuut! Välkommen till Kaktusdalen! Jag är Knut, konduktör.",
            "Svarte Sam och hans skurkgäng har skrämt iväg alla kor. Cowboyarna är förtvivlade.",
            "Korna har sprungit åt alla håll. De måste tillbaka in i sina hagar – men kor går inte frivilligt. Man får knuffa på.",
            "Sheriffen sitter på Huvudgatan, norrut. Hon vet mer."
          ] }
        ] },
        { typ: "bagge", figur: "skurk", jagar: true, fart: 0.4, hp: 2, poang: 25, x: 12, y: 8 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_stationen" }
      ]
    },

    huvudgatan: {
      namn: "Huvudgatan",
      plats: [1, 1],
      skyltar: {
        "3,4": ["SALOON LYCKOHÄSTEN  &  SHERIFF", "Lyckohästen: kalla drycker, varma bönor.\nSheriffen: stäng dörren efter dig."],
        "13,4": ["SALOON GYLLENE SPORREN", "Endast för skurkar.\n(Och för den som har nyckel.)"]
      },
      las: {
        flagga: "sporrenLas",
        lastText: ["Saloon Gyllene Sporren är låst. Inifrån hörs ett elakt skratt och klirr av glas."],
        oppnaText: ["Sheriffens nyckel passar! Saloondörrarna svänger upp med ett gnissel."]
      },
      dorrar: [
        { x: 2, y: 2, till: { rum: "saloon_lycko", x: 7.5, y: 8.4, riktning: "upp" } },
        { x: 7, y: 2, till: { rum: "sheriffkontoret", x: 7.5, y: 8.4, riktning: "upp" } },
        { x: 12, y: 2, till: { rum: "saloon_sporren", x: 7.5, y: 8.4, riktning: "upp" } }
      ],
      karta: [
        "##E####::####E##",
        "#RRR..RRR..RRR.#",
        "#HdH..HdH..HLH.#",
        "#......::......#",
        "#..s...::....s.#",
        "::::::::::::::::",
        "#......::......#",
        "#.f....::....f.#",
        "#......::......#",
        "#..E...::...E..#",
        "##E####::####E##"
      ],
      saker: [
        { typ: "bagge", figur: "skurk", jagar: true, fart: 0.4, hp: 2, poang: 25, x: 4, y: 7 },
        { typ: "bagge", figur: "skurk", jagar: true, fart: 0.4, hp: 2, poang: 25, x: 11, y: 8 }
      ]
    },

    vastraranchen: {
      namn: "Västra ranchen",
      plats: [0, 1],
      platta: "ko1Hemma",
      plattaText: ["Muuu! Kon kliver nöjt in i hagen och börjar tugga hö."],
      dorrText: ["Ranchhuset. Det doftar kaffe härinne, men dörren är stängd."],
      karta: [
        "################",
        "#..............#",
        "#.fff....RRR...#",
        "#.f_f....HdH...#",
        "#..............#",
        "#..............:",
        "#..............#",
        "#.........E....#",
        "#.....E........#",
        "#.....,........#",
        "################"
      ],
      saker: [
        { typ: "sten", figur: "ko", x: 3, y: 6 },
        { typ: "npc", namn: "Cowboy Kalle", figur: "fiskare", byt: { y: "n", w: "r", t: "N" }, x: 7, y: 5, prat: [
          { om: "ko1Hemma", rader: ["Yee-haw! Rosa är hemma! Tack, partner. Sheriffen vill nog veta när alla kor är tillbaka."] },
          { rader: [
            "Howdy! Jag är Kalle. Min ko Rosa sprang ut ur hagen när skurkarna kom.",
            "Kor är envisa. Ställ dig bakom henne och knuffa – rakt uppåt, så hamnar hon i hagen.",
            "Knuffar du henne in i ett hörn sitter hon fast. Då får du gå ut och in igen."
          ] }
        ] },
        { typ: "blomma", x: 6, y: 9, flagga: "blomma_ranchen" }
      ]
    },

    kaktusoknen: {
      namn: "Kaktusöknen",
      plats: [2, 1],
      platta: "ko2Hemma",
      plattaText: ["Muuu! Kon trampar in i hagen och lägger sig i skuggan."],
      karta: [
        "################",
        "#..E.....E.....#",
        "#.........E....#",
        "#..E...........#",
        "#..............#",
        "...........E.f.#",
        "#............_f#",
        "#.....E......f.#",
        "#..E...........#",
        "#.......E....,.#",
        "################"
      ],
      saker: [
        { typ: "sten", figur: "ko", x: 9, y: 6 },
        { typ: "npc", namn: "Cowgirl Klara", figur: "gumma", byt: { p: "n", P: "r" }, x: 5, y: 3, prat: [
          { om: "ko2Hemma", rader: ["Bravo! Bella är hemma i hagen. Du knuffar kor som en riktig cowboy!"] },
          { rader: [
            "Hej där! Jag är Klara. Min ko Bella har sprungit ut bland kaktusarna.",
            "Hagen ligger längst bort till höger. Knuffa Bella rakt åt höger, så går hon in.",
            "Och akta dig för skurkarna – de är snabba!"
          ] }
        ] },
        { typ: "bagge", figur: "skurk", jagar: true, fart: 0.42, hp: 2, poang: 25, x: 3, y: 9 },
        { typ: "bagge", figur: "skurk", jagar: true, fart: 0.42, hp: 2, poang: 25, x: 11, y: 3 },
        { typ: "blomma", x: 13, y: 9, flagga: "blomma_kaktusoknen" },
        { typ: "sak", sak: "hjarta", x: 1, y: 4, inte: "hjartaKaktus", flagga: "hjartaKaktus",
          text: ["Du hittade en hjärtbehållare bland kaktusarna!", "Aj, taggigt. Men du orkar lite mer nu."] }
      ]
    },

    kanjonen: {
      namn: "Kanjonen",
      plats: [1, 0],
      platta: "ko3Hemma",
      plattaText: ["Muuu! Kon kliver in i hagen och ser väldigt nöjd ut."],
      dorrar: [{ x: 12, y: 1, till: { rum: "guldgruvan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "################",
        "#..##..f....K..#",
        "#..#..f_f......#",
        "#..............#",
        "#.##........##.#",
        "#..............#",
        "#..E........E..#",
        "#..............#",
        "#.##........##.#",
        "#......::......#",
        "#######::#######"
      ],
      saker: [
        { typ: "portal", figur: "drakagg", x: 13, y: 5, om: "samBesegrad", till: { varld: "drakon", rum: "vulkanstranden", x: 2, y: 2.4, riktning: "ner", namn: "Drakön" } },
        { typ: "sten", figur: "ko", x: 7, y: 5 },
        { typ: "npc", namn: "Gamle Gustav", figur: "fiskare", byt: { y: "L", w: "b", t: "n" }, x: 10, y: 3, prat: [
          { om: "ko3Hemma", rader: ["Heh heh. Doris är hemma. Hon är lika gammal som jag, och lika envis."] },
          { rader: [
            "Heh. Jag är Gustav. Jag har bott i kanjonen i sextio år.",
            "Min ko Doris har gått vilse här. Hagen ligger rakt norrut – knuffa henne uppåt.",
            "Och den spruckna klippan där borta... min farfar sa att det finns guld bakom den. Den spricker om man skjuter på den."
          ] }
        ] },
        { typ: "bagge", figur: "skurk", jagar: true, fart: 0.4, hp: 2, poang: 25, x: 3, y: 7 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_kanjonen" }
      ]
    },

    saloon_lycko: {
      namn: "Saloon Lyckohästen",
      inne: true,
      golv: "=",
      morker: 0.15,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W==============W",
        "W=x====x====x==W",
        "W==============W",
        "W====x====x====W",
        "W==============W",
        "W=x====x====x==W",
        "W==============W",
        "W==============W",
        "W==============W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "huvudgatan", x: 2, y: 3.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "npc", namn: "Bartendern Rosita", figur: "gumma", byt: { p: "r", P: "y" }, x: 3, y: 8, prat: [
          { om: "samBesegrad", rader: ["Svarte Sam är borta! Nästa runda bönor bjuder jag på, cowboy!"] },
          { om: "flaskor", rader: ["Flaskorna kastar du med B. Svarte Sam är seg som en gammal sko, men flaskor tål han inte!"] },
          { rader: [
            "Välkommen till Lyckohästen! Jag är Rosita. Vill du ha lemonad? Det är det enda vi serverar till cowboys i din storlek.",
            "Svarte Sam sitter i Gyllene Sporren och skryter. Inget biter på honom... utom tomma flaskor. Han hatar ljudet när de krossas.",
            "Här, ta en hel back med tomma flaskor. Lägg dem på B och kasta!"
          ], ger: "flaskor", gerText: ["Du fick en back med tomma flaskor!", "Lägg dem på B (på sakskärmen eller med V) och kasta."] }
        ] },
        { typ: "npc", namn: "Pianisten Pelle", figur: "fiskare", byt: { y: "k", w: "w", t: "k" }, x: 13, y: 8, prat: [
          { rader: ["Plink plonk! Jag kan bara en låt. Men den spelar jag väldigt bra.", "Sheriffen har nyckeln till Gyllene Sporren. Hon ger den bara till den som fått hem alla kor."] }
        ] },
        { typ: "kista", x: 2, y: 9, flagga: "kistaLycko", innehall: "skatt",
          text: ["Du hittade en skatt!", "Någon glömde sin vinst från kortspelet. +500 poäng!"] }
      ]
    },

    sheriffkontoret: {
      namn: "Sheriffkontoret",
      inne: true,
      golv: "=",
      morker: 0.15,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W==============W",
        "W==x========x==W",
        "W==============W",
        "W==============W",
        "W==============W",
        "W==============W",
        "W==x========x==W",
        "W==============W",
        "W==============W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "huvudgatan", x: 7, y: 3.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "npc", namn: "Sheriff Sally", figur: "gumma", byt: { p: "y", P: "n" }, x: 7, y: 4, prat: [
          { om: "samBesegrad", rader: [
            "Du klarade det! Svarte Sam har lämnat dalen, och hans gäng sprang efter honom.",
            "Kaktusdalen är lugn igen. Du är en riktig hjälte, partner."
          ] },
          { om: "sheriffNyckel", rader: ["Nyckeln passar Gyllene Sporren. Glöm inte flaskorna från Rosita – det är det enda som biter på Svarte Sam."] },
          { omAlla: ["ko1Hemma", "ko2Hemma", "ko3Hemma"], rader: [
            "Alla tre korna är hemma? Rosa, Bella OCH Doris? Fantastiskt!",
            "Då är det dags att ta itu med Svarte Sam. Här är nyckeln till Saloon Gyllene Sporren.",
            "Men var försiktig. Han kastar hästskor, och han är seg som läder."
          ], satt: "sheriffNyckel", poang: 500, ger: "nyckel", gerText: ["Du fick sheriffens nyckel!", "Den passar Saloon Gyllene Sporren."] },
          { rader: [
            "Howdy. Jag är Sheriff Sally. Här i Kaktusdalen håller jag ordning – eller försöker i alla fall.",
            "Svarte Sams gäng skrämde iväg alla kor. Tre cowboyar saknar sina: på ranchen, i öknen och i kanjonen.",
            "Hjälp dem att få hem korna, så ger jag dig nyckeln till Gyllene Sporren. Där gömmer sig Svarte Sam."
          ] }
        ] }
      ]
    },

    saloon_sporren: {
      namn: "Saloon Gyllene Sporren",
      inne: true,
      golv: "=",
      morker: 0.2,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W==============W",
        "W=x==========x=W",
        "W==============W",
        "W=====x==x=====W",
        "W==============W",
        "W==============W",
        "W=x==========x=W",
        "W==============W",
        "W==============W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "huvudgatan", x: 12, y: 3.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "haxa", figur: "bandit", namn: "Svarte Sam", x: 7, y: 2, hp: 5, flagga: "samBesegrad", inte: "samBesegrad",
          kast: "hastsko", bara: "flaska",
          platser: [[2, 1], [11, 1], [2, 6.5], [11, 6.5], [6.5, 5]],
          hjalpare: { namn: "Bartendern Rosita", figur: "gumma", byt: { p: "r", P: "y" }, kast: "snacka" },
          halsning: [
            "Hä hä hä! En liten cowboy i MIN saloon?",
            "Jag är Svarte Sam, den segaste skurken i hela västern! Inget biter på mig!",
            "Dra åt skogen – eller rättare sagt, dra åt öknen!"
          ],
          igen: ["Hä hä! Tillbaka för mer? Jag har fler hästskor!"],
          skoldText: ["Svarte Sam duckar bakom borden!", "Vänta tills han har kastat sina hästskor – då blir han yr en liten stund."],
          eldText: ["Det studsar bara av Svarte Sam!", "Han är seg som läder. Kasta tomma flaskor på honom – lägg flaskorna på B."],
          slut: [
            "Svarte Sam snubblar över en flaska, snurrar runt och landar på rumpan.",
            "\"Aj aj aj! Okej, okej! Jag ger mig! Jag drar härifrån och kommer aldrig tillbaka!\"",
            "Svarte Sam springer ut genom bakdörren, och hans gäng springer efter. Kaktusdalen är fri!"
          ] },
        { typ: "sak", sak: "hjarta", x: 7.5, y: 5, om: "samBesegrad", inte: "hjartaSam", flagga: "hjartaSam",
          text: ["Svarte Sam tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 7.5, y: 8, om: "samBesegrad", flagga: "kistaSam", innehall: "skatt",
          text: ["Svarte Sams stöldgods!", "Sheriffen säger att du får behålla det. +500 poäng!"] }
      ]
    },

    guldgruvan: {
      namn: "Guldgruvan",
      inne: true,
      golv: "u",
      morker: 0.5,
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "Vuuuuuu|uuuuuuuV",
        "Vuuuuuu|uuuuuuuV",
        "Vuuuuuu+------uV",
        "Vuuuuuu|uuuuuuuV",
        "Vuuuuuu|uuuuuuuV",
        "Vu-----+uuuuuuuV",
        "Vuuuuuu|uuuuuuuV",
        "Vuuuuuu|uuuuuuuV",
        "Vuuuuuu|uuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "kanjonen", x: 12, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 3, y: 2, tand: true },
        { typ: "fackla", x: 12, y: 8, tand: true },
        { typ: "kista", x: 13, y: 2, flagga: "kistaGuldgruvan", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den glimmar som guld i lyktans sken."] },
        { typ: "guld", x: 2, y: 5, varde: 50, flagga: "gruvGuld1", figur: "guldklimp" },
        { typ: "guld", x: 12, y: 5, varde: 50, flagga: "gruvGuld2", figur: "guldklimp" },
        { typ: "guld", x: 4, y: 8, varde: 50, flagga: "gruvGuld3", figur: "guldklimp" },
        { typ: "fladdermus", x: 10, y: 6 }
      ]
    }
  }
};
