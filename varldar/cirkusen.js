// Cirkusen – bakom cirkustältet i Punkkvarteret (Tonstaden), när punkbandet spelar.
//
// Trollkarlen Hokus har trollat in tre artister i sina trollerilådor. Rädda lejonet Leo,
// sjöelefanten Selma och clownen Bubbel, så öppnas vägen till Stora manegen.
//
// Nya saker:
//   Rutor: { = cirkustältets randiga vägg.
//   Trollkarlen är en "haxa" med kopior: 2 – varje gång han dyker upp gör han två kopior av
//   sig själv. Bara den riktiga har en skugga, och honom kan man slå när som helst.
//   Slår man en kopia försvinner alla och han flyttar sig.
// Elaka: busiga apor och studsande jongleringsbollar. Snälla: akrobater, en björn och clowner.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.cirkusen = {
  ledtradar: [
    { inte: "leoFri", text: "Vid Djurvagnarna (väster om Cirkusentrén): knuffa lådan åt höger, upp på plattan." },
    { inte: "selmaFri", text: "På Skjutbanan (öster om Cirkusentrén): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "vagnLas", text: "Uppe i Lindansartornet (väster om Manegen) finns en kista med en nyckel. Den passar dörren i Manegens östra vägg." },
    { inte: "bubbelFri", text: "Bakom den låsta dörren vid Manegen står Trollerivagnen. Prata med clownen Bubbel!" },
    { inte: "hokusBesegrad", text: "Trollkarlen gör kopior av sig själv. Bara den riktiga har en skugga – slå honom!" },
    { text: "Cirkusen är glad igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Cirkusen",
  start: { rum: "entren", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "entren", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar i det mjuka sågspånet.", "Bruno: \"Brumm! Där är du. Akta dig för aporna – de busar!\""],
  intro: [
    "Du kliver in i cirkustältet – och allt glittrar av lampor och färger!",
    "Musiken spelar, men manegen är tom. Artisterna är borta.",
    "En röst ekar under tältduken: \"Mina damer och herrar... nu ska NI få se ett trick!\""
  ],
  farger: { T: "#e6c98f", t: "#c9a46a" },
  flugFlagga: "hokusBesegrad",
  resa: { rum: "entren", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "clownforradet", namn: "Clownernas förråd", ledtrad: "I Cirkusentréns södra vägg finns en sprucken bit. Skjut på den!" }
  ],
  musik: "cirkus",
  golv: "S",

  rum: {
    entren: {
      namn: "Cirkusentrén",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "clownforradet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "{{{{{{{SS{{{{{{{",
        "{SSSSSSSSSSSSSS{",
        "{SSSSSSSSSSSSSS{",
        "{SS^SSSSSSSS^SS{",
        "{SSSSSSSSSSSSSS{",
        "SSSSSSSSSSSSSSSS",
        "{SSSSSSSSSSSSSS{",
        "{SS^SSSSSSSS^SS{",
        "{SSSSSSSSSSSSSS{",
        "{SSSSSSSSSSSSSS{",
        "{{{{{{{{{{{{K{{{"
      ],
      saker: [
        { typ: "portal", figur: "cirkustalt", x: 2, y: 1, vaken: true, till: { varld: "tonstaden", rum: "punkkvarteret", x: 11.5, y: 4.4, riktning: "vanster", namn: "Tonstaden (Punkkvarteret)" } },
        { typ: "npc", namn: "Björnen Bruno", figur: "bjorn", x: 5, y: 2, prat: [
          { om: "hokusBesegrad", rader: ["Brumm! Ikväll blir det föreställning igen! Jag ska dansa på boll!"] },
          { rader: [
            "Brumm! Hej! Jag är Bruno, cirkusens dansande björn.",
            "Trollkarlen Hokus har trollat bort tre artister: lejonet Leo, sjöelefanten Selma och clownen Bubbel.",
            "Leo sitter i en djurvagn i väster och Selma på Skjutbanan i öster.",
            "Bubbel? Hokus låste in honom i sin egen trollerivagn!"
          ] }
        ] },
        { typ: "npc", namn: "Akrobaten Ada", figur: "akrobat", x: 11, y: 7, prat: [
          { om: "hokusBesegrad", rader: ["Hoppsan! Titta, jag kan gå på händerna igen!"] },
          { rader: [
            "Hoppsan! Jag är Ada, akrobat.",
            "Hokus trick är att göra kopior av sig själv. Men kopiorna har ingen skugga!",
            "Och bakom den spruckna biten i södra väggen gömmer clownerna sina saker..."
          ] }
        ] },
        { typ: "bagge", figur: "apa", fart: 0.55, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_entren" }
      ]
    },

    djurvagnarna: {
      namn: "Djurvagnarna",
      plats: [0, 2],
      platta: "leoFri",
      grind: "leoFri",
      plattaText: ["Lådan glider upp på plattan – klick!", "Djurvagnens galler öppnas. Leo är fri!"],
      karta: [
        "{{{{{{{{{{{{{{{{",
        "{SSSSSSSSSSSSSS{",
        "{SHHHHSSSSSS^SS{",
        "{SHSSHSSSSSSSSS{",
        "{SHSSHSSSSSSSSS{",
        "{SHGGHSSSSSSSSSS",
        "{SSSSSSSSSSSSSS{",
        "{SSSSSSSSSS_^SS{",
        "{SSSSSSSSSSSSSS{",
        "{SSS^SSSSSSSSSS{",
        "{{{{{{{{{{{{{{{{"
      ],
      saker: [
        { typ: "sten", byt: { e: "r", E: "R", L: "y" }, x: 6, y: 7 },
        { typ: "npc", namn: "Lejonet Leo", figur: "lejon", x: 3.5, y: 3.5, prat: [
          { om: "hokusBesegrad", rader: ["ROAAR! Det betyder tack på lejonspråk. Du är modigast av alla!"] },
          { om: "leoFri", rader: [
            "ROAR! Fri! Tack! Jag är Leo.",
            "Hokus gör kopior av sig själv. Det ser ut som att det finns tre trollkarlar!",
            "Men bara den riktiga har en skugga under sig. Titta noga och slå just honom!"
          ] },
          { rader: [
            "Roar! Hjälp! Hokus trollade in mig i den här vagnen!",
            "Gallret öppnas om lådan hamnar på plattan. Knuffa den åt höger!"
          ] }
        ] },
        { typ: "npc", namn: "Ponnyn Pärla", figur: "trahast", byt: { n: "w", N: "L" }, x: 12, y: 3, prat: [
          { rader: ["Gnägg! Om lådan fastnar kan du gå ut och in igen. Då står den där den stod först."] }
        ] },
        { typ: "bagge", figur: "apa", jagar: true, fart: 0.5, poang: 15, x: 10, y: 4 },
        { typ: "kista", x: 13, y: 9, om: "leoFri", flagga: "kistaDjurvagn", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den glittrar som en cirkuslampa."] }
      ]
    },

    skjutbanan: {
      namn: "Skjutbanan",
      plats: [2, 2],
      grind: "selmaFri",
      malen: { flagga: "selmaFri", tid: 600, text: ["Alla tre måltavlorna snurrar!", "Ballongerna smäller – Selma är fri!"] },
      karta: [
        "{{{{{{{{{{{{{{{{",
        "{SSSSSSSSSSSSSS{",
        "{SSSSSSSSSWWWWS{",
        "{SSSSSSSSSWSSWS{",
        "{SSSS^SSSSWSSWS{",
        "SSSSSSSSSSWGGWS{",
        "{SSSSSSSSSSSSSS{",
        "{SSSSSSSSSSSSSS{",
        "{SSS^SSSSSS^SSS{",
        "{SSSSSSSSSSSSSS{",
        "{{{{{{{{{{{{{{{{"
      ],
      saker: [
        { typ: "mal", x: 2, y: 8 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 8 },
        { typ: "npc", namn: "Sjöelefanten Selma", figur: "sjoelefant", x: 11.5, y: 3.5, prat: [
          { om: "hokusBesegrad", rader: ["Ort ort! Jag ska balansera en boll på nosen ikväll. Kom och titta!"] },
          { om: "selmaFri", rader: [
            "Ort ort! Tack! Jag är Selma.",
            "Clownen Bubbel är inlåst i Trollerivagnen. Dörren finns vid Manegen.",
            "Nyckeln gömde Hokus uppe i Lindansartornet!"
          ] },
          { rader: [
            "Ort! Hjälp! Hokus band fast mig med ballonger!",
            "De smäller om alla tre måltavlorna snurrar på en gång. Skjut på dem med slangbellan!"
          ] }
        ] },
        { typ: "bagge", figur: "apa", fart: 0.55, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "studsboll", byt: { b: "P", r: "y" }, fart: 0.7, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_skjutbanan" }
      ]
    },

    manegen: {
      namn: "Manegen",
      plats: [1, 1],
      grind: ["leoFri", "selmaFri", "bubbelFri"],
      las: {
        flagga: "vagnLas",
        lastText: ["Trollerivagnen är låst. Därinne tutar någon på en liten trumpet."],
        oppnaText: ["Nyckeln passar! Dörren öppnas med ett litet \"pling\"."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "trollerivagnen", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "{{{{{{{GG{{{{{{{",
        "{SSSSSSSSSSSSSS{",
        "{SSSSSaaaaSSSSS{",
        "{SSSSaaaaaaSSSS{",
        "{SSSaaaaaaaaSSS{",
        "SSSSaaaaaaaaSSSL",
        "{SSSaaaaaaaaSSS{",
        "{SSSSaaaaaaSSSS{",
        "{SSSSSaaaaSSSSS{",
        "{SSSSSSSSSSSSSS{",
        "{{{{{{{SS{{{{{{{"
      ],
      saker: [
        { typ: "npc", namn: "Cirkusdirektören", figur: "fiskare", byt: { b: "r", B: "R", n: "k" }, x: 10, y: 2, prat: [
          { om: "hokusBesegrad", rader: ["Mina damer och herrar – vår hjälte! Föreställningen kan börja!"] },
          { rader: [
            "God dag! Jag är cirkusdirektören. Det här är en katastrof!",
            "Porten norrut leder till Stora manegen. Den öppnas när alla tre artisterna är tillbaka.",
            "Hokus var vår bästa trollkarl. Jag förstår inte varför han har blivit så elak..."
          ] }
        ] },
        { typ: "bagge", figur: "apa", jagar: true, fart: 0.5, poang: 15, x: 3, y: 7 },
        { typ: "bagge", figur: "studsboll", byt: { b: "P", r: "y" }, fart: 0.7, poang: 15, x: 12, y: 8 }
      ]
    },

    lindansartornet: {
      namn: "Lindansartornet",
      plats: [0, 1],
      karta: [
        "{{{{{{{{{{{{{{{{",
        "{SSSSSSSSSSSSSS{",
        "{S^^^^^^SSSSSSS{",
        "{S^SSSS^SSS^SSS{",
        "{S^SSSS^SSSSSSS{",
        "{S^SSSS^SSSSSSSS",
        "{S^^^S^^SSSSSSS{",
        "{SSSSSSSSSSSSSS{",
        "{SSS^SSSSS^SSSS{",
        "{SSSSSSSSSSSSSS{",
        "{{{{{{{{{{{{{{{{"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaTorn", innehall: "nyckel",
          text: ["Du hittade en liten guldnyckel med en stjärna på!", "Den passar nog Trollerivagnens dörr."] },
        { typ: "npc", namn: "Lindansaren Lina", figur: "akrobat", byt: { P: "c", p: "b" }, x: 12, y: 2, prat: [
          { om: "kistaTorn", rader: ["Bra! Spring nu till Trollerivagnen och släpp ut Bubbel!"] },
          { rader: [
            "Hej! Jag är Lina. Jag dansar på linan högt uppe i tältet.",
            "Hokus gömde en nyckel mellan halmbalarna här nere. Ingången är på södra sidan.",
            "Aporna är busiga – men de springer iväg om du slår dem!"
          ] }
        ] },
        { typ: "bagge", figur: "apa", jagar: true, fart: 0.5, poang: 15, x: 10, y: 7 },
        { typ: "bagge", figur: "studsboll", byt: { b: "P", r: "y" }, fart: 0.7, poang: 15, x: 5, y: 8 },
        { typ: "bagge", figur: "apa", fart: 0.55, poang: 15, x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_lindansartornet" }
      ]
    },

    trollerivagnen: {
      namn: "Trollerivagnen",
      inne: true,
      morker: 0.3,
      karta: [
        "HHHHHHHHHHHHHHHH",
        "HaaaaaaaaaaaaaaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaxaaaaaaxaaaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaxaaaaaaxaaaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaaaaaaaaaaaaH",
        "HHHHHHHQQHHHHHHH"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "manegen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Clownen Bubbel", figur: "clown", x: 7.5, y: 2, prat: [
          { om: "hokusBesegrad", rader: ["Tut tut! Hokus sa förlåt. Han var ledsen för att ingen applåderade åt hans trick längre."] },
          { om: "bubbelFri", rader: ["Tut tut! Nu är vi alla tre fria! Porten till Stora manegen står öppen!"] },
          { satt: "bubbelFri", poang: 100, rader: [
            "Tut tut! Du kom! Jag trodde att jag skulle få sitta i den här lådan för alltid!",
            "Jag är Bubbel. Är Leo och Selma fria också? Hurra!",
            "Nu när vi alla tre är fria öppnas porten till Stora manegen, norr om Manegen.",
            "Kom ihåg: den riktiga Hokus har en skugga. Kopiorna har ingen!"
          ] }
        ] },
        { typ: "bagge", figur: "studsboll", byt: { b: "P", r: "y" }, fart: 0.7, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "studsboll", byt: { b: "P", r: "y" }, fart: 0.7, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 2, y: 5, varde: 50, flagga: "vagnGuldA" },
        { typ: "guld", x: 13, y: 5, varde: 50, flagga: "vagnGuldB" }
      ]
    },

    storamanegen: {
      namn: "Stora manegen",
      plats: [1, 0],
      morker: 0.25,
      karta: [
        "{{{{{{{{{{{{{{{{",
        "{SSSSSSSSSSSSSS{",
        "{SSSSaaaaaaSSSS{",
        "{SSSaaaaaaaaSSS{",
        "{SSaaaaaaaaaaSS{",
        "{SSaaaaaaaaaaSS{",
        "{SSaaaaaaaaaaSS{",
        "{SSSaaaaaaaaSSS{",
        "{SSSSaaaaaaSSSS{",
        "{SSSSSSSSSSSSSS{",
        "{{{{{{{SS{{{{{{{"
      ],
      saker: [
        { typ: "haxa", figur: "hokus", namn: "Trollkarlen Hokus", x: 7, y: 2, hp: 3, flagga: "hokusBesegrad", inte: "hokusBesegrad",
          kast: "stjarnkula", kastFarg: "255,230,120", kastPunkt: [24, 4], kopior: 2,
          platser: [[3, 2], [11, 2], [7, 1.5], [3, 6], [11, 6]],
          hjalpare: { namn: "Clownen Bubbel", figur: "clown", kast: "konfetti" },
          halsning: [
            "MINA DAMER OCH HERRAR! VÄLKOMNA TILL KVÄLLENS FÖRESTÄLLNING!",
            "Jag är den store Hokus! Och du har släppt mina artister – utan att applådera!",
            "Nu ska du få se mitt bästa trick. Vilken av oss är den riktiga? Hahaha!"
          ],
          igen: ["HOKUS POKUS! Tillbaka för ett nytt trick?"],
          kopiaText: ["Puff! Det var bara en kopia!", "Titta noga – bara den riktiga Hokus har en skugga under sig."],
          kopiaKort: "Puff! En kopia!",
          traffKort: ["Aj! Hatten åkte av!", "Aj aj! Trollstaven tappade gnistan!"],
          slut: [
            "Hokus sjunker ner på manegen. Kopiorna försvinner med ett litet puff.",
            "\"Snyft... Ingen applåderade åt mina trick längre. Alla ville bara se lejonet och clownen.\"",
            "Artisterna kommer in. \"Men Hokus – vi kan göra ett nummer tillsammans! Då applåderar alla!\"",
            "Hokus trollar fram en bukett blommor och ler. Han lovar att bara trolla snällt från och med nu."
          ] },
        { typ: "npc", namn: "Trollkarlen Hokus", figur: "hokus", stor: true, x: 7, y: 2, om: "hokusBesegrad", prat: [
          { rader: [
            "Hokus pokus... förlåt för allt bus, lilla vän.",
            "Ta min trollstav som minne. Den gör inga trick längre, men den glittrar fint."
          ] }
        ] },
        { typ: "npc", namn: "Lejonet Leo", figur: "lejon", x: 4, y: 5, om: "hokusBesegrad", prat: [
          { rader: ["ROAR! Hokus och jag ska göra ett nummer tillsammans. Han trollar fram en ring och jag hoppar igenom!"] }
        ] },
        { typ: "npc", namn: "Sjöelefanten Selma", figur: "sjoelefant", x: 11, y: 5, om: "hokusBesegrad", prat: [
          { rader: ["Ort ort! Kom på föreställningen ikväll – du får sitta längst fram!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "hokusBesegrad", inte: "hjartaHokus", flagga: "hjartaHokus",
          text: ["Hokus trollade fram en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "hokusBesegrad", flagga: "kistaHokus", innehall: "trollstav",
          text: ["Du fick trollkarlens stav!", "Den glittrar fint i lampornas sken."] }
      ]
    },

    clownforradet: {
      namn: "Clownernas förråd",
      inne: true,
      morker: 0.4,
      karta: [
        "HHHHHHHHHHHHHHHH",
        "HaaaaaaaaaaaaaaH",
        "Haa^aaaaaaaa^aaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaaaaaaaaaaaaH",
        "Haa^aaaaaaaa^aaH",
        "HaaaaaaaaaaaaaaH",
        "HaaaaaaaaaaaaaaH",
        "HHHHHHHQQHHHHHHH"
      ],
      golv: "a",
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "entren", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaClown", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg i en låda full av röda näsor."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "clownGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "clownGuldB" },
        { typ: "npc", namn: "Clownen Tuta", figur: "clown", byt: { b: "g", r: "P" }, x: 12, y: 8, prat: [
          { rader: [
            "Tut! Du hittade vårt förråd! Här har vi alla röda näsor och stora skor.",
            "Ta kistan – men lova att skratta minst tre gånger idag!"
          ] }
        ] }
      ]
    }
  }
};
