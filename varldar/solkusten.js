// Solkusten – den fjärde världen, bakom portalen på Klocktoppen
// (vaknar när Vårklockan har ringt på Frostfjället).
//
// Fyren på udden har slocknat: krabbkungen Kung Klo har tagit Solstenen som
// brukar brinna i fyrlampan. Vägen till hans vik spärras av en bom som bara
// går upp när man har dragit huvudspaken längst in på Klippstigen.
//
// Nya tecken:
//   Y  palm
//   A  röd bom – uppe när växeln är av      B  blå bom – uppe när växeln är på
// Nya saker:
//   spak     slå på den (eller tryck A) för att växla mellan röda och blå bommar.
//            Med "flagga" är det huvudspaken: då sätts flaggan, och om rummet har
//            "vaxelKlar" med samma flagga ligger alla bommar nere för gott.
//   krabba   går bara i sidled och stannar ibland för att knipsa
//   troll    med "figur" kan trollets beteende användas av en annan figur (Kung Klo)

window.VARLDAR = window.VARLDAR || {};

VARLDAR.solkusten = {
  // Ledtrådar (💡 i menyn): den första vars villkor stämmer visas.
  ledtradar: [
    { inte: "bommarUppe", text: "På Klippstigen (västerut): slå på spakarna en i taget längs stigen när en bom står i vägen, och dra den stora spaken längst in." },
    { inte: "kloBesegrad", text: "Kung Klo i Krabbviken (österut): kliv undan när han rusar så att han krockar med klippor eller vatten – slå honom när han är yr." },
    { inte: "fyrTand", text: "Lägg Solstenen i fyrlampan på Fyrudden, norrut." },
    { text: "Alla fyra världar lyser! I Ljusets tempel i Mossmarken har en trappa öppnat sig ner i Underjorden. Och på Fyrudden har en ny portal vaknat – till Hägringsöknen." }
  ],
  namn: "Solkusten",
  start: { rum: "strandkanten", x: 2, y: 2.3, riktning: "ner" },
  vakna: { rum: "strandkanten", x: 5, y: 4.6, riktning: "ner" },
  vaknaText: ["Du vaknar i den varma sanden.", "Moster Tång: \"Lite för mycket sol, kanske? Drick lite vatten och försök igen.\""],
  intro: [
    "Portalen sköljer ut dig som en våg – och du landar i varm sand.",
    "Det doftar salt och tång. Solen glittrar i vågorna och måsarna skriker.",
    "Längst ut på udden står en fyr. Den lyser inte."
  ],
  farger: { g: "#7fb34f", G: "#3d6e36", l: "#c3e46e", t: "#dcc08a", T: "#f4e2b0" },
  morker: 0, morkerTand: 0.4, morkerFarg: "20,20,60", // när fyren är tänd faller en stjärnklar natt
  blekTill: "fyrTand", blekStyrka: 0.15, // bommarnas färger måste synas
  flugFlagga: "fyrTand",
  resa: { rum: "strandkanten", x: 2, y: 2.3 },
  hemligheter: [
    { rum: "snackgrottan", namn: "Snäckgrottan", ledtrad: "En sprucken klippa i Krabbvikens nordvästra hörn. Havet viskar bakom den." },
    { rum: "fyrgrottan", namn: "Fyrgrottan", ledtrad: "En grotta på en klippa ute i vattnet vid Fiskeläget. Hur tar man sig över vatten?" },
    { rum: "smugglargrottan", namn: "Smugglargrottan", ledtrad: "I Strandkantens sydöstra hörn, vid palmerna, växer taggiga snår." }
  ],
  musik: "sol",

  rum: {
    strandkanten: {
      namn: "Strandkanten",
      plats: [1, 1],
      karta: [
        "YYYYYYY::YYYYYYY",
        "Y.::..SS::..,..Y",
        "Y.::..SS::.....Y",
        "Y......::...h..Y",
        "Y,.....::..hhh.Y",
        ":::::::::::::::G",
        "Y...h..::....,.Y",
        "Y..hhs.::......Y",
        "Y......::...b..Y",
        "Y,..SS.::.....jY",
        "YYYYYYY::YYYYYYY"
      ],
      grind: "bommarUppe",
      dorrar: [{ x: 14, y: 9, till: { rum: "smugglargrottan", x: 3.5, y: 8.4, riktning: "upp" } }],
      skyltar: { "5,7": ["STRANDKANTEN", "Norrut: Fyrudden. Västerut: Klippstigen.\nÖsterut: Krabbviken. Söderut: Fiskeläget."] },
      saker: [
        { typ: "portal", figur: "skattkarta", x: 13, y: 7, om: "fyrTand", till: { varld: "sjorovaron", rum: "stranden", x: 2, y: 2.4, riktning: "ner", namn: "Sjörövarön" } },
        { typ: "portal", x: 2, y: 1, vaken: true, till: { varld: "frostfjallet", rum: "klocktoppen", x: 11, y: 2.4, riktning: "ner" } },
        { typ: "blomma", x: 12, y: 8, gomd: true, flagga: "blomma_strand" },
        { typ: "krabba", x: 10, y: 9 },
        { typ: "npc", namn: "Måsen Stig", figur: "hager", byt: { L: "w", e: "L", Y: "o", y: "o" }, x: 10, y: 2, prat: [
          { om: "fyrTand", rader: ["Kliii! Fyren lyser! Nu hittar alla båtar hem, och jag hittar fiskmåsarna."] },
          { om: "bommarUppe", rader: ["Kliii! Bommen till Krabbviken är uppe. Kung Klo väntar därborta. Han är stor, men inte så smart."] },
          { rader: [
            "Kliii! Jag heter Stig. Jag är mås. Det är det bästa man kan vara.",
            "Bommen österut går till Krabbviken. Den öppnas av en spak längst in på Klippstigen, västerut.",
            "Men vägen dit är full av röda och blå bommar. När en går ner går en annan upp. Kliii, vad krångligt!"
          ] }
        ] }
      ]
    },

    klippstigen: {
      namn: "Klippstigen",
      plats: [0, 1],
      vaxelKlar: "bommarUppe",
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~",
        "################",
        "#########.###.##",
        "#.SASSSBSSSASSS:",
        "#####.##########",
        "SSYSSYSSSYSSYSSY",
        "SSSSSSSSSSSSSSSY",
        "~~~~~~~~~~~~~~~~",
        "~~~~~~~~~~~~~~~~"
      ],
      saker: [
        { typ: "spak", x: 13, y: 4 },
        { typ: "spak", x: 9, y: 4 },
        { typ: "spak", x: 5, y: 6 },
        { typ: "spak", x: 1, y: 5, flagga: "bommarUppe",
          text: ["Du drar i den stora spaken. Alla bommar sjunker ner i sanden...", "...och långt borta hörs en tung bom gå upp. Vägen till Krabbviken är öppen!"] }
      ]
    },

    krabbviken: {
      namn: "Krabbviken",
      plats: [2, 1],
      dorrar: [{ x: 1, y: 1, till: { rum: "snackgrottan", x: 7.5, y: 8.2, riktning: "upp" } }],
      karta: [
        "YYYYYYYYYYYYYYYY",
        "YK....SSSS...~~~",
        "Y.....SSSS...~~~",
        "Y..#..SSSS..~~~~",
        "Y.....SSSS..~~~~",
        ":.....SSSS..~~~~",
        "Y.....SSSS..~~~~",
        "Y..#..SSSS...~~~",
        "Y.....SSSS...~~~",
        "Y#....SSSS....~~",
        "YYYYYYYYYYYYYYYY"
      ],
      saker: [
        { typ: "portal", figur: "vikingaskepp", x: 12, y: 9, om: "fyrTand", till: { varld: "vikingafjorden", rum: "bryggan", x: 2, y: 2.4, riktning: "ner", namn: "Vikingafjorden" } },
        { typ: "ekosten", x: 11, y: 8, om: "kloBesegrad",
          boss: { typ: "troll", figur: "krabba_stor", namn: "Kung Klo", x: 7, y: 4, hp: 5, fart: 1.3, skal: true, revansch: "klo",
            halsning: ["KLICK KLACK! Mitt skal är nypolerat och hårdare än sten!", "Den här gången klarar du dig inte!"] } },
        { typ: "troll", figur: "krabba_stor", namn: "Kung Klo", x: 7, y: 4, hp: 3, flagga: "kloBesegrad", inte: "kloBesegrad",
          hjalpare: { namn: "Måsen Stig", figur: "hager", byt: { L: "w", e: "L", Y: "o", y: "o" }, kast: "snacka" },
          halsning: [
            "KLICK KLACK! Vem vågar kliva in i MIN vik?",
            "Den glänsande stenen? Den är min nu! Den värmer så skönt i mitt skal.",
            "Försvinn, landkrabba! ...Nähä? Då ska du få känna på mina klor!"
          ],
          slut: [
            "Kung Klo snurrar runt, tappar Solstenen och lägger sig på rygg med benen i luften.",
            "\"Klick... okej, okej. Ta den. Det var faktiskt lite för varmt i skalet ändå.\"",
            "Krabbkungen kravlar sidledes ner i vattnet och försvinner med en liten plask."
          ] },
        { typ: "sak", sak: "solsten", x: 7.5, y: 5, om: "kloBesegrad", inte: "tagitSolsten", flagga: "tagitSolsten",
          text: ["Du fick Solstenen!", "Den glöder som en liten sol. Den hör hemma i fyren på udden, norr om Strandkanten."] },
        { typ: "blomma", x: 2, y: 9, flagga: "blomma_krabbviken" },
        { typ: "npc", namn: "Sköldpaddan Tor", figur: "groda", byt: { g: "o", l: "y", w: "L" }, x: 3, y: 3, prat: [
          { om: "kloBesegrad", rader: ["Bra jobbat. Kung Klo är inte elak, bara lite för förtjust i glittriga saker."] },
          { rader: [
            "Hej. Jag... är... nej förlåt, det var snigeln jag tänkte på. Jag heter Tor och jag är sköldpadda.",
            "Kung Klo är stark, men han ser inte vart han springer.",
            "Om han rusar in i en klippa eller i vattnet blir han yr. Det är då du ska knacka till honom.",
            "Och den spruckna klippan i hörnet? Bakom den viskar havet, säger de gamla."
          ] }
        ] }
      ]
    },

    snackgrottan: {
      namn: "Snäckgrottan",
      inne: true,
      morker: 0.5,
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VVVVVVuuuuVVVVVV",
        "VVVVVVuuuuVVVVVV",
        "VVVVVVVAAVVVVVVV",
        "Vuuuuuuuuuu~~~~V",
        "Vuzuuuuuuuu~uu~V",
        "Vuuuuuuuuuu~uu~V",
        "Vuuuuuuuuuu~~~~V",
        "VzuuuuuuuuuuuuzV",
        "VuuuuuuBBuuuuuuV",
        "VVVVVVVQQVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "krabbviken", x: 1, y: 2.3, riktning: "ner" } }],
      saker: [
        { typ: "spak", x: 12.5, y: 5.5 },
        { typ: "kista", x: 7.5, y: 1.2, flagga: "kistaSnackgrotta", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den är inbäddad i snäckskal och sand."] },
        { typ: "npc", namn: "Eremitkrabban Elof", figur: "krabba_1", byt: { r: "o", R: "n" }, x: 3, y: 7, prat: [
          { om: "kistaSnackgrotta", rader: ["Klick. Du listade ut det. Glöm inte att vägen ut också har en bom..."] },
          { rader: [
            "Klick! En besökare. Jag är Elof, och det här är min grotta.",
            "Spaken där borta på ön sänker den röda bommen. Men ingen kan simma dit – vattnet är för djupt.",
            "Om man bara kunde nå den på avstånd..."
          ] }
        ] }
      ]
    },

    smugglargrottan: {
      namn: "Smugglargrottan",
      inne: true,
      golv: "u",
      morker: 0.5,
      musik: "grotta",
      karta: [
        "VVVVVVVVVVVVVVVV",
        "VuuuuuuAuuuBuuuV",
        "VuuuuuuAuuuBuuuV",
        "VuuuuuuAuuuBuuuV",
        "VuuuuuuAuuuBuuuV",
        "VuuuuuuAuuuBuuuV",
        "VuuuuuuAuuuBuuuV",
        "VuuuuuuAuuuBuuuV",
        "VuuuuuuAuuuBuuuV",
        "VuuuuuuAuuuBuuuV",
        "VVVQQVVVVVVVVVVV"
      ],
      dorrar: [{ x: [3, 4], y: 10, till: { rum: "strandkanten", x: 14, y: 8.2, riktning: "ner" } }],
      saker: [
        { typ: "spak", x: 3, y: 3 },
        { typ: "spak", x: 9, y: 5 },
        { typ: "kista", x: 13, y: 5, flagga: "kistaSmugglare", innehall: "skatt",
          text: ["Du hittade en skatt!", "Smugglarnas glömda guldkista. +500 poäng!"] },
        { typ: "npc", namn: "Papegojan Polly", figur: "hager", byt: { L: "g", e: "G", Y: "r", y: "y" }, x: 1, y: 8, prat: [
          { rader: ["Krraa! Röd bom, blå bom! Krraa!", "Krraa! Under jorden, i Lavasjöns sydöstra hörn, har ett förkolnat snår överlevt lavan! Krraa!"] }
        ] }
      ]
    },

    fiskelaget: {
      namn: "Fiskeläget",
      plats: [1, 2],
      karta: [
        "YYYYYYY::YYYYYYY",
        "Y.RRR..::..RRR.Y",
        "Y.HdH..::..HdH.Y",
        "Y......::......Y",
        "Y..hh..::....b.Y",
        "Y......::......Y",
        "SSSSSSS::SSSSSSS",
        "SSSSSSSSSSSSSSSS",
        "~~~~vvvSSvvv~~~~",
        "#Q~~~~vvvv~~~~~~",
        "##~~~~~~~~~~~~~~"
      ],
      dorrText: ["Det luktar nyrökt fisk härinne. Dörren är stängd."],
      dorrar: [{ x: 1, y: 9, till: { rum: "fyrgrottan", x: 7.5, y: 2, riktning: "ner" } }],
      saker: [
        { typ: "sak", sak: "hjarta", x: 13, y: 4, gomd: true, inte: "hjartaFiske", flagga: "hjartaFiske",
          text: ["Under busken låg en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "blomma", x: 7, y: 9, flagga: "blomma_fiske" },
        { typ: "krabba", x: 3, y: 7 },
        { typ: "krabba", x: 12, y: 7 },
        { typ: "portal", x: 14, y: 7, vaken: true, om: "fyrTand", till: { varld: "havsdjupet", rum: "sandbotten", x: 2, y: 2.4, riktning: "ner", namn: "Havsdjupet" } },
        { typ: "npc", namn: "Moster Tång", figur: "gumma", byt: { p: "g", P: "l" }, x: 5, y: 5, prat: [
          { om: "iskristall", rader: [
            "En iskristall som aldrig smälter?! Då håller sig fisken färsk hela vägen till marknaden!",
            "Tack, kära du. Ta den här pärlan – jag hittade den i ett ostron i morse.",
            "Ylva i Mossmarken syr fina saker, har jag hört. Fråga henne vad man kan göra med en pärla."
          ], tar: "iskristall", satt: "kristallBytt", poang: 50, ger: "parla", gerText: ["Du fick en pärla!", "Den skimrar i alla regnbågens färger."] },
          { om: "fyrTand", rader: [
            "Fyren lyser! Båtarna kommer hem med fulla nät ikväll.",
            "Du är en riktig hjälte, du. Kom tillbaka när du vill – det finns alltid fiskbullar."
          ] },
          { rader: [
            "Välkommen till Fiskeläget, lilla vän! Jag är Moster Tång.",
            "Fyren på udden har slocknat. Kung Klo, den stora krabban, knyckte Solstenen ur fyrlampan.",
            "Utan fyren hittar inte båtarna hem i skymningen. Våra fiskare ligger kvar ute på havet och väntar.",
            "Om du kunde få tillbaka Solstenen och lägga den i fyrlampan... Fyrudden ligger norr om Strandkanten."
          ] }
        ] },
        { typ: "npc", namn: "Lilla Våg", figur: "fiskare", byt: { y: "c", w: "P" }, x: 10, y: 5, prat: [
          { om: "fyrTand", inte: "neptunBesegrad", rader: [
            "Ser du portalen längst bort på stranden? Den vaknade när fyren tändes.",
            "Mormor säger att den leder ner till havsbotten, till Kung Neptuns rike. Där bor sjöjungfrur!",
            "Men Neptun har visst blivit sur och fångat dem. Kan inte du hjälpa dem?"
          ] },
          { om: "neptunBesegrad", rader: ["Har du träffat riktiga sjöjungfrur?! Jag hör dem sjunga när vågorna är stilla."] },
          { om: "fyrTand", rader: ["Pappa kommer hem ikväll! Han har lovat att visa mig hur man knyter en riktig sjömansknut."] },
          { om: "issten", rader: ["Ser du grottan på klippan där ute i vattnet? Ingen har varit där. Det är för djupt att vada..."] },
          { rader: ["Min pappa är fiskare. Han är ute på havet och kan inte hitta hem utan fyren.", "Jag har vadat ut i det grunda vattnet och tittat efter honom. Där ute glittrar det ibland..."] }
        ] }
      ]
    },

    fyrudden: {
      namn: "Fyrudden",
      plats: [1, 0],
      karta: [
        "~~~~~~~~~~~~~~~~",
        "~~~##......##~~~",
        "~~#..........#~~",
        "~~#..I....I..#~~",
        "~~#..........#~~",
        "~~~#...::...#~~~",
        "~~~#...::...#~~~",
        "~~~~#..::..#~~~~",
        "~~~~#..::..#~~~~",
        "~~~~~#.::.#~~~~~",
        "~~~~~~~::~~~~~~~"
      ],
      saker: [
        { typ: "blomma", x: 12, y: 2, flagga: "blomma_fyrudden" },
        { typ: "portal", x: 3, y: 2, vaken: true, om: "fyrTand", till: { varld: "hagringsoknen", rum: "oasen", x: 2, y: 2.4, riktning: "ner", namn: "Hägringsöknen" } },
        { typ: "piedestal", x: 7.5, y: 2.4, kraver: "solsten", flagga: "fyrTand", sten: "solsten", glodFarg: "y", ljusFarg: "255,210,120",
          fore: ["Fyrlampan. Glaset är putsat och blankt, men det är tomt där ljuset ska brinna.", "Här borde Solstenen ligga."],
          efter: [
            "Du lägger Solstenen i fyrlampan...",
            "...och en varm stråle sveper ut över havet. Solen går ner, natten kommer – och långt ute svarar en mistlur, och en till, och en till.",
            "Båtarna kommer hem! Nere i Fiskeläget tänds lyktorna en efter en.",
            "Du har tänt fyren på Solkusten!",
            "Mossmarken, Skymningsskogen, Frostfjället och Solkusten – alla fyra världarna lyser igen tack vare dig.",
            "Långt bort, i Mossmarkens tempel, mullrar det till. Som om något djupt under jorden har vaknat..."
          ],
          klar: ["Fyren lyser stadigt ut över havet. Långt borta guppar en liten båt på väg hem."],
          slutBanner: "Något har vaknat under Ljusets tempel..." }
      ]
    },

    fyrgrottan: {
      namn: "Fyrgrottan",
      inne: true,
      golv: "u",
      morker: 0.7,
      musik: "grotta",
      karta: [
        "VVVVVVVQQVVVVVVV",
        "VuuuuuuuuuuuuuuV",
        "Vu~~~uuuuuu~~~uV",
        "Vu~u~uuuuuu~u~uV",
        "Vu~~~uuuuuu~~~uV",
        "VuuuuuuuuuuuuuuV",
        "Vu~~~uuuuuu~~~uV",
        "Vu~u~uuuuuu~u~uV",
        "Vu~~~uu~~uu~~~uV",
        "VuuuuuuuuuuuuuuV",
        "VVVVVVVVVVVVVVVV"
      ],
      dorrar: [{ x: [7, 8], y: 0, till: { rum: "fiskelaget", x: 7.5, y: 7.4, riktning: "ner" } }],
      saker: [
        { typ: "fackla", x: 3, y: 3 },
        { typ: "fackla", x: 12, y: 3 },
        { typ: "fackla", x: 3, y: 7 },
        { typ: "fackla", x: 12, y: 7 },
        { typ: "fackla", x: 6, y: 9 },
        { typ: "fackla", x: 9, y: 9 },
        { typ: "utmaning", id: "lyktjakt", namn: "Lyktjakten", slag: "lyktor", tid: 15, x: 7.5, y: 4.5,
          pris: "hjarta", prisText: ["Du fick en hjärtbehållare!", "Fyrgrottans skatt, sparad åt den snabbaste lykttändaren."],
          text: ["En sten med en liten fyr inristad.", "Tänd alla sex lyktorna på 15 sekunder! Några står ute på öarna – kanske behövs något som brinner?"] }
      ]
    }
  }
};
