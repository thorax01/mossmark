// Dinosauriedalen – bakom fossilportalen på Pärlstranden (Djupgruvan).
//
// Kung Tyrannus har jagat bort dinosauriemammorna och deras ägg ligger utspridda i dalen.
// Knuffa tillbaka tre ägg till sina bon, så öppnas vägen till Tyrannus slätt.
//
// Nya saker:
//   Rutor: 3 = ormbunke, 5 = fågelbo, 6 = stenpelare (pelaren rasar om Tyrannus rusar in i den).
//   Rummets "plattTecken": "5" gör bona till plattor – knuffa äggen ("sten" med figur agg) dit.
//   Kung Tyrannus är ett "troll" med fastna: "6" och rasa: "." – han blir bara yr när han
//   rusar in i en stenpelare. Pelaren rasar och stenarna ramlar i huvudet på honom.
// Elaka: raptorer och flygödlor. Snälla: brontosaurier, dinoungar och en paleontolog.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.dinosauriedalen = {
  ledtradar: [
    { inte: "aggA", text: "I Boskogen (väster om Ormbunksdalen): knuffa ägget åt höger, ner i boet." },
    { inte: "aggB", text: "På Vulkanbranten (öster om Ormbunksdalen): knuffa båda äggen till var sitt bo – ett åt vänster och ett åt höger." },
    { inte: "grottLas", text: "Uppe på Flygödleklippan (väster om Långhalsängen) finns en kista med en nyckel. Den passar dörren i Långhalsängens östra vägg." },
    { inte: "aggC", text: "I Äggrottan: knuffa ägget först uppåt och sedan åt höger, så hamnar det i boet." },
    { inte: "tyrannusBesegrad", text: "Lura Kung Tyrannus att rusa in i en stenpelare! Stå framför en pelare när han rusar och hoppa undan i sista stund." },
    { text: "Dalen är lugn igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Dinosauriedalen",
  start: { rum: "ormbunksdalen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "ormbunksdalen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar bland de stora ormbunkarna.", "Palle: \"Oj, där är du! Raptorerna är snabba – håll ögonen öppna.\""],
  intro: [
    "Fossilet börjar glöda – och du faller rakt in i en uråldrig dal!",
    "Ormbunkarna är högre än hus och långt borta ryker en vulkan.",
    "Marken skakar. BOM. BOM. \"ROOOAAR! Det här är MIN dal!\""
  ],
  farger: { G: "#2e5a2a", g: "#5a8f3a", l: "#9cc75a" },
  flugFlagga: "tyrannusBesegrad",
  resa: { rum: "ormbunksdalen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "fossilgrottan", namn: "Fossilgrottan", ledtrad: "I Ormbunksdalens södra kant har en klippa spruckit. Skjut på den!" }
  ],
  musik: "dino",

  rum: {
    ormbunksdalen: {
      namn: "Ormbunksdalen",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "fossilgrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTT..TTTTTTT",
        "T3............3T",
        "T..............T",
        "T....3.........T",
        "T..........3...T",
        "................",
        "T..3...........T",
        "T.........3....T",
        "T..............T",
        "T3............3T",
        "TTTTTTTTTTTTKTTT"
      ],
      saker: [
        { typ: "portal", figur: "fossilportal", x: 2, y: 1, vaken: true, till: { varld: "djupgruvan", rum: "parlstranden", x: 12, y: 3.4, riktning: "vanster", namn: "Djupgruvan (Pärlstranden)" } },
        { typ: "npc", namn: "Paleontologen Palle", figur: "fiskare", byt: { b: "n", B: "N" }, x: 5, y: 2, prat: [
          { om: "tyrannusBesegrad", rader: ["Fantastiskt! Tyrannus är snäll nu – och han låter mig mäta hans tänder!"] },
          { rader: [
            "Hej! Jag är Palle. Jag letade fossil i gruvan – och ramlade rakt in i forntiden!",
            "Kung Tyrannus har jagat bort dinosauriemammorna. Deras ägg ligger utspridda i hela dalen.",
            "Ett ägg ligger i Boskogen i väster, två på Vulkanbranten i öster. Var försiktig med dem!",
            "Det tredje ägget? Jag tror att Tyrannus gömde det i en grotta..."
          ] }
        ] },
        { typ: "npc", namn: "Dinoungen Dino", figur: "dinounge", x: 11, y: 7, prat: [
          { om: "tyrannusBesegrad", rader: ["Pip pip! Mamma kom hem! Och Tyrannus lekte kurragömma med mig!"] },
          { rader: [
            "Pip! Jag är Dino. Jag kläcktes alldeles själv!",
            "Har du sett den spruckna klippan i södra kanten? Jag hörde ett eko därinne..."
          ] }
        ] },
        { typ: "bagge", figur: "raptor", fart: 0.5, hp: 2, poang: 20, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_ormbunksdalen" }
      ]
    },

    boskogen: {
      namn: "Boskogen",
      plats: [0, 2],
      platta: "aggA",
      plattTecken: "5",
      rulla: true,
      plattaText: ["Ägget rullar försiktigt ner i boet.", "Knack, knack... Det rör sig därinne!"],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T.3....3.......T",
        "T..........5#..T",
        "T..............T",
        "T...............",
        "T...3..........T",
        "T..............T",
        "T.......3......T",
        "T..............T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "sten", figur: "agg", x: 5, y: 3 },
        { typ: "npc", namn: "Dinomamman Doris", figur: "brontosaurie", stor: true, x: 2, y: 7, prat: [
          { om: "tyrannusBesegrad", rader: ["Mmmm... Tack, lilla vän. Nu kan vi bo i dalen allihop – även Tyrannus."] },
          { om: "aggA", rader: ["Mmmm... Mitt ägg är tillbaka i boet! Det knackar redan därinne. Tack, tack!"] },
          { rader: [
            "Mmmm... Jag är Doris. Kung Tyrannus skrämde bort mig från mitt bo.",
            "Kan du knuffa tillbaka mitt ägg? Försiktigt – åt höger, så rullar det ner i boet."
          ] }
        ] },
        { typ: "npc", namn: "Dinoungen Pip", figur: "dinounge", x: 10, y: 5, om: "aggA", prat: [
          { rader: ["Pip! Jag kläcktes nyss! Är du min pappa? Eller min mamma? Eller en snäll jätte?"] }
        ] },
        { typ: "bagge", figur: "raptor", jagar: true, fart: 0.48, hp: 2, poang: 20, x: 9, y: 7 },
        { typ: "kista", x: 13, y: 9, om: "aggA", flagga: "kistaBo", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg gömd under ormbunkarna."] }
      ]
    },

    vulkanbranten: {
      namn: "Vulkanbranten",
      plats: [2, 2],
      platta: "aggB",
      plattTecken: "5",
      rulla: true,
      plattaText: ["Båda äggen ligger tryggt i sina bon!", "De är varma av vulkanen. Snart kläcks de!"],
      morker: 0.15, morkerFarg: "120,40,10",
      karta: [
        "TTTTTTTTTTTTTTTT",
        "TFFF.......FFFFT",
        "TFF..........FFT",
        "T.#5........5#.T",
        "T..............T",
        "...............T",
        "T......FF......T",
        "T.....FFFF.....T",
        "T......FF......T",
        "T..............T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "sten", figur: "agg", x: 6, y: 3 },
        { typ: "sten", figur: "agg", byt: { P: "l" }, x: 9, y: 3 },
        { typ: "npc", namn: "Triceratopsen Trixie", figur: "dinounge", byt: { g: "o", l: "y", G: "n" }, x: 12, y: 5, prat: [
          { om: "aggB", rader: ["Hurra! Mina syskon är hemma igen! Vulkanen håller dem varma."] },
          { rader: [
            "Hej! Jag heter Trixie. Mina två syskon ligger kvar i sina ägg här uppe.",
            "Det vänstra ägget ska till vänster bo och det högra till höger bo.",
            "Om ett ägg fastnar: gå ut ur rummet och in igen, så ligger de där de låg först."
          ] }
        ] },
        { typ: "fladdermus", byt: { p: "o", v: "n" }, x: 4, y: 8 },
        { typ: "bagge", figur: "raptor", fart: 0.5, hp: 2, poang: 20, x: 11, y: 8 },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_vulkanbranten" }
      ]
    },

    langhalsangen: {
      namn: "Långhalsängen",
      plats: [1, 1],
      grind: ["aggA", "aggB", "aggC"],
      las: {
        flagga: "grottLas",
        lastText: ["Stendörren är låst. Bakom den hörs ett litet knackande."],
        oppnaText: ["Nyckeln passar! Stendörren rullar åt sidan."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "aggrottan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTTGGTTTTTTT",
        "T..............T",
        "T.3..........3.T",
        "T..............T",
        "T..............T",
        "...............L",
        "T..............T",
        "T..3.......3...T",
        "T..............T",
        "T..............T",
        "TTTTTTT..TTTTTTT"
      ],
      saker: [
        { typ: "npc", namn: "Brontosaurien Bronta", figur: "brontosaurie", stor: true, x: 9, y: 2, prat: [
          { om: "tyrannusBesegrad", rader: ["Mmmmm... Tyrannus kom och bad om förlåtelse. Han är nog inte så farlig ändå."] },
          { rader: [
            "Mmmmm... Hej, du lilla. Jag är Bronta. Jag äter mest löv.",
            "Porten norrut leder till Tyrannus slätt. Den öppnas när alla tre äggen ligger i sina bon.",
            "Tyrannus är stark, men han tänker inte innan han rusar. Pelarna på slätten är gamla och sköra..."
          ] }
        ] },
        { typ: "bagge", figur: "raptor", jagar: true, fart: 0.5, hp: 2, poang: 20, x: 5, y: 7 },
        { typ: "fladdermus", byt: { p: "o", v: "n" }, x: 11, y: 8 }
      ]
    },

    flygodleklippan: {
      namn: "Flygödleklippan",
      plats: [0, 1],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..#####.......T",
        "T..#...#...3...T",
        "T..#...#.......T",
        "T..##.##.......T",
        "T...............",
        "T......3.......T",
        "T.##......##...T",
        "T..............T",
        "T....3.........T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "kista", x: 5, y: 2, flagga: "kistaKlippa", innehall: "nyckel",
          text: ["Du hittade en nyckel gjord av ben!", "Den passar nog dörren på Långhalsängen."] },
        { typ: "npc", namn: "Pterodaktylen Pip", figur: "fladdermus_1", byt: { p: "o", v: "n" }, x: 12, y: 3, prat: [
          { om: "kistaKlippa", rader: ["Skriii! Bra! Om du slåss mot Tyrannus flyger jag dit och kastar kokosnötter på honom!"] },
          { rader: [
            "Skriii! Jag är Pip. Jag är inte som de andra flygödlorna – jag är snäll!",
            "Tyrannus gömde en nyckel bland stenarna här. Den passar dörren till Äggrottan.",
            "Ingången till stenringen är på södra sidan."
          ] }
        ] },
        { typ: "fladdermus", byt: { p: "o", v: "n" }, x: 10, y: 6 },
        { typ: "fladdermus", byt: { p: "o", v: "n" }, x: 4, y: 8 },
        { typ: "bagge", figur: "raptor", jagar: true, fart: 0.5, hp: 2, poang: 20, x: 12, y: 8 },
        { typ: "blomma", x: 14, y: 9, flagga: "blomma_flygodleklippan" }
      ]
    },

    aggrottan: {
      namn: "Äggrottan",
      inne: true,
      morker: 0.3,
      platta: "aggC",
      plattTecken: "5",
      rulla: true,
      plattaText: ["Ägget rullar ner i boet!", "Det sista ägget är räddat. Nu öppnas porten till Tyrannus slätt!"],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W...........5#.W",
        "W..............W",
        "W.......#......W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..........#...W",
        "W..............W",
        "W..............W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "langhalsangen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "sten", figur: "agg", byt: { P: "c" }, x: 4, y: 6 },
        { typ: "npc", namn: "Dinomamman Dora", figur: "dinounge", byt: { g: "b", l: "c", G: "B" }, x: 10, y: 5, prat: [
          { om: "aggC", rader: ["Mitt ägg! Mitt lilla ägg är hemma! Nu är alla tre äggen räddade – porten är öppen!"] },
          { rader: [
            "Snälla, hjälp mig! Tyrannus rullade in mitt ägg här.",
            "Boet är högst upp till höger. Knuffa ägget först uppåt och sedan åt höger!",
            "Om det fastnar: gå ut och in igen, så ligger det där det låg först."
          ] }
        ] },
        { typ: "guld", x: 1.5, y: 8, varde: 50, flagga: "aggGuldA" },
        { typ: "guld", x: 13.5, y: 8, varde: 50, flagga: "aggGuldB" }
      ]
    },

    slatten: {
      namn: "Tyrannus slätt",
      plats: [1, 0],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..............T",
        "T..6........6..T",
        "T..6........6..T",
        "T..............T",
        "T......66......T",
        "T..............T",
        "T..6........6..T",
        "T..6........6..T",
        "T..............T",
        "TTTTTTT..TTTTTTT"
      ],
      saker: [
        { typ: "troll", figur: "trex", namn: "Kung Tyrannus", x: 7, y: 2, hp: 3, flagga: "tyrannusBesegrad", inte: "tyrannusBesegrad",
          fastna: "6", rasa: ".", hjalpare: { namn: "Pterodaktylen Pip", figur: "fladdermus_1", byt: { p: "o", v: "n" }, kast: "kokos" },
          halsning: [
            "ROOOAAAR! VEM VÅGAR TRAMPA PÅ MIN SLÄTT?",
            "Jag är Kung Tyrannus, den största och starkaste i hela dalen!",
            "Och du har knuffat tillbaka alla äggen! Nu ska du få se hur fort jag springer!"
          ],
          igen: ["ROOAR! Du igen? Jag ska trampa dig platt!"],
          studsText: ["Tyrannus dunsar in i kanten och skakar på huvudet.", "Han blev inte ens yr! Kanske om han rusar in i en av de gamla stenpelarna?"],
          fastText: ["KRASCH! Tyrannus rusar rakt in i stenpelaren och stenarna ramlar ner på hans huvud!", "Han är alldeles yr. Slå till med käppen!"],
          fastKort: "Pelaren rasar – slå till!",
          slut: [
            "Kung Tyrannus sätter sig ner med en duns. Han gnuggar sitt huvud.",
            "\"Aj, aj... Jag ville bara att alla skulle se hur stor jag är. Ingen ville ju leka med mig.\"",
            "Dinoungarna kommer springande. \"Vi kan leka med dig! Om du lovar att inte trampa på oss!\"",
            "Tyrannus ler så att alla tänderna syns. Han lovar att vara den snällaste kungen i dalen."
          ] },
        { typ: "npc", namn: "Kung Tyrannus", figur: "trex_1", stor: true, x: 7, y: 2, om: "tyrannusBesegrad", prat: [
          { rader: [
            "Hrrm. Förlåt för allt springande, lilla vän.",
            "Ta min första mjölktand som minne. Den lossnade när jag rusade in i pelaren!"
          ] }
        ] },
        { typ: "npc", namn: "Dinoungen Pip", figur: "dinounge", x: 5, y: 5, om: "tyrannusBesegrad", prat: [
          { rader: ["Pip! Tyrannus är jättebra på kurragömma. Man ser honom alltid!"] }
        ] },
        { typ: "npc", namn: "Triceratopsen Trixie", figur: "dinounge", byt: { g: "o", l: "y", G: "n" }, x: 10, y: 5, om: "tyrannusBesegrad", prat: [
          { rader: ["Nu får vi bo i dalen allihop. Kom tillbaka och lek!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 9, om: "tyrannusBesegrad", inte: "hjartaTyrannus", flagga: "hjartaTyrannus",
          text: ["Tyrannus tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 9, om: "tyrannusBesegrad", flagga: "kistaTyrannus", innehall: "trex_tand",
          text: ["Du fick Tyrannus mjölktand!", "Den är större än din hand!"] }
      ]
    },

    fossilgrottan: {
      namn: "Fossilgrottan",
      inne: true,
      morker: 0.45,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W..............W",
        "W..#........#..W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..............W",
        "W..#........#..W",
        "W..............W",
        "W3............3W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "ormbunksdalen", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaFossil", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg bredvid ett jättestort fossil."] },
        { typ: "dekor", figur: "fossilportal", x: 4, y: 5, text: ["Ett fossil av en jätteödla. Den är miljoner år gammal!"] },
        { typ: "dekor", figur: "fossilportal", spegel: true, x: 11, y: 5, text: ["Ett fossil av en urtidsfisk. Den simmade här när dalen var ett hav."] },
        { typ: "guld", x: 5, y: 8, varde: 50, flagga: "fossilGuldA" },
        { typ: "guld", x: 10, y: 8, varde: 50, flagga: "fossilGuldB" }
      ]
    }
  }
};
