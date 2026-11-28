// Underjorden – den femte och sista världen. En trappa öppnar sig i
// Ljusets tempel när alla fyra världarna lyser igen.
//
// Djupt här nere bultar Mörkerhjärtat, som har sugit ljuset ur världarna en
// efter en. Redskapen hittas i en kedja: bomber (Eldgången) → eldstenar
// (Kristallgrottan) → isstenar (Eldgången) → bumerang (Lavasjön) →
// Djupnyckeln (Kristallgrottan) → Hjärtkammaren.
//
// Nya tecken:
//   F  lava (stelnar av isstenar)   C  glödande kristall   Z  stenblock (bomber)
// Nya saker:
//   slutboss   Mörkerhjärtat (se motor.js)
//   rusning    sten som startar bossrusningen: { bossar: [ ... ] }
// "golv" bestämmer vilken mark som ligger under stenar och block.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.underjorden = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "bomber", text: "I Eldgången (västerut) står en kista med bomber." },
    { inte: "eldsten", text: "Spräng stenblocket i Trappsalens östra gång med en bomb (välj bomber på B). I Kristallgrottan: spräng ett block i pelaren." },
    { inte: "issten", text: "I Eldgången: tänd de fyra lyktorna på ön med eldstenar – välj eldstenar på B och skjut över lavan." },
    { inte: "bumerang", text: "I Lavasjön (söder om Eldgången): skjut isstenar på lavan rakt nedanför ingången, så stelnar den och du kan gå ut till ön." },
    { inte: "djupnyckelTagen", text: "I Kristallgrottan: kasta bumerangen över kristallerna för att hämta nyckeln." },
    { inte: "slutBesegrad", text: "Öppna porten i Trappsalens norra vägg. Mörkerhjärtat: tänd lyktorna med eldstenar, skjut på ögat – och spräng det sedan med en bomb." },
    { text: "Du har räddat alla världar! Prova bossrusningen i Ekohallen, eller Nytt spel+ från startskärmen." }
  ],
  namn: "Underjorden",
  start: { rum: "trappsalen", x: 7.5, y: 3.6, riktning: "ner" },
  vakna: { rum: "trappsalen", x: 7.5, y: 3.6, riktning: "ner" },
  vaknaText: ["Du vaknar på det kalla stengolvet.", "Mull: \"Sakta i backarna, du. Här nere får man ta det lugnt.\""],
  resa: { rum: "trappsalen", x: 7.5, y: 3.6 },
  hemligheter: [
    { rum: "glodnastet", namn: "Glödnästet", ledtrad: "I Lavasjöns sydöstra hörn har ett förkolnat taggsnår överlevt lavan." }
  ],
  intro: [
    "Trappan leder djupt, djupt ner i marken. Luften blir varm och det luktar svavel.",
    "Här nere glöder lava och kristaller. Och någonstans långt borta slår något – dunk... dunk... som ett enormt hjärta.",
    "En liten mullvad med glasögon blinkar mot dig."
  ],
  golv: "u",
  morker: 0.82, morkerTand: 0.45, morkerFarg: "12,4,6",
  flugFlagga: "slutBesegrad",
  musik: "grotta",

  rum: {
    trappsalen: {
      namn: "Trappsalen",
      plats: [1, 1],
      inne: true,
      karta: [
        "VVVVVVVLLVVVVVVV",
        "VuuzuuuuuuuuzuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuCuuuuuuCuuuV",
        "uuuuuuuuuuuuuuZu",
        "VuuuCuuuuuuCuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuzuuuuuuuuuuzuV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVuuVVVVVVV"
      ],
      las: {
        flagga: "hjartportOppen",
        lastText: ["En tung port med ett djupt nyckelhål. Bakom den bultar något: dunk... dunk..."],
        oppnaText: ["Djupnyckeln vrids om med ett skrapande ljud. Porten till Hjärtkammaren glider upp..."]
      },
      saker: [
        { typ: "portal", figur: "trappa", x: 7.5, y: 2, till: { varld: "mossmarken", rum: "templet", x: 7.5, y: 8.4, riktning: "ner" } },
        { typ: "npc", namn: "Mull", figur: "mullvad", x: 4, y: 2, prat: [
          { om: "slutBesegrad", rader: [
            "Det slutade bulta! Hör du hur tyst det är? Skönt tyst.",
            "Tack, vandrare. Nu kan jag gräva i lugn och ro igen."
          ] },
          { om: "hjartportOppen", rader: ["Porten är öppen... Mörkerhjärtat väntar därinne. Var försiktig – och använd allt du har lärt dig."] },
          { om: "bumerang", rader: [
            "En bumerang! Den flyger över lava och kristaller och kommer tillbaka.",
            "I Kristallgrottan ligger Djupnyckeln inspärrad bland kristallerna. Kanske kan bumerangen hämta den?"
          ] },
          { om: "issten", rader: ["Isstenar! Med dem kan du få lavan att stelna. I Lavasjön, söder om Eldgången, ligger något på en ö."] },
          { om: "eldsten", rader: ["Eldstenar! Lyktorna på ön i Eldgången har varit släckta i hundra år. Kanske kan du tända dem på avstånd?"] },
          { om: "bomber", rader: ["Bomber! Bra. Stenblocket österut har legat där sedan jordskalvet. Spräng det, så kommer du till Kristallgrottan."] },
          { rader: [
            "Oj! En ljusvarelse, här nere? Jag heter Mull. Jag gräver.",
            "Hör du dunkandet? Det är Mörkerhjärtat. Det har sugit ljuset ur världarna där uppe, en efter en – kristallen, månen, våren, fyren.",
            "Men du har tänt allt igen, och nu är hjärtat argt och svagt. Det sitter bakom den låsta porten i norr.",
            "För att komma dit behöver du en del redskap. Börja i Eldgången, västerut. Där ligger en kista som jag aldrig vågat öppna."
          ] }
        ] }
      ]
    },

    eldgangen: {
      namn: "Eldgången",
      plats: [0, 1],
      inne: true,
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuFFFFFFuuuuuuuV",
        "VuFuuuuFuuzuuuuV",
        "VuFuuuuFuuuuuuuV",
        "VuFuuuuFuuuuuuuu",
        "VuFuuuuFuuuuuuuV",
        "VuFFFFFFuuuzuuuV",
        "VuuuuuuuuuuuuuuV",
        "VzuuuuuuuuuuuzuV",
        "VVVVVVVuuVVVVVVV"
      ],
      facklor: { flagga: "eldRing", text: ["Alla fyra lyktorna på ön brinner! Bredvid dig spricker golvet upp och en kista stiger fram."] },
      saker: [
        { typ: "kista", x: 11, y: 8.6, flagga: "kistaBomber", innehall: "bomber",
          text: ["Du hittade bomber!", "Lägg dem på B (sakskärmen eller V) och tryck B för att lägga en. Spring undan!"] },
        { typ: "fackla", x: 3, y: 3 },
        { typ: "fackla", x: 6, y: 3 },
        { typ: "fackla", x: 3, y: 6 },
        { typ: "fackla", x: 6, y: 6 },
        { typ: "kista", x: 12, y: 4, om: "eldRing", flagga: "kistaIssten", innehall: "issten",
          text: ["Du hittade isstenar!", "Till slangbellan. De får lava att stelna och vatten att frysa."] },
        { typ: "fladdermus", x: 12, y: 2 }
      ]
    },

    kristallgrottan: {
      namn: "Kristallgrottan",
      plats: [2, 1],
      inne: true,
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuVVuuZuuuV",
        "VuCCCuuVVuuZuuuV",
        "VuCuCuuVVuuZuuuV",
        "VuCCCuuuuuuZuuuV",
        "uuuuuuuuuuuZuuuV",
        "VuuuuuuVVuuZuuuV",
        "VuzuuuuVVuuZuuuV",
        "VuuuuuuVVuuZuuzV",
        "VuuuuuuVVuuZuuuV",
        "VVVVVVVVVVVVVVVV"
      ],
      saker: [
        { typ: "sak", sak: "nyckel", x: 3, y: 3, inte: "djupnyckelTagen", flagga: "djupnyckelTagen",
          text: ["Du fick Djupnyckeln!", "Den är svart som natten och varm att hålla i. Den passar porten i Trappsalen."] },
        { typ: "kista", x: 13, y: 5, flagga: "kistaEldsten", innehall: "eldsten",
          text: ["Du hittade eldstenar!", "Till slangbellan. De tänder lyktor på avstånd och bränner buskar."] },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_kristall" },
        { typ: "fladdermus", x: 4, y: 7 }
      ]
    },

    lavasjon: {
      namn: "Lavasjön",
      plats: [0, 2],
      inne: true,
      karta: [
        "VVVVVVVuuVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuuFFFFFFFFFFuuV",
        "VuFFFFFFFFFFFFuV",
        "VuFFFFuuuFFFFFuV",
        "VuFFFFuuuFFFFFuV",
        "VuFFFFuuuFFFFFuV",
        "VuFFFFFFFFFFFFuV",
        "VuuFFFFFFFFFFuuV",
        "VzuuuuuuuuuuuujV",
        "VVVVVVVVVVVVVVVV"
      ],
      dorrar: [{ x: 14, y: 9, till: { rum: "glodnastet", x: 7.5, y: 8.4, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7, y: 5, flagga: "kistaBumerang", innehall: "bumerang",
          text: ["Du hittade en bumerang!", "Lägg den på B. Den flyger över lava och kristaller, hämtar saker och kommer tillbaka."] },
        { typ: "blomma", x: 8, y: 6, flagga: "blomma_lava" },
        { typ: "npc", namn: "Glödmasken Gnista", figur: "snigel", byt: { P: "o", p: "r", s: "y", S: "o" }, x: 11, y: 9, prat: [
          { om: "kistaBumerang", rader: ["Fsss! Du gick på lavan! Eller... på stelnad lava. Lika imponerande."] },
          { rader: ["Fsss... Jag är Gnista. Jag simmar i lavan, men du skulle nog bränna fötterna.", "Om lavan bara kunde stelna lite..."] }
        ] }
      ]
    },

    glodnastet: {
      namn: "Glödnästet",
      inne: true,
      morker: 0.7,
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "VuFFFFFFFFFFFFuV",
        "VuFFFFFFFFFFFFuV",
        "VuFFFFFuuFFFFFuV",
        "VuFFFFFuuFFFFFuV",
        "VuFFFFFFFFFFFFuV",
        "VuFFFFFFFFFFFFuV",
        "VuuuuuuuuuuuuuuV",
        "VuzuuuuuuuuuuzuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "lavasjon", x: 14, y: 7.9, riktning: "ner" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 4.5, flagga: "kistaGlodnast", innehall: "skatt",
          text: ["Du hittade en skatt!", "Glödande ädelstenar, varma som kol. +500 poäng!"] }
      ]
    },

    ekohallen: {
      namn: "Ekohallen",
      plats: [1, 2],
      inne: true,
      karta: [
        "VVVVVVVuuVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "Vuu#uuuuuuuu#uuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "Vuuuuuu#uuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuzuuuuuuuuuusuV",
        "VVVVVVVVVVVVVVVV"
      ],
      skyltar: { "13,9": ["En ristning i stenväggen:", "\"Sjung för stenarna i Sånglunden:\nsol, sjö, sol, mossa, mossa.\""] },
      saker: [
        { typ: "fackla", x: 2, y: 4, tand: true },
        { typ: "fackla", x: 13, y: 4, tand: true },
        { typ: "fackla", x: 2, y: 8, tand: true },
        { typ: "fackla", x: 13, y: 8, tand: true },
        { typ: "blomma", x: 4, y: 9, flagga: "blomma_eko" },
        { typ: "rusning", x: 7.5, y: 8.5,
          text: ["En stor ekosten. Alla bossarnas röster viskar ur den på en gång...", "Möt dem alla i rad, med tidtagning: trollet, Nattskuggan, Kung Klo och Frostörnen."],
          bossar: [
            { typ: "troll", namn: "Trollet", x: 7, y: 3.5, hp: 4, fart: 1.25 },
            { typ: "skugga", namn: "Nattskuggan", x: 7, y: 3.5, hp: 4, fart: 1.35 },
            { typ: "troll", figur: "krabba_stor", namn: "Kung Klo", x: 7, y: 3.5, hp: 4, fart: 1.25 },
            { typ: "orn", namn: "Frostörnen", x: 7, y: 3, hp: 4, fart: 1.2, pinnar: [[3, 2], [12, 2], [7, 6]] }
          ] }
      ]
    },

    hjartkammaren: {
      namn: "Hjärtkammaren",
      plats: [1, 0],
      inne: true,
      morker: 0.8,
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VFFFFuuuuuuFFFFV",
        "VFuFFuuuuuuFFuFV",
        "VFFFFuuuuuuFFFFV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VuuuuuuuuuuuuuuV",
        "VFFFFuuuuuuFFFFV",
        "VFuFFuuuuuuFFuFV",
        "VFFFFuuuuuuFFFFV",
        "VVVVVVVuuVVVVVVV"
      ],
      saker: [
        { typ: "fackla", x: 2, y: 2 },
        { typ: "fackla", x: 13, y: 2 },
        { typ: "fackla", x: 2, y: 8 },
        { typ: "fackla", x: 13, y: 8 },
        { typ: "slutboss", namn: "Mörkerhjärtat", x: 7, y: 4, hp: 6, flagga: "slutBesegrad", inte: "slutBesegrad",
          hjalpare: { namn: "Mull", figur: "mullvad", kast: "glodsten" },
          halsning: [
            "DUNK... DUNK... Så du är den som har tänt alla ljusen.",
            "Kristallen. Månen. Våren. Fyren. Allt det jag åt upp, har du gett tillbaka.",
            "Men här nere når inget ljus. Här är jag starkast. DUNK!"
          ],
          slut: [
            "Mörkerhjärtat spricker med ett ljud som tusen kristaller...",
            "Ur skärvorna stiger små ljuspunkter – allt ljus det har slukat genom åren. De svävar uppåt, mot världarna.",
            "Dunkandet tystnar. Underjorden fylls av ett mjukt, varmt sken.",
            "Du har räddat alla fem världarna!"
          ],
          eftertexter: [
            "– MOSSMARK –",
            "Tack till Ylva, Ruva, Bo och Kväk i Mossmarken.",
            "Tack till Tindra, Mor Vide, Tove, Lill-Måns, Sölve och Hedda i Skymningsskogen.",
            "Tack till Snöfrid, Frosse och snöugglan Pälle på Frostfjället.",
            "Tack till Moster Tång, Lilla Våg, måsen Stig, sköldpaddan Tor och eremitkrabban Elof på Solkusten.",
            "Tack till Mull och Gnista i Underjorden.",
            "Och trollet, Nattskuggan, Kung Klo och Frostörnen – som alla blev lite snällare till slut.",
            "Men mest av allt: tack till dig, som spelade hela vägen hit.",
            "(I startskärmen kan du nu börja ett Nytt spel+ med alla dina hjärtan – men starkare monster.)"
          ],
          slutBanner: "SLUT – tack för att du spelade Mossmark!" }
      ]
    }
  }
};
