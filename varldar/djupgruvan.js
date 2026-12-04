// Djupgruvan – under brunnen i Gläntan (Mossmarken).
//
// Gruvgångarna ser likadana ut. Väljer man fel kommer man tillbaka till
// ingången ("vilseRum"). Rätt väg: följ rälsen – och där den har rasat, följ
// det svala draget från havet. Längst in ligger Pärlstranden, där sjöstjärnan
// Stella låter en välja något fantastiskt – till exempel en resa till månen.
//
// Nya tecken:
//   - | +  räls (vågrät, lodrät, korsning)
//   o  månens yta    c  krater    k  rymd (stjärnhimmel)
// Nya saker:
//   brunn    en brunn eller stege: { till, text }
//   guld     guld att plocka: { varde, flagga (en gång), figur, text }
// Rum kan ha "utgangar" (vart varje kant leder), "labyrint", "drag" (svalt drag
// åt ett håll) och "jorden" ([x, y] där jorden syns på himlen).

window.VARLDAR = window.VARLDAR || {};

VARLDAR.djupgruvan = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inteRum: "parlstranden", text: "Följ rälsen i gruvgångarna: upp, höger, ner. Där rälsen tar slut – följ det svala draget åt vänster." },
    { text: "Prata med Stella på Pärlstranden – hon har fantastiska gåvor, och en resa till månen." }
  ],
  namn: "Djupgruvan",
  start: { rum: "gruvingangen", x: 7.5, y: 6.4, riktning: "ner" },
  vakna: { rum: "gruvingangen", x: 7.5, y: 6.4, riktning: "ner" },
  vaknaText: ["Du vaknar vid gruvans ingång.", "Grus: \"Hoppsan! Ta det lugnt där inne i gångarna.\""],
  resa: { rum: "parlstranden", x: 7.5, y: 4.4, namn: "Pärlstranden", krav: "parlstranden" },
  vilseRum: "gruvingangen",
  golv: "u",
  morker: 0.6,
  musik: "grotta",

  rum: {
    gruvingangen: {
      namn: "Gruvans ingång",
      inne: true,
      utgangar: { upp: "gruva1", ner: "gruva1", vanster: "gruva1", hoger: "gruva1" },
      karta: [
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVuuuuuuuuuuVVV",
        "VVVuuuuuuuuuuVVV",
        "uuuuuuuuuuuuuuuu",
        "VVVuuuuuuuuuuVVV",
        "VVVuuuuuuuuuuVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV"
      ],
      saker: [
        { typ: "brunn", figur: "stege", x: 7.5, y: 4, till: { varld: "mossmarken", rum: "glantan", x: 10, y: 3.3, riktning: "ner" },
          text: ["Stegen leder upp till brunnen i Gläntan.", "Du klättrar upp mot dagsljuset..."] },
        { typ: "fackla", x: 4, y: 3, tand: true },
        { typ: "fackla", x: 11, y: 7, tand: true },
        { typ: "npc", namn: "Gruvgubben Grus", figur: "fiskare", byt: { y: "E", w: "o", t: "N" }, x: 4, y: 6, prat: [
          { om: "kistaManen", rader: ["Du har varit på MÅNEN? Och jag som tyckte att gruvan var långt bort!"] },
          { rader: [
            "Nämen, en besökare i min gamla gruva! Jag heter Grus.",
            "Gångarna här nere ser likadana ut. Går man fel hamnar man här igen.",
            "Mitt råd: följ rälsen! Där vagnarna rullade, där går vägen.",
            "Men längst in har rälsen rasat. Där får du känna efter det svala draget – det kommer från havet.",
            "Och vid havet, sägs det, bor någon som kan uppfylla önskningar..."
          ] }
        ] }
      ]
    },

    gruva1: {
      namn: "Gruvgångarna",
      labyrint: true,
      inne: true,
      utgangar: { upp: "gruva2", ner: "gruvingangen", vanster: "gruvingangen", hoger: "gruvingangen" },
      karta: [
        "VVVVVVV|uVVVVVVV",
        "VVVVVVV|uVVVVVVV",
        "VVVVVVV|uVVVVVVV",
        "VVVuuuu|uuuuuVVV",
        "VVVuuuu|uuuuuVVV",
        "uuuuuuu+uuuuuuuu",
        "VVVuuuuuuuuuuVVV",
        "VVVuuuuuuuuuuVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV"
      ],
      saker: [
        { typ: "fackla", x: 4, y: 3, tand: true },
        { typ: "fackla", x: 11, y: 7, tand: true }
      ]
    },

    gruva2: {
      namn: "Gruvgångarna",
      labyrint: true,
      inne: true,
      utgangar: { upp: "gruvingangen", ner: "gruvingangen", vanster: "gruvingangen", hoger: "gruva3" },
      karta: [
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVuuuuuuuuuuVVV",
        "VVVuuuuuuuuuuVVV",
        "uuuuuuu+--------",
        "VVVuuuuuuuuuuVVV",
        "VVVuuuuuuuuuuVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV"
      ],
      saker: [
        { typ: "fackla", x: 4, y: 3, tand: true },
        { typ: "fackla", x: 11, y: 7, tand: true }
      ]
    },

    gruva3: {
      namn: "Gruvgångarna",
      labyrint: true,
      inne: true,
      utgangar: { upp: "gruvingangen", ner: "gruva4", vanster: "gruvingangen", hoger: "gruvingangen" },
      karta: [
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVuuuuuuuuuuVVV",
        "VVVuuuuuuuuuuVVV",
        "uuuuuuu+uuuuuuuu",
        "VVVuuuu|uuuuuVVV",
        "VVVuuuu|uuuuuVVV",
        "VVVVVVV|uVVVVVVV",
        "VVVVVVV|uVVVVVVV",
        "VVVVVVV|uVVVVVVV"
      ],
      saker: [
        { typ: "fackla", x: 4, y: 3, tand: true },
        { typ: "fackla", x: 11, y: 7, tand: true }
      ]
    },

    gruva4: {
      namn: "Gruvgångarna",
      labyrint: true,
      inne: true,
      drag: "vanster",
      utgangar: { upp: "gruvingangen", ner: "gruvingangen", vanster: "parlstranden", hoger: "gruvingangen" },
      karta: [
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVuuuu|uuuuuVVV",
        "VVVuuuuuuuuuuVVV",
        "uuuuuuuuuu-u-uuu",
        "VVVuuuuuuuuuuVVV",
        "VVVuuuuuuuuuuVVV",
        "VVVVVVVu|VVVVVVV",
        "VVVVVVVuuVVVVVVV",
        "VVVVVVVuuVVVVVVV"
      ],
      saker: [
        { typ: "fackla", x: 4, y: 3, tand: true },
        { typ: "fackla", x: 11, y: 7, tand: true }
      ]
    },

    parlstranden: {
      namn: "Pärlstranden",
      golv: ".",
      morker: 0.1, morkerFarg: "110,40,80",
      musik: "sol",
      flugor: true,
      utgangar: { hoger: "gruva4" },
      karta: [
        "YYYYYYYYYYYYYYYY",
        "Y,..SSSSSSS..,.Y",
        "Y..SSSSSSSSSS..Y",
        "Y.SSSSSSSSSSSS.Y",
        "YSSSSSSSSSSSSSSY",
        "SSSSSSSSSSSSSSSS",
        "SSSSSSSSSSSSSSSY",
        "~~SSSSSSSSSSSS~~",
        "~~~~SSSSSSSS~~~~",
        "~~~~~~vvvv~~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "mossmarken", rum: "glantan", x: 10, y: 3.3, riktning: "ner", namn: "Mossmarken (Gläntan)" } },
        { typ: "portal", figur: "fossilportal", x: 13, y: 2, till: { varld: "dinosauriedalen", rum: "ormbunksdalen", x: 2, y: 2.4, riktning: "ner", namn: "Dinosauriedalen" } },
        { typ: "npc", namn: "Sjöstjärnan Stella", figur: "sjostjarna", x: 7.5, y: 7, prat: [
          { meny: "stella", om: "stellaHalsat", rader: ["Välkommen tillbaka till Pärlstranden! Vad önskar du dig idag?"] },
          { meny: "stella", satt: "stellaHalsat", rader: [
            "Oj, en vandrare! Ingen har hittat hit genom gruvan på tusen år.",
            "Jag är Stella. Den som hittar Pärlstranden får önska sig något – och jag har några riktigt fantastiska saker.",
            "Vill du kanske göra en resa ända till månen? Där ligger guld och stjärndamm överallt!"
          ] }
        ] },
        { typ: "guld", x: 3, y: 2, varde: 50, flagga: "parlaStrand1", figur: "parla" },
        { typ: "guld", x: 12, y: 3, varde: 50, flagga: "parlaStrand2", figur: "parla" }
      ]
    },

    manytan: {
      namn: "Månen",
      inne: true,
      morker: 0.22, morkerFarg: "10,10,40",
      musik: "tempel",
      jorden: [12.5, 1.2],
      utgangar: { hoger: "manbaksidan" },
      karta: [
        "kkkkkkkkkkkkkkkk",
        "kkkkkkkkkkkkkkkk",
        "kooooooooooooook",
        "koooocoooooocook",
        "kooooooooooooook",
        "koooooooocoooooo",
        "kooocooooooooook",
        "kooooooooocooook",
        "kooooooooooooook",
        "kkoooooooooookkk",
        "kkkkkkkkkkkkkkkk"
      ],
      saker: [
        { typ: "portal", figur: "raket", x: 2, y: 2.4, till: { rum: "parlstranden", x: 7.5, y: 5.4, riktning: "ner", namn: "Pärlstranden (raketen hem)" } },
        { typ: "npc", namn: "Månharen Luna", figur: "igelkott", byt: { N: "L", n: "w", s: "P" }, x: 6, y: 4, prat: [
          { om: "kistaManen", rader: ["Du hittade Månstenen! Den har jag letat efter i tusen år. Behåll den – du förtjänar den."] },
          { rader: [
            "Välkommen till månen! Jag heter Luna. Här uppe är det tyst och lugnt.",
            "Plocka allt guld du ser – och på månens baksida, österut, ligger den stora Månstenen.",
            "Stjärndammet växer tillbaka varje gång du kommer hit."
          ] }
        ] },
        { typ: "guld", x: 4, y: 2, varde: 150, flagga: "manGuldA0" },
        { typ: "guld", x: 10, y: 2, varde: 150, flagga: "manGuldA1" },
        { typ: "guld", x: 13, y: 4, varde: 150, flagga: "manGuldA2" },
        { typ: "guld", x: 2, y: 6, varde: 150, flagga: "manGuldA3" },
        { typ: "guld", x: 8, y: 7, varde: 150, flagga: "manGuldA4" },
        { typ: "guld", x: 12, y: 8, varde: 150, flagga: "manGuldA5" },
        { typ: "guld", x: 5, y: 8, varde: 150, flagga: "manGuldA6" },
        { typ: "guld", x: 7, y: 3, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 11, y: 5, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 3, y: 4, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 9, y: 8, varde: 20, figur: "stjarndamm" }
      ]
    },

    manbaksidan: {
      namn: "Månens baksida",
      inne: true,
      morker: 0.3, morkerFarg: "10,10,40",
      musik: "tempel",
      jorden: [3, 1.2],
      utgangar: { vanster: "manytan" },
      karta: [
        "kkkkkkkkkkkkkkkk",
        "kkkkkkkkkkkkkkkk",
        "kooooooooooooook",
        "koocooooooooocok",
        "kooooooocooooook",
        "oooooooooooooook",
        "kooocooooooooock",
        "kooooooooocooook",
        "koooocoooooooook",
        "kkkoooooooooookk",
        "kkkkkkkkkkkkkkkk"
      ],
      saker: [
        { typ: "portal", x: 14, y: 4, vaken: true, till: { varld: "rymdbasen", rum: "landning", x: 2, y: 2.4, riktning: "ner", namn: "Rymdbasen" } },
        { typ: "guld", x: 12, y: 5, varde: 1000, flagga: "kistaManen", figur: "mansten",
          text: ["Du hittade Månstenen!", "Den lyser som tusen fullmånar. +1000 poäng!"] },
        { typ: "guld", x: 2, y: 2, varde: 150, flagga: "manGuldB0" },
        { typ: "guld", x: 6, y: 3, varde: 150, flagga: "manGuldB1" },
        { typ: "guld", x: 10, y: 2, varde: 150, flagga: "manGuldB2" },
        { typ: "guld", x: 13, y: 6, varde: 150, flagga: "manGuldB3" },
        { typ: "guld", x: 3, y: 7, varde: 150, flagga: "manGuldB4" },
        { typ: "guld", x: 8, y: 6, varde: 150, flagga: "manGuldB5" },
        { typ: "guld", x: 11, y: 8, varde: 150, flagga: "manGuldB6" },
        { typ: "guld", x: 6, y: 8, varde: 150, flagga: "manGuldB7" },
        { typ: "guld", x: 4, y: 5, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 9, y: 4, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 12, y: 3, varde: 20, figur: "stjarndamm" },
        { typ: "guld", x: 7, y: 7, varde: 20, figur: "stjarndamm" }
      ]
    }
  }
};
