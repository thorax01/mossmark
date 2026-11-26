// grafik.js – all pixelgrafik i Mossmark ritas här med kod (inga bildfiler).
//
// Färger anges med ett tecken (se BAS nedan). Figurer ("sprites") är listor
// med strängar där varje tecken är en pixel och "." är genomskinligt.
// Symmetriska figurer skrivs bara som vänstra halvan (8 tecken) och speglas.
// Marken ("rutor") ritas av små funktioner längre ner.
//
// Teman byter färgerna i efterhand, så allt (även nya figurer) får rätt tema
// automatiskt.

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
  var farger = {};
  var cache = {};

  function satTema(namn) {
    if (!TEMAN[namn]) namn = "dag";
    tema = namn;
    farger = {};
    cache = {};
    Object.keys(BAS).forEach(function (k) { farger[k] = tillHex(TEMAN[namn].gor(tillRgb(BAS[k]))); });
  }
  function farg(ch) { return farger[ch] || farger.k; }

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
  var SP_SIDA = [
    "......kkkk......", ".....kbbbbkk....", "....kbbbbbbbk...", "....kbbbnnnnk...",
    "....kbbsskssk...", "....kbbsssssk...", ".....kbossok....", "....koooooook...",
    "...kobbbbbbk....", "...kobbbbsbk....", "....kbbbbsbk....", "....kbbnnnnk....",
    "....kbbbbbbk....", ".....kNNkNNk....", ".....kNNkNNk....", ".....kkk.kkk...."
  ];
  var SIDA_BEN_2 = [".....kNNNNk.....", "......kNNk......", "......kkkk......"];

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

  var FIGURER = {
    sp_ner_1: SP_NER,
    sp_ner_2: med(SP_NER, 13, BEN_2),
    sp_upp_1: SP_UPP,
    sp_upp_2: med(SP_UPP, 13, BEN_2),
    sp_sida_1: SP_SIDA,
    sp_sida_2: med(SP_SIDA, 13, SIDA_BEN_2),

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
    bagge_1: BAGGE,
    bagge_2: med(BAGGE, 5, sym(["...kkppp", "..k.pppp", "...kpPpp", "..k.pPpp", "...kpppp", "..k.pppp"])),
    troll_1: TROLL,
    troll_2: med(TROLL, 14, sym(["..kMMk..", "..kkkk.."])),
    troll_yr: med(TROLL, 4, sym([".kGmmwkm"])),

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

    // Små figurer för listen överst (8x8)
    hjarta: [".kk.kk.", "krrkrrk", "krrrrrk", ".krrrk.", "..krk..", "...k..."],
    hjarta_halv: [".kk.kk.", "krrkEEk", "krrrEEk", ".krrEk.", "..krk..", "...k..."],
    hjarta_tom: [".kk.kk.", "kEEkEEk", "kEEEEEk", ".kEEEk.", "..kEk..", "...k..."],
    ikon_kapp: ["......kk", ".....kTk", "....knk.", "...knk..", "..knk...", ".knk....", "knk.....", "kk......"],
    ikon_nyckel: [".kkk....", "kyyyk...", "ky.yk...", "kyyykkkk", ".kkyyyyk", "...kykyk", "...kkkkk"],
    ikon_ljussten: ["...kk...", "..kCwk..", ".kcCCwk.", ".kbcCCk.", "..kbck..", "...kk..."],
    stjarna: [".y.", "yyy", ".y."]
  };

  // Ritar en figur till en egen liten canvas (sparas i cache).
  // spegel = vänd vänster/höger, byt = byt färgtecken, t.ex. {X: "c"}.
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
    for (var y = 0; y < rader.length; y++) {
      for (var x = 0; x < bred; x++) {
        var ch = rader[y][x];
        if (!ch || ch === "." || ch === " ") continue;
        if (byt && byt[ch]) ch = byt[ch];
        g.fillStyle = farg(ch);
        g.fillRect(spegel ? bred - 1 - x : x, y, 1, 1);
      }
    }
    cache[nyckel] = c;
    return c;
  }

  // ---------- Marken ----------
  function slump(fro) {
    var s = fro * 9301 + 49297;
    return function () { s = (s * 16807) % 2147483647; return (s % 10000) / 10000; };
  }

  var g; // aktuell rit-yta för rutorna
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

  function grasRuta(v) {
    p("g", 0, 0, 16, 16);
    var r = slump(v + 3);
    for (var i = 0; i < 9; i++) {
      var x = (r() * 15) | 0, y = (r() * 15) | 0;
      if (i % 3 === 0) p("G", x, y, 1, 1); else { p("l", x, y, 1, 2); }
    }
  }
  function stigRuta(v) {
    p("t", 0, 0, 16, 16);
    var r = slump(v + 11);
    for (var i = 0; i < 7; i++) {
      var x = (r() * 15) | 0, y = (r() * 15) | 0;
      p(i % 3 ? "T" : "n", x, y, i % 2 + 1, 1);
    }
  }
  function vattenRuta(v, f) {
    p("b", 0, 0, 16, 16);
    for (var i = 0; i < 4; i++) {
      var x = (i * 5 + f * 2 + v * 3) % 16, y = i * 4 + 1 + (v & 1);
      p("c", x, y, 3, 1);
      p("C", (x + 1) % 16, y, 1, 1);
    }
    var r = slump(v + 5);
    for (var j = 0; j < 4; j++) p("B", (r() * 15) | 0, (r() * 15) | 0, 2, 1);
  }

  var RITA_RUTA = {
    ".": function (v) { grasRuta(v); },
    ",": function (v) {
      grasRuta(v);
      var r = slump(v + 7), farger2 = ["P", "w", "y"];
      for (var i = 0; i < 3; i++) {
        var x = 2 + ((r() * 11) | 0), y = 2 + ((r() * 11) | 0), f = farger2[(i + v) % 3];
        p(f, x - 1, y, 1, 1); p(f, x + 1, y, 1, 1); p(f, x, y - 1, 1, 1); p(f, x, y + 1, 1, 1);
        p(f === "y" ? "o" : "y", x, y, 1, 1);
      }
    },
    ":": function (v) { stigRuta(v); },
    "S": function (v) {
      p("T", 0, 0, 16, 16);
      var r = slump(v + 2);
      for (var i = 0; i < 8; i++) p(i % 2 ? "t" : "w", (r() * 15) | 0, (r() * 15) | 0, 1, 1);
    },
    "T": function (v) {
      grasRuta(v);
      p("N", 6, 11, 4, 5); p("n", 7, 11, 2, 4);
      klump(8, 7, 7.6, 7, "G", "g", "l", "G");
      var r = slump(v + 9);
      for (var i = 0; i < 4; i++) p("l", 4 + ((r() * 7) | 0), 3 + ((r() * 6) | 0), 1, 1);
    },
    "#": function (v) {
      grasRuta(v);
      klump(8, 9, 7.6, 6.6, "E", "e", "L", "E");
      p("k", 2, 15, 12, 1);
      if (v & 1) { p("G", 3, 6, 2, 1); p("g", 4, 5, 1, 1); }
    },
    "I": function (v) {
      grasRuta(v);
      p("k", 3, 2, 10, 14); p("e", 4, 2, 8, 13); p("L", 4, 3, 2, 11); p("E", 10, 3, 2, 12);
      p("k", 4, 1, 8, 1); p("e", 5, 2, 6, 1);
      p("E", 6, 6, 3, 1); p("E", 7, 6, 1, 4);
      p("G", 4, 12, 3, 2); p("g", 5, 11, 2, 1);
    },
    "~": function (v, f) { vattenRuta(v, f); },
    "n": function (v, f) {
      vattenRuta(v, f);
      klump(8, 9, 6, 4.5, "G", "g", "l", null);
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
      klump(8, 9, 7, 6.5, "G", "g", "l", "G");
      p("G", 5, 9, 1, 1); p("G", 10, 7, 1, 1); p("G", 8, 12, 1, 1);
      if (v & 1) { p("r", 6, 6, 1, 1); p("r", 10, 11, 1, 1); }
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
      p("k", 6, 9, 4, 7); p("n", 7, 9, 2, 6);
      p("k", 1, 2, 14, 9); p("t", 2, 3, 12, 7); p("T", 2, 3, 12, 1);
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
      p("E", 0, 0, 16, 16);
      p("e", 1, 1, 6, 6); p("e", 9, 9, 6, 6);
      p("v", 9, 1, 6, 6); p("v", 1, 9, 6, 6);
      if (v === 3) p("L", 2, 2, 1, 1);
    },
    "X": function (v) {
      RITA_RUTA.P(v);
      p("k", 3, 0, 10, 16); p("L", 4, 0, 8, 15); p("e", 7, 0, 3, 15); p("E", 10, 0, 2, 15);
      p("w", 5, 0, 1, 15); p("k", 2, 13, 12, 3); p("e", 3, 13, 10, 2);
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

  // Ger en färdig 16x16-ruta. v = variant (0–3), f = animationsbild, oppen = för grind/dörr.
  function ruta(ch, v, f, oppen) {
    var nyckel = "ruta|" + ch + v + (f || 0) + (oppen ? "o" : "");
    if (cache[nyckel]) return cache[nyckel];
    var c = document.createElement("canvas");
    c.width = 16; c.height = 16;
    g = c.getContext("2d");
    (RITA_RUTA[ch] || RITA_RUTA["."])(v, f || 0, oppen);
    cache[nyckel] = c;
    return c;
  }

  satTema("dag");

  return {
    TEMAN: TEMAN,
    FIGURER: FIGURER,
    RITA_RUTA: RITA_RUTA,
    satTema: satTema,
    tema: function () { return tema; },
    farg: farg,
    figur: figur,
    ruta: ruta
  };
})();
