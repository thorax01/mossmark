// Bokstavslandet – bakom sagoboken i Biblioteket (Silverslottet), när prinsessan är fri.
//
// Bläckplumpen har kladdat ner sagoboken, och tre bokstäver har gömt sig. Rädda A, B och C,
// så öppnas vägen till Bläckplumpens kammare.
//
// Nya saker:
//   Bokstavsklossar: "sten" med figur bokstav_X och atom: "X". Rummets molekyl:
//   [[x, y, "X"], ...] säger vilken bokstav som ska ligga på vilken platta – då stavas ordet.
//   Bläckplumpen är en "haxa" med ord: true. Stava ordet på plattorna i hans kammare, så
//   blir han yr. När han flyttar sig hoppar bokstäverna tillbaka.
// Elaka: bläckklickar. Snälla: bokstäver, bokmaskar och pennor.

window.VARLDAR = window.VARLDAR || {};

VARLDAR.bokstavslandet = {
  ledtradar: [
    { inte: "aFri", text: "I Ordskogen (väster om Första sidan): knuffa bokstäverna så att det står SOL på plattorna." },
    { inte: "bFri", text: "På Kattkullen (öster om Första sidan): knuffa bokstäverna så att det står KATT på plattorna." },
    { inte: "bokLas", text: "I Bläckträsket (väster om Ordtorget) finns en kista med en nyckel. Den passar dörren i Ordtorgets östra vägg." },
    { inte: "cFri", text: "Bakom den låsta dörren vid Ordtorget sitter bokstaven C. Prata med den!" },
    { inte: "plumpBesegrad", text: "Bläckplumpen tål inte ordet TVÅL! Knuffa bokstäverna så att det står TVÅL på plattorna – då kan du slå honom." },
    { text: "Sagoboken är ren och fin igen! Se 🎒 för det som är kvar." }
  ],
  namn: "Bokstavslandet",
  start: { rum: "forstasidan", x: 2, y: 2.4, riktning: "ner" },
  vakna: { rum: "forstasidan", x: 7.5, y: 6.4, riktning: "upp" },
  vaknaText: ["Du vaknar mitt på en vit boksida.", "Berit: \"Där är du! Akta dig för bläckklickarna – de kladdar!\""],
  intro: [
    "Du öppnar sagoboken – och sugs rakt in bland sidorna!",
    "Allt är vitt som papper, och stora bokstäver står och pratar med varandra.",
    "Men överallt finns svarta kladd. Någon skrattar: \"Kladd, kladd, KLADD!\""
  ],
  farger: { T: "#f4efe0", t: "#ddd4bd" },
  flugFlagga: "plumpBesegrad",
  resa: { rum: "forstasidan", x: 7.5, y: 6.4 },
  hemligheter: [
    { rum: "glomdasidan", namn: "Den glömda sidan", ledtrad: "I Första sidans södra kant har en hylla spruckit. Skjut på den!" }
  ],
  musik: "bokstav",
  golv: "S",

  rum: {
    forstasidan: {
      namn: "Första sidan",
      plats: [1, 2],
      dorrar: [{ x: 12, y: 10, till: { rum: "glomdasidan", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "&&&&&&&SS&&&&&&&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SS&SSSSSSSS&SS&",
        "&SSSSSSSSSSSSSS&",
        "SSSSSSSSSSSSSSSS",
        "&SSSSSSSSSSSSSS&",
        "&SS&SSSSSSSS&SS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&&&&&&&&&&&&K&&&"
      ],
      saker: [
        { typ: "portal", figur: "sagobok", x: 2, y: 1, vaken: true, till: { varld: "slottet", rum: "biblioteket", x: 11.5, y: 7.4, riktning: "vanster", namn: "Silverslottet (Biblioteket)" } },
        { typ: "npc", namn: "Bokmasken Berit", figur: "snigel", byt: { p: "l", P: "g" }, x: 5, y: 2, prat: [
          { om: "plumpBesegrad", rader: ["Mums! Nu kan jag läsa alla sagor igen. Jag äter dem inte, jag lovar!"] },
          { rader: [
            "Hej! Jag är Berit, en bokmask. Jag har läst varenda bok i hela landet.",
            "Bläckplumpen kladdar ner allting! Tre bokstäver har gömt sig: A, B och C.",
            "A är i Ordskogen i väster och B på Kattkullen i öster. Där ska man stava ord!",
            "Knuffa bokstavsklossarna till plattorna så att ordet blir rätt."
          ] }
        ] },
        { typ: "npc", namn: "Pennan Britta", figur: "guldpenna", byt: { y: "o", Y: "n" }, x: 11, y: 7, prat: [
          { om: "plumpBesegrad", rader: ["Nu kan jag skriva nya sagor igen. Den första handlar om dig!"] },
          { rader: [
            "Hej! Jag är Britta, en blyertspenna.",
            "Bläckplumpen är rädd för ett enda ord: TVÅL! För då blir han ren.",
            "Och bakom den spruckna hyllan i södra kanten finns en glömd sida..."
          ] }
        ] },
        { typ: "bagge", figur: "klick", fart: 0.5, poang: 15, x: 9, y: 8 },
        { typ: "blomma", x: 13, y: 2, flagga: "blomma_forstasidan" }
      ]
    },

    ordskogen: {
      namn: "Ordskogen",
      plats: [0, 2],
      platta: "aFri",
      grind: "aFri",
      molekyl: [[6, 3, "S"], [7, 3, "O"], [8, 3, "L"]],
      plattaText: ["S – O – L. Det står SOL!", "Solen skiner, och grinden öppnas. Bokstaven A är fri!"],
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSS___SSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSSS",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&WWGGWWSSSSSSSS&",
        "&WSSSSWSSSSSSSS&",
        "&&&&&&&&&&&&&&&&"
      ],
      saker: [
        { typ: "sten", figur: "bokstav_L", atom: "L", x: 4, y: 6 },
        { typ: "sten", figur: "bokstav_S", atom: "S", x: 8, y: 6 },
        { typ: "sten", figur: "bokstav_O", atom: "O", x: 11, y: 6 },
        { typ: "npc", namn: "Bokstaven A", figur: "bokA", x: 3.5, y: 9, prat: [
          { om: "plumpBesegrad", rader: ["A som i ANNORLUNDA BRA! Tack för allt!"] },
          { om: "aFri", rader: [
            "A! Fri! Tack! Jag är bokstaven A – den första av alla.",
            "Bläckplumpen kastar bläckklickar. Käppen bara kladdar ner sig på honom.",
            "Men om du stavar TVÅL i hans kammare blir han så rädd att han blir alldeles yr!"
          ] },
          { rader: [
            "Hjälp! Jag är inlåst!",
            "Grinden öppnas om det står SOL på plattorna där uppe. S först, sedan O, sist L.",
            "Om en kloss fastnar: gå ut och in igen, så ligger de där de låg först."
          ] }
        ] },
        { typ: "bagge", figur: "klick", fart: 0.5, poang: 15, x: 12, y: 2 },
        { typ: "kista", x: 13, y: 9, om: "aFri", flagga: "kistaOrdskog", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den luktar nytryckt bok."] }
      ]
    },

    kattkullen: {
      namn: "Kattkullen",
      plats: [2, 2],
      platta: "bFri",
      grind: "bFri",
      molekyl: [[5, 3, "K"], [6, 3, "A"], [7, 3, "T"], [8, 3, "T"]],
      plattaText: ["K – A – T – T. Det står KATT!", "Mjau! En katt hoppar fram ur boken och öppnar grinden. Bokstaven B är fri!"],
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSWWWWS&",
        "&SSSS____SWSSWS&",
        "&SSSSSSSSSWSSWS&",
        "SSSSSSSSSSWGGWS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&&&&&&&&&&&&&&&&"
      ],
      saker: [
        { typ: "sten", figur: "bokstav_T", atom: "T", x: 3, y: 7 },
        { typ: "sten", figur: "bokstav_K", atom: "K", x: 6, y: 7 },
        { typ: "sten", figur: "bokstav_A", atom: "A", x: 9, y: 7 },
        { typ: "sten", figur: "bokstav_T", atom: "T", x: 12, y: 7 },
        { typ: "npc", namn: "Bokstaven B", figur: "bokB", x: 11.5, y: 3.5, prat: [
          { om: "plumpBesegrad", rader: ["B som i BÄST! Det är du!"] },
          { om: "bFri", rader: [
            "B! Tack! Jag är bokstaven B.",
            "Bokstaven C är inlåst i Bokstavsfängelset. Dörren finns vid Ordtorget.",
            "Nyckeln tappade Bläckplumpen i Bläckträsket!"
          ] },
          { rader: [
            "Hjälp! Grinden öppnas om det står KATT på plattorna.",
            "K, A, T, T – från vänster till höger. Det finns två T, och båda duger."
          ] }
        ] },
        { typ: "bagge", figur: "klick", fart: 0.5, poang: 15, x: 4, y: 9 },
        { typ: "blomma", x: 1, y: 1, flagga: "blomma_kattkullen" }
      ]
    },

    ordtorget: {
      namn: "Ordtorget",
      plats: [1, 1],
      grind: ["aFri", "bFri", "cFri"],
      las: {
        flagga: "bokLas",
        lastText: ["Dörren till Bokstavsfängelset är låst. Därinne viskar någon: \"C, C, C...\""],
        oppnaText: ["Nyckeln passar! Dörren bläddras upp som en sida i en bok."]
      },
      dorrar: [{ x: 15, y: 5, till: { rum: "fangelset", x: 7.5, y: 8.4, riktning: "upp" } }],
      karta: [
        "&&&&&&&GG&&&&&&&",
        "&SSSSSSSSSSSSSS&",
        "&S&SSSSSSSSSS&S&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "SSSSSSSSSSSSSSSL",
        "&SSSSSSSSSSSSSS&",
        "&S&SSSSSSSSSS&S&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&&&&&&&SS&&&&&&&"
      ],
      saker: [
        { typ: "portal", figur: "rakneboken", x: 12, y: 3, om: "plumpBesegrad", till: { varld: "sifferlandet", rum: "raknegarden", x: 2, y: 2.4, riktning: "ner", namn: "Sifferlandet" } },
        { typ: "npc", namn: "Ordboken Olle", figur: "sagobok", x: 10, y: 3, prat: [
          { om: "plumpBesegrad", rader: ["Nu stämmer alla ord igen. Från A till Ö!"] },
          { rader: [
            "Hm. Jag är Olle, en ordbok. Jag kan alla ord som finns.",
            "Porten norrut leder till Bläckplumpens kammare. Den öppnas när A, B och C är fria.",
            "TVÅL. Det betyder något man tvättar sig med. Det är Bläckplumpens värsta ord!"
          ] }
        ] },
        { typ: "bagge", figur: "klick", jagar: true, fart: 0.48, poang: 15, x: 4, y: 6 },
        { typ: "bagge", figur: "klick", fart: 0.5, poang: 15, x: 11, y: 8 }
      ]
    },

    blacktrasket: {
      namn: "Bläckträsket",
      plats: [0, 1],
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&SSSSSSSSSSSSSS&",
        "&S&&&&&&SSSSSSS&",
        "&S&SSSS&SSS&SSS&",
        "&S&SSSS&SSSSSSS&",
        "&S&SSSS&SSSSSSSS",
        "&S&&&S&&SSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSS&SSSSS&SSSS&",
        "&SSSSSSSSSSSSSS&",
        "&&&&&&&&&&&&&&&&"
      ],
      saker: [
        { typ: "kista", x: 4, y: 4, flagga: "kistaBlack2", innehall: "nyckel",
          text: ["Du hittade en nyckel formad som ett C!", "Den passar nog Bokstavsfängelsets dörr."] },
        { typ: "npc", namn: "Suddet Sigge", figur: "bokstav_C", byt: { y: "P", Y: "p", B: "w" }, x: 12, y: 2, prat: [
          { om: "kistaBlack2", rader: ["Bra! Spring nu till Ordtorget och släpp ut C!"] },
          { rader: [
            "Hej! Jag är Sigge, ett suddgummi. Jag suddar bort kladd – men inte så här mycket!",
            "Bläckplumpen tappade en nyckel innanför hyllorna. Ingången är på södra sidan.",
            "Bläckklickarna är kladdiga. Slå bort dem!"
          ] }
        ] },
        { typ: "bagge", figur: "klick", jagar: true, fart: 0.48, poang: 15, x: 10, y: 7 },
        { typ: "bagge", figur: "klick", fart: 0.5, poang: 15, x: 5, y: 8 },
        { typ: "bagge", figur: "klick", fart: 0.5, poang: 15, x: 13, y: 9 },
        { typ: "blomma", x: 14, y: 1, flagga: "blomma_blacktrasket" }
      ]
    },

    fangelset: {
      namn: "Bokstavsfängelset",
      inne: true,
      morker: 0.25,
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&SSSSSSSSSSSSSS&",
        "&SS&SSSSSSSS&SS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SS&SSSSSSSS&SS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&&&&&&&QQ&&&&&&&"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "ordtorget", x: 14, y: 5, riktning: "vanster" } }],
      saker: [
        { typ: "npc", namn: "Bokstaven C", figur: "bokC", x: 7.5, y: 2.5, prat: [
          { om: "plumpBesegrad", rader: ["C som i CYKEL, CITRON och COOLAST! Tack!"] },
          { om: "cFri", rader: ["C! Nu är vi alla tre fria! Porten till Bläckplumpens kammare står öppen!"] },
          { satt: "cFri", poang: 100, rader: [
            "C! Du hittade mig! Jag trodde att jag skulle bli bortkladdad!",
            "Jag är bokstaven C. Är A och B fria också? Hurra!",
            "Nu när vi alla tre är fria öppnas porten till Bläckplumpens kammare, norr om Ordtorget.",
            "Stava TVÅL på plattorna där inne – T, V, Å, L – så blir han alldeles yr!"
          ] }
        ] },
        { typ: "bagge", figur: "klick", jagar: true, fart: 0.48, poang: 15, x: 3, y: 6 },
        { typ: "bagge", figur: "klick", jagar: true, fart: 0.48, poang: 15, x: 12, y: 6 },
        { typ: "guld", x: 5, y: 5, varde: 50, flagga: "fangelseGuldA" },
        { typ: "guld", x: 10, y: 5, varde: 50, flagga: "fangelseGuldB" }
      ]
    },

    kammaren: {
      namn: "Bläckplumpens kammare",
      plats: [1, 0],
      molekyl: [[6, 6, "T"], [7, 6, "V"], [8, 6, "Å"], [9, 6, "L"]],
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSS____SSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&&&&&&&SS&&&&&&&"
      ],
      saker: [
        { typ: "sten", figur: "bokstav_AA", atom: "Å", x: 3, y: 8, inte: "plumpBesegrad" },
        { typ: "sten", figur: "bokstav_L", atom: "L", x: 5, y: 8, inte: "plumpBesegrad" },
        { typ: "sten", figur: "bokstav_T", atom: "T", x: 10, y: 8, inte: "plumpBesegrad" },
        { typ: "sten", figur: "bokstav_V", atom: "V", x: 12, y: 8, inte: "plumpBesegrad" },
        { typ: "haxa", figur: "plump", namn: "Bläckplumpen", x: 7, y: 1.5, hp: 3, flagga: "plumpBesegrad", inte: "plumpBesegrad",
          kast: "blackklick", kastFarg: "60,80,160", kastPunkt: [16, 16], ord: true, yrTid: 170,
          platser: [[2, 1.5], [7, 1.5], [12, 1.5], [2, 3.5], [12, 3.5]],
          hjalpare: { namn: "Bokstaven A", figur: "bokA", kast: "bokstav" },
          halsning: [
            "KLADD KLADD! VEM ÄR DET SOM STÖR MIG I MIN KAMMARE?",
            "Jag är Bläckplumpen! Jag ska kladda ner varenda sida i hela sagoboken!",
            "Och du har släppt mina bokstäver! Nu ska du få bli kladdig du också!"
          ],
          igen: ["KLADD! Tillbaka för att bli nedkladdad?"],
          skoldText: ["Käppen kladdar bara ner sig i bläcket!", "Bläckplumpen är rädd för ett ord. Stava TVÅL på plattorna – T, V, Å, L!"],
          ordText: ["T – V – Å – L. Det står TVÅL!", "Bläckplumpen skriker och blir alldeles yr. Slå till nu!"],
          ordKort: "TVÅL! Slå till!",
          traffKort: ["Aj! Han blev lite blekare!", "Aj aj! Han är nästan grå nu!"],
          slut: [
            "Bläckplumpen krymper och krymper tills han är en liten, snäll prick.",
            "\"Snyft... Jag ville bara vara med i sagorna. Men ingen skrev om en bläckplump.\"",
            "Bokstäverna hoppar fram. \"Vi skriver en saga om dig! Om en bläckplump som blev snäll!\"",
            "Bläckplumpen ler – och gör den finaste punkten i hela boken."
          ] },
        { typ: "npc", namn: "Bläckplumpen", figur: "plump", stor: true, x: 7, y: 2, om: "plumpBesegrad", prat: [
          { rader: [
            "Hej... förlåt för allt kladd, lilla vän.",
            "Ta den gyllene pennan som minne. Den skriver bara snälla ord."
          ] }
        ] },
        { typ: "npc", namn: "Bokstaven A", figur: "bokA", x: 4, y: 5, om: "plumpBesegrad", prat: [
          { rader: ["A! Bläckplumpen är en jättefin punkt i slutet av varje saga nu."] }
        ] },
        { typ: "npc", namn: "Bokstaven B", figur: "bokB", x: 11, y: 5, om: "plumpBesegrad", prat: [
          { rader: ["B! Kom tillbaka och läs vår nya saga!"] }
        ] },
        { typ: "sak", sak: "hjarta", x: 5, y: 8, om: "plumpBesegrad", inte: "hjartaPlump", flagga: "hjartaPlump",
          text: ["Bläckplumpen tappade en hjärtbehållare!", "Du orkar lite mer nu."] },
        { typ: "kista", x: 10, y: 8, om: "plumpBesegrad", flagga: "kistaPlump", innehall: "guldpenna",
          text: ["Du fick den gyllene pennan!", "Den skriver bara snälla ord."] }
      ]
    },

    glomdasidan: {
      namn: "Den glömda sidan",
      inne: true,
      morker: 0.35,
      molekyl: [[6, 5, "M"], [7, 5, "U"], [8, 5, "S"]],
      platta: "musStavat",
      plattaText: ["M – U – S. Det står MUS!", "En liten mus tittar fram och pekar på kistan."],
      karta: [
        "&&&&&&&&&&&&&&&&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SS&SSSSSSSS&SS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSS___SSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&SSSSSSSSSSSSSS&",
        "&&&&&&&QQ&&&&&&&"
      ],
      dorrar: [{ x: [7, 8], y: 10, till: { rum: "forstasidan", x: 12, y: 9, riktning: "upp" } }],
      saker: [
        { typ: "sten", figur: "bokstav_S", atom: "S", x: 4, y: 7 },
        { typ: "sten", figur: "bokstav_M", atom: "M", x: 8, y: 7 },
        { typ: "sten", figur: "bokstav_U", atom: "U", x: 11, y: 7 },
        { typ: "kista", x: 7.5, y: 2, om: "musStavat", flagga: "kistaGlomd", innehall: "hjarta",
          text: ["Du hittade en hjärtbehållare!", "Den låg på en sida som ingen har läst på hundra år."] },
        { typ: "npc", namn: "Lilla musen Mira", figur: "leksaksmus_1", byt: { L: "e" }, x: 11, y: 3, om: "musStavat", prat: [
          { rader: ["Pip! Du stavade mitt namn – nästan! Jag heter Mira, men jag ÄR en mus. Kistan är din!"] }
        ] },
        { typ: "npc", namn: "Bokmärket Bosse", figur: "guldpenna", byt: { y: "r", Y: "R" }, x: 2, y: 8, prat: [
          { rader: ["Hej! Det här är den glömda sidan. Stava MUS på plattorna, så händer det något!"] }
        ] }
      ]
    }
  }
};
