// grafik.js – all pixelgrafik i Mossmark ritas här med kod (inga bildfiler).
//
// Färger anges med ett tecken (se BAS nedan) eller som "#rrggbb". Figurer
// ("sprites") är listor med strängar där varje tecken är en pixel och "." är
// genomskinligt. Symmetriska figurer skrivs bara som vänstra halvan (8 tecken)
// och speglas. Marken ("rutor") ritas av små funktioner längre ner.
//
// Teman byter färgerna i efterhand, så allt (även nya figurer) får rätt tema
// automatiskt. En värld kan också byta några färger (t.ex. blågrönt gräs).
//
// Två stilar: "modern" (mjuka former, färgade konturer, fler toner – ljus och
// skuggor läggs på i js/effekter.js) och "klassisk" (ren 8-bitarsstil).

var Grafik = (function () {
  "use strict";

  // ---------- Grundpalett ----------
  var BAS = {
    k: "#1b1b2a", // kontur / nästan svart
    w: "#f4efe0", // vitt
    s: "#f2c29b", // hud
    S: "#c98b6b", // hud, skugga
    r: "#c8504a", // röd
    R: "#8a3036", // mörkröd
    o: "#e08a3c", // orange
    y: "#f2d15f", // gul
    Y: "#b8902e", // mörkgul / mässing
    G: "#2f6b3a", // mörkgrön
    g: "#4f9a48", // grön
    l: "#8ccf5a", // ljusgrön
    m: "#8a8f52", // trollhud
    M: "#5d6236", // trollhud, skugga
    b: "#3b6fb6", // blå
    B: "#24406e", // mörkblå
    c: "#6fc1e0", // cyan
    C: "#b8e6f2", // ljuscyan
    n: "#7a4a2a", // brun
    N: "#4a2c1c", // mörkbrun
    t: "#c9a46a", // ljusbrun / stig
    T: "#e6cf9a", // sand
    e: "#8b8f99", // grå
    E: "#565a66", // mörkgrå
    L: "#c3c6cc", // ljusgrå
    p: "#8a5aa8", // lila
    P: "#e59ab0", // rosa
    v: "#2e2540"  // djup lila (mörker)
  };

  // ---------- Teman ----------
  function tillRgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function tillHex(c) {
    return "#" + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join("");
  }
  var MOSSA = ["#17241a", "#3b5530", "#7f9a4c", "#d2dca0"];

  var TEMAN = {
    dag: { namn: "Dag", bakgrund: "#1b1b2a", gor: function (c) { return c; } },
    skymning: { namn: "Skymning", bakgrund: "#1d1830", gor: function (c) {
      var m = [78, 52, 120];
      return [c[0] * 0.72 + m[0] * 0.28, c[1] * 0.68 + m[1] * 0.28, c[2] * 0.74 + m[2] * 0.3];
    } },
    mossgron: { namn: "Mossgrön", bakgrund: "#17241a", gor: function (c) {
      var lum = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
      return tillRgb(MOSSA[lum < 62 ? 0 : lum < 122 ? 1 : lum < 188 ? 2 : 3]);
    } }
  };

  var tema = "dag";
  var modern = true;
  var varldFarger = null;
  var farger = {};
  var cache = {};

  function berakna() {
    farger = {};
    cache = {};
    Object.keys(BAS).forEach(function (k) {
      var hex = (varldFarger && varldFarger[k]) || BAS[k];
      farger[k] = tillHex(TEMAN[tema].gor(tillRgb(hex)));
    });
  }
  function satTema(namn) { if (!TEMAN[namn]) namn = "dag"; tema = namn; berakna(); }
  function satStil(namn) { modern = namn !== "klassisk"; berakna(); }
  function satVarldsfarger(f) { varldFarger = f || null; berakna(); }

  function farg(ch) {
    if (ch && ch.charAt(0) === "#") return ch;
    return farger[ch] || farger.k;
  }
  // Blandar två färger (tecken eller hex). t = 0 ger a, t = 1 ger b.
  function blanda(a, b, t) {
    var nyckel = "~" + a + b + t;
    if (farger[nyckel]) return farger[nyckel];
    var x = tillRgb(farg(a)), y = tillRgb(farg(b));
    var ut = tillHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]);
    farger[nyckel] = ut;
    return ut;
  }

  // ---------- Figurer ----------
  function sym(rader) { return rader.map(function (r) { return r + r.split("").reverse().join(""); }); }
  function med(rader, fran, nya) { return rader.slice(0, fran).concat(nya, rader.slice(fran + nya.length)); }

  var SP_NER = sym([
    "......kk", "....kkbb", "...kbbbb", "...kbnnn", "...kbsks", "...kbsss", "....koss", "...koooo",
    "..kbbboo", "..ksbbbo", "..ksbbbb", "...kbbnn", "...kbbbb", "....kNNk", "....kNNk", "....kkk."
  ]);
  var SP_UPP = sym([
    "......kk", "....kkbb", "...kbbbb", "...kbbbb", "...kbbbb", "...kBbbb", "....kBBB", "...koooo",
    "..kbbbbb", "..ksbbbb", "..ksbbbb", "...kbbnn", "...kbbbb", "....kNNk", "....kNNk", "....kkk."
  ]);
  var BEN_2 = ["....kNNkkNNk....", "....kkk.kNNk....", "........kkk....."];
  var BEN_3 = ["....kNNkkNNk....", "....kNNk.kkk....", ".....kkk........"];
  var SP_SIDA = [
    "......kkkk......", ".....kbbbbkk....", "....kbbbbbbbk...", "....kbbbnnnnk...",
    "....kbbsskssk...", "....kbbsssssk...", ".....kbossok....", "....koooooook...",
    "...kobbbbbbk....", "...kobbbbsbk....", "....kbbbbsbk....", "....kbbnnnnk....",
    "....kbbbbbbk....", ".....kNNkNNk....", ".....kNNkNNk....", ".....kkk.kkk...."
  ];
  var SIDA_BEN_2 = [".....kNNNNk.....", "......kNNk......", "......kkkk......"];
  var SIDA_BEN_3 = ["....kNNk.kNNk...", "....kkk...kkk...", "................"];

  var UGGLA = sym([
    "........", "...kk...", "...knk..", "...knnkk", "..knnnnn", "..knwwkn", "..knwkwn", "..knwwwn",
    "..knnnny", "..kntnnn", "..kntTnn", "..knttTt", "...knttt", "....knnn", "....kyk.", "........"
  ]);
  var TROLL = sym([
    "....kkkk", "...kGgGg", "..kGgGlg", "..kGmmmm", ".kGmmykm", ".kmmmmmS", ".kmmmmSS", ".kmmmmSS",
    "..kmmwmm", "..kmmmkk", ".kMmmmmm", "kMMmmmmm", "kmkMmmmm", "kk.kMMmm", "...kMMk.", "...kkkk."
  ]);
  var BAGGE = sym([
    "........", "........", "....k..k", ".....kkk", "....kEEE", "..k.kppp", "...kpppp", "..kkpPpp",
    "...kpPpp", "..kkpppp", "...kpppp", "....kppp", ".....kkk", "........", "........", "........"
  ]);
  var GRODA = sym([
    "........", "........", "........", "..kkk...", ".kwwwk..", ".kwkwkkk", ".kgggggg", "kggglggg",
    "kgggllll", "kgkkkkkk", "kgggglll", ".kgggggg", "kgkkgggg", "kgk.kggg", "kk...kkk", "........"
  ]);
  var KRABBA = sym([
    "........", "........", "........", ".kk.....", "krrk....", "krk.....", ".krk..kk", "..krkkwk",
    "...krrrr", "..krrrrr", ".krRrrrr", "..kRRRRR", ".k.k.k.k", "k.k.k...", "........", "........"
  ]);
  var KRABBA_STOR = sym([
    "........", "......ky", ".kk...ky", "krrk..kk", "krk....k", ".krk.kkr", "..krkrkw", "...krrrr",
    "..krrrrr", ".krRrrrr", "krrRrrrr", ".kRRRRRR", "..kRRRRR", ".k.k.k.k", "k.k.k...", "........"
  ]);
  var MUMIE = sym([
    "........", "......kk", ".....kww", "....kwLw", "....kwcw", "....kwww", "....kLww", "...kkwLw",
    "..kwwwww", ".kwLkwLw", ".kw.kwww", "..k.kLww", "....kwwL", "....kwkw", "....kwkw", "....kk.k"
  ]);
  var FARAO = sym([
    ".......k", ".....kky", "....kyby", "...kybyy", "...kykww", "..kybkrw", "..kybkww", "..kyykLw",
    "...kkwww", "..kwwwyy", ".kwLwyby", ".kw.kwww", "....kwLw", "....kwww", "....kwkw", "....kk.k"
  ]);
  var PINGVIN = sym([
    "........", "......kk", ".....kEE", "....kEEE", "....kEwk", "....kEEo", "...kEEww", "...kEwww",
    "..kEEwww", "..kEEwww", "..kEEwww", "...kEwww", "...kEEww", "....kEEw", "....kook", "...koo.."
  ]);
  var ISBJORN = sym([
    "........", "..kk....", ".kLwkkkk", ".kwwwwww", "..kwkwww", "..kwwwww", "..kwwwkk", "...kwwwk",
    "..kwwwww", ".kwwwwww", ".kwLwwww", ".kwwwwww", ".kwwwwww", "..kwwkww", "..kwwkww", "..kkk.kk"
  ]);
  var ISKUNG = sym([
    "...y.y.y", "...yyyyy", "...kyyyy", "..kCCCCC", "..kCbCCC", "..kCCCCC", "..kwwwww", "..kwwCww",
    ".kcwwwww", "kcCcwwww", "kcCccwww", ".kcCcccc", ".kcCcCcc", ".kcCcCcc", "..kcccCc", "..kkkkkk"
  ]);
  // Tonstaden
  var TRUMPET = sym([
    "........", "......kk", "......ky", ".....kyy", "...kkyyy", "..kyyyyy", "..kykkyy", ".kyykryy",
    ".kyyyyyy", ".kyykkkk", ".kyyyyyy", "..kyyyyy", "..kYyyyy", "...kYYyy", "....kkkk", "........"
  ]);
  var TRUMMA = sym([
    "........", ".k......", "..k.....", "...kkkkk", "..kwwwww", "..kLwwww", "..kkrrrr", "..krkkrr",
    "..krrrrr", "..kyrrry", "..kryrrr", "..krryrr", "..kyrrry", "..krrrrr", "...kkkkk", "...k...k"
  ]);
  var GITARR = sym([
    "......kk", "......kn", "......kn", "......kn", ".....kkn", "....knnn", "...knnnn", "...knwkn",
    "....knnn", "...knnnn", "..knnnkk", "..knnnkk", "..knnnnn", "...knnnn", "....kkkk", "........"
  ]);
  var CELLO = sym([
    "......kk", "......kN", "......kN", "......kN", "....kkkN", "...knnnn", "..knnnnn", "..knwknn",
    "..knnnnn", "...knnnn", "..knnnkn", "..knnnkn", ".knnnnnn", ".knnnnnn", "..kknnnk", "......kk"
  ]);
  // Kaktusdalen
  var KO = sym([
    "........", ".kL.....", "..kkkkkk", ".kwwwkww", ".kwkwwww", "..kwwwww", "..kPPPPP", "..kPkPPP",
    "...kkkkk", "..kwwkkw", ".kwkkwww", ".kwwwwww", ".kwwwkkw", "..kkwwww", "..kwk.kw", "..kk..kk"
  ]);
  var SKURK = sym([
    "........", "....kkkk", "...kNNNN", ".kkNNNNN", "...kssks", "...kssss", "...krrrr", "...krwrr",
    "..kNNNNN", ".kNNNyNN", ".ksNNNNN", "..kNNNNN", "...knnnn", "...knnkn", "...kNNkN", "...kk.kk"
  ]);
  var BANDIT = sym([
    "...kkkkk", "..kNNNNN", "..kNyNNN", "kkkkkkkk", "...kssss", "...kskss", "...kssss", "...kkkkk",
    "..kRRRRR", ".kRRyRRR", ".ksRRRRR", "..kNNyNN", "..kNNNNN", "...kNNkN", "...kNNkN", "...kk.kk"
  ]);
  // Bubbellabbet
  var BUNSEN = sym([
    "........", ".......c", "......cb", "......cb", ".....kby", ".....kkk", ".....kLE", ".....kLE",
    ".....kLE", "...kkkkk", "..kEEEEE", "..kEkrEE", "..kEEEEE", ".kEEkkkk", ".kEEEEEE", ".kkkkkkk"
  ]);
  var BYRETT = sym([
    ".....kkk", ".....kww", ".....kcc", ".....krc", ".....kcc", ".....kkc", ".....kcc", ".....kcc",
    ".....kcc", ".....kcc", ".....kcc", "...kkkkk", "....kEkk", "......kc", "......kc", ".......k"
  ]);
  var PROVROR = sym([
    "........", "....kkkk", "....kCww", "....kCww", "....kCkw", "....kCww", "....kppp", "....kppk",
    "....kppp", "....kppp", "....kppp", ".....kpp", "......kk", "........", "........", "........"
  ]);
  var PIPETT = sym([
    "......kk", ".....krr", ".....kkr", ".....krr", "......kk", "......kw", "......kw", "......kw",
    "......kc", "......kc", "......kc", "......kc", ".......k", "........", "........", "........"
  ]);
  var FORSKARE = sym([
    "...L.L.L", "..LwLwLw", "..kLLLLL", "..ksssss", "..kcckss", "..ksssss", "...kskkk", "....kwww",
    "..kwwwww", ".kwwwgww", ".kswwwww", "..kwwwww", "..kwwwww", "...kNNkN", "...kNNkN", "...kk.kk"
  ]);
  var ORN = sym([
    "........", "........", "........", "k.......", "kek.....", "kLek....", ".kLek..k", ".kLLek.k",
    "..kLLekw", "...kLLek", "....kLLL", ".....kLy", "......kk", ".......k", "........", "........"
  ]);
  // Havsdjupet
  var SJOJUNGFRU = sym([
    "........", "....kkkk", "...krrrr", "..krrrrr", "..krssss", "..krsbss", "..krssss", "..krrssP",
    "..krsPPs", "..kskPPs", "...ksccc", "....kccc", "....kcgc", "....kccg", "...kkkcc", "..kcccck"
  ]);
  var FISK = [
    "................", "................", "................", ".....kkkkkk.....",
    "...kkooooook..kk", "..kowkoyoyookkok", ".koookoyoyoooook", ".kooooooooooooko",
    "..kooooyoyookkok", "...kkoooookk.kk.", ".....kkkkkk.....", "................",
    "................", "................", "................", "................"
  ];
  var HUMMER = sym([
    "........", ".kk.....", "krrk....", "kr.rk...", "krrrk...", ".kkrk...", "...krkkk", "...kkwkr",
    "....krrr", "....kRrr", "....krRr", "....kRrr", "....krRr", ".....krr", "....krrr", "...kkkkk"
  ]);
  var NEPTUN = [
    "....y.y.y..y.y.y", "....yyyyy..y.y.y", "...kssssk..yyyyy", "...kbssbk....y..",
    "...kssssk....y..", "..kwwwwwwk...y..", ".kcwwwwwwck..y..", ".kccwwwwccksssy.",
    ".kccswwsccck.y..", ".kcccwwcccck.y..", ".kcccccccck..y..", "..kcYcccYck..y..",
    "..kccccccck..y..", "..kbbbbbbbk..y..", "..kbbkbbkbk..y..", "...kkkkkkk...k.."
  ];
  var SKUGGA = sym([
    "......kk", "....kkvv", "...kvvvv", "..kvvvvv", "..kvvvvv", ".kvvvyyv", ".kvvvyvv", "kvvvvvvv",
    "kvvpvvvv", "kvvvvvvp", ".kvvvvvv", "kvvvvpvv", "kvvkvvvv", "kvk.kvvk", "kk...kvk", "......k."
  ]);

  var FIGURER = {
    sp_ner_1: SP_NER,
    sp_ner_2: med(SP_NER, 13, BEN_2),
    sp_upp_1: SP_UPP,
    sp_upp_2: med(SP_UPP, 13, BEN_2),
    sp_sida_1: SP_SIDA,
    sp_sida_2: med(SP_SIDA, 13, SIDA_BEN_2),
    sp_ner_3: med(SP_NER, 13, BEN_3),
    sp_upp_3: med(SP_UPP, 13, BEN_3),
    sp_sida_3: med(SP_SIDA, 13, SIDA_BEN_3),

    gumma: sym([
      "......kk", ".....kLL", "....kLLL", "...kLLLL", "...kLLss", "...kssks", "...kssss", "....kssr",
      "...kpppp", "..kpPppp", "..kspppp", "..kspppp", "...kpppp", "...kpppp", "...kNNNk", "....kkk."
    ]),
    fiskare: sym([
      "........", ".....kkk", "....kyyy", "...kyyyy", ".kkyyyyy", "kyyyyyyy", ".kkkssss", "...kskss",
      "...kssss", "...kwwws", "..ktwwww", "..kttwww", "..ksttTt", "...ktttt", "...kNNkk", "....kkk."
    ]),
    uggla: UGGLA,
    uggla_blink: med(UGGLA, 5, sym(["..knnnnn", "..knkkkn", "..knnnnn"])),
    groda: GRODA,
    groda_2: ["................"].concat(GRODA.slice(0, 13), GRODA.slice(14)),
    igelkott: sym([
      "........", "........", "......k.", "....k.kN", "...kNkNN", "..kNNNnN", ".kNnNNNN", ".kNNNNnN",
      "kNNnNNss", "kNNNNsks", "kNNNNsss", ".kNNsssS", ".kNNNssk", "..kNNsSS", "...kkkkk", "........"
    ]),
    snigel: [
      "................", "................", "................", "................",
      ".....kkkkk......", "....kPPPPPk.....", "...kPpppppPk....", "...kPpkkkpPk..k.",
      "...kPpkPPpPk.kwk", "...kPppppPPk.kkk", "....kPPPPPk...sk", "..kkkkkkkkkkkssk",
      ".kssssssssssssk.", "kSSSSSSSSSSSSk..", ".kkkkkkkkkkkk...", "................"
    ],
    hager: [
      "................", "........kk......", ".......kLLk.....", ".......kLkLkkk..",
      ".......kLLLyyyk.", "........kLkkkk..", "........kLk.....", ".......kLLk.....",
      "......kLLLLk....", ".....kLLeLLk....", "....kLLeeLLk....", "....kLeeLLk.....",
      ".....kkLLk......", ".......kYk......", ".......kYk......", "......kkYkk....."
    ],
    bagge_1: BAGGE,
    bagge_2: med(BAGGE, 5, sym(["...kkppp", "..k.pppp", "...kpPpp", "..k.pPpp", "...kpppp", "..k.pppp"])),
    fladdermus_1: sym([
      "........", "........", "........", "k.......", "kk......", "kvk...k.", "kvvk..kp", ".kvvk.kp",
      ".kvvvkpp", "..kvvprp", "...kkppp", ".....kpp", "......kk", "........", "........", "........"
    ]),
    fladdermus_2: sym([
      "........", "........", "........", "........", "......k.", "......kp", ".....kpp", "..kkkkpp",
      ".kvvvprp", "kvvvvppp", "kvvkvkpp", "kvk.k.kk", "kk......", "........", "........", "........"
    ]),
    troll_1: TROLL,
    troll_2: med(TROLL, 14, ["..kMMk....kMMk..", "..kkkk....kkkk.."]),
    troll_3: med(TROLL, 14, ["....kMMkkMMk....", "....kkkkkkkk...."]),
    troll_arg: med(TROLL, 4, sym([".kGmmkkm"])),
    troll_yr: med(TROLL, 4, sym([".kGmmwkm"])),
    skugga_1: SKUGGA,
    skugga_2: med(SKUGGA, 12, sym(["kvvvkvvv", ".kvk.kvk", "..k...k."])),
    skugga_3: med(SKUGGA, 12, sym(["kvvvvkvv", "kvk.kvvk", ".k...kk."])),
    orn_1: ORN,
    orn_2: sym([
      "........", "........", "...kk...", "..kLek..", "..kLLek.", "...kLLek", "....kLLk", ".....kLk",
      "......kw", "......kL", ".....kLL", ".....kLy", "......kk", ".......k", "........", "........"
    ]),
    orn_sitt: sym([
      "........", "........", "........", "......kk", ".....kLw", ".....kLL", ".....kLy", "....kLLk",
      "...kLLLe", "...kLLee", "...kLeee", "....kLee", ".....kkk", "......yk", ".....ky.", "........"
    ]),
    krabba_1: KRABBA,
    krabba_2: med(KRABBA, 3, sym(["kk......", "krk.....", "krrk....", ".krk..kk"])),
    krabba_stor_1: KRABBA_STOR,
    krabba_stor_2: med(KRABBA_STOR, 13, sym(["k.k.k.k.", ".k.k.k.."])),
    krabba_stor_yr: med(KRABBA_STOR, 6, sym(["..krkrkk"])),
    krabba_stor_arg: med(KRABBA_STOR, 2, sym(["krr...ky", "krrk..kk"])),
    spak: [
      "................", "................", "...kk...........", "...kyk..........",
      "....kyk.........", ".....kyk........", "......kyk.......", ".......knk......",
      "........knk.....", ".....kkkkkkk....", "....kEEEEEEEk...", "....keeeeeeek...",
      "....keeLeeeek...", "....keeeeeeek...", "....kkkkkkkkk...", "................"
    ],
    brod: [
      "................", "................", "................", "................",
      "......kkkk......", "....kkoyyokk....", "...koyoyyoyok...", "..koyyoyyoyyok..",
      "..kooooooooook..", "..kooooooooook..", "...knnnnnnnnk...", "....kkkkkkkk....",
      "................", "................", "................", "................"
    ],
    solros: sym([
      "........", "......kk", "...kk.ky", "..kyykyy", "..kyoyyy", "...kyyNN", "..kyyNnN", ".kyyyNNn",
      "..kyyNnN", "...kyyNN", "..kyoyyy", "...kk.kG", "......kG", "...kk.kG", "..kGGkkG", "...kkkkk"
    ]),
    solsten: sym([
      "........", "........", ".......k", "......ky", ".....kyw", "....kyyy", "...koyyw", "...koyyy",
      "...kooyy", "....koyy", ".....koy", "......ko", ".......k", "........", "........", "........"
    ]),

    // Molnriket: Regnbågsstenen. Hägringsöknen: Källdroppen.
    regnbagssten: sym([
      "........", "........", "......kk", ".....krr", "....kroo", "...kroyy", "...koyyl", "...kyyll",
      "...kylbb", "...klbbp", "....kbpp", ".....kpp", "......kk", "........", "........", "........"
    ]),
    kalldroppe: sym([
      "........", ".......k", "......kc", ".....kcC", ".....kcw", "....kccC", "....kcwC", "...kbccC",
      "...kbccc", "...kbbcc", "....kbbc", ".....kbb", "......kk", "........", "........", "........"
    ]),

    sten: sym([
      "........", "........", "....kkkk", "...kLLLL", "..kLLeee", "..kLeeee", "..kLeeee", "..keeeee",
      "..keeEee", "..keeeee", "..keeeee", "...kEEEE", "....kkkk", "........", "........", "........"
    ]).map(function (r, i, a) { return a[(i + 14) % 16]; }),
    klangsten: sym([
      "........", ".....kkk", "....kLLL", "...kLLee", "...kLeXX", "...kLeXe", "...kLeXX", "...kLeeX",
      "...kLeeX", "...keeee", "...keeee", "..kkEEEE", "..kGGGGG", "...kkkkk", "........", "........"
    ]),
    kista: sym([
      "........", "........", "........", "...kkkkk", "..knnnnn", "..kntttt", "..knnnnn", "..kNNNNN",
      "..knnnky", "..knnnkY", "..knnnnn", "..knnnnn", "..kNNNNN", "...kkkkk", "........", "........"
    ]),
    kista_oppen: sym([
      "........", "...kkkkk", "..knnnnn", "..kntttt", "..knnnnn", "..kkkkkk", "..kNkkkk", "..kNNNNN",
      "..knnnnn", "..knnnnn", "..knnnnn", "..knnnnn", "..kNNNNN", "...kkkkk", "........", "........"
    ]),
    nyckel: [
      "................", "................", "................", "....kkk.........",
      "...kyyyk........", "..kyk.kyk.......", "..ky...yk.......", "..kyk.kykkkkkkk.",
      "...kyyyyyyyyyyk.", "....kkkkkyykyyk.", "........kyk.kyk.", "........kk..kk.."
    ],
    ljussten: sym([
      "........", "........", ".......k", "......kC", ".....kCw", "....kcCC", "...kccCw", "...kbccC",
      "...kbccc", "....kbcc", ".....kbc", "......kb", ".......k", "........", "........", "........"
    ]),
    manljus: sym([
      "........", "........", "........", ".....kkk", "....kCCw", "...kCCww", "...kCwww", "..kcCCww",
      "..kcCCCw", "..kccCCC", "...kccCC", "...kbccc", "....kbcc", ".....kkk", "........", "........"
    ]),
    manskarva: [
      "................", "................", "................", "......kkk.......",
      ".....kCwCk......", "....kCwCck......", "....kCCck.......", "...kCCck........",
      "...kCCck........", "...kCCCck.......", "....kCCCckk.....", "....kcCCCCck....",
      ".....kkcccck....", ".......kkkk.....", "................", "................"
    ],
    lykta: sym([
      "........", "........", "......kk", ".....k..", "......kk", ".....kYY", "....kYyy", "....kYyw",
      "....kYyw", "....kYyy", ".....kYY", "......kk", "........", "........", "........", "........"
    ]),
    fackla: sym([
      "........", "......kk", ".....kYY", "....kYYY", "....kkkk", "....kEXX", "....kEXW", "....kEXX",
      "....kkkk", ".....kYY", "......kn", "......kn", "......kn", "......kn", ".....knn", "....kkkk"
    ]),
    hjarta_stor: sym([
      "........", "........", "..kkk...", ".krrrk..", "krPrrrk.", "krPrrrrk", "krrrrrrr", ".krrrrrr",
      "..krrrrr", "...krrrr", "....krrr", ".....krr", "......kk", "........", "........", "........"
    ]),
    kapp: [
      "................", "................", "............kk..", "...........kTTk.",
      "..........knTk..", ".........knk....", "........knk.....", ".......knk......",
      "......knk.......", ".....knk........", "....knk.........", "...knk..........",
      "...kk..........."
    ],
    piedestal: sym([
      "........", "........", "........", "........", "........", "..kkkkkk", "..kLLLLL", "..keeeee",
      "...kEEEE", "....keee", "....keLe", "....keee", "...keeee", "..kLLLLL", "..kEEEEE", "..kkkkkk"
    ]),
    portal: sym([
      "....kkkk", "..kkLLLL", ".kLLeeee", ".kLekkkk", "kLekXXXX", "kLekXXXX", "kLekXXXW", "kLekXXXX",
      "kLekXXXX", "kLekXWXX", "kLekXXXX", "kLekXXXX", "kLekXXXX", "kLekXXXX", "keeekXXX", "kkkkkkkk"
    ]),

    blomma: sym([
      "........", "........", "......kk", ".....kPP", "..kk.kPw", ".kPPkkPP", ".kPwPPyy", "..kPPyyy",
      "...kPPyy", "..kPPkkP", "..kPk.kG", "...k..kG", ".....kgG", "......kG", "......kk", "........"
    ]),
    klapp: sym([
      "........", "........", "......kk", ".....kLL", ".....kLe", "......ke", "......ke", "......ke",
      "......ke", ".....kYY", "....kYyy", "....kYyw", "....kYYy", ".....kYY", "......kk", "........"
    ]),
    klocka: sym([
      ".kkkkkkk", ".knnnnnn", ".kNkkkkk", ".kNk...k", ".kNk..kY", ".kNk.kYY", ".kNk.kYy", ".kNkkYYy",
      ".kNkkYyy", ".kNkYYyw", ".kNkYyyw", ".kNkYYYY", ".kNkkkkk", ".kNk....", "kNNNk...", "kkkkk..."
    ]),
    brev: [
      "................", "................", "................", "................",
      "..kkkkkkkkkkkk..", "..kwwwwwwwwwwk..", "..kwkwwwwwwkwk..", "..kwwkwwwwkwwk..",
      "..kwwwkwwkwwwk..", "..kwwwwkkwwwwk..", "..kwwwwrrwwwwk..", "..kwwwwwwwwwwk..",
      "..kkkkkkkkkkkk..", "................", "................", "................"
    ],
    stovlar: [
      "................", "................", "................", "...kkkk..kkkk...",
      "...kBBk..kBBk...", "...kbbk..kbbk...", "...kbbk..kbbk...", "...kbbk..kbbk...",
      "...kbbk..kbbk...", "...kbbk..kbbk...", "...kbbbk.kbbbk..", "...kbbbbkkbbbbk.",
      "...kBBBBkkBBBBk.", "....kkkk..kkkk..", "................", "................"
    ],
    spo: [
      "................", "..............kk", ".............kNk", "............kNk.",
      "...........kNk..", "..........kNk...", ".........kNk..w.", "........kNk..w..",
      ".......kNk...w..", "......kNk....w..", ".....knk.....w..", "....knk.....kyk.",
      "...knnk.....krk.", "...kYk.......k..", "...kk...........", "................"
    ],

    slangbella: [
      "................", "................", "...kk.....kk....", "..kNNk...kNNk...",
      "..kNk.....kNk...", "...kNk...kNk....", "....kNkkkNk.....", ".....kNNNk......",
      "......knk.......", "......knk.......", "......knk.......", "......knk.......",
      "......kNk.......", "......kkk.......", "................", "................"
    ],
    mal: sym([
      "........", ".....kkk", "...kkrrr", "..krrwww", "..krwwrr", ".krwwrrr", ".krwrrww", ".krwrrwy",
      ".krwrrwy", ".krwrrww", ".krwwrrr", "..krwwrr", "..krrwww", "...kkrrr", ".....kkk", "........"
    ]),
    ekosten: sym([
      "........", "........", "....kkkk", "...kLLLL", "..kLeeee", "..kLeXXX", "..kLeXee", "..keeXeX",
      "..keeXeX", "..keeXXe", "..keeeee", "..keeeee", "..kEEEEE", "..kGGGGG", "...kkkkk", "........"
    ]),
    knapp: sym([
      "........", "........", "........", "........", ".....kkk", "....kyyy", "...kyYYy", "...kyYkY",
      "...kyYYY", "...kyYkY", "....kyYY", ".....kkk", "........", "........", "........", "........"
    ]),
    fjader: [
      "................", "............kk..", "...........kwwk.", "..........kwwCk.",
      ".........kwwCk..", "........kwwCk...", ".......kwwCk....", "......kwwCk.....",
      ".....kwwCk......", "....kwwCk.......", "....kwCk........", "...kLkk.........",
      "..kLk...........", ".kk.............", "................", "................"
    ],
    notblad: [
      "................", "................", "...kkkkkkkkkk...", "...kwwwwwwwwk...",
      "...kkkkkkkkkk...", "...kwwwkwwwwk...", "...kwwwkkwwwk...", "...kkkkkkkkkk...",
      "...kwwkkwwkwk...", "...kwkkkwkkwk...", "...kkkkkkkkkk...", "...kwwwwwwwwk...",
      "...kkkkkkkkkk...", "................", "................", "................"
    ],
    iskristall: sym([
      "........", ".......k", "......kC", ".....kCw", ".....kCw", "....kcCw", "....kcCC", "...kccCw",
      "...kbcCC", "....kbcC", "....kbcc", ".....kbc", ".....kbc", "......kb", ".......k", "........"
    ]),
    parla: sym([
      "........", "........", "........", "........", ".....kkk", "....kwww", "...kwwPw", "...kwPww",
      "...kwwww", "...kLwww", "....kLLw", ".....kkk", "........", "........", "........", "........"
    ]),
    mantel: sym([
      "........", "........", "....kkkk", "...kyRRR", "...kRrrr", "..kRrrrr", "..kRrrrr", ".kRrrrrr",
      ".kRrrrrr", ".kRrrrrr", "kRrrrrrr", "kRrrrrrr", "kRRrrrrr", "kRRRRRRR", ".kkkkkkk", "........"
    ]),

    bumerang_1: [
      "................", "................", "................", "....kkkk........",
      "...kyyyyk.......", "...kyYkkk.......", "...kyYk..........".slice(0, 16), "...kyYk.........",
      "...kyYk.........", "...kyYkkkkk.....", "...kyyyyyyyk....", "....kYYYYYk.....",
      ".....kkkkk......", "................", "................", "................"
    ],
    bumerang_2: [
      "................", "................", "................", "........kkkk....",
      ".......kyyyyk...", ".......kkkYyk...", "..........kYyk..", "..........kYyk..",
      "..........kYyk..", ".....kkkkkYyk...", "....kyyyyyyyk...", ".....kYYYYYk....",
      "......kkkkk.....", "................", "................", "................"
    ],
    bomb: sym([
      "........", "........", ".......y", "......kn", ".....kkk", "....kEEE", "...kEeeE", "..kEeLeE",
      "..kEeeeE", "..kEEeeE", "..kEEEEE", "...kEEEE", "....kkkk", "........", "........", "........"
    ]),
    eldsten: sym([
      "........", "........", "........", "........", ".......y", "......ko", ".....kro", "....kroy",
      "....kroy", "....krRo", ".....kRr", "......kk", "........", "........", "........", "........"
    ]),
    issten: sym([
      "........", "........", "........", "........", "......kk", ".....kCw", "....kcCw", "....kcCC",
      "....kbcC", "....kbcc", ".....kbc", "......kk", "........", "........", "........", "........"
    ]),
    guldkapp: [
      "................", "................", "............kk..", "...........kwyk.",
      "..........kYyk..", ".........kYk....", "........kYk.....", ".......kYk......",
      "......kYk.......", ".....kYk........", "....kYk.........", "...kYk..........",
      "...kk..........."
    ],
    trappa: [
      "kkkkkkkkkkkkkkkk", "kEEEEEEEEEEEEEEk", "kEkkkkkkkkkkkkEk", "kEkeeeeeeeeeekEk",
      "kEkkkkkkkkkkkkEk", "kEkkEEEEEEEEkkEk", "kEkkkkkkkkkkkkEk", "kEkkkeeeeeekkkEk",
      "kEkkkkkkkkkkkkEk", "kEkkkkEEEEkkkkEk", "kEkkkkkkkkkkkkEk", "kEkkkkkeekkkkkEk",
      "kEkkkkkkkkkkkkEk", "kEkkkkkkkkkkkkEk", "kEEEEEEEEEEEEEEk", "kkkkkkkkkkkkkkkk"
    ],
    mullvad: sym([
      "........", "........", "....kkkk", "...kNNNN", "..kNNNNN", "..kNkNNN", "..kNNNNP", ".kNNNNPP",
      ".kNNNNNk", "kSkNNNNN", "kSkNNNNN", ".kNNNNNN", ".kNNNNNN", "..kNNkNN", "..kSSkkS", "...kk.kk"
    ]),
    morkerhjarta: sym([
      "........", ".....kkk", "...kkvvv", "..kvvpvv", ".kvvppvv", ".kvpppvv", "kvvpppvv", "kvvpXXXX",
      "kvvpXwww", "kvvpXwkk", ".kvvpXww", ".kvvvpXX", "..kvvvpp", "...kkvvv", ".....kkk", "........"
    ]),
    morkerhjarta_sten: sym([
      "........", ".....kkk", "...kkEEE", "..kEEeEE", ".kEEeeEE", ".kEeeeEE", "kEEeeeEE", "kEEeLLee",
      "kEEeLeee", "kEEeLeEE", ".kEEeLee", ".kEEEeLL", "..kEEEee", "...kkEEE", ".....kkk", "........"
    ]),
    morkerkula: [".kkk.", "kvpvk", "kpwpk", "kvpvk", ".kkk."],

    handfackla: [
      "................", "........k.......", ".......kyk......", "......kyoyk.....",
      "......kowok.....", "......koyok.....", ".......krk......", "......kNNNk.....",
      ".......knk......", ".......knk......", ".......knk......", ".......knk......",
      ".......knk......", ".......kNk......", "........k.......", "................"
    ],
    skatt: sym([
      "........", "........", "........", "........", "........", ".....kkk", "...kkyyy", "..kyyYyy",
      ".kyYyywy", ".kyyYyyy", "kyYyyYyy", "kyyyyyYy", "kYyYyyyy", ".kkkkkkk", "........", "........"
    ]),

    brunn: [
      "..kkkkkkkkkkkk..", ".kRRRRRRRRRRRRk.", "kRrrrrrrrrrrrrRk", ".kkkkkkkkkkkkkk.",
      "...kn......nk...", "...kn..kk..nk...", "...kn..kN..nk...", "...kn..kk..nk...",
      ".kkkkkkkkkkkkkk.", "kLeLeLeLeLeLeLek", "keEeEeEeEeEeEeEk", "kLeLekkkkkkLeLek",
      "keEekbbbbbbkeEek", "kLeLekbcbbbkeLek", "keEeEkkkkkkeEeEk", ".kkkkkkkkkkkkkk."
    ],
    stege: [
      "..kk........kk..", "..kNk......kNk..", "..knkkkkkkkknk..", "..knNNNNNNNNnk..",
      "..knkkkkkkkknk..", "..knk......knk..", "..knkkkkkkkknk..", "..knNNNNNNNNnk..",
      "..knkkkkkkkknk..", "..knk......knk..", "..knkkkkkkkknk..", "..knNNNNNNNNnk..",
      "..knkkkkkkkknk..", "..knk......knk..", "..kNk......kNk..", "..kk........kk.."
    ],
    flojt: [
      "................", "................", "................", ".............kk.",
      "............kwCk", "...........kCck.", "..........kckk..", ".........kcCk...",
      "........kCkk....", ".......kcCk.....", "......kCkk......", ".....kcCk.......",
      "....kCck........", "...kwck.........", "...kkk..........", "................"
    ],
    sjostjarna: sym([
      "........", ".......k", "......ko", "......ko", "......ko", "kkkk.koo", "koooookw", ".kooooko",
      "..koooow", "...kooko", "..kookoo", "..kokkko", ".kok..ko", ".kk....k", "........", "........"
    ]),
    raket: sym([
      ".......k", "......kr", ".....krr", ".....kww", ".....kwC", ".....kwC", ".....kww", ".....kwL",
      "....kwwL", "...krwwL", "..krrwwL", "..krkwwL", "..kk.kkk", "......ko", ".....koy", "......y."
    ]),
    guldklimp: sym([
      "........", "........", "........", "........", "........", "......kk", ".....kyy", "....kyYw",
      "....kyYy", "...kyYyy", "...kYYyY", "....kkkk", "........", "........", "........", "........"
    ]),
    mansten: sym([
      "........", "........", "......kk", ".....kCw", "....kCww", "...kcCCw", "...kcCwC", "..kbcCCC",
      "..kbccCw", "..kbbcCC", "...kbccC", "....kbbc", ".....kkk", "........", "........", "........"
    ]),
    stjarndamm: [".....", "..w..", ".wyw.", "..w..", "....."],

    haxa: sym([
      ".......k", "......kp", ".....kpp", "....kppp", "..kkpppp", ".kpppyyp", "kkkkkkkk", "...klllk",
      "...klklk", "...kllll", "....kllr", "...kpppp", "..kpPppp", "..kpppPp", ".kppppPp", ".kkkkkkk"
    ]),
    haxa_kast: sym([
      ".......k", "......kp", ".....kpp", "....kppp", "..kkpppp", ".kpppyyp", "kkkkkkkk", "...klllk",
      "...klklk", "...kllll", "....klkk", "k..kpppp", "kkkpPppp", ".kkpppPp", "..kpppPp", ".kkkkkkk"
    ]),
    haxa_yr: sym([
      ".......k", "......kp", ".....kpp", "....kppp", "..kkpppp", ".kpppyyp", "kkkkkkkk", "...klllk",
      "...kwkwk", "...kllll", "....klll", "...kpppp", "..kpPppp", "..kpppPp", ".kppppPp", ".kkkkkkk"
    ]),
    // Faraonernas dal: mumier (snälla har cyan ögon, arga har röda), faraon, sfinx och rubin
    // Nordpolen: pingviner (snälla), isbjörnar (farliga), Iskungen, istappar och Norrskenskristallen
    // Tonstaden: elaka trumpeter och trummor, snälla gitarrer, Cellon, stråken och ackorden
    // Havsdjupet: sjöjungfrur, snälla fiskar, elaka humrar, Kung Neptun och hans kraftsnäckor
    sjojungfru: SJOJUNGFRU,
    sjojungfru_2: med(SJOJUNGFRU, 14, sym(["...kkcck", "...kccck"])),
    fisk: FISK,
    fisk_2: med(FISK, 4, ["...kkooooook...k", "..kowkoyoyookkkk", ".koookoyoyoooook", ".kooooooooooooko", "..kooooyoyookkkk", "...kkoooookk...k"]),
    hummer_1: HUMMER,
    hummer_2: med(HUMMER, 2, sym(["krrk....", "krrrk...", "krrrk..."])),
    neptun: NEPTUN,
    neptun_kast: med(NEPTUN, 0, ["....y.y.y..o.o.o", "....yyyyy..r.r.r", "...kssssk..ooooo", "...kbssbk....o.."]),
    neptun_yr: med(NEPTUN, 0, [".....y.y.y.y.y.y", "...yyyyy...y.y.y", "...kssssk..yyyyy", "...kyssyk....y.."]),
    kraftsnacka: sym([
      "........", "........", ".......k", "......ky", ".....kyw", "....kyoy", "...kyoyy", "..kyoyoy",
      "..kyyoyy", "..kyoyoy", "...kyyyy", "....kkoo", ".....kkk", "........", "........", "........"
    ]),
    flamma: ["..o..", ".oyo.", "oyyyo", "oywyo", "oyyyo", ".ror.", "..r.."],
    treudd: [
      "................", "...y...y...y....", "...y...y...y....", "...yk..y..ky....", "...yyyyyyyyy....",
      "....kkkyykkk....", ".......yy.......", ".......yY.......", ".......yY.......", ".......yY.......",
      ".......yY.......", ".......yY.......", ".......yY.......", ".......yY.......", ".......kk.......", "................"
    ],
    // Bubbellabbet: elaka bunsenbrännare och byretter, snälla provrör, kolvar och pipetter
    bunsen_1: BUNSEN,
    bunsen_2: med(BUNSEN, 1, sym(["........", "......cb", ".....cbb", "......cb"])),
    byrett_1: BYRETT,
    byrett_2: med(BYRETT, 15, sym([".......c"])),
    provror: PROVROR,
    provror_2: med(PROVROR, 4, sym(["....kCww"])),
    pipett: PIPETT,
    kolv: [
      "................", "......kkkk......", "......kwwk......", "......kwwk......", ".....kwwwwk.....", "....kwwwwwwk....",
      "...kwkwwwwkwk...", "..klllllllllk...", "..kglggggggggk..", ".kgggkkkkggggk..", ".kgggggggggggk..", ".kkkkkkkkkkkkk..",
      "................", "................", "................", "................"
    ],
    syraflaska: [
      "................", "......kkkk......", "......kwwk......", "......kwwk......", ".....kwwwwk.....", "....kwwwwwwk....",
      "...kllllllllk...", "..kgggggggggk...", "..kgggggggggk...", ".kgggggggggggk..", ".kgggggggggggk..", ".kkkkkkkkkkkkk..",
      "................", "................", "................", "................"
    ],
    atom_h: sym(["........", ".....kkk", "...kkwww", "..kwwwww", "..kwwwww", ".kwwwkww", ".kwwwwww", ".kwwwwkk", ".kwwwwww", "..kwwwww", "..kkwwww", "...kkkkk", "........", "........", "........", "........"]),
    atom_o: sym(["........", ".....kkk", "...kkrrr", "..krwrrr", "..krrrrr", ".krrrkrr", ".krrrrrr", ".krrrrkk", ".krrrrrr", "..krrrrr", "..kkrrrr", "...kkkkk", "........", "........", "........", "........"]),
    atom_c: sym(["........", ".....kkk", "...kkNNN", "..kNwNNN", "..kNNNNN", ".kNNNkNN", ".kNNNNNN", ".kNNNNkk", ".kNNNNNN", "..kNNNNN", "..kkNNNN", "...kkkkk", "........", "........", "........", "........"]),
    atom_n: sym(["........", ".....kkk", "...kkbbb", "..kbwbbb", "..kbbbbb", ".kbbbkbb", ".kbbbbbb", ".kbbbbkk", ".kbbbbbb", "..kbbbbb", "..kkbbbb", "...kkkkk", "........", "........", "........", "........"]),
    bindning: sym([
      "........", "........", "........", ".....kkk", "....krrr", "...krrww", "kkkkrwww", "rrrrrwww",
      "rrrrrwww", "kkkkrwww", "...krrww", "....krrr", ".....kkk", "........", "........", "........"
    ]),
    forskare: FORSKARE,
    forskare_kast: med(FORSKARE, 9, sym(["kskwwgww", "k.kwwwww"])),
    forskare_yr: med(FORSKARE, 4, sym(["..kyykss"])),
    provror_kast: [".w.", "wCw", "wCw", "wgw", ".k."],
    trumpet_1: TRUMPET,
    trumpet_2: med(TRUMPET, 9, sym([".kyyyyyy"])),
    trumma_1: TRUMMA,
    trumma_2: med(TRUMMA, 1, sym(["........", "k......."])),
    gitarr: GITARR,
    gitarr_2: med(GITARR, 7, sym(["...knnnn"])),
    cello_1: CELLO,
    cello_2: med(CELLO, 15, sym(["....k..k"])),
    cello_3: CELLO,
    cello_yr: med(CELLO, 7, sym(["..knyknn"])),
    cello_arg: med(CELLO, 6, sym(["..kknnnn", "..knrknn"])),
    strake: [
      "................", "..............k.", ".............kn.", "............kn..", "...........kn...", "..........kn....",
      ".........kn.....", "........kn......", ".......kn.......", "......kn........", ".....kn.........", "....kn..........",
      "...kn...........", "..kNk...........", "..kk............", "................"
    ],
    ackord: [
      "................", "..........kkk...", "..........kyyk..", "..........ky.yk.", "..........ky..k.", "..........ky....",
      "..........ky....", "..........ky....", "..........ky....", "......kkkkky....", ".....kyyyyyk....", ".....kyyyyyk....",
      "......kkkkk.....", "................", "................", "................"
    ],
    // Kaktusdalen: kor att valla hem, skurkar, Svarte Sam, hästskor och tomma flaskor
    ko: KO,
    skurk_1: SKURK,
    skurk_2: med(SKURK, 13, sym(["...knk.n", "...kNk.N", "...kk..k"])),
    bandit: BANDIT,
    bandit_kast: med(BANDIT, 9, sym(["kskRyRRR", "k.kRRRRR"])),
    bandit_yr: med(BANDIT, 5, sym(["...ksyss"])),
    hastsko: ["L...L", "L...L", "L...L", ".LLL.", "....."],
    flaska: [
      "................", "................", ".......kk.......", "......kggk......", "......kggk......", ".....kkggkk.....",
      "....kggggggk....", "....kglgggk.....", "....kglggggk....", "....kglggggk....", "....kggggggk....", "....kggggggk....",
      "....kggggggk....", ".....kkkkkk.....", "................", "................"
    ],
    pingvin: PINGVIN,
    pingvin_2: med(PINGVIN, 8, sym([".kEkEwww", "kEk.Ewww"])),
    isbjorn_1: ISBJORN,
    isbjorn_2: med(ISBJORN, 13, sym(["..kwk.kw", "..kwk.kw", "..kk..kk"])),
    iskung: ISKUNG,
    iskung_kast: med(ISKUNG, 8, sym(["kc.kwwww", "kc.cwwww"])),
    iskung_yr: med(ISKUNG, 4, sym(["..kCyCCC"])),
    istapp: [".w.", "wCw", ".C.", ".c.", ".c."],
    norrsken: sym([
      "........", "........", "......kk", ".....klc", ".....klw", "....kllc", "....klwc", "...kgllc",
      "...kgllc", "...kggll", "....kggl", ".....kgg", "......kk", "........", "........", "........"
    ]),
    mumie: MUMIE,
    mumie_2: med(MUMIE, 13, sym(["...kwkkw", "...kw.kw", "...kk.kk"])),
    mumie_ond_1: MUMIE.map(function (r) { return r.replace(/c/g, "r"); }),
    mumie_ond_2: med(MUMIE, 13, sym(["...kwkkw", "...kw.kw", "...kk.kk"])).map(function (r) { return r.replace(/c/g, "r"); }),
    faraon: FARAO,
    faraon_kast: med(FARAO, 9, sym(["k.kwwwyy", "kwwLwyby", ".kk.kwww"])),
    faraon_yr: med(FARAO, 5, sym(["..kybkyw"])),
    sfinx: sym([
      "......kk", "....kkyy", "...kybyy", "..kybyyk", "..kybkTT", "..kyykkT", "..kybkTT", "...kykTT",
      "....kTtT", "...kTTTT", "..kTTTTT", ".kTtTTTT", ".kTTtTTT", ".kTTTTTT", ".kTkTTkT", ".kkkkkkk"
    ]),
    rubin: sym([
      "........", "........", "........", ".....kkk", "....kPrr", "...kPwrr", "..krrrrr", "..kRrrrr",
      "...kRrrr", "....kRrr", ".....kRr", "......kk", "........", "........", "........", "........"
    ]),

    prinsessa: sym([
      "........", "....kyky", "....kyyy", "...kyyyy", "...kyssy", "...kysks", "...kssss", "....kssP",
      "...kPPPP", "..kPwPPP", "..ksPPPP", "..ksPPPP", "...kPPPP", "..kPPPPP", "..kPPPPP", "..kkkkkk"
    ]),
    riddare: sym([
      "........", "....kkkk", "...kLLLL", "...kLkkk", "...kLLLL", "...kLLLL", "....kLLL", "..kkeeee",
      ".kLkeLLe", ".kLkeLLe", ".kLkeeee", "..kkeeee", "...keeke", "...kEEkE", "...kEEkE", "...kkkkk"
    ]),
    ring: sym([
      "........", "........", "........", "........", ".....kkk", "....kPwP", "....kkkk", "...kYyyy",
      "...kYkkk", "...kYk..", "...kYk..", "...kYkkk", "....kYyy", ".....kkk", "........", "........"
    ]),

    // Små figurer för listen överst (8x8)
    hjarta: [".kk.kk.", "krrkrrk", "krrrrrk", ".krrrk.", "..krk..", "...k..."],
    hjarta_halv: [".kk.kk.", "krrkEEk", "krrrEEk", ".krrEk.", "..krk..", "...k..."],
    hjarta_tom: [".kk.kk.", "kEEkEEk", "kEEEEEk", ".kEEEk.", "..kEk..", "...k..."],
    ikon_kapp: ["......kk", ".....kTk", "....knk.", "...knk..", "..knk...", ".knk....", "knk.....", "kk......"],
    ikon_nyckel: [".kkk....", "kyyyk...", "ky.yk...", "kyyykkkk", ".kkyyyyk", "...kykyk", "...kkkkk"],
    ikon_ljussten: ["...kk...", "..kCwk..", ".kcCCwk.", ".kbcCCk.", "..kbck..", "...kk..."],
    ikon_lykta: ["..kk..", ".k..k.", "kkkkkk", "kYwyYk", "kYyyYk", "kkkkkk"],
    ikon_skarva: ["..kk.", ".kCwk", "kCCk.", "kCCk.", ".kCCk", "..kk."],
    ikon_manljus: [".kkk.", "kCwwk", "kcCwk", "kccCk", ".kkk."],
    ikon_stovlar: ["kk.kk.", "kb.kb.", "kb.kb.", "kbbkbb", "kkkkkk"],
    ikon_brev: ["kkkkkkk", "kkwwwkk", "kwkwkwk", "kwwkwwk", "kkkkkkk"],
    ikon_spo: ["......N", ".....N.", "....N..", "...N...", "..n....", ".n.....", "Y......"],
    ikon_klapp: ["..kk..", ".kLLk.", "..ek..", "..ek..", ".kYYk.", ".kyyk.", "..kk.."],
    ikon_blomma: [".P.P.", "PPyPP", ".PPP.", "..G..", ".GG.."],
    ikon_brod: [".kkkk.", "koyyok", "kooook", ".knnk."],
    ikon_slangbella: ["k...k", "Nk.kN", ".kNk.", "..n..", "..n..", "..N.."],
    ikon_bumerang: ["kkkk..", "kyyyk.", "kyk...", "kyk...", "kyyyyk", ".kkkk."],
    ikon_bomb: ["....y.", "...kn.", ".kkkk.", "kEeeEk", "kEeLEk", "kEEEEk", ".kkkk."],
    ikon_eldsten: ["..y..", ".koy.", "kroyk", "kRrok", ".kkk."],
    ikon_issten: [".kk..", "kCwk.", "kcCCk", "kbcCk", ".kkk."],
    ikon_fackla: ["..y..", ".yoy.", ".kok.", "..n..", "..n..", "..N.."],
    ikon_flojt: ["....kk", "...kCk", "..kck.", ".kck..", "kck...", "kk...."],
    ikon_sandaler: ["kk..kk.", "kyk.kyk", "kyk.kyk", "kyyk.ky", "kkk.kkk"],
    ikon_ring: [".kPk.", ".kkk.", "kYyYk", "kY.Yk", "kYyYk", ".kkk."],
    ikon_mantel: ["..kRk..", ".kRrRk.", ".kRrrRk", "kRrrrRk", "kkkkkkk"],
    ikon_solros: [".y.y.", "yyNyy", ".yyy.", "..G..", ".GG.."],
    ikon_solsten: ["..k..", ".kyk.", "kywyk", ".kok.", "..k.."],
    ikon_regnbagssten: ["..k..", ".kry.", "kyolk", ".kbp.", "..k.."],
    ikon_rubin: [".kkk.", "kPrrk", "krrRk", ".kRk.", "..k.."],
    ikon_norrsken: ["..k..", ".klk.", "klwck", ".kgk.", "..k.."],
    ikon_flaska: [".k.", "kgk", "kgk", "kgk", "kgk", ".k."],
    ikon_syra: [".k.", "kwk", "klk", "kgk", "kgk", ".k."],
    ikon_kalldroppe: ["..k..", ".kck.", "kcCck", "kbcck", ".kkk."],
    stjarna: [".y.", "yyy", ".y."],

    // Siffror för poängen (3x5). Färgen byts med byt {w: ...}
    siffra_0: ["www", "w.w", "w.w", "w.w", "www"],
    siffra_1: [".w.", "ww.", ".w.", ".w.", "www"],
    siffra_2: ["ww.", "..w", ".w.", "w..", "www"],
    siffra_3: ["ww.", "..w", ".w.", "..w", "ww."],
    siffra_4: ["w.w", "w.w", "www", "..w", "..w"],
    siffra_5: ["www", "w..", "ww.", "..w", "ww."],
    siffra_6: [".ww", "w..", "www", "w.w", "www"],
    siffra_7: ["www", "..w", ".w.", ".w.", ".w."],
    siffra_8: ["www", "w.w", "www", "w.w", "www"],
    siffra_9: ["www", "w.w", "www", "..w", "ww."],
    "siffra_+": ["...", ".w.", "www", ".w.", "..."],
    "siffra_/": ["..w", "..w", ".w.", "w..", "w.."],
    "siffra_:": ["...", ".w.", "...", ".w.", "..."]
  };

  // Ritar en figur till en egen liten canvas (sparas i cache).
  // spegel = vänd vänster/höger, byt = byt färgtecken, t.ex. {X: "c"}.
  // I modern stil får ytterkonturen en mörkare ton av färgen bredvid
  // i stället för svart, vilket gör figurerna mjukare.
  function figur(namn, spegel, byt) {
    var nyckel = namn + (spegel ? "|s" : "") + (byt ? "|" + JSON.stringify(byt) : "");
    if (cache[nyckel]) return cache[nyckel];
    var rader = FIGURER[namn];
    if (!rader) rader = ["kk", "kk"];
    var bred = 0;
    rader.forEach(function (r) { bred = Math.max(bred, r.length); });
    var hojd = rader.length;
    if (bred > 8 || hojd > 8) { bred = Math.max(bred, 16); hojd = Math.max(hojd, 16); }
    var c = document.createElement("canvas");
    c.width = bred; c.height = hojd;
    var g = c.getContext("2d");
    function tecken(x, y) {
      if (y < 0 || y >= rader.length || x < 0) return null;
      var ch = rader[y][x];
      if (!ch || ch === "." || ch === " ") return null;
      return (byt && byt[ch]) || ch;
    }
    for (var y = 0; y < rader.length; y++) {
      for (var x = 0; x < bred; x++) {
        var ch = tecken(x, y);
        if (!ch) continue;
        var f = farg(ch);
        if (modern && ch === "k" && hojd > 7) f = konturFarg(tecken, x, y) || f;
        g.fillStyle = f;
        g.fillRect(spegel ? bred - 1 - x : x, y, 1, 1);
      }
    }
    cache[nyckel] = c;
    return c;
  }
  function konturFarg(tecken, x, y) {
    var yttre = !tecken(x + 1, y) || !tecken(x - 1, y) || !tecken(x, y + 1) || !tecken(x, y - 1);
    if (!yttre) return null;
    var antal = {}, bast = null;
    for (var dy = -1; dy <= 1; dy++) {
      for (var dx = -1; dx <= 1; dx++) {
        var n = tecken(x + dx, y + dy);
        if (!n || n === "k") continue;
        antal[n] = (antal[n] || 0) + (dx === 0 || dy === 0 ? 2 : 1);
        if (!bast || antal[n] > antal[bast]) bast = n;
      }
    }
    return bast ? blanda(bast, "k", 0.62) : null;
  }

  // ---------- Marken ----------
  function slump(fro) {
    var s = fro * 9301 + 49297;
    return function () { s = (s * 16807) % 2147483647; return (s % 10000) / 10000; };
  }

  var g; // aktuell rit-yta för rutorna
  var hoppaMark = false; // true = rita bara saken på rutan (t.ex. trädet), inte marken under
  function p(ch, x, y, b, h) { g.fillStyle = farg(ch); g.fillRect(x, y, b || 1, h || 1); }

  // Fyller en "klump" (ellips) pixel för pixel. kant/ljus/skugga ger rundad 3D-känsla.
  function klump(cx, cy, rx, ry, kant, fyll, ljus, skugga) {
    for (var y = 0; y < 16; y++) {
      for (var x = 0; x < 16; x++) {
        var dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
        var d = dx * dx + dy * dy;
        if (d > 1) continue;
        var ch = fyll;
        if (d > 0.72) ch = kant;
        else if (ljus && dx < -0.15 && dy < -0.15 && d < 0.45) ch = ljus;
        else if (skugga && dx + dy > 0.55) ch = skugga;
        p(ch, x, y);
      }
    }
  }
  // Modern klump: ojämn kant och fem toner, ljuset kommer uppifrån vänster.
  // f = [kant, skugga, fyll, ljus, glans]
  function klumpM(cx, cy, rx, ry, f, fro, ojamn) {
    var r = slump(fro), buckla = [];
    for (var i = 0; i < 12; i++) buckla.push(r());
    for (var y = 0; y < 16; y++) {
      for (var x = 0; x < 16; x++) {
        var dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
        var vinkel = Math.floor((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI) * 12) % 12;
        var grans = 1 - ojamn * buckla[vinkel];
        var d = dx * dx + dy * dy;
        if (d > grans) continue;
        var ljus = -(dx * 0.62 + dy * 0.78) + (r() - 0.5) * 0.3;
        var ch;
        if (d > grans * 0.74 && ljus < 0.15) ch = f[0];
        else if (ljus < -0.3) ch = f[1];
        else if (ljus < 0.28) ch = f[2];
        else if (ljus < 0.62) ch = f[3];
        else ch = f[4];
        p(ch, x, y);
      }
    }
  }

  function grasRuta(v) {
    if (hoppaMark) return;
    if (modern) {
      p("g", 0, 0, 16, 16);
      var rm = slump(v + 3), mork = blanda("g", "G", 0.4), ljus = blanda("g", "l", 0.45);
      for (var j = 0; j < 14; j++) p(j % 2 ? mork : ljus, (rm() * 16) | 0, (rm() * 16) | 0, 1, 1);
      for (var t = 0; t < 2; t++) {
        var tx = 1 + ((rm() * 12) | 0), ty = 3 + ((rm() * 11) | 0);
        p(mork, tx, ty + 1, 3, 1); p(ljus, tx, ty, 1, 1); p("l", tx + 1, ty - 1, 1, 2); p(ljus, tx + 2, ty, 1, 1);
      }
      return;
    }
    p("g", 0, 0, 16, 16);
    var r = slump(v + 3);
    for (var i = 0; i < 9; i++) {
      var x = (r() * 15) | 0, y = (r() * 15) | 0;
      if (i % 3 === 0) p("G", x, y, 1, 1); else { p("l", x, y, 1, 2); }
    }
  }
  function stigRuta(v) {
    if (hoppaMark) return;
    p("t", 0, 0, 16, 16);
    var r = slump(v + 11);
    if (modern) {
      var ljus = blanda("t", "T", 0.5), mork = blanda("t", "n", 0.28);
      for (var j = 0; j < 12; j++) p(j % 3 ? ljus : mork, (r() * 16) | 0, (r() * 16) | 0, 1 + (j % 2), 1);
      for (var s = 0; s < 2; s++) { var sx = (r() * 14) | 0, sy = (r() * 14) | 0; p("L", sx, sy, 2, 1); p(blanda("t", "n", 0.5), sx, sy + 1, 2, 1); }
      return;
    }
    for (var i = 0; i < 7; i++) {
      var x = (r() * 15) | 0, y = (r() * 15) | 0;
      p(i % 3 ? "T" : "n", x, y, i % 2 + 1, 1);
    }
  }
  function vattenRuta(v, f) {
    if (hoppaMark) return;
    if (modern) {
      p("b", 0, 0, 16, 16);
      var rm = slump(v + 5), djup = blanda("b", "B", 0.45), kam = blanda("b", "c", 0.55);
      for (var j = 0; j < 6; j++) p(djup, (rm() * 15) | 0, (rm() * 15) | 0, 2 + (j % 2), 1);
      for (var i2 = 0; i2 < 3; i2++) {
        var y2 = i2 * 5 + 2 + (v & 1), x2 = (i2 * 6 + f + v * 5 + (y2 >> 2)) % 16;
        p(kam, x2, y2, 4, 1); p(kam, (x2 + 4) % 16, y2 - 1, 2, 1);
        if ((f + i2 + v) % 6 === 0) p("w", (x2 + 1) % 16, y2, 1, 1);
      }
      return;
    }
    p("b", 0, 0, 16, 16);
    for (var i = 0; i < 4; i++) {
      var x = (i * 5 + f * 2 + v * 3) % 16, y = i * 4 + 1 + (v & 1);
      p("c", x, y, 3, 1);
      p("C", (x + 1) % 16, y, 1, 1);
    }
    var r = slump(v + 5);
    for (var k = 0; k < 4; k++) p("B", (r() * 15) | 0, (r() * 15) | 0, 2, 1);
  }
  function grottGolv(v) {
    if (hoppaMark) return;
    p(blanda("e", "N", 0.5), 0, 0, 16, 16);
    var r = slump(v + 41);
    for (var i = 0; i < 12; i++) p(i % 3 ? blanda("e", "N", 0.3) : blanda("E", "N", 0.5), (r() * 15) | 0, (r() * 15) | 0, 1 + (i % 2), 1);
    if (v & 1) { p("L", 4, 10, 2, 1); p(blanda("E", "N", 0.6), 4, 11, 2, 1); }
    else { p("e", 11, 4, 1, 1); p(blanda("E", "N", 0.6), 11, 5, 1, 1); }
  }
  function svampar(v) {
    var r = slump(v + 21);
    for (var i = 0; i < 3; i++) {
      var x = 1 + ((r() * 11) | 0), y = 3 + ((r() * 9) | 0);
      p("w", x + 1, y + 2, 1, 2);
      p("c", x, y, 3, 2);
      p(modern ? blanda("c", "b", 0.45) : "b", x, y + 1, 3, 1);
      p("C", x, y, 1, 1);
    }
  }
  function rals(v, lodrat, utanGrund) {
    if (!utanGrund) grottGolv(v);
    var sliper = modern ? blanda("N", "k", 0.2) : "N", jarn = modern ? blanda("L", "e", 0.3) : "L";
    for (var i = 1; i < 16; i += 4) { if (lodrat) p(sliper, 3, i, 10, 2); else p(sliper, i, 3, 2, 10); }
    if (lodrat) { p(jarn, 4, 0, 1, 16); p(jarn, 11, 0, 1, 16); } else { p(jarn, 0, 4, 16, 1); p(jarn, 0, 11, 16, 1); }
  }
  function bom(v, nere, fyll, mork, ljus) {
    RITA_RUTA.S(v);
    var kant = modern ? blanda(mork, "k", 0.45) : "k";
    if (nere) {
      p(kant, 2, 7, 12, 8); p(blanda(fyll, "T", 0.45), 3, 8, 10, 6); p(blanda(fyll, "T", 0.25), 3, 8, 10, 1);
      return;
    }
    p("k", 2, 13, 12, 3);
    p(kant, 2, 1, 12, 14); p(fyll, 3, 2, 10, 11); p(ljus, 3, 2, 10, 2); p(ljus, 3, 2, 2, 9);
    p(mork, 3, 12, 10, 2); p(mork, 11, 4, 2, 8);
    p("w", 4, 3, 2, 1);
  }
  function lov() { return modern ? [blanda("G", "k", 0.35), "G", "g", "l", blanda("l", "y", 0.35)] : null; }

  var RITA_RUTA = {
    ".": function (v) { grasRuta(v); },
    ",": function (v) {
      grasRuta(v);
      var r = slump(v + 7), farger2 = ["P", "w", "y"];
      for (var i = 0; i < 3; i++) {
        var x = 2 + ((r() * 11) | 0), y = 2 + ((r() * 11) | 0), f = farger2[(i + v) % 3];
        if (modern) p("G", x, y + 2, 1, 2);
        p(f, x - 1, y, 1, 1); p(f, x + 1, y, 1, 1); p(f, x, y - 1, 1, 1); p(f, x, y + 1, 1, 1);
        p(f === "y" ? "o" : "y", x, y, 1, 1);
      }
    },
    ":": function (v) { stigRuta(v); },
    "S": function (v) {
      if (hoppaMark) return;
      p("T", 0, 0, 16, 16);
      var r = slump(v + 2);
      if (modern) {
        for (var j = 0; j < 12; j++) p(j % 3 ? blanda("T", "t", 0.45) : "w", (r() * 16) | 0, (r() * 16) | 0, 1, 1);
        return;
      }
      for (var i = 0; i < 8; i++) p(i % 2 ? "t" : "w", (r() * 15) | 0, (r() * 15) | 0, 1, 1);
    },
    "T": function (v) {
      grasRuta(v);
      if (modern) {
        p(blanda("N", "k", 0.3), 6, 11, 4, 5); p("n", 7, 11, 1, 4); p("N", 8, 11, 1, 4);
        klumpM(8, 7, 7.6, 7, lov(), v + 9, 0.16);
        return;
      }
      p("N", 6, 11, 4, 5); p("n", 7, 11, 2, 4);
      klump(8, 7, 7.6, 7, "G", "g", "l", "G");
      var r = slump(v + 9);
      for (var i = 0; i < 4; i++) p("l", 4 + ((r() * 7) | 0), 3 + ((r() * 6) | 0), 1, 1);
    },
    "D": function (v) { // gran
      grasRuta(v);
      p(modern ? blanda("N", "k", 0.3) : "N", 7, 12, 2, 4);
      var vaningar = [[0, 5, 3.5], [3, 9, 5.5], [7, 13, 7.5]];
      var mork = modern ? blanda("G", "k", 0.35) : "G", skugga = modern ? blanda("g", "G", 0.5) : "g";
      vaningar.forEach(function (t) {
        for (var y = t[0]; y <= t[1]; y++) {
          var hw = Math.max(1, Math.round((y - t[0] + 1) / (t[1] - t[0] + 1) * t[2]));
          for (var x = 8 - hw; x < 8 + hw; x++) {
            var kant = x === 8 - hw || x === 8 + hw - 1 || y === t[1];
            p(kant ? mork : x < 8 ? (modern && x < 8 - hw / 2 ? "l" : "g") : skugga, x, y);
          }
        }
      });
      p("l", 7, 1); p("l", 6, 5); p("l", 4, 10);
      if (v & 1) p("w", 9, 7);
    },
    "M": function (v) { // jättesvamp
      grasRuta(v);
      p(modern ? blanda("L", "k", 0.5) : "k", 6, 9, 4, 7); p("w", 7, 9, 2, 6); p("L", 8, 9, 1, 6);
      if (modern) klumpM(8, 6, 7.5, 5, [blanda("p", "k", 0.45), "p", blanda("p", "P", 0.4), "P", blanda("P", "w", 0.5)], v + 31, 0.08);
      else klump(8, 6, 7.5, 5, "k", "p", "P", null);
      p("w", 4, 4, 2, 1); p("w", 10, 3, 1, 1); p("w", 8, 7, 2, 1);
    },
    "m": function (v) { grasRuta(v); svampar(v); },
    "z": function (v) { grottGolv(v); svampar(v + 2); },
    "Y": function (v) { // palm
      grasRuta(v);
      var stam = modern ? blanda("n", "t", 0.25) : "n";
      for (var y = 7; y < 16; y++) { var x = 7 + Math.round(Math.sin((y - 7) / 3.5 + v) * 1); p(stam, x, y, 2, 1); if (y % 2) p("N", x + 1, y, 1, 1); }
      if (modern) klumpM(8, 5, 7.8, 5, lov(), v + 41, 0.6);
      else klump(8, 5, 7.6, 4.6, "G", "g", "l", "G");
      p("N", 6, 7, 2, 2); p("n", 6, 7, 1, 1); p("N", 9, 7, 2, 2); p("n", 9, 7, 1, 1);
    },
    "A": function (v, f, nere) { bom(v, nere, "r", "R", "o"); }, // röd bom: uppe när växeln är av
    "B": function (v, f, nere) { bom(v, nere, "b", "B", "c"); }, // blå bom: uppe när växeln är på
    "h": function (v) { // högt gräs – strånas toppar ritas av motorn så att de kan röra sig
      grasRuta(v);
      var r = slump(v + 71), mork = blanda("g", "G", 0.5), mitt = blanda("g", "G", 0.3);
      for (var i = 0; i < 12; i++) p(i % 2 ? mork : mitt, (r() * 15) | 0, 8 + ((r() * 8) | 0), 2, 1);
    },
    "v": function (v, f) { // grunt vatten – går att vada i med stövlar
      if (hoppaMark) return;
      p(blanda("b", "c", 0.5), 0, 0, 16, 16);
      var r = slump(v + 81);
      for (var i = 0; i < 6; i++) p(blanda("c", "T", 0.4), (r() * 15) | 0, (r() * 15) | 0, 2, 1);
      for (var k = 0; k < 3; k++) p(blanda("b", "c", 0.3), (r() * 15) | 0, (r() * 15) | 0, 3, 1);
      for (var j = 0; j < 3; j++) {
        var y = j * 5 + 2 + (v & 1), x = (j * 6 + f + v * 4) % 16;
        p(blanda("b", "C", 0.55), x, y, 3, 1);
        if ((f + j) % 6 === 1) p("w", (x + 1) % 16, y, 1, 1);
      }
    },
    "i": function (v) { // is – man glider tills man stöter i något
      if (hoppaMark) return;
      p(blanda("C", "c", 0.25), 0, 0, 16, 16);
      var r = slump(v + 91);
      for (var i = 0; i < 3; i++) {
        var x = (r() * 12) | 0, y = 2 + ((r() * 12) | 0);
        for (var k = 0; k < 4; k++) p("w", x + k, y - k, 1, 1);
      }
      for (var j = 0; j < 4; j++) p(blanda("c", "b", 0.3), (r() * 15) | 0, (r() * 15) | 0, 1 + (j % 2), 1);
      if (v & 1) { p(blanda("c", "C", 0.5), 3, 11, 5, 1); p(blanda("c", "C", 0.5), 7, 12, 3, 1); }
    },
    "u": function (v) { grottGolv(v); },
    "V": function (v) { // grottvägg
      p(blanda("v", "k", 0.35), 0, 0, 16, 16);
      var r = slump(v + 51);
      for (var i = 0; i < 5; i++) {
        var cx = (r() * 16) | 0, cy = (r() * 15) | 0, w = 3 + ((r() * 4) | 0);
        p(blanda("E", "v", 0.5), cx, cy, w, 2); p("E", cx, cy, w - 1, 1);
      }
      p("k", 0, 15, 16, 1);
    },
    "Q": function (v) { // grottöppning – två bredvid varandra blir en bred öppning
      RITA_RUTA.V(v);
      for (var y = 3; y < 16; y++) {
        for (var x = 0; x < 16; x++) {
          var dx = (x + 0.5 - 8) / 9, dy = (y + 0.5 - 16) / 13, d = dx * dx + dy * dy;
          if (d < 1) p(d > 0.8 ? "E" : "k", x, y);
        }
      }
    },
    "#": function (v) {
      grasRuta(v);
      if (modern) {
        klumpM(8, 9, 7.6, 6.6, [blanda("E", "k", 0.35), "E", "e", "L", blanda("L", "w", 0.5)], v + 17, 0.12);
        p(blanda("E", "k", 0.3), 6, 9, 3, 1); p(blanda("E", "k", 0.3), 8, 10, 1, 2);
        if (v & 1) { p("G", 3, 6, 2, 1); p("g", 4, 5, 1, 1); }
        return;
      }
      klump(8, 9, 7.6, 6.6, "E", "e", "L", "E");
      p("k", 2, 15, 12, 1);
      if (v & 1) { p("G", 3, 6, 2, 1); p("g", 4, 5, 1, 1); }
    },
    "I": function (v) {
      grasRuta(v);
      var kant = modern ? blanda("E", "k", 0.4) : "k";
      p(kant, 3, 2, 10, 14); p("e", 4, 2, 8, 13); p("L", 4, 3, 2, 11); p("E", 10, 3, 2, 12);
      p(kant, 4, 1, 8, 1); p("e", 5, 2, 6, 1);
      p("E", 6, 6, 3, 1); p("E", 7, 6, 1, 4);
      p("G", 4, 12, 3, 2); p("g", 5, 11, 2, 1);
    },
    "~": function (v, f) { vattenRuta(v, f); },
    "n": function (v, f) {
      vattenRuta(v, f);
      if (modern) klumpM(8, 9, 6, 4.5, [blanda("G", "k", 0.3), "G", "g", "l", "l"], v + 13, 0.05);
      else klump(8, 9, 6, 4.5, "G", "g", "l", null);
      p("b", 8, 6, 1, 4);
      if (v & 1) { p("P", 5, 7, 3, 2); p("w", 6, 7, 1, 1); p("y", 6, 8, 1, 1); }
    },
    "=": function () {
      p("t", 0, 0, 16, 16);
      for (var x = 0; x < 16; x += 4) p("N", x, 0, 1, 16);
      p("T", 1, 3, 2, 1); p("T", 9, 9, 2, 1);
      p("N", 0, 0, 16, 2); p("n", 0, 1, 16, 1);
      p("N", 0, 14, 16, 2); p("n", 0, 14, 16, 1);
    },
    "b": function (v) {
      grasRuta(v);
      if (modern) klumpM(8, 9, 7, 6.5, lov(), v + 23, 0.2);
      else klump(8, 9, 7, 6.5, "G", "g", "l", "G");
      p("G", 5, 9, 1, 1); p("G", 10, 7, 1, 1); p("G", 8, 12, 1, 1);
      if (v & 1) { p("r", 6, 6, 1, 1); p("r", 10, 11, 1, 1); }
    },
    "q": function (v) { RITA_RUTA.b(v); },
    "a": function (v) { // röd matta med guldkant
      if (hoppaMark) return;
      p("R", 0, 0, 16, 16);
      p(modern ? blanda("R", "r", 0.4) : "r", 2, 0, 12, 16);
      p("Y", 1, 0, 1, 16); p("Y", 14, 0, 1, 16);
      if (v & 1) { p(blanda("r", "y", 0.4), 7, 6, 2, 2); p(blanda("r", "y", 0.4), 6, 7, 4, 1); }
    },
    "-": function (v) { rals(v, false); }, // räls vågrät
    "|": function (v) { rals(v, true); },  // räls lodrät
    "+": function (v) { rals(v, false); rals(v, true, true); }, // korsning / kurva
    "o": function (v) { // månens yta
      if (hoppaMark) return;
      p(blanda("L", "e", 0.35), 0, 0, 16, 16);
      var r = slump(v + 131);
      for (var i = 0; i < 10; i++) p(i % 3 ? blanda("L", "e", 0.6) : "w", (r() * 15) | 0, (r() * 15) | 0, 1 + (i % 2), 1);
      if (v & 1) { p("e", 3, 9, 3, 2); p(blanda("L", "w", 0.5), 3, 8, 3, 1); }
    },
    "c": function (v) { // krater
      RITA_RUTA.o(v);
      for (var y = 1; y < 15; y++) for (var x = 1; x < 15; x++) {
        var dx = (x + 0.5 - 8) / 7, dy = (y + 0.5 - 8) / 6.2, d = dx * dx + dy * dy;
        if (d > 1) continue;
        p(d > 0.7 ? (dy < 0 ? "e" : "w") : d > 0.45 ? "E" : blanda("E", "k", 0.3), x, y);
      }
    },
    "k": function (v) { // rymd
      p(blanda("k", "v", 0.4), 0, 0, 16, 16);
      var r = slump(v + 141);
      for (var i = 0; i < 4; i++) p(i ? blanda("w", "c", 0.3) : "y", (r() * 15) | 0, (r() * 15) | 0, 1, 1);
    },
    "E": function (v) { // kaktus
      grasRuta(v);
      var mork = "#2f6a2a", mitt = "#4f8f3a", ljus = "#7fbf5a";
      p(mork, 6, 1, 4, 14); p(mitt, 7, 1, 2, 14); p(ljus, 7, 2, 1, 11);
      p(mork, 2, 4, 3, 6); p(mitt, 3, 4, 1, 5); p(mork, 2, 8, 5, 3); p(mitt, 3, 9, 3, 1);
      p(mork, 11, 2, 3, 6); p(mitt, 12, 2, 1, 5); p(mork, 9, 5, 5, 3); p(mitt, 10, 6, 3, 1);
      p("w", 6, 4, 1, 1); p("w", 9, 8, 1, 1); p("w", 2, 6, 1, 1); p("w", 13, 3, 1, 1); p("w", 6, 11, 1, 1);
    },
    "f": function (v) { // trästaket
      grasRuta(v);
      var mork = modern ? blanda("N", "k", 0.3) : "N";
      p(mork, 1, 3, 3, 13); p("n", 2, 3, 1, 12);
      p(mork, 12, 3, 3, 13); p("n", 13, 3, 1, 12);
      p(mork, 0, 6, 16, 3); p("n", 0, 6, 16, 1);
      p(mork, 0, 11, 16, 3); p("n", 0, 11, 16, 1);
    },
    "r": function (v) { // korallrev
      if (!hoppaMark) RITA_RUTA.S(v);
      var f = [["r", "R", "P"], ["P", "r", "w"], ["o", "r", "y"], ["p", "v", "P"]][v % 4];
      var mork = modern ? blanda(f[1], "k", 0.25) : f[1];
      function q(c, x, y, w, h) { p(c, v % 2 ? 16 - x - w : x, y, w, h); }
      q(mork, 3, 13, 10, 3); q(f[0], 4, 13, 8, 1);
      q(mork, 6, 4, 3, 10); q(f[0], 7, 4, 1, 9);
      q(mork, 3, 9, 4, 2); q(mork, 2, 3, 3, 7); q(f[0], 3, 3, 1, 7); q(f[0], 4, 9, 2, 1);
      q(mork, 9, 7, 4, 2); q(mork, 11, 1, 3, 7); q(f[0], 12, 1, 1, 7); q(f[0], 9, 7, 2, 1);
      q(f[2], 3, 3, 1, 1); q(f[2], 12, 1, 1, 1); q(f[2], 7, 4, 1, 1);
      q(mork, 0, 10, 2, 4); q(f[0], 0, 10, 1, 3); q(mork, 14, 9, 2, 5); q(f[0], 15, 9, 1, 4);
    },
    "g": function (v, f) { // sjögräs (tång)
      if (!hoppaMark) RITA_RUTA.S(v);
      var mork = modern ? blanda("G", "k", 0.3) : "G";
      for (var i = 0; i < 4; i++) {
        var x = 1 + i * 4;
        for (var y = 1 + (i % 2) * 2; y < 16; y++) {
          var dx = Math.round(Math.sin(y / 2.5 + i + v) * 1.2);
          p(mork, x + dx, y, 2, 1); p(y % 4 ? "g" : "l", x + dx, y, 1, 1);
        }
      }
    },
    "x": function (v) { // bord med flaskor (saloon)
      if (!hoppaMark) RITA_RUTA["="](v);
      var mork = modern ? blanda("N", "k", 0.3) : "N";
      p(mork, 2, 5, 12, 9); p("n", 3, 5, 10, 7); p(modern ? blanda("n", "t", 0.4) : "t", 4, 6, 8, 1);
      p(mork, 5, 13, 2, 3); p(mork, 9, 13, 2, 3);
      p("k", 5, 2, 2, 4); p("g", 5, 3, 2, 3); p("k", 9, 3, 2, 3); p("y", 9, 4, 2, 2);
    },
    "N": function (v) { // isstaty – smälter bara av eld
      grasRuta(v);
      p(modern ? blanda("L", "e", 0.35) : "L", 3, 13, 10, 3);
      p("c", 5, 3, 6, 10); p("C", 6, 3, 4, 10);
      p("c", 4, 6, 1, 4); p("c", 11, 6, 1, 4);
      p(modern ? blanda("C", "w", 0.5) : "C", 6, 0, 4, 3); p("c", 5, 1, 1, 2); p("c", 10, 1, 1, 2);
      p("b", 7, 1, 1, 1); p("b", 8, 1, 1, 1);
      p("w", 6, 4, 1, 6); if (modern) { p("w", 9, 1, 1, 1); p(blanda("C", "w", 0.6), 7, 9, 2, 3); }
    },
    "U": function (v) { // igloovägg av snöblock
      grasRuta(v);
      var lin = modern ? blanda("c", "b", 0.25) : "c";
      p(modern ? blanda("w", "C", 0.35) : "w", 0, 1, 16, 15);
      for (var y = 5; y < 16; y += 4) p(lin, 0, y, 16, 1);
      for (var r = 0; r < 4; r++) for (var x = (r % 2) * 4; x < 16; x += 8) p(lin, x, 1 + r * 4, 1, 4);
      p(lin, 0, 0, 16, 1); p("w", 0, 1, 16, 1);
      p(modern ? blanda("c", "k", 0.35) : "c", 0, 15, 16, 1);
    },
    "J": function (v) { // igloons ingång
      RITA_RUTA.U(v);
      p("k", 3, 5, 10, 11); p("B", 4, 6, 8, 10); p(modern ? blanda("B", "k", 0.5) : "k", 5, 8, 6, 8);
    },
    "j": function (v) { // taggsnår – bara eld biter på det
      grasRuta(v);
      var mork = modern ? blanda("N", "k", 0.4) : "N";
      if (modern) klumpM(8, 9, 7.4, 6.6, [mork, "N", blanda("N", "G", 0.5), blanda("n", "G", 0.4), "n"], v + 111, 0.35);
      else klump(8, 9, 7.4, 6.6, "k", "N", "n", null);
      var r = slump(v + 113);
      for (var i = 0; i < 9; i++) {
        var x = 2 + ((r() * 12) | 0), y = 3 + ((r() * 11) | 0);
        p(modern ? blanda("t", "w", 0.4) : "t", x, y, 1, 1); p(mork, x + 1, y + 1, 1, 1);
      }
      p("G", 4, 6, 2, 1); p("G", 10, 10, 2, 1);
    },
    "Z": function (v) { // stenblock – kan sprängas med en bomb
      grasRuta(v);
      if (modern) klumpM(8, 8.5, 7.8, 7.2, [blanda("E", "k", 0.45), "E", "e", blanda("e", "L", 0.5), "L"], v + 61, 0.08);
      else klump(8, 8.5, 7.8, 7.2, "k", "e", "L", "E");
      var spr = modern ? blanda("E", "k", 0.5) : "k";
      p(spr, 4, 7, 4, 1); p(spr, 8, 6, 1, 4); p(spr, 9, 10, 3, 1); p(spr, 5, 11, 2, 1);
    },
    "F": function (v, f) { // lava – stelnar till sten av isstenar
      if (hoppaMark) return;
      p("R", 0, 0, 16, 16);
      var r = slump(v + 101);
      for (var i = 0; i < 7; i++) p(i % 2 ? "r" : blanda("R", "k", 0.3), (r() * 15) | 0, (r() * 15) | 0, 2 + (i % 2), 1);
      for (var j = 0; j < 3; j++) {
        var y = j * 5 + 2 + (v & 1), x = (j * 6 + f + v * 3) % 16;
        p("o", x, y, 3, 1); p("y", (x + 1) % 16, y, 1, 1);
      }
      if ((f + v) % 3 === 0) { p("y", 4 + v * 2, 9, 2, 2); p("w", 5 + v * 2, 9, 1, 1); }
    },
    "C": function (v) { // glödande kristall
      grottGolv(v);
      var c1 = modern ? blanda("c", "k", 0.3) : "b";
      [[5, 4, 3, 11], [9, 2, 3, 13], [2, 8, 2, 7], [12, 7, 2, 8]].forEach(function (k, i) {
        p(c1, k[0], k[1], k[2], k[3]); p(i % 2 ? "C" : "c", k[0], k[1], 1, k[3] - 1); p("w", k[0], k[1], 1, 1);
      });
    }, // ser ut som en vanlig buske – men döljer en grotta
    "K": function (v) { // sprickig klippa – kan skjutas sönder
      RITA_RUTA["#"](v);
      var spr = modern ? blanda("E", "k", 0.55) : "k";
      p(spr, 8, 4, 1, 3); p(spr, 7, 7, 1, 2); p(spr, 9, 7, 1, 3); p(spr, 6, 9, 1, 2); p(spr, 10, 10, 1, 2); p(spr, 5, 6, 2, 1);
      p("L", 9, 4, 1, 1);
    },
    "_": function (v) {
      stigRuta(v);
      p("k", 2, 2, 12, 12); p("E", 3, 3, 10, 10); p("e", 4, 4, 8, 8); p("L", 4, 4, 8, 1); p("L", 4, 4, 1, 8);
      p("E", 7, 7, 2, 2);
    },
    "G": function (v, f, oppen) {
      stigRuta(v);
      if (oppen) { p("N", 0, 0, 2, 3); p("N", 14, 0, 2, 3); return; }
      p("k", 0, 0, 16, 16);
      p("n", 1, 0, 3, 15); p("n", 6, 0, 4, 15); p("n", 12, 0, 3, 15);
      p("t", 1, 0, 1, 15); p("t", 6, 0, 1, 15); p("t", 12, 0, 1, 15);
      p("N", 0, 4, 16, 2); p("N", 0, 10, 16, 2);
      p("e", 7, 4, 2, 2); p("e", 7, 10, 2, 2);
    },
    "s": function (v) {
      grasRuta(v);
      var kant = modern ? blanda("N", "k", 0.4) : "k";
      p(kant, 6, 9, 4, 7); p("n", 7, 9, 2, 6);
      p(kant, 1, 2, 14, 9); p("t", 2, 3, 12, 7); p("T", 2, 3, 12, 1);
      p("n", 4, 5, 8, 1); p("n", 4, 7, 6, 1);
    },
    "H": function () {
      p("n", 0, 0, 16, 16);
      for (var y = 0; y < 16; y += 4) { p("N", 0, y + 3, 16, 1); p("t", 0, y, 16, 1); }
      p("N", 3, 1, 1, 2); p("N", 11, 9, 1, 2);
    },
    "R": function () {
      p("R", 0, 0, 16, 16);
      for (var y = 0; y < 16; y += 4) {
        for (var x = (y / 4) % 2 * 2; x < 16; x += 4) { p("r", x, y, 3, 3); p("o", x, y, 3, 1); }
      }
      p("k", 0, 15, 16, 1);
    },
    "d": function () {
      RITA_RUTA.H();
      p("k", 3, 2, 10, 14); p("N", 4, 3, 8, 13); p("n", 5, 4, 2, 11); p("n", 9, 4, 2, 11);
      p("y", 10, 9, 1, 1);
    },
    "W": function (v) {
      p("e", 0, 0, 16, 16);
      for (var y = 0; y < 16; y += 8) {
        p("E", 0, y + 7, 16, 1); p("L", 0, y, 16, 1);
        var o = (y / 8) % 2 ? 4 : 0;
        p("E", (o + 3) % 16, y, 1, 7); p("E", (o + 11) % 16, y, 1, 7);
      }
      if (v === 2) { p("G", 2, 14, 3, 1); p("g", 3, 13, 1, 1); }
    },
    "P": function (v) {
      if (hoppaMark) return;
      p("E", 0, 0, 16, 16);
      p("e", 1, 1, 6, 6); p("e", 9, 9, 6, 6);
      p("v", 9, 1, 6, 6); p("v", 1, 9, 6, 6);
      if (v === 3) p("L", 2, 2, 1, 1);
    },
    "X": function (v) {
      RITA_RUTA.P(v);
      var kant = modern ? blanda("E", "k", 0.4) : "k";
      p(kant, 3, 0, 10, 16); p("L", 4, 0, 8, 15); p("e", 7, 0, 3, 15); p("E", 10, 0, 2, 15);
      p("w", 5, 0, 1, 15); p(kant, 2, 13, 12, 3); p("e", 3, 13, 10, 2);
    },
    "L": function (v, f, oppen) {
      RITA_RUTA.W(v);
      if (oppen) {
        p("k", 1, 2, 14, 14); p("v", 2, 4, 12, 12); p("E", 2, 12, 12, 1); p("E", 2, 14, 12, 1);
        return;
      }
      p("k", 1, 2, 14, 14); p("n", 2, 3, 12, 13); p("N", 2, 3, 12, 1);
      p("N", 5, 3, 1, 13); p("N", 10, 3, 1, 13);
      p("E", 2, 7, 12, 2); p("E", 2, 12, 12, 2);
      p("Y", 6, 9, 4, 3); p("k", 7, 10, 2, 1);
    },
    "O": function () {
      p("k", 0, 0, 16, 16); p("v", 1, 0, 14, 10);
      p("E", 0, 12, 16, 1); p("E", 0, 15, 16, 1);
    }
  };

  // Ger en färdig 16x16-ruta. v = variant (0–3), f = animationsbild, oppen = för grind/dörr,
  // baraSak = rita bara saken (trädet, stenen ...) utan marken under.
  function ruta(ch, v, f, oppen, baraSak) {
    var nyckel = "ruta|" + ch + v + (f || 0) + (oppen ? "o" : "") + (baraSak ? "s" : "");
    if (cache[nyckel]) return cache[nyckel];
    var c = document.createElement("canvas");
    c.width = 16; c.height = 16;
    g = c.getContext("2d");
    hoppaMark = !!baraSak;
    (RITA_RUTA[ch] || RITA_RUTA["."])(v, f || 0, oppen);
    hoppaMark = false;
    cache[nyckel] = c;
    return c;
  }

  // Mjuka övergångar (modern stil): gräs som växer in över en stig, eller
  // strandkant i vattnet. r = sida: 0 upp, 1 höger, 2 ner, 3 vänster.
  function kant(typ, r, v) {
    var nyckel = "kant|" + typ + r + v;
    if (cache[nyckel]) return cache[nyckel];
    var c = document.createElement("canvas");
    c.width = 16; c.height = 16;
    g = c.getContext("2d");
    var rnd = slump(v * 7 + r * 3 + 61);
    for (var i = 0; i < 16; i++) {
      var djup = typ === "gras" ? 1 + (rnd() < 0.55 ? 1 : 0) + (rnd() < 0.2 ? 1 : 0) : 2;
      for (var j = 0; j < djup; j++) {
        var ch;
        if (typ === "gras") ch = j === djup - 1 ? blanda("g", "G", 0.35) : "g";
        else { if (j === 0 && rnd() < 0.35) continue; ch = j === 0 ? blanda("c", "w", 0.4) : blanda("b", "B", 0.5); }
        var x = r === 0 ? i : r === 1 ? 15 - j : r === 2 ? i : j;
        var y = r === 0 ? j : r === 1 ? i : r === 2 ? 15 - j : i;
        p(ch, x, y);
      }
      if (typ === "gras" && rnd() < 0.18) {
        var bx = r === 0 || r === 2 ? i : r === 1 ? 15 - djup : djup;
        var by = r === 1 || r === 3 ? i : r === 0 ? djup : 15 - djup;
        p("l", bx, by);
      }
    }
    cache[nyckel] = c;
    return c;
  }

  satTema("dag");

  return {
    TEMAN: TEMAN,
    FIGURER: FIGURER,
    RITA_RUTA: RITA_RUTA,
    satTema: satTema,
    satStil: satStil,
    satVarldsfarger: satVarldsfarger,
    tema: function () { return tema; },
    modern: function () { return modern; },
    farg: farg,
    blanda: blanda,
    figur: figur,
    ruta: ruta,
    kant: kant
  };
})();
