// Tonstaden – musikens värld, bakom den nya portalen i Sånglunden (Mossmarken),
// som vaknar när Ljuskristallen lyser.
//
// Cellon har förbjudit all glad musik. Rockbandet Åskvägg har tappat sina tre
// ackord, och punkbandet Säkerhetsnålarna har glömt sina toner. Elaka trumpeter
// och trummor strövar omkring, men gitarrerna och elbasen hjälper dig.
// För att besegra Cellon nappar man hans stråke och ger den till det coolaste
// punkbandet i stan.
//
// Elaka instrument är "bagge" med figur "trumpet" eller "trumma".
// Cellon är ett "troll" med figur "cello".

window.VARLDAR = window.VARLDAR || {};

VARLDAR.tonstaden = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "ackord_a", text: "På Notplatsen (där du kom in) har ett ackord trillat in i en buske. Slå på buskarna med käppen!" },
    { inte: "ackord_d", text: "På Stora torget (norr om Notplatsen) står en kista mitt på scenen." },
    { inte: "ackord_e", text: "I Punkkvarteret (öster om torget): knacka på sångstenarna i ordningen gul, blå, grön, gul. Då dyker en kista upp." },
    { inte: "rockKlar", text: "Ge de tre ackorden till rockbandet Åskvägg på Rockscenen (väster om torget). De har en nyckel åt dig." },
    { inte: "cellonBesegrad", text: "Lås upp Konserthuset (norr om torget). Cellon rusar – kliv undan så att han krockar, och slå honom när han är yr." },
    { inte: "punkSpelar", text: "Ge Cellons stråke till punkbandet Säkerhetsnålarna i Punkkvarteret – det coolaste bandet i stan." },
    { text: "Hela Tonstaden spelar! Se 🎒 för det som är kvar." }
  ],
  namn: "Tonstaden",
  start: { rum: "notplatsen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "notplatsen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar på Notplatsen med en ringande ton i öronen.", "Gitta: \"Pling! Där är du! Akta dig för trumpeterna, de blåser hårt.\""],
  intro: [
    "Portalen klingar som en jättelik gong – och du står på en gata full av färger och ljus.",
    "Det borde låta musik överallt här. Men det är tyst. Bara ett ilsket trumpetande hörs långt borta.",
    "En gitarr med glada ögon kommer studsande mot dig."
  ],
  farger: { g: "#3b2f5c", G: "#251d3d", l: "#5b4a8a", T: "#e48ac0", t: "#b0588f" },
  morker: 0.15, morkerTand: 0.04, morkerFarg: "40,20,80",
  flugFlagga: "punkSpelar",
  resa: { rum: "notplatsen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "replokalen", namn: "Replokalen", ledtrad: "En av buskarna på Notplatsen låter ihålig när man knackar på den. Bakom den repar någon." }
  ],
  musik: "rock",

  rum: {
    notplatsen: {
      namn: "Notplatsen",
      plats: [1, 2],
      skyltar: { "3,6": ["TONSTADEN", "Norrut: Stora torget.\nHär spelar alla – eller gjorde det i alla fall."] },
      dorrar: [{ x: 12, y: 7, till: { rum: "replokalen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTT::TTTTTTT",
        "T..............T",
        "T..b........b..T",
        "T......::......T",
        "T.....::::.....T",
        "T......::......T",
        "T..s...::......T",
        "T......::...q..T",
        "T.b....::....b.T",
        "T..............T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "portal", figur: "brevladaportal", x: 13, y: 4, om: "punkSpelar", till: { varld: "postkontoret", rum: "posthallen", x: 2, y: 2.4, riktning: "ner", namn: "Postkontoret" } },
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "mossmarken", rum: "lunden", x: 12, y: 2.4, riktning: "ner", namn: "Mossmarken (Sånglunden)" } },
        { typ: "npc", namn: "Gitarren Gitta", figur: "gitarr", anim: ["gitarr", "gitarr_2"], animFart: 40, x: 5, y: 5, prat: [
          { om: "punkSpelar", rader: ["Pling plong! Hör du? Hela staden spelar igen! Jag är så glad att mina strängar darrar."] },
          { om: "cellonBesegrad", rader: ["Du har Cellons stråke! Ge den till punkbandet Säkerhetsnålarna i Punkkvarteret, öster om torget."] },
          { rader: [
            "Pling! Hej! Jag är Gitta, en gitarr. Välkommen till Tonstaden!",
            "Cellon har förbjudit all glad musik. Han tycker bara om långsamma, sorgsna stycken.",
            "Rockbandet Åskvägg har tappat sina tre ackord, och punkbandet Säkerhetsnålarna har glömt sina toner.",
            "Och se upp för trumpeterna och trummorna. Cellon har gjort dem elaka! Vi gitarrer och basar är snälla, lova.",
            "Ett ackord trillade visst in i en buske här på Notplatsen. Slå på buskarna med käppen!"
          ] }
        ] },
        { typ: "sak", sak: "ackord_a", x: 13, y: 8, gomd: true, inte: "ackord_a", flagga: "hittatAckordA",
          text: ["Du hittade A-ackordet!", "Det klingar ljust och glatt. Rockbandet Åskvägg saknar det."] },
        { typ: "sak", sak: "hjarta", x: 2, y: 8, gomd: true, inte: "hjartaNotbuske", flagga: "hjartaNotbuske",
          text: ["Under busken låg en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "bagge", figur: "trumpet", jagar: true, fart: 0.42, x: 11, y: 3 }
      ]
    },

    storatorget: {
      namn: "Stora torget",
      plats: [1, 1],
      karta: [
        "TTTTTTT::TTTTTTT",
        "T..............T",
        "T..aaaaaaaaaa..T",
        "T..aXaaaaaaXa..T",
        "T..............T",
        "::::::::::::::::",
        "T..............T",
        "T..b........b..T",
        "T......::......T",
        "T......::......T",
        "TTTTTTT::TTTTTTT"
      ],
      saker: [
        { typ: "portal", figur: "skyltfonster", x: 14, y: 3, om: "punkSpelar", till: { varld: "leksaksaffaren", rum: "butiksgolvet", x: 2, y: 2.4, riktning: "ner", namn: "Leksaksaffären" } },
        { typ: "kista", x: 7.5, y: 2, flagga: "kistaTorget", innehall: "ackord_d",
          text: ["Du hittade D-ackordet!", "Det mullrar mjukt och tryggt. Rockbandet Åskvägg saknar det."] },
        { typ: "npc", namn: "Elbasen Basse", figur: "gitarr", byt: { n: "b", N: "B" }, x: 12, y: 6, prat: [
          { om: "rockKlar", rader: ["Doom doom! Åskvägg spelar igen! Nyckeln de gav dig passar Konserthuset, norrut. Där sitter Cellon."] },
          { rader: [
            "Doom doom. Jag är Basse, elbasen. Jag håller takten i stan.",
            "Västerut ligger Rockscenen, där bandet Åskvägg brukar spela. Österut ligger Punkkvarteret.",
            "Norrut står Konserthuset. Där har Cellon låst in sig. Bara rockbandet har en nyckel."
          ] }
        ] },
        { typ: "bagge", figur: "trumma", jagar: true, fart: 0.3, hp: 2, poang: 20, x: 4, y: 7 },
        { typ: "bagge", figur: "trumma", jagar: true, fart: 0.3, hp: 2, poang: 20, x: 11, y: 8 },
        { typ: "bagge", figur: "trumpet", jagar: true, fart: 0.42, x: 2, y: 4 }
      ]
    },

    rockscenen: {
      namn: "Rockscenen",
      plats: [0, 1],
      skyltar: { "2,8": ["ROCKSCENEN", "Ikväll: ÅSKVÄGG!\n(om de hittar sina ackord)"] },
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..XaaaaaaaaX..T",
        "T...aaaaaaaa...T",
        "T...aaaaaaaa...T",
        "T..............T",
        "T..............:",
        "T..b........b..T",
        "T..............T",
        "T.s....,.......T",
        "T..............T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "npc", namn: "Sångerskan Rocky-Rut", figur: "gumma", byt: { p: "k", P: "r" }, x: 7, y: 2, prat: [
          { om: "rockKlar", rader: ["YEAH! Åskvägg är tillbaka! Tack, vän. Nu ska Cellon få höra riktigt hög musik!"] },
          { omAlla: ["ackord_a", "ackord_d", "ackord_e"], rader: [
            "Är det... A, D och E? VÅRA ACKORD!",
            "*Rocky-Rut slår an alla tre. Högtalarna dånar och marken skakar.*",
            "Tack! Här, ta nyckeln till Konserthuset. Cellon har låst in sig där – sätt stopp för honom!"
          ], satt: "rockKlar", poang: 500, ger: "nyckel", gerText: ["Du fick nyckeln till Konserthuset!", "Den är formad som en klav."],
            ocksa: "hjarta", ocksaText: ["Bandet ger dig också en hjärtbehållare!", "Rock'n'roll ger kraft."], fest: true, festText: "Åskvägg spelar igen!" },
          { rader: [
            "Hej. Jag är Rocky-Rut, sångerska i Åskvägg. Det BÄSTA rockbandet i världen.",
            "Men vi kan inte spela! Cellon blåste bort våra tre ackord – A, D och E.",
            "Hittar du dem alla tre, så ger vi dig något fint. Kanske en nyckel..."
          ] }
        ] },
        { typ: "npc", namn: "Gitarristen Glimt", figur: "gitarr", byt: { n: "r", N: "R" }, x: 4, y: 3, prat: [
          { om: "rockKlar", rader: ["Riiiiff! Mina strängar har aldrig känts så bra!"] },
          { rader: ["Jag är elgitarren Glimt. Utan ackord kan jag bara spela... tystnad. Hemskt."] }
        ] },
        { typ: "npc", namn: "Trummisen Dunder", figur: "fiskare", byt: { y: "k", w: "r", t: "N" }, x: 11, y: 3, prat: [
          { rader: ["Jag är trummis. Fast inte en elak trumma, alltså! Jag spelar PÅ trummor.", "De elaka trummorna ute på gatan har Cellon förhäxat."] }
        ] },
        { typ: "blomma", x: 7, y: 8, flagga: "blomma_rockscenen" },
        { typ: "bagge", figur: "trumpet", jagar: true, fart: 0.42, x: 12, y: 8 }
      ]
    },

    punkkvarteret: {
      namn: "Punkkvarteret",
      plats: [2, 1],
      klang: { ordning: ["guld", "bla", "gron", "guld"], flagga: "punkToner", text: ["Tonerna smäller till som ett riktigt punkriff! En kista dundrar ner från ett tak."] },
      dorrText: ["Punkkällaren. Det står \"BARA FÖR COOLA\" på dörren. Den är låst."],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T..RRR....,....T",
        "T..HdH.........T",
        "T..............T",
        "T..aaaaaaaa....T",
        ":..aaaaaaaa....T",
        "T..aaaaaaaa....T",
        "T..............T",
        "T..b.......b...T",
        "T,.............T",
        "TTTTTTTTTTTTTTTT"
      ],
      saker: [
        { typ: "portal", figur: "cirkustalt", x: 13, y: 4, om: "punkSpelar", till: { varld: "cirkusen", rum: "entren", x: 2, y: 2.4, riktning: "ner", namn: "Cirkusen" } },
        { typ: "klangsten", farg: "guld", x: 12, y: 3 },
        { typ: "klangsten", farg: "bla", x: 13, y: 6 },
        { typ: "klangsten", farg: "gron", x: 9, y: 8 },
        { typ: "kista", x: 13, y: 8, om: "punkToner", flagga: "kistaPunk", innehall: "ackord_e",
          text: ["Du hittade E-ackordet!", "Det låter vasst och vilt. Rockbandet Åskvägg saknar det."] },
        { typ: "npc", namn: "Punk-Pia", figur: "gumma", byt: { p: "g", P: "k", w: "l" }, x: 6, y: 5, prat: [
          { om: "punkSpelar", rader: ["OI OI OI! Vi spelar och hela staden pogar! Du är hedersmedlem i Säkerhetsnålarna, okej?"] },
          { om: "strake", rader: [
            "Vänta... är det där CELLONS STRÅKE?!",
            "Ge hit! Med den här kan vi spela så snabbt att ingen cello i världen hinner med!",
            "*Punk-Pia drar stråken över sin elgitarr. Det skriker, det sjunger, det är det coolaste du har hört.*",
            "SÄKERHETSNÅLARNA ÄR TILLBAKA! Hela Tonstaden kan spela igen!"
          ], tar: "strake", satt: "punkSpelar", poang: 1500, ger: "skatt", gerText: ["Bandet ger dig sin kassakista!", "+500 poäng och en signerad säkerhetsnål."],
            fest: true, festText: "Hela Tonstaden spelar!" },
          { om: "punkToner", rader: [
            "Tonerna är tillbaka! Men Cellon har förbjudit punk i hela stan.",
            "Om någon kunde ta hans stråke... utan stråke kan han inte stoppa någonting."
          ] },
          { rader: [
            "Hej. Jag är Punk-Pia. Vi är Säkerhetsnålarna – det coolaste bandet i stan.",
            "Men vi har glömt våra toner! Cellon gav oss en sorgsen melodi i huvudet.",
            "Vår låt går så här: gul, blå, grön, gul. Knacka på sångstenarna i den ordningen, så kommer vi ihåg!"
          ] }
        ] },
        { typ: "npc", namn: "Elgitarren Elsa", figur: "gitarr", byt: { n: "p", N: "v" }, x: 4, y: 8, prat: [
          { rader: ["Zing! Jag är Elsa, elgitarr och punkare. Säkerhetsnålarna är bäst, alla vet det.", "Cellon sitter i Konserthuset, norr om torget. Han är stor, men han ser inte vart han rusar."] }
        ] },
        { typ: "blomma", x: 1, y: 9, flagga: "blomma_punkkvarteret" },
        { typ: "bagge", figur: "trumpet", jagar: true, fart: 0.42, x: 13, y: 1 },
        { typ: "bagge", figur: "trumma", jagar: true, fart: 0.3, hp: 2, poang: 20, x: 2, y: 3 }
      ]
    },

    konserthuset: {
      namn: "Konserthuset",
      plats: [1, 0],
      las: {
        flagga: "konserthusLas",
        lastText: ["Konserthusets port är låst. Nyckelhålet är format som en klav."],
        oppnaText: ["Klavnyckeln passar! Porten glider upp med ett långt, sorgset ackord."]
      },
      dorrar: [{ x: [7, 8], y: 3, till: { rum: "orkestersalen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "TTTTTTTTTTTTTTTT",
        "T.WWWWWWWWWWWW.T",
        "T.WWWWWWWWWWWW.T",
        "T.WWWWWLLWWWWW.T",
        "T......::......T",
        "T.X....::....X.T",
        "T......::......T",
        "T..b...::...b..T",
        "T......::......T",
        "T......::......T",
        "TTTTTTT::TTTTTTT"
      ],
      saker: [
        { typ: "npc", namn: "Lilla ukulelen Uffe", figur: "gitarr", byt: { n: "y", N: "Y" }, x: 11, y: 6, prat: [
          { om: "cellonBesegrad", rader: ["Plink! Cellon sprang iväg utan sin stråke! Nu kan ingen förbjuda musik längre."] },
          { rader: [
            "Plink! Jag är Uffe, en liten ukulele. Jag vågar inte gå in där...",
            "Cellon rusar fram som ett tåg. Men om han krockar med en vägg eller en pelare blir han yr.",
            "Då kan man nappa åt sig hans stråke, bit för bit!"
          ] }
        ] },
        { typ: "bagge", figur: "trumpet", jagar: true, fart: 0.42, x: 3, y: 8 },
        { typ: "bagge", figur: "trumma", jagar: true, fart: 0.3, hp: 2, poang: 20, x: 12, y: 8 }
      ]
    },

    orkestersalen: {
      namn: "Orkestersalen",
      inne: true,
      morker: 0.2,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPXPPPPPPPPXPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "konserthuset", x: 7.5, y: 4.4, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "troll", figur: "cello", namn: "Cellon", x: 7, y: 3, hp: 3, flagga: "cellonBesegrad", inte: "cellonBesegrad",
          hjalpare: { namn: "Gitarren Gitta", figur: "gitarr", kast: "snacka" },
          halsning: [
            "Mmmmmmmm... Vem stör min sorgsna konsert?",
            "Jag är Cellon. All glad musik är förbjuden! Bara långsamma, sorgsna toner får spelas här.",
            "Försvinn – annars spelar jag dig ett sorgestycke som du aldrig glömmer!"
          ],
          igen: ["Mmmmm... Du igen? Då spelar jag ett ÄNNU sorgligare stycke!"],
          slut: [
            "Cellon snurrar runt, yr som en snurra – och du nappar åt dig hans stråke!",
            "\"Min stråke! Utan den kan jag inte spela ett enda sorgset stycke!\"",
            "Cellon tultar iväg och muttrar. Ge stråken till det coolaste bandet i stan!"
          ] },
        { typ: "sak", sak: "strake", x: 7.5, y: 5, om: "cellonBesegrad", inte: "tagitStrake", flagga: "tagitStrake",
          text: ["Du har Cellons stråke!", "Det coolaste punkbandet i stan skulle nog älska den. Säkerhetsnålarna i Punkkvarteret?"] }
      ]
    },

    replokalen: {
      namn: "Replokalen",
      inne: true,
      morker: 0.25,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPaaaaPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WPXPPPPPPPPPPXPW",
        "WPPPPPPPPPPPPPPW",
        "WPPPPPPPPPPPPPPW",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "notplatsen", x: 12, y: 8.3, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "fackla", x: 14, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3.5, flagga: "kistaReplokal", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den slår i takt, som en basdrum."] },
        { typ: "npc", namn: "Garagebandet Grus", figur: "fiskare", byt: { y: "p", w: "k", t: "g" }, x: 11, y: 6, prat: [
          { rader: ["Psst! Det här är vår hemliga replokal. Ingen vet om den, inte ens Cellon.", "Ta kistan, vi spelar ändå bara på en sträng."] }
        ] },
        { typ: "guld", x: 3, y: 8, varde: 50, flagga: "repGuld1", figur: "ackord" },
        { typ: "guld", x: 12, y: 8, varde: 50, flagga: "repGuld2", figur: "ackord" }
      ]
    }
  }
};
