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
  // De åtta nya världarna (Pyttelandet, Djungeltemplet, Dinosauriedalen, Rymdbasen,
  // Godisriket, Leksaksaffären, Vikingafjorden, Klocktornet)
  var V8_SPEGEL = [
      "................", "...........kk...", "..........kwCk..", ".........kwCk...", "........kwCk....", ".......kwCk.....", "......kwCk......", ".....kwCk.......", "....kwCk........", "...kwCk.........", "...kkk..........", "......kn........", ".....knnk.......", "....knNNnk......", "...kkkkkkkk.....", "................"
    ];
  var V8_SOLKALLA = sym([
      "........", "...y..y.", "....y..y", ".y..kkkk", "..y.kyyy", "....kyyy", "yy.kykyk", "...kyyyy", "...kyyyy", "yy.kyRyy", "....kyRR", "..y.kyyy", ".y..kkkk", "....y..y", "...y..y.", "........"
    ]);
  var V8_LJUSMAL = sym([
      "........", "........", "......kk", ".....kll", "....klll", "....klGl", "....kgGG", ".....kgG", "......kk", ".....kLL", ".....keL", "....kLLL", "....keeL", "...kEEEE", "...kkkkk", "........"
    ]);
  var V8_SKEPPSKLOCKA = [
      "................", ".......kk.......", "...kkkkkkkkkk...", "...knnnnnnnnk...", "...kkkkYYkkkk...", "......kYYk......", ".....kYyyYk.....", ".....kYyyYk.....", "....kYyyyyYk....", "....kYyyyyYk....", "...kYYYYYYYYk...", "...kkkkYYkkkk...", "......kkkk......", "....n.....n.....", "....n.....n.....", "...kkk...kkk...."
    ];
  var V8_TIDSSPAK = [
      "................", "..........kk....", ".........kyok...", ".........kok....", "........kek.....", ".......kek......", "......kek.......", ".....kek........", "....kek.........", "...kkkkkkkkk....", "..kYYYYYYYYYk...", "..kYkYkYkYkYk...", "..kYYYYYYYYYk...", "..kYYYYYYYYYk...", "..kkkkkkkkkkk...", "................"
    ];
  var V8_UTTAG = [
      "................", "................", "....kkkkkkkk....", "...keeeeeeeek...", "...keLLLLLLek...", "...keLkLLkLek...", "...keLkLLkLek...", "...keLLLLLLek...", "...keLLrrLLek...", "...keLLRrLLek...", "...keeeeeeeek...", "...kkkkkkkkkk...", "....kE....Ek....", "....kk....kk....", "................", "................"
    ];
  var V8_LADA = [
      "................", "................", "................", "................", "................", "...kkkkkkkkkk...", "..kbbbbbbbbbbk..", "..kkkkkkkkkkkk..", "..kryyrryyrrk.kk", "..kryyrryyrrkkYk", "..krrrrrrrrrk.k.", "..kryyrryyrrk...", "..kryyrryyrrk...", "..krrrrrrrrrk...", "..kkkkkkkkkkkk..", "................"
    ];
  var V8_KUGGHJUL = [
      "................", ".......kk.......", "...kk.kYYk.kk...", "...kYkYyyYkYk...", "....kYyyyyYk....", "..kkYyyYYyyYkk..", ".kYYyyYkkYyyYYk.", ".kYyyYk..kYyyYk.", ".kYyyYk..kYyyYk.", ".kYYyyYkkYyyYYk.", "..kkYyyYYyyYkk..", "....kYyyyyYk....", "...kYkYyyYkYk...", "...kk.kYYk.kk...", ".......kk.......", "................"
    ];
  var V8_KUGGHJUL_2 = [
      "................", "....kk....kk....", "....kYk..kYk....", "....kYYkkYYk....", "..kk.kYyyYk.kk..", "..kYkYyYYyYkYk..", "...kYyYkkYyYk...", "..kYyYk..kYyYk..", "..kYyYk..kYyYk..", "...kYyYkkYyYk...", "..kYkYyYYyYkYk..", "..kk.kYyyYk.kk..", "....kYYkkYYk....", "....kYk..kYk....", "....kk....kk....", "................"
    ];
  var V8_LASER = [
      ".rr.", "ryyr", "ryyr", ".rr."
    ];
  var V8_VATTENDROPPE = [
      ".c.", "cCc", "cwc", ".c."
    ];
  var V8_SPIRALFJADER = [
      ".LLL.", "e...e", ".LLL.", "e...e", ".LLL."
    ];
  var V8_SMARAGD = [
      ".kk.", "klgk", "kggk", ".kk."
    ];
  var V8_SVAMPPORTAL = [
      "................", "....kkkkkkkk....", "..kkrrrrrrrrkk..", ".krrwwrrrrwwrrk.", ".krwwwrrrrwwwrk.", "krrrrrrwwrrrrrrk", "krrrrrwwwwrrrrrk", "kkkkkkkkkkkkkkkk", "....kwwwwwwk....", "....kwwkkwwk....", "....kwkpckwk....", "....kwkcpkwk....", "....kwkpckwk....", "....kwkkkkwk....", "...kkkkkkkkkk...", "................"
    ];
  var V8_LIANPORTAL = [
      "kGGkkkkkkkkkGGGk", "kgGgGgGgGgGgGgGk", ".kgGlgk..kglGgk.", "..kgk......kgk..", "..kGk.kkkk.kGk..", "..kgkkpccpkkgk..", "..kGkpcwwcpkGk..", "..kgkcwccwckgk..", "..kGkcwccwckGk..", "..kgkpcwwcpkgk..", "..kGkkpccpkkGk..", "..kgk.kkkk.kgk..", "..kGl......lGk..", "..kgk......kgk..", ".kGGGk....kGGGk.", "................"
    ];
  var V8_FOSSILPORTAL = [
      "................", "...kkkkkkkkkk...", "..kLLLLLLLLLLk..", ".kLeLLLLLLLLeLk.", ".kLLewwwwwweLLk.", ".kLLwkLLLLkwLLk.", ".kLLwLLwwLLwLLk.", ".kLLwLwkkwLwLLk.", ".kLLwLwccwLwLLk.", ".kLLwLwkkwLwLLk.", ".kLLwLLwwLLwLLk.", ".kLLwkLLLLkwLLk.", ".kLLewwwwwweLLk.", ".kEEEEEEEEEEEEk.", "..kkkkkkkkkkkk..", "................"
    ];
  var V8_PEPPARKAKSHUS = [
      "................", ".......kk.......", "......kwwk......", ".....kwPPwk.....", "....kwPwwPwk....", "...kwwwwwwwwk...", "..kwnnnnnnnnwk..", "..knnnnnnnnnnk..", "..knwPnkknPwnk..", "..knnnnkpkknnk..", "..knyrnkcpknrk..", "..knnnnkpckynk..", "..knPwnkcpknnk..", "..knnnnkkkknnk..", "..kkkkkkkkkkkk..", "................"
    ];
  var V8_SKYLTFONSTER = [
      "kkkkkkkkkkkkkkkk", "krrwwrrwwrrwwrrk", "kkkkkkkkkkkkkkkk", "knnnnnnnnnnnnnnk", "knkkkkkkkkkkkknk", "knkCCCpcCCCCCknk", "knkCCcwpcCCCCknk", "knkCCpcwcCnCCknk", "knkCCCpcCnnnCknk", "knkCCCCCCCnCCknk", "knkCyCCCCCCCCknk", "knkyyyCCCCPCCknk", "knkkkkkkkkkkkknk", "knnnnnnnnnnnnnnk", "kkkkkkkkkkkkkkkk", "................"
    ];
  var V8_VIKINGASKEPP = [
      "................", ".......kk.......", ".......kn.......", "....kkkknkkkk...", "....krwrnrwrk...", "....kwrwnwrwk...", "....krwrnrwrk...", "....kkkknkkkk...", ".kk....kn....kk.", "kyk....kn....kyk", "kNkkkkkkkkkkkkNk", ".kNyNyNyNyNyNNk.", "..kNNNNNNNNNNk..", "...kkkkkkkkkk...", "..ccbbbbbbbbcc..", "...cc......cc..."
    ];
  var V8_STADSKLOCKA = [
      "................", "......kkkk......", "....kkYYYYkk....", "...kYYwwwwYYk...", "..kYwwwkwwwwYk..", "..kYwwwkwwwwYk..", "..kYwwwkkkkwYk..", "..kYwwwwwwwwYk..", "...kYYwwwwYYk...", "....kkYYYYkk....", "......kccck.....", "......kcpck.....", "......kpcck.....", ".....kkkkkkk....", "....kYYYYYYYk...", "....kkkkkkkkk..."
    ];
  var V8_NYCKELPIGA = sym([
      "........", "........", "....k...", ".....k..", "......kk", ".....kEE", "....kkEw", "...krrkk", "..krrrrk", "..krkrrk", ".krrrrrk", ".krrkkrk", ".krrrrrk", "..krrrrk", "...kkkkk", "..k.k..."
    ]);
  var V8_MYRA = [
      "................", "................", "............k...", "...........k.k..", "..........k...k.", "..........kkk...", ".........kNNNk..", "..kkkk..kNNwNk..", ".kNNNNk.kNNNNk..", "kNnNNNNkkNNNk...", "kNNNNNNkNNkk....", ".kNNNNk.kk......", "..kkkk.k.k.k....", "......k..k..k...", ".....k...k...k..", "................"
    ];
  var V8_HUMLA = sym([
      "........", "........", ".CC....k", "CwwC..k.", "CwwC.kkk", ".CCkkwkk", "...kyyyy", "..kyyyyy", ".kkkkkkk", ".kyyyyyy", ".kkkkkkk", "..kyyyyy", "...kkkkk", ".......k", "........", "........"
    ]);
  var V8_GETING_1 = [
      "................", "................", "....CC..CC......", "...CwwCCwwC.....", "....CCkkCC......", "......kyyk.k.k..", ".....kyykyk.k...", "..kkkkkkkkkwk...", ".kykykykykkkk...", "kkyykyykyyk.....", ".kykykykykk.....", "..kkkkkkkk......", "...k..k..k......", "..k..k..k.......", "................", "................"
    ];
  var V8_SKALBAGGE_1 = [
      "................", "................", "....k.....k.....", ".....k...k......", "......kkk.......", ".....kgGgk......", "....kGlgGlk.....", "...kGgggGggk....", "..kkGgggkggGk...", ".k.kGlggkgggk.k.", "...kGgggkgggk...", "..kkGgggkggGkk..", ".k..kGggkgGk..k.", "....kkkkkkkk....", "...k..k..k..k...", "................"
    ];
  var V8_SPINDEL = sym([
      "........", ".....y.y", ".....yyy", "k...kvvv", ".k.kvrvr", "..kkvvvv", "kk.kkwkw", "..kkvvvv", ".k.kvvpv", "k.kvvpvv", ".kkvvvvp", "k.kvvpvv", "..kvvvvv", ".k.kvvvv", "k...kkkk", "........"
    ]);
  var V8_SILKESNYSTAN = sym([
      "........", "........", "....kkkk", "...kwwww", "..kwLwww", ".kwwwLww", ".kLwwwLw", ".kwLwwwL", ".kwwLwww", ".kwwwLww", "..kwwwLw", "...kwwww", "....kkkk", "......kL", "........", "........"
    ]);
  var V8_PAPEGOJA = [
      "................", "......kkkk......", ".....krrrrk.....", "....krrwkrrk....", "....krrrryyk....", "....krrrkkyk....", "...krrrrk.k.....", "...kbrrrrk......", "..kbbbrrrk......", "..kbbbyrrk......", "..kbbyyrrk......", "...kbyyrk.......", "....kyrrk.......", "....kkokk.......", "....kbbk........", ".....kbk........"
    ];
  var V8_APA = [
      "................", ".....kkkk.......", "...kknnnnkk.....", "..kSknnnnkSk....", "..kSknsssknSk...", "...knswksswk....", "....kssssss.k...", "....kskkkssk....", ".....kssssk.....", "....knnnnnnk....", "...knnsssnnk....", "..knk.kssk.knk..", "..kk..knnk..kk..", "......kn.nk..kk.", ".....kk...kk.kNk", "..............k."
    ];
  var V8_ELEFANT = [
      "................", "..kkk....kkkk...", ".kLLLk..kLLLLk..", ".kLeLLkkLLLLLLk.", ".kLeLLLLLLwkLLk.", ".kLeLLLLLLLLLLk.", ".kLLLLLLLLLLLLLk", "..kkLLLLLLLLwLLk", "...kLLLLLLLLkLk.", "..kLLLLLLLLLkLk.", "..kLLLLLLLLLkLk.", "..kLLkLLLLkLkLk.", "..kLLkkLLkkLk.kk", "..kLLk.kLLkLk...", "..kkkk.kkkkkk...", "................"
    ];
  var V8_ORM_1 = [
      "................", "................", "................", "................", "...........kkk..", "..........kglgk.", "..........kgwkr.", "...........kggk.", "....kkkk...kgk..", "...kgggGk.kgk...", "..kgklkgGkggk...", "..kgk.kgggGk....", "...kgkkkGgk.....", "....kgggGk......", ".....kkkk.......", "................"
    ];
  var V8_SPINNARE_1 = [
      "................", "................", "................", "................", "................", "................", "..k..kkkk..k....", "...kkNNNNkk.....", ".kkkNrNNrNkkk...", "...kNNNNNNk.....", ".kkkNNNNNNkkk...", "...kkNNNNkk.....", "..k..kkkk..k....", "................", "................", "................"
    ];
  var V8_JAGUAR = sym([
      "........", "..kk....", ".kYYk...", ".kYyYkkk", "..kYyyyy", "..kyyyyy", ".kyklkyy", ".kyykkyy", ".kyyyyNN", "..kyyywk", "...kyyyy", "..kYyyyk", ".kYyyyyy", ".kYyNyyN", ".kYYyyyy", "..kkkkkk"
    ]);
  var V8_JAGUAROGA = sym([
      "........", "........", "........", "....kkkk", "...klllg", "..kllwlg", "..klwlgg", ".klllggG", ".kllggGG", "..kgggGG", "..kgGGGG", "...kGGGG", "....kkkk", "........", "........", "........"
    ]);
  var V8_AGG = sym([
      "........", "........", "........", ".....kkk", "....kwww", "...kwwPw", "...kwwww", "..kwPwww", "..kwwwwP", "..kwwwww", "..kwwPww", "...kwwww", "...kLwww", "....kkkk", "........", "........"
    ]);
  var V8_DINOUNGE = [
      "................", "................", "........kkkk....", ".......klllgk...", ".......klwkllk..", ".......klllllk..", "..k....kkgllk...", ".kgk..kgggk.....", ".kgkkkgllgk.....", "..kggggllgk.....", "...kgggggk......", "...kwkwkwk......", "...kgk.kgk......", "...kk..kk.......", "................", "................"
    ];
  var V8_BRONTOSAURIE = [
      "..........kkk...", ".........kgggk..", ".........kgwkgk.", ".........kgggk..", "..........kggk..", "..........kgk...", "..........kgk...", "...kkkkkkkkgk...", "..kgggggggggk...", ".kgglggglgggk...", "kgggggggggggk...", "kgk.kggk.kggk...", ".k..kgk..kgk....", "....kgk..kgk....", "....kkk..kkk....", "................"
    ];
  var V8_RAPTOR_1 = [
      "................", "................", "..........kkkk..", ".........kooook.", ".........kowkook", ".........koookkk", "..kk....kooowk..", ".kook..koookk...", "kook.kkooook....", "kk..kooooook....", "....kooyoook....", ".....kooook.....", ".....kok.kok....", ".....kk..kok....", "....kk...kk.....", "................"
    ];
  var V8_TREX_TAND = sym([
      "........", "........", "......kk", ".....kww", ".....kww", "....kwww", "....kwww", "...kwwww", "...kwwww", "...kwwwL", "...kwwwL", "....kwLL", "....kLLL", ".....kkk", "........", "........"
    ]);
  var V8_TREX = [
      "........kkkkk...", ".......kgggggk..", ".......kgwkggggk", ".......kgggggggk", "......kggggwwwwk", "......kgggkkkkk.", "..k...kggggwwk..", ".kgk..kgggkkk...", "kggk.kggggk.....", "kgggkgggggkgk...", ".kgggggggggk.k..", "..kgggllgggk....", "...kggllggk.....", "....kggkggk.....", "....kgk.kgk.....", "...kkk..kkk....."
    ];
  var V8_ROBOT = sym([
      "........", ".......k", ".......y", "....kkkk", "...keeee", "...kecce", "...keeee", "...kkeLL", "....kkkk", "..kkeeee", ".kekLLLr", ".kekLLLL", ".kk.keee", "....kek.", "....kkk.", "........"
    ]);
  var V8_ALIEN = [
      "................", ".....k....k.....", "......k..k......", ".....kkkkkk.....", "....kllllllk....", "...kllkllklk....", "...klwkllwkk....", "...kllllllllk...", "....kllkkllk....", ".....kllllk.....", "....kggggggk....", "...klkggggklk...", "...kk.kggk.kk...", "......kllk......", ".....kk..kk.....", "................"
    ];
  var V8_DRONARE = sym([
      "........", "........", "..kkk...", ".kLLLk..", "..kkkkkk", "....keee", "...kecre", "...keeee", "....kkkk", ".....k.k", "........", "........", "........", "........", "........", "........"
    ]);
  var V8_METEOR = sym([
      "........", "........", "........", "....kkkk", "...keEee", "..keEeeE", ".keeeeEe", ".kEerrEe", ".keeEeee", ".keEeerk", "..keeEEe", "...keeee", "....kkkk", "........", "........", "........"
    ]);
  var V8_ZIRKONIA = sym([
      "......y.", ".....kyk", "....kLLL", "...kLLLL", "...kLccc", "...kLcbc", "...kLLLL", "....kkLL", "..kkeeee", ".keLLeey", ".keLLeyr", ".ke.keee", ".kk.kLLL", "....kLLe", "....kLek", "....kkkk"
    ]);
  var V8_STJARNKRISTALL = sym([
      "........", ".......k", "......kC", "......kw", ".....kCw", "kkkkkkCw", ".kCCwwww", "..kCwwwc", "...kCwcc", "..kCwcck", "..kCwckk", ".kCck..k", ".kck....", ".kk.....", "........", "........"
    ]);
  var V8_PEPPARKAKA = sym([
      "........", ".....kkk", "....knnn", "....knwn", "....knnn", "....knrr", ".....knn", "..kkknnn", ".knnnnwn", ".knnwknn", "..kk.knn", "....knwn", "....knnk", "...knnk.", "...kkk..", "........"
    ]);
  var V8_MARSIPANGRIS = [
      "................", "................", "...kk......kk...", "..kPPk....kPPk..", "...kPPkkkkPPk...", "...kPPPPPPPPk...", "..kPPkPPPPkPPk..", "..kPPPPPPPPPPk..", "..kPPPkrrkPPPk..", "..kPPPkRRkPPPk..", "...kPPPPPPPPk...", "...kgPPPPPPgk...", "....kPkkkkPk....", "....kk....kk....", "................", "................"
    ];
  var V8_KLUBBA = sym([
      "........", ".....kkk", "...kkrwr", "..krwwrw", "..kwrrww", ".krwwrrw", ".kwrrwwk", ".krwkwwk", ".kwrwwwr", "..krrwww", "..kwwrrr", "...kkrww", ".....kkk", ".......w", ".......w", "......kk"
    ]);
  var V8_KARAMELL = sym([
      "........", "........", "........", "........", "....kkkk", "kk.klyly", "klkkylyl", "klkkkwkw", "kk.klyly", "....kkkk", ".....k.k", "........", "........", "........", "........", "........"
    ]);
  var V8_GELE = sym([
      "........", "........", "........", "........", ".......k", "......kl", "....kkkk", "...kPrrr", "..kPrrrr", "..krrwkr", "..krrrrr", "..krrrkk", "..kRrrrr", "...kRRRR", "....kkkk", "........"
    ]);
  var V8_GELEGIGANT = sym([
      "........", "........", ".....kkk", "...kkrrr", "..krrPrr", ".krrPwrr", ".krrrrrr", "krrkwkrr", "krrkkkrr", "krrrrrrr", "krrrkkkk", "krrrrrrr", ".kRrrrrr", ".kRRrrRr", "..kkRRRR", "...kkkkk"
    ]);
  var V8_GULDKLUBBA = sym([
      "........", ".....kkk", "...kkyYy", "..kyYyyY", "..kYyyYy", "..kyyYyy", "..kyYyyw", "...kyyYy", "....kkkk", ".......n", ".......n", ".......n", ".......n", "......kk", "........", "........"
    ]);
  var V8_NALLE = sym([
      "........", "..kk....", ".kntk.kk", ".knnkknn", "..kknnnn", "...knknn", "...knnnn", "...kntkk", "....kknn", "..kknnnn", ".kntnnnt", ".knknntt", "...knnnn", "...kntnk", "...kkkk.", "........"
    ]);
  var V8_DOCKA = sym([
      "........", "....kkkk", "...kyyyy", "..kyyssy", "..kysssk", "..kysswk", "..kyssss", "..kyssPs", "...kkkss", "...kPPPP", "..kPkPPw", "..ksPPPP", "...kPPPP", "..kPPPPP", "...kssk.", "...kkkk."
    ]);
  var V8_TRAHAST = [
      "................", "...kk...........", "..knnkk.........", "..kwknnk........", "..knnnnnk.......", "...kknnnkkkkkk..", ".....knnnnnnnnk.", ".....knrrnrrnnkk", ".....knnnnnnnnk.", ".....kkkkkkkkk..", "......kn..kn....", "......kn..kn....", ".....kkkkkkkkk..", "....kNNNNNNNNNk.", ".....kkkkkkkkk..", "................"
    ];
  var V8_TENNSOLDAT = sym([
      "........", "....kkkk", "....kBBB", "....kBBB", "....kBBB", "...kkkkk", "....kssw", "....kssk", "...kkrrr", "..kYkrYY", "..ksrrrr", "...kkBkB", "....kBkB", "....kBkB", "....kkkk", "........"
    ]);
  var V8_LEKSAKSMUS_1 = [
      "................", "................", "................", "................", "..kk............", ".kLLk...........", ".kLLkkkk........", "..kLLLLLkk......", "..kLwkLLLLk..Y..", ".kLLLLLLLLLk.Y..", "kkLLLLLLLLLkYY..", ".kkLLLLLLLLk....", "...kkkkkkkk.....", "....kk..kk......", "................", "................"
    ];
  var V8_STUDSBOLL = sym([
      "........", "........", "........", "........", "........", ".....kkk", "....kyyb", "...kwybb", "...kybbr", "...kbbrr", "....krrr", ".....kkk", "........", "........", "........", "........"
    ]);
  var V8_GUBBE = sym([
      ".kk.....", "kyrk....", ".krrk..k", "..krrkkb", "...krbbb", "...kssss", "...kswks", "...kssss", "...ksrrr", "....kkss", ".....kek", "....kLek", "..kkkkkk", ".kbyybby", ".kbyybby", ".kkkkkkk"
    ]);
  var V8_SPELDOSA = sym([
      "........", "........", "....kkkk", "...kPPPP", "..kPwPPP", "..kkkkkk", "..kyYyYy", "..kYPPPP", "..kYPkPk", "..kYPPPP", "..kYYYYY", "..kkkkkk", "........", "........", "........", "........"
    ]);
  var V8_VIKING = sym([
      "........", "...L....", "..kL.kkk", "..kLkeee", "...keLee", "...kyyyy", "...kysss", "...kyswk", "...kysss", "...kyyss", "...kkbbb", "..ksbbbb", "...kbbbn", "....kbbb", "....knnk", "....kkkk"
    ]);
  var V8_KORP = [
      "................", "................", "......kkkk......", ".....kEEEEk.....", ".....kEwkEk.....", ".....kEEEEkk....", "....kEEEEkLLk...", "...kEEEEEk......", "..kEEEEEEk......", ".kEEkEEEEk......", ".kEkEEEEk.......", "..kEEEEk........", "...kkeek........", "....k.k.........", "...kk.kk........", "................"
    ];
  var V8_VTROLL_1 = [
      "................", "................", ".....kkkkk......", "....kmmmmmk.....", "...kmwkmwkmk....", "...kmmmmmmmk....", "...kmmMMmmmk....", "....kmwwmmk.....", "...kkmmmmmkk....", "..kmkMmmmMkmk...", "..kk.kmmmk.kk...", ".....kMmMk......", ".....kmkmk......", ".....kk.kk......", "................", "................"
    ];
  var V8_VARG_1 = [
      "................", "................", "................", "...........k.k..", "..........kLkLk.", "..........kLLwk.", ".kk.......kLLLLk", "kLLk.kkkkkLLLkk.", ".kLLkLLLLLLLLk..", "..kLLLLLLLLLLk..", "..kLLLeLLLLLLk..", "..kLLkkkkkLLk...", "..kLk....kLk....", "..kk.....kk.....", "................", "................"
    ];
  var V8_SJOORM = [
      "..........kkk...", ".........kcccck.", "........kcwkccck", "........kcccccck", ".........kcrrrk.", "..........kcck..", "....kkk...kcck..", "...kccck..kcck..", "..kcCcck.kccCk..", "..kcck.kkcCck...", "..kcck..kcck....", "...kck..kck.....", ".bbcbbbbcbbbb...", "bbcbbbbcbbbbbbb.", ".bbbbbbbbbbbbb..", "................"
    ];
  var V8_VIKINGAHJALM = sym([
      "........", "........", "w.......", "Lw......", "kLw..kkk", ".kLwkLLL", "..kkLeLL", "...kLLLL", "...kLLLL", "..kYYYYY", "..kYkYkY", "...kkkkk", "........", "........", "........", "........"
    ]);
  var V8_GOK = [
      "................", "................", ".......kkk......", "......knnnk.....", ".....knwknnkk...", ".....knnnnkook..", "......knnnkkk...", ".....knnnnnk....", "....kntnnnnk....", "...kntnnnnnk....", "...knnnnnnk.....", "....knnnnk......", ".....kkkk.......", "......kk........", ".....k..k.......", "................"
    ];
  var V8_KUGGIS = sym([
      "........", ".......k", "......kY", "....kkkk", "...kYYYY", "...kYcYc", "...kYYYY", "...kYkkk", "....kkkk", "..kkYYYY", ".kYkYkYk", ".kYkYYYY", "..k.kYkY", "....kYkY", "....kkkk", "........"
    ]);
  var V8_URFJADER_1 = [
      "................", "................", "................", "................", ".....kkkk.......", "....kYYYYk......", "....kYwkYk......", "....kYYYYk......", ".....kkkk.......", "....kLLLLk......", ".....keek.......", "....kLLLLk......", ".....keek.......", "....kLLLLk......", "....kkkkkk......", "................"
    ];
  var V8_KUGGE_1 = [
      "................", "................", "................", "......k..k......", ".....kYkkYk.....", "....kkYyyYkk....", "...kYYykkyYYk...", "....kYk..kYk....", "...kYYykkyYYk...", "....kkYyyYkk....", ".....kYkkYk.....", "......k..k......", "................", "................", "................", "................"
    ];
  var V8_URVERKSUGGLA = sym([
      "........", "kk......", "kYk..k..", "kYYk.kkk", ".kYYkYYY", ".kYYYwwY", ".kYYYwkY", "..kYYYYo", "..kYYYYY", "...kYtYt", "...kYYYY", "...kYtYt", "....kYYY", ".....kok", "........", "........"
    ]);
  var V8_URVERKSUGGLA_SITT = sym([
      "........", "........", "........", ".....k..", ".....kkk", "....kYYY", "...kYYww", "...kYYwk", "...kYYYo", "...kYYYY", "...kYtYt", "...kYYYY", "...kYtYt", "....kYYY", "nnnnnkok", "NNNNNNNN"
    ]);
  var V8_FICKUR = sym([
      "........", ".......k", "......kY", "......kY", "....kkkk", "...kYYYY", "..kYwwww", "..kYwwwk", "..kYwwwk", "..kYwwww", "..kYwwww", "...kYYYY", "....kkkk", "........", "........", "........"
    ]);
  // Åtta världar till (Sjörövarön, Cirkusen, Spökslottet, Bondgården, Bokstavslandet,
  // Planetresan, Jättebönan, Drakön)
  var V9_KANON = [
      "................", "................", "................", ".....kkkkkk.....", "....kEEEEEEk....", "...kEeeeeeeEk...", "...kEeLLLLeEk...", "...kEeeeeeeEk...", "....kEEEEEEk....", "..kkkkkkkkkkkk..", ".knnnnnnnnnnnnk.", "kNknNNkkkkNNnkNk", "kNNkNk....kNkNNk", ".kkNNk....kNNkk.", "...kk......kk...", "................"
    ];
  var V9_KANONKULA = [
      ".kkkk.", "kEEeEk", "kEeLek", "kEEeEk", "kEEEEk", ".kkkk."
    ];
  var V9_MAST = [
      ".......kk.......", "......krrk......", ".......kk.......", "...kkkknkkkk....", "...kwwwnwwwk....", "...kwwwnwwwk....", "...kwkwnwkwk....", "...kwwwnwwwk....", "....kwwnwwk.....", "....kwwnwwk.....", ".....kknkk......", ".......n........", ".......n........", ".......n........", "......kNk.......", ".....kNNNk......"
    ];
  var V9_FRO = sym([
      "........", "........", "........", "........", "........", "........", "........", ".......k", ".....kkg", "....kntl", "....knnn", "....knnt", ".....knn", "......kk", "..kNNNNN", "...kkkkk"
    ]);
  var V9_BONSTJALK = [
      "......kggk......", ".....klllgk.....", "....kgl.kgk..kk.", "...kkgk..kgkklgk", "..klgk...kglggk.", "..kggk...kgkkk..", "...kgk..kgk.....", "....kgkkgk......", ".kk..kggk.......", "klgkkgk.........", "kgglggk.........", ".kkkgk..........", "....kgk.........", "....kgk.........", "..kNNNNNk.......", "...kkkkk........"
    ];
  var V9_FLAKT_1 = [
      "................", "......kkk.......", ".....kLLLk......", ".....kLeLk......", "......kLLk......", "..k....kek...k..", ".kLk..kYYk..kLk.", "kLeLkkYyyYkkLeLk", "kLLLkkYyyYkkLLLk", ".kLk..kYYk..kLk.", "..k....kek...k..", "......kLLk......", ".....kLeLk......", ".....kLLLk......", "......kkk.......", "................"
    ];
  var V9_FLAKT_2 = [
      "................", "..kk........kk..", ".kLLk......kLLk.", ".kLeLk....kLeLk.", "..kLLk....kLLk..", "...kkLk..kLkk...", "......kYYk......", "......kyyY......", "......kyyY......", "......kYYk......", "...kkLk..kLkk...", "..kLLk....kLLk..", ".kLeLk....kLeLk.", ".kLLk......kLLk.", "..kk........kk..", "................"
    ];
  var V9_KLOCKBLOMMA = sym([
      "........", "........", "....k...", "...kXk..", "..kXXXkk", "..kXXXXX", "...kXXXX", "...kXXXX", "....kXXX", ".....kkk", ".......g", "......gg", ".....gl.", ".......g", ".......g", "......kk"
    ]);
  var V9_KULA = [
      ".kk.", "kEek", "kEEk", ".kk."
    ];
  var V9_STJARNKULA = [
      "..y..", ".yyy.", "yywyy", ".yyy.", "..y.."
    ];
  var V9_SPOKBOLL = [
      ".CC.", "CwwC", "CwwC", ".CC."
    ];
  var V9_KOTTE = [
      ".n.", "nNn", "NnN", "nNn", ".N."
    ];
  var V9_BLACKKLICK = [
      ".kk.", "kBBk", "kBBk", ".kk."
    ];
  var V9_ISBIT = [
      "CCC", "CwC", "CCC"
    ];
  var V9_BONA = [
      ".g.", "glg", "glg", ".g."
    ];
  var V9_ROK = [
      ".EE.", "EeeE", "EeLE", ".EE."
    ];
  var V9_SKATTKARTA = [
      "................", "..kkkkkkkkkkkk..", ".kTTTTTTTTTTTTk.", ".kTtTTTTTTTTtTk.", ".kTTTnTnTTTTTTk.", ".kTTTTTTnTTTTTk.", ".kTTTTTTTnTTTTk.", ".kTTTTTTTTnTTTk.", ".kTTTTTTTTTrTrk.", ".kTTTTTTTTTTrTk.", ".kTTbbTTTTTrTrk.", ".kTbbbbTTTTTTTk.", ".kTTbbTTTTTtTTk.", ".kTTTTTTTTTTTTk.", "..kkkkkkkkkkkk..", "................"
    ];
  var V9_CIRKUSTALT = [
      ".......kk.......", "......kyyk......", ".......kk.......", "......krwk......", ".....krrwwk.....", "....krrwwrrk....", "...krrwwrrwwk...", "..krrwwrrwwrrk..", ".kkkkkkkkkkkkkk.", ".krrwwrkkrwwrrk.", ".krrwwkppkwwrrk.", ".krrwwkpCkwwrrk.", ".krrwwkCpkwwrrk.", ".krrwwkppkwwrrk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_SPOKPORT = [
      "....kkkkkkkk....", "...kEEEEEEEEk...", "..kEeeeeeeeeEk..", ".kEekkkkkkkkeEk.", ".kEkvvvvvvvvkEk.", ".kEkvvwwwwvvkEk.", ".kEkvwkwwkwvkEk.", ".kEkvwwwwwwvkEk.", ".kEkvwwkkwwvkEk.", ".kEkvwwwwwwvkEk.", ".kEkvwvwwvwvkEk.", ".kEkvvvvvvvvkEk.", ".kEkvvvvvvvvkEk.", ".kEekkkkkkkkeEk.", ".kEEEEEEEEEEEEk.", ".kkkkkkkkkkkkkk."
    ];
  var V9_LADUGARD = [
      ".......kk.......", "......kRRk......", ".....kRRRRk.....", "....kRRRRRRk....", "...kRRRRRRRRk...", "..kRRRRRRRRRRk..", ".kkkkkkkkkkkkkk.", ".krrrrrrrrrrrrk.", ".krrkkkkkkkkrrk.", ".krrkwnnnnwkrrk.", ".krrknwnnwnkrrk.", ".krrknnwwnnkrrk.", ".krrknwnnwnkrrk.", ".krrkwnnnnwkrrk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_SAGOBOK = [
      "................", "................", "..kkkkkk.kkkkkk.", ".kwwwwwwkwwwwwwk", ".kwkkkwwkwkkkkwk", ".kwwwwwwkwwwwwwk", ".kwkkkkwkwkkkwwk", ".kwwwwwwkwwwwwwk", ".kwkkwwwkwwkkkwk", ".kwwwwwwkwwwwwwk", ".kwkkkkwkwkkkkwk", ".kwwwwwwkwwwwwwk", "..kkkkkk.kkkkkk.", ".kRRRRRRkRRRRRRk", "..kkkkkkkkkkkkk.", "................"
    ];
  var V9_TELESKOP = [
      "................", "...........kk...", "..........kLLk..", ".........kLebLk.", "........kLeeLk..", ".......kLeeLk...", "......kLeeLk....", ".....kLeeLk.....", "....kYeeLk......", "....kYYLk.......", ".....kNk........", "....kNkNk.......", "...kNk.kNk......", "..kNk...kNk.....", "..kk.....kk.....", "................"
    ];
  var V9_DRAKAGG = sym([
      "........", "........", "......kk", ".....krr", "....krro", "....kroy", "...krrrr", "...kroyr", "...krrrr", "...kyrro", "...krroy", "....krrr", "....kRrr", ".....kkk", "...kEEEE", "....kkkk"
    ]);
  var V9_PIRAT = sym([
      "........", "....kkkk", "...krrrr", "...krwrr", "...kssss", "...kskks", "...kssss", "...kSssS", "....kkkk", "...kwrwr", "..kswrwr", "..kkwrwr", "....kBBB", "....kBkB", "....kNkN", "........"
    ]);
  var V9_KAPTEN = sym([
      "..kkkkkk", ".kkkkkkk", "kkkkwkkk", "...kssss", "...ksskk", "...kssss", "...kNNNN", "..kNNNNN", "..krrNNr", ".krrrrrr", ".kYrrYrr", ".krrrrrr", "..kBBBBB", "..kBBkBB", "..kkk.kk", "........"
    ]);
  var V9_KIKARE = sym([
      "........", "........", "........", "........", "...kkkkk", "..kYYnnn", "..kYwnnn", "..kYYnnn", "...kkkkk", "........", "........", "........", "........", "........", "........", "........"
    ]);
  var V9_LEJON = [
      "................", "...kkkkkkkk.....", "..koooooooook...", ".koonnnnnnnook..", ".kontttttttnok..", ".kontkttkttnok..", ".kontttttttnok..", ".konttkkkttnok..", ".koonttttttnok..", "..koonnnnnnook..", "...kktttttkk....", "...kttttttttk.k.", "...kttttttttkknk", "...ktk.tk.tkk.k.", "...kk..kk.kk....", "................"
    ];
  var V9_SJOELEFANT = [
      "................", "................", ".....kkkk.......", "....keeeek......", "...keweekek.....", "...keeeeeek.....", "...kekkkek......", "...keeeeek......", "..keeeeeeek.....", ".keeeeeeeeek....", "keeLeeeeeeeek...", "keeLLeeeeeeeekk.", ".keeeeeeeeeeekek", "..kkkekkkkkkk.k.", "....k.k.........", "................"
    ];
  var V9_CLOWN = sym([
      "....kk..", "...krrk.", "..krrrrk", "...kbbbb", "...kwwww", "...kwkwk", "...kwwrr", "...kwrww", "...kkkkk", "..kyyyyb", ".kwyyybb", ".kkybbby", "...kbbyy", "...kbbby", "...krrkr", "...kkkkk"
    ]);
  var V9_AKROBAT = sym([
      "........", "....kkkk", "...knnnn", "...kssss", "...kswks", "...kssss", "....kkPP", ".kk.kPPP", "kskkPPPP", ".k.kPPkP", "....kPPP", "....kPPk", "....kpkp", "....kpkp", "....kkkk", "........"
    ]);
  var V9_BJORN = [
      "................", "..kk......kk....", ".knnk....knnk...", ".knnnkkkknnnk...", "..knnnnnnnnk....", "..knwknnwknk....", "..knnnnnnnnk....", "..knnnkkknnk....", "...knnttnnk.....", "..kknnnnnnkk....", ".knknnnnnnknk...", ".kk.knnnnk.kk...", "....knnnnk......", "....knkknk......", "....kk..kk......", "................"
    ];
  var V9_APA_1 = [
      "................", ".....kkkk.......", "...kknnnnkk.....", "..kSknnnnkSk....", "..kSknsssknSk...", "...knswksswk....", "....kssssss.k...", "....kskkkssk....", ".....kssssk.....", "....knnnnnnk....", "...knnsssnnk....", "..knk.kssk.knk..", "..kk..knnk..kk..", "......kn.nk.....", ".....kk...kk....", "................"
    ];
  var V9_HOKUS = sym([
      ".......k", "......kp", ".....kpp", "....kpyp", "...kkkkk", "...kssss", "...kswks", "...kssss", "...kkkSs", "..kppppp", ".kpppypp", ".kspppyp", "...kpppp", "...kpppp", "...kpppp", "...kkkkk"
    ]);
  var V9_TROLLSTAV = sym([
      "........", ".......y", "......yw", ".......y", ".......k", ".......k", ".......k", ".......k", ".......k", ".......k", ".......k", ".......w", ".......w", "........", "........", "........"
    ]);
  var V9_SPOKVALP = sym([
      "........", "........", "........", "...kk...", "..kwwk..", "..kwwkkk", "..kkwwww", "...kwkwk", "...kwwww", "...kwwPP", "...kwwww", "..kwwwww", "..kwwwww", "..kwkwkw", "..kk.k.k", "........"
    ]);
  var V9_SPOKE = sym([
      "........", "....kkkk", "...kwwww", "..kwwwww", "..kwkkww", "..kwkkww", "..kwwwww", "..kwwwkk", "..kwwwww", ".kwwwwww", ".kwwwwww", ".kwwwwww", ".kwwwwww", ".kwkwkww", "..k.k.kk", "........"
    ]);
  var V9_RUSTNING = sym([
      "........", "....kkkk", "...kLLLL", "...kLkkL", "...kLLkk", "...kLLLL", "....kkkk", "..kkLLLL", ".kLkeLLL", ".kLkLLeL", ".kk.keLL", "....kLLL", "....kLeL", "....kLkL", "....kkkk", "........"
    ]);
  var V9_FLYGBOK_1 = [
      "................", "................", "................", "................", "kk............kk", "kwkk........kkwk", "kwwwkk....kkwwwk", ".kwwwwkkkkwwwwk.", ".kwkkwwkkwwkkwk.", "..kwwwwkkwwwwk..", "...kkkkRRkkkk...", ".......kk.......", "................", "................", "................", "................"
    ];
  var V9_GREVE = sym([
      "........", "....kkkk", "...kkkkk", "...kCCCC", "...kCrkC", "...kCCCC", "...kCwwk", "kkkkkkCk", "kRkkkkkk", "kRRkCwkk", "kRRkkwkk", "kRRkkkkk", ".kRkkkkk", "..kkkkkk", "...kkkkk", "....kkkk"
    ]);
  var V9_SPOKLYKTA = sym([
      "........", ".......k", "......kk", ".....kYk", "....kYYY", "....kCcC", "....kcwc", "....kCcC", "....kcwc", "....kCcC", "....kYYY", ".....kkk", "........", "........", "........", "........"
    ]);
  var V9_KYCKLING = sym([
      "........", "........", "........", "........", "......kk", ".....kyy", ".....kkk", "....kyyo", "....kyyy", "...kyyyy", "...kyyyy", "....kyyy", ".....kkk", "......ko", "........", "........"
    ]);
  var V9_HUND = [
      "................", "................", "................", "..........kk....", ".........knnk...", "........kntwnk..", "...k....knttttk.", "..knk...knttkk..", "..knnkkkkntk....", "...knnnnnnnk....", "...knnnnnnnk....", "...knkkkkknk....", "...knk...knk....", "...kk....kk.....", "................", "................"
    ];
  var V9_GAS_1 = [
      "................", "................", "........kk......", ".......kwwk.....", ".......kwkok....", ".......kwwkoo...", "........kwk.....", "........kwk.....", "...kkk..kwk.....", "..kwwwkkwwk.....", ".kwLwwwwwwk.....", ".kwwLwwwwwk.....", "..kwwwwwwk......", "...kkookk.......", "....ko.ko.......", "................"
    ];
  var V9_RAVUNGE_1 = [
      "................", "................", "................", "...........k.k..", "..........kokok.", "..........kowwk.", ".kk.......kookk.", "kook.kkkkkoook..", ".kookoooooook...", "..koooowwwook...", "..kooookkkook...", "..kok.....kok...", "..kk......kk....", "................", "................", "................"
    ];
  var V9_RAV = [
      "................", "...........k.k..", "..........kokok.", "..........kowwko", "..........koowkk", "..kk......koook.", ".kook....kooook.", "kwook.kkkooook..", "kwwokooooooook..", ".kwkoooowwwook..", "..kooooowwwook..", "..koookkkkook...", "..kok.....kok...", "..kok.....kok...", "..kk......kk....", "................"
    ];
  var V9_GULDAGG = sym([
      "........", "........", "........", ".....kkk", "....kyyy", "...kyywy", "...kyyyy", "..kyyyyy", "..kyyyyY", "..kyyyyY", "..kyyyYY", "...kyYYY", "....kkkk", "........", "........", "........"
    ]);
  var V9_BOKSTAV_S = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyyyyyBByyYk.", ".kwyyyyyyBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_O = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_L = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_K = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBBBByyyyYk.", ".kwyyBBBByyyyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_A = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_T = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_B = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBBBByyyyYk.", ".kwyyBBBByyyyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBBBByyyyYk.", ".kwyyBBBByyyyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBBBByyyyYk.", ".kwyyBBBByyyyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_V = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyyyBByyyyYk.", ".kwyyyyBByyyyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_AA = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwBBwwwwYk.", ".kwyyyyBByyyyYk.", ".kwyyyyyyyyyyYk.", ".kwyyyyyyyyyyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBByyBByyYk.", ".kYYYBBYYBBYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_C = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBByyyyyyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_M = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKSTAV_U = [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBByyBByyYk.", ".kwyyBBBBBByyYk.", ".kwyyBBBBBByyYk.", ".kYYYYYYYYYYYYk.", ".kkkkkkkkkkkkkk.", "................"
    ];
  var V9_BOKA = [
      "................", "......rrr.......", "......rrr.......", "...rrr...rrr....", "...rrr...rrr....", "...rrrwrrwrr....", "...rrrkrrkrr....", "...rrr...rrr....", "...rrr...rrr....", "...rrr...rrr....", "...rrr...rrr....", ".....k....k.....", ".....k....k.....", "....kk....kk....", "................", "................"
    ];
  var V9_BOKB = [
      "................", "...bbbbbb.......", "...bbbbbb.......", "...bbb...bbb....", "...bbb...bbb....", "...bbbwbbw......", "...bbbkbbk......", "...bbb...bbb....", "...bbb...bbb....", "...bbbbbb.......", "...bbbbbb.......", ".....k....k.....", ".....k....k.....", "....kk....kk....", "................", "................"
    ];
  var V9_BOKC = [
      "................", "...ggggggggg....", "...ggggggggg....", "...ggg..........", "...ggg..........", "...gggw..w......", "...gggk..k......", "...ggg..........", "...ggg..........", "...ggggggggg....", "...ggggggggg....", ".....k....k.....", ".....k....k.....", "....kk....kk....", "................", "................"
    ];
  var V9_KLICK = sym([
      "........", "........", "........", "........", "........", ".....kk.", "....kBBk", "...kBBBB", "..kBBwBB", "..kBBkBB", ".kBBBBBB", "..kBBBBB", "...kkkBB", "......kk", "........", "........"
    ]);
  var V9_PLUMP = sym([
      "........", ".....k.k", "....kBkB", "...kBBBB", "..kBBBBB", ".kBBwwBB", ".kBBwkBB", "kBBBBBBB", "kBBBBBBB", "kBBkkkkk", "kBBBkrrr", ".kBBBkkk", ".kBBBBBB", "..kkBBkB", "...k.kk.", "........"
    ]);
  var V9_GULDPENNA = sym([
      "........", "........", ".......k", "......ky", "......ky", "......ky", "......ky", "......ky", "......ky", "......ky", "......kY", "......kT", ".......k", ".......k", "........", "........"
    ]);
  var V9_STJARNUNGE = sym([
      "........", "........", ".......k", "......ky", "......ky", "..kkkkyy", "..kyyyyy", "...kywky", "....kyyy", "....kyyy", "...kyyky", "...kykkk", "..kyk...", "..kk....", "........", "........"
    ]);
  var V9_PLANET_MARS = sym([
      "........", "........", ".....kkk", "....krrr", "...krorr", "..krrrrR", "..korrrr", "..krrRrr", "..krrrrr", "..krorrR", "..krrrrr", "...krRrr", "....krrr", ".....kkk", "........", "........"
    ]);
  var V9_PLANET_JUPITER = sym([
      "........", "........", ".....kkk", "....kttt", "...knnnn", "..ktttTT", "..knnnnn", "..kTTttt", "..ktttrr", "..knnnnr", "..kTTttt", "...knnnn", "....kttt", ".....kkk", "........", "........"
    ]);
  var V9_PLANET_SATURNUS = [
      "................", "................", "................", "......kkkk......", ".....kyTyyk.....", "..kkkyyyyyykkk..", ".kTTkkkkkkkkTTk.", "kTk.kyTyyyyk.kTk", ".kTTkkkkkkkkTTk.", "..kkkyyyyyykkk..", ".....kyyTyk.....", "......kkkk......", "................", "................", "................", "................"
    ];
  var V9_KOMET = sym([
      "........", "........", "......Cw", "....Ccww", "...Cwwww", "..ccwyyy", "..cwyyyy", ".cwyykyy", ".cwyyyyy", "..cwyyrr", "..ccwyyy", "...Cwwww", "....Ccww", "......Cw", "........", "........"
    ]);
  var V9_STJARNKARTA = sym([
      "........", "...kkkkk", "..kBBBBB", "..kBwBBB", "..kBBByB", "..kByBBB", "..kBBBBw", "..kBBBBB", "..kBwBBy", "..kBBBBB", "..kByBBB", "..kBBBwB", "...kkkkk", "........", "........", "........"
    ]);
  var V9_GULDHONA = sym([
      "........", "........", "......kk", ".....krr", ".....kyy", "....kywk", "....kyyy", "...kyyyo", "..kyyyyk", ".kyyyYyy", ".kyyYyyy", ".kyyyyyy", "..kyyyyy", "...kkkko", ".....k.k", "........"
    ]);
  var V9_JATTE = sym([
      "...kkkkk", "..knnnnn", "..kssssS", ".kssksss", ".ksswkss", ".kssssss", ".ksskkkk", "..kssrrr", ".kkkssss", "kssgggkg", "ksggggkg", "kskggggg", ".kkbbbbb", "..kbbkbb", "..kNNkNN", "..kkk.kk"
    ]);
  var V9_KRAKE = sym([
      "........", "........", "........", "........", "k.......", "kk......", "kEk...kk", ".kEk.kEE", ".kEEkEwk", "..kEEEEo", "...kEEEk", "....kkkk", "........", "........", "........", "........"
    ]);
  var V9_SNIGELOND_1 = [
      "................", "................", "................", "................", "................", "........kkkk....", ".......kppppk...", "......kpPkkpk...", "..k...kpkppkpk..", "..ko..kpkkpkpk..", "..kook.kpppppk..", "...kooookkkkk...", "....kooooooook..", ".....kkkkkkkkk..", "................", "................"
    ];
  var V9_GULDHARPA = sym([
      "........", "...kkkkk", "..kYyyyy", "..kYkkkk", "..kYk.w.", "..kYk.w.", "..kYk.w.", "..kYk.w.", "..kYk.w.", "..kYk.w.", "..kYkkkk", "..kYyyyy", "...kkkkk", "........", "........", "........"
    ]);
  var V9_DRAKUNGE = [
      "................", "................", "..........kk....", ".....k...kgk....", "....kgk.kggk....", "....kggkgggkk...", ".....kgggwkgk...", "....kgggggggk...", "...kgllgggkk....", "..kgllllgk......", "..kgllllgk..k...", "..kggllggk.kgk..", "...kggggkkgk....", "...kgk.kgk......", "...kk..kk.......", "................"
    ];
  var V9_SALAMANDER = [
      "................", "................", "................", "................", "................", "...........kk...", "..........kowk..", "..kk...kkkoook..", ".kook.kooooook..", "kookkkoyoyook...", ".kk.kooooook....", "....kok..kok....", "....kk...kk.....", "................", "................", "................"
    ];
  var V9_SKOLDPADDSDRAKE = [
      "................", "................", "...........kkk..", "..........keeek.", "..........kewek.", "....kkkkk.keeek.", "...kgGgGgkkeek..", "..kgGgGgGgkek...", ".kgGgGgGgGgk....", ".kGgGgGgGgGk....", "kkkkkkkkkkkkk...", ".keek...keek....", ".kkk....kkk.....", "................", "................", "................"
    ];
  var V9_ELDBOLL = sym([
      "........", "........", "........", "......r.", "....r.rr", "....rroo", "...rrooo", "...rooyy", "...royyw", "...royyy", "....rooy", ".....rro", "......rr", "........", "........", "........"
    ]);
  var V9_SOTDRAKE = sym([
      "........", "..k....k", "..Ek..kE", "...kkkEE", "..kEEEEE", ".kEErEEE", ".kEEEEEE", ".kEEEkkk", "..kEEwkw", ".kkEEEEE", "kEkkEEEE", "kEEkEELL", "kEEkEELL", ".kkkEEEE", "...kEkEk", "...kk.kk"
    ]);
  var V9_DRAKFJALL = sym([
      "........", "........", ".....kkk", "....kggg", "...kgllg", "...kglgg", "..kgllgg", "..kgllgg", "..kggggg", "...kgggg", "...kgggG", "....kgGG", ".....kkk", "........", "........", "........"
    ]);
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
    // De åtta nya världarna
    spegel: V8_SPEGEL,
    solkalla: V8_SOLKALLA,
    ljusmal: V8_LJUSMAL,
    skeppsklocka: V8_SKEPPSKLOCKA,
    tidsspak: V8_TIDSSPAK,
    uttag: V8_UTTAG,
    lada: V8_LADA,
    kugghjul: V8_KUGGHJUL,
    kugghjul_2: V8_KUGGHJUL_2,
    laser: V8_LASER,
    vattendroppe: V8_VATTENDROPPE,
    spiralfjader: V8_SPIRALFJADER,
    smaragd: V8_SMARAGD,
    svampportal: V8_SVAMPPORTAL,
    lianportal: V8_LIANPORTAL,
    fossilportal: V8_FOSSILPORTAL,
    pepparkakshus: V8_PEPPARKAKSHUS,
    skyltfonster: V8_SKYLTFONSTER,
    vikingaskepp: V8_VIKINGASKEPP,
    stadsklocka: V8_STADSKLOCKA,
    nyckelpiga: V8_NYCKELPIGA,
    myra: V8_MYRA,
    humla: V8_HUMLA,
    geting_1: V8_GETING_1,
    skalbagge_1: V8_SKALBAGGE_1,
    spindel: V8_SPINDEL,
    silkesnystan: V8_SILKESNYSTAN,
    papegoja: V8_PAPEGOJA,
    apa: V8_APA,
    elefant: V8_ELEFANT,
    orm_1: V8_ORM_1,
    spinnare_1: V8_SPINNARE_1,
    jaguar: V8_JAGUAR,
    jaguaroga: V8_JAGUAROGA,
    agg: V8_AGG,
    dinounge: V8_DINOUNGE,
    brontosaurie: V8_BRONTOSAURIE,
    raptor_1: V8_RAPTOR_1,
    trex_tand: V8_TREX_TAND,
    trex: V8_TREX,
    robot: V8_ROBOT,
    alien: V8_ALIEN,
    dronare: V8_DRONARE,
    meteor: V8_METEOR,
    zirkonia: V8_ZIRKONIA,
    stjarnkristall: V8_STJARNKRISTALL,
    pepparkaka: V8_PEPPARKAKA,
    marsipangris: V8_MARSIPANGRIS,
    klubba: V8_KLUBBA,
    karamell: V8_KARAMELL,
    gele: V8_GELE,
    gelegigant: V8_GELEGIGANT,
    guldklubba: V8_GULDKLUBBA,
    nalle: V8_NALLE,
    docka: V8_DOCKA,
    trahast: V8_TRAHAST,
    tennsoldat: V8_TENNSOLDAT,
    leksaksmus_1: V8_LEKSAKSMUS_1,
    studsboll: V8_STUDSBOLL,
    gubbe: V8_GUBBE,
    speldosa: V8_SPELDOSA,
    viking: V8_VIKING,
    korp: V8_KORP,
    vtroll_1: V8_VTROLL_1,
    varg_1: V8_VARG_1,
    sjoorm: V8_SJOORM,
    vikingahjalm: V8_VIKINGAHJALM,
    gok: V8_GOK,
    kuggis: V8_KUGGIS,
    urfjader_1: V8_URFJADER_1,
    kugge_1: V8_KUGGE_1,
    urverksuggla: V8_URVERKSUGGLA,
    urverksuggla_sitt: V8_URVERKSUGGLA_SITT,
    fickur: V8_FICKUR,
    humla_2: med(V8_HUMLA, 2, sym([
      "........", ".......k", ".CCC.kkk", "CwwwCwkk"
    ])),
    geting_2: med(V8_GETING_1, 2, [
      "..CC..CC........", ".CwwCCwwC.......", "..CCkkCC........"
    ]),
    skalbagge_2: med(V8_SKALBAGGE_1, 9, [
      "...kGlggkgggk...", ".k.kGgggkgggk.k.", "...kGgggkggGk...", "..k.kGggkgGk.k..", "....kkkkkkkk....", "..k..k....k..k.."
    ]),
    spindel_1: V8_SPINDEL,
    spindel_2: med(V8_SPINDEL, 3, sym([
      "..k.kvvv", ".k.kvrvr", "k.kkvvvv", ".k.kkwkw"
    ])),
    spindel_yr: med(V8_SPINDEL, 4, sym([
      ".k.kvwvw"
    ])),
    spindel_arg: med(V8_SPINDEL, 4, sym([
      ".k.kvyvy"
    ])),
    orm_2: med(V8_ORM_1, 8, [
      "...kkkk....kgk..", "..kgggGk..kgk...", ".kgklkgGkkgk....", ".kgk.kgggGk.....", "..kgkkkGgk......", "...kgggGk.......", "....kkkk........"
    ]),
    spinnare_2: med(V8_SPINNARE_1, 6, [
      ".k...kkkk...k...", "..kkkNNNNkkk....", "...kNrNNrNk.....", ".kkkNNNNNNkkk...", "...kNNNNNNk.....", "..kkkNNNNkkk....", ".k...kkkk...k..."
    ]),
    jaguar_kast: med(V8_JAGUAR, 6, sym([
      ".kykrkyy"
    ])),
    jaguar_yr: med(V8_JAGUAR, 6, sym([
      ".kykekyy", ".kyyykyy"
    ])),
    raptor_2: med(V8_RAPTOR_1, 12, [
      ".....kok.kok....", "....kok...kk....", "....kk...kk....."
    ]),
    trex_1: V8_TREX,
    trex_2: med(V8_TREX, 13, [
      "....kggkggk.....", "...kgk...kgk....", "..kkk....kkk...."
    ]),
    trex_arg: med(V8_TREX, 2, [
      ".......kgrkggggk", ".......kgggggggk", "......kggggwwwwk", "......kgggrrrrk.", "..k...kggggwwk.."
    ]),
    trex_yr: med(V8_TREX, 2, [
      ".......kgykggggk"
    ]),
    robot_2: med(V8_ROBOT, 5, sym([
      "...kekce"
    ])),
    dronare_1: V8_DRONARE,
    dronare_2: med(V8_DRONARE, 2, sym([
      "........", "kkkkk...", "..k.kkkk"
    ])),
    meteor_1: V8_METEOR,
    meteor_2: med(V8_METEOR, 4, sym([
      "...keeEe", "..kEeeEe", ".keEeeee", ".keeEerE", ".kEeeeeE", ".keeEork"
    ])),
    zirkonia_kast: med(V8_ZIRKONIA, 4, sym([
      "...kLrrr", "...kLryr"
    ])),
    zirkonia_yr: med(V8_ZIRKONIA, 4, sym([
      "...kLeee", "...kLeEe"
    ])),
    karamell_1: V8_KARAMELL,
    karamell_2: med(V8_KARAMELL, 4, sym([
      "........", "....kkkk", ".k.klyly", "kkkkylyl", "klkkkwkw", ".k.klyly", "....kkkk", "....k..k"
    ])),
    gele_1: V8_GELE,
    gele_2: med(V8_GELE, 4, sym([
      "........", ".......k", "......kl", "....kkkk", "..kPrrrr", ".kPrrrrr", ".krrwkrr", ".krrrrkk", ".kRrrrrr", "..kkRRRR"
    ])),
    gelegigant_1: V8_GELEGIGANT,
    gelegigant_2: med(V8_GELEGIGANT, 0, sym([
      "........", "........", "........", ".....kkk", "..kkkrrr", ".krrPrrr", "krrPwrrr", "krrkwkrr", "krrkkkrr", "krrrrrrr", "krrrkkkk", "krrrrrrr", "kRrrrrrr", ".kRRrrRr", "..kkRRRR", "...kkkkk"
    ])),
    gelegigant_yr: med(V8_GELEGIGANT, 7, sym([
      "krrkrkrr", "krrrkrrr", "krrrrrrr", "krrrrkkk"
    ])),
    gelegigant_arg: med(V8_GELEGIGANT, 6, sym([
      ".krkkrrr", "krrkwkrr", "krrkkkrr", "krrrrrrr", "krrkkkkk", "krrkwwww"
    ])),
    leksaksmus_2: med(V8_LEKSAKSMUS_1, 8, [
      "..kLwkLLLLk.....", ".kLLLLLLLLLk.Y..", "kkLLLLLLLLLkYY..", ".kkLLLLLLLLk.Y..", "...kkkkkkkk.....", "...kk....kk....."
    ]),
    studsboll_1: V8_STUDSBOLL,
    studsboll_2: med(V8_STUDSBOLL, 2, sym([
      "........", ".....kkk", "....kyyb", "...kwybb", "...kybbr", "...kbbrr", "....krrr", ".....kkk", "........"
    ])),
    gubbe_kast: med(V8_GUBBE, 6, sym([
      "...ksrkr", "...kssss", "...krrrr", "....krrr"
    ])),
    gubbe_yr: med(V8_GUBBE, 6, sym([
      "...kskks", "...kssss", "...kssks"
    ])),
    vtroll_2: med(V8_VTROLL_1, 10, [
      "..kk.kmmmk.kk...", ".....kMmMk......", "....kmk.kmk.....", "....kk...kk....."
    ]),
    varg_2: med(V8_VARG_1, 11, [
      "..kLLkkkkkLLk...", ".kLk......kLk...", ".kk........kk..."
    ]),
    sjoorm_kast: med(V8_SJOORM, 2, [
      "........kcrkccck", "........kcccccck", ".........kcwwwk."
    ]),
    sjoorm_yr: med(V8_SJOORM, 2, [
      "........kcykccck"
    ]),
    urfjader_2: med(V8_URFJADER_1, 4, [
      "................", "................", ".....kkkk.......", "....kYYYYk......", "....kYwkYk......", "....kYYYYk......", ".....kkkk.......", "....kLLLLk......", "....kLLLLk......", "....kLLLLk......"
    ]),
    kugge_2: med(V8_KUGGE_1, 3, [
      ".....k....k.....", "....kYk..kYk....", "...kkYyyyYkk....", "..kYYykkyYYk....", "...kYk..kYk.....", "..kYYykkyYYk....", "...kkYyyyYkk....", "....kYk..kYk....", ".....k....k....."
    ]),
    urverksuggla_1: V8_URVERKSUGGLA,
    urverksuggla_2: med(V8_URVERKSUGGLA, 1, sym([
      "........", "........", ".....k..", "..kk.kkk", ".kYYkYYY", "kYYYYwwY", "kYYYYwkY", "kYYYYYYo", ".kkkYYYY"
    ])),
    // Åtta världar till
    kanon: V9_KANON,
    kanonkula: V9_KANONKULA,
    mast: V9_MAST,
    fro: V9_FRO,
    bonstjalk: V9_BONSTJALK,
    flakt_1: V9_FLAKT_1,
    flakt_2: V9_FLAKT_2,
    klockblomma: V9_KLOCKBLOMMA,
    kula: V9_KULA,
    stjarnkula: V9_STJARNKULA,
    spokboll: V9_SPOKBOLL,
    kotte: V9_KOTTE,
    blackklick: V9_BLACKKLICK,
    isbit: V9_ISBIT,
    bona: V9_BONA,
    rok: V9_ROK,
    skattkarta: V9_SKATTKARTA,
    cirkustalt: V9_CIRKUSTALT,
    spokport: V9_SPOKPORT,
    ladugard: V9_LADUGARD,
    sagobok: V9_SAGOBOK,
    teleskop: V9_TELESKOP,
    drakagg: V9_DRAKAGG,
    pirat: V9_PIRAT,
    kapten: V9_KAPTEN,
    kikare: V9_KIKARE,
    lejon: V9_LEJON,
    sjoelefant: V9_SJOELEFANT,
    clown: V9_CLOWN,
    akrobat: V9_AKROBAT,
    bjorn: V9_BJORN,
    apa_1: V9_APA_1,
    hokus: V9_HOKUS,
    trollstav: V9_TROLLSTAV,
    spokvalp: V9_SPOKVALP,
    spoke: V9_SPOKE,
    rustning: V9_RUSTNING,
    flygbok_1: V9_FLYGBOK_1,
    greve: V9_GREVE,
    spoklykta: V9_SPOKLYKTA,
    kyckling: V9_KYCKLING,
    hund: V9_HUND,
    gas_1: V9_GAS_1,
    ravunge_1: V9_RAVUNGE_1,
    rav: V9_RAV,
    guldagg: V9_GULDAGG,
    bokstav_S: V9_BOKSTAV_S,
    bokstav_O: V9_BOKSTAV_O,
    bokstav_L: V9_BOKSTAV_L,
    bokstav_K: V9_BOKSTAV_K,
    bokstav_A: V9_BOKSTAV_A,
    bokstav_T: V9_BOKSTAV_T,
    bokstav_B: V9_BOKSTAV_B,
    bokstav_V: V9_BOKSTAV_V,
    bokstav_AA: V9_BOKSTAV_AA,
    bokstav_C: V9_BOKSTAV_C,
    bokstav_M: V9_BOKSTAV_M,
    bokstav_U: V9_BOKSTAV_U,
    bokA: V9_BOKA,
    bokB: V9_BOKB,
    bokC: V9_BOKC,
    klick: V9_KLICK,
    plump: V9_PLUMP,
    guldpenna: V9_GULDPENNA,
    stjarnunge: V9_STJARNUNGE,
    planet_mars: V9_PLANET_MARS,
    planet_jupiter: V9_PLANET_JUPITER,
    planet_saturnus: V9_PLANET_SATURNUS,
    komet: V9_KOMET,
    stjarnkarta: V9_STJARNKARTA,
    guldhona: V9_GULDHONA,
    jatte: V9_JATTE,
    krake: V9_KRAKE,
    snigelond_1: V9_SNIGELOND_1,
    guldharpa: V9_GULDHARPA,
    drakunge: V9_DRAKUNGE,
    salamander: V9_SALAMANDER,
    skoldpaddsdrake: V9_SKOLDPADDSDRAKE,
    eldboll: V9_ELDBOLL,
    sotdrake: V9_SOTDRAKE,
    drakfjall: V9_DRAKFJALL,
    pirat_1: V9_PIRAT,
    pirat_2: med(V9_PIRAT, 12, sym([
      "....kBBB", "...kBk.B", "...kN..k", "........"
    ])),
    kapten_kast: med(V9_KAPTEN, 4, sym([
      "...ksrkr", "...kssss", "...kNkkN", "..kNNNNN"
    ])),
    kapten_yr: med(V9_KAPTEN, 4, sym([
      "...kswks", "...kssss", "...kNNkN"
    ])),
    apa_2: med(V9_APA_1, 11, [
      "..kk..kssk..kk..", "......knnk......", ".....kn..nk.....", "....kk....kk....", "................"
    ]),
    hokus_kast: med(V9_HOKUS, 6, sym([
      "...ksyks", "...kssss", "...kkkrr"
    ])),
    hokus_yr: med(V9_HOKUS, 6, sym([
      "...kskks", "...kssss", "...kkkSk"
    ])),
    flygbok_2: med(V9_FLYGBOK_1, 4, [
      "................", "................", "..kkkkkkkkkkkk..", ".kwwwwwwkwwwwwwk", ".kwkkkwwkwkkkwwk", ".kwwwwwwkwwwwwwk", "..kkkkkRRkkkkk.."
    ]),
    greve_kast: med(V9_GREVE, 4, sym([
      "...kCrrC", "...kCCCC", "...kCrrk"
    ])),
    greve_yr: med(V9_GREVE, 4, sym([
      "...kCwwC", "...kCCCC", "...kCkCk"
    ])),
    gas_2: med(V9_GAS_1, 13, [
      "...kkookk.......", "...ko...ko......", "................"
    ]),
    ravunge_2: med(V9_RAVUNGE_1, 11, [
      ".kok.......kok..", ".kk.........kk..", "................"
    ]),
    rav_kast: med(V9_RAV, 3, [
      "..........kowrko", "..........koowrr"
    ]),
    rav_yr: med(V9_RAV, 3, [
      "..........koykko", "..........koowkk"
    ]),
    klick_1: V9_KLICK,
    klick_2: med(V9_KLICK, 5, sym([
      "........", "......kk", "....kkBB", "..kkBBBB", ".kBBBwBB", "kBBBBkBB", ".kBBBBBB", "..kkkBBB", "......kk"
    ])),
    plump_kast: med(V9_PLUMP, 5, sym([
      ".kBBrrBB", ".kBBrkBB"
    ])),
    plump_yr: med(V9_PLUMP, 5, sym([
      ".kBBkwBB", ".kBBwkBB"
    ])),
    komet_1: V9_KOMET,
    komet_2: med(V9_KOMET, 2, sym([
      ".....Cww", "...Cccww", "..Cwwwww"
    ])),
    komet_sitt: med(V9_KOMET, 7, sym([
      ".cwykkky", ".cwyyyyy", "..cwyrry"
    ])),
    jatte_1: V9_JATTE,
    jatte_2: med(V9_JATTE, 12, sym([
      "..kbbbbb", "..kbbkbb", ".kNNk.kN", ".kkk..kk"
    ])),
    jatte_yr: med(V9_JATTE, 3, sym([
      ".kssssss", ".ksskkss", ".kssssss", ".kssssss", "..ksswws"
    ])),
    jatte_arg: med(V9_JATTE, 3, sym([
      ".kskksss", ".ksswrss", ".kssssss", ".ksskkkk", "..kskrrr"
    ])),
    krake_1: V9_KRAKE,
    krake_2: med(V9_KRAKE, 4, sym([
      "........", "........", ".kk...kk", "kEEk.kEE", "..kEkEwk", "...kEEEo"
    ])),
    snigelond_2: med(V9_SNIGELOND_1, 8, [
      "...k..kpkppkpk..", "...ko.kpkkpkpk..", "...kookpppppk...", "....kooookkkk...", "...kooooooook...", "....kkkkkkkkk..."
    ]),
    eldboll_1: V9_ELDBOLL,
    eldboll_2: med(V9_ELDBOLL, 3, sym([
      "....r...", "...rr.r.", "...rroor", "..rrooyo", "...royyw"
    ])),
    sotdrake_kast: med(V9_SOTDRAKE, 5, sym([
      ".kEEyEEE", ".kEEEEEE", ".kEEEkkk", "..kEEeke"
    ])),
    sotdrake_yr: med(V9_SOTDRAKE, 5, sym([
      ".kEEwEEE", ".kEEEEEE", ".kEEEEEk"
    ])),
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
    "siffra_:": ["...", ".w.", "...", ".w.", "..."],
    // Tio världar till (Årstidsdalen, Sifferlandet, Robotverkstaden, Grodträsket, Färgfabriken,
    // Postkontoret, Pussellandet, Bikupan, Ballongfärden, Häcklabyrinten)
    farghink: sym([
      "........", "........", "....kkkk", "...k....", "..kkkkkk", ".kXXXXXX", ".kXwXXXX", ".kLXXXLL", "..kLXLLL", "..kLLLLL", "..kLLLLL", "..keLLLL", "..keeLLL", "...keeee", "....kkkk", "........"
    ]),
    pollenblomma: sym([
      "........", ".....kkk", "....kPPP", "..kkkPPP", ".kPPPkPP", ".kPPPPky", ".kPPPkyy", "..kkkyyo", ".kPPPkyy", ".kPPPPky", ".kPPPkkk", "..kkk.kg", "......kg", ".....kgl", "......kg", ".....kkk"
    ]),
    knopp: sym([
      "........", "........", "........", "........", ".......k", "......kP", ".....kPP", ".....kPw", ".....kgP", "......kg", "......kg", "...kk.kg", "..kllkkg", "...kgggg", "....kkkg", "......kk"
    ]),
    honungskruka: sym([
      "........", "........", "...kkkkk", "..kyyyyy", "..kkkkkk", "...kttTT", "..ktttTT", ".kttnttt", ".ktnnnTt", ".ktnyynt", ".ktnnnnt", ".ktttttt", "..kttttt", "...kkkkk", "........", "........"
    ]),
    robotmal: sym([
      "........", "....kkkk", "..kkLLLL", ".kLLeeee", ".kLeCCCC", "kLeCcccc", "kLeCcwcc", "kLeCccyc", "kLeCccyc", "kLeCcwcc", "kLeCcccc", ".kLeCCCC", ".kLLeeee", "..kkLLLL", "....kkkk", "........"
    ]),
    robbi_1: sym([
      "........", ".......k", "......ky", "....kkkk", "...kLLLL", "...kLccL", "...kLckL", "...kLLLL", "....kkkk", "..kkeeee", ".kLkeLLe", ".kLkeLyL", "..kkeeee", "...kEkkE", "...kkk..", "........"
    ]),
    robbi_2: sym([
      "........", ".......k", "......ky", "....kkkk", "...kLLLL", "...kLccL", "...kLckL", "...kLLLL", "....kkkk", "..kkeeee", ".kLkeLLe", ".kLkeLyL", "..kkeeee", "....kEkE", "....kkk.", "........"
    ]),
    fontan: sym([
      "........", "........", ".......w", "......wC", ".....wCc", "......kk", "......kL", "...kkkkL", "..kLLLLL", ".kLccccc", ".kLcCcCc", ".kLccccc", "..kLLLLL", "...keeee", "....kkkk", "........"
    ]),
    talskylt: sym([
      "........", "..kkkkkk", ".kLLLLLL", ".kLwwwww", ".kLwwwww", ".kLwwwww", ".kLwwwww", ".kLwwwww", ".kLwwwww", ".kLwwwww", ".kLwwwww", ".kLwwwww", ".kLwwwww", ".keeeeee", "..kkkkkk", "........"
    ]),
    paket: sym([
      "........", ".kkkkkkk", ".ktttttX", ".ktttttX", ".ktttttX", ".ktttttX", ".kXXXXXX", ".kXXXXXX", ".ktttttX", ".ktttttX", ".ktttttX", ".ktttttX", ".ktttttX", ".kTTTTTX", ".kkkkkkk", "........"
    ]),
    krangel: sym([
      "........", "...kkkkk", "..knnnnn", ".kmmmmmm", ".kmwwmww", ".kmwkmwk", ".kmmmmmm", ".kmmmMMM", "..kmmkkk", "...kmmmm", "..kbbbbb", ".kmbbyby", ".kmbbbbb", "..kbbbbb", "..kMMkMM", "..kkk.kk"
    ]),
    krangel_kast: sym([
      "........", "...kkkkk", "..knnnnn", ".kmmmmmm", ".kmrrmrr", ".kmrkmrk", ".kmmmmmm", ".kmmmMMM", "..kmkrrr", "...kmmmm", "..kbbbbb", ".kmbbyby", ".kmbbbbb", "..kbbbbb", "..kMMkMM", "..kkk.kk"
    ]),
    krangel_yr: sym([
      "........", "...kkkkk", "..knnnnn", ".kmmmmmm", ".kmkkmkk", ".kmwwmww", ".kmmmmmm", ".kmmmMMM", "..kmmwww", "...kmmmm", "..kbbbbb", ".kmbbyby", ".kmbbbbb", "..kbbbbb", "..kMMkMM", "..kkk.kk"
    ]),
    gnissla: sym([
      "......kk", "..kk.kYY", ".kYYkYYY", ".kYYYYYY", "..kYYkkk", ".kYYkLLL", "kYYYkLwk", "kYYYkLLL", "kYYYkLkk", ".kYYkLLL", "..kYYkkk", ".kYYYYYY", ".kYYkYYY", "..kk.kYY", "......kk", "........"
    ]),
    gnissla_kast: sym([
      "......kk", "..kk.kYY", ".kYYkYYY", ".kYYYYYY", "..kYYkkk", ".kYYkLLL", "kYYYkLrk", "kYYYkLLL", "kYYYkkrr", ".kYYkLLL", "..kYYkkk", ".kYYYYYY", ".kYYkYYY", "..kk.kYY", "......kk", "........"
    ]),
    gnissla_yr: sym([
      "......kk", "..kk.kYY", ".kYYkYYY", ".kYYYYYY", "..kYYkkk", ".kYYkLLL", "kYYYkkLk", "kYYYkLLL", "kYYYkLwL", ".kYYkLLL", "..kYYkkk", ".kYYYYYY", ".kYYkYYY", "..kk.kYY", "......kk", "........"
    ]),
    krokodil_1: sym([
      "..kk....", ".kgwk...", ".kgkgkkk", "..kggggg", "..kglggg", "..kggggg", "..kgkgkg", "..kwkwkw", "...kgggg", ".kkgllll", "kgkglkll", "kgkgllll", ".kkglkll", "...kgggg", "..kggkgg", "..kkk.kk"
    ]),
    krokodil_2: sym([
      "..kk....", ".kgwk...", ".kgkgkkk", "..kggggg", "..kglggg", "..kggggg", "..kgkgkg", "..kwkwkw", "...kgggg", ".kkgllll", "kgkglkll", "kgkgllll", ".kkglkll", "...kggkg", "...kgkgg", "...kk.kk"
    ]),
    krokodil_arg: sym([
      "..kk....", ".kgrk...", ".kgkgkkk", "..kggggg", "..kglggg", "..kggggg", "..kgkgkg", "..kwkwkw", "...kgggg", ".kkgllll", "kgkglkll", "kgkgllll", ".kkglkll", "...kgggg", "..kggkgg", "..kkk.kk"
    ]),
    krokodil_yr: sym([
      "..kk....", ".kkkk...", ".kgkgkkk", "..kggggg", "..kglggg", "..kggggg", "..kgkgkg", "..kgwgwg", "...kgggg", ".kkgllll", "kgkglkll", "kgkgllll", ".kkglkll", "...kgggg", "..kggkgg", "..kkk.kk"
    ]),
    graman: sym([
      "....kkkk", "...kEEEE", "...kEEEE", ".kkkkkkk", "...kLLLL", "...kLkLL", "...kLLLL", "...kLLkk", "..kEEkEE", ".kEEEkeE", ".kLkEkEE", ".kLkEEEE", "...kEEEE", "...kEEkE", "...kEk.k", "...kk..."
    ]),
    graman_kast: sym([
      "....kkkk", "...kEEEE", "...kEEEE", ".kkkkkkk", "...kLLLL", "...kLrLL", "...kLLLL", "...kLkrr", "..kEEkEE", ".kEEEkeE", ".kLkEkEE", ".kLkEEEE", "...kEEEE", "...kEEkE", "...kEk.k", "...kk..."
    ]),
    graman_yr: sym([
      "....kkkk", "...kEEEE", "...kEEEE", ".kkkkkkk", "...kLLLL", "...kLwLL", "...kLLLL", "...kLLww", "..kEEkEE", ".kEEEkeE", ".kLkEkEE", ".kLkEEEE", "...kEEEE", "...kEEkE", "...kEk.k", "...kk..."
    ]),
    paketmonster: sym([
      "........", ".kkkkkkk", ".ktttttt", ".ktttyyy", ".kkkkkkk", ".ktttttt", ".ktwwttt", ".ktwkttt", ".ktttyyy", ".ktkkkkk", ".ktkwkwk", ".ktttyyy", ".ktttttt", ".kkkkkkk", "..kN....", "..kk...."
    ]),
    paketmonster_kast: sym([
      "........", ".kkkkkkk", ".ktttttt", ".ktttyyy", ".kkkkkkk", ".ktttttt", ".ktrrttt", ".ktrkttt", ".ktttyyy", ".ktkrrrr", ".ktkrrrr", ".ktttyyy", ".ktttttt", ".kkkkkkk", "..kN....", "..kk...."
    ]),
    paketmonster_yr: sym([
      "........", ".kkkkkkk", ".ktttttt", ".ktttyyy", ".kkkkkkk", ".ktttttt", ".ktkwttt", ".ktwkttt", ".ktttyyy", ".ktttttt", ".ktkkkkk", ".ktttyyy", ".ktttttt", ".kkkkkkk", "..kN....", "..kk...."
    ]),
    pusselmastare: sym([
      "....kkkk", "...kbbbb", "..kkbbrr", ".krrbbrr", "..kkkkkk", "...kssss", "...kswks", "...kssss", "...ksnnn", "..kggggg", ".kggyggg", ".ksgggyg", "..kggggg", "..kggggg", "..kggggg", "..kkkkkk"
    ]),
    pusselmastare_kast: sym([
      "....kkkk", "...kbbbb", "..kkbbrr", ".krrbbrr", "..kkkkkk", "...kssss", "...ksrks", "...kssss", "...ksrrn", "..kggggg", ".kggyggg", ".ksgggyg", "..kggggg", "..kggggg", "..kggggg", "..kkkkkk"
    ]),
    pusselmastare_yr: sym([
      "....kkkk", "...kbbbb", "..kkbbrr", ".krrbbrr", "..kkkkkk", "...kssss", "...kskks", "...kssss", "...kswww", "..kggggg", ".kggyggg", ".ksgggyg", "..kggggg", "..kggggg", "..kggggg", "..kkkkkk"
    ]),
    hacktroll_1: sym([
      "...kkkkk", "..kGgglg", ".kGglggg", ".kgggGgg", ".kgwkggg", ".kgggggg", ".kggkkkk", "..kgggrg", ".kGgglgg", "kgkgggGg", "kgkglggg", ".kkgggGg", "..kgggkg", "..kNNkNN", "..kNNkNN", "..kkk.kk"
    ]),
    hacktroll_2: sym([
      "...kkkkk", "..kGgglg", ".kGglggg", ".kgggGgg", ".kgwkggg", ".kgggggg", ".kggkkkk", "..kgggrg", ".kGgglgg", "kgkgggGg", "kgkglggg", ".kkgggGg", "..kgggkg", "..kNN.kN", ".kNN..kN", ".kkk..kk"
    ]),
    hacktroll_arg: sym([
      "...kkkkk", "..kGgglg", ".kGglggg", ".kgggGgg", ".kgrkggg", ".kgggggg", ".kggkrrk", "..kgggrg", ".kGgglgg", "kgkgggGg", "kgkglggg", ".kkgggGg", "..kgggkg", "..kNNkNN", "..kNNkNN", "..kkk.kk"
    ]),
    hacktroll_yr: sym([
      "...kkkkk", "..kGgglg", ".kGglggg", ".kgggGgg", ".kgkkggg", ".kgggggg", ".kggkwwk", "..kgggrg", ".kGgglgg", "kgkgggGg", "kgkglggg", ".kkgggGg", "..kgggkg", "..kNNkNN", "..kNNkNN", "..kkk.kk"
    ]),
    vinterkung: sym([
      "...k.k.k", "...kCkCk", "...kCCCC", "...kkkkk", "...kssss", "...kscks", "...kssss", "..kwwwww", "..kwwwww", ".kbkwwww", ".kbbkwww", ".kbbbkww", ".kbbbbkw", ".kbbbbbb", ".kBBBBBB", "..kkkkkk"
    ]),
    vinterkung_kast: sym([
      "...k.k.k", "...kCkCk", "...kCCCC", "...kkkkk", "...kssss", "...ksrks", "...kssss", "..kwwwww", "..kwwwww", ".kbkwwww", ".kbbkwww", ".kbbbkww", ".kbbbbkw", ".kbbbbbb", ".kBBBBBB", "..kkkkkk"
    ]),
    vinterkung_yr: sym([
      "...k.k.k", "...kCkCk", "...kCCCC", "...kkkkk", "...kssss", "...kskks", "...kssss", "..kwwwww", "..kwwwww", ".kbkwwww", ".kbbkwww", ".kbbbkww", ".kbbbbkw", ".kbbbbbb", ".kBcBBcB", "..kkckck"
    ]),
    virvla: sym([
      "....kkkk", "..kkCCCC", ".kCCkkCC", ".kCk.kCC", "...kkkkk", "...kssss", "...kscks", "...kssss", "....kssP", "...kcccc", "..kccwcc", ".kscccwc", "...kcccc", "..kccccc", ".kcccccc", ".kkkkkkk"
    ]),
    virvla_kast: sym([
      "....kkkk", "..kkCCCC", ".kCCkkCC", ".kCk.kCC", "...kkkkk", "...kssss", "...ksrks", "...kssss", "....kssP", "...kcccc", "..kccwcc", ".kscccwc", "...kcccc", "..kccccc", ".kcccccc", ".kkkkkkk"
    ]),
    virvla_yr: sym([
      "....kkkk", "..kkCCCC", ".kCCkkCC", ".kCk.kCC", "...kkkkk", "...kssss", "...kskks", "...kssss", "....kssP", "...kcccc", "..kccwcc", ".kscccwc", "...kcccc", "..kccccc", ".kcccccc", ".kkkkkkk"
    ]),
    snoflinga_1: sym([
      "........", ".......k", "...k..kC", "...kk.kC", "....kkkC", "..k..kCw", ".kCCCCwk", "..kkkCkw", "..kkkCww", ".kCCCCww", "..k..kCw", "....kkkC", "...kk.kC", "...k..kC", ".......k", "........"
    ]),
    snoflinga_2: sym([
      "........", ".......k", "...k..kw", "...kk.kw", "....kkkw", "..k..kwC", ".kwwwwCk", "..kkkwkC", "..kkkwCC", ".kwwwwCC", "..k..kwC", "....kkkw", "...kk.kw", "...k..kw", ".......k", "........"
    ]),
    mygga_1: sym([
      "........", "........", "........", "........", "..kk....", ".kCCk...", ".kCwCk.k", "..kCCkkE", "...kkkEE", "....kEEr", "....kkEE", ".....kEk", "....k.k.", "...k..k.", "........", "........"
    ]),
    mygga_2: sym([
      "........", "........", "........", "........", "........", "........", ".kkkk..k", "kCCwCkkE", "...kkkEE", "....kEEr", "....kkEE", ".....kEk", "....k.k.", "...k..k.", "........", "........"
    ]),
    fargklick: sym([
      "........", "........", "........", "........", "........", ".....kkk", "...kkXXX", "..kXXXXX", ".kXwkXXX", ".kXXXXXX", "kXXXXXkk", "kXXXXXXX", ".kXXXXXX", "..kkkkkk", "........", "........"
    ]),
    malare: sym([
      "........", "....kkkk", "...krrrr", "..krrrrr", "...kssss", "...kswks", "...kssss", "...ksnnn", "...kwwww", "..kwwPwy", ".kswywwr", ".kswwwww", "...kwwgw", "...kwwww", "...kBBkB", "...kkk.k"
    ]),
    brevbarare: sym([
      "........", "....kkkk", "...kbbbb", "..kkkkkk", "...kssss", "...kswks", "...kssss", "...kSsss", "...kbbbb", "..kbbybb", ".ksbbbbb", ".ksbbbbn", "...kbbbb", "...kBBBB", "...kBBkB", "...kkk.k"
    ]),
    pusselfigur: sym([
      "........", "......kk", ".....kXX", "..kkkkXX", ".kXXXXXX", ".kXXXXXX", "kXXwkXXX", "kXXXXXXX", ".kXXXkkk", ".kXXXXXX", ".kXXXXXX", "..kkkkkk", "....kXk.", "....kk..", "........", "........"
    ]),
    bi: sym([
      "........", "........", "........", "..kk....", ".kCCk...", ".kCwCk.k", "..kkkkyy", "....kywk", "....kyyy", "....kkkk", "....kyyy", "....kkkk", ".....kyy", "......kk", "........", "........"
    ]),
    flygdrake: sym([
      ".......k", "......kX", ".....kXX", "....kXXX", "...kXwkX", "..kXXXXX", ".kXXXXkk", "kXXXXXXX", ".kXXXXXX", "..kXXXXX", "...kXXXX", "....kXXX", ".....kXX", "......kX", ".......k", ".......n"
    ]),
    skeppare: sym([
      "........", "....kkkk", "...knnnn", "..knnnnn", "...kssss", "..kccckc", "...kssss", "....ksss", "...krrrr", "..kNrnnn", ".ksnnnnn", ".ksnnyny", "...knnnn", "...kNNNN", "...kNNkN", "...kkk.k"
    ]),
    tomte: sym([
      ".......k", "......kX", ".....kXX", "....kXXX", "...kXXXX", "...kkkkk", "...kswks", "...ksssP", "..kwwwww", "..kwwwww", ".kbkwwww", ".kbbkwww", "..kbbbbw", "...kbbbb", "...kNNNk", "...kkkk."
    ]),
    tradgardsmastare: sym([
      "........", "....kkkk", "...kTTTT", ".kkTTTTT", "..kkkkkk", "...kssss", "...kswks", "...kssss", "....ksss", "..kwgggg", ".kswgggg", ".kswgygg", "...kgggg", "...kgggg", "...kNNkN", "...kkk.k"
    ]),
    minus_1: sym([
      "........", "........", "........", "........", "........", "........", ".kkkkkkk", "krrrrrrr", "krrrwkrr", "krrrrrrr", ".kkkkkkk", "...k....", "..kk....", "........", "........", "........"
    ]),
    minus_2: sym([
      "........", "........", "........", "........", "........", ".kkkkkkk", "krrrrrrr", "krrrwkrr", "krrrrrrr", ".kkkkkkk", "....k...", "....kk..", "........", "........", "........", "........"
    ]),
    nackrosportal: sym([
      "........", "........", "........", "........", ".......k", "......kP", "...k.kPw", "..kPkkPP", "..kPPkyy", ".kkkkkkk", "kgllgggg", "kgggglgg", ".kgggggg", "..kkkkkk", "........", "........"
    ]),
    guldnackros: sym([
      "........", "........", "........", "........", ".......k", "......kY", "...k.kYw", "..kYkkYY", "..kYYkyy", ".kkkkkkk", "kywwyyyy", "kyyyywyy", ".kyyyyyy", "..kkkkkk", "........", "........"
    ]),
    fargburk: sym([
      "........", "...kkkkk", "..kLLLLL", ".kLrroyy", ".kkkkkkk", ".krLLLLL", ".krLwLLL", ".koLLLLL", ".kyLLLLL", ".kgLLLLL", ".kbLLLLL", ".kpLLLLL", ".keLLLLL", ".keeeeee", "..kkkkkk", "........"
    ]),
    bikupa: sym([
      "........", "......kk", "....kkYy", "...kYyyy", "..kkkkkk", "..kyYyyy", ".kkkkkkk", ".kyyyYyy", ".kkkkkkk", "kyyyyyYy", "kkkkkkkk", "kyyyykkk", "kYyykNNN", "kkkkkkkk", ".kNNNNNN", "..kkkkkk"
    ]),
    ballongportal: sym([
      ".....kkk", "...kkrry", "..krrryy", ".krrrryy", ".krrrryy", ".kwrrryy", ".krrrryy", "..krrryy", "...kkrry", ".....kkk", ".....k..", "......k.", "....kkkk", "....knnn", "....knNn", "....kkkk"
    ]),
    vinterkrona: sym([
      "........", "........", "........", "........", "...k...k", "..kCk.kC", "..kCCkCC", "..kCwCCC", "..kCCCCc", "..kccccc", "...kkkkk", "........", "........", "........", "........", "........"
    ]),
    honungsburk: sym([
      "........", "........", "...kkkkk", "...krrrr", "..krrrrr", "...kkkkk", "..kCyyyy", ".kCyyyyy", ".kCywwww", ".kCywkkk", ".kCywwww", ".kCyyyyy", ".kYyyyyy", "..kYYYYY", "...kkkkk", "........"
    ]),
    vindros: sym([
      ".......k", "......kr", "......kr", "...k..kr", "...kk.kr", "....kkkr", ".kkkkkyy", "kwwwwwyy", ".kkkkkyy", "....kkkw", "...kk.kw", "...k..kw", "......kw", "......kw", ".......k", "........"
    ]),
    arstidsspak: [
      "................", ".....kkkkkk.....", "...kkCCCPPPkk...", "..kCCCCCPPPPPk..", "..kCCCCCPPPPPk..", ".kCCCCCCPPPPPPk.", ".kooooooyyyyyyk.", ".kooooooyyyyyyk.", "..koooooyyyyyk..", "..koooooyyyyyk..", "...kkoooyyykk...", ".....kkkkkk.....", "......kNNk......", "......kNNk......", "......kNNk......", "....kNNNNNNk...."
    ],
    fargport: [
      "kkkkkkkkkkkkkkkk", "kXXXXXXkXXXXXXXk", "kXwwXXXkXXXXXXXk", "kXwXXXXkXXXXXXXk", "kXXXXXXkXXXXXXXk", "kkkkkkkkkkkkkkkk", "kXXXXXXXXkXXXXXk", "kXXXXXXXXkXXXXXk", "kXXXXkkXXkXXXXXk", "kXXXkwwkXkXXXXXk", "kXXXkwwkXkXXXXXk", "kXXXXkkXXkXXXXXk", "kkkkkkkkkkkkkkkk", "kXXXXXXkXXXXXXXk", "kXXXXXXkXXXXXXXk", "kkkkkkkkkkkkkkkk"
    ],
    pilplatta: [
      "................", ".kkkkkkkkkkkkkk.", ".kEEEEEEEEEEEEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEeeeeeeeeeeEk.", ".kEEEEEEEEEEEEk.", ".kkkkkkkkkkkkkk.", "................"
    ],
    pil: [
      "................", "................", "................", "................", "........kk......", "........kyk.....", ".kkkkkkkkyyk....", ".kyyyyyyyyyyk...", ".kyyyyyyyyyyk...", ".kkkkkkkkyyk....", "........kyk.....", "........kk......", "................", "................", "................", "................"
    ],
    kran: [
      "................", "................", "................", "................", "..kkkk..........", ".kLLLLk.........", ".kLeeLkkkkkkk...", ".kLeeLLLLLLLLk..", ".kLeeLeeeeeeLk..", ".kLeeLkkkkkkk...", ".kLLLLk.........", "..kkkk..........", "................", "................", "................", "................"
    ],
    brevlada: [
      "................", "................", "....kkkkkkk.....", "...kXXXXXXXk....", "..kXXXXXXXXXk.k.", "..kXkkkkkkXXkyk.", "..kXkwwwwkXXkyk.", "..kXkkkkkkXXkk..", "..kXXXXXXXXXk...", "..kkkkkkkkkkk...", "......kNk.......", "......kNk.......", "......kNk.......", "......kNk.......", "....kkNNNkk.....", "................"
    ],
    brevladaportal: [
      "................", "................", "....kkkkkkk.....", "...krrrrrrrk....", "..krrrrrrrrrk.k.", "..krkkkkkkrrkyk.", "..krkwwwwkrrkyk.", "..krkkkkkkrrkk..", "..krrrrrrrrrk...", "..kkkkkkkkkkk...", "......kNk.......", "......kNk.......", "......kNk.......", "......kNk.......", "....kkNNNkk.....", "................"
    ],
    getingdrottning_1: [
      "................", "......k.k.k.....", "......kykyk.....", "..kk..kyyyk.....", ".kCCk.kkkkk.....", ".kCwCk.kyyyk....", "..kCCkkykkyk....", "...kkkyyyyyk....", "....kykkkkyk....", "...kyyyyyyyk....", "...kkkkkkkk.....", "...kyyyyyyyk....", "....kkkkkkk.....", ".....kyyyk......", "......kkk.......", ".......k........"
    ],
    getingdrottning_2: [
      "................", "......k.k.k.....", "......kykyk.....", "..kk..kyyyk.....", "......kkkkk.....", ".......kyyyk....", "..kkkkkykkyk....", ".kCCCkyyyyyk....", "..kkkykkkkyk....", "...kyyyyyyyk....", "...kkkkkkkk.....", "...kyyyyyyyk....", "....kkkkkkk.....", ".....kyyyk......", "......kkk.......", ".......k........"
    ],
    getingdrottning_sitt: [
      "................", "......k.k.k.....", "......kykyk.....", "..kk..kyyyk.....", ".kCCk.kkkkk.....", ".kCwCk.kyyyk....", "..kCCkkywwyk....", "...kkkyyyyyk....", "....kykkkkyk....", "...kyyyyyyyk....", "...kkkkkkkk.....", "...kyyyyyyyk....", "....kkkkkkk.....", ".....kyyyk......", "......kkk.......", ".......k........"
    ],
    ekorre: [
      "................", "..kkkk.....k.k..", ".knnnnk...knknk.", "knoonnnk..knnnk.", "knooonnk.knwnnk.", "knoooonkknnnkk..", ".knooonkknnnk...", "..knooknnnTnk...", "...knnknnTTnk...", "....kknnnnnnk...", "......knnnnk....", ".....knk.knk....", ".....kk..kk.....", "................", "................", "................"
    ],
    grodyngel: [
      "................", "................", "................", "................", "................", "................", "....kkkk........", "...kGGGGk.......", "..kGwkGGGk......", "..kGkkGGGkkkk...", "..kGGGGGGGGGGk..", "...kGGGGkkkkk...", "....kkkk........", "................", "................", "................"
    ],
    brevduva: [
      "................", "................", "................", "................", "..........kkk...", ".........kLLLk..", ".........kLkLky.", "..kkkkk..kcLLk..", ".kLLLLLkkLcLk...", "kLeLLLLLLLLk....", "kLeeLLLLLLLk....", ".kkeeLLLLLk.....", "...kkkkkkk......", ".....k.k........", ".....k.k........", "................"
    ],
    kuvert_1: [
      "................", "................", "................", "................", "kk............kk", "kwk..........kwk", ".kwkkkkkkkkkkwk.", "..kwwwwwwwwwwk..", "..kwkwwwwwwkwk..", "..kwwkwwwwkwwk..", "..kwwwkrrkwwwk..", "..kwwwwkkwwwwk..", "..kkkkkkkkkkkk..", "................", "................", "................"
    ],
    kuvert_2: [
      "................", "................", "................", "................", "................", "................", "..kkkkkkkkkkkk..", "kwkwwwwwwwwwwkwk", "kkkwkwwwwwwkwkkk", "..kwwkwwwwkwwk..", "..kwwwkrrkwwwk..", "..kwwwwkkwwwwk..", "..kkkkkkkkkkkk..", "................", "................", "................"
    ],
    mas_1: [
      "................", "................", "................", "................", "kk............kk", ".kwk........kwk.", "..kwk..kk..kwk..", "...kwkkwwkkwk...", "....kwwwwwwkk...", ".....kwwwwwky...", "......kkkkkk....", "................", "................", "................", "................", "................"
    ],
    mas_2: [
      "................", "................", "................", "................", "................", "................", ".......kk.......", "..kkkkkwwkkkk...", ".kwwwwwwwwwwkk..", "kwk..kwwwwwky...", "......kkkkkk....", "................", "................", "................", "................", "................"
    ],
    mas: [
      "................", "................", "................", "................", "kk............kk", ".kwk........kwk.", "..kwk..kk..kwk..", "...kwkkwwkkwk...", "....kwwwwwwkk...", ".....kwwwwwky...", "......kkkkkk....", "................", "................", "................", "................", "................"
    ],
    robotvalp: [
      "................", "................", "................", "................", "...........kk...", "..........kLLk..", "..........kLcLk.", "..k.......kLLLkk", "..kk.kkkkkkLLk..", "...kkLLLLLLLk...", "...kLLeLLeLLk...", "...kLLLLLLLLk...", "....kkkkkkkk....", "....kEk..kEk....", "....kk...kk.....", "................"
    ],
    lovtrad: [
      ".....kkkkk......", "...kkoooyyk.....", "..kooyyooook....", ".koorooooyyok...", ".kooooyroooook..", "kooyooooooroook.", "koooorooyoooook.", ".kooyooooooyok..", "..kkoooroookk...", "....kkkNkkk.....", "......kNk.......", "......kNk.......", "......kNk.......", "...o..kNk..r....", "..kkkkNNNkkkk...", "................"
    ],
    rakneboken: [
      "................", "................", "..kkkkkk.kkkkkk.", ".kwwwwwwkwwwwwwk", ".kwbbwwwkwwbbbwk", ".kwwbwwwkwwwwbwk", ".kwwbwwwkwwbbbwk", ".kwwbwwwkwwbwwwk", ".kwbbbwwkwwbbbwk", ".kwwwwwwkwwwwwwk", ".kwrrwrrkwrrrrwk", ".kwwwwwwkwwwwwwk", "..kkkkkk.kkkkkk.", ".kbbbbbbkbbbbbbk", "..kkkkkkkkkkkkk.", "................"
    ],
    skruvlada: [
      "................", "................", "................", "................", ".....kkkkkk.....", ".....k....k.....", "..kkkkkkkkkkkk..", ".krrrrrrrrrrrrk.", ".kRRRRRRRRRRRRk.", ".krrrrkLLkrrrrk.", ".krrrrkkkkrrrrk.", ".krrrrrrrrrrrrk.", ".krrrrrrrrrrrrk.", ".kRRRRRRRRRRRRk.", "..kkkkkkkkkkkk..", "................"
    ],
    pusselportal: [
      "......kkkk......", ".....kbbbbk.....", ".....kbbbbk.....", ".kkkkkbbbbkkkkk.", ".kbbbbbbbbbbbbk.", ".kbbbbbbbbbbbbkk", ".kbbbbbbbbbbbbbk", ".kbbbwbbbbbbbbbk", ".kbbbbbbbbbbbbbk", ".kbbbbbbbbbbbbkk", ".kbbbbbbbbbbbbk.", ".kkkkkbbbbkkkkk.", ".....kbbbbk.....", ".....kBBBBk.....", "......kkkk......", "................"
    ],
    guldpussel: [
      "......kkkk......", ".....kyyyyk.....", ".....kyyyyk.....", ".kkkkkyyyykkkkk.", ".kyyyyyyyyyyyyk.", ".kyyyyyyyyyyyykk", ".kyyyyyyyyyyyyyk", ".kyyywyyyyyyyyyk", ".kyyyyyyyyyyyyyk", ".kyyyyyyyyyyyykk", ".kyyyyyyyyyyyyk.", ".kkkkkyyyykkkkk.", ".....kyyyyk.....", ".....kYYYYk.....", "......kkkk......", "................"
    ],
    rosport: [
      "....kkkkkkkk....", "..kkgrggggrgkk..", ".kgggggrggggggk.", ".kgrkkkkkkkkrgk.", "kggk........kggk", "kgrk........kgrk", "kggk........kggk", "krgk........kgrk", "kggk........kggk", "kgrk........kgrk", "kggk........kggk", "kggk........kggk", "krgk........kgrk", "kggk........kggk", "kkkk........kkkk", "................"
    ],
    kulram: [
      "................", "................", "................", ".kkkkkkkkkkkkkk.", ".kYkkkkkkkkkkYk.", ".kYLbbLLLLLbbYk.", ".kY..........Yk.", ".kYLLrrLLLrrLYk.", ".kY..........Yk.", ".kYgLLLLLggLLYk.", ".kYkkkkkkkkkkYk.", ".kkkkkkkkkkkkkk.", "................", "................", "................", "................"
    ],
    skiftnyckel: [
      "................", "................", "..........kkk...", ".........kYYYk..", "........kYk..k..", ".......kYk......", "......kYk.......", ".....kYk........", "....kYk.........", "...kYk..........", "..kYYk..........", ".kYyYk..........", ".kYYk...........", "..kk............", "................", "................"
    ],
    pensel: [
      "................", "............kk..", "...........kryk.", "..........kogbk.", "..........kpbk..", ".........kLkk...", "........knk.....", ".......knk......", "......knk.......", ".....knk........", "....knk.........", "...knk..........", "..knk...........", "..kk............", "................", "................"
    ],
    frimarke: [
      "................", "................", "..kkkkkkkkkkkk..", ".kwywywywywywyk.", ".kyrrrrrrrrrrwk.", ".kwrbbbbbbbbryk.", ".kyrbbbybbbbrwk.", ".kwrbbyyybbbryk.", ".kyrbbbybbbbrwk.", ".kwrbbbbbbbbryk.", ".kyrrrrrrrrrrwk.", ".kwywywywywywyk.", "..kkkkkkkkkkkk..", "................", "................", "................"
    ],
    guldsax: [
      "................", "................", "..k.........k...", "..kYk.....kYk...", "...kYk...kYk....", "....kYk.kYk.....", ".....kYkYk......", "......kYk.......", ".....kYkYk......", "....kkk.kkk.....", "...kYYk.kYYk....", "..kY..k.k..Yk...", "..kY..k.k..Yk...", "...kYYk.kYYk....", "....kk...kk.....", "................"
    ],
    tal_0: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_1: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCBBBBCCCCck.", ".kwCCBBBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_2: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCBBBBCCCCck.", ".kwCCBBBBCCCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCBBCCCCCCck.", ".kwCCBBCCCCCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_3: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCBBBBCCCCck.", ".kwCCBBBBCCCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCBBBBCCCCck.", ".kwCCBBBBCCCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_4: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_5: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBCCCCCCck.", ".kwCCBBCCCCCCck.", ".kwCCBBBBCCCCck.", ".kwCCBBBBCCCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCBBBBCCCCck.", ".kwCCBBBBCCCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_6: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCCCBBBBCCck.", ".kwCCCCBBBBCCck.", ".kwCCBBCCCCCCck.", ".kwCCBBCCCCCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_7: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kwCCCCBBCCCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_8: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    tal_9: [
      "................", ".kkkkkkkkkkkkkk.", ".kwwwwwwwwwwwck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBCCBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCBBBBBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCCCCCBBCCck.", ".kwCCBBBBCCCCck.", ".kwCCBBBBCCCCck.", ".kcccccccccccck.", ".kkkkkkkkkkkkkk.", "................"
    ],
    paketkast: [".kkk.", "ktytk", "kyyyk", "ktytk", ".kkk."],
    bult: [".k.", "kLk", "kek", "kLk", ".k."],
    vindpust: [".CC.", "C..C", "..wC", ".CC."],
    graklick: [".kk.", "kEek", "kEEk", ".kk."],
    snoboll: [".ww.", "wwCw", "wCww", ".ww."],
    siffernoll: [".rr.", "r..r", "r..r", ".rr."],
    "siffra_=": ["...", "www", "...", "www", "..."],
    "siffra_-": ["...", "...", "www", "...", "..."],
    "siffra_?": ["ww.", "..w", ".w.", "...", ".w."],
    // ---------- Moderkortet ----------
    datorlada: [
      "................", "...kkkkkkkkkk...", "...kEEEEEEEEk...", "...kEkkkkkkEk...", "...kEkLLLLkEk...", "...kEkkkkkkEk...", "...kEEEEEEEEk...", "...kEkkkkkkEk...",
      "...kEkcBBckEk...", "...kEkBccBkEk...", "...kEkcBBckEk...", "...kEkkkkkkEk...", "...kEEEEEEgEk...", "...kEEEEEEEEk...", "...kkkkkkkkkk...", "....kk....kk...."
    ],
    cpu: [
      "................", "...Y.Y.YY.Y.Y...", "..kkkkkkkkkkkk..", ".YkLLLLLLLLLLkY.", "..kLwLLLLLLLLk..", ".YkLLkkLLkkLLkY.", "..kLLkwLLkwLLk..", ".YkLLLLLLLLLLkY.",
      "..kLLkLLLLkLLk..", ".YkLLLkkkkLLLkY.", "..kLLLLLLLLLLk..", ".YkLeeeeeeeeLkY.", "..kkkkkkkkkkkk..", "...Y.Y.YY.Y.Y...", "................", "................"
    ],
    gpu: [
      "................", "................", "................", ".kkkkkkkkkkkkkk.", ".kEccccccccccEkk", ".kEEkkkEEkkkEEk.", ".kEkLeLkkLeLkEk.", ".kEkekekkekekEk.",
      ".kEkLeLkkLeLkEk.", ".kEEkkkEEkkkEEk.", ".kEEEEkPPkEEEEk.", ".kkkkkkkkkkkkkk.", "..kYYYYYYYYk....", "...kkkkkkkk.....", "................", "................"
    ],
    harddisk: [
      "................", "..kkkkkkkkkkkk..", "..kLLLLLLLLLLk..", "..kLwkLLLLwkLk..", "..kLkkLLLLkkLk..", "..kLLLkLLkLLLk..", "..kLLLLkkLLLLk..", "..kLLkkkkkkLLk..",
      "..kLkeeLLeekLk..", "..kLkeLkkLekLk..", "..kLkeLkkLekLk..", "..kLkeeLLeekek..", "..kLLkkkkkkeLk..", "..kLLLLLLLLLLk..", "..kkkkkkkkkkkk..", "................"
    ],
    ssd: [
      "................", "................", "................", "................", "..kkkkkkkkkkkk..", ".kYkbbbbbbbbbbk.", ".kYkbwkbbbwkbbk.", ".kYkbkkbbbkkbbk.",
      ".kYkbbbkkkbbbbk.", ".kYkbbbbbbbbbbk.", "..kkkkkkkkkkkk..", "................", "................", "................", "................", "................"
    ],
    cmosbatteri: [
      "................", "................", ".....kkkkkk.....", "...kkLLLLLLkk...", "..kLLLLkkLLLLk..", "..kLLLkkkkLLLk..", ".kLLLLLkkLLLLLk.", ".kLLwkLLLLwkLLk.",
      ".kLLkkLLLLkkLLk.", ".kLLLLLLLLLLLLk.", ".kLLLkLLLLkLLLk.", "..kLLLkkkkLLLk..", "..keLLLLLLLLek..", "...kkeeeeeekk...", ".....kkkkkk.....", "................"
    ],
    bioskrets: [
      "................", "...L.L.L.L.L....", "..kkkkkkkkkkk...", "..kEEEEEEEEEk...", "..kEwwwEwwwEk...", "..kwkkwkwkkwk...", "..kEwwwEwwwEk...", "..kEEEEEEEEEk...",
      "..kEEkEEEkEEk...", "..kEEEkkkEEEk...", "..kEEEEEEEEEk...", "..kLEEEEEEEEk...", "..kkkkkkkkkkk...", "...L.L.L.L.L....", "................", "................"
    ],
    krets: [
      "................", "................", "..L.L.L.L.L.L...", ".kkkkkkkkkkkkk..", ".kEEEEEEEEEEEk..", ".kEEwkEEEwkEEk..", ".kEEkkEEEkkEEk..", ".kEEEEEEEEEEEk..",
      ".kEEEkEEEkEEEk..", ".kEEEEkkkEEEEk..", ".kLEEEEEEEEEEk..", ".kkkkkkkkkkkkk..", "..L.L.L.L.L.L...", "................", "................", "................"
    ],
    spole: [
      "................", "................", "...kkkkkkkkkk...", "..kEEEEEEEEEEk..", "..kEnnnnnnnnEk..", "..kEnwknnwknEk..", "..kEnkknnkknEk..", "..kEnnnnnnnnEk..",
      "..kEnnknnknnEk..", "..kEnnnkknnnEk..", "..kEnnnnnnnnEk..", "..kEEEEEEEEEEk..", "...kkkkkkkkkk...", "....Y......Y....", "................", "................"
    ],
    kondensator: [
      "................", "......kkkk......", ".....kLLLLk.....", "....kLwLeLLk....", "....kLeeeeLk....", "....kLLeLLLk....", "....kbbbbbbk....", "....kbwkbwkk....",
      "....kbkkbkkk....", "....kbbbbbbk....", "....kbbkkbbk....", "....kcbbbbbk....", "....kcbbbbbk....", ".....kkkkkk.....", "......Y..Y......", "................"
    ],
    ram_1: [
      "................", "................", "................", ".kkkkkkkkkkkkkk.", ".kggggggggggggk.", ".kgkkkkggkkkkgk.", ".kgkwrkggkrwkgk.", ".kgkkkkggkkkkgk.",
      ".kgggkkkkkkgggk.", ".kggggggggggggk.", ".kYkYkYkkYkYkYk.", ".kkkkkkkkkkkkkk.", "..kk........kk..", "..kk........kk..", "................", "................"
    ],
    ram_2: [
      "................", "................", "................", ".kkkkkkkkkkkkkk.", ".kggggggggggggk.", ".kgkkkkggkkkkgk.", ".kgkwrkggkrwkgk.", ".kgkkkkggkkkkgk.",
      ".kgggkkkkkkgggk.", ".kggggggggggggk.", ".kYkYkYkkYkYkYk.", ".kkkkkkkkkkkkkk.", "...kk......kk...", "....kk....kk....", "................", "................"
    ],
    dammtuss_1: [
      "................", "................", "................", ".....k.kk.k.....", "....kLkLLkLk....", "...kLLeLLeLLk...", "..kLLLLLLLLLLk..", "..kLwkLLLLwkLk..",
      ".kLLkkLLLLkkLLk.", ".kLeLLLLLLLLeLk.", ".kLLLLkkkkLLLLk.", ".kLLeLLLLLLeLLk.", "..kLLLLeeLLLLk..", "...kkLLLLLLkk...", ".....kkkkkk.....", "................"
    ],
    dammtuss_2: [
      "................", "................", "................", "................", ".....k.kk.k.....", "...kkLkLLkLkk...", "..kLLLeLLeLLLk..", ".kLLwkLLLLwkLLk.",
      ".kLLkkLLLLkkLLk.", "kLeLLLLLLLLLLeLk", "kLLLLLkkkkLLLLLk", ".kLLeLLLLLLeLLk.", "..kLLLLeeLLLLk..", "...kkLLLLLLkk...", ".....kkkkkk.....", "................"
    ],
    gnista_1: [
      "................", ".......k........", "......kyk.......", "..k..kyyk..k....", "..kykyyyykyk....", "...kyyyyyyk.....", ".kkyywkywkyykk..", "kyyyykkykkyyyyk.",
      ".kkyyyyyyyyykk..", "...kyyoooyyk....", "..kykyyyykyk....", "..k..kyyk..k....", "......kyk.......", ".......k........", "................", "................"
    ],
    gnista_2: [
      "................", "................", "....k.....k.....", ".....k.k.k......", "...kkyyyyykk....", "..kyyyyyyyyyk...", "kkyyywkywkyyykk.", ".kyyykkykkyyyk..",
      "kkyyyyyyyyyyykk.", "..kyyyoooyyyk...", "...kkyyyyykk....", ".....k.k.k......", "....k.....k.....", "................", "................", "................"
    ],
    ramona: [
      "................", "....y..yy..y....", "....yyyyyyyy....", "....yryyyyry....", "...kkkkkkkkkk...", "...kcPcPcPcPk...", "...kpkkppkkpk...", "...kpwrpprwpk...",
      "...kpkkppkkpk...", ".k.kppppppppk.k.", "kpkkpkkkkkkpkkpk", ".k.kppppppppk.k.", "...kpkkppkkpk...", "...kpkkppkkpk...", "...kYkYkkYkYk...", "...kkkkkkkkkk..."
    ],
    ramona_kast: [
      "................", "....y..yy..y....", "....yyyyyyyy....", "....yryyyyry....", "...kkkkkkkkkk...", "...kPcPcPcPck...", "...kpkkppkkpk...", "...kprrpprrpk...",
      "...kpkkppkkpk...", "kk.kppppppppk.kk", "kpkkpkrrrrkpkkpk", "kk.kpkrrrrkpk.kk", "...kpkkkkkkpk...", "...kpkkppkkpk...", "...kYkYkkYkYk...", "...kkkkkkkkkk..."
    ],
    ramona_yr: [
      "................", "................", "....y..yy..y....", "....yyyyyyyy....", "...kkkkkkkkkk...", "...kePePePePk...", "...kpkkppkkpk...", "...kpwkppwkpk...",
      "...kpkwppkwpk...", "...kppppppppk...", "...kpppkkpppk...", "...kppkppkppk...", "...kpkkppkkpk...", "...kpkkppkkpk...", "...kYkYkkYkYk...", "...kkkkkkkkkk..."
    ],
    sparr: [
      "................", "................", "......kkkk......", ".....kwwwwk.....", ".....kwLLwk.....", ".....kwwwwk.....", "......kwwk......", "......kwwk......",
      "......kwwk......", "......kwwk......", ".....kkwwkk.....", "....kEEEEEEk....", "....kEkkkkEk....", "....kkkkkkkk....", "................", "................"
    ],
    sparr_oppen: [
      "................", "................", "................", "................", "..........kkkk..", ".........kwwwwk.", "........kwwLLwk.", ".......kwwwwkk..",
      "......kwwkk.....", ".....kwwk.......", ".....kkwkk......", "....kEEEEEEk....", "....kEkkkkEk....", "....kkkkkkkk....", "................", "................"
    ],
    stromkontakt: [
      "................", "................", "................", "...kkkkkk.......", "...kEEEEk.......", "...kEyyEkkYYYY..", "...kEEEEk.......", "...kEyyEkkYYYY..",
      "...kEEEEk.......", "...kEyyEkkYYYY..", "...kEEEEk.......", "...kkkkkk.......", "................", "................", "................", "................"
    ],
    kontakt24: [
      "...kykrkbkyk....", "...kykrkbkyk....", "...kykrkbkyk....", "..kkkkkkkkkkk...", "..kwwwwwwwwwk...", "..kwkkkkkkkwk...", "..kwkYkYkYkwk...", "..kwkkkkkkkwk...",
      "..kwkYkYkYkwk...", "..kwkkkkkkkwk...", "..kwwwwwwwwwk...", "..kTTTTTTTTTk...", "..kkkkkkkkkkk...", "....kTTTk.......", "....kkkkk.......", "................"
    ],
    datablock: [
      "................", ".kkkkkkkkkkkkkk.", ".kCCCCCCCCCCCCk.", ".kCccccccccccBk.", ".kCckkcckcckcBk.", ".kCcckcckckkcBk.", ".kCcckcckcckcBk.", ".kCckkkckkkkcBk.",
      ".kCccccccccccBk.", ".kCckkcckkcccBk.", ".kCckckcckcccBk.", ".kCckkcckkcccBk.", ".kCccccccccccBk.", ".kBBBBBBBBBBBBk.", ".kkkkkkkkkkkkkk.", "................"
    ],
    guldminne: [
      "................", "................", "................", "................", ".kkkkkkkkkkkkkk.", ".kyyyyyyyyyyyyk.", ".kykkkykkykkkyk.", ".kykwkykkykwkyk.",
      ".kykkkykkykkkyk.", ".kyyyyyyyyyyyyk.", ".kYkYkYkkYkYkYk.", ".kkkkkkkkkkkkkk.", "................", "................", "................", "................"
    ],
    pixel: [
      "................", "................", "..kkkkkkkkkkkk..", "..kLLLLLLLLLLk..", "..kLwwLLLLLLLk..", "..kLwLLLLLLLLk..", "..kLLLLLLLLLLk..", "..kLLLLLLLLLLk..",
      "..kLLLLLLLLLLk..", "..kLLLLLLLLLLk..", "..kLLLLLLLLLLk..", "..keeeeeeeeeek..", "..kkkkkkkkkkkk..", "......kEEk......", ".....kkkkkk.....", "................"
    ],
    usbport: [
      "................", "................", "................", "..kkkkkkkkkkkk..", "..kLLLLLLLLLLk..", "..kLkkkkkkkkLk..", "..kLkbbbbbbkLk..", "..kLkbbbbbbkLk..",
      "..kLkkkkkkkkLk..", "..kLkkkkkkkkLk..", "..kLLLLLLLLLLk..", "..kkkkkkkkkkkk..", "................", "................", "................", "................"
    ],
    bit: [".kk..", "kck..", ".ck..", ".ck..", "kcck."],
  };


  // Fläktar (Moderkortet) ritas med kod: fem blad som snurrar i en fyrkantig ram.
  // Bladen är cyan ("c"/"C") så att de blir gråa när fläkten saknar ström.
  function flaktFigur(vrid) {
    var ut = [];
    for (var y = 0; y < 16; y++) {
      var rad = "";
      for (var x = 0; x < 16; x++) {
        var dx = x + 0.5 - 8, dy = y + 0.5 - 8, d = Math.sqrt(dx * dx + dy * dy), a = Math.atan2(dy, dx) + vrid;
        var ch;
        if (x === 0 || y === 0 || x === 15 || y === 15) ch = "k";
        else if ((x === 2 || x === 13) && (y === 2 || y === 13)) ch = "k";
        else if (d > 7.2) ch = "E";
        else if (d > 6.4) ch = "k";
        else if (d < 1.3) ch = "L";
        else if (d < 2.4) ch = "e";
        else {
          var b = ((a % (Math.PI * 2 / 5)) + Math.PI * 2) % (Math.PI * 2 / 5);
          ch = b < 0.18 ? "C" : b < 0.62 ? "c" : "B";
        }
        rad += ch;
      }
      ut.push(rad);
    }
    return ut;
  }
  FIGURER.chassiflakt_1 = flaktFigur(0);
  FIGURER.chassiflakt_2 = flaktFigur(Math.PI * 2 / 15);
  FIGURER.chassiflakt_3 = flaktFigur(Math.PI * 4 / 15);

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
  // Häck som sjunker ner när växeln slås om (nere = låg, klippt stubbe)
  function hack(v, nere, blom, ljus) {
    grasRuta(v);
    var mork = modern ? blanda("G", "k", 0.45) : "G";
    if (nere) {
      p(mork, 1, 10, 14, 5); p("G", 2, 10, 12, 3); p("g", 2, 10, 12, 1);
      p(blom, 4, 11, 1, 1); p(blom, 10, 11, 1, 1);
      return;
    }
    p(mork, 0, 0, 16, 15); p("G", 1, 1, 14, 12); p("g", 1, 1, 14, 3);
    var r = slump(v + 213);
    for (var i = 0; i < 12; i++) p(i % 2 ? "g" : mork, 1 + ((r() * 13) | 0), 3 + ((r() * 9) | 0), 1, 1);
    for (var j = 0; j < 5; j++) { var x = 2 + ((r() * 11) | 0), y = 2 + ((r() * 9) | 0); p(blom, x, y, 2, 2); p(ljus, x, y, 1, 1); }
  }
  // Rullband: pilar som rör sig åt hållet r (0 höger, 1 ner, 2 vänster, 3 upp)
  function band(f, r) {
    if (hoppaMark) return;
    p("E", 0, 0, 16, 16); p(blanda("E", "k", 0.4), 0, 0, 16, 1); p(blanda("E", "k", 0.4), 0, 15, 16, 1);
    var steg = ((f || 0) * 2) % 8;
    for (var k = -8; k < 16; k += 8) {
      var o = k + steg;
      for (var i = 0; i < 4; i++) {
        var a = o + i, b1 = 4 + i, b2 = 11 - i;
        if (a < 0 || a > 15) continue;
        if (r === 0) { p("L", a, b1, 1, 1); p("L", a, b2, 1, 1); }
        else if (r === 2) { p("L", 15 - a, b1, 1, 1); p("L", 15 - a, b2, 1, 1); }
        else if (r === 1) { p("L", b1, a, 1, 1); p("L", b2, a, 1, 1); }
        else { p("L", b1, 15 - a, 1, 1); p("L", b2, 15 - a, 1, 1); }
      }
    }
  }
  function lov() { return modern ? [blanda("G", "k", 0.35), "G", "g", "l", blanda("l", "y", 0.35)] : null; }

  // Kretskort (Moderkortet): grön skiva med kopparbanor. Banorna slutar på samma
  // ställen i kanterna (rad 4 och 12, kolumn 3 och 11) så att de ofta möts mellan rutorna.
  function kortRuta(v) {
    if (hoppaMark) return;
    var bas = modern ? blanda("G", "B", 0.22) : "G", prick = modern ? blanda("G", "g", 0.3) : "g";
    var bana = modern ? blanda("Y", "G", 0.64) : "Y", bana2 = modern ? blanda("Y", "G", 0.8) : "G";
    p(bas, 0, 0, 16, 16);
    var r = slump(v + 301);
    for (var i = 0; i < 4; i++) p(prick, (r() * 16) | 0, (r() * 16) | 0, 1, 1);
    if (v === 0) { p(bana, 0, 4, 12, 1); p(bana, 11, 4, 1, 12); p(bana2, 0, 12, 7, 1); }
    else if (v === 1) { p(bana, 3, 0, 1, 13); p(bana, 3, 12, 13, 1); p(bana2, 11, 0, 1, 7); }
    else if (v === 2) { p(bana, 0, 12, 16, 1); p(bana, 11, 0, 1, 4); p(bana, 11, 4, 5, 1); }
    else {
      p(bana, 0, 4, 4, 1);
      for (var d = 0; d < 8; d++) p(bana, 4 + d, 4 + d, 1, 1);
      p(bana, 11, 11, 5, 1); p(bana2, 3, 13, 1, 3);
    }
    var via = [[13, 1], [6, 8], [1, 14]][v % 3];
    p(bana, via[0], via[1], 2, 2); p(blanda("k", "G", 0.4), via[0] + 1, via[1] + 1, 1, 1);
  }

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
    "1": function (v) { // jättestrå (Pyttelandet)
      grasRuta(v);
      var mork = modern ? blanda("G", "k", 0.3) : "G";
      for (var i = 0; i < 2; i++) {
        var x = 3 + i * 6 + (v & 1), top = ((v + i) % 2) * 3;
        for (var y = top; y < 16; y++) {
          var w = y < top + 3 ? 1 : 3, dx = Math.round(Math.sin((y + v * 3 + i * 5) / 5));
          p(mork, x + dx - 1, y, w + 1, 1); p("g", x + dx, y, w > 1 ? w - 1 : 1, 1);
          if (w > 1 && y % 3) p("l", x + dx, y, 1, 1);
        }
      }
    },
    "2": function (v) { // spindelnät
      grasRuta(v);
      var c = modern ? blanda("w", "L", 0.25) : "w";
      for (var i = 1; i < 15; i++) { p(c, i, i, 1, 1); p(c, 15 - i, i, 1, 1); }
      p(c, 7, 0, 1, 16); p(c, 0, 7, 16, 1);
      [3, 6].forEach(function (r) {
        for (var a = 0; a < 24; a++) { var t = a / 24 * 6.283; p("L", Math.round(7.2 + Math.cos(t) * r), Math.round(7.2 + Math.sin(t) * r), 1, 1); }
      });
    },
    "3": function (v) { // ormbunke
      grasRuta(v);
      var mork = modern ? blanda("G", "k", 0.3) : "G";
      for (var i = 0; i < 5; i++) {
        var a = -1.2 + i * 0.6 + (v & 1) * 0.15;
        for (var s = 0; s < 8; s++) {
          var x = Math.round(7.5 + Math.sin(a) * s * 0.95), y = Math.round(14 - Math.cos(a) * s * 1.2);
          p(mork, x, y, 2, 1); p(s % 2 ? "g" : "l", x, y, 1, 1);
          if (s > 1 && s % 2) { p("g", x - 1, y + 1, 1, 1); p("g", x + 2, y + 1, 1, 1); }
        }
      }
    },
    "5": function (v) { // fågelbo (platta för ägg)
      grasRuta(v);
      for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) {
        var dx = (x + 0.5 - 8) / 7.2, dy = (y + 0.5 - 9) / 5.2, d = dx * dx + dy * dy;
        if (d > 1) continue;
        p(d > 0.5 ? ((x * 3 + y * 5 + v) % 4 ? "n" : "t") : d > 0.35 ? "N" : blanda("N", "k", 0.4), x, y);
      }
      p("t", 3, 7, 3, 1); p("t", 10, 12, 3, 1); p("T", 11, 6, 2, 1);
    },
    "6": function (v) { // stenpelare – kan rasa
      grasRuta(v);
      var kant = modern ? blanda("E", "k", 0.4) : "k";
      p(kant, 3, 0, 10, 16); p("e", 4, 0, 8, 15); p("L", 4, 0, 2, 15); p("E", 10, 0, 2, 15);
      for (var y = 3; y < 13; y += 4) p(blanda("e", "E", 0.5), 4, y, 8, 1);
      p(kant, 2, 13, 12, 3); p("e", 3, 13, 10, 2);
      if (v & 1) { p("g", 4, 9, 2, 1); p("G", 5, 10, 1, 1); }
    },
    "7": function (v) { // metallgolv
      if (hoppaMark) return;
      p("e", 0, 0, 16, 16); p(blanda("e", "L", 0.4), 1, 1, 14, 14);
      p("E", 0, 15, 16, 1); p("E", 15, 0, 1, 16); p("L", 0, 0, 16, 1); p("L", 0, 0, 1, 16);
      [[3, 3], [12, 3], [3, 12], [12, 12]].forEach(function (q) { p("E", q[0], q[1], 1, 1); });
      if (v === 2) { p(blanda("c", "e", 0.4), 5, 7, 6, 2); }
    },
    "8": function (v) { // datorpanel
      p("E", 0, 0, 16, 16); p("e", 1, 1, 14, 13); p("k", 2, 2, 12, 6);
      var r = slump(v + 151);
      for (var i = 0; i < 5; i++) p(["l", "c", "r", "y"][(i + v) % 4], 3 + ((r() * 9) | 0), 3 + ((r() * 4) | 0), 2, 1);
      p("k", 2, 10, 12, 3);
      for (var j = 0; j < 4; j++) p(j % 2 ? "r" : "l", 3 + j * 3, 11, 1, 1);
      p("k", 0, 15, 16, 1);
    },
    "9": function (v) { // godisklubba
      grasRuta(v);
      var f = ["r", "P", "o", "p"][v];
      p("k", 6, 9, 4, 7); p("w", 7, 9, 2, 7); p("L", 8, 9, 1, 7);
      for (var y = 0; y < 13; y++) for (var x = 0; x < 16; x++) {
        var dx = (x + 0.5 - 8) / 6.3, dy = (y + 0.5 - 6) / 5.8, d = dx * dx + dy * dy;
        if (d > 1) continue;
        var vk = Math.atan2(dy, dx) + Math.sqrt(d) * 4;
        p(d > 0.78 ? "k" : ((Math.floor(vk * 1.3) % 2) + 2) % 2 ? f : "w", x, y);
      }
    },
    "&": function (v) { // leksakshylla
      p("n", 0, 0, 16, 16); p("N", 0, 0, 16, 1); p("N", 0, 7, 16, 2); p("N", 0, 15, 16, 1); p("t", 0, 9, 16, 1);
      var f = ["r", "b", "y", "g", "P", "c"];
      for (var i = 0; i < 3; i++) { var x = 1 + i * 5, c = f[(i + v * 2) % 6]; p("k", x, 2, 4, 5); p(c, x + 1, 3, 2, 4); }
      for (var j = 0; j < 4; j++) { var c2 = f[(j + v + 3) % 6]; p("k", 1 + j * 4, 10, 3, 5); p(c2, 2 + j * 4, 11, 1, 3); }
    },
    "<": function (v) { // parkettgolv
      if (hoppaMark) return;
      var bas = modern ? blanda("t", "n", 0.22) : "t", fog = modern ? blanda("t", "n", 0.5) : "n", ljus = modern ? blanda("t", "T", 0.3) : "T";
      p(bas, 0, 0, 16, 16);
      for (var y = 0; y < 16; y += 8) {
        var sx = (y + v * 5) % 16;
        p(fog, 0, y + 7, 16, 1); p(fog, sx, y, 1, 7); p(ljus, 0, y, 16, 1);
        p(blanda("t", "n", 0.32), (sx + 5) % 16, y + 3, 4, 1);
      }
    },
    "*": function (v) { // byggklossar
      if (!hoppaMark) RITA_RUTA["<"](v);
      var f = [["r", "R"], ["b", "B"], ["y", "Y"], ["g", "G"]];
      function kloss(x, y, c) { p("k", x, y, 7, 7); p(c[0], x + 1, y + 1, 5, 5); p(c[1], x + 1, y + 5, 5, 1); p("w", x + 2, y + 2, 1, 1); }
      kloss(1, 8, f[v % 4]); kloss(8, 8, f[(v + 1) % 4]); kloss(4, 2, f[(v + 2) % 4]);
    },
    "@": function (v) { // timmervägg
      for (var y = 0; y < 16; y += 4) {
        p("n", 0, y, 16, 4); p("t", 0, y, 16, 1); p("N", 0, y + 3, 16, 1);
        p("N", (y * 5 + v * 3) % 14 + 1, y + 1, 1, 2);
        p(blanda("t", "n", 0.5), 0, y + 1, 2, 2); p(blanda("t", "n", 0.5), 14, y + 1, 2, 2);
      }
    },
    "!": function (v) { // vägg med kugghjul
      RITA_RUTA.W(v);
      for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) {
        var dx = x + 0.5 - 8, dy = y + 0.5 - 8, d = Math.sqrt(dx * dx + dy * dy), a = Math.atan2(dy, dx);
        var tand = Math.cos(a * 8 + v) > 0.3 ? 7 : 5.6;
        if (d > tand) continue;
        p(d < 1.6 ? "k" : d < 3 ? "Y" : d > tand - 0.9 ? "k" : d > tand - 2 ? "Y" : "y", x, y);
      }
    },
    "{": function (v) { // cirkustältets vägg
      for (var x = 0; x < 16; x += 4) { p("r", x, 0, 2, 16); p("w", x + 2, 0, 2, 16); }
      p(blanda("r", "k", 0.4), 0, 14, 16, 2); p("y", 0, 0, 16, 2); p("Y", 0, 2, 16, 1);
      if (v & 1) { p("y", 7, 6, 2, 2); }
    },
    "^": function (v) { // höbal
      grasRuta(v);
      var kant = modern ? blanda("Y", "k", 0.4) : "k";
      p(kant, 1, 3, 14, 12); p("y", 2, 4, 12, 10); p("Y", 2, 11, 12, 3);
      var r = slump(v + 171);
      for (var i = 0; i < 10; i++) p(i % 2 ? "Y" : "T", 2 + ((r() * 11) | 0), 4 + ((r() * 8) | 0), 2, 1);
      p("n", 2, 7, 12, 1); p("n", 2, 10, 12, 1);
    },
    "%": function (v) { // bönranka (bro över molnen)
      if (hoppaMark) return;
      p("b", 0, 0, 16, 16);
      var r = slump(v + 181);
      for (var j = 0; j < 4; j++) p("C", (r() * 14) | 0, (r() * 14) | 0, 2, 1);
      var mork = modern ? blanda("G", "k", 0.3) : "G";
      p(mork, 0, 4, 16, 8); p("g", 0, 5, 16, 6);
      for (var x = 0; x < 16; x += 4) { p("l", x + ((v + x) % 3), 5, 2, 1); p(mork, x + 2, 6, 1, 4); }
      p("l", 3, 2, 2, 2); p("g", 4, 3, 1, 2); p("l", 11, 12, 2, 2); p("g", 11, 11, 1, 2);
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
    "y": function (v) { // snödriva (bara på vintern)
      grasRuta(v);
      klumpM(8, 9.5, 7.8, 6.2, [blanda("c", "b", 0.3), "c", "C", "w", "w"], v + 191, 0.1);
      p("w", 4, 5, 3, 1); p("w", 10, 7, 2, 1);
    },
    "l": function (v) { // lövvägg (löven faller på hösten)
      grasRuta(v);
      var mork = modern ? blanda("G", "k", 0.35) : "G";
      p(mork, 0, 1, 16, 15);
      var r = slump(v + 193);
      for (var i = 0; i < 26; i++) { var x = (r() * 15) | 0, y = 1 + ((r() * 14) | 0); p(i % 3 ? "g" : "l", x, y, 2, 2); }
      for (var j = 0; j < 3; j++) p(["P", "w", "y"][(j + v) % 3], 2 + ((r() * 11) | 0), 3 + ((r() * 10) | 0), 1, 1);
      p("N", 0, 0, 16, 1); p("n", 0, 1, 16, 1);
    },
    "å": function (v) { // kala kvistar – löven har fallit
      grasRuta(v);
      var mork = modern ? blanda("N", "k", 0.2) : "N";
      p("N", 0, 0, 16, 1); p("n", 0, 1, 16, 1);
      for (var x = 2; x < 16; x += 5) { p(mork, x, 1, 1, 6); p(mork, x - 1, 4, 1, 1); p(mork, x + 1, 3, 1, 1); }
      var r = slump(v + 197);
      for (var i = 0; i < 4; i++) p(["o", "r", "y"][i % 3], (r() * 15) | 0, 9 + ((r() * 6) | 0), 2, 1);
    },
    "p": function (v) { // näckros som bär på sommaren
      if (!hoppaMark) RITA_RUTA["~"](v, 0);
      var mork = modern ? blanda("G", "k", 0.3) : "G";
      for (var y = 2; y < 15; y++) for (var x = 1; x < 15; x++) {
        var dx = (x + 0.5 - 8) / 7, dy = (y + 0.5 - 8.5) / 6.2, d = dx * dx + dy * dy;
        if (d > 1 || (x >= 8 && x <= 9 && y < 8)) continue;
        p(d > 0.75 ? mork : d < 0.2 ? "l" : "g", x, y);
      }
      p("P", 4, 6, 2, 2); p("w", 4, 6, 1, 1); p("y", 5, 7, 1, 1);
    },
    "e": function (v) { // stort näckrosblad – sjunker en stund efter att man klivit på det
      if (!hoppaMark) RITA_RUTA["~"](v, 0);
      var mork = modern ? blanda("G", "k", 0.3) : "G";
      for (var y = 1; y < 16; y++) for (var x = 0; x < 16; x++) {
        var dx = (x + 0.5 - 8) / 7.8, dy = (y + 0.5 - 8.5) / 7.2, d = dx * dx + dy * dy;
        if (d > 1 || (x >= 7 && x <= 8 && y < 8 && d > 0.05)) continue;
        p(d > 0.8 ? mork : (x + y) % 5 === 0 ? "l" : "g", x, y);
      }
      p(mork, 4, 10, 4, 1); p(mork, 9, 5, 1, 4); p(mork, 10, 11, 3, 1);
    },
    "w": function (v, f) { // sjunket näckrosblad: bubblor i vattnet
      if (!hoppaMark) RITA_RUTA["~"](v, f);
      var b = (f || 0) % 6;
      p("C", 6, 10 - b, 2, 2); p("w", 6, 10 - b, 1, 1);
      p("C", 10, 7 - (b >> 1), 1, 1);
      p(blanda("G", "b", 0.5), 4, 12, 8, 1);
    },
    "(": function (v, f, nere) { hack(v, nere, "r", "P"); },  // häck med rosor: uppe när växeln är av
    ")": function (v, f, nere) { hack(v, nere, "b", "c"); },  // häck med blåklockor: uppe när växeln är på
    "[": function (v) { // klippt häck som aldrig flyttar sig
      grasRuta(v);
      var mork = modern ? blanda("G", "k", 0.45) : "G";
      p(mork, 0, 0, 16, 15); p("G", 1, 1, 14, 12); p("g", 1, 1, 14, 3);
      var r = slump(v + 211);
      for (var i = 0; i < 18; i++) p(i % 2 ? "g" : mork, 1 + ((r() * 13) | 0), 2 + ((r() * 10) | 0), 1, 1);
      p("l", 2, 1, 4, 1); p("l", 9, 1, 3, 1);
    },
    "→": function (v, f, bak) { band(f, bak ? 2 : 0); },
    "←": function (v, f, bak) { band(f, bak ? 0 : 2); },
    "↑": function (v, f, bak) { band(f, bak ? 1 : 3); },
    "↓": function (v, f, bak) { band(f, bak ? 3 : 1); },
    "0": function (v) { // vaxkakor (golv i bikupan)
      if (hoppaMark) return;
      p("Y", 0, 0, 16, 16);
      for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) {
        var x = c * 6 + (r % 2 ? 3 : 0) - 1, y = r * 4;
        p("y", x + 1, y + 1, 4, 3); p(blanda("y", "w", 0.4), x + 1, y + 1, 2, 1);
      }
    },
    "/": function (v) { // vägg av vax
      p(blanda("Y", "k", 0.35), 0, 0, 16, 16);
      for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) {
        var x = c * 6 + (r % 2 ? 3 : 0) - 1, y = r * 4;
        p("Y", x + 1, y + 1, 4, 3); p(blanda("Y", "k", 0.6), x + 2, y + 2, 2, 1);
      }
      p("k", 0, 15, 16, 1);
    },
    "t": function (v) { // hål
      if (hoppaMark) return;
      p("k", 0, 0, 16, 16); p(blanda("k", "N", 0.3), 1, 3, 14, 12);
      p(blanda("Y", "k", 0.4), 0, 0, 16, 2);
      if (v & 1) p(blanda("k", "N", 0.6), 5, 8, 3, 1);
    },
    "4": function (v) { // stor blomma – går att gå på
      for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) {
        var dx = x + 0.5 - 8, dy = y + 0.5 - 8, d = Math.sqrt(dx * dx + dy * dy), a = Math.atan2(dy, dx);
        var kant = 6.2 + Math.cos(a * 5 + v) * 1.6;
        if (d > kant + 0.8) continue;
        p(d > kant ? "k" : d < 2.4 ? (d < 1.2 ? "o" : "y") : d > kant - 1 ? blanda("P", "r", 0.3) : "P", x, y);
      }
    },
    ";": function (v) { // pusselbitsgolv
      if (hoppaMark) return;
      var ljus = blanda("T", "w", 0.5), mork = blanda("T", "t", 0.35), fog = blanda("t", "T", 0.4);
      var a = v & 1 ? ljus : mork, b = v & 1 ? mork : ljus;
      p(a, 0, 0, 8, 8); p(b, 8, 0, 8, 8); p(b, 0, 8, 8, 8); p(a, 8, 8, 8, 8);
      p(a, 8, 3, 2, 2); p(b, 3, 8, 2, 2); p(b, 11, 8, 2, 2); p(a, 6, 11, 2, 2);
      p(fog, 0, 7, 16, 1); p(fog, 7, 0, 1, 16);
    },
    // ---------- Moderkortet ----------
    "ä": function (v) { kortRuta(v); }, // kretskort – golvet
    "ö": function (v) { // rad av svarta kretsar med silverben (vägg)
      var kant = modern ? blanda("k", "E", 0.2) : "k", kropp = modern ? blanda("k", "E", 0.35) : "E";
      p(blanda("G", "B", 0.22), 0, 0, 16, 16);
      for (var x = 1; x < 16; x += 2) { p("L", x, 0, 1, 3); p("L", x, 13, 1, 3); }
      p(kant, 0, 2, 16, 12); p(kropp, 1, 3, 14, 10);
      p(blanda(kropp, "w", 0.12), 1, 3, 14, 1);
      p(blanda(kropp, "L", 0.35), 3, 6, 7, 1); p(blanda(kropp, "L", 0.25), 3, 8, 5, 1);
      if (v & 1) p(blanda(kropp, "L", 0.3), 3, 10, 8, 1);
      p("L", 12, 10, 1, 1);
      p("k", 0, 15, 16, 1);
    },
    "Ä": function (v) { // kondensator – en liten burk som sparar ström
      kortRuta(v);
      var f = ["B", "k", "B", "p"][v], ljus = blanda(f, "w", 0.25), kant = modern ? blanda(f, "k", 0.55) : "k";
      p(kant, 3, 3, 10, 12); p(kant, 4, 2, 8, 1); p(kant, 4, 15, 8, 1);
      p(f, 4, 6, 8, 8); p(ljus, 5, 6, 2, 8);
      p(blanda("Y", f, 0.35), 10, 6, 1, 8);
      p("L", 4, 3, 8, 3); p("w", 5, 3, 3, 1); p("e", 7, 3, 1, 3); p("e", 4, 4, 8, 1);
      p(kant, 4, 14, 8, 1);
    },
    "Å": function (v) { // kylfläns av aluminium
      kortRuta(v);
      var kant = modern ? blanda("e", "k", 0.5) : "k";
      p(kant, 1, 1, 14, 14); p("E", 2, 12, 12, 2);
      for (var x = 2; x < 14; x += 3) { p("L", x, 2, 2, 10); p("w", x, 2, 1, 6); p(blanda("e", "E", 0.4), x + 2, 2, 1, 10); }
      p(kant, 1, 14, 14, 1);
    },
    "$": function (v) { // kabelhärva – alldeles för trasslig att gå igenom
      kortRuta(v);
      var f = [["r", "y", "k"], ["b", "r", "k"], ["y", "k", "o"], ["k", "r", "y"]][v];
      for (var j = 0; j < 3; j++) {
        var ky = 3 + j * 4;
        for (var x = 0; x < 16; x++) {
          var y = ky + Math.round(Math.sin((x + v * 3 + j * 5) / 2.6) * 1.6);
          p("k", x, y - 1, 1, 4); p(f[j], x, y, 1, 2); if (f[j] !== "k") p(blanda(f[j], "w", 0.4), x, y, 1, 1);
          else p("E", x, y, 1, 1);
        }
      }
    },
    "Ö": function (v) { // minnesplats (lodrät) – här sitter ramminnena
      kortRuta(v);
      var kant = modern ? blanda("k", "E", 0.15) : "k";
      p(kant, 4, 0, 8, 16); p("E", 5, 0, 6, 16); p("k", 7, 0, 2, 16);
      for (var y = 1; y < 16; y += 2) { p("Y", 7, y, 1, 1); p("Y", 8, y + 1, 1, 1); }
      p(blanda("E", "w", 0.2), 5, 0, 1, 16);
    },
    "]": function (v) { // PCIe-plats (vågrät) – här sitter grafikkortet
      kortRuta(v);
      var kant = modern ? blanda("k", "E", 0.15) : "k";
      p(kant, 0, 4, 16, 8); p("E", 0, 5, 16, 6); p("k", 0, 7, 16, 2);
      for (var x = 1; x < 16; x += 2) { p("Y", x, 7, 1, 1); p("Y", x + 1, 8, 1, 1); }
      p(blanda("E", "w", 0.2), 0, 5, 16, 1);
      if (v === 1) { p(kant, 9, 5, 2, 6); }
    },
    "?": function (v) { // uttag på kretskortet (för 24-poliga strömkontakten)
      kortRuta(v);
      p("k", 1, 1, 14, 14); p("w", 2, 2, 12, 12); p(blanda("w", "T", 0.4), 2, 13, 12, 1);
      for (var y = 0; y < 3; y++) for (var x = 0; x < 4; x++) { p("k", 3 + x * 3, 3 + y * 3, 2, 2); p("Y", 3 + x * 3, 4 + y * 3, 1, 1); }
      p(blanda("w", "k", 0.3), 6, 12, 4, 1);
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
