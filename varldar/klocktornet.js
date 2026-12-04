// Klocktornet – bakom stadsklockan på Borggården (Silverslottet), när prinsessan är fri.
//
// Urverksugglan har fångat tre gökar, och nu står alla klockor i riket stilla.
// Rädda Kuku, Tick och Tack, så öppnas vägen upp till tornets topp.
//
// Nya saker:
//   Rutor: ! = vägg med kugghjul.
//   "tidsspak": dra i den, så stannar tiden en stund – allt utom du står stilla.
//   Sedan måste spaken vevas upp igen (en gul mätare visar hur länge det dröjer).
//   Urverksugglan är en "orn" med tidstopp: true och figur urverksuggla. Hon är av metall:
//   stenar studsar och käppen biter bara när tiden står still och hon är nere nära marken.
//   "dekor" med ur: true (kugghjulen) stannar också när tiden står still.
// Elaka: hoppande fjädrar och rullande kugghjul. Snälla: gökar och kugghjulsfolk.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.klocktornet = {
  ledtradar: [
    { inte: "kukuFri", text: "I Pendelsalen (väster om Urverkshallen): knuffa mässingslodet åt höger, upp på plattan." },
    { inte: "tickFri", text: "Vid Urtavlan (öster om Urverkshallen): skjut alla tre måltavlorna med slangbellan innan de slocknar." },
    { inte: "gokLas", text: "I Fjäderverkstaden (väster om Trapphallen) finns en kista med en nyckel. Den passar dörren i Trapphallens östra vägg." },
    { inte: "tackFri", text: "Bakom den låsta dörren i Trapphallen ligger Gökboet. Prata med Tack!" },
    { inte: "ugglaBesegrad", text: "Dra i tidsspaken när Urverksugglan är nere nära marken – då stannar tiden och du kan slå henne med käppen." },
    { text: "Alla klockor tickar igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Klocktornet",
  start: { rum: "urverkshallen", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "urverkshallen", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar mellan två stora kugghjul.", "Kuggis: \"Tick-tack! Där är du. Akta dig för fjädrarna – de hoppar!\""],
  intro: [
    "Du kliver in genom stadsklockans lucka – och står inne i ett jättelikt urverk.",
    "Kugghjul stora som hus snurrar sakta. Men det är tyst. Inget tickar.",
    "Högt uppe i tornet hörs ett metalliskt hoande: \"Tiden är MIN!\""
  ],
  farger: { e: "#9a9484", E: "#615b4e", L: "#c9c2ad" },
  flugFlagga: "ugglaBesegrad",
  resa: { rum: "urverkshallen", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "klockarkammaren", namn: "Klockarens kammare", ledtrad: "I Urverkshallens södra vägg har en sten spruckit. Skjut på den!" }
  ],
  musik: "urverk",
  golv: "<",

  rum: {
    urverkshallen: {
      namn: "Urverkshallen",
      plats: [1, 2],
      inne: true,
      dorrar: [{ x: 12, y: 10, till: { rum: "klockarkammaren", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWW<<WWWWWWW",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<!<<<<<<<<!<<W",
        "W<<<<<<<<<<<<<<W",
        "<<<<<<<<<<<<<<<<",
        "W<<<<<<<<<<<<<<W",
        "W<<!<<<<<<<<!<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "WWWWWWWWWWWWKWWW"
      ],
      saker: [
        { typ: "portal", figur: "stadsklocka", x: 2, y: 1, vaken: true, till: { varld: "slottet", rum: "borggarden", x: 11.5, y: 4.4, riktning: "vanster", namn: "Silverslottet (Borggården)" } },
        { typ: "npc", namn: "Kuggis", figur: "kuggis", x: 5, y: 2, prat: [
          { om: "ugglaBesegrad", rader: ["Tick-tack! Allt tickar igen! Hör du? Tick-tack, tick-tack!"] },
          { rader: [
            "Tick-tack! Hej! Jag är Kuggis. Jag smörjer kugghjulen här i tornet.",
            "Urverksugglan har fångat tre gökar: Kuku, Tick och Tack. Utan gökarna stannar alla klockor!",
            "Kuku sitter i Pendelsalen i väster och Tick vid Urtavlan i öster.",
            "Om du slåss mot ugglan kommer jag och kastar olja på henne. Det gör henne alldeles hal!"
          ] }
        ] },
        { typ: "dekor", figur: "kugghjul", anim: ["kugghjul", "kugghjul_2"], animFart: 20, ur: true, x: 10, y: 2, text: ["Ett kugghjul av mässing. Det snurrar sakta, sakta."] },
        { typ: "bagge", figur: "kugge", fart: 0.6, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 1, flagga: "blomma_urverkshallen" }
      ]
    },

    pendelsalen: {
      namn: "Pendelsalen",
      plats: [0, 2],
      inne: true,
      platta: "kukuFri",
      grind: "kukuFri",
      plattaText: ["Mässingslodet glider upp på plattan – klonk!", "Burens dörr fjädrar upp. Kuku är fri!"],
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W<<<<<<<<<<<<<<W",
        "W<WWWW<<<<<<!<<W",
        "W<W<<W<<<<<<<<<W",
        "W<W<<W<<<<<<<<<W",
        "W<WGGW<<<<<<<<<<",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<_!<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<!<<<<<<<<<<W",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "sten", byt: { e: "Y", E: "n", L: "y" }, x: 6, y: 7 },
        { typ: "npc", namn: "Göken Kuku", figur: "gok", x: 3.5, y: 3.5, prat: [
          { om: "ugglaBesegrad", rader: ["Kuku! Kuku! Det är klockan tolv – dags att tacka dig!"] },
          { om: "kukuFri", rader: [
            "Kuku! Fri! Tack! Jag är Kuku.",
            "Urverksugglan är av metall. Stenar studsar bara på henne!",
            "Men uppe i tornet finns en tidsspak. Om tiden står still kan du slå henne med käppen."
          ] },
          { rader: [
            "Kuku! Hjälp! Jag är inlåst i buren!",
            "Om mässingslodet hamnar på plattan öppnas buren. Knuffa det åt höger – det glider tills det stöter i kugghjulet."
          ] }
        ] },
        { typ: "npc", namn: "Kugghjulsfrun Kuggelina", figur: "kuggis", byt: { Y: "P", c: "b" }, x: 12, y: 4, prat: [
          { rader: ["Tick! Om lodet fastnar kan du gå ut och in igen. Då ligger det där det låg först."] }
        ] },
        { typ: "bagge", figur: "urfjader", fart: 0.55, poang: 15, x: 10, y: 3 },
        { typ: "kista", x: 13, y: 9, om: "kukuFri", flagga: "kistaPendel", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den tickar som ett litet hjärta."] }
      ]
    },

    urtavlan: {
      namn: "Urtavlan",
      plats: [2, 2],
      inne: true,
      grind: "tickFri",
      malen: { flagga: "tickFri", tid: 600, text: ["Alla tre visarna pekar rätt!", "Burens dörr slår upp – Tick är fri!"] },
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<WWWW<W",
        "W<<<<<<<<<W<<W<W",
        "W<<<<!<<<<W<<W<W",
        "<<<<<<<<<<WGGW<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<!<<<<<<!<<<W",
        "W<<<<<<<<<<<<<<W",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "mal", x: 2, y: 8 },
        { typ: "mal", x: 7, y: 1 },
        { typ: "mal", x: 14, y: 8 },
        { typ: "npc", namn: "Göken Tick", figur: "gok", byt: { n: "b", N: "B" }, x: 11.5, y: 3.5, prat: [
          { om: "ugglaBesegrad", rader: ["Tick! Nu går alla klockor rätt. På sekunden!"] },
          { om: "tickFri", rader: [
            "Tick! Tack!",
            "Tack – min tvillingbror heter faktiskt Tack – är inlåst i Gökboet. Dörren finns i Trapphallen.",
            "Nyckeln ligger i Fjäderverkstaden. Urmakaren Ursula vet var!"
          ] },
          { rader: [
            "Tick! Hjälp! Buren öppnas om alla tre måltavlorna lyser på en gång.",
            "Skjut på dem med slangbellan! Men skynda dig – de slocknar efter en stund."
          ] }
        ] },
        { typ: "bagge", figur: "kugge", fart: 0.6, poang: 15, x: 6, y: 6 },
        { typ: "bagge", figur: "urfjader", fart: 0.55, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_urtavlan" }
      ]
    },

    trapphallen: {
      namn: "Trapphallen",
      plats: [1, 1],
      inne: true,
      grind: ["kukuFri", "tickFri", "tackFri"],
      las: {
        flagga: "gokLas",
        lastText: ["Dörren till Gökboet är låst. Därinne hörs ett ledset \"kuku\"."],
        oppnaText: ["Nyckeln passar! Dörren fjädrar upp med ett pling."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "gokboet", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "WWWWWWWGGWWWWWWW",
        "W<<<<<<<<<<<<<<W",
        "W<!<<<<<<<<<<!<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "<<<<<<<<<<<<<<<L",
        "W<<<<<<<<<<<<<<W",
        "W<!<<<<<<<<<<!<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "WWWWWWW<<WWWWWWW"
      ],
      saker: [
        { typ: "npc", namn: "Klockaren Klas", figur: "fiskare", byt: { b: "Y", B: "n" }, x: 10, y: 3, prat: [
          { om: "ugglaBesegrad", rader: ["Dong! Dong! Nu kan jag ringa i klockorna igen. Tack, lilla vän!"] },
          { rader: [
            "God dag! Jag är Klas, klockaren här i tornet.",
            "Trappan norrut leder upp till tornets topp. Porten öppnas bara när alla tre gökarna är fria.",
            "Uppe i toppen finns min gamla tidsspak. Dra i den så stannar tiden – men bara en liten stund!"
          ] }
        ] },
        { typ: "dekor", figur: "kugghjul", anim: ["kugghjul", "kugghjul_2"], animFart: 24, ur: true, x: 5, y: 2, text: ["Ett stort kugghjul. Det snurrar åt andra hållet."] },
        { typ: "bagge", figur: "kugge", jagar: true, fart: 0.55, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "urfjader", fart: 0.55, poang: 15, x: 11, y: 8 }
      ]
    },

    verkstaden: {
      namn: "Fjäderverkstaden",
      plats: [0, 1],
      inne: true,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W<<<<<<<<<<<<<<W",
        "W<WWWWWW<<<<<<<W",
        "W<W<<<<W<<<!<<<W",
        "W<W<<<<W<<<<<<<W",
        "W<W<<<<W<<<<<<<<",
        "W<WWW<WW<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<!<<<<<!<<<<W",
        "W<<<<<<<<<<<<<<W",
        "WWWWWWWWWWWWWWWW"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaVerkstad", innehall: "nyckel",
          text: ["Du hittade en liten urverksnyckel!", "Den passar nog dörren till Gökboet i Trapphallen."] },
        { typ: "npc", namn: "Urmakaren Ursula", figur: "gumma", x: 12, y: 2, prat: [
          { om: "kistaVerkstad", rader: ["Bra! Spring nu till Gökboet. Tack väntar!"] },
          { rader: [
            "God dag, lilla vän. Jag är Ursula, urmakare sedan sextio år.",
            "Ugglan gömde en nyckel i mitt förråd. Ingången är på södra sidan.",
            "Akta dig för fjädrarna! De hoppar omkring som galna."
          ] }
        ] },
        { typ: "bagge", figur: "urfjader", jagar: true, fart: 0.5, poang: 15, x: 10, y: 6 },
        { typ: "bagge", figur: "urfjader", fart: 0.55, poang: 15, x: 5, y: 8 },
        { typ: "bagge", figur: "kugge", fart: 0.6, poang: 15, x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_verkstaden" }
      ]
    },

    gokboet: {
      namn: "Gökboet",
      inne: true,
      morker: 0.3,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W!<<<<<<<<<<<<!W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W!<<<<<<<<<<<<!W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "trapphallen", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Göken Tack", figur: "gok", byt: { n: "r", N: "R" }, x: 7.5, y: 2.5, prat: [
          { om: "ugglaBesegrad", rader: ["Kuku! Ugglan sa förlåt. Hon ville bara att tiden skulle stå still så att ingen blev äldre."] },
          { om: "tackFri", rader: ["Kuku! Nu är vi alla tre fria! Trappan upp till tornets topp är öppen!"] },
          { satt: "tackFri", poang: 100, rader: [
            "Kuku! Du kom! Jag trodde att jag skulle sitta här tills tiden tog slut!",
            "Jag är Tack. Är Kuku och Tick fria också? Kuku!",
            "Nu när vi alla tre är fria öppnas trappan upp till tornets topp, norr om Trapphallen.",
            "Ugglan dyker blixtsnabbt. Dra i tidsspaken när hon är nere nära marken!"
          ] }
        ] },
        { typ: "bagge", figur: "urfjader", jagar: true, fart: 0.5, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "kugge", jagar: true, fart: 0.55, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 1.5, y: 5, varde: 50, flagga: "gokGuldA" },
        { typ: "guld", x: 13.5, y: 5, varde: 50, flagga: "gokGuldB" }
      ]
    },

    toppen: {
      namn: "Tornets topp",
      plats: [1, 0],
      inne: true,
      morker: 0.2,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W!<<<<<<<<<<<<!W",
        "WWWWWWW<<WWWWWWW"
      ],
      saker: [
        { typ: "tidsspak", x: 7.5, y: 8.5, tid: 230, laddTid: 420,
          text: ["Du drar i tidsspaken. KLONK! Allt stannar – kugghjulen, fjädrarna, till och med dammet i luften.", "Bara du kan röra dig. Skynda dig, det varar inte länge!"] },
        { typ: "dekor", figur: "kugghjul", anim: ["kugghjul", "kugghjul_2"], animFart: 16, ur: true, platt: true, x: 1, y: 1 },
        { typ: "dekor", figur: "kugghjul", anim: ["kugghjul_2", "kugghjul"], animFart: 16, ur: true, platt: true, x: 14, y: 1 },
        { typ: "orn", figur: "urverksuggla", namn: "Urverksugglan", x: 7, y: 2, hp: 3, flagga: "ugglaBesegrad", inte: "ugglaBesegrad",
          tidstopp: true, pinnar: [[3, 2], [12, 2], [7, 6]],
          hjalpare: { namn: "Kuggis", figur: "kuggis", kast: "olja" },
          traffKort: ["Klonk! Ett kugghjul lossnar!", "Klonk! Ett till! Hon gnisslar!"],
          halsning: [
            "HOO-HOO! VEM KLÄTTRAR I MITT TORN?",
            "Jag är Urverksugglan! Jag har stoppat alla klockor – och nu är tiden MIN!",
            "Ingen sten biter på mässing. Och ingen hinner ifatt mig!"
          ],
          skoldText: ["Käppen studsar mot mässingen – hon är för snabb!", "Dra i tidsspaken när hon är nere nära marken. Då stannar tiden – och hon också!"],
          slut: [
            "Urverksugglan gnisslar och landar mjukt på golvet. Hennes ögon blinkar långsamt.",
            "\"Hoo... Jag ville att tiden skulle stå still. Då skulle ingen bli äldre och ingen behöva gå hem.\"",
            "Gökarna flyger in. \"Men om tiden står still blir det aldrig någon ny dag – och inga nya äventyr!\"",
            "Ugglan tänker länge. Sedan vrider hon igång alla klockor igen. Tick-tack, tick-tack."
          ] },
        { typ: "npc", namn: "Urverksugglan", figur: "urverksuggla_sitt", stor: true, x: 7, y: 2, om: "ugglaBesegrad", prat: [
          { rader: [
            "Hoo. Tack för att du fick tiden att gå igen, lilla vän.",
            "Ta mitt fickur som minne. Det går alltid rätt – och det stannar aldrig."
          ] }
        ] },
        { typ: "npc", namn: "Göken Kuku", figur: "gok", x: 4, y: 5, om: "ugglaBesegrad", prat: [
          { rader: ["Kuku! Ugglan har lovat att ropa \"hoo\" varje heltimme med oss!"] }
        ] },
        { typ: "npc", namn: "Göken Tick", figur: "gok", byt: { n: "b", N: "B" }, x: 11, y: 5, om: "ugglaBesegrad", prat: [
          { rader: ["Tick! Kom tillbaka när du vill veta vad klockan är!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 7, om: "ugglaBesegrad", inte: "hjartaUggla", flagga: "hjartaUggla",
          text: ["Ugglan tappade en hjärtbehållare!", "Den tickar. Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 7, om: "ugglaBesegrad", flagga: "kistaUggla", innehall: "fickur",
          text: ["Du fick urverkets fickur!", "Det tickar lugnt och går alltid rätt."] }
      ]
    },

    klockarkammaren: {
      namn: "Klockarens kammare",
      inne: true,
      morker: 0.45,
      karta: [
        "WWWWWWWWWWWWWWWW",
        "W<<<<<<<<<<<<<<W",
        "W<<!<<<<<<<<!<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<!<<<<<<<<!<<W",
        "W<<<<<<<<<<<<<<W",
        "W<<<<<<<<<<<<<<W",
        "WWWWWWWQQWWWWWWW"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "urverkshallen", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "fackla", x: 1, y: 1, tand: true },
        { typ: "kista", x: 7.5, y: 3, flagga: "kistaKlockare", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg i en gammal klocklåda."] },
        { typ: "guld", x: 5, y: 6, varde: 50, flagga: "klockGuldA" },
        { typ: "guld", x: 10, y: 6, varde: 50, flagga: "klockGuldB" },
        { typ: "npc", namn: "Väckarklockan Vera", figur: "kuggis", byt: { Y: "r", y: "o" }, x: 12, y: 8, prat: [
          { rader: [
            "RIIING! Oj, förlåt. Jag är Vera, en väckarklocka. Jag ringer när jag blir glad.",
            "Ingen har hittat hit på hundra år! Ta kistan – RIIING!"
          ] }
        ] }
      ]
    }
  }
};
