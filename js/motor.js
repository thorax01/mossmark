// motor.js – spelets hjärta: rörelse, kollisioner, rum, dialoger, strid och sparning.
// Världarna (kartor, figurer, texter) ligger i mappen varldar/.

(function () {
  "use strict";

  var RUTA = 16, KOL = 16, RAD = 11, HUD = 16, BRED = 256, SPELH = 176;
  var FART = 1.25;
  var RIKT = { upp: [0, -1], ner: [0, 1], vanster: [-1, 0], hoger: [1, 0] };
  var SPARNYCKEL = "mossmark-spar-v1";
  var INSTNYCKEL = "mossmark-installningar";

  // Rutor man inte kan gå igenom. "G" (grind) och "L" (låst dörr) avgörs av flaggor.
  var FAST = { "T": 1, "#": 1, "I": 1, "~": 1, "n": 1, "b": 1, "s": 1, "H": 1, "R": 1, "d": 1, "W": 1, "X": 1, "D": 1, "M": 1, "V": 1, "Y": 1, "q": 1, "K": 1, "Z": 1, "F": 1, "C": 1, "j": 1, "c": 1, "k": 1, "N": 1, "U": 1, "J": 1, "E": 1, "f": 1, "x": 1, "r": 1, "g": 1, "1": 1, "2": 1, "3": 1, "6": 1, "8": 1, "9": 1, "&": 1, "*": 1, "@": 1, "!": 1, "{": 1, "^": 1, "y": 1, "l": 1, "w": 1, "/": 1, "t": 1, "[": 1, "ö": 1, "Ä": 1, "Å": 1, "$": 1 };

  // Saker man kan få. figur = hur den ser ut när man håller upp den.
  var SAKER = {
    kapp: { namn: "Ylvas käpp", figur: "kapp" },
    nyckel: { namn: "en nyckel", figur: "nyckel" },
    ljussten: { namn: "Ljusstenen", figur: "ljussten" },
    hjarta: { namn: "en hjärtbehållare", figur: "hjarta_stor" },
    lykta: { namn: "en lykta", figur: "lykta" },
    skarva: { namn: "en månskärva", figur: "manskarva" },
    manljus: { namn: "Månljuset", figur: "manljus" },
    brev: { namn: "Ylvas brev", figur: "brev" },
    stovlar: { namn: "vadarstövlar", figur: "stovlar" },
    spo: { namn: "Bos fiskespö", figur: "spo" },
    klapp: { namn: "klockkläppen", figur: "klapp" },
    brod: { namn: "en limpa", figur: "brod" },
    solros: { namn: "en solros", figur: "solros" },
    solsten: { namn: "Solstenen", figur: "solsten" },
    regnbagssten: { namn: "Regnbågsstenen", figur: "regnbagssten" },
    kalldroppe: { namn: "Källdroppen", figur: "kalldroppe" },
    rubin: { namn: "Kleopatras rubin", figur: "rubin" },
    norrsken: { namn: "Norrskenskristallen", figur: "norrsken" },
    ackord_a: { namn: "A-ackordet", figur: "ackord" },
    ackord_d: { namn: "D-ackordet", figur: "ackord" },
    ackord_e: { namn: "E-ackordet", figur: "ackord" },
    strake: { namn: "Cellons stråke", figur: "strake" },
    flaskor: { namn: "tomma flaskor", figur: "flaska" },
    syror: { namn: "syraflaskor", figur: "syraflaska" },
    treudd: { namn: "Neptuns treudd", figur: "treudd" },
    kikare: { namn: "Kapten Krokigs kikare", figur: "kikare" },
    trollstav: { namn: "Trollkarlens stav", figur: "trollstav" },
    spoklykta: { namn: "Spöklyktan", figur: "spoklykta" },
    guldagg: { namn: "Guldägget", figur: "guldagg" },
    guldpenna: { namn: "Den gyllene pennan", figur: "guldpenna" },
    stjarnkarta: { namn: "Stjärnkartan", figur: "stjarnkarta" },
    guldharpa: { namn: "Guldharpan", figur: "guldharpa" },
    drakfjall: { namn: "Drakfjället", figur: "drakfjall" },
    vinterkrona: { namn: "Vinterkronan", figur: "vinterkrona" },
    kulram: { namn: "Den gyllene kulramen", figur: "kulram" },
    skiftnyckel: { namn: "Guldskiftnyckeln", figur: "skiftnyckel" },
    guldnackros: { namn: "Guldnäckrosen", figur: "guldnackros" },
    pensel: { namn: "Regnbågspenseln", figur: "pensel" },
    frimarke: { namn: "Guldfrimärket", figur: "frimarke" },
    guldpussel: { namn: "Den gyllene pusselbiten", figur: "guldpussel" },
    honungsburk: { namn: "Honungsburken", figur: "honungsburk" },
    vindros: { namn: "Vindrosen", figur: "vindros" },
    guldsax: { namn: "Den gyllene saxen", figur: "guldsax" },
    guldminne: { namn: "Det gyllene minnet", figur: "guldminne" },
    silkesnystan: { namn: "Spindeldrottningens silke", figur: "silkesnystan" },
    jaguaroga: { namn: "Jaguarens smaragd", figur: "jaguaroga" },
    trex_tand: { namn: "Tyrannus mjölktand", figur: "trex_tand" },
    stjarnkristall: { namn: "Zirkonias stjärnkristall", figur: "stjarnkristall" },
    guldklubba: { namn: "Den gyllene klubban", figur: "guldklubba" },
    speldosa: { namn: "Speldosan", figur: "speldosa" },
    vikingahjalm: { namn: "Vikingahjälmen", figur: "vikingahjalm" },
    fickur: { namn: "Urverkets fickur", figur: "fickur" },
    slangbella: { namn: "en slangbella", figur: "slangbella" },
    knapp: { namn: "en glänsande knapp", figur: "knapp" },
    fjader: { namn: "en uggelfjäder", figur: "fjader" },
    notblad: { namn: "ett notblad", figur: "notblad" },
    iskristall: { namn: "en iskristall", figur: "iskristall" },
    parla: { namn: "en pärla", figur: "parla" },
    mantel: { namn: "Ylvas mantel", figur: "mantel" },
    bomber: { namn: "bomber", figur: "bomb" },
    eldsten: { namn: "eldstenar", figur: "eldsten" },
    issten: { namn: "isstenar", figur: "issten" },
    bumerang: { namn: "en bumerang", figur: "bumerang_1" },
    djupnyckel: { namn: "Djupnyckeln", figur: "nyckel" },
    guldkapp: { namn: "Guldkäppen", figur: "guldkapp" },
    fackla: { namn: "en fackla", figur: "handfackla" },
    flojt: { namn: "Vindflöjten", figur: "flojt" },
    ring: { namn: "Linneas ring", figur: "ring" },
    sandaler: { namn: "vindsandaler", figur: "ikon_sandaler" },
    skatt: { namn: "en skatt", figur: "skatt" }
  };
  // Saker som kan läggas på B-knappen, i den ordning man bläddrar
  var BSAKER = ["slangbella", "fackla", "eldsten", "issten", "bumerang", "bomber", "flojt", "flaskor", "syror"];
  var MAXHJ = 40;          // högst 20 hjärtan
  var MONSTER_PER_HJ = 10; // var tionde besegrat monster ger ett hjärta till
  var KLANGFARG = { bla: "c", gron: "l", guld: "y" };
  var KLANGLJUS = { bla: "120,200,255", gron: "150,230,120", guld: "255,220,110" };

  var duk = document.getElementById("duk");
  var ctx = duk.getContext("2d");
  function nyDuk(b, h) { var c = document.createElement("canvas"); c.width = b; c.height = h; return c; }
  var bildGammal = nyDuk(BRED, SPELH), bildNy = nyDuk(BRED, SPELH);

  // Upplösning: i modern stil ritas allt med SK skärmpixlar per spelpixel, så
  // att ljus och rörelser blir mjuka medan pixelkonsten förblir skarp.
  var SK = 1, MODERN = true;
  function R(v) { return Math.round(v * SK) / SK; }

  var S = {
    lage: "titel", tid: 0,
    varldId: null, varld: null, rumId: null, rum: null,
    karta: null, ent: [], partiklar: [], flugor: [], timers: [],
    flaggor: {}, saker: { nycklar: 0 }, hjartan: 6, max: 6,
    sp: null, skak: 0, byte: null, dialog: null, klangFoljd: [],
    ingang: null, sett: {}, tonaIn: 0, fest: null, foreMeny: null,
    poang: 0, dodade: 0, texter: [], ringar: [], prassel: {}, besokt: {}, vaxel: false, skott: [], revansch: null, rekord: {}, hskott: [], nyHemlis: null,
    bum: null, bomb: null, fskott: [], smallar: [], utmaning: null, rusning: null, bSak: null, ngPlus: 0
  };

  var inst = { tema: "dag", lage: "auto", musik: true, ljud: true, stil: "modern" };
  try { Object.assign(inst, JSON.parse(localStorage.getItem(INSTNYCKEL) || "{}")); } catch (e) { /* tomt */ }
  function sparaInst() { try { localStorage.setItem(INSTNYCKEL, JSON.stringify(inst)); } catch (e) { /* tomt */ } }

  // ---------- Hjälpfunktioner ----------
  function klamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function overlapp(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
  function har(n) { return !!(S.flaggor[n] || S.saker[n]); }
  function villkor(d) {
    if (!d) return true;
    if (d.omAlla && !d.omAlla.every(har)) return false;
    if (d.om && !har(d.om)) return false;
    if (d.inte && har(d.inte)) return false;
    return true;
  }
  function satt(n) { if (n) { S.flaggor[n] = true; spara(); } }
  function efter(bilder, f) { S.timers.push({ t: bilder, f: f }); }
  function slumpRikt() { return ["upp", "ner", "vanster", "hoger"][(Math.random() * 4) | 0]; }

  // ---------- Inmatning ----------
  var K = { tangenter: [], dpad: null, pad: null, a: false, b: false };
  var TANGENT = {
    ArrowUp: "upp", ArrowDown: "ner", ArrowLeft: "vanster", ArrowRight: "hoger",
    w: "upp", s: "ner", a: "vanster", d: "hoger", W: "upp", S: "ner", A: "vanster", D: "hoger"
  };
  function riktningNu() {
    if (K.dpad) return K.dpad;
    if (K.pad) return K.pad;
    return K.tangenter.length ? K.tangenter[K.tangenter.length - 1] : null;
  }
  function handling() { if (K.a) { K.a = false; return true; } return false; }

  document.addEventListener("keydown", function (e) {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return; // man skriver ett namn eller en kod
    if (e.target && e.target.tagName === "BUTTON" && (e.key === " " || e.key === "Enter") && (S.lage === "meny" || S.lage === "titel" || S.lage === "saker" || S.lage === "resa" || S.lage === "kemi" || S.lage === "matte" || S.lage === "monster" || S.lage === "akademi")) return;
    var r = TANGENT[e.key];
    if (r) {
      e.preventDefault();
      if (K.tangenter.indexOf(r) < 0) K.tangenter.push(r);
      return;
    }
    if (e.key === " " || e.key === "Enter" || e.key === "j" || e.key === "J" || e.key === "z" || e.key === "Z" || e.key === "k" || e.key === "K") {
      e.preventDefault();
      Ljud.starta();
      if (!e.repeat && S.lage !== "meny" && S.lage !== "titel") K.a = true;
      return;
    }
    if (e.key === "x" || e.key === "X" || e.key === "l" || e.key === "L" || e.key === "c" || e.key === "C") {
      e.preventDefault(); Ljud.starta();
      if (!e.repeat && (S.lage === "spel" || S.lage === "dialog")) K.b = true;
      return;
    }
    if (e.key === "Escape" && S.lage === "saker") { e.preventDefault(); stangSaker(); return; }
    if (e.key === "Escape" || e.key === "m" || e.key === "M") { e.preventDefault(); vaxlaMeny(); }
    if (e.key === "i" || e.key === "I" || e.key === "Tab") { e.preventDefault(); vaxlaSaker(); }
    if ((e.key === "v" || e.key === "V") && S.lage === "spel") { e.preventDefault(); bytB(); }
    if (e.key === "Escape" && S.lage === "resa") { stangResa(); }
    if (e.key === "Escape" && S.lage === "kemi") { Kemi.stang(); }
    if (e.key === "Escape" && S.lage === "matte") { Matte.stang(); }
    if (e.key === "Escape" && S.lage === "monster") { Monster.stang(); }
    if (e.key === "Escape" && S.lage === "akademi") { Akademi.stang(); }
  });
  document.addEventListener("keyup", function (e) {
    var r = TANGENT[e.key];
    if (r) { var i = K.tangenter.indexOf(r); if (i >= 0) K.tangenter.splice(i, 1); }
  });
  window.addEventListener("blur", function () { K.tangenter = []; K.dpad = null; });

  var dpad = document.getElementById("dpad");
  var dpadId = null;
  function dpadRikt(e) {
    var r = dpad.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    var dod = r.width * 0.12;
    if (Math.abs(dx) < dod && Math.abs(dy) < dod) return null;
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? "hoger" : "vanster";
    return dy > 0 ? "ner" : "upp";
  }
  function visaDpad() {
    ["upp", "ner", "vanster", "hoger"].forEach(function (r) { dpad.classList.toggle("tryck-" + r, K.dpad === r); });
  }
  dpad.addEventListener("pointerdown", function (e) {
    e.preventDefault(); Ljud.starta();
    dpadId = e.pointerId; dpad.setPointerCapture(e.pointerId);
    K.dpad = dpadRikt(e); visaDpad();
  });
  dpad.addEventListener("pointermove", function (e) { if (e.pointerId === dpadId) { K.dpad = dpadRikt(e); visaDpad(); } });
  function dpadSlapp(e) { if (e.pointerId === dpadId) { dpadId = null; K.dpad = null; visaDpad(); } }
  dpad.addEventListener("pointerup", dpadSlapp);
  dpad.addEventListener("pointercancel", dpadSlapp);

  var knappA = document.getElementById("knappA");
  knappA.addEventListener("pointerdown", function (e) {
    e.preventDefault(); Ljud.starta();
    knappA.classList.add("tryckt");
    if (S.lage !== "meny" && S.lage !== "titel") K.a = true;
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (h) {
    knappA.addEventListener(h, function () { knappA.classList.remove("tryckt"); });
  });
  var knappB = document.getElementById("knappB");
  knappB.addEventListener("pointerdown", function (e) {
    e.preventDefault(); Ljud.starta();
    knappB.classList.add("tryckt");
    if (S.lage === "spel") K.b = true;
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (h) {
    knappB.addEventListener(h, function () { knappB.classList.remove("tryckt"); });
  });
  document.getElementById("dialog").addEventListener("pointerdown", function (e) { e.preventDefault(); K.a = true; });

  // En meny kan öppnas medan fingret ligger på A-knappen. När fingret lyfts skulle det räknas
  // som ett tryck på den menyknapp som råkar hamna under det. Därför gäller ett tryck i en
  // meny bara om fingret också sattes ner på samma knapp, och inte precis när menyn öppnades.
  var nerKnapp = null, spokTill = 0;
  document.addEventListener("pointerdown", function (e) {
    var k = e.target && e.target.closest ? e.target.closest("button") : null;
    nerKnapp = performance.now() < spokTill ? null : k;
  }, true);
  document.addEventListener("click", function (e) {
    if (!e.detail) return; // tangentbord och handkontroll
    var k = e.target && e.target.closest ? e.target.closest(".tacke button") : null;
    if (k && k !== nerKnapp) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // ---------- Världar och rum ----------
  function valjVarld(id) {
    S.varldId = id;
    S.varld = VARLDAR[id];
    uppdateraVarldsfarger();
    if (!S.varld._plats) {
      S.varld._plats = {};
      Object.keys(S.varld.rum).forEach(function (rid) {
        var r = S.varld.rum[rid];
        if (r.plats) S.varld._plats[r.plats.join(",")] = rid;
      });
    }
  }

  function uppdateraVarldsfarger() {
    var v = S.varld, tand = v.flugFlagga && har(v.flugFlagga);
    var af = v.arstidFarger && v.arstidFarger[arstid()];
    Grafik.satVarldsfarger(af ? Object.assign({}, v.farger, af) : tand && v.fargerTand ? v.fargerTand : v.farger);
    if (typeof kartBild !== "undefined") kartBild.nyckel = "";
  }

  function rumHash(id) { var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) & 255; return h; }

  function laddaRum(id) {
    var r = S.varld.rum[id];
    S.rumId = id; S.rum = r; S.hash = rumHash(id);
    S.karta = r.karta.map(function (rad) {
      while (rad.length < KOL) rad += "T";
      return rad.split("");
    });
    S.ent = (r.saker || []).map(skapaEntitet);
    (r.saker || []).forEach(function (d) { if (d.typ === "fro" && har(d.flagga)) (d.rutor || []).forEach(function (q) { S.karta[q[1]][q[0]] = d.till || "%"; }); });
    if (r.platta && har(r.platta)) {
      // Gåtan är redan löst: lägg stenarna på plattorna
      var pl = allaRutor(r.plattTecken || "_"), st = S.ent.filter(function (e) { return e.typ === "sten"; });
      pl.forEach(function (q, i) { var s = st[i]; if (s) { s.tx = q[0]; s.ty = q[1]; s.x = q[0] * RUTA; s.y = q[1] * RUTA; } });
    }
    S.kartVer = 0;
    S.vaxel = false;
    S.skott = [];
    S.revansch = null;
    S.bum = null; S.bomb = null; S.fskott = []; S.smallar = []; S.utmaning = null; S.rusning = null; S.hskott = [];
    S.tidStopp = 0;
    S.sjunk = {};
    S.summor = r.summor ? r.summor.map(function (g) { return { rutor: g.rutor, summa: g.summa }; }) : null;
    S.harBand = r.karta.some(function (rad) { return /[→←↑↓]/.test(rad); });
    S.harRor = (r.saker || []).some(function (d) { return d.typ === "kalla"; });
    if (S.varld.arstider) tillampaArstid(true);
    for (var hy = 0; hy < RAD; hy++) for (var hx = 0; hx < KOL; hx++) {
      var hc = S.karta[hy][hx];
      if ((hc === "q" || hc === "K" || hc === "j" || hc === "N") && har(hemlisFlagga(hx, hy))) S.karta[hy][hx] = "Q";
      if (hc === "Z" && har(hemlisFlagga(hx, hy))) S.karta[hy][hx] = r.golv || S.varld.golv || ".";
    }
    if (S.lage !== "titel") {
      S.besokt = S.besokt || {};
      if (!S.besokt[S.varldId + "|" + id] && (S.varld.hemligheter || []).some(function (h) { return h.rum === id; })) S.nyHemlis = id;
      S.besokt[S.varldId + "|" + id] = 1;
    }
    S.harVatten = r.karta.some(function (rad) { return /[~nvFpew]/.test(rad); }) || S.harBand;
    S.ljusRutor = [];
    S.vattenRutor = [];
    S.ringar = [];
    S.prassel = {};
    S.texter = [];
    for (var ty = 0; ty < RAD; ty++) {
      for (var tx = 0; tx < KOL; tx++) {
        var ch = S.karta[ty][tx];
        if (ch === "~") S.vattenRutor.push([tx, ty]);
        if (ch === "F") S.ljusRutor.push({ x: tx * RUTA + 8, y: ty * RUTA + 8, r: 26, farg: "255,120,40", styrka: 0.7, glod: 0.25 });
        if (ch === "C") S.ljusRutor.push({ x: tx * RUTA + 8, y: ty * RUTA + 8, r: 22, farg: "120,220,255", styrka: 0.6, glod: 0.3 });
        if (ch === "m" || ch === "z") S.ljusRutor.push({ x: tx * RUTA + 8, y: ty * RUTA + 9, r: 24, farg: "110,230,220", styrka: 0.75, glod: 0.3 });
        else if (r.inne && (ch === "Q" || ch === "O")) S.ljusRutor.push({ x: tx * RUTA + 8, y: ty * RUTA + 14, r: 30, farg: "190,200,255", styrka: 0.55, glod: 0.12 });
      }
    }
    S.klangFoljd = [];
    S.partiklar = [];
    S.timers = [];
    skapaFlugor();
    Ljud.musik(r.musik || S.varld.musik || "lugn");
  }

  function hemlisFlagga(tx, ty) { return "hemlis_" + S.varldId + "_" + S.rumId + "_" + tx + "_" + ty; }
  // En dold grottöppning blir synlig (busken röjd eller klippan sprängd)
  function oppnaHemlis(tx, ty) {
    S.karta[ty][tx] = "Q";
    S.kartVer++;
    satt(hemlisFlagga(tx, ty));
    Ljud.hemlis();
    poang(100, tx * RUTA + 8, ty * RUTA);
    poff(tx * RUTA + 8, ty * RUTA + 8, ["y", "w", "e"], 16);
    S.skak = 6;
  }

  function allaRutor(ch) {
    var ut = [];
    for (var y = 0; y < RAD; y++) for (var x = 0; x < KOL; x++) if (S.karta[y][x] === ch) ut.push([x, y]);
    return ut;
  }

  function granne(r) {
    if (S.rum.utgangar && S.rum.utgangar[r]) return S.rum.utgangar[r];
    if (!S.rum.plats) return null;
    var d = RIKT[r];
    return S.varld._plats[(S.rum.plats[0] + d[0]) + "," + (S.rum.plats[1] + d[1])] || null;
  }

  function skapaFlugor() {
    S.flugor = [];
    if (S.rum.inne) return;
    if (!S.rum.flugor && !(S.varld.flugFlagga && har(S.varld.flugFlagga))) return;
    for (var i = 0; i < 10; i++) {
      S.flugor.push({ x: Math.random() * BRED, y: Math.random() * SPELH, fas: Math.random() * 6.28, fart: 0.3 + Math.random() * 0.4 });
    }
  }

  // ---------- Entiteter (figurer och saker i rummet) ----------
  function skapaEntitet(def) {
    var e = { def: def, typ: def.typ, x: def.x * RUTA, y: def.y * RUTA, t: 0, fast: false, borta: false, gang: 0 };
    switch (def.typ) {
      case "npc": case "kista": case "piedestal": case "portal": e.fast = true; break;
      case "sten": e.fast = true; e.tx = def.x; e.ty = def.y; break;
      case "klangsten": e.fast = true; e.glod = 0; break;
      case "bagge": e.rikt = slumpRikt(); e.t = (Math.random() * 80) | 0; break;
      case "krabba": e.rikt = Math.random() < 0.5 ? "hoger" : "vanster"; e.t = (Math.random() * 80) | 0; break;
      case "spak": e.fast = true; break;
      case "dekor": e.fast = !def.genom; break;
      case "spegel": e.fast = true; e.rikt = def.rikt || "/"; break;
      case "solstrale": e.fast = true; e.pts = []; break;
      case "ljusmal": e.fast = true; e.glod = 0; break;
      case "skeppsklocka": e.fast = true; e.ring = 0; break;
      case "tidsspak": e.fast = true; e.ladd = 0; break;
      case "kanon": e.fast = true; e.svep = def.svep || [4, 5, 6, 7, 0]; e.si = (def.si || 0) % e.svep.length; e.sdir = 1; e.r = e.svep[e.si]; e.svt = 0; e.vila = 0; break;
      case "fro": e.fast = true; break;
      case "flakt": e.fast = true; e.rikt = def.rikt || "hoger"; e.strom = []; break;
      case "arstidsspak": case "farghink": case "pollenblomma": case "honungskruka": case "kalla": case "rormal": case "talskylt": case "sparr": e.fast = true; e.vila = 0; break;
      case "fargport": e.fast = true; if (har(def.flagga)) e.borta = true; break;
      case "pil": e.rikt = def.rikt || "hoger"; break;
      case "ror": e.rot = def.rot || 0; break;
      case "robot": e.rikt = def.rikt || "hoger"; e.tx = def.x; e.ty = def.y; e.gar = false; e.hem = { x: def.x, y: def.y, rikt: e.rikt }; break;
      case "ballong": e.fast = true; e.hem = { x: e.x, y: e.y }; e.flyg = null; break;
      case "mal": e.fast = true; e.traffad = !!(S.rum.malen && har(S.rum.malen.flagga)); e.kvar = 0; break;
      case "ekosten": case "utmaning": case "rusning": case "brunn": case "tavla": e.fast = true; break;
      case "guld": if (def.flagga && har(def.flagga)) e.borta = true; break;
      case "slutboss": e.hp = def.hp || 6; e.fas = "halsar"; e.t = 0; e.alfa = 0; break;
      case "haxa": e.hp = def.hp || 5; e.tillstand = "halsar"; e.t = 0; e.alfa = 0; e.basY = e.y; e.plats = -1; break;
      case "orn": e.hp = def.hp || 4; e.tillstand = "halsar"; e.alfa = 0; e.vx = 0; e.hojd = 30; e.pinne = 0; break;
      case "troll": e.hp = def.hp || 3; e.tillstand = "halsar"; e.rx = 0; e.ry = 0; break;
      case "fackla":
        e.fast = true; e.kvar = 0;
        e.tand = !!def.tand || !!(def.tandOm && har(def.tandOm)) || !!(S.rum.facklor && S.rum.facklor.flagga && har(S.rum.facklor.flagga));
        break;
      case "fladdermus": e.t = (Math.random() * 170) | 0; e.fas = Math.random() * 6.28; e.vx = 0; break;
      case "skugga": e.hp = def.hp || 3; e.tillstand = "halsar"; e.alfa = 0; e.vx = 0; break;
      case "blomma": if (har(def.flagga)) e.borta = true; break;
    }
    return e;
  }
  function ruta(e) {
    switch (e.typ) {
      case "sten": return { x: e.x + 1, y: e.y + 1, w: 14, h: 14 };
      case "troll": return { x: e.x + 4, y: e.y + 12, w: 24, h: 19 };
      case "bagge": case "krabba": return { x: e.x + 3, y: e.y + 5, w: 10, h: 9 };
      case "fackla": return { x: e.x + 4, y: e.y + 8, w: 8, h: 8 };
      case "fladdermus": return { x: e.x + 3, y: e.y + 4, w: 10, h: 8 };
      case "skugga": return { x: e.x + 7, y: e.y + 6, w: 18, h: 22 };
      case "orn": return { x: e.x + 6, y: e.y + 8 - e.hojd, w: 20, h: e.tillstand === "sitt" ? 34 : 16 }; // sittande: räcker ner över klippan
      case "mal": return { x: e.x, y: e.y, w: 16, h: 16 };
      case "slutboss": return { x: e.x + 6, y: e.y + 6, w: 20, h: 20 };
      case "haxa": case "kopia": return { x: e.x + 8, y: e.y + 6, w: 16, h: 22 };
      case "tavla": return { x: e.x - 6, y: e.y + 2, w: 28, h: 14 };
      case "sak": case "hjartdroppe": case "blomma": case "guld": return { x: e.x + 3, y: e.y + 3, w: 10, h: 10 };
      case "npc": case "dekor": if (e.def.stor) return { x: e.x + 4, y: e.y + 14, w: 24, h: 17 }; return { x: e.x + 1, y: e.y + 3, w: 14, h: 13 };
      default: return { x: e.x + 1, y: e.y + 3, w: 14, h: 13 };
    }
  }
  function synlig(e) {
    if (e.borta || !villkor(e.def)) return false;
    // Gömda saker syns först när busken/gräset är borta eller stenen är flyttad
    if (e.def.gomd) {
      var tx = Math.round(e.x / RUTA), ty = Math.round(e.y / RUTA), ch = S.karta[ty] && S.karta[ty][tx];
      if (ch === "b" || ch === "h" || ch === "N") return false;
      for (var i = 0; i < S.ent.length; i++) { var s = S.ent[i]; if (s.typ === "sten" && s.tx === tx && s.ty === ty) return false; }
    }
    return true;
  }
  function gomdVid(tx, ty) {
    return S.ent.some(function (e) { return e.def.gomd && !e.borta && villkor(e.def) && Math.round(e.x / RUTA) === tx && Math.round(e.y / RUTA) === ty; });
  }

  // ---------- Poäng ----------
  function poang(n, x, y) {
    S.poang = (S.poang || 0) + n;
    if (x != null) S.texter.push({ x: x, y: y, txt: "+" + n, liv: 50 });
  }
  function monsterBesegrat(e, p) {
    S.dodade = (S.dodade || 0) + 1;
    if (S.utmaning && e.def.utm) S.utmaning.dodade++;
    vibrera(25);
    poang(p, e.x + 8, e.y);
    if (S.dodade % MONSTER_PER_HJ === 0) {
      if (S.max < MAXHJ) {
        S.max += 2; S.hjartan = S.max;
        Ljud.plock();
        poff(S.sp.x + 8, S.sp.y + 6, ["r", "P", "w"], 14);
        visaOmrade("Ett hjärta till! " + S.dodade + " monster besegrade", 3200);
      } else poang(100, S.sp.x + 8, S.sp.y - 4);
    }
    spara();
  }
  function allaBlommor() {
    var ut = [];
    Object.keys(VARLDAR).forEach(function (vid) {
      var v = VARLDAR[vid];
      Object.keys(v.rum).forEach(function (rid) { (v.rum[rid].saker || []).forEach(function (d) { if (d.typ === "blomma") ut.push(d.flagga); }); });
    });
    return ut;
  }
  function blommorHittade() { return allaBlommor().filter(function (f) { return har(f); }).length; }

  // ---------- Kollisioner ----------
  function rutaVid(tx, ty) { return S.karta[klamp(ty, 0, RAD - 1)][klamp(tx, 0, KOL - 1)]; }
  // "grind" kan vara en flagga eller en lista med flaggor som alla måste vara satta
  function grindOppen() { var g = S.rum.grind; return Array.isArray(g) ? g.every(har) : har(g); }
  function lasOppet() { return !!(S.rum.las && har(S.rum.las.flagga)); }
  function arFast(ch) {
    if (ch === "G") return !grindOppen();
    if (ch === "L") return !lasOppet();
    if (ch === "v") return !S.saker.stovlar;
    if (ch === "A" || ch === "B" || ch === "(" || ch === ")") return !rutOppen(ch);
    return !!FAST[ch];
  }
  function rutKrock(b) {
    var x0 = Math.floor(b.x / RUTA), x1 = Math.floor((b.x + b.w - 0.01) / RUTA);
    var y0 = Math.floor(b.y / RUTA), y1 = Math.floor((b.y + b.h - 0.01) / RUTA);
    for (var ty = y0; ty <= y1; ty++) for (var tx = x0; tx <= x1; tx++) if (arFast(rutaVid(tx, ty))) return true;
    return false;
  }
  function entKrock(b, utom) {
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if (e !== utom && e.fast && synlig(e) && overlapp(b, ruta(e))) return e;
    }
    return null;
  }
  function inomRummet(b) { return b.x >= 0 && b.y >= 0 && b.x + b.w <= BRED && b.y + b.h <= SPELH; }

  // ---------- Spelaren ----------
  function nySpelare(x, y, r) {
    return { x: x * RUTA, y: y * RUTA, riktning: r || "ner", gang: 0, slag: 0, osarbar: 0, knuff: 0, kvx: 0, kvy: 0, putt: 0, traffade: [], haller: null };
  }
  function spRuta(p, x, y) { return { x: (x === undefined ? p.x : x) + 3, y: (y === undefined ? p.y : y) + 8, w: 10, h: 7 }; }
  function fri(b) { return !rutKrock(b) && !entKrock(b); }

  // Hjälper spelaren runt hörn: om man nästan träffar en öppning knuffas man in i den.
  function glid(p, axel, dx, dy) {
    var v = axel === "y" ? p.y : p.x;
    var mal = Math.round(v / 8) * 8;
    if (Math.abs(mal - v) < 0.01 || Math.abs(mal - v) > 7) return;
    var tx = axel === "x" ? mal : p.x, ty = axel === "y" ? mal : p.y;
    if (!fri(spRuta(p, tx + dx * 2, ty + dy * 2))) return;
    var steg = klamp(mal - v, -1, 1);
    var nx = axel === "x" ? p.x + steg : p.x, ny = axel === "y" ? p.y + steg : p.y;
    if (fri(spRuta(p, nx, ny))) { p.x = nx; p.y = ny; }
  }

  function flyttaSpelare(dx, dy, hjalp) {
    var p = S.sp, rorde = false;
    if (dx) {
      if (fri(spRuta(p, p.x + dx, p.y))) { p.x += dx; rorde = true; } else if (hjalp) glid(p, "y", Math.sign(dx), 0);
    }
    if (dy) {
      if (fri(spRuta(p, p.x, p.y + dy))) { p.y += dy; rorde = true; } else if (hjalp) glid(p, "x", 0, Math.sign(dy));
    }
    return rorde;
  }

  function framfor(avst) {
    var p = S.sp, d = RIKT[p.riktning];
    return { x: p.x + 8 + d[0] * avst, y: p.y + 11 + d[1] * avst };
  }

  function uppdateraSpelare() {
    var p = S.sp;
    if (p.osarbar > 0) p.osarbar--;
    if (p.ballong) { p.x = p.ballong.x; p.y = p.ballong.y - 6; p.riktning = "ner"; K.a = false; return; }
    if (p.knuff > 0) {
      p.knuff--;
      flyttaSpelare(p.kvx, p.kvy, false);
      p.x = klamp(p.x, -3, BRED - 14);
      p.y = klamp(p.y, -8, SPELH - 16);
      return;
    }
    if (p.glid) { glidPaIs(p); return; }
    if (p.slag > 0) { p.slag--; slagTraff(); return; }
    if (p.facklaT > 0) { p.facklaT--; facklaLagor(); return; }

    if (handling()) {
      if (!forsokInteragera() && S.saker.kapp) borjaSlag();
      return;
    }
    if (K.b) { K.b = false; anvandB(); }
    var r = riktningNu(), rorde = false;
    if (r) {
      p.riktning = r;
      var d = RIKT[r];
      var fore = p.x + p.y;
      var fart = FART * (S.saker.sandaler ? 1.3 : 1);
      flyttaSpelare(d[0] * fart, d[1] * fart, true);
      rorde = p.x + p.y !== fore;
      if (rorde) p.gang++;
      var b = spRuta(p, p.x + d[0] * 1.5, p.y + d[1] * 1.5);
      if (!fri(b)) { forsokPutta(r); stotIBuske(); } else p.putt = 0;
      // Kliver man ut på is börjar man glida
      if (rorde && rutaUnder(p) === "i") { p.glid = r; rattaUpp(p, r, true); Ljud.glid(); }
    } else p.putt = 0;
    naturen(p, rorde);
    var bandD = bandRikt(rutaUnder(p));
    if (bandD) flyttaSpelare(bandD[0] * 1.35, bandD[1] * 1.35, false);
    var underCh = rutaUnder(p);
    if (!VATTEN[underCh] && underCh !== "e" && underCh !== "p" && underCh !== "i" && fri(spRuta(p))) p.sakert = { x: p.x, y: p.y };

    kollaPlock();
    kollaDorr();
    if (S.lage === "spel") kollaKant();
  }

  // Rutan under spelarens fötter
  function rutaUnder(p) { return rutaVid(Math.floor((p.x + 8) / RUTA), Math.floor((p.y + 12) / RUTA)); }

  // Ställer spelaren mitt i en rutrad/rutkolumn (tvars = vinkelrätt mot rörelsen, annars längs den)
  function rattaUpp(p, r, tvars) {
    var vagrat = r === "hoger" || r === "vanster";
    var ax = (vagrat === tvars) ? "y" : "x";
    var nx = p.x, ny = p.y;
    if (ax === "y") ny = Math.round((p.y + 4) / RUTA) * RUTA - 4; else nx = Math.round(p.x / RUTA) * RUTA;
    if (fri(spRuta(p, nx, ny))) { p.x = nx; p.y = ny; }
  }

  function glidPaIs(p) {
    var d = RIKT[p.glid];
    if (!flyttaSpelare(d[0] * 2, d[1] * 2, false)) {
      // Stötte i något: stanna precis där (och knuffa om det är en sten och man håller i)
      p.glid = null;
    } else if (rutaUnder(p) !== "i") {
      p.glid = null;
    }
    if (S.tid % 3 === 0) poff(p.x + 8, p.y + 15, ["w", "C"], 1);
    kollaPlock();
    kollaDorr();
    if (S.lage === "spel") kollaKant();
  }

  function stotIBuske() {
    var pt = framfor(9), tx = Math.floor(pt.x / RUTA), ty = Math.floor(pt.y / RUTA), k = ty * KOL + tx;
    if (rutaVid(tx, ty) !== "b" || (S.prassel[k] || 0) > 4) return;
    S.prassel[k] = 18;
    Ljud.prassel();
    poff(tx * RUTA + 8, ty * RUTA + 6, ["g", "l"], 3);
  }

  // Gräs som böjer sig, vatten som krusar sig
  function naturen(p, rorde) {
    var tx = Math.floor((p.x + 8) / RUTA), ty = Math.floor((p.y + 12) / RUTA), ch = rutaVid(tx, ty);
    if (ch === "h" && rorde) {
      S.prassel[ty * KOL + tx] = 24;
      if (p.gang % 14 === 0) { Ljud.prassel(); poff(p.x + 8, p.y + 13, ["l", "g"], 2); }
    }
    if (ch === "v") {
      if ((rorde && p.gang % 12 === 0) || S.tid % 45 === 0) S.ringar.push({ x: p.x + 8, y: p.y + 14, r: 2, liv: 40, max: 40 });
      if (rorde && p.gang % 18 === 0) Ljud.plask();
    }
  }

  function forsokPutta(r) {
    var p = S.sp, d = RIKT[r];
    var e = entKrock(spRuta(p, p.x + d[0] * 2, p.y + d[1] * 2));
    if (e && e.typ === "sten" && !e.rorelse) {
      p.putt++;
      if (p.putt >= 16) { p.putt = 0; puttaSten(e, r); }
      return;
    }
    var pt = framfor(9), framCh = rutaVid(Math.floor(pt.x / RUTA), Math.floor(pt.y / RUTA));
    if (framCh === "L" && !lasOppet() && S.saker.nycklar > 0) {
      p.putt++;
      if (p.putt >= 20) { p.putt = 0; lasUpp(); }
      return;
    }
    if (framCh === "v" && !S.saker.stovlar) {
      p.putt++;
      if (p.putt >= 24 && !S.sett["vad" + S.rumId]) {
        S.sett["vad" + S.rumId] = true;
        p.putt = 0;
        visaDialog(["Vattnet är grunt men iskallt.", "Med ett par rejäla stövlar skulle du kunna vada här."]);
      }
      return;
    }
    p.putt = 0;
  }

  function stenFri(tx, ty, e) {
    if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD) return false;
    var ch = S.karta[ty][tx];
    if (arFast(ch) || ch === "v") return false;
    return !entKrock({ x: tx * RUTA + 1, y: ty * RUTA + 1, w: 14, h: 14 }, e);
  }

  function puttaSten(e, r) {
    var d = RIKT[r], tx = e.tx + d[0], ty = e.ty + d[1];
    if (!stenFri(tx, ty, e)) return;
    // På is glider stenen vidare tills den stöter i något. I rum med rulla: true
    // rullar den likadant, men stannar på en tryckplatta.
    var steg = 1, platt = S.rum.plattTecken || "_";
    while ((S.karta[ty][tx] === "i" || (S.rum.rulla && S.karta[ty][tx] !== platt)) && stenFri(tx + d[0], ty + d[1], e)) { tx += d[0]; ty += d[1]; steg++; }
    var fart = steg > 1 ? 2 : 1;
    var avslojar = gomdVid(e.tx, e.ty);
    e.rorelse = { dx: d[0] * fart, dy: d[1] * fart, kvar: 16 * steg / fart };
    e.tx = tx; e.ty = ty;
    Ljud.putt();
    if (avslojar) efter(10, function () { Ljud.hemlis(); });
  }

  // Alla tryckplattor i rummet har en sten på sig
  function plattorKlara() {
    var stenar = S.ent.filter(function (e) { return e.typ === "sten" && synlig(e) && !e.rorelse; });
    var pl = allaRutor(S.rum.plattTecken || "_");
    var krav = {};
    (S.rum.molekyl || []).forEach(function (m) { krav[m[0] + "," + m[1]] = m[2]; });
    return pl.length > 0 && pl.every(function (q) {
      return stenar.some(function (s) { return s.tx === q[0] && s.ty === q[1] && (!krav[q[0] + "," + q[1]] || s.def.atom === krav[q[0] + "," + q[1]]); });
    }) && (!S.summor || S.summor.every(function (g) { var v = summaNu(g, stenar); return v != null && v === g.summa; }));
  }

  // Kan stenen fortfarande knuffas fram till en tryckplatta? (annars har den fastnat)
  // Bara väggar och sådant som står still räknas – andra stenar och djur kan flytta på sig.
  function stenFastnat(e) {
    var platt = S.rum.plattTecken || "_", sett = {}, ko = [[e.tx, e.ty]];
    var fritt = function (x, y) {
      if (x < 0 || y < 0 || x >= KOL || y >= RAD) return false;
      var ch = S.karta[y][x];
      if (arFast(ch) || ch === "v") return false;
      var b = { x: x * RUTA + 1, y: y * RUTA + 1, w: 14, h: 14 };
      return !S.ent.some(function (s) { return s !== e && s.fast && s.typ !== "sten" && s.typ !== "ballong" && synlig(s) && overlapp(b, ruta(s)); });
    };
    sett[e.tx + "," + e.ty] = 1;
    while (ko.length) {
      var q = ko.shift();
      if (S.karta[q[1]][q[0]] === platt) return false;
      for (var i = 0; i < 4; i++) {
        var d = RIKT[["upp", "ner", "vanster", "hoger"][i]];
        // Man måste kunna stå bakom stenen, och rutan framför måste vara fri
        if (!fritt(q[0] - d[0], q[1] - d[1]) || !fritt(q[0] + d[0], q[1] + d[1])) continue;
        var x = q[0] + d[0], y = q[1] + d[1];
        // Samma glidning som i puttaSten: på is, och i rullrum ända fram till en platta
        while ((S.karta[y][x] === "i" || (S.rum.rulla && S.karta[y][x] !== platt)) && fritt(x + d[0], y + d[1])) { x += d[0]; y += d[1]; }
        if (!sett[x + "," + y]) { sett[x + "," + y] = 1; ko.push([x, y]); }
      }
    }
    return true;
  }

  function stenStannat(e) {
    var r = S.rum, platt = r.plattTecken || "_";
    // Stenar som ska till en platta men har fastnat hoppar tillbaka dit de låg från början
    if (S.karta[e.ty][e.tx] !== platt && (e.tx !== e.def.x || e.ty !== e.def.y) &&
        !(r.platta && har(r.platta)) && allaRutor(platt).length && stenFastnat(e)) {
      var rum = S.rumId;
      var tillbaka = function () {
        if (S.rumId !== rum || e.rorelse || !synlig(e) || !stenFastnat(e)) return;
        // Står man (eller en annan sten) där stenen ska hamna väntar den en stund
        var hem = { x: e.def.x * RUTA, y: e.def.y * RUTA, w: RUTA, h: RUTA };
        if (overlapp(spRuta(S.sp), hem) || S.ent.some(function (s) { return s !== e && s.typ === "sten" && synlig(s) && overlapp(ruta(s), hem); })) { efter(30, tillbaka); return; }
        poff(e.x + 8, e.y + 8, ["w", "e"], 12);
        e.tx = e.def.x; e.ty = e.def.y; e.x = e.tx * RUTA; e.y = e.ty * RUTA;
        poff(e.x + 8, e.y + 8, ["w", "e"], 12);
        Ljud.putt();
      };
      efter(40, tillbaka);
    }
    if (S.summor && S.karta[e.ty][e.tx] === (r.plattTecken || "_")) visaSumma(e);
    if (S.karta[e.ty][e.tx] !== (r.plattTecken || "_") || !r.platta || har(r.platta)) return;
    if (!plattorKlara()) { Ljud.klick(); return; }
    {
      satt(r.platta);
      poang(50, e.x + 8, e.y);
      Ljud.platta();
      S.skak = 8;
      if (r.plattaText) efter(30, function () { visaDialog(r.plattaText); });
    }
  }

  function kollaKant() {
    var p = S.sp, r = null;
    if (p.x < -4) r = "vanster"; else if (p.x > BRED - 13) r = "hoger";
    else if (p.y < -9) r = "upp"; else if (p.y > SPELH - 13) r = "ner";
    if (!r) return;
    var g = granne(r);
    if (!g) { p.x = klamp(p.x, -3, BRED - 14); p.y = klamp(p.y, -8, SPELH - 14); return; }
    bytRum(g, r);
  }

  function bytRum(id, r) {
    ritaRumTill(bildGammal);
    var p = S.sp, gammaltNamn = S.rum.namn, franLabyrint = S.rum.labyrint;
    laddaRum(id);
    if (r === "hoger") p.x = -2; else if (r === "vanster") p.x = BRED - 15;
    else if (r === "ner") p.y = -7; else p.y = SPELH - 15;
    ritaRumTill(bildNy);
    S.byte = { typ: "glid", r: r, t: 0, langd: 44 };
    S.lage = "byte";
    S.ingang = { rum: id, x: p.x, y: p.y, riktning: p.riktning };
    spara();
    if (franLabyrint && id === S.varld.vilseRum) visaOmrade("Hoppsan – du gick vilse och kom tillbaka till ingången!", 2800);
    else if (S.rum.namn !== gammaltNamn) visaOmrade(S.rum.namn);
  }

  function kollaDorr() {
    var p = S.sp, tx = Math.floor((p.x + 8) / RUTA), ty = Math.floor((p.y + 12) / RUTA);
    var ch = rutaVid(tx, ty);
    if (ch !== "O" && ch !== "Q" && !(ch === "L" && lasOppet())) return;
    var dorrar = S.rum.dorrar || [];
    for (var i = 0; i < dorrar.length; i++) {
      var d = dorrar[i];
      var xok = Array.isArray(d.x) ? d.x.indexOf(tx) >= 0 : d.x === tx;
      if (!xok || d.y !== ty) continue;
      if (d.kraver && !har(d.kraver)) {
        // Man kommer inte in än: backa ut och förklara varför
        var rd = RIKT[p.riktning];
        p.x -= rd[0] * 7; p.y -= rd[1] * 7;
        K.tangenter = []; K.dpad = null; visaDpad();
        visaDialog(d.nejText || ["Du kommer inte in här än."]);
        return;
      }
      gaGenomDorr(d.till);
      return;
    }
  }

  function gaGenomDorr(till) {
    S.byte = { typ: "tona", t: 0, langd: 40, till: till };
    S.lage = "byte";
    Ljud.dorr();
  }

  function uppdateraByte() {
    var b = S.byte;
    b.t++;
    if (b.typ === "tona" && b.t === 20) {
      var till = b.till, p = S.sp, nyVarld = false;
      if (till.varld && till.varld !== S.varldId) { valjVarld(till.varld); nyVarld = true; }
      laddaRum(till.rum);
      p.x = till.x * RUTA; p.y = till.y * RUTA;
      if (till.riktning) p.riktning = till.riktning;
      S.ingang = { rum: till.rum, x: p.x, y: p.y, riktning: p.riktning };
      spara();
      visaOmrade(nyVarld ? S.varld.namn : S.rum.namn);
      if (nyVarld && S.varld.intro && !S.flaggor["besokt_" + S.varldId]) {
        satt("besokt_" + S.varldId);
        efter(50, function () { visaDialog(S.varld.intro); });
      }
    }
    if (b.t >= b.langd) { S.byte = null; S.lage = "spel"; }
  }

  // ---------- Prata, öppna, läsa ----------
  function forsokInteragera() {
    var pt = framfor(10);
    var b = { x: pt.x - 4, y: pt.y - 4, w: 8, h: 8 };
    var pt2 = framfor(16), b2 = { x: pt2.x - 4, y: pt2.y - 4, w: 8, h: 8 }; // fristående tavlor når man lite längre
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if (!synlig(e) || !overlapp(e.typ === "tavla" ? b2 : b, ruta(e))) continue;
      if (e.typ === "portal" && e.def.till && (!e.def.kraver || har(e.def.kraver))) { oppnaResa(e); return true; }
      if (e.typ === "npc" || e.typ === "portal") { prata(e); return true; }
      if (e.typ === "kista" && !har(e.def.flagga)) { oppnaKista(e); return true; }
      if (e.typ === "piedestal") { piedestal(e); return true; }
      if (e.typ === "tavla") {
        var sl = e.def.slag;
        if (sl === "matte") oppnaMatte(); else if (sl === "monster") oppnaMonster();
        else if (sl === "medaljer") { sakFlik = "akademi"; vaxlaSaker(); }
        else if (Akademi.AMNEN[sl] || sl === "musik") oppnaAkademi(sl);
        else oppnaKemi();
        return true;
      }
      if (e.typ === "brunn") { visaDialog(e.def.text || ["En stege leder ner i mörkret..."], null, function () { gaGenomDorr(e.def.till); }); return true; }
      if (e.typ === "spak") { vaxla(e); return true; }
      if (e.typ === "spegel") { vridSpegel(e); return true; }
      if (e.typ === "skeppsklocka") { ringKlocka(e); return true; }
      if (e.typ === "tidsspak") { draTidsspak(e); return true; }
      if (e.typ === "kanon") { kanonSkjut(e); return true; }
      if (e.typ === "fro") { vattna(e); return true; }
      if (e.typ === "flakt") { vridFlakt(e); return true; }
      if (NYA_A[e.typ] && NYA_A[e.typ](e) !== false) return true;
      if (e.typ === "dekor" && e.def.text) { visaDialog(e.def.text, e.def.namn); return true; }
      if ((e.typ === "utmaning" || e.typ === "rusning") && !S.utmaning && !S.revansch) {
        var nyckelU = "utm" + S.rumId + e.typ;
        if (S.sett[nyckelU]) { if (e.typ === "utmaning") startaUtmaning(e); else startaRusning(e); return true; }
        S.sett[nyckelU] = true;
        visaDialog((e.def.text || []).concat(["Tryck A igen för att börja."]));
        return true;
      }
      if (e.typ === "ekosten" && !S.revansch) {
        if (S.sett["eko" + S.rumId]) { startaRevansch(e); return true; }
        S.sett["eko" + S.rumId] = true;
        visaDialog(e.def.text || [
          "En sten med en virvel inristad. Den viskar som ett eko...",
          "Tryck A igen (eller skjut på den) om du vill möta " + (e.def.boss && e.def.boss.namn || "bossen") + " igen – starkare än förut och med tidtagning."
        ]);
        return true;
      }
      if (e.typ === "fackla" && !e.tand) {
        if (S.saker.lykta) tandFackla(e);
        else visaDialog(e.def.text || ["En släckt lykta på en stolpe.", "Med lite eld skulle den kunna lysa igen."]);
        return true;
      }
    }
    var tx = Math.floor(pt.x / RUTA), ty = Math.floor(pt.y / RUTA), ch = rutaVid(tx, ty);
    if (ch === "s") {
      var t = S.rum.skyltar && S.rum.skyltar[tx + "," + ty];
      visaDialog(t || ["Skylten är för väderbiten för att gå att läsa."], "Skylt");
      return true;
    }
    if (ch === "L" && !lasOppet()) { lasUpp(); return true; }
    if (ch === "d" || ch === "J") {
      var husDorr = (S.rum.dorrar || []).filter(function (d) { return (Array.isArray(d.x) ? d.x.indexOf(tx) >= 0 : d.x === tx) && d.y === ty; })[0];
      if (husDorr) { gaGenomDorr(husDorr.till); return true; }
      visaDialog(S.rum.dorrText || ["Dörren är stängd."]);
      return true;
    }
    return false;
  }

  function valjPrat(lista) {
    for (var i = 0; i < lista.length; i++) if (villkor(lista[i])) return lista[i];
    return null;
  }

  function prata(e) {
    var rad = valjPrat(e.def.prat || []);
    if (!rad) return;
    visaDialog(rad.rader, e.def.namn, function () {
      if (rad.tar) { S.saker[rad.tar] = false; spara(); }
      if (rad.satt) satt(rad.satt);
      if (rad.poang) poang(rad.poang, e.x + 8, e.y - 4);
      if (rad.ger) fa(rad.ger, rad.gerText);
      if (rad.meny === "stella") efter(5, stellaMeny);
      if (rad.ocksa) fa(rad.ocksa, rad.ocksaText);
      if (rad.fest) {
        Ljud.seger(); S.skak = 6;
        for (var fi = 0; fi < 50; fi++) {
          var vv = Math.random() * 6.28, sp = 0.5 + Math.random() * 2;
          S.partiklar.push({ x: e.x + 8, y: e.y + 4, vx: Math.cos(vv) * sp, vy: Math.sin(vv) * sp - 1, liv: 60 + Math.random() * 40, farg: ["y", "P", "w", "C"][fi % 4], tyngd: 0.03 });
        }
        if (rad.festText) visaOmrade(rad.festText, 3500);
      }
    });
  }

  function fa(sak, text) {
    var visa = sak;
    if (sak === "nyckel") S.saker.nycklar = (S.saker.nycklar || 0) + 1;
    else if (sak === "skatt") { poang(500); }
    else if (sak === "hjarta") {
      if (S.max < MAXHJ) S.max += 2; else poang(200);
      S.hjartan = S.max;
      poang(100);
    }
    else if (sak === "skarva") {
      S.saker.skarvor = (S.saker.skarvor || 0) + 1;
      if (S.saker.skarvor >= 3 && !S.flaggor.skarvorKlara) {
        // Tre skärvor blir till Månljuset
        S.saker.manljus = true;
        S.flaggor.skarvorKlara = true;
        visa = "manljus";
        text = (text || ["Du fick en månskärva!"]).concat([
          "De tre månskärvorna klingar mot varandra... och smälter samman till en lysande sten: Månljuset!",
          "Grinden till Månhöjden borde öppna sig för dig nu."
        ]);
      }
    }
    else S.saker[sak] = true;
    spara();
    vibrera([20, 40, 30]);
    S.sp.haller = visa;
    Ljud.plock();
    var info = SAKER[sak] || { namn: sak };
    visaDialog(text || ["Du fick " + info.namn + "!"], null, function () { S.sp.haller = null; });
  }

  function oppnaKista(e) {
    satt(e.def.flagga);
    poang(50, e.x + 8, e.y);
    Ljud.kista();
    efter(20, function () { fa(e.def.innehall, e.def.text); });
  }

  function lasUpp() {
    var las = S.rum.las;
    if (!las) return;
    if ((S.saker.nycklar || 0) > 0) {
      S.saker.nycklar--;
      satt(las.flagga);
      Ljud.dorr();
      S.skak = 10;
      visaDialog(las.oppnaText || ["Nyckeln passar! Dörren går upp."]);
    } else {
      visaDialog(las.lastText || ["Dörren är låst."]);
    }
  }

  function piedestal(e) {
    var d = e.def;
    if (har(d.flagga)) { visaDialog(d.klar || ["..."]); return; }
    if (d.sparr && !har(d.sparr)) { visaDialog(d.sparrText || ["Inte än."]); return; }
    if (S.saker[d.kraver]) {
      S.saker[d.kraver] = false;
      S.lage = "fest";
      S.fest = { t: 0, e: e };
      Ljud.musik(null);
      if (d.ljud && Ljud[d.ljud]) Ljud[d.ljud]();
      Ljud.seger();
      return;
    }
    visaDialog(d.fore || ["Något saknas här."]);
  }

  function uppdateraFest() {
    var f = S.fest;
    f.t++;
    var cx = f.e.x + 8, cy = f.e.y + 2;
    if (f.t % 3 === 0) {
      for (var i = 0; i < 3; i++) {
        var v = Math.random() * 6.28, s = 0.6 + Math.random() * 1.6;
        S.partiklar.push({ x: cx, y: cy, vx: Math.cos(v) * s, vy: Math.sin(v) * s, liv: 50 + Math.random() * 30, farg: ["y", "w", "C"][i] });
      }
    }
    uppdateraPartiklar();
    if (f.t === 70) { satt(f.e.def.flagga); poang(500, cx, cy - 10); uppdateraVarldsfarger(); }
    if (f.t >= 180) {
      S.fest = null;
      S.lage = "spel";
      skapaFlugor();
      Ljud.musik(S.rum.musik || S.varld.musik || "lugn");
      var d = f.e.def;
      visaDialog(d.efter || ["Ljuset är tillbaka!"], null, function () {
        if (d.slutBanner) visaOmrade(d.slutBanner, 6000);
      });
    }
  }

  // ---------- Dialoger ----------
  var dlg = document.getElementById("dialog"), dlgNamn = document.getElementById("dialogNamn"),
      dlgText = document.getElementById("dialogText"), dlgMer = document.getElementById("dialogMer");

  function visaDialog(rader, namn, sedan) {
    if (typeof rader === "string") rader = [rader];
    if (S.lage === "dialog" && S.dialog) {
      // En dialog pågår redan: lägg den nya efter.
      var forra = S.dialog.sedan;
      S.dialog.sedan = function () { if (forra) forra(); visaDialog(rader, namn, sedan); };
      return;
    }
    S.dialog = { rader: rader.slice(), i: 0, tecken: 0, namn: namn, sedan: sedan, fore: S.lage };
    S.lage = "dialog";
    K.a = false;
    dlg.hidden = false;
    ritaDialog();
  }
  function ritaDialog() {
    var d = S.dialog, rad = d.rader[d.i] || "";
    dlgNamn.textContent = d.namn || "";
    dlgNamn.hidden = !d.namn;
    dlgText.textContent = rad.slice(0, Math.floor(d.tecken));
    dlgMer.hidden = d.tecken < rad.length;
  }
  function uppdateraDialog() {
    var d = S.dialog, rad = d.rader[d.i] || "";
    if (d.tecken < rad.length) {
      var fore = Math.floor(d.tecken);
      d.tecken = Math.min(rad.length, d.tecken + 1.1);
      if (Math.floor(d.tecken) !== fore && fore % 4 === 0 && rad[fore] !== " ") Ljud.blip();
      if (handling()) d.tecken = rad.length;
      ritaDialog();
      return;
    }
    if (handling()) {
      d.i++;
      d.tecken = 0;
      if (d.i >= d.rader.length) {
        dlg.hidden = true;
        S.dialog = null;
        S.lage = d.fore === "dialog" ? "spel" : d.fore;
        if (d.sedan) d.sedan();
        return;
      }
      ritaDialog();
    }
  }

  var omrade = document.getElementById("omrade"), omradeTimer = null;
  function visaOmrade(namn, ms) {
    if (!namn) return;
    omrade.textContent = namn;
    omrade.classList.add("visa");
    clearTimeout(omradeTimer);
    omradeTimer = setTimeout(function () { omrade.classList.remove("visa"); }, ms || 2200);
  }

  // ---------- Strid ----------
  function borjaSlag() {
    var p = S.sp;
    p.slag = 16;
    p.traffade = [];
    Ljud.slag();
  }
  function slagRuta() {
    var p = S.sp;
    switch (p.riktning) {
      case "hoger": return { x: p.x + 12, y: p.y + 5, w: 14, h: 9 };
      case "vanster": return { x: p.x - 10, y: p.y + 5, w: 14, h: 9 };
      case "upp": return { x: p.x + 2, y: p.y - 9, w: 9, h: 16 };
      default: return { x: p.x + 6, y: p.y + 10, w: 9, h: 16 };
    }
  }
  function slagTraff() {
    var p = S.sp;
    if (p.slag > 13 || p.slag < 3) return;
    var b = slagRuta();
    // Buskar
    var x0 = Math.floor(b.x / RUTA), x1 = Math.floor((b.x + b.w - 1) / RUTA);
    var y0 = Math.floor(b.y / RUTA), y1 = Math.floor((b.y + b.h - 1) / RUTA);
    for (var ty = y0; ty <= y1; ty++) {
      for (var tx = x0; tx <= x1; tx++) {
        if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD) continue;
        var vad = S.karta[ty][tx];
        if (vad === "N") {
          if (!S.sett.isTips) { S.sett.isTips = true; efter(5, function () { visaDialog(["Isstatyn är hård som sten.", "Med eld skulle den nog smälta..."]); }); }
          Ljud.klonk(); continue;
        }
        if (vad === "j") {
          if (!S.sett.taggTips) { S.sett.taggTips = true; efter(5, function () { visaDialog(["Taggarna är för sega för käppen.", "Kanske brinner de?"]); }); }
          Ljud.klonk(); continue;
        }
        if (vad === "q") { Ljud.buske(); poff(tx * RUTA + 8, ty * RUTA + 8, ["g", "l", "G"], 10); oppnaHemlis(tx, ty); continue; }
        if (vad !== "b" && vad !== "h") continue;
        var hemlis = gomdVid(tx, ty);
        S.karta[ty][tx] = ".";
        S.kartVer++;
        Ljud.buske();
        poff(tx * RUTA + 8, ty * RUTA + (vad === "h" ? 12 : 8), ["g", "l", "G"], vad === "h" ? 7 : 10);
        poang(1);
        if (hemlis) { Ljud.hemlis(); poff(tx * RUTA + 8, ty * RUTA + 8, ["y", "w"], 12); }
        else if (Math.random() < hjartChans(vad === "h" ? 0.2 : 0.3, vad === "h" ? 0.05 : 0.1)) slappHjarta(tx * RUTA, ty * RUTA);
      }
    }
    // Figurer
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if (!synlig(e) || p.traffade.indexOf(e) >= 0 || !overlapp(b, ruta(e))) continue;
      p.traffade.push(e);
      if (e.typ === "bagge" || e.typ === "fladdermus" || e.typ === "krabba") {
        if (!djurSkada(e, 1)) continue;
        e.borta = true;
        Ljud.traff();
        poff(e.x + 8, e.y + 9, e.typ === "bagge" ? ["w", "L", "p"] : e.typ === "krabba" ? ["r", "o", "w"] : ["w", "p", "v"], 10);
        monsterBesegrat(e, e.typ === "bagge" ? (e.def.poang || 10) : e.typ === "krabba" ? 15 : 15);
        if (Math.random() < hjartChans(0.75, 0.2)) slappHjarta(e.x, e.y);
      } else if (e.typ === "troll") {
        trollTraff(e);
      } else if (e.typ === "skugga") {
        skuggaTraff(e);
      } else if (e.typ === "kanon") {
        kanonSkjut(e);
      } else if (e.typ === "fro") {
        vattna(e);
      } else if (e.typ === "flakt") {
        vridFlakt(e);
      } else if (NYA_SLAG[e.typ]) {
        NYA_SLAG[e.typ](e);
      } else if (e.typ === "orn" && e.def.honung && e.tillstand === "sitt") {
        ornTraff(e);
      } else if (e.typ === "kopia") {
        kopiaTraff(e);
      } else if (e.typ === "orn" && e.def.komet && e.tillstand === "sitt") {
        ornTraff(e);
      } else if (e.typ === "orn" && e.def.tidstopp) {
        urverkTraff(e);
      } else if (e.typ === "spegel") {
        vridSpegel(e);
      } else if (e.typ === "skeppsklocka") {
        ringKlocka(e);
      } else if (e.typ === "tidsspak") {
        draTidsspak(e);
      } else if (e.typ === "orn") {
        Ljud.klonk();
        if (!S.sett.ornTips) { S.sett.ornTips = true; visaDialog(["Örnen är för högt upp för käppen!", "Den måste träffas med något som flyger..."]); }
      } else if (e.typ === "klangsten") {
        klinga(e);
      } else if (e.typ === "fackla") {
        if (S.saker.lykta && !e.tand) tandFackla(e); else Ljud.klonk();
      } else if (e.typ === "spak") {
        vaxla(e);
      } else if (e.typ === "ekosten") {
        startaRevansch(e);
      } else if (e.typ === "slutboss") {
        slutbossTraff(e, true);
      } else if (e.typ === "haxa") {
        haxaTraff(e, true);
      } else if (e.typ === "mal") {
        if (e.def.kapp) kraftsnacka(e); else Ljud.klonk();
      } else if (e.typ === "sten" || e.typ === "kista" || e.typ === "piedestal" || e.typ === "portal") {
        Ljud.klonk();
      }
    }
  }

  // Chansen att något tappar ett hjärta: stor när man är skadad, liten när man är frisk.
  function hjartChans(skadad, frisk) { var c = S.hjartan < S.max ? skadad : frisk; return S.saker.ring ? Math.min(1, c * 1.6) : c; }

  function slappHjarta(x, y) {
    S.ent.push({ def: {}, typ: "hjartdroppe", x: x, y: y, t: 0, liv: 600, borta: false, fast: false });
  }

  function poff(x, y, farger, antal) {
    for (var i = 0; i < antal; i++) {
      var v = Math.random() * 6.28, s = 0.5 + Math.random() * 1.5;
      S.partiklar.push({ x: x, y: y, vx: Math.cos(v) * s, vy: Math.sin(v) * s - 0.5, liv: 20 + Math.random() * 20, farg: farger[i % farger.length], tyngd: 0.05 });
    }
  }

  function skada(halvor, kalla) {
    var p = S.sp;
    if (p.osarbar > 0 || S.lage !== "spel") return;
    halvor += S.ngPlus || 0;
    if (S.saker.mantel) halvor = Math.max(1, Math.ceil(halvor / 2));
    S.hjartan -= halvor;
    p.osarbar = 70;
    // Ont om hjärtan mitt i en bosstrid? Hjälparen kommer tillbaka en gång.
    if (S.hjartan > 0 && S.hjartan <= S.max / 3) {
      var bossen = S.ent.find(function (e) { return e.def.hjalpare && synlig(e) && !e.def.revansch && e.hjalpGanger === 1; });
      if (bossen) planeraHjalp(bossen);
    }
    vibrera(halvor > 1 ? 120 : 70);
    p.slag = 0;
    Ljud.skada();
    var b = spRuta(p);
    var dx = (b.x + b.w / 2) - (kalla.x + kalla.w / 2), dy = (b.y + b.h / 2) - (kalla.y + kalla.h / 2);
    if (Math.abs(dx) > Math.abs(dy)) { p.kvx = (Math.sign(dx) || 1) * 2.5; p.kvy = 0; }
    else { p.kvx = 0; p.kvy = (Math.sign(dy) || 1) * 2.5; }
    p.knuff = 10;
    if (S.hjartan <= 0) { S.hjartan = 0; svimma(); }
  }

  function svimma() {
    S.lage = "svimmar";
    S.svimT = 0;
    Ljud.musik(null);
    Ljud.svimma();
  }
  function uppdateraSvimma() {
    S.svimT++;
    if (S.svimT === 100) {
      var v = S.varld.vakna || S.varld.start;
      S.hjartan = S.max;
      laddaRum(v.rum);
      S.sp = nySpelare(v.x, v.y, v.riktning);
      S.ingang = { rum: v.rum, x: S.sp.x, y: S.sp.y, riktning: S.sp.riktning };
      S.lage = "spel";
      S.tonaIn = 40;
      spara();
      visaOmrade(S.rum.namn);
      if (S.varld.vaknaText) efter(30, function () { visaDialog(S.varld.vaknaText); });
    }
  }

  // ---------- Fiender och andra figurer ----------
  // Djur med "hp" (t.ex. isbjörnar) tål flera slag. Returnerar true när djuret är besegrat.
  function djurSkada(e, styrka) {
    if (!e.def.hp) return true;
    e.hpKvar = (e.hpKvar == null ? e.def.hp : e.hpKvar) - (styrka || 1);
    if (e.hpKvar <= 0) return true;
    e.stel = 35; e.frusen = false;
    var dx = e.x - S.sp.x, dy = e.y - S.sp.y, l = Math.hypot(dx, dy) || 1;
    for (var i = 0; i < 8; i++) {
      var nx = e.x + dx / l * 1.5, ny = e.y + dy / l * 1.5, b = { x: nx + 3, y: ny + 5, w: 10, h: 9 };
      if (inomRummet(b) && !rutKrock(b) && !entKrock(b, e)) { e.x = nx; e.y = ny; }
    }
    Ljud.traff(); vibrera(20);
    poff(e.x + 8, e.y + 8, ["w", "L"], 6);
    return false;
  }
  // Smarta monster (smartaMonster: true i världen): monster med jagar hittar runt väggar och stenar.
  // Avståndet i rutor från spelaren räknas ut en gång för hela rummet, och alla monster delar på det.
  var JAKT_RACKVIDD = 90, JAKT_RUTOR = 12; // så nära (pixlar) och så kort väg (rutor) krävs för jakt
  function monsterRuta(tx, ty) { return { x: tx * RUTA + 3, y: ty * RUTA + 5, w: 10, h: 9 }; }
  function jaktfalt() {
    var p = S.sp, sx = klamp(Math.floor((p.x + 8) / RUTA), 0, KOL - 1), sy = klamp(Math.floor((p.y + 9.5) / RUTA), 0, RAD - 1);
    var f = S.jakt;
    if (f && f.karta === S.karta && f.sx === sx && f.sy === sy && S.tid - f.tid < 15) return f;
    var avst = [], ko = [[sx, sy]];
    for (var y = 0; y < RAD; y++) { avst.push([]); for (var x = 0; x < KOL; x++) avst[y].push(-1); }
    avst[sy][sx] = 0;
    for (var i = 0; i < ko.length; i++) {
      var q = ko[i], n = avst[q[1]][q[0]] + 1;
      if (n > JAKT_RUTOR) break;
      for (var r in RIKT) {
        var nx = q[0] + RIKT[r][0], ny = q[1] + RIKT[r][1];
        if (nx < 0 || ny < 0 || nx >= KOL || ny >= RAD || avst[ny][nx] >= 0) continue;
        var b = monsterRuta(nx, ny);
        if (rutKrock(b) || entKrock(b)) continue;
        avst[ny][nx] = n; ko.push([nx, ny]);
      }
    }
    return (S.jakt = { karta: S.karta, sx: sx, sy: sy, tid: S.tid, avst: avst });
  }
  // Vilket håll monstret ska gå åt för att närma sig spelaren, eller null om det inte ska jaga
  function jaktRikt(e, fart) {
    var dx = S.sp.x - e.x, dy = S.sp.y - e.y;
    if (Math.abs(dx) + Math.abs(dy) >= JAKT_RACKVIDD) return null;
    var tx = klamp(Math.floor((e.x + 8) / RUTA), 0, KOL - 1), ty = klamp(Math.floor((e.y + 9.5) / RUTA), 0, RAD - 1);
    var avst = jaktfalt().avst, har0 = avst[ty][tx], bast = null;
    if (har0 < 0) return null;
    if (har0 === 0) return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "hoger" : "vanster") : (dy > 0 ? "ner" : "upp");
    // Är två vägar lika korta väljs den som går åt det håll där spelaren är längst bort
    (Math.abs(dx) > Math.abs(dy) ? ["hoger", "vanster", "ner", "upp"] : ["ner", "upp", "hoger", "vanster"]).forEach(function (r) {
      var rad = avst[ty + RIKT[r][1]], a = rad && rad[tx + RIKT[r][0]];
      if (a >= 0 && a < har0 && !bast) bast = r;
    });
    if (!bast) return null;
    // Rätta in sig mitt i gången först, så att monstret inte fastnar i hörnen
    var ax = tx * RUTA - e.x, ay = ty * RUTA - e.y;
    if (RIKT[bast][0] && Math.abs(ay) > fart) return ay > 0 ? "ner" : "upp";
    if (RIKT[bast][1] && Math.abs(ax) > fart) return ax > 0 ? "hoger" : "vanster";
    return bast;
  }

  function uppdateraBagge(e) {
    if (e.stel > 0) { if (--e.stel === 0) e.frusen = false; return; }
    e.t++;
    var krabba = e.typ === "krabba";
    if (e.t % 90 === 0 || e.blockad) { e.rikt = krabba ? (Math.random() < 0.5 ? "hoger" : "vanster") : slumpRikt(); e.blockad = false; }
    if (krabba && e.t % 90 > 70) { if (overlapp(ruta(e), spRuta(S.sp))) skada(1, ruta(e)); return; } // stannar och knipsar
    var smart = !!(e.def.jagar && S.varld.smartaMonster);
    if (e.def.jagar && !smart && e.t % 30 === 0) {
      // Går mot spelaren när den är nära
      var jx = S.sp.x - e.x, jy = S.sp.y - e.y;
      if (Math.abs(jx) + Math.abs(jy) < 90) e.rikt = Math.abs(jx) > Math.abs(jy) ? (jx > 0 ? "hoger" : "vanster") : (jy > 0 ? "ner" : "upp");
    }
    var fart = (e.def.fart || (krabba ? 0.7 : 0.45)) * (1 + 0.25 * (S.ngPlus || 0));
    if (smart) e.rikt = jaktRikt(e, fart) || e.rikt;
    var d = RIKT[e.rikt], nx = e.x + d[0] * fart, ny = e.y + d[1] * fart;
    var b = { x: nx + 3, y: ny + 5, w: 10, h: 9 };
    if (inomRummet(b) && !rutKrock(b) && !entKrock(b, e)) { e.x = nx; e.y = ny; e.gang++; } else e.blockad = true;
    if (overlapp(ruta(e), spRuta(S.sp))) skada(e.def.skada || 1, ruta(e));
  }

  function trollFlytta(e, dx, dy) {
    var b = ruta(e), fastNu = rutKrock(b); // står den redan i något (en häck som rest sig)? då får den gå ut
    b.x += dx; b.y += dy;
    if (!inomRummet(b) || (!fastNu && rutKrock(b)) || entKrock(b, e)) return false;
    e.x += dx; e.y += dy;
    return true;
  }

  function uppdateraTroll(e) {
    var p = S.sp, tb = ruta(e), pb = spRuta(p);
    if (e.kylaT > 0 && --e.kylaT === 0) e.kyla = 0;
    var tcx = tb.x + tb.w / 2, tcy = tb.y + tb.h / 2, pcx = pb.x + pb.w / 2, pcy = pb.y + pb.h / 2;
    e.t++;
    switch (e.tillstand) {
      case "halsar":
        if (e.t === 25) {
          var forsta = !S.sett[S.rumId];
          S.sett[S.rumId] = true;
          halsa(e, forsta ? e.def.halsning : (e.def.igen || ["GRRUMF! Du igen!"]), e.def.namn || "Trollet", function () {
            e.tillstand = "gar"; e.t = 0; Ljud.musik("troll"); planeraHjalp(e);
            if (S.revansch && S.revansch.start == null) S.revansch.start = S.tid;
          });
        }
        break;
      case "gar":
        var tf = bossFart(e);
        if (Math.abs(pcx - tcx) > 2) trollFlytta(e, Math.sign(pcx - tcx) * 0.5 * tf, 0);
        if (Math.abs(pcy - tcy) > 2) trollFlytta(e, 0, Math.sign(pcy - tcy) * 0.5 * tf);
        e.gang++;
        if (e.t > 90 + e.hp * 15) {
          e.tillstand = "laddar"; e.t = 0;
          if (Math.abs(pcx - tcx) > Math.abs(pcy - tcy)) { e.rx = Math.sign(pcx - tcx); e.ry = 0; }
          else { e.rx = 0; e.ry = Math.sign(pcy - tcy); }
          Ljud.morr();
        }
        break;
      case "laddar":
        if (e.t > 42) { e.tillstand = "rusar"; e.t = 0; }
        break;
      case "rusar":
        e.gang += 3;
        if (!trollFlytta(e, e.rx * 2.6 * (bossFart(e)), e.ry * 2.6 * (bossFart(e)))) {
          if (!trollKrock(e)) {
            e.tillstand = "gar"; e.t = 0; S.skak = 5; Ljud.klonk();
            poff(tcx + e.rx * 12, tcy + e.ry * 10, ["L", "e", "w"], 6);
            break;
          }
          e.tillstand = "yr"; e.t = -(e.def.yrTid || 0); S.skak = 16;
          if (e.def.plums) { Ljud.plask(); poff(tcx + e.rx * 12, tcy + e.ry * 10, ["c", "C", "w"], 16); }
          Ljud.krasch();
          vibrera(50);
          poff(tcx + e.rx * 12, tcy + e.ry * 10, ["L", "e", "t"], 14);
        } else if (e.t > 160) { e.tillstand = "gar"; e.t = 0; }
        break;
      case "yr":
        if (e.t > 170) { e.tillstand = "gar"; e.t = 0; }
        break;
      case "traffad":
        if (e.t > 30) {
          if (e.hp <= 0) { e.tillstand = "besegrad"; e.t = 0; Ljud.musik(null); }
          else { e.tillstand = "gar"; e.t = 0; }
        }
        break;
      case "besegrad":
        if (e.def.revansch) { if (e.t === 40) { monsterBesegrat(e, 200); slutRevansch(e); } break; }
        if (e.t === 40) {
          Ljud.seger();
          monsterBesegrat(e, 200);
          visaDialog(e.def.slut || ["Trollet ger sig av."], null, function () {
            poff(tcx, tcy, ["L", "e", "w"], 20);
            satt(e.def.flagga);
            e.borta = true;
            Ljud.musik(S.rum.musik || S.varld.musik || "lugn");
          });
        }
        break;
    }
    if ((e.tillstand === "gar" || e.tillstand === "laddar" || e.tillstand === "rusar") && overlapp(tb, pb)) {
      skada(e.tillstand === "rusar" ? 2 : 1, tb);
    }
  }

  // Krockar bossen med något som gör den yr? "fastna": rutor den fastnar i (spindelnät),
  // "rasa": vad rutan blir när den rasar (stenpelare). Finns inga sådana rutor kvar duger väggar.
  // "frys": bossen blir bara yr av att frysas med slangbellan – aldrig av krockar.
  function trollKrock(e) {
    var d = e.def;
    if (d.frys || d.vaggvisa) return false;
    if (!d.fastna) return true;
    var b = ruta(e); b.x += e.rx * 4; b.y += e.ry * 4;
    var finns = false, traff = null;
    for (var ty = 0; ty < RAD; ty++) for (var tx = 0; tx < KOL; tx++) {
      if (d.fastna.indexOf(S.karta[ty][tx]) < 0 || !arFast(S.karta[ty][tx])) continue;
      finns = true;
      if (tx * RUTA < b.x + b.w && tx * RUTA + RUTA > b.x && ty * RUTA < b.y + b.h && ty * RUTA + RUTA > b.y) traff = [tx, ty];
    }
    if (!finns) return !d.baraFastna;
    if (!traff) {
      if (d.studsText && !S.sett["studs" + S.rumId]) { S.sett["studs" + S.rumId] = true; efter(10, function () { visaDialog(d.studsText); }); }
      return false;
    }
    if (d.rasa) {
      S.karta[traff[1]][traff[0]] = d.rasa; S.kartVer++;
      poff(traff[0] * RUTA + 8, traff[1] * RUTA + 6, ["L", "e", "E", "t"], 18);
    } else poff(traff[0] * RUTA + 8, traff[1] * RUTA + 8, d.fastFarg || ["w", "L"], 12);
    if (d.fastText && !S.sett["fast" + S.rumId]) { S.sett["fast" + S.rumId] = true; efter(20, function () { visaDialog(d.fastText); }); }
    else if (d.fastKort) visaOmrade(d.fastKort, 1500);
    return true;
  }

  function trollTraff(e, medSkott) {
    if (e.def.frys && medSkott && (e.tillstand === "gar" || e.tillstand === "laddar" || e.tillstand === "rusar")) {
      e.kyla = (e.kyla || 0) + 1; e.kylaT = 260;
      Ljud.frys(); poff(e.x + 16, e.y + 18, ["C", "w", "c"], 10);
      if (e.kyla < e.def.frys) { visaOmrade(e.def.frys - e.kyla === 1 ? "Brrr! En träff till!" : "Brrr! " + (e.def.frys - e.kyla) + " träffar till!", 1000); return; }
      e.kyla = 0; e.tillstand = "yr"; e.t = -(e.def.yrTid || 60); S.skak = 6;
      if (e.def.frysText && !S.sett["frys" + S.rumId]) { S.sett["frys" + S.rumId] = true; visaDialog(e.def.frysText); }
      else visaOmrade(e.def.frysKort || "Han stelnar!", 1500);
      return;
    }
    if (e.tillstand === "yr" && e.def.skal && !medSkott) {
      // Revansch: hjälm/skal – käppen studsar, men en sten från slangbellan går in
      Ljud.klonk();
      if (!S.sett.skalTips) { S.sett.skalTips = true; visaDialog(["Käppen studsar mot " + (e.def.figur ? "skalet" : "hjälmen") + "!", "Kanske kan slangbellan träffa där käppen inte biter?"]); }
      return;
    }
    if (e.tillstand === "yr") {
      e.hp -= S.saker.guldkapp && !medSkott ? 2 : 1;
      e.tillstand = "traffad"; e.t = 0;
      S.skak = 6;
      Ljud.traff();
      poff(e.x + 16, e.y + 12, ["y", "w"], 8);
    } else if (medSkott) {
      Ljud.klonk();
    } else if (e.tillstand !== "traffad" && e.tillstand !== "besegrad") {
      Ljud.klonk();
      var d = RIKT[S.sp.riktning];
      S.sp.kvx = -d[0] * 2; S.sp.kvy = -d[1] * 2; S.sp.knuff = 6;
    }
  }

  // ---------- Spakar och bommar ----------
  // Röda bommar (A) är uppe när växeln är av, blåa (B) när den är på.
  // En spak med "flagga" är huvudspaken: när den dras ligger alla bommar nere för gott.
  function vaxelKlar() { return !!(S.rum.vaxelKlar && har(S.rum.vaxelKlar)); }
  function vaxla(e) {
    var d = e.def;
    if (d.flagga) {
      if (har(d.flagga)) { Ljud.klonk(); return; }
      satt(d.flagga);
      Ljud.losning(); vibrera(40); S.skak = 6;
      poang(100, e.x + 8, e.y - 4);
      S.kartVer++;
      if (d.text) efter(30, function () { visaDialog(d.text); });
      return;
    }
    if (vaxelKlar()) { Ljud.klonk(); return; }
    var ny = !S.vaxel, pb = spRuta(S.sp);
    // Stå inte där en bom ska resa sig
    for (var ty = Math.floor(pb.y / RUTA); ty <= Math.floor((pb.y + pb.h) / RUTA); ty++) {
      for (var tx = Math.floor(pb.x / RUTA); tx <= Math.floor((pb.x + pb.w) / RUTA); tx++) {
        var ch = rutaVid(tx, ty);
        if (((ch === "A" || ch === "(") && !ny) || ((ch === "B" || ch === ")") && ny)) { visaDialog([ch === "A" || ch === "B" ? "Du står i vägen för bommen!" : "Du står i vägen för häcken!"]); return; }
      }
    }
    S.vaxel = ny;
    S.kartVer++;
    S.skak = 3;
    Ljud.klick(); vibrera(20);
  }

  // ---------- Slangbellan ----------
  var SKOTT_GENOM = { "~": 1, n: 1, v: 1, _: 1, F: 1, t: 1, w: 1 }; // stenen flyger över vatten och lava
  function skjut(typ) {
    var p = S.sp;
    if (!S.saker.slangbella || (p.skottVila || 0) > 0) return;
    var d = RIKT[p.riktning];
    S.skott.push({ x: p.x + 8 + d[0] * 6, y: p.y + 10 + d[1] * 6, vx: d[0] * 3.6, vy: d[1] * 3.6, liv: 60, typ: typ || "sten" });
    p.skottVila = 16;
    Ljud.skott();
  }

  function uppdateraSkott() {
    if (S.sp && S.sp.skottVila > 0) S.sp.skottVila--;
    S.skott = S.skott.filter(function (q) {
      for (var st = 0; st < 2; st++) {
        q.x += q.vx / 2; q.y += q.vy / 2;
        if (q.x < 0 || q.y < 0 || q.x > BRED || q.y > SPELH) return false;
        var b = { x: q.x - 1.5, y: q.y - 1.5, w: 3, h: 3 };
        for (var i = 0; i < S.ent.length; i++) {
          var e = S.ent[i];
          if (!synlig(e) || !overlapp(b, traffRuta(e))) continue;
          if (skottTraffar(e, q)) return false;
        }
        var tx = Math.floor(q.x / RUTA), ty = Math.floor(q.y / RUTA), ch = rutaVid(tx, ty);
        if (ch === "K") { Ljud.krasch(); oppnaHemlis(tx, ty); return false; }
        // Isstenar fryser vatten till is och får lava att stelna
        if (q.typ === "is" && (ch === "~" || ch === "F")) {
          S.karta[ty][tx] = ch === "~" ? "i" : "u";
          S.kartVer++;
          Ljud.frys();
          poff(tx * RUTA + 8, ty * RUTA + 8, ch === "~" ? ["w", "C", "c"] : ["e", "L", "o"], 12);
          return false;
        }
        // Eldstenar bränner buskar och gräs
        if (q.typ === "eld" && BRANNBAR[ch]) { brannaRuta(tx, ty); return false; }
        if (arFast(ch) && !SKOTT_GENOM[ch]) {
          if (q.typ === "flaska" || q.typ === "syra") { poff(q.x, q.y, ["g", "w", "l"], 8); Ljud.krasch(); return false; }
          poff(q.x, q.y, ["e", "L"], 4); Ljud.klonk(); return false;
        }
      }
      return --q.liv > 0;
    });
  }

  // Smala saker (lyktor, spakar, sångstenar) träffas på hela rutan av skott och bumerang
  var SMAL = { fackla: 1, spak: 1, klangsten: 1, ekosten: 1, utmaning: 1, rusning: 1 };
  function traffRuta(e) { return SMAL[e.typ] ? { x: e.x + 2, y: e.y, w: 12, h: 16 } : ruta(e); }

  // true = stenen stannar här
  function skottTraffar(e, q) {
    switch (e.typ) {
      case "bagge": case "fladdermus": case "krabba":
        if (q.typ === "is") { e.stel = 220; e.frusen = true; Ljud.frys(); poff(e.x + 8, e.y + 8, ["w", "C"], 8); return true; }
        if (!djurSkada(e, q.typ === "eld" ? 2 : 1)) return true;
        e.borta = true;
        Ljud.traff();
        poff(e.x + 8, e.y + 9, e.typ === "bagge" ? ["w", "L", "p"] : e.typ === "krabba" ? ["r", "o", "w"] : ["w", "p", "v"], 10);
        monsterBesegrat(e, e.typ === "bagge" ? (e.def.poang || 10) : 15);
        if (Math.random() < hjartChans(0.5, 0.15)) slappHjarta(e.x, e.y);
        return true;
      case "troll": trollTraff(e, true); return true;
      case "skugga":
        if (!e.sarbar || (e.tillstand !== "svavar" && e.tillstand !== "blaser")) return false; // susar igenom
        skuggaTraff(e, true); return true;
      case "spegel": vridSpegel(e); return true;
      case "skeppsklocka": ringKlocka(e); return true;
      case "tidsspak": draTidsspak(e); return true;
      case "orn":
        if (e.def.tidstopp) { Ljud.klonk(); poff(q.x, q.y, ["L", "Y"], 4); return true; } // av metall
        if (e.tillstand !== "sitt") return false; // för högt upp
        ornTraff(e); return true;
      case "mal":
        if (e.def.kanon && q.typ !== "kanonkula") {
          Ljud.klonk();
          if (!S.sett.kanonTips) { S.sett.kanonTips = true; visaDialog(e.def.kanonText || ["Stenen är för liten!", "Det behövs något större – kanske en kanonkula?"]); }
          return true;
        }
        traffaMal(e); return true;
      case "kanon": kanonSkjut(e); return true;
      case "arstidsspak": case "pil": case "ror": case "robot": case "sparr": NYA_SLAG[e.typ](e); return true;
      case "flakt": vridFlakt(e); return true;
      case "honung": case "robotmal": case "ballong": return false;
      case "kopia": kopiaTraff(e); return true;
      case "klangsten": klinga(e); return true;
      case "fackla":
        if (q.typ === "eld" && !e.tand) { tandFackla(e); return true; }
        Ljud.klonk(); return true;
      case "slutboss": slutbossTraff(e, false); return true;
      case "haxa": haxaTraff(e, false, q.typ); return true;
      case "spak": vaxla(e); return true;
      case "ekosten": startaRevansch(e); return true;
      case "sak": case "hjartdroppe": case "blomma": return false;
      default: Ljud.klonk(); poff(q.x, q.y, ["e", "L"], 3); return true;
    }
  }

  // ---------- Måltavlor ----------
  // Rummets "malen": { flagga, tid, text } – när alla tavlor är träffade sätts flaggan.
  function traffaMal(e) {
    var m = S.rum.malen;
    if (e.def.kapp) {
      Ljud.klonk();
      if (!S.sett.kappTips) { S.sett.kappTips = true; visaDialog(e.def.kappText || ["Det går inte att skjuta in sladden.", "Gå fram och tryck i den med käppen!"]); }
      return;
    }
    if (e.def.snacka) { kraftsnacka(e); return; }
    if (e.traffad || (m && har(m.flagga))) { Ljud.klonk(); return; }
    e.traffad = true;
    e.kvar = m && m.tid ? m.tid : 0;
    Ljud.ding();
    poff(e.x + 8, e.y + 8, ["y", "w", "r"], 8);
    poang(10, e.x + 8, e.y);
    if (!m || !m.flagga) return;
    var alla = S.ent.filter(function (f) { return f.typ === "mal" && synlig(f); });
    if (!alla.every(function (f) { return f.traffad; })) return;
    satt(m.flagga);
    alla.forEach(function (f) { f.kvar = 0; });
    S.kartVer++;
    poang(100, e.x + 8, e.y - 6);
    efter(30, function () { Ljud.losning(); });
    if (m.text) efter(60, function () { visaDialog(m.text); });
  }

  // Kraftsnäckor ("mal" med snacka: true) ger en boss med snackor: true hans kraft.
  // Skjut ut alla – då slocknar bossens vapen och han blir yr en lång stund.
  function kraftsnacka(e) {
    var boss = S.ent.filter(function (b) { return b.typ === "haxa" && b.def.snackor && !b.borta && synlig(b); })[0];
    if (e.traffad || !boss || (boss.tillstand !== "svava" && boss.tillstand !== "kast")) { Ljud.klonk(); return; }
    e.traffad = true;
    e.kvar = boss.def.snackTid || 600;
    Ljud.ding();
    poff(e.x + 8, e.y + 8, ["y", "o", "w"], 10);
    var alla = S.ent.filter(function (f) { return f.typ === "mal" && f.def.snacka && synlig(f); });
    var kvar = alla.filter(function (f) { return !f.traffad; }).length;
    var ord = boss.def.kvarOrd || ["En kraftsnäcka kvar!", "kraftsnäckor kvar!"];
    if (kvar > 0) { visaOmrade(kvar === 1 ? ord[0] : kvar + " " + ord[1], 1500); return; }
    alla.forEach(function (f) { f.kvar = 0; });
    boss.tillstand = "yr"; boss.t = -(boss.def.yrTid || 150);
    if (boss.def.yrPlats) { boss.x = boss.def.yrPlats[0] * RUTA; boss.y = boss.basY = boss.def.yrPlats[1] * RUTA; poff(boss.x + 16, boss.y + 24, ["c", "w", "C"], 18); Ljud.plask(); }
    S.fskott = [];
    S.skak = 8; Ljud.krasch();
    poff(boss.x + 16, boss.y + 6, ["y", "o", "r", "w"], 16);
    if (!S.sett.snackTips) { S.sett.snackTips = true; visaDialog(boss.def.slocknaText || ["Treudden slocknar!", "Nu – slå till!"]); }
    else visaOmrade(boss.def.slocknaKort || "Treudden slocknar!", 1500);
  }

  // ---------- Speglar och solstrålar ----------
  // "solstrale" skickar en stråle åt hållet rikt. "spegel" (rikt "/" eller "\") vänder den –
  // slå eller skjut på spegeln för att vrida den. Strålen tänder "ljusmal" (sätter flagga)
  // och gör en "haxa" med stralar: true yr.
  var SPEGEL = { "/": { hoger: "upp", upp: "hoger", vanster: "ner", ner: "vanster" }, "\\": { hoger: "ner", ner: "hoger", vanster: "upp", upp: "vanster" } };
  var STRALE_GENOM = { "~": 1, v: 1, _: 1, n: 1, F: 1, "5": 1 };
  function vridSpegel(e) {
    e.rikt = e.rikt === "/" ? "\\" : "/";
    Ljud.klick(); vibrera(15);
    poff(e.x + 8, e.y + 6, ["w", "y"], 5);
  }
  function beraknaStrale(e) {
    var tx = Math.round(e.x / RUTA), ty = Math.round(e.y / RUTA), r = e.def.rikt || "ner", sett = {};
    var pts = [[tx * RUTA + 8, ty * RUTA + 7]];
    e.traff = null;
    for (var n = 0; n < 90; n++) {
      var d = RIKT[r];
      tx += d[0]; ty += d[1];
      var cx = tx * RUTA + 8, cy = ty * RUTA + 7;
      if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD) { pts.push([cx - d[0] * 8, cy - d[1] * 8]); break; }
      var hit = null, liten = { x: cx - 3, y: cy - 3, w: 6, h: 6 };
      for (var i = 0; i < S.ent.length; i++) {
        var f = S.ent[i];
        if (f === e || !synlig(f)) continue;
        if (f.typ === "spegel" || f.typ === "ljusmal") { if (Math.round(f.x / RUTA) === tx && Math.round(f.y / RUTA) === ty) { hit = f; break; } }
        else if (f.typ === "haxa") { if (f.alfa > 0.5 && f.tillstand !== "besegrad" && overlapp(ruta(f), liten)) { hit = f; break; } }
        else if (f.fast && f.typ !== "mal" && overlapp(ruta(f), liten)) { hit = f; break; }
      }
      if (hit && hit.typ === "spegel") {
        var k = tx + "," + ty + r;
        pts.push([cx, cy]);
        if (sett[k]) break;
        sett[k] = 1;
        r = SPEGEL[hit.rikt][r];
        continue;
      }
      if (hit) { pts.push([cx, cy]); e.traff = hit; break; }
      var ch = S.karta[ty][tx];
      if (arFast(ch) && !STRALE_GENOM[ch]) { pts.push([cx - d[0] * 8, cy - d[1] * 8]); break; }
    }
    e.pts = pts;
    if (e.traff) stralTraff(e.traff);
  }
  function stralTraff(f) {
    if (f.typ === "ljusmal") {
      f.lysesNu = true;
      if (har(f.def.flagga)) return;
      f.glod += 2;
      if (S.tid % 6 === 0) poff(f.x + 8, f.y + 6, ["y", "w"], 2);
      if (f.glod < 60) return;
      satt(f.def.flagga);
      S.kartVer++; S.skak = 6;
      poang(100, f.x + 8, f.y - 6);
      Ljud.losning();
      if (f.def.text) efter(40, function () { visaDialog(f.def.text); });
      return;
    }
    if (f.typ === "haxa" && f.def.stralar && (f.tillstand === "svava" || f.tillstand === "kast")) {
      f.tillstand = "yr"; f.t = -(f.def.yrTid || 120);
      S.fskott = []; S.skak = 8; Ljud.krasch();
      poff(f.x + 16, f.y + 12, ["y", "w", "o"], 16);
      if (!S.sett["stral" + S.rumId]) { S.sett["stral" + S.rumId] = true; visaDialog(f.def.slocknaText || ["Solljuset träffar!", "Nu – slå till!"]); }
      else visaOmrade(f.def.slocknaKort || "Solljuset träffar!", 1500);
    }
  }
  function ritaStralar(g, ox, oy) {
    S.ent.forEach(function (e) {
      if (e.typ !== "solstrale" || !synlig(e) || !e.pts || e.pts.length < 2) return;
      g.save();
      g.globalCompositeOperation = "lighter";
      g.lineCap = "round"; g.lineJoin = "round";
      var flim = 0.25 + Math.sin(S.tid / 6) * 0.05;
      [[5, "rgba(255,210,90," + flim.toFixed(2) + ")"], [2, "rgba(255,245,190,0.75)"]].forEach(function (s) {
        g.lineWidth = s[0]; g.strokeStyle = s[1];
        g.beginPath();
        e.pts.forEach(function (q, i) { if (i) g.lineTo(q[0] + ox, q[1] + oy); else g.moveTo(q[0] + ox, q[1] + oy); });
        g.stroke();
      });
      var sl = e.pts[e.pts.length - 1];
      g.fillStyle = "rgba(255,240,170,0.5)"; g.beginPath(); g.arc(sl[0] + ox, sl[1] + oy, 3 + Math.sin(S.tid / 4), 0, 6.29); g.fill();
      g.restore();
    });
  }

  // ---------- Skeppsklockor (Sjöormen) ----------
  // En "haxa" med klockor: true dyker efter varje kast och kommer upp i en annan vak.
  // Ring i en "skeppsklocka" (vak: index i platser) – då kommer hon upp just där, alldeles förvirrad.
  function ringKlocka(e) {
    if (e.ring > 0) return;
    e.ring = 40;
    Ljud.klang("guld"); vibrera(20);
    poff(e.x + 8, e.y + 2, ["y", "w"], 6);
    var boss = S.ent.filter(function (b) { return b.typ === "haxa" && b.def.klockor && !b.borta && synlig(b); })[0];
    if (!boss || e.def.vak == null) return;
    if (boss.tillstand !== "svava" && boss.tillstand !== "kast" && boss.tillstand !== "forsvinn") return;
    if (boss.lockad != null) return;
    boss.lockad = e.def.vak;
    if (boss.tillstand === "forsvinn") { if (boss.t >= 15) boss.t = 14; }
    else { boss.tillstand = "forsvinn"; boss.t = 0; }
    S.fskott = [];
  }

  // ---------- Tidsspaken (Urverksugglan) ----------
  // Dra i spaken så stannar tiden en stund: allt utom du står stilla. Sedan måste spaken vevas upp.
  // En "orn" med tidstopp: true är av metall – den går bara att slå med käppen när tiden står still.
  function draTidsspak(e) {
    if (S.tidStopp > 0 || e.ladd > 0) {
      Ljud.klonk();
      visaOmrade(S.tidStopp > 0 ? "Tiden står redan still!" : "Spaken vevar upp sig – vänta lite...", 1200);
      return;
    }
    S.tidStopp = e.def.tid || 230;
    e.ladd = e.def.laddTid || 420;
    Ljud.krasch(); S.skak = 4; vibrera(40);
    poff(e.x + 8, e.y + 4, ["y", "w", "C"], 12);
    if (e.def.text && !S.sett["tidsspak" + S.rumId]) { S.sett["tidsspak" + S.rumId] = true; visaDialog(e.def.text); }
    else visaOmrade(e.def.stoppKort || "Tiden stannar!", 1200);
  }
  function urverkTraff(e) {
    if (S.tidStopp > 0 && e.hojd <= 20 && e.tillstand !== "traffad" && e.tillstand !== "besegrad" && e.tillstand !== "halsar") {
      ornTraff(e);
      S.tidStopp = 0;
      if (e.def.traffKort && e.hp > 0) visaOmrade(e.def.traffKort[Math.min(e.def.traffKort.length - 1, (e.def.hp || 4) - e.hp - 1)], 1500);
      return;
    }
    Ljud.klonk();
    if (!S.sett.urverkTips) { S.sett.urverkTips = true; visaDialog(e.def.skoldText || ["Käppen studsar mot metallen!", "Hon är för snabb. Kanske kan man stoppa tiden?"]); }
  }

  // ---------- Kanonen (Sjörövarön) ----------
  // Kanonen svänger sakta fram och tillbaka (svep: lista med håll, fart: bilder per steg).
  // Tryck A (eller slå/skjut på den) när den pekar rätt för att avfyra.
  // Kanonkulor fäller master ("mal" med kanon: true).
  var KANON_RIKT = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  function kanonSkjut(e) {
    if (e.vila > 0) { Ljud.klonk(); return; }
    var d = KANON_RIKT[e.r], l = Math.hypot(d[0], d[1]);
    S.skott.push({ x: e.x + 8 + d[0] / l * 14, y: e.y + 8 + d[1] / l * 14, vx: d[0] / l * 3.4, vy: d[1] / l * 3.4, liv: 110, typ: "kanonkula" });
    e.vila = 45; S.skak = 5; Ljud.bom(); vibrera(40);
    poff(e.x + 8 + d[0] / l * 12, e.y + 8 + d[1] / l * 12, ["L", "w", "e"], 12);
  }

  // ---------- Frön (Jättebönan) ----------
  // Tryck A (eller slå) vid ett frö för att vattna det: rutorna i rutor blir till (standard "%", en bönranka).
  function vattna(e) {
    var d = e.def;
    if (har(d.flagga)) { Ljud.klonk(); return; }
    if (d.pollen && !S.sp.pollen) { visaDialog(d.utanText || ["Knoppen är hårt stängd.", "Den behöver pollen. Hämta lite från en blomma!"]); return; }
    if (d.pollen) S.sp.pollen = false;
    satt(d.flagga);
    (d.rutor || []).forEach(function (q, i) {
      efter(8 + i * 6, function () { if (S.karta[q[1]]) { S.karta[q[1]][q[0]] = d.till || "%"; S.kartVer++; poff(q[0] * RUTA + 8, q[1] * RUTA + 8, ["l", "g", "w"], 6); Ljud.prassel(); } });
    });
    poff(e.x + 8, e.y + 4, d.pollen ? ["y", "o", "w"] : ["c", "C", "w"], 12); if (d.pollen) Ljud.ding(); else Ljud.plask();
    poang(50, e.x + 8, e.y - 4);
    efter(20 + (d.rutor || []).length * 6, function () { Ljud.losning(); if (d.text) visaDialog(d.text); });
  }

  // ---------- Vaggvisan (Jätten) ----------
  // Ett "troll" med vaggvisa: [färger] somnar när klangstenarna spelas i rätt ordning.
  function vaggvisa(farg) {
    var b = S.ent.filter(function (t) { return t.typ === "troll" && t.def.vaggvisa && synlig(t); })[0];
    if (!b || (b.tillstand !== "gar" && b.tillstand !== "laddar" && b.tillstand !== "rusar")) return;
    var o = b.def.vaggvisa;
    b.folj = (b.folj || []).concat(farg);
    var n = b.folj.length;
    if (o[n - 1] !== farg) { b.folj = farg === o[0] ? [farg] : []; if (!b.folj.length) efter(20, function () { Ljud.fel(); }); return; }
    if (n < o.length) return;
    b.folj = [];
    b.tillstand = "yr"; b.t = -(b.def.yrTid || 150);
    S.skak = 4;
    efter(10, function () { Ljud.losning(); });
    if (!S.sett["somn" + S.rumId]) { S.sett["somn" + S.rumId] = true; visaDialog(b.def.somnText || ["Jätten gäspar stort – och somnar!", "Slå till nu, innan han vaknar!"]); }
    else visaOmrade(b.def.somnKort || "Han somnar – slå till!", 1500);
  }

  // ---------- Fläktar (Drakön) ----------
  // En "flakt" blåser åt hållet rikt (tryck A eller slå för att vrida den). Fiendeskott av typen
  // "rok" som hamnar i vinden blåser med den – och träffar de en "haxa" med flaktar: true blir hon yr.
  var FLAKT_VARV = { hoger: "ner", ner: "vanster", vanster: "upp", upp: "hoger" };
  function vridFlakt(e) { e.rikt = FLAKT_VARV[e.rikt]; Ljud.klick(); poff(e.x + 8, e.y + 8, ["w", "L"], 4); }
  function beraknaVind(e) {
    var d = RIKT[e.rikt], tx = Math.round(e.x / RUTA), ty = Math.round(e.y / RUTA);
    e.strom = [];
    for (var n = 0; n < 20; n++) {
      tx += d[0]; ty += d[1];
      if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD) break;
      var ch = S.karta[ty][tx];
      if (arFast(ch) && !SKOTT_GENOM[ch]) break;
      var blockad = S.ent.some(function (f) { return f !== e && f.fast && f.typ !== "ballong" && synlig(f) && Math.round(f.x / RUTA) === tx && Math.round(f.y / RUTA) === ty; });
      if (blockad) break;
      e.strom.push([tx, ty]);
      S.vind[tx + "," + ty] = d;
    }
  }
  function vindPaSkott(q) {
    if (q.typ !== "rok" && q.typ !== "paketkast") return false;
    var d = S.vind && S.vind[Math.floor(q.x / RUTA) + "," + Math.floor(q.y / RUTA)];
    if (d) {
      q.vx = d[0] * 2.2; q.vy = d[1] * 2.2; q.vand = true; q.liv = Math.max(q.liv, 90);
      if (d[0] === 0) q.x += (Math.floor(q.x / RUTA) * RUTA + 8 - q.x) * 0.5; else q.y += (Math.floor(q.y / RUTA) * RUTA + 8 - q.y) * 0.5;
    }
    if (!q.vand) return false;
    var b = S.ent.filter(function (h) { return h.typ === "haxa" && h.def.flaktar && synlig(h) && h.alfa > 0.5; })[0];
    if (b && overlapp({ x: q.x - 3, y: q.y - 3, w: 6, h: 6 }, ruta(b))) {
      poff(q.x, q.y, ["E", "e", "L"], 10);
      if (b.tillstand === "svava" || b.tillstand === "kast") {
        b.tillstand = "yr"; b.t = -(b.def.yrTid || 130); S.fskott = []; S.skak = 6; Ljud.krasch();
        if (!S.sett["vind" + S.rumId]) { S.sett["vind" + S.rumId] = true; visaDialog(b.def.vindText || ["Röken blåser rakt tillbaka i hans näsa!", "Han nyser och blir alldeles yr. Slå till!"]); }
        else visaOmrade(b.def.vindKort || "ATJOO! Slå till!", 1500);
      }
      return "bort";
    }
    return true;
  }
  function ritaVind(g, ox, oy) {
    S.ent.forEach(function (e) {
      if (e.typ !== "flakt" || !synlig(e) || !e.strom) return;
      var d = RIKT[e.rikt];
      g.fillStyle = "rgba(255,255,255,0.35)";
      e.strom.forEach(function (q, i) {
        var f = ((S.tid * 1.5 + i * 7) % 16);
        var x = q[0] * RUTA + 8 + d[0] * (f - 8), y = q[1] * RUTA + 8 + d[1] * (f - 8);
        if (d[0]) { g.fillRect(x + ox - 2, y + oy - 3, 4, 1); g.fillRect(x + ox - 4, y + oy + 3, 3, 1); }
        else { g.fillRect(x + ox - 3, y + oy - 2, 1, 4); g.fillRect(x + ox + 3, y + oy - 4, 1, 3); }
      });
    });
  }

  // ---------- Kometen (Planetresan) ----------
  // En "orn" med komet: true flyger i en bana runt rummets mitt. Kraschar den in i en planet
  // ("sten" med planet: true) blir den liggande en stund – då går den att slå och skjuta.
  function kometKrock(e) {
    var gx = e.x + 16, gy = e.y + 20;
    var p = S.ent.filter(function (s) { return s.typ === "sten" && s.def.planet && synlig(s) && !s.rorelse && Math.hypot(s.x + 8 - gx, s.y + 8 - gy) < 17; })[0];
    if (!p) return false;
    e.tillstand = "sitt"; e.t = 0; e.hojd = 14; e.x = gx - 16; e.y = gy - 20 + 8;
    S.skak = 10; Ljud.krasch(); vibrera(50);
    poff(p.x + 8, p.y + 8, ["y", "o", "w", "r"], 20);
    p.tx = p.def.x; p.ty = p.def.y; p.x = p.tx * RUTA; p.y = p.ty * RUTA;
    if (!S.sett["komet" + S.rumId]) { S.sett["komet" + S.rumId] = true; visaDialog(e.def.kraschText || ["Kometen kraschar rakt in i planeten!", "Den ligger alldeles yr på golvet. Slå till!"]); }
    else visaOmrade(e.def.kraschKort || "KRASCH! Slå till!", 1500);
    return true;
  }

  // ---------- Frostörnen ----------
  // Cirklar högt, dyker mot spelaren och landar sedan på en klippa en stund.
  // Bara när den sitter går den att träffa – och bara med slangbellan.
  function uppdateraOrn(e) {
    var d = e.def, pb = spRuta(S.sp), f = bossFart(e);
    e.t++;
    switch (e.tillstand) {
      case "halsar":
        e.alfa = Math.min(1, e.t / 25);
        if (e.t === 25) {
          var forsta = !S.sett[S.rumId];
          S.sett[S.rumId] = true;
          halsa(e, forsta ? d.halsning : ["KRIIIEH! Tillbaka i mitt näste?"], d.namn || "Örnen", function () {
            e.tillstand = "cirkla"; e.t = 0; Ljud.musik("natt"); planeraHjalp(e);
            if (S.revansch && S.revansch.start == null) S.revansch.start = S.tid;
          });
        }
        break;
      case "cirkla": {
        var v = d.komet ? (e.vinkel = (e.vinkel || 0) + f / 70) : e.t / 50 * f, cx = BRED / 2 - 16, cy = SPELH / 2 - 20;
        e.x += (cx + Math.cos(v) * 80 - e.x) * 0.05;
        e.y += (cy + Math.sin(v) * 40 - e.y) * 0.05;
        e.vx = -Math.sin(v);
        e.hojd += (30 - e.hojd) * 0.05;
        if (d.komet && kometKrock(e)) break;
        if (e.t > (d.komet ? 360 : 150) / f) { e.tillstand = "dyk"; e.t = 0; e.mal = [pb.x + 5 - 16, pb.y + 3 - 28]; Ljud.morr(); }
        break;
      }
      case "dyk": {
        var dx = e.mal[0] - e.x, dy = e.mal[1] - e.y, dd = Math.hypot(dx, dy) || 1, sp = 2.4 * f;
        e.x += dx / dd * Math.min(dd, sp); e.y += dy / dd * Math.min(dd, sp);
        e.vx = dx;
        e.hojd = Math.max(4, e.hojd - 1.3);
        if (d.honung && honungKlibb(e)) break;
        if ((dd < 3 || e.t > 120) && (d.komet || d.honung)) { e.tillstand = "cirkla"; e.t = 0; break; }
        if (dd < 3 || e.t > 120) {
          e.tillstand = "landa"; e.t = 0;
          e.pinne = (e.pinne + 1 + ((Math.random() * (d.pinnar.length - 1)) | 0)) % d.pinnar.length;
        }
        break;
      }
      case "landa": {
        var pi = d.pinnar[e.pinne], tx = pi[0] * RUTA - 8, ty = pi[1] * RUTA - 8;
        var dx2 = tx - e.x, dy2 = ty - e.y, d2 = Math.hypot(dx2, dy2) || 1;
        e.x += dx2 / d2 * Math.min(d2, 1.7 * f); e.y += dy2 / d2 * Math.min(d2, 1.7 * f);
        e.vx = dx2;
        e.hojd += (14 - e.hojd) * 0.12;
        if (d2 < 1.5) { e.x = tx; e.y = ty; e.hojd = 14; e.tillstand = "sitt"; e.t = 0; }
        break;
      }
      case "sitt":
        if (e.t > 160 / f) { e.tillstand = "cirkla"; e.t = 0; Ljud.prassel(); }
        break;
      case "traffad":
        if (e.t > 30) {
          if (e.hp <= 0) { e.tillstand = "besegrad"; e.t = 0; Ljud.musik(null); }
          else { e.tillstand = "cirkla"; e.t = 0; }
        }
        break;
      case "besegrad":
        e.y -= 0.6; e.hojd += 0.4;
        e.alfa = Math.max(0, 1 - e.t / 70);
        if (e.t % 5 === 0) poff(e.x + 16, e.y + 16 - e.hojd, ["w", "C", "L"], 3);
        if (e.t === 70) {
          if (d.revansch) { slutRevansch(e); break; }
          Ljud.seger();
          monsterBesegrat(e, 300);
          visaDialog(d.slut || ["Örnen flyger sin väg."], null, function () {
            satt(d.flagga);
            e.borta = true;
            Ljud.musik(S.rum.musik || S.varld.musik || "lugn");
          });
        }
        break;
    }
    if (e.tillstand === "dyk" && e.hojd < 14 && overlapp(ruta(e), pb)) skada(1, ruta(e));
  }

  function ornTraff(e) {
    e.hp--;
    e.tillstand = "traffad"; e.t = 0;
    S.skak = 6;
    Ljud.traff();
    vibrera(40);
    poff(e.x + 16, e.y + 16 - e.hojd, ["w", "C", "y"], 12);
  }

  // ---------- Revansch ----------
  // En ekosten i ett besegrat bossrum väcker bossen igen, starkare och med tidtagning.
  function tidText(f) { var sek = Math.floor(f / 60); return Math.floor(sek / 60) + ":" + ("0" + (sek % 60)).slice(-2); }

  function startaRevansch(sten) {
    var b = sten.def.boss;
    if (S.revansch || !b) return;
    var def = {};
    Object.keys(b).forEach(function (k) { def[k] = b[k]; });
    def.revansch = def.revansch || (S.varldId + "_" + S.rumId);
    def.om = null; def.inte = null; def.flagga = null;
    def.x = def.x != null ? def.x : sten.def.x; def.y = def.y != null ? def.y : sten.def.y - 2;
    var e = skapaEntitet(def);
    S.ent.push(e);
    delete S.sett[S.rumId];
    S.revansch = { start: null, namn: def.namn, nyckel: def.revansch };
    Ljud.krasch(); vibrera(60); S.skak = 12;
    poff(sten.x + 8, sten.y + 6, ["w", "p", "C"], 20);
  }

  function slutRevansch(e) {
    if (e.def.rusning && S.rusning && S.rusning.i < S.rusning.bossar.length - 1) {
      e.borta = true;
      S.rusning.i++;
      poang(150, e.x + 16, e.y);
      Ljud.losning();
      visaOmrade("Nästa: " + S.rusning.bossar[S.rusning.i].namn, 1800);
      efter(100, spawnaRusning);
      return;
    }
    S.rusning = null;
    var r = S.revansch || { start: S.tid, namn: e.def.namn, nyckel: e.def.revansch };
    var tid = S.tid - (r.start == null ? S.tid : r.start);
    var fore = S.rekord[r.nyckel] && S.rekord[r.nyckel].tid;
    var nytt = !fore || tid < fore;
    if (nytt) S.rekord[r.nyckel] = { tid: tid, namn: r.namn };
    S.revansch = null;
    e.borta = true;
    poang(nytt ? 500 : 250, e.x + 16, e.y);
    Ljud.seger();
    spara();
    visaDialog([
      (r.namn || "Bossen") + " är besegrad igen!",
      "Tid: " + tidText(tid) + (nytt ? " – nytt rekord!" : " (ditt rekord är " + tidText(fore) + ")"),
      "Knacka på ekostenen igen om du vill försöka slå tiden."
    ], null, function () { Ljud.musik(S.rum.musik || S.varld.musik || "lugn"); });
  }

  // ---------- Häxan Grumla ----------
  // Svävar, kastar tre trollkulor och blir sedan yr en stund – då går hon att träffa.
  // Därefter försvinner hon och dyker upp på en annan plats.
  function uppdateraHaxa(e) {
    var d = e.def, pb = spRuta(S.sp), f = bossFart(e);
    e.t++;
    var mitt = [e.x + 16, e.y + 16];
    switch (e.tillstand) {
      case "halsar":
        e.alfa = Math.min(1, e.t / 25);
        if (e.t === 25) {
          var forsta = !S.sett[S.rumId];
          S.sett[S.rumId] = true;
          halsa(e, forsta ? d.halsning : (d.igen || ["Hihihi! Tillbaka för mer, lilla vän?"]), d.namn || "Häxan", function () {
            e.tillstand = "svava"; e.t = 0; Ljud.musik("natt");
            if (d.arstid && arstid() === d.arstid) bytArstid(null, 3);
            if (S.revansch && S.revansch.start == null) S.revansch.start = S.tid;
            planeraHjalp(e);
          });
        }
        break;
      case "svava":
        e.y = e.basY + Math.sin(S.tid / 15) * 2;
        if (d.smyg && smygSer(e)) break;
        if (d.ord && !e.ordKlar && plattorKlara()) { ordKlart(e); break; }
        if (d.arstid && arstid() === d.arstid) { arstidYr(e); break; }
        if (d.smyg) break;
        if (e.t > 90 / f) { e.tillstand = "kast"; e.t = 0; Ljud.morr(); }
        break;
      case "kast":
        if (e.t === 40) {
          var dx = pb.x + 5 - mitt[0], dy = pb.y + 3 - mitt[1], v = Math.atan2(dy, dx);
          [-0.35, 0, 0.35].forEach(function (o) { S.fskott.push({ x: mitt[0], y: mitt[1], vx: Math.cos(v + o) * 1.6 * f, vy: Math.sin(v + o) * 1.6 * f, liv: 220, typ: d.kast }); });
          Ljud.skott();
        }
        if (d.arstid && arstid() === d.arstid) { arstidYr(e); break; }
        if (e.t > 60) { e.tillstand = d.snackor || d.stralar || d.lykta || d.ord || d.flaktar || d.arstid || d.robot || d.ror || d.fargKrav || d.ballong || d.sparrar ? "svava" : d.klockor || d.smyg ? "forsvinn" : "yr"; e.t = 0; }
        break;
      case "yr":
        if (e.t > 130 / f) { e.tillstand = "forsvinn"; e.t = 0; }
        break;
      case "forsvinn":
        var gom = d.gomTid || 0;
        if (e.t <= 15) e.alfa = 1 - e.t / 15;
        if (gom && e.t > 15 + gom / 2 && e.t < 15 + gom && e.t % 8 === 0) { poff(e.x + 16, e.y + 26, ["n", "t", "y"], 4); Ljud.klick(); }
        if (e.t === 15) {
          var pl = d.platser || [[3, 2], [11, 2], [3, 7], [11, 7]], i;
          if (e.lockad != null) i = e.lockad;
          else do { i = (Math.random() * pl.length) | 0; } while (i === e.plats && pl.length > 1);
          e.plats = i; e.x = pl[i][0] * RUTA; e.y = e.basY = pl[i][1] * RUTA;
          if (d.snackor) S.ent.forEach(function (m) { if (m.typ === "mal" && m.def.snacka) { m.traffad = false; m.kvar = 0; } });
          if (d.ord) { e.ordKlar = false; S.ent.forEach(function (s) { if (s.typ === "sten") { s.rorelse = null; s.tx = s.def.x; s.ty = s.def.y; s.x = s.tx * RUTA; s.y = s.ty * RUTA; } }); }
          if (d.tal && S.summor && S.summor[0]) S.summor[0].summa = d.tal[Math.min(d.tal.length - 1, (d.hp || 3) - e.hp)];
          if (d.arstid && arstid() === d.arstid) { bytArstid(null, 3); visaOmrade(d.vinterKort || "Han blåser fram vintern igen!", 1800); }
          if (d.ror) blandaRor();
          if (d.vandBand && S.vaxel) { S.vaxel = false; S.kartVer++; visaOmrade(d.vandKort || "Banden vänder tillbaka!", 1500); }
          if (d.kopior) skapaKopior(e, i);
          if (d.smyg) e.blick = S.sp.x + 8 < e.x + 16 ? 1 : -1;
          poff(e.x + 16, e.y + 16, ["p", "P", "w"], 10);
        }
        if (e.t > 15 + gom) e.alfa = Math.min(1, (e.t - 15 - gom) / 15);
        else if (e.t > 15) e.alfa = 0;
        if (e.t >= 30 + gom) {
          if (e.lockad != null) {
            e.lockad = null; e.tillstand = "yr"; e.t = -(d.yrTid || 90);
            Ljud.krasch(); poff(e.x + 16, e.y + 20, ["c", "w", "C"], 14);
            if (d.lockText && !S.sett["lock" + S.rumId]) { S.sett["lock" + S.rumId] = true; visaDialog(d.lockText); }
            else visaOmrade(d.lockKort || "Hon blir alldeles förvirrad!", 1500);
          } else { e.tillstand = "svava"; e.t = 0; if (gom) Ljud.morr(); }
        }
        break;
      case "traffad":
        if (e.t > 30) {
          if (e.hp <= 0) { e.tillstand = "besegrad"; e.t = 0; Ljud.musik(null); S.fskott = []; }
          else { e.tillstand = "forsvinn"; e.t = 0; }
        }
        break;
      case "besegrad":
        e.alfa = Math.max(0, 1 - e.t / 70);
        if (e.t % 4 === 0) poff(mitt[0] + Math.random() * 16 - 8, mitt[1] + Math.random() * 16 - 8, ["p", "P", "l"], 3);
        if (e.t === 70) {
          if (d.revansch) { monsterBesegrat(e, 400); slutRevansch(e); break; }
          Ljud.seger();
          monsterBesegrat(e, 400);
          visaDialog(d.slut || ["Häxan försvinner i ett moln av lila rök."], null, function () {
            satt(d.flagga);
            e.borta = true;
            Ljud.musik(S.rum.musik || S.varld.musik || "lugn");
          });
        }
        break;
    }
  }
  // Spöklyktan: håll lyktan riktad mot en "haxa" med lykta: true tills hon sugs in och blir yr.
  function lyktaSug(e) {
    var d = e.def;
    if (!d.lykta || (e.tillstand !== "svava" && e.tillstand !== "kast") || e.alfa < 0.6) { e.sug = Math.max(0, (e.sug || 0) - 1.5); return; }
    var r = RIKT[S.sp.riktning], px = S.sp.x + 8, py = S.sp.y + 10, rx = e.x + 16 - px, ry = e.y + 16 - py;
    var langs = rx * r[0] + ry * r[1], tvars = Math.abs(rx * r[1] - ry * r[0]);
    if (langs > 6 && langs < 160 && tvars < 20) {
      e.sug = (e.sug || 0) + 1.3;
      if (S.tid % 4 === 0) S.partiklar.push({ x: e.x + 16 + (Math.random() * 12 - 6), y: e.y + 16, vx: -rx / 60, vy: -ry / 60, liv: 40, farg: Math.random() < 0.5 ? "C" : "w" });
      if (e.sug >= 90) {
        e.sug = 0; e.tillstand = "yr"; e.t = -(d.yrTid || 110);
        S.fskott = []; S.skak = 6; Ljud.krasch();
        if (!S.sett["lykta" + S.rumId]) { S.sett["lykta" + S.rumId] = true; visaDialog(d.lyktaText || ["Lyktan suger tag i honom!", "Nu är han yr – slå till!"]); }
        else visaOmrade(d.lyktaKort || "Lyktan drar i honom – slå till!", 1500);
      }
    } else e.sug = Math.max(0, (e.sug || 0) - 1.5);
  }
  function lyktaFinns() { return S.ent.some(function (e) { return e.typ === "haxa" && e.def.lykta && synlig(e) && e.tillstand !== "besegrad" && e.tillstand !== "halsar"; }); }
  function ritaLykta(g, ox, oy) {
    if (!S.sp || !lyktaFinns()) return;
    var r = RIKT[S.sp.riktning], px = S.sp.x + 8 + ox, py = S.sp.y + 10 + oy, nx = -r[1], ny = r[0];
    g.save(); g.globalCompositeOperation = "lighter";
    g.fillStyle = "rgba(190,240,255," + (0.12 + Math.sin(S.tid / 7) * 0.03).toFixed(2) + ")";
    g.beginPath(); g.moveTo(px + r[0] * 6, py + r[1] * 6);
    g.lineTo(px + r[0] * 150 + nx * 22, py + r[1] * 150 + ny * 22); g.lineTo(px + r[0] * 150 - nx * 22, py + r[1] * 150 - ny * 22);
    g.closePath(); g.fill(); g.restore();
  }

  // Räven: en "haxa" med smyg: true tittar åt ett håll (blick) och vänder sig ibland.
  // Ser hon dig (och du inte gömmer dig i högt gräs) kastar hon och springer iväg.
  // Bakifrån går hon att slå.
  function iHo() { return rutaUnder(S.sp) === "h"; }
  function smygSer(e) {
    var d = e.def;
    if (e.blick == null) e.blick = 1;
    e.vand = (e.vand || 0) + 1;
    if (e.vand > (d.vandTid || 170) / bossFart(e)) { e.vand = 0; e.blick = -e.blick; Ljud.prassel(); }
    var dx = (S.sp.x + 8) - (e.x + 16), dy = (S.sp.y + 10) - (e.y + 18);
    if (dx * e.blick > -6 && Math.abs(dx) < 150 && Math.abs(dy) < 70 && !iHo()) {
      e.tillstand = "kast"; e.t = 0; Ljud.morr();
      if (!S.sett["sedd" + S.rumId]) { S.sett["sedd" + S.rumId] = true; visaDialog(d.seddText || ["Där är du! Jag ser dig!"]); }
      else visaOmrade(d.seddKort || "Där är du!", 1200);
      return true;
    }
    return false;
  }
  function bakom(e) { return ((S.sp.x + 8) - (e.x + 16)) * (e.blick || 1) < -4; }

  // Bokstavsboss: när orden på plattorna är rätt stavade (rummets "molekyl") blir bossen yr.
  function ordKlart(e) {
    var d = e.def;
    e.ordKlar = true; e.tillstand = "yr"; e.t = -(d.yrTid || 160);
    S.fskott = []; S.skak = 8; Ljud.losning();
    poff(e.x + 16, e.y + 14, ["w", "y", "c"], 18);
    if (!S.sett["ord" + S.rumId]) { S.sett["ord" + S.rumId] = true; visaDialog(d.ordText || ["Ordet är rätt stavat!", "Nu – slå till!"]); }
    else visaOmrade(d.ordKort || "Rätt stavat – slå till!", 1500);
  }

  // Trollkarlen: en "haxa" med kopior: n gör n kopior av sig själv på andra platser.
  // Bara den riktiga har en skugga. Slår man en kopia försvinner alla och han flyttar sig.
  function skapaKopior(boss, utom) {
    S.ent.forEach(function (k) { if (k.typ === "kopia" && k.boss === boss) k.borta = true; });
    var pl = (boss.def.platser || []).map(function (p, i) { return i; }).filter(function (i) { return i !== utom; });
    for (var n = 0; n < boss.def.kopior && pl.length; n++) {
      var j = pl.splice((Math.random() * pl.length) | 0, 1)[0], p = boss.def.platser[j];
      S.ent.push({ def: { typ: "kopia", figur: boss.def.figur, byt: boss.def.byt }, typ: "kopia", boss: boss, x: p[0] * RUTA, y: p[1] * RUTA, basY: p[1] * RUTA, t: 0, alfa: 0, fast: false, borta: false, gang: 0, tillstand: "svava" });
    }
  }
  function uppdateraKopia(e) {
    var b = e.boss;
    if (b.borta || b.tillstand === "besegrad" || b.tillstand === "traffad" || !synlig(b)) { e.borta = true; return; }
    e.alfa = b.alfa; e.tillstand = b.tillstand === "kast" || b.tillstand === "yr" ? b.tillstand : "svava";
    e.y = e.basY + Math.sin(S.tid / 15 + e.x) * 2;
  }
  function kopiaTraff(e) {
    var b = e.boss;
    poff(e.x + 16, e.y + 14, ["p", "P", "w", "y"], 16); Ljud.klonk();
    S.ent.forEach(function (k) { if (k.typ === "kopia" && k.boss === b) k.borta = true; });
    if (!S.sett.kopiaTips) { S.sett.kopiaTips = true; visaDialog(b.def.kopiaText || ["Puff! Det var bara en kopia!", "Titta noga – bara den riktiga har en skugga."]); }
    else visaOmrade(b.def.kopiaKort || "Puff! En kopia!", 1200);
    if (b.tillstand === "svava" || b.tillstand === "kast" || b.tillstand === "yr") { b.tillstand = "forsvinn"; b.t = 0; }
  }

  function haxaTraff(e, kapp, vad) {
    if (e.def.fargKrav && (e.tillstand === "svava" || e.tillstand === "kast")) { fargTraff(e, kapp); return; }
    if (e.def.smyg && e.tillstand === "svava") {
      if (!bakom(e)) {
        Ljud.klonk();
        if (!S.sett.smygTips) { S.sett.smygTips = true; visaDialog(e.def.skoldText || ["Hon ser dig komma och hoppar undan!", "Smyg dig på henne bakifrån."]); }
        return;
      }
      e.tillstand = "yr";
    }
    if (e.def.kopior && (e.tillstand === "svava" || e.tillstand === "kast")) e.tillstand = "yr";
    if (e.def.bara && e.def.bara !== vad) {
      Ljud.klonk();
      poff(e.x + 16, e.y + 14, ["w", "C"], 6);
      if (!S.sett["baraTips" + e.def.bara]) { S.sett["baraTips" + e.def.bara] = true; visaDialog(e.def.eldText || ["Det biter inte!", "Han är gjord av is. Bara eld kan skada honom."]); }
      return;
    }
    if (e.tillstand === "yr") {
      e.hp -= kapp && S.saker.guldkapp ? 2 : 1;
      e.tillstand = "traffad"; e.t = 0;
      Ljud.traff(); vibrera(40); S.skak = 6;
      poff(e.x + 16, e.y + 14, ["p", "P", "y"], 12);
      if (e.def.traffKort && e.hp > 0) visaOmrade(e.def.traffKort[Math.min(e.def.traffKort.length - 1, (e.def.hp || 5) - e.hp - 1)], 1500);
    } else if (e.tillstand === "svava" || e.tillstand === "kast") {
      Ljud.klonk();
      if (!S.sett.haxTips) {
        S.sett.haxTips = true;
        visaDialog(e.def.skoldText || ["Häxan skyddas av en skimrande sköld!", "Vänta tills hon har kastat sina trollkulor – då blir hon yr en liten stund."]);
      }
    }
  }

  // =====================================================================
  // Tio världar till: årstider, sifferklossar, robot med pilar, sjunkande
  // näckrosor, färgblandning, rullband, vattenrör, pollen och honung,
  // luftballong och häckar som flyttar sig.
  // =====================================================================

  // Figurer som ligger platt på marken ritas under spelaren
  var PLATT = { honung: 1, pil: 1, robotmal: 1, ror: 1 };
  var MOT = { upp: "ner", ner: "upp", vanster: "hoger", hoger: "vanster" };

  // ---------- Årstider (Årstidsdalen) ----------
  // En värld med arstider: true har fyra årstider. Årstidsspaken byter till nästa.
  // Rutor som ändras: "~" vatten (is på vintern), "p" näckrosor (bara på sommaren),
  // "y" snödrivor (bara på vintern) och "l" lövväggar (löven faller på hösten).
  var ARSTIDER = ["var", "sommar", "host", "vinter"];
  var ARSTIDNAMN = { var: "Våren är här!", sommar: "Sommar!", host: "Hösten kommer...", vinter: "Vinter!" };
  function arstidIdx() { var v = S.flaggor["arstid_" + S.varldId]; return typeof v === "number" ? v : (S.varld.arstid || 0); }
  function arstid() { return S.varld && S.varld.arstider ? ARSTIDER[arstidIdx()] : null; }
  function arstidRuta(o, golv) {
    var a = arstid();
    if (o === "~") return a === "vinter" ? "i" : "~";
    if (o === "p") return a === "sommar" ? "p" : a === "vinter" ? "i" : "~";
    if (o === "y") return a === "vinter" ? "y" : golv;
    if (o === "l") return a === "var" || a === "sommar" ? "l" : "å";
    return null;
  }
  function tillampaArstid(tyst) {
    var r = S.rum, golv = r.golv || S.varld.golv || ".";
    for (var ty = 0; ty < RAD; ty++) for (var tx = 0; tx < KOL; tx++) {
      var ny = arstidRuta((r.karta[ty] || "")[tx], golv);
      if (ny) S.karta[ty][tx] = ny;
    }
    if (!tyst) S.kartVer++;
  }
  function bytArstid(e, till) {
    var gammal = arstidIdx(), ny = till != null ? till : (gammal + 1) % 4;
    S.flaggor["arstid_" + S.varldId] = ny;
    tillampaArstid();
    if (e && rutKrock(spRuta(S.sp))) {
      S.flaggor["arstid_" + S.varldId] = gammal; tillampaArstid();
      visaDialog(["Du står där det skulle bli is eller snö!", "Flytta dig lite och försök igen."]);
      return;
    }
    spara(); uppdateraVarldsfarger();
    if (e) {
      Ljud.ding(); S.skak = 4; vibrera(30);
      var pf = { var: ["P", "l", "w"], sommar: ["y", "l", "g"], host: ["o", "r", "y"], vinter: ["w", "C", "c"] }[ARSTIDER[ny]];
      for (var i = 0; i < 24; i++) S.partiklar.push({ x: Math.random() * BRED, y: Math.random() * SPELH * 0.6, vx: (Math.random() - 0.5) * 0.6, vy: 0.4 + Math.random() * 0.6, liv: 60 + Math.random() * 40, farg: pf[i % 3] });
      visaOmrade(ARSTIDNAMN[ARSTIDER[ny]], 1600);
      if (!S.sett.arstidTips) { S.sett.arstidTips = true; efter(20, function () { visaDialog(e.def.text || ["Spaken klickar – och årstiden byts!", "Vinter, vår, sommar och höst: varje årstid öppnar olika vägar."]); }); }
    }
  }
  function arstidYr(e) {
    var d = e.def;
    e.tillstand = "yr"; e.t = -(d.yrTid || 150); S.fskott = []; S.skak = 6; Ljud.krasch();
    poff(e.x + 16, e.y + 20, ["c", "C", "w"], 18);
    if (!S.sett["arstid" + S.rumId]) { S.sett["arstid" + S.rumId] = true; visaDialog(d.smaltText || ["Solen värmer – han börjar smälta!", "Slå till nu!"]); }
    else visaOmrade(d.smaltKort || "Han smälter – slå till!", 1500);
  }

  // ---------- Sifferklossar (Sifferlandet) ----------
  // Rummets summor: [{ rutor: [[x, y], [x, y]], summa: 7 }]. Plattorna i en grupp måste ha
  // sifferklossar (sten med tal: n) som tillsammans blir summan.
  function summaNu(g, stenar) {
    stenar = stenar || S.ent.filter(function (e) { return e.typ === "sten" && synlig(e) && !e.rorelse; });
    var sum = 0;
    for (var i = 0; i < g.rutor.length; i++) {
      var q = g.rutor[i], s = stenar.filter(function (x) { return x.tx === q[0] && x.ty === q[1]; })[0];
      if (!s) return null;
      sum += s.def.tal || 0;
    }
    return sum;
  }
  function visaSumma(e) {
    if (!S.summor) return;
    S.summor.forEach(function (g) {
      if (!g.rutor.some(function (q) { return q[0] === e.tx && q[1] === e.ty; })) return;
      var v = summaNu(g);
      if (v == null) return;
      var delar = g.rutor.map(function (q) { var s = S.ent.filter(function (x) { return x.typ === "sten" && x.tx === q[0] && x.ty === q[1]; })[0]; return s ? s.def.tal : "?"; });
      visaOmrade(delar.join(" + ") + " = " + v + (v === g.summa ? "" : " – men det ska bli " + g.summa + "!"), 2400);
      if (v !== g.summa) Ljud.fel();
    });
  }

  // ---------- Sjunkande näckrosor (Grodträsket) ----------
  // "e" är ett näckrosblad. Kliver man på det börjar det sjunka och blir efter en stund
  // vatten ("w"), som flyter upp igen senare. Trollet med plums: true plumsar i.
  function uppdateraSjunk() {
    var p = S.sp;
    if (!p || !S.karta || !S.sjunk) return;
    var ptx = Math.floor((p.x + 8) / RUTA), pty = Math.floor((p.y + 12) / RUTA), k0 = ptx + "," + pty;
    if (!p.ballong && rutaVid(ptx, pty) === "e" && !S.sjunk[k0]) { S.sjunk[k0] = { x: ptx, y: pty, t: 0, fas: 0 }; Ljud.plask(); }
    Object.keys(S.sjunk).forEach(function (k) {
      var q = S.sjunk[k];
      q.t++;
      if (q.fas === 0) {
        if (q.t % 12 === 0) S.ringar.push({ x: q.x * RUTA + 8, y: q.y * RUTA + 9, r: 3, liv: 30, max: 30 });
        if (q.t >= (S.rum.sjunkTid || 55)) {
          q.fas = 1; q.t = 0; S.karta[q.y][q.x] = "w"; S.kartVer++;
          Ljud.plask(); poff(q.x * RUTA + 8, q.y * RUTA + 8, ["c", "C", "w"], 10);
          S.ringar.push({ x: q.x * RUTA + 8, y: q.y * RUTA + 9, r: 4, liv: 40, max: 40 });
          var pb = spRuta(p);
          if (!p.ballong && overlapp(pb, { x: q.x * RUTA + 3, y: q.y * RUTA + 3, w: 10, h: 10 })) plumsa();
          S.ent.forEach(function (t) {
            if (t.typ !== "troll" || !t.def.plums || !synlig(t) || (t.tillstand !== "gar" && t.tillstand !== "laddar" && t.tillstand !== "rusar")) return;
            if (overlapp(ruta(t), { x: q.x * RUTA + 2, y: q.y * RUTA + 2, w: 12, h: 12 })) { t.tillstand = "yr"; t.t = -(t.def.yrTid || 0); S.skak = 10; Ljud.krasch(); poff(t.x + 16, t.y + 24, ["c", "C", "w"], 16); visaOmrade(t.def.fastKort || "Plask!", 1500); }
          });
        }
      } else if (q.t >= (S.rum.flytTid || 280)) {
        S.karta[q.y][q.x] = "e"; S.kartVer++; delete S.sjunk[k];
      }
    });
  }
  function plumsa() {
    var p = S.sp, s = p.sakert;
    Ljud.plask(); poff(p.x + 8, p.y + 12, ["c", "C", "w"], 14);
    if (s) { p.x = s.x; p.y = s.y; }
    p.glid = null;
    skada(1, { x: p.x + 8, y: p.y + 11.5, w: 0, h: 0 });
    p.knuff = 0;
    if (!S.sett.plumsTips) { S.sett.plumsTips = true; efter(5, function () { visaDialog(["Plask! Näckrosbladet sjönk!", "Bladen sjunker en stund efter att man klivit på dem. Gå vidare fort!"]); }); }
  }

  // ---------- Rullband (Postkontoret) ----------
  var BAND = { "→": [1, 0], "←": [-1, 0], "↑": [0, -1], "↓": [0, 1] };
  function bandRikt(ch) { var d = BAND[ch]; if (!d) return null; return S.vaxel ? [-d[0], -d[1]] : d; }
  function bandaSten(e) {
    var d = bandRikt(S.karta[e.ty][e.tx]);
    if (!d) { e.bandT = 0; return; }
    e.bandT = (e.bandT || 0) + 1;
    if (e.bandT < 26) return;
    e.bandT = 0;
    var nx = e.tx + d[0], ny = e.ty + d[1];
    if (!stenFri(nx, ny, e) || overlapp(spRuta(S.sp), { x: nx * RUTA + 1, y: ny * RUTA + 1, w: 14, h: 14 })) return;
    e.rorelse = { dx: d[0], dy: d[1], kvar: 16 }; e.tx = nx; e.ty = ny;
  }

  // ---------- Robot med pilar (Robotverkstaden) ----------
  // Tryck A på roboten så går den. På en pil ("pil", vrids med A) svänger den.
  // Kommer den fram till en "robotmal" sätts dess flagga. Haxa med robot: true blir yr
  // när roboten trycker på hennes av-knapp.
  function vridPil(e) { e.rikt = FLAKT_VARV[e.rikt]; Ljud.klick(); poff(e.x + 8, e.y + 8, ["y", "w"], 4); }
  function robotFri(tx, ty, e) {
    if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD) return false;
    if (arFast(S.karta[ty][tx])) return false;
    return !S.ent.some(function (f) { return f !== e && f.fast && synlig(f) && Math.round(f.x / RUTA) === tx && Math.round(f.y / RUTA) === ty; });
  }
  function robotKnapp(e) {
    if (e.gar) { robotHem(e); Ljud.klick(); return; }
    e.gar = true; e.steg = 0; e.studs = 0; e.rorelse = null;
    Ljud.ding(); poff(e.x + 8, e.y + 2, ["y", "c"], 6);
    if (!S.sett.robotTips) { S.sett.robotTips = true; visaDialog(e.def.text || ["Pip! Roboten börjar gå rakt fram.", "Där den kliver på en pil svänger den. Vrid pilarna med A!", "Tryck A på roboten igen om den ska börja om."]); }
  }
  function robotHem(e) {
    poff(e.x + 8, e.y + 8, ["L", "y", "w"], 8);
    e.gar = false; e.rorelse = null; e.tx = e.hem.x; e.ty = e.hem.y; e.x = e.tx * RUTA; e.y = e.ty * RUTA; e.rikt = e.hem.rikt;
  }
  function uppdateraRobot(e) {
    if (!e.gar) return;
    var sp = e.def.fart || 1;
    if (!e.rorelse) {
      var pa = function (f) { return synlig(f) && Math.round(f.x / RUTA) === e.tx && Math.round(f.y / RUTA) === e.ty; };
      var pil = S.ent.filter(function (f) { return f.typ === "pil" && pa(f); })[0];
      if (pil && pil.rikt !== e.rikt) { e.rikt = pil.rikt; Ljud.klick(); }
      var mal = S.ent.filter(function (f) { return f.typ === "robotmal" && pa(f); })[0];
      if (mal && mal.def.flagga && !har(mal.def.flagga)) {
        e.gar = false; satt(mal.def.flagga); poang(50, e.x + 8, e.y - 4);
        Ljud.losning(); S.skak = 6; poff(e.x + 8, e.y + 8, ["y", "w", "c"], 18);
        if (mal.def.text) efter(30, function () { visaDialog(mal.def.text); });
        return;
      }
      var r = RIKT[e.rikt], nx = e.tx + r[0], ny = e.ty + r[1];
      if (!robotFri(nx, ny, e)) {
        e.studs++; Ljud.klonk();
        if (e.studs > 5) { visaOmrade(e.def.trottKort || "Roboten blev snurrig och åkte hem!", 1600); robotHem(e); return; }
        e.rikt = MOT[e.rikt]; r = RIKT[e.rikt]; nx = e.tx + r[0]; ny = e.ty + r[1];
        if (!robotFri(nx, ny, e)) { robotHem(e); return; }
      }
      if (++e.steg > 140) { robotHem(e); return; }
      e.rorelse = { kvar: RUTA / sp, dx: r[0] * sp, dy: r[1] * sp }; e.tx = nx; e.ty = ny;
    } else {
      e.x += e.rorelse.dx; e.y += e.rorelse.dy; e.gang++;
      if (--e.rorelse.kvar <= 0) { e.rorelse = null; e.x = e.tx * RUTA; e.y = e.ty * RUTA; }
    }
    var b = S.ent.filter(function (h) { return h.typ === "haxa" && h.def.robot && synlig(h) && h.alfa > 0.5; })[0];
    if (b && (b.tillstand === "svava" || b.tillstand === "kast") && overlapp({ x: e.x + 3, y: e.y + 3, w: 10, h: 10 }, ruta(b))) {
      b.tillstand = "yr"; b.t = -(b.def.yrTid || 150); S.fskott = []; S.skak = 8; Ljud.krasch(); vibrera(40);
      poff(b.x + 16, b.y + 16, ["y", "L", "w"], 18);
      if (!S.sett["robot" + S.rumId]) { S.sett["robot" + S.rumId] = true; visaDialog(b.def.robotText || ["Roboten trycker på av-knappen!", "Nu är han avstängd en stund – slå till!"]); }
      else visaOmrade(b.def.robotKort || "Klick! Av-knappen – slå till!", 1500);
      robotHem(e);
    }
  }

  // ---------- RAM-spärrar (Moderkortet) ----------
  // Ett ramminne sitter fast i sin minnesplats med en spärr i änden. "sparr" har vak = index i
  // bossens "platser". En "haxa" med sparrar: true sitter alltid i en av minnesplatserna. Tryck
  // på spärren vid just den platsen (A, käppen eller slangbellan) så hoppar hon ur och blir yr.
  function sparrBoss() { return S.ent.filter(function (h) { return h.typ === "haxa" && h.def.sparrar && synlig(h) && !h.borta && h.alfa > 0.5; })[0]; }
  function bossPlats(b) {
    var pl = b.def.platser || [];
    for (var i = 0; i < pl.length; i++) if (Math.abs(pl[i][0] * RUTA - b.x) < 2 && Math.abs(pl[i][1] * RUTA - b.basY) < 2) return i;
    return -1;
  }
  function tryckSparr(e) {
    if (e.vila > 0) return;
    e.vila = 40; Ljud.klick(); vibrera(15);
    poff(e.x + 8, e.y + 5, ["w", "L"], 5);
    var b = sparrBoss();
    if (!b || (b.tillstand !== "svava" && b.tillstand !== "kast")) return;
    if (bossPlats(b) !== e.def.vak) {
      Ljud.klonk();
      if (!S.sett["sparrMiss" + S.rumId]) { S.sett["sparrMiss" + S.rumId] = true; visaDialog(b.def.missText || ["Klick! Spärren åker upp – men den minnesplatsen är tom.", "Tryck på spärren vid platsen där hon sitter!"]); }
      else visaOmrade(b.def.missKort || "Klick! Den platsen är tom.", 1400);
      return;
    }
    b.tillstand = "yr"; b.t = -(b.def.yrTid || 150); b.y = b.basY + 8;
    S.fskott = []; S.skak = 8; Ljud.krasch(); vibrera(40);
    poff(b.x + 16, b.y + 28, ["w", "y", "c"], 18);
    if (!S.sett["sparr" + S.rumId]) { S.sett["sparr" + S.rumId] = true; visaDialog(b.def.sparrText || ["Spärren fjädrar upp – och ramminnet hoppar ur sin plats!", "Nu är hon alldeles yr. Slå till!"]); }
    else visaOmrade(b.def.sparrKort || "Klick! Hon hoppar ur – slå till!", 1500);
  }

  // ---------- Vattenrör (Pussellandet) ----------
  // "kalla" sprutar vatten åt hållet rikt. "ror" (form: rak, horn, t eller kors) vrids med A
  // (last: true går inte att vrida). Når vattnet en "rormal" sätts dess flagga.
  var DIRV = [[0, -1], [1, 0], [0, 1], [-1, 0]], RIKTIDX = { upp: 0, hoger: 1, ner: 2, vanster: 3 };
  function rorOppningar(e) {
    var f = e.def.form || "rak", r = e.rot % 4;
    if (f === "kors") return [0, 1, 2, 3];
    if (f === "t") return [r, (r + 1) % 4, (r + 3) % 4];
    if (f === "horn") return [r, (r + 1) % 4];
    return r % 2 ? [0, 2] : [1, 3];
  }
  function vridRor(e) {
    if (e.def.last) { Ljud.klonk(); if (!S.sett.rorLast) { S.sett.rorLast = true; visaDialog(e.def.el ? ["Den här kopparbanan är lödd fast i kretskortet.", "Den går inte att vrida."] : ["Det här röret sitter fast med stora skruvar.", "Det går inte att vrida."]); } return; }
    e.rot = (e.rot + 1) % 4; Ljud.klick(); poff(e.x + 8, e.y + 8, ["L", "c"], 3);
  }
  function beraknaFlode() {
    var karta = {};
    S.ent.forEach(function (e) {
      if (e.typ === "ror") e.fylld = false;
      if ((e.typ === "ror" || e.typ === "rormal") && synlig(e)) karta[Math.round(e.x / RUTA) + "," + Math.round(e.y / RUTA)] = e;
    });
    S.ent.forEach(function (k) {
      if (k.typ !== "kalla" || !synlig(k)) return;
      var ko = [[Math.round(k.x / RUTA), Math.round(k.y / RUTA), RIKTIDX[k.def.rikt || "hoger"]]], sett = {};
      while (ko.length) {
        var q = ko.shift(), nx = q[0] + DIRV[q[2]][0], ny = q[1] + DIRV[q[2]][1], inn = (q[2] + 2) % 4, f = karta[nx + "," + ny];
        if (!f) continue;
        if (f.typ === "rormal") { f.fylldNu = true; continue; }
        var o = rorOppningar(f);
        if (o.indexOf(inn) < 0 || sett[nx + "," + ny]) continue;
        sett[nx + "," + ny] = 1; f.fylld = true;
        o.forEach(function (d) { if (d !== inn) ko.push([nx, ny, d]); });
      }
    });
    S.ent.forEach(function (m) {
      if (m.typ !== "rormal") return;
      var nu = !!m.fylldNu; m.fylldNu = false;
      if (nu && !m.fylld) rorKlart(m);
      m.fylld = nu;
    });
  }
  function rorKlart(m) {
    var d = m.def;
    if (m.def.el) { poff(m.x + 8, m.y + 6, ["y", "w", "c"], 14); Ljud.ding(); }
    else { poff(m.x + 8, m.y + 6, ["c", "C", "w"], 14); Ljud.plask(); }
    if (d.flagga && !har(d.flagga)) {
      satt(d.flagga); poang(50, m.x + 8, m.y - 4);
      efter(20, function () { Ljud.losning(); S.skak = 6; if (d.text) visaDialog(d.text); });
    }
    var b = S.ent.filter(function (h) { return h.typ === "haxa" && h.def.ror && synlig(h); })[0];
    if (b && (b.tillstand === "svava" || b.tillstand === "kast")) {
      b.tillstand = "yr"; b.t = -(b.def.yrTid || 160); S.fskott = []; S.skak = 8; Ljud.losning();
      poff(b.x + 16, b.y + 14, ["c", "C", "w"], 18);
      if (!S.sett["ror" + S.rumId]) { S.sett["ror" + S.rumId] = true; visaDialog(b.def.rorText || ["Vattnet sprutar rakt på honom!", "Nu – slå till!"]); }
      else visaOmrade(b.def.rorKort || "Plask! Slå till!", 1500);
    }
  }
  function blandaRor() {
    var ror = S.ent.filter(function (e) { return e.typ === "ror" && !e.def.last; });
    for (var forsok = 0; forsok < 30; forsok++) {
      ror.forEach(function (e) { e.rot = (Math.random() * 4) | 0; });
      beraknaFlode();
      if (!S.ent.some(function (m) { return m.typ === "rormal" && m.fylld; })) return;
    }
  }

  // ---------- Färger (Färgfabriken) ----------
  var FARGER = { rod: "r", gul: "y", bla: "b", orange: "o", gron: "g", lila: "p" };
  var FARGNAMN = { rod: "röd", gul: "gul", bla: "blå", orange: "orange", gron: "grön", lila: "lila" };
  var FARGBLAND = { "rod+gul": "orange", "gul+rod": "orange", "gul+bla": "gron", "bla+gul": "gron", "rod+bla": "lila", "bla+rod": "lila" };
  function doppa(e) {
    var ny = e.def.farg, gam = S.sp.farg, mix = gam && FARGBLAND[gam + "+" + ny];
    S.sp.farg = mix || ny;
    Ljud.plask(); poff(e.x + 8, e.y + 4, [FARGER[S.sp.farg], "w"], 10);
    if (mix) { Ljud.ding(); visaOmrade((FARGNAMN[gam] + " och " + FARGNAMN[ny] + " blir " + FARGNAMN[mix] + "!").replace(/^./, function (c) { return c.toUpperCase(); }), 2200); }
    else visaOmrade("Penseln är " + FARGNAMN[ny] + ".", 1500);
    if (!S.sett.fargTips) { S.sett.fargTips = true; efter(10, function () { visaDialog(["Du doppar penseln i hinken.", "Doppa den i två olika färger, så blandas de!", "Röd och gul blir orange. Gul och blå blir grön. Röd och blå blir lila."]); }); }
  }
  function malaPort(e) {
    var d = e.def;
    if (S.sp.farg === d.farg) {
      S.sp.farg = null; satt(d.flagga); e.borta = true;
      poang(50, e.x + 8, e.y - 4); Ljud.losning(); S.skak = 6;
      for (var i = 0; i < 26; i++) { var v = Math.random() * 6.28, sp = 0.5 + Math.random() * 1.8; S.partiklar.push({ x: e.x + 8, y: e.y + 8, vx: Math.cos(v) * sp, vy: Math.sin(v) * sp - 0.6, liv: 40 + Math.random() * 30, farg: FARGER[d.farg], tyngd: 0.04 }); }
      if (d.text) efter(30, function () { visaDialog(d.text); });
      return;
    }
    Ljud.klonk();
    visaDialog(["Porten är " + FARGNAMN[d.farg] + ". Den öppnas bara med " + FARGNAMN[d.farg] + " färg.", S.sp.farg ? "Din pensel är " + FARGNAMN[S.sp.farg] + "." : "Doppa penseln i hinkarna – två färger blir en ny!"]);
  }
  function fargBehov(e) { var k = e.def.fargKrav; return k[Math.min(k.length - 1, (e.def.hp || k.length) - e.hp)]; }
  function fargTraff(e, kapp) {
    var need = fargBehov(e);
    if (kapp && S.sp.farg === need) {
      S.sp.farg = null; e.tillstand = "yr"; e.t = -(e.def.yrTid || 130); S.fskott = []; S.skak = 6; Ljud.krasch();
      for (var i = 0; i < 22; i++) { var v = Math.random() * 6.28; S.partiklar.push({ x: e.x + 16, y: e.y + 14, vx: Math.cos(v) * 1.4, vy: Math.sin(v) * 1.4, liv: 40, farg: FARGER[need] }); }
      if (!S.sett["farg" + S.rumId]) { S.sett["farg" + S.rumId] = true; visaDialog(e.def.fargText || ["Plask! Färgen stänker över honom!", "Han blir alldeles yr av alla färger. Slå till!"]); }
      else visaOmrade(e.def.fargKort || "Plask! Slå till!", 1500);
      return;
    }
    Ljud.klonk();
    if (!S.sett["fargFel" + need]) { S.sett["fargFel" + need] = true; visaDialog(["Käppen glider av den gråa rocken.", "Pratbubblan visar vilken färg han inte tål: " + FARGNAMN[need] + "! Blanda den i hinkarna och slå honom med penseln."]); }
    else visaOmrade("Han vill inte ha " + (S.sp.farg ? FARGNAMN[S.sp.farg] : "en tom pensel") + " – det ska vara " + FARGNAMN[need] + "!", 1800);
  }

  // ---------- Pollen och honung (Bikupan) ----------
  function plockaPollen(e) {
    S.sp.pollen = true; Ljud.ding(); poff(e.x + 8, e.y + 4, ["y", "o", "w"], 10);
    if (!S.sett.pollenTips) { S.sett.pollenTips = true; visaDialog(e.def.text || ["Du skakar blomman – nu är du alldeles gul av pollen!", "Gå till en stängd knopp och tryck A, så slår den ut."]); }
    else visaOmrade("Pollen!", 1000);
  }
  function tippaKruka(e) {
    if (e.vila > 0) { Ljud.klonk(); visaOmrade("Krukan är tom – den fylls på snart.", 1400); return; }
    var p = e.def.pol || [Math.round(e.x / RUTA), Math.round(e.y / RUTA) + 1];
    S.ent.push({ def: { typ: "honung" }, typ: "honung", x: p[0] * RUTA, y: p[1] * RUTA, t: 0, liv: e.def.liv || 560, fast: false, borta: false, gang: 0 });
    e.vila = (e.def.liv || 560) + 60;
    Ljud.plask(); poff(p[0] * RUTA + 8, p[1] * RUTA + 8, ["y", "o", "Y"], 12);
    if (!S.sett.honungTips) { S.sett.honungTips = true; visaDialog(e.def.text || ["Honungen rinner ut i en klibbig pöl.", "Ställ dig vid pölen när hon dyker – så fastnar hon!"]); }
  }
  function honungKlibb(e) {
    var gx = e.x + 16, gy = e.y + 28;
    var h = S.ent.filter(function (q) { return q.typ === "honung" && !q.borta && Math.hypot(q.x + 8 - gx, q.y + 8 - gy) < 14; })[0];
    if (!h || e.hojd > 22) return false;
    e.tillstand = "sitt"; e.t = -(e.def.klibbTid || 60); e.hojd = 14; e.x = h.x + 8 - 16; e.y = h.y + 8 - 28;
    h.liv = Math.min(h.liv, 230);
    S.skak = 8; Ljud.krasch(); vibrera(40); poff(h.x + 8, h.y + 8, ["y", "o", "w"], 16);
    if (!S.sett["honung" + S.rumId]) { S.sett["honung" + S.rumId] = true; visaDialog(e.def.klibbText || ["Hon fastnar i honungen!", "Vingarna klibbar ihop. Slå till!"]); }
    else visaOmrade(e.def.klibbKort || "Fast i honungen – slå till!", 1500);
    return true;
  }

  // ---------- Luftballong (Ballongfärden) ----------
  // Tryck A vid ballongen för att kliva i. Den flyger med vinden från fläktarna och
  // landar där nästa ruta är mark. Krockar den med en "haxa" med ballong: true blir hon yr.
  function stigPa(e) {
    if (e.x !== e.hem.x || e.y !== e.hem.y) {
      // Ballongen hittar alltid hem
      S.sp.ballong = e; e.fast = false; flygHem(e, e.def.hemKort || "Ballongen flyger hem igen!");
      return;
    }
    var tx = Math.round(e.x / RUTA), ty = Math.round(e.y / RUTA), d = S.vind[tx + "," + ty];
    if (!d) { visaDialog(e.def.stillText || ["Det blåser inte vid ballongen.", "Vrid fläktarna så att vinden blåser på den!"]); return; }
    S.sp.ballong = e; e.hemLand = { x: S.sp.x, y: S.sp.y };
    e.flyg = { rikt: d, t: 0 }; e.fast = false;
    Ljud.hemlis(); poff(e.x + 8, e.y + 4, ["w", "C"], 8);
    if (!S.sett.ballongTips) { S.sett.ballongTips = true; visaOmrade("Iväg med vinden!", 1600); }
  }
  function flygHem(e, text) {
    e.flyg = { hem: true, t: 0 };
    if (text) visaOmrade(text, 1600);
  }
  function uppdateraBallong(e) {
    var f = e.flyg;
    if (!f) return;
    f.t++;
    if (f.hem) {
      var dx = e.hem.x - e.x, dy = e.hem.y - e.y, dd = Math.hypot(dx, dy);
      if (dd < 2) {
        e.x = e.hem.x; e.y = e.hem.y; e.flyg = null; e.fast = true;
        if (S.sp.ballong === e) { S.sp.ballong = null; S.sp.x = e.hemLand.x; S.sp.y = e.hemLand.y; }
        return;
      }
      e.x += dx / dd * 2; e.y += dy / dd * 2;
      return;
    }
    if (e.x % RUTA === 0 && e.y % RUTA === 0) {
      var tx = e.x / RUTA, ty = e.y / RUTA, w = S.vind[tx + "," + ty];
      if (w) f.rikt = w;
      var nx = tx + f.rikt[0], ny = ty + f.rikt[1];
      if (nx < 0 || ny < 0 || nx >= KOL || ny >= RAD) { flygHem(e, e.def.kantKort || "Vinden blåser tillbaka ballongen!"); return; }
      var ch = S.karta[ny][nx];
      if (ch !== "~" && !arFast(ch)) {
        // Landa: ballongen stannar här och spelaren kliver i land
        if (S.ent.some(function (q) { return q !== e && q.fast && synlig(q) && Math.round(q.x / RUTA) === nx && Math.round(q.y / RUTA) === ny; })) { flygHem(e, "Bonk! Ballongen studsar tillbaka."); return; }
        e.flyg = null; e.fast = true;
        S.sp.ballong = null; S.sp.x = nx * RUTA; S.sp.y = ny * RUTA - 4; S.sp.riktning = f.rikt[0] > 0 ? "hoger" : f.rikt[0] < 0 ? "vanster" : f.rikt[1] > 0 ? "ner" : "upp";
        Ljud.dorr(); poff(e.x + 8, e.y + 10, ["w", "C"], 8);
        if (e.def.landText && !S.sett["landa" + S.rumId + nx + ny]) { S.sett["landa" + S.rumId + nx + ny] = true; }
        return;
      }
      if (ch !== "~") { flygHem(e, "Bonk! Ballongen studsar tillbaka."); return; }
      if (f.t > 1200) { flygHem(e); return; }
    }
    e.x += f.rikt[0]; e.y += f.rikt[1];
    var b = S.ent.filter(function (h) { return h.typ === "haxa" && h.def.ballong && synlig(h) && h.alfa > 0.5; })[0];
    if (b && (b.tillstand === "svava" || b.tillstand === "kast") && overlapp({ x: e.x + 2, y: e.y - 14, w: 12, h: 22 }, ruta(b))) {
      b.tillstand = "yr"; b.t = -(b.def.yrTid || 160); S.fskott = []; S.skak = 10; Ljud.krasch(); vibrera(50);
      if (b.def.yrPlats) { b.x = b.def.yrPlats[0] * RUTA; b.y = b.basY = b.def.yrPlats[1] * RUTA; }
      poff(b.x + 16, b.y + 16, ["w", "C", "y"], 20);
      if (!S.sett["ballong" + S.rumId]) { S.sett["ballong" + S.rumId] = true; visaDialog(b.def.ballongText || ["BOING! Ballongen krockar med henne!", "Hon tumlar ner på ön. Skynda dig dit och slå till!"]); }
      else visaOmrade(b.def.ballongKort || "BOING! Slå till!", 1500);
      flygHem(e);
    }
  }
  function ritaBallong(g, e, ox, oy, fram) {
    var x = R(e.x + ox), y = R(e.y + oy + Math.sin(S.tid / 20) * (e.flyg ? 1 : 0.6)), k = Grafik.farg("k");
    var f1 = Grafik.farg(e.def.farg1 || "r"), f2 = Grafik.farg(e.def.farg2 || "y");
    if (fram) {
      g.fillStyle = k; g.fillRect(x + 2, y + 6, 12, 8);
      g.fillStyle = Grafik.farg("n"); g.fillRect(x + 3, y + 7, 10, 6);
      g.fillStyle = Grafik.farg("t"); g.fillRect(x + 3, y + 7, 10, 1); g.fillRect(x + 3, y + 10, 10, 1);
      g.fillStyle = Grafik.farg("N"); for (var i = 4; i < 13; i += 3) g.fillRect(x + i, y + 7, 1, 6);
      return;
    }
    if (!e.flyg) markSkugga(g, x, y + 2, 12);
    else { g.globalAlpha = 0.25; skugga(g, x + 2, y + 24, 12); g.globalAlpha = 1; }
    g.fillStyle = k; g.fillRect(x + 3, y - 3, 1, 9); g.fillRect(x + 12, y - 3, 1, 9);
    var cy = y - 12;
    g.fillStyle = k; g.beginPath(); g.ellipse(x + 8, cy, 10, 11, 0, 0, 6.29); g.fill();
    g.fillStyle = f1; g.beginPath(); g.ellipse(x + 8, cy, 9, 10, 0, 0, 6.29); g.fill();
    g.fillStyle = f2; g.fillRect(x + 5, cy - 10, 2, 20); g.fillRect(x + 10, cy - 10, 2, 20);
    g.fillStyle = f1; g.fillRect(x + 2, cy - 4, 1, 8); g.fillRect(x + 14, cy - 4, 1, 8);
    g.fillStyle = "rgba(255,255,255,0.45)"; g.fillRect(x + 3, cy - 6, 2, 4);
    g.fillStyle = k; g.fillRect(x + 5, cy + 9, 7, 2);
  }

  // ---------- Saker som kan tryckas på ----------
  var NYA_A = {
    arstidsspak: function (e) { bytArstid(e); },
    farghink: function (e) { doppa(e); },
    fargport: function (e) { malaPort(e); },
    pollenblomma: function (e) { plockaPollen(e); },
    honungskruka: function (e) { tippaKruka(e); },
    pil: function (e) { vridPil(e); },
    ror: function (e) { vridRor(e); },
    robot: function (e) { robotKnapp(e); },
    sparr: function (e) { tryckSparr(e); },
    ballong: function (e) { if (e.flyg) return false; stigPa(e); },
    kalla: function (e) { if (!e.def.text) return false; visaDialog(e.def.text, e.def.namn); },
    rormal: function (e) { if (!e.def.prat) return false; visaDialog(e.def.prat, e.def.namn); },
    talskylt: function () { return false; },
    robotmal: function () { return false; },
    honung: function () { return false; }
  };
  var NYA_SLAG = {
    arstidsspak: function (e) { bytArstid(e); },
    farghink: function (e) { doppa(e); },
    pollenblomma: function (e) { plockaPollen(e); },
    honungskruka: function (e) { tippaKruka(e); },
    pil: function (e) { vridPil(e); },
    ror: function (e) { vridRor(e); },
    robot: function (e) { robotKnapp(e); },
    sparr: function (e) { tryckSparr(e); },
    fargport: function () { Ljud.klonk(); },
    kalla: function () { Ljud.klonk(); },
    rormal: function () { Ljud.klonk(); },
    talskylt: function () { Ljud.klonk(); },
    ballong: function () { }
  };

  function ritaNy(g, e, x, y) {
    var d = e.def, F = Grafik.figur;
    switch (e.typ) {
      case "arstidsspak": {
        markSkugga(g, x, y, 12);
        g.drawImage(F("arstidsspak"), x, y);
        var a = arstidIdx(), v = -Math.PI / 2 + a * Math.PI / 2 + Math.PI / 4;
        g.strokeStyle = Grafik.farg("k"); g.lineWidth = 2;
        g.beginPath(); g.moveTo(x + 8, y + 7); g.lineTo(x + 8 + Math.cos(v) * 5, y + 7 + Math.sin(v) * 5); g.stroke(); g.lineWidth = 1;
        break;
      }
      case "farghink": markSkugga(g, x, y, 12); g.drawImage(F("farghink", false, { X: FARGER[d.farg] }), x, y); break;
      case "fargport": g.drawImage(F("fargport", false, { X: FARGER[d.farg] }), x, y); break;
      case "pollenblomma": markSkugga(g, x, y, 12); g.drawImage(F("pollenblomma", false, d.byt), x, y + (Math.sin(S.tid / 18 + e.x) > 0.6 ? -1 : 0)); break;
      case "honungskruka": markSkugga(g, x, y, 12); g.drawImage(F("honungskruka", e.vila > 0, e.vila > 0 ? { y: "n", o: "N" } : null), x, y); break;
      case "honung": {
        var a2 = Math.min(1, e.liv / 60);
        g.globalAlpha = a2;
        g.fillStyle = Grafik.farg("Y"); g.beginPath(); g.ellipse(x + 8, y + 10, 8, 5, 0, 0, 6.29); g.fill();
        g.fillStyle = Grafik.farg("y"); g.beginPath(); g.ellipse(x + 8, y + 9.5, 6.5, 3.8, 0, 0, 6.29); g.fill();
        g.fillStyle = Grafik.farg("w"); g.fillRect(x + 5, y + 8, 2, 1);
        g.globalAlpha = 1;
        break;
      }
      case "pil": {
        var vk = { hoger: 0, ner: Math.PI / 2, vanster: Math.PI, upp: -Math.PI / 2 }[e.rikt];
        g.drawImage(F("pilplatta"), x, y);
        g.save(); g.translate(x + 8, y + 8); g.rotate(vk); g.drawImage(F("pil"), -8, -8); g.restore();
        break;
      }
      case "robotmal": {
        var klar = d.flagga && har(d.flagga);
        if (!klar) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(120,220,255," + (0.12 + Math.sin(S.tid / 8) * 0.06).toFixed(2) + ")"; g.beginPath(); g.arc(x + 8, y + 8, 8, 0, 6.29); g.fill(); g.restore(); }
        g.drawImage(F("robotmal", false, klar ? { c: "l", C: "g" } : null), x, y);
        break;
      }
      case "robot": {
        markSkugga(g, x, y, 12);
        var steg = e.gar && (e.gang >> 3) % 2;
        g.drawImage(F(steg ? "robbi_2" : "robbi_1", e.rikt === "vanster", d.byt), x, y);
        if (e.gar && (S.tid >> 3) % 2) { g.fillStyle = Grafik.farg("r"); g.fillRect(x + 7, y, 2, 1); }
        break;
      }
      case "ror": {
        // el: true = en ledningsbana på ett kretskort (Moderkortet): koppar i stället för rör, ström i stället för vatten
        var plat = d.el ? Grafik.blanda(d.last ? "k" : "G", "B", 0.3) : Grafik.farg(d.last ? "E" : "e"), kant2 = Grafik.farg("k");
        var ledare = Grafik.farg(d.el ? "Y" : "L"), flode = d.el ? ((S.tid >> 2) % 2 ? "y" : "w") : ((S.tid >> 3) % 2 ? "c" : "b");
        g.fillStyle = kant2; g.fillRect(x + 1, y + 1, 14, 14);
        g.fillStyle = plat; g.fillRect(x + 2, y + 2, 12, 12);
        g.fillStyle = Grafik.farg(d.last ? "k" : "L"); [[3, 3], [12, 3], [3, 12], [12, 12]].forEach(function (q) { g.fillRect(x + q[0], y + q[1], 1, 1); });
        rorOppningar(e).forEach(function (o) {
          var r = DIRV[o];
          var bx = x + 5 + (r[0] > 0 ? 3 : r[0] < 0 ? -5 : 0), by = y + 5 + (r[1] > 0 ? 3 : r[1] < 0 ? -5 : 0);
          var bw = r[0] ? 8 : 6, bh = r[1] ? 8 : 6;
          g.fillStyle = kant2; g.fillRect(bx, by, bw, bh);
          g.fillStyle = ledare; g.fillRect(bx + (r[0] ? 0 : 1), by + (r[1] ? 0 : 1), bw - (r[0] ? 0 : 2), bh - (r[1] ? 0 : 2));
          if (e.fylld) { g.fillStyle = Grafik.farg(flode); g.fillRect(bx + (r[0] ? 0 : 2), by + (r[1] ? 0 : 2), bw - (r[0] ? 0 : 4), bh - (r[1] ? 0 : 4)); }
        });
        g.fillStyle = kant2; g.fillRect(x + 5, y + 5, 6, 6);
        g.fillStyle = e.fylld ? Grafik.farg(d.el ? flode : "c") : ledare; g.fillRect(x + 6, y + 6, 4, 4);
        break;
      }
      case "kalla": {
        markSkugga(g, x, y, 12);
        var vk2 = { hoger: 0, ner: Math.PI / 2, vanster: Math.PI, upp: -Math.PI / 2 }[d.rikt || "hoger"];
        g.save(); g.translate(x + 8, y + 8); g.rotate(vk2); g.drawImage(F(d.figur || "kran"), -8, -8); g.restore();
        if ((S.tid >> 2) % 6 === 0) poff(x + 8 + DIRV[RIKTIDX[d.rikt || "hoger"]][0] * 7 - 0, y + 8 + DIRV[RIKTIDX[d.rikt || "hoger"]][1] * 7, d.el ? ["y", "w"] : ["c", "C"], 1);
        break;
      }
      case "rormal": {
        markSkugga(g, x, y, 13);
        var full = e.fylld || (d.flagga && har(d.flagga));
        var rf = d.figur || "fontan";
        if (d.anim) rf = full ? d.anim[Math.floor(S.tid / 3) % d.anim.length] : d.anim[0];
        g.drawImage(F(rf, false, full ? null : { c: "E", C: "e", w: "L", P: "e", r: "E" }), x, y);
        if (e.fylld && S.tid % 6 === 0) S.partiklar.push({ x: e.x + 8, y: e.y + 2, vx: (Math.random() - 0.5) * 0.8, vy: -0.8, liv: 24, farg: d.el ? "w" : "C", tyngd: 0.06 });
        break;
      }
      case "sparr": {
        var sb = sparrBoss(), har2 = sb && bossPlats(sb) === d.vak && (sb.tillstand === "svava" || sb.tillstand === "kast");
        if (har2) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,90,80," + (0.18 + ((S.tid >> 3) % 2) * 0.16).toFixed(2) + ")"; g.beginPath(); g.arc(x + 8, y + 7, 9, 0, 6.29); g.fill(); g.restore(); }
        g.drawImage(F(e.vila > 0 ? "sparr_oppen" : "sparr"), x, y);
        break;
      }
      case "talskylt": {
        var txt = d.grupp != null && S.summor && S.summor[d.grupp] ? "=" + S.summor[d.grupp].summa : (d.text || "");
        if (!d.platt) markSkugga(g, x, y, 13);
        g.drawImage(F("talskylt"), x, y);
        var bred = txt.length * 7 - 1, sx = x + 8 - bred / 2;
        for (var i = 0; i < txt.length; i++) g.drawImage(F("siffra_" + txt[i], false, { w: "k" }), sx + i * 7, y + 3, 6, 10);
        break;
      }
    }
  }
  // Det spelaren bär: färg på penseln eller pollen
  function ritaBarna(g, ox, oy) {
    var p = S.sp;
    if (!p || p.ballong) return;
    var x = R(p.x + ox), y = R(p.y + oy);
    if (p.farg) {
      var hy = y - 5 + (Math.sin(S.tid / 10) > 0 ? 0 : 1);
      g.fillStyle = Grafik.farg("k"); g.fillRect(x + 11, hy, 5, 5); g.fillRect(x + 12, hy - 2, 1, 2);
      g.fillStyle = Grafik.farg(FARGER[p.farg]); g.fillRect(x + 12, hy + 1, 3, 3);
      g.fillStyle = Grafik.farg("n"); g.fillRect(x + 12, hy - 4, 1, 2);
    }
    if (p.pollen && S.tid % 5 === 0) S.partiklar.push({ x: p.x + 4 + Math.random() * 8, y: p.y + 2 + Math.random() * 8, vx: (Math.random() - 0.5) * 0.3, vy: 0.2, liv: 30, farg: Math.random() < 0.5 ? "y" : "o" });
  }

  // ---------- Framsteg (för kartan) ----------
  var BOSSTYPER = { troll: 1, skugga: 1, orn: 1, slutboss: 1, haxa: 1 };
  function rumFramsteg(vid, rid, f) {
    var r = VARLDAR[vid].rum[rid], kvar = 0, totalt = 0;
    function rakna(kat, klart) { totalt++; if (!klart) kvar++; if (f) { f[kat][1]++; if (klart) f[kat][0]++; } }
    ["klang", "facklor", "malen"].forEach(function (k) { if (r[k] && r[k].flagga) rakna("gator", har(r[k].flagga)); });
    if (r.platta) rakna("gator", har(r.platta));
    (r.saker || []).forEach(function (d) {
      if (d.typ === "kista") rakna("kistor", har(d.flagga));
      if ((d.typ === "kista" && d.innehall === "hjarta") || (d.typ === "sak" && d.sak === "hjarta")) rakna("hjartan", har(d.flagga));
      if (d.typ === "blomma") rakna("blommor", har(d.flagga));
      if (BOSSTYPER[d.typ] && d.flagga) rakna("bossar", har(d.flagga));
    });
    return { kvar: kvar, totalt: totalt };
  }
  function varldFramsteg(vid) {
    var v = VARLDAR[vid], f = { kistor: [0, 0], gator: [0, 0], bossar: [0, 0], blommor: [0, 0], hjartan: [0, 0], hemligheter: [0, 0] };
    Object.keys(v.rum).forEach(function (rid) { rumFramsteg(vid, rid, f); });
    (v.hemligheter || []).forEach(function (h) { f.hemligheter[1]++; if (S.besokt && S.besokt[vid + "|" + h.rum]) f.hemligheter[0]++; });
    var klart = 0, alla = 0;
    Object.keys(f).forEach(function (k) { klart += f[k][0]; alla += f[k][1]; });
    if (v.flugFlagga) { alla += 3; if (har(v.flugFlagga)) klart += 3; } // huvuduppdraget väger lite tyngre
    f.procent = alla ? Math.round(klart / alla * 100) : 100;
    f.klart = klart; f.alla = alla;
    return f;
  }

  // ---------- Facklan ----------
  // Bränner buskar, högt gräs och taggsnår framför dig, tänder lyktor och skrämmer små monster.
  var BRANNBAR = { b: 1, h: 1, q: 1, j: 1, N: 1 };
  function brannaRuta(tx, ty) {
    var ch = S.karta[ty][tx];
    if (ch === "q") { oppnaHemlis(tx, ty); return; }
    if (ch === "N") {
      // Isstatyn smälter: under den kan det finnas en hemlig gång eller något gömt
      Ljud.frys();
      poff(tx * RUTA + 8, ty * RUTA + 6, ["w", "C", "c"], 16);
      if (arDorr(tx, ty)) { oppnaHemlis(tx, ty); return; }
      var gomt = gomdVid(tx, ty);
      S.karta[ty][tx] = S.rum.golv || S.varld.golv || ".";
      S.kartVer++;
      poang(5, tx * RUTA + 8, ty * RUTA);
      if (gomt) Ljud.hemlis();
      return;
    }
    if (ch === "j" && arDorr(tx, ty)) { Ljud.tand(); oppnaHemlis(tx, ty); return; }
    var hem = gomdVid(tx, ty);
    S.karta[ty][tx] = ch === "j" ? (S.rum.golv || S.varld.golv || ".") : ".";
    S.kartVer++;
    Ljud.tand();
    poff(tx * RUTA + 8, ty * RUTA + 8, ["o", "y", "r", "e"], 14);
    poang(1);
    if (hem) Ljud.hemlis();
    else if (ch !== "j" && Math.random() < 0.08) poang(25, tx * RUTA + 8, ty * RUTA);
  }
  function arDorr(tx, ty) {
    return (S.rum.dorrar || []).some(function (d) { return (Array.isArray(d.x) ? d.x.indexOf(tx) >= 0 : d.x === tx) && d.y === ty; });
  }
  function svingaFackla() {
    var p = S.sp;
    if (p.facklaT > 0) return;
    p.facklaT = 18;
    Ljud.tand();
  }
  function facklaLagor() {
    var p = S.sp, pt = framfor(12);
    if (S.tid % 2 === 0) poff(pt.x + Math.random() * 6 - 3, pt.y + Math.random() * 6 - 3, ["o", "y", "r"], 2);
    if (p.facklaT !== 9) return;
    var b = { x: pt.x - 7, y: pt.y - 7, w: 14, h: 14 };
    for (var ty = Math.floor(b.y / RUTA); ty <= Math.floor((b.y + b.h) / RUTA); ty++) {
      for (var tx = Math.floor(b.x / RUTA); tx <= Math.floor((b.x + b.w) / RUTA); tx++) {
        if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD) continue;
        if (BRANNBAR[S.karta[ty][tx]]) brannaRuta(tx, ty);
      }
    }
    S.ent.forEach(function (e) {
      if (!synlig(e) || !overlapp(b, traffRuta(e))) return;
      if (e.typ === "fackla" && !e.tand) tandFackla(e);
      else if (e.typ === "bagge" || e.typ === "fladdermus" || e.typ === "krabba") {
        if (!djurSkada(e, 2)) return;
        e.borta = true; poff(e.x + 8, e.y + 8, ["o", "y", "w"], 10); Ljud.traff(); monsterBesegrat(e, e.def.poang || 10);
      }
      else if (e.typ === "haxa") haxaTraff(e, false, "eld");
    });
  }

  // ---------- Hemligheter ----------
  // Varje värld listar sina hemliga rum i "hemligheter" med en ledtråd. Ett rum
  // räknas som hittat när man har varit där. Nära en dold ingång glimmar det.
  function allaHemligheter() {
    var ut = [];
    Object.keys(VARLDAR).forEach(function (vid) { (VARLDAR[vid].hemligheter || []).forEach(function (h) { ut.push({ varld: vid, rum: h.rum, namn: h.namn, ledtrad: h.ledtrad }); }); });
    return ut;
  }
  function hemlisHittad2(h) { return !!(S.besokt && S.besokt[h.varld + "|" + h.rum]); }
  function hemlisHittad() {
    var alla = allaHemligheter(), n = alla.filter(hemlisHittad2).length;
    poang(300, S.sp.x + 8, S.sp.y - 4);
    Ljud.hemlis();
    visaOmrade("Hemlighet hittad! " + n + " av " + alla.length, 2800);
    if (n >= alla.length && !har("allaHemligheter")) {
      satt("allaHemligheter");
      efter(80, function () {
        Ljud.seger();
        visaDialog(["Du har hittat alla hemligheter i alla världar!", "Du är en riktig hemlighetsjägare."], null, function () {
          fa("hjarta", ["Du fick en hjärtbehållare!", "Belöningen för den som letar överallt."]);
        });
      });
    }
  }
  function glimmerHemlis() {
    var pcx = S.sp.x + 8, pcy = S.sp.y + 10;
    for (var ty = 0; ty < RAD; ty++) for (var tx = 0; tx < KOL; tx++) {
      var ch = S.karta[ty][tx];
      if (!(ch === "Z" || ((ch === "q" || ch === "K" || ch === "j" || ch === "N") && arDorr(tx, ty)))) continue;
      if (Math.hypot(tx * RUTA + 8 - pcx, ty * RUTA + 8 - pcy) > 60) continue;
      S.partiklar.push({ x: tx * RUTA + 3 + Math.random() * 10, y: ty * RUTA + 4 + Math.random() * 8, vx: 0, vy: -0.25, liv: 40, farg: Math.random() < 0.5 ? "y" : "w" });
    }
  }

  // ---------- Medhjälpare vid bossar ----------
  // Bossen kan ha "hjalpare": { namn, figur, byt, kast }. En stund in i striden kommer
  // hjälparen och kastar saker som gör bossen sårbar (aldrig i revansch eller rusning).
  function planeraHjalp(boss) {
    var h = boss.def.hjalpare;
    if (!h || boss.def.revansch || (boss.hjalpGanger || 0) >= 2) return;
    boss.hjalpGanger = (boss.hjalpGanger || 0) + 1;
    efter(boss.hjalpGanger === 1 ? 300 : 40, function () { kommHjalp(boss); });
  }
  function kommHjalp(boss) {
    if (boss.borta || !synlig(boss) || S.ent.some(function (e) { return e.typ === "hjalpare" && !e.borta; })) return;
    var h = boss.def.hjalpare;
    S.ent.push({ def: { typ: "hjalpare", namn: h.namn, figur: h.figur, byt: h.byt, kast: h.kast }, typ: "hjalpare",
      x: S.sp.x < BRED / 2 ? BRED - 16 : 0, y: 6, t: 0, liv: 1500, boss: boss, fast: false, borta: false, gang: 0, vx: 0 });
    visaOmrade(h.namn + " kommer till undsättning!", 2400);
    Ljud.hemlis();
  }
  function uppdateraHjalpare(e) {
    e.t++; e.liv--;
    var b = e.boss, slut = e.liv <= 0 || b.borta || !synlig(b) || b.tillstand === "besegrad" || b.fas === "besegrad" || b.fas === "sten";
    if (slut) {
      e.borta = true;
      poff(e.x + 8, e.y + 8, ["w", "y"], 10);
      if (!b.borta && b.tillstand !== "besegrad" && b.fas !== "besegrad") visaOmrade(e.def.namn + ": \"Lycka till, nu klarar du resten!\"", 2400);
      return;
    }
    var malX = klamp(S.sp.x, 8, BRED - 24), dx = klamp(malX - e.x, -1.1, 1.1);
    e.x += dx; e.vx = dx;
    e.y = 6 + Math.sin(e.t / 14) * 2;
    if (e.t % 75 === 40) kastaHjalp(e);
  }
  function kastaHjalp(e) {
    var mal = e.boss;
    if (mal.typ === "slutboss") {
      if (mal.fas !== "skold") return;
      var slackta = lyktorRunt().filter(function (f) { return !f.tand; });
      if (!slackta.length) return;
      slackta.sort(function (a, b) { return Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y); });
      mal = slackta[0];
    }
    var r = traffRuta(mal), tx = r.x + r.w / 2, ty = r.y + r.h / 2, sx = e.x + 8, sy = e.y + 10, d = Math.hypot(tx - sx, ty - sy) || 1;
    S.hskott.push({ x: sx, y: sy, vx: (tx - sx) / d * 2.6, vy: (ty - sy) / d * 2.6, mal: mal, typ: e.def.kast, liv: 180 });
    Ljud.skott();
  }
  function uppdateraHjalpskott() {
    S.hskott = S.hskott.filter(function (q) {
      q.x += q.vx; q.y += q.vy;
      if (!q.mal.borta && overlapp({ x: q.x - 3, y: q.y - 3, w: 6, h: 6 }, traffRuta(q.mal))) {
        hjalpTraff(q.mal);
        poff(q.x, q.y, HJALPFARG[q.typ] || ["w"], 8);
        return false;
      }
      return --q.liv > 0 && q.x > -10 && q.y > -10 && q.x < BRED + 10 && q.y < SPELH + 10;
    });
  }
  function hjalpTraff(m) {
    switch (m.typ) {
      case "troll":
        if (m.tillstand === "gar" || m.tillstand === "laddar" || m.tillstand === "rusar") { m.tillstand = "yr"; m.t = 0; S.skak = 8; Ljud.krasch(); }
        else Ljud.klonk();
        break;
      case "skugga": m.lyst = 220; Ljud.ding(); break;
      case "orn":
        if (m.def.tidstopp) { if (!(S.tidStopp > 0)) { S.tidStopp = 160; m.hojd = Math.min(m.hojd, 14); Ljud.krasch(); } break; }
        if (m.def.komet || m.def.honung) { if (m.tillstand === "cirkla" || m.tillstand === "dyk") { m.tillstand = "sitt"; m.t = 0; m.hojd = 14; Ljud.krasch(); } break; }
        if (m.tillstand === "cirkla" || m.tillstand === "dyk") { m.tillstand = "landa"; m.t = 0; Ljud.krasch(); } break;
      case "haxa":
        if (m.tillstand === "svava" || m.tillstand === "kast") {
          m.tillstand = "yr"; m.t = 0; Ljud.krasch();
          if (m.def.yrPlats) { m.x = m.def.yrPlats[0] * RUTA; m.y = m.basY = m.def.yrPlats[1] * RUTA; m.t = -(m.def.yrTid || 150); S.fskott = []; poff(m.x + 16, m.y + 24, ["c", "w", "C"], 18); }
        }
        break;
      case "fackla": tandFackla(m); break;
      default: Ljud.klonk();
    }
  }
  var HJALPFARG = { mynt: ["y", "Y"], konfetti: ["P", "y"], ljus: ["w", "y"], agg: ["w", "T"], bokstav: ["k", "w"], stjarna: ["y", "w"], bona: ["g", "l"], vatten: ["c", "C"], fisk: ["c", "b"], svamp: ["C", "c"], snacka: ["P", "w"], snoboll: ["w", "C"], glodsten: ["y", "o"], pollen: ["y", "o"], banan: ["y", "Y"], kokos: ["n", "t"], bult: ["L", "c"], socker: ["w", "P"], kloss: ["r", "y"], olja: ["E", "y"], kotte: ["n", "t"], farg: ["P", "y"], brev: ["w", "r"], honungsdroppe: ["y", "o"], vind: ["w", "C"], nyckelpiga: ["r", "k"], sol: ["y", "o"], skruv: ["L", "e"], siffra: ["w", "y"], bit: ["c", "w"] };

  // ---------- B-knappen: välj redskap ----------
  function harB(sak) { return sak === "eldsten" || sak === "issten" ? !!(S.saker[sak] && S.saker.slangbella) : !!S.saker[sak]; }
  function bytB() {
    var agda = BSAKER.filter(harB);
    if (!agda.length) return;
    var i = agda.indexOf(S.bSak);
    S.bSak = agda[(i + 1) % agda.length];
    Ljud.klick();
    visaOmrade("B: " + (SAKER[S.bSak] ? SAKER[S.bSak].namn : S.bSak), 1200);
  }
  function anvandB() {
    if (!harB(S.bSak)) S.bSak = BSAKER.filter(harB)[0] || null;
    switch (S.bSak) {
      case "slangbella": skjut("sten"); break;
      case "eldsten": skjut("eld"); break;
      case "issten": skjut("is"); break;
      case "bumerang": kastaBumerang(); break;
      case "bomber": laggBomb(); break;
      case "fackla": svingaFackla(); break;
      case "flojt": spelaFlojt(); break;
      case "flaskor": kastaFlaska(); break;
      case "syror": kastaFlaska("syra"); break;
    }
  }
  // Tomma flaskor kastas för hand (ingen slangbella behövs). Svarte Sam biter bara på dem.
  function kastaFlaska(typ) {
    var p = S.sp;
    if ((p.skottVila || 0) > 0) return;
    var d = RIKT[p.riktning];
    S.skott.push({ x: p.x + 8 + d[0] * 6, y: p.y + 10 + d[1] * 6, vx: d[0] * 3, vy: d[1] * 3, liv: 55, typ: typ || "flaska" });
    p.skottVila = 22;
    Ljud.skott();
  }
  // ---------- Alkemistens tavla (js/kemi.js) ----------
  function oppnaKemi() {
    S.foreKemi = S.lage;
    S.lage = "kemi";
    Kemi.oppna({
      poang: function (n) { poang(n); },
      ljud: function (ok) { if (ok) Ljud.ding(); else Ljud.fel(); },
      stang: function (r) {
        S.lage = "spel";
        K.a = false;
        if (r) kemiResultat(r);
      }
    });
  }
  // ---------- Räknemästarens tavla (js/matte.js) ----------
  function oppnaMatte() {
    S.lage = "matte";
    Matte.oppna({
      poang: function (n) { poang(n); },
      ljud: function (ok) { if (ok) Ljud.ding(); else Ljud.fel(); },
      stang: function (r) {
        S.lage = "spel";
        K.a = false;
        if (!r) return;
        medalj("matte", r);
        if (r.ratt > (S.flaggor.matteBast || 0)) { S.flaggor.matteBast = r.ratt; spara(); }
        if (r.ratt >= 5 && !har("matteKlar")) {
          satt("matteKlar");
          poang(1000);
          Ljud.seger();
          visaDialog(["Räknemästaren Ugo blinkar nöjt bakom glasögonen: \"Hoo! Du räknar som en riktig astronom!\"", "+1000 poäng!"], null, function () {
            fa("hjarta", ["Du fick en hjärtbehållare av Räknemästaren!", "Du orkar mer nu."]);
          });
        }
        if (r.ratt === r.totalt && !har("mattePerfekt")) {
          satt("mattePerfekt");
          poang(1500);
          visaOmrade("Alla rätt! +1500 poäng", 3500);
        }
      }
    });
  }

  // ---------- Mönsterkammaren (js/monster.js) ----------
  function oppnaMonster() {
    S.lage = "monster";
    Monster.oppna({
      poang: function (n) { poang(n); },
      ljud: function (ok) { if (ok) Ljud.ding(); else Ljud.fel(); },
      stang: function (r) {
        S.lage = "spel";
        K.a = false;
        if (!r) return;
        medalj("monster", r);
        if (r.ratt > (S.flaggor.monsterBast || 0)) { S.flaggor.monsterBast = r.ratt; spara(); }
        if (r.ratt >= 5 && !har("monsterKlar")) {
          satt("monsterKlar");
          poang(1000);
          Ljud.seger();
          visaDialog(["Flinga studsar av glädje: \"Wiii! Du ser mönster som en riktig iskristall!\"", "+1000 poäng!"], null, function () {
            fa("hjarta", ["Du fick en hjärtbehållare av Flinga!", "Du orkar mer nu."]);
          });
        }
        if (r.ratt === r.totalt && !har("monsterPerfekt")) {
          satt("monsterPerfekt");
          poang(1500);
          visaOmrade("Alla rätt! +1500 poäng", 3500);
        }
      }
    });
  }

  // ---------- Kunskapsakademin (js/akademi.js) och medaljer ----------
  var MEDALJAMNEN = [
    { id: "kemi", namn: "Periodiska systemet", ikon: "⚗️", plats: "Silverslottet – Alkemistens kammare, ovanför biblioteket" },
    { id: "matte", namn: "Formler", ikon: "📐", plats: "Skymningsskogen – Räknemästarens observatorium i Lyktbyn" },
    { id: "monster", namn: "Mönster", ikon: "❄️", plats: "Frostfjället – Mönsterkammaren i Frosses stuga" },
    { id: "geografi", namn: "Geografi", ikon: "🌍", plats: "Gläntan – Kunskapsakademin i Ylvas stuga" },
    { id: "ord", namn: "Ordgåtor", ikon: "🔤", plats: "Gläntan – Kunskapsakademin i Ylvas stuga" },
    { id: "engelska", namn: "Engelska", ikon: "🇬🇧", plats: "Gläntan – Kunskapsakademin i Ylvas stuga" },
    { id: "klocka", namn: "Klockan", ikon: "🕒", plats: "Gläntan – Kunskapsakademin i Ylvas stuga" },
    { id: "musik", namn: "Musikminnet", ikon: "🎵", plats: "Gläntan – Kunskapsakademin i Ylvas stuga" },
    { id: "syror", namn: "Syror och baser", ikon: "🧪", plats: "Bubbellabbet – Blandningsbordet i Labbhallen" }
  ];
  var MEDALJ = ["", "brons", "silver", "guld"], MEDALJIKON = ["", "🥉", "🥈", "🥇"], MEDALJPOANG = [0, 300, 600, 1000];
  function medaljer() { var n = 0; MEDALJAMNEN.forEach(function (m) { n += S.flaggor["medalj_" + m.id] || 0; }); return n; }
  // Ger medalj om minst 75 % var rätt och nivån är högre än den bästa medaljen hittills.
  function medalj(amne, r) {
    if (!r || !r.niva || !r.totalt || r.ratt / r.totalt < 0.75) return;
    var forr = S.flaggor["medalj_" + amne] || 0;
    if (r.niva <= forr) return;
    S.flaggor["medalj_" + amne] = r.niva;
    var m = MEDALJAMNEN.filter(function (x) { return x.id === amne; })[0];
    poang(MEDALJPOANG[r.niva]);
    Ljud.seger();
    spara();
    var rader = [MEDALJIKON[r.niva] + " Du fick " + MEDALJ[r.niva] + "medalj i " + m.namn + "! +" + MEDALJPOANG[r.niva] + " poäng."];
    if (r.niva < 3) rader.push("Prova nivån " + ["", "", "Medel", "Svår"][r.niva + 1] + " för att få " + MEDALJ[r.niva + 1] + ".");
    visaDialog(rader, null, r.niva === 3 ? function () { fa("hjarta", ["Guldmedaljen glänser – du fick en hjärtbehållare!", "Kunskap ger kraft."]); } : null);
  }
  function oppnaAkademi(amne) {
    S.lage = "akademi";
    Akademi.oppna(amne, {
      poang: function (n) { poang(n); },
      ljud: function (ok) { if (ok) Ljud.ding(); else Ljud.fel(); },
      stang: function (r) {
        S.lage = "spel";
        K.a = false;
        if (r) medalj(amne, r);
        if (amne === "syror" && r && r.ratt / r.totalt >= 0.75 && !S.saker.syror) {
          fa("syror", ["Du blandade till perfekta syraflaskor!", "Lägg dem på B och kasta. Professor Galenius tål inget annat."]);
        }
      }
    });
  }

  function kemiResultat(r) {
    medalj("kemi", r);
    if (r.ratt > (S.flaggor.kemiBast || 0)) { S.flaggor.kemiBast = r.ratt; spara(); }
    if (r.ratt >= 6 && !har("kemiKlar")) {
      satt("kemiKlar");
      poang(1000);
      Ljud.seger();
      visaDialog(["Alkemisten Agnes klappar händerna: \"Strålande! Du kan dina grundämnen!\"", "+1000 poäng!"], null, function () {
        fa("hjarta", ["Du fick en hjärtbehållare av alkemisten!", "Du orkar mer nu."]);
      });
    }
    if (r.ratt === r.totalt && !har("kemiPerfekt")) {
      satt("kemiPerfekt");
      poang(1500);
      visaOmrade("Alla rätt! +1500 poäng", 3500);
    }
  }

  function bossFart(e) { return (e.def.fart || 1) * (1 + 0.15 * (S.ngPlus || 0)); }
  // Bossarnas hälsning – hoppas över i bossrusningen
  function halsa(e, rader, namn, sedan) { if (e.def.tyst) sedan(); else visaDialog(rader, namn, sedan); }

  // ---------- Bumerang ----------
  var BUM_GENOM = { "~": 1, n: 1, v: 1, F: 1, C: 1, _: 1 };
  function kastaBumerang() {
    if (S.bum) return;
    var p = S.sp, d = RIKT[p.riktning];
    S.bum = { x: p.x + 8, y: p.y + 9, vx: d[0] * 3.2, vy: d[1] * 3.2, t: 0, tillbaka: false, bar: null, traffat: [] };
    Ljud.skott();
  }
  function uppdateraBumerang() {
    var b = S.bum;
    if (!b) return;
    b.t++;
    if (b.t % 8 === 0) Ljud.prassel();
    if (!b.tillbaka) {
      b.x += b.vx; b.y += b.vy;
      var ch = rutaVid(Math.floor(b.x / RUTA), Math.floor(b.y / RUTA));
      if (b.t > 28 || b.x < 0 || b.y < 0 || b.x > BRED || b.y > SPELH || (arFast(ch) && !BUM_GENOM[ch])) b.tillbaka = true;
    } else {
      var px = S.sp.x + 8, py = S.sp.y + 9, dx = px - b.x, dy = py - b.y, d = Math.hypot(dx, dy) || 1;
      b.x += dx / d * Math.min(d, 3.8); b.y += dy / d * Math.min(d, 3.8);
      if (d < 8) {
        if (b.bar) { b.bar.x = S.sp.x; b.bar.y = S.sp.y; }
        S.bum = null;
        return;
      }
    }
    if (b.bar) { b.bar.x = b.x - 8; b.bar.y = b.y - 8; return; }
    var ruta2 = { x: b.x - 4, y: b.y - 4, w: 8, h: 8 };
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if (!synlig(e) || b.traffat.indexOf(e) >= 0 || !overlapp(ruta2, traffRuta(e))) continue;
      b.traffat.push(e);
      switch (e.typ) {
        case "sak": case "blomma": case "hjartdroppe":
          if (e.typ === "hjartdroppe" && e.liv > 580) break;
          b.bar = e; b.tillbaka = true; Ljud.plock(); return;
        case "bagge": case "krabba": case "fladdermus":
          e.stel = 150; Ljud.klonk(); poff(e.x + 8, e.y + 4, ["y", "w"], 6); b.tillbaka = true; return;
        case "spak": vaxla(e); b.tillbaka = true; return;
        case "mal": traffaMal(e); b.tillbaka = true; return;
        case "klangsten": klinga(e); b.tillbaka = true; return;
        case "troll": case "skugga": case "orn": case "slutboss": Ljud.klonk(); b.tillbaka = true; return;
        default: if (e.fast) { b.tillbaka = true; return; }
      }
    }
  }

  // ---------- Bomber ----------
  function laggBomb() {
    if (S.bomb) return;
    var pt = framfor(8);
    S.bomb = { x: pt.x, y: pt.y, t: 100 };
    Ljud.klick();
  }
  function uppdateraBomb() {
    var b = S.bomb;
    if (b) {
      b.t--;
      if (b.t % 20 === 0 || (b.t < 30 && b.t % 6 === 0)) Ljud.blip();
      if (b.t <= 0) { S.bomb = null; explodera(b.x, b.y); }
    }
    S.smallar = S.smallar.filter(function (q) { return --q.t > 0; });
  }
  function explodera(x, y) {
    S.smallar.push({ x: x, y: y, t: 24 });
    Ljud.krasch(); Ljud.bom();
    S.skak = 14;
    vibrera(90);
    poff(x, y, ["y", "o", "r", "e"], 24);
    for (var ty = Math.floor(y / RUTA) - 2; ty <= Math.floor(y / RUTA) + 2; ty++) {
      for (var tx = Math.floor(x / RUTA) - 2; tx <= Math.floor(x / RUTA) + 2; tx++) {
        if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD) continue;
        if (Math.hypot(tx * RUTA + 8 - x, ty * RUTA + 8 - y) > 24) continue;
        var ch = S.karta[ty][tx];
        if (ch === "Z") {
          S.karta[ty][tx] = S.rum.golv || S.varld.golv || ".";
          S.kartVer++;
          satt(hemlisFlagga(tx, ty));
          poff(tx * RUTA + 8, ty * RUTA + 8, ["e", "L", "E"], 14);
          poang(20, tx * RUTA + 8, ty * RUTA);
        } else if (ch === "K" || ch === "q") oppnaHemlis(tx, ty);
        else if (ch === "j") brannaRuta(tx, ty);
        else if (ch === "b" || ch === "h") { S.karta[ty][tx] = "."; S.kartVer++; if (gomdVid(tx, ty)) Ljud.hemlis(); }
      }
    }
    S.ent.forEach(function (e) {
      if (!synlig(e)) return;
      var b = ruta(e), d = Math.hypot(b.x + b.w / 2 - x, b.y + b.h / 2 - y);
      if (d > 28) return;
      switch (e.typ) {
        case "bagge": case "krabba": case "fladdermus":
          e.borta = true; poff(e.x + 8, e.y + 8, ["w", "o"], 8); monsterBesegrat(e, 15); break;
        case "troll": if (e.tillstand === "yr") trollTraff(e, true); break;
        case "orn": if (e.tillstand === "sitt") ornTraff(e); break;
        case "slutboss": if (e.fas === "sten") { e.fas = "besegrad"; e.t = 0; Ljud.musik(null); } break;
      }
    });
    var pb = spRuta(S.sp);
    if (Math.hypot(pb.x + pb.w / 2 - x, pb.y + pb.h / 2 - y) < 18) skada(1, { x: x - 1, y: y - 1, w: 2, h: 2 });
  }

  // ---------- Fiendeskott (slutbossens mörkerkulor) ----------
  function uppdateraFiendeskott() {
    if (S.tidStopp > 0) return;
    var pb = spRuta(S.sp);
    S.fskott = S.fskott.filter(function (q) {
      q.x += q.vx; q.y += q.vy;
      if (q.x < 0 || q.y < 0 || q.x > BRED || q.y > SPELH) return false;
      var vs = vindPaSkott(q);
      if (vs === "bort") return false;
      var ch = rutaVid(Math.floor(q.x / RUTA), Math.floor(q.y / RUTA));
      if (arFast(ch) && !BUM_GENOM[ch]) { poff(q.x, q.y, ["v", "p"], 4); return false; }
      if (vs) return --q.liv > 0;
      if (overlapp({ x: q.x - 2, y: q.y - 2, w: 4, h: 4 }, pb)) { skada(1, { x: q.x - 1, y: q.y - 1, w: 2, h: 2 }); return false; }
      return --q.liv > 0;
    });
  }

  function uppdateraRedskap() {
    uppdateraHjalpskott();
    uppdateraBumerang();
    uppdateraBomb();
    uppdateraFiendeskott();
    uppdateraUtmaning();
  }

  // ---------- Slutbossen: Mörkerhjärtat ----------
  // 1. Skölden: tänd alla lyktor runt hjärtat (de står bortom lavan – eldstenar!)
  // 2. Ögat öppnas: träffa det. Efter en stund släcker hjärtat lyktorna igen.
  // 3. När det är slut på krafter förstenas det – spräng det med en bomb.
  function lyktorRunt() { return S.ent.filter(function (f) { return f.typ === "fackla" && synlig(f); }); }
  function uppdateraSlutboss(e) {
    var d = e.def, pb = spRuta(S.sp);
    e.t++;
    var mitt = [e.x + 16, e.y + 16];
    switch (e.fas) {
      case "halsar":
        e.alfa = Math.min(1, e.t / 40);
        if (e.t === 40) visaDialog(d.halsning || ["..."], d.namn, function () { e.fas = "skold"; e.t = 0; Ljud.musik("natt"); planeraHjalp(e); });
        break;
      case "skold": {
        e.y = d.y * RUTA + Math.sin(S.tid / 25) * 3;
        if (e.t % 130 === 0) {
          var dx = pb.x + 5 - mitt[0], dy = pb.y + 3 - mitt[1], dd = Math.hypot(dx, dy) || 1;
          S.fskott.push({ x: mitt[0], y: mitt[1], vx: dx / dd * 1.5, vy: dy / dd * 1.5, liv: 240 });
          Ljud.morr();
        }
        if (e.t % 420 === 200 && S.ent.filter(function (f) { return f.typ === "fladdermus" && synlig(f); }).length < 2) {
          S.ent.push(skapaEntitet({ typ: "fladdermus", x: d.x, y: d.y + 1 }));
        }
        var lyktor = lyktorRunt();
        if (lyktor.length && lyktor.every(function (f) { return f.tand; })) {
          e.fas = "oga"; e.t = 0;
          Ljud.losning(); S.skak = 8;
          visaOmrade("Skölden brister! Träffa ögat!", 2000);
        }
        break;
      }
      case "oga":
        e.y = d.y * RUTA + Math.sin(S.tid / 40) * 1.5;
        if (e.t > 420) {
          // Mörkerpuls: alla lyktor slocknar
          lyktorRunt().forEach(function (f) { f.tand = false; poff(f.x + 8, f.y + 6, ["v", "p"], 6); });
          e.fas = "skold"; e.t = 0;
          Ljud.slack(); S.skak = 10;
        }
        break;
      case "traffad":
        if (e.t > 30) {
          if (e.hp <= 0) {
            e.fas = "sten"; e.t = 0; Ljud.krasch(); S.skak = 12;
            S.fskott = [];
            if (!S.sett.stenTips) { S.sett.stenTips = true; visaDialog(["Mörkerhjärtat stelnar och blir till sten!", "Något riktigt kraftigt skulle kunna spräcka det..."]); }
          } else { e.fas = "oga"; e.t = Math.max(0, e.t2 || 0); }
        }
        break;
      case "sten":
        break;
      case "besegrad":
        e.alfa = Math.max(0, 1 - e.t / 100);
        if (e.t % 3 === 0) poff(mitt[0] + Math.random() * 20 - 10, mitt[1] + Math.random() * 20 - 10, ["y", "w", "C", "P"], 4);
        if (e.t === 100) {
          Ljud.seger();
          monsterBesegrat(e, 1000);
          S.ent.forEach(function (f) { if (f.typ === "fackla") { f.tand = true; f.kvar = 0; } });
          visaDialog((d.slut || []).concat(d.eftertexter || []), null, function () {
            satt(d.flagga);
            e.borta = true;
            Ljud.musik(S.rum.musik || S.varld.musik || "lugn");
            if (d.slutBanner) visaOmrade(d.slutBanner, 7000);
          });
        }
        break;
    }
    if ((e.fas === "skold" || e.fas === "oga") && overlapp(ruta(e), pb)) skada(1, ruta(e));
  }
  function slutbossTraff(e, kapp) {
    if (e.fas === "oga") {
      e.t2 = e.t;
      e.hp -= kapp && S.saker.guldkapp ? 2 : 1;
      e.fas = "traffad"; e.t = 0;
      Ljud.traff(); vibrera(40); S.skak = 6;
      poff(e.x + 16, e.y + 16, ["y", "w", "p"], 12);
    } else if (e.fas === "sten") {
      Ljud.klonk();
    } else Ljud.klonk();
  }

  // ---------- Utmaningar ----------
  // En utmaningssten: { typ: "utmaning", id, namn, slag: "monster" | "lyktor", antal, tid (sekunder), pris }
  function startaUtmaning(sten) {
    var d = sten.def;
    S.utmaning = { def: d, start: S.tid, slut: S.tid + d.tid * 60, dodade: 0, ute: 0 };
    Ljud.krasch(); S.skak = 6;
    visaOmrade(d.namn + " – kör!", 1600);
    if (d.slag === "lyktor") S.ent.forEach(function (f) { if (f.typ === "fackla") { f.tand = false; f.kvar = 0; } });
  }
  function uppdateraUtmaning() {
    var u = S.utmaning;
    if (!u) return;
    var d = u.def;
    if (d.slag === "monster") {
      var levande = S.ent.filter(function (e) { return e.def.utm && synlig(e); }).length;
      if (levande < 3 && u.ute < d.antal && S.tid % 30 === 0) {
        for (var forsok = 0; forsok < 20; forsok++) {
          var tx = 1 + ((Math.random() * (KOL - 2)) | 0), ty = 1 + ((Math.random() * (RAD - 2)) | 0);
          if (arFast(S.karta[ty][tx]) || Math.hypot(tx * RUTA - S.sp.x, ty * RUTA - S.sp.y) < 48) continue;
          var typ = u.ute % 4 === 3 ? "fladdermus" : "bagge";
          S.ent.push(skapaEntitet({ typ: typ, x: tx, y: ty, utm: true }));
          poff(tx * RUTA + 8, ty * RUTA + 8, ["w", "p"], 8);
          u.ute++;
          break;
        }
      }
      if (u.dodade >= d.antal) return vinnUtmaning();
    } else if (d.slag === "lyktor") {
      var lyktor = lyktorRunt();
      if (lyktor.length && lyktor.every(function (f) { return f.tand; })) return vinnUtmaning();
    }
    if (S.tid >= u.slut) {
      S.utmaning = null;
      S.ent.forEach(function (e) { if (e.def.utm) e.borta = true; });
      Ljud.fel();
      visaDialog(["Tiden tog slut!", "Tryck A på stenen för att försöka igen."]);
    }
  }
  function vinnUtmaning() {
    var u = S.utmaning, d = u.def, tid = S.tid - u.start;
    S.utmaning = null;
    var nyckel = "utm_" + d.id, fore = S.rekord[nyckel] && S.rekord[nyckel].tid, nytt = !fore || tid < fore;
    if (nytt) S.rekord[nyckel] = { tid: tid, namn: d.namn };
    var forsta = !har("utmKlar_" + d.id);
    satt("utmKlar_" + d.id);
    poang(nytt ? 300 : 150, S.sp.x + 8, S.sp.y - 4);
    Ljud.seger();
    spara();
    visaDialog([d.namn + " klarad!", "Tid: " + tidText(tid) + (nytt ? " – nytt rekord!" : " (rekord " + tidText(fore) + ")")], null, function () {
      if (forsta && d.pris) fa(d.pris, d.prisText);
    });
  }

  // ---------- Bossrusning ----------
  function startaRusning(sten) {
    S.rusning = { i: 0, bossar: sten.def.bossar };
    S.revansch = { start: null, namn: "Bossrusning", nyckel: "rusning" };
    Ljud.krasch(); S.skak = 10;
    spawnaRusning();
  }
  function spawnaRusning() {
    if (!S.rusning) return;
    var b = S.rusning.bossar[S.rusning.i], def = {};
    Object.keys(b).forEach(function (k) { def[k] = b[k]; });
    def.rusning = true; def.tyst = true; def.revansch = "rusning";
    S.ent.push(skapaEntitet(def));
    poff(def.x * RUTA + 16, def.y * RUTA + 16, ["w", "p", "r"], 20);
    // Alla lyktor tänds igen inför nästa boss
    S.ent.forEach(function (f) { if (f.typ === "fackla") { f.tand = true; f.kvar = 0; } });
  }

  // ---------- Snabbresor mellan portalerna ----------
  var resaRuta = document.getElementById("resa");
  // En meny med knappar: lista = [{ namn, gor: function }]
  function visaVal(rubrik, lista, stangText) {
    S.foreResa = S.lage;
    S.lage = "resa";
    document.getElementById("resaRubrik").textContent = rubrik;
    document.getElementById("resaStang").textContent = stangText || "Stanna här";
    var ruta3 = document.getElementById("resaLista");
    ruta3.innerHTML = "";
    lista.forEach(function (m, i) {
      var k = document.createElement("button");
      k.className = "stor" + (i === 0 ? " huvud" : "");
      k.textContent = m.namn;
      k.addEventListener("click", function () { stangResa(); m.gor(); });
      ruta3.appendChild(k);
    });
    resaRuta.hidden = false;
    spokTill = performance.now() + 350; // ett snabbt dubbeltryck på A ska inte välja något
    ruta3.firstChild.focus();
  }

  // ---------- Vindflöjten: res direkt till alla världar du har besökt ----------
  function resmal() {
    var ut = [];
    Object.keys(VARLDAR).forEach(function (vid) {
      var v = VARLDAR[vid];
      if (!v.resa || !harBesokt(vid)) return;
      if (v.resa.krav && !(S.besokt && S.besokt[vid + "|" + v.resa.krav])) return;
      ut.push({ namn: v.resa.namn || v.namn, till: { varld: vid, rum: v.resa.rum, x: v.resa.x, y: v.resa.y, riktning: "ner" } });
    });
    return ut;
  }
  function spelaFlojt() {
    if (S.lage !== "spel") return;
    Ljud.flojt();
    poff(S.sp.x + 8, S.sp.y + 4, ["C", "w", "c"], 14);
    var lista = resmal().map(function (m) {
      return { namn: m.namn, gor: function () { Ljud.hemlis(); gaGenomDorr(m.till); } };
    });
    efter(30, function () { visaVal("Vart ska vinden bära dig?", lista, "Stanna här"); });
  }

  // ---------- Stella på Pärlstranden ----------
  function stellaMeny() {
    var lista = [{ namn: "En resa till månen 🚀", gor: function () {
      Ljud.seger();
      gaGenomDorr({ rum: "manytan", x: 3, y: 5.4, riktning: "ner" });
    } }];
    if (!har("valHjarta")) lista.push({ namn: "Havets hjärta ❤", gor: function () {
      satt("valHjarta"); fa("hjarta", ["Du fick Havets hjärta!", "Det slår i takt med vågorna."]);
    } });
    if (!har("valGuld")) lista.push({ namn: "Guldregn ✨", gor: function () {
      satt("valGuld"); poang(1500, S.sp.x + 8, S.sp.y - 6); Ljud.seger();
      for (var i = 0; i < 40; i++) S.partiklar.push({ x: Math.random() * BRED, y: -Math.random() * 40, vx: 0, vy: 0.6 + Math.random(), liv: 160, farg: i % 2 ? "y" : "Y" });
      visaDialog(["Guld regnar från himlen och glittrar i sanden!", "+1500 poäng!"]);
    } });
    if (!har("valSandaler")) lista.push({ namn: "Vindsandaler 👟", gor: function () {
      satt("valSandaler"); fa("sandaler", ["Du fick vindsandaler!", "Nu springer du snabbare – som vinden över vågorna."]);
    } });
    visaVal("Välj något fantastiskt!", lista, "Kanske senare");
  }

  function oppnaResa(portal) {
    var lista = [{ namn: portal.def.till.namn || ((VARLDAR[portal.def.till.varld || S.varldId] || S.varld).namn + " (portalens väg)"), till: portal.def.till }];
    Object.keys(VARLDAR).forEach(function (vid) {
      var v = VARLDAR[vid];
      if (!v.resa || vid === S.varldId || vid === portal.def.till.varld || !harBesokt(vid)) return;
      if (v.resa.krav && !(S.besokt && S.besokt[vid + "|" + v.resa.krav])) return;
      lista.push({ namn: v.resa.namn || v.namn, till: { varld: vid, rum: v.resa.rum, x: v.resa.x, y: v.resa.y, riktning: "ner" } });
    });
    if (lista.length === 1) { gaGenomDorr(lista[0].till); return; }
    visaVal("Vart vill du resa?", lista.map(function (m) { return { namn: m.namn, gor: function () { gaGenomDorr(m.till); } }; }));
  }
  function stangResa() {
    resaRuta.hidden = true;
    S.lage = S.foreResa === "resa" ? "spel" : (S.foreResa || "spel");
    K.a = false;
  }
  document.getElementById("resaStang").addEventListener("click", stangResa);

  // ---------- Lyktor ----------
  function tandFackla(e) {
    if (e.tand) return;
    var fk = S.rum.facklor;
    e.tand = true;
    e.kvar = fk && fk.tid && !har(fk.flagga) ? fk.tid : 0;
    Ljud.tand();
    poang(5, e.x + 8, e.y);
    poff(e.x + 8, e.y + 6, ["y", "o", "w"], 8);
    if (!fk || !fk.flagga || har(fk.flagga)) return;
    var alla = S.ent.filter(function (f) { return f.typ === "fackla" && synlig(f); });
    if (!alla.every(function (f) { return f.tand; })) return;
    satt(fk.flagga);
    poang(100, e.x + 8, e.y - 6);
    alla.forEach(function (f) { f.kvar = 0; });
    efter(30, function () {
      Ljud.losning();
      S.ent.forEach(function (x) { if (x.typ === "kista" && synlig(x)) poff(x.x + 8, x.y + 8, ["y", "w", "c"], 16); });
    });
    if (fk.text) efter(70, function () { visaDialog(fk.text); });
  }

  function uppdateraFackla(e) {
    if (!e.tand || e.kvar <= 0) return;
    if (--e.kvar === 0) {
      e.tand = false;
      Ljud.slack();
      poff(e.x + 8, e.y + 5, ["e", "L"], 6);
    }
  }

  // ---------- Fladdermöss ----------
  function uppdateraFladdermus(e) {
    if (e.stel > 0) { if (--e.stel === 0) e.frusen = false; return; }
    e.t++;
    e.fas += 0.035;
    var pb = spRuta(S.sp), b = ruta(e), vx, vy;
    if (e.t % 170 > 125) {
      // Dyker mot spelaren en kort stund
      var dx = pb.x + 5 - (b.x + 5), dy = pb.y + 3 - (b.y + 4), d = Math.hypot(dx, dy) || 1;
      var nf = 1 + 0.2 * (S.ngPlus || 0);
      vx = dx / d * 1.05 * nf; vy = dy / d * 1.05 * nf;
    } else {
      vx = Math.cos(e.fas) * 0.6; vy = Math.sin(e.fas * 1.7) * 0.45;
    }
    e.x = klamp(e.x + vx, 0, BRED - 16);
    e.y = klamp(e.y + vy, 0, SPELH - 16);
    e.vx = vx;
    e.gang++;
    if (overlapp(ruta(e), spRuta(S.sp))) skada(1, ruta(e));
  }

  // ---------- Nattskuggan ----------
  // Skuggan går bara att träffa när den är nära en tänd lykta. Den försöker
  // blåsa ut lyktorna en efter en, så man får tända dem igen och lura dit den.
  function skuggaMitt(e) { var b = ruta(e); return [b.x + b.w / 2, b.y + b.h / 2]; }
  function iLjus(e) {
    if (e.lyst > 0) return true; // träffad av en lysande svamp
    var m = skuggaMitt(e);
    return S.ent.some(function (f) {
      return f.typ === "fackla" && f.tand && synlig(f) && Math.hypot(f.x + 8 - m[0], f.y + 6 - m[1]) < 40;
    });
  }
  function narmasteFackla(e) {
    var m = skuggaMitt(e), bast = null, bd = 1e9;
    S.ent.forEach(function (f) {
      if (f.typ !== "fackla" || !f.tand || !synlig(f)) return;
      var d = Math.hypot(f.x + 8 - m[0], f.y + 6 - m[1]);
      if (d < bd) { bd = d; bast = f; }
    });
    return bast;
  }
  function flyttaSkugga(e, dx, dy) {
    e.x = klamp(e.x + dx, -4, BRED - 28);
    e.y = klamp(e.y + dy, -4, SPELH - 30);
    if (Math.abs(dx) > 0.05) e.vx = dx;
  }

  function uppdateraSkugga(e) {
    if (e.lyst > 0) e.lyst--;
    var p = S.sp, tb = ruta(e), pb = spRuta(p);
    var m = skuggaMitt(e), pcx = pb.x + pb.w / 2, pcy = pb.y + pb.h / 2;
    e.t++;
    e.sarbar = iLjus(e);
    switch (e.tillstand) {
      case "halsar":
        e.alfa = Math.min(1, e.t / 25);
        if (e.t === 25) {
          var forsta = !S.sett[S.rumId];
          S.sett[S.rumId] = true;
          halsa(e, forsta ? e.def.halsning : ["Sssss... Tillbaka igen, lilla ljus?"], e.def.namn || "Skuggan", function () {
            e.tillstand = "svavar"; e.t = 0; Ljud.musik("natt"); planeraHjalp(e);
            if (S.revansch && S.revansch.start == null) S.revansch.start = S.tid;
          });
        }
        break;
      case "svavar": {
        var dx = pcx - m[0], dy = pcy - m[1], d = Math.hypot(dx, dy) || 1;
        var sf = bossFart(e);
        flyttaSkugga(e, dx / d * 0.42 * sf + Math.cos(S.tid / 30) * 0.25, dy / d * 0.42 * sf + Math.sin(S.tid / 23) * 0.25);
        if (e.t > 150) {
          var mal = narmasteFackla(e);
          if (mal) { e.mal = mal; e.tillstand = "blaser"; e.t = 0; Ljud.morr(); } else e.t = 90;
        }
        break;
      }
      case "blaser": {
        var f = e.mal;
        if (!f || !f.tand) { e.tillstand = "svavar"; e.t = 0; break; }
        var mx = f.x + 8 - m[0], my = f.y + 2 - m[1], md = Math.hypot(mx, my) || 1;
        if (md < 6) {
          f.tand = false;
          Ljud.slack();
          poff(f.x + 8, f.y + 6, ["e", "L", "v"], 12);
          e.tillstand = "svavar"; e.t = 0;
          break;
        }
        if (e.t > 400) { e.tillstand = "svavar"; e.t = 0; break; }
        flyttaSkugga(e, mx / md * 0.8 * (bossFart(e)), my / md * 0.8 * (bossFart(e)));
        break;
      }
      case "traffad":
        if (e.t > 36) {
          if (e.hp <= 0) { e.tillstand = "besegrad"; e.t = 0; Ljud.musik(null); }
          else { e.tillstand = "flyr"; e.t = 0; }
        }
        break;
      case "flyr":
        if (e.t <= 20) e.alfa = 1 - e.t / 20;
        if (e.t === 20) {
          // Dyker upp igen i det hörn som är längst från spelaren
          var horn = [[1, 1], [12, 1], [1, 6.5], [12, 6.5]], bast = horn[0], bd = -1;
          horn.forEach(function (h) { var d2 = Math.hypot(h[0] * RUTA + 16 - pcx, h[1] * RUTA + 16 - pcy); if (d2 > bd) { bd = d2; bast = h; } });
          e.x = bast[0] * RUTA; e.y = bast[1] * RUTA;
        }
        if (e.t > 20) e.alfa = Math.min(1, (e.t - 20) / 20);
        if (e.t >= 40) { e.tillstand = "svavar"; e.t = 60; }
        break;
      case "besegrad":
        e.alfa = Math.max(0, 1 - e.t / 70);
        if (e.t % 4 === 0) poff(m[0] + Math.random() * 16 - 8, m[1] + Math.random() * 16 - 8, ["v", "p", "w"], 3);
        if (e.t === 70 && e.def.revansch) { monsterBesegrat(e, 300); slutRevansch(e); break; }
        if (e.t === 70) {
          Ljud.seger();
          monsterBesegrat(e, 300);
          visaDialog(e.def.slut || ["Skuggan försvinner."], null, function () {
            satt(e.def.flagga);
            e.borta = true;
            S.ent.forEach(function (x) { if (x.typ === "fackla" && !x.tand) { x.tand = true; x.kvar = 0; poff(x.x + 8, x.y + 6, ["y", "o"], 6); } });
            Ljud.musik(S.rum.musik || S.varld.musik || "lugn");
          });
        }
        break;
    }
    if ((e.tillstand === "svavar" || e.tillstand === "blaser") && overlapp(tb, pb)) skada(1, tb);
  }

  function skuggaTraff(e, medSkott) {
    if (e.tillstand !== "svavar" && e.tillstand !== "blaser") return;
    if (e.sarbar) {
      e.hp -= S.saker.guldkapp && !medSkott ? 2 : 1;
      e.tillstand = "traffad"; e.t = 0;
      S.skak = 6;
      Ljud.traff();
      var m = skuggaMitt(e);
      poff(m[0], m[1], ["y", "w", "p"], 10);
    } else if (!S.sett.skuggTips) {
      S.sett.skuggTips = true;
      visaDialog(["Käppen susar rakt igenom skuggan!", "Den verkar bara gå att träffa där ljuset är starkt."]);
    }
  }

  function klinga(e) {
    e.glod = 40;
    Ljud.klang(e.def.farg);
    vaggvisa(e.def.farg);
    S.kodFoljd = (S.kodFoljd || []).concat(e.def.farg).slice(-10);
    (S.rum.koder || []).forEach(function (kod) {
      if (har(kod.flagga)) return;
      var n = kod.ordning.length, sist = S.kodFoljd.slice(-n);
      if (sist.length === n && sist.every(function (f, i) { return f === kod.ordning[i]; })) {
        satt(kod.flagga);
        S.kodFoljd = [];
        efter(40, function () {
          Ljud.losning();
          visaDialog(kod.text || ["Något hände!"], null, function () { if (kod.ger) fa(kod.ger, kod.gerText); });
        });
      }
    });
    var k = S.rum.klang;
    if (!k || har(k.flagga)) return;
    S.klangFoljd.push(e.def.farg);
    var n = S.klangFoljd.length;
    if (k.ordning[n - 1] !== e.def.farg) {
      S.klangFoljd = e.def.farg === k.ordning[0] ? [e.def.farg] : [];
      if (!S.klangFoljd.length) efter(25, function () { Ljud.fel(); });
      return;
    }
    if (n === k.ordning.length) {
      satt(k.flagga);
      poang(100, e.x + 8, e.y - 6);
      efter(40, function () {
        Ljud.losning();
        S.ent.forEach(function (x) { if (x.typ === "kista" && synlig(x)) poff(x.x + 8, x.y + 8, ["y", "w", "l"], 16); });
      });
      if (k.text) efter(80, function () { visaDialog(k.text); });
    }
  }

  function kollaPlock() {
    var pb = spRuta(S.sp);
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if ((e.typ !== "sak" && e.typ !== "hjartdroppe" && e.typ !== "blomma" && e.typ !== "guld") || !synlig(e) || !overlapp(pb, ruta(e))) continue;
      e.borta = true;
      if (e.typ === "guld") {
        if (e.def.flagga) satt(e.def.flagga);
        poang(e.def.varde || 100, e.x + 8, e.y);
        Ljud.ding();
        poff(e.x + 8, e.y + 8, ["y", "w", "Y"], 10);
        if (e.def.text) visaDialog(e.def.text);
        continue;
      }
      if (e.typ === "blomma") { plockaBlomma(e); return; }
      if (e.typ === "hjartdroppe") {
        // Plocka bara upp hjärtat när det har landat
        if (e.liv > 600 - 20) { e.borta = false; continue; }
        S.hjartan = Math.min(S.max, S.hjartan + (S.saker.ring ? 4 : 2));
        poang(5);
        Ljud.hjarta();
        poff(e.x + 8, e.y + 8, ["r", "P", "w"], 8);
      }
      else { satt(e.def.flagga); fa(e.def.sak, e.def.text); return; }
    }
  }

  function plockaBlomma(e) {
    satt(e.def.flagga);
    poang(50, e.x + 8, e.y);
    Ljud.hjarta();
    poff(e.x + 8, e.y + 8, ["P", "y", "w"], 12);
    var n = blommorHittade(), tot = allaBlommor().length;
    visaOmrade("Stjärnblomma " + n + " av " + tot, 2600);
    if (n >= tot && !har("allaBlommor")) {
      satt("allaBlommor");
      efter(40, function () {
        Ljud.seger();
        visaDialog([
          "Du har hittat alla stjärnblommor!",
          "De lyser starkare och starkare... och flätar sig själva till en krans runt ditt huvud.",
          "Det känns som om du kan orka med vad som helst nu."
        ], null, function () { fa("hjarta", ["Du fick en hjärtbehållare!", "Blomkransen glittrar svagt i håret."]); });
      });
    }
  }

  var TIDFRYS = { orn: 1, bagge: 1, krabba: 1, fladdermus: 1, haxa: 1, troll: 1 };
  function uppdateraEntiteter() {
    var stopp = S.tidStopp > 0;
    S.vind = {};
    if (S.harBand) for (var by = 0; by < RAD; by++) for (var bx = 0; bx < KOL; bx++) { var bdv = bandRikt(S.karta[by][bx]); if (bdv) S.vind[bx + "," + by] = bdv; }
    if (S.harRor) beraknaFlode();
    uppdateraSjunk();
    if (stopp) { if (--S.tidStopp === 0) { Ljud.klick(); visaOmrade("Tiden går igen!", 1000); } }
    else S.urTid = (S.urTid || 0) + 1;
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if (!synlig(e)) continue;
      if (stopp && TIDFRYS[e.typ]) continue;
      switch (e.typ) {
        case "solstrale": beraknaStrale(e); break;
        case "kanon":
          if (e.vila > 0) e.vila--;
          if (++e.svt >= (e.def.fart || 50)) { e.svt = 0; if (e.si + e.sdir < 0 || e.si + e.sdir >= e.svep.length) e.sdir = -e.sdir; e.si += e.sdir; e.r = e.svep[e.si]; Ljud.klick(); }
          break;
        case "flakt": beraknaVind(e); break;
        case "robot": uppdateraRobot(e); break;
        case "honung": if (--e.liv <= 0) { e.borta = true; poff(e.x + 8, e.y + 10, ["y", "Y"], 6); } break;
        case "honungskruka": case "sparr": if (e.vila > 0) e.vila--; break;
        case "ballong": break;
        case "kopia": uppdateraKopia(e); break;
        case "skeppsklocka": if (e.ring > 0) e.ring--; break;
        case "tidsspak": if (!(S.tidStopp > 0) && e.ladd > 0 && --e.ladd === 0) { Ljud.ding(); poff(e.x + 8, e.y + 4, ["y", "w"], 8); } break;
        case "ljusmal": if (e.glod > 0 && !e.lysesNu) e.glod--; e.lysesNu = false; break;
        case "bagge": case "krabba": uppdateraBagge(e); break;
        case "troll": uppdateraTroll(e); break;
        case "fackla": uppdateraFackla(e); break;
        case "fladdermus": uppdateraFladdermus(e); break;
        case "skugga": uppdateraSkugga(e); break;
        case "orn": uppdateraOrn(e); break;
        case "slutboss": uppdateraSlutboss(e); break;
        case "haxa": uppdateraHaxa(e); lyktaSug(e); break;
        case "hjalpare": uppdateraHjalpare(e); break;
        case "mal": if (e.traffad && e.kvar > 0 && --e.kvar === 0) { e.traffad = false; Ljud.slack(); } break;
        case "sten":
          if (e.rorelse) {
            e.x += e.rorelse.dx; e.y += e.rorelse.dy;
            if (--e.rorelse.kvar <= 0) { e.rorelse = null; e.x = e.tx * RUTA; e.y = e.ty * RUTA; stenStannat(e); }
          } else if (S.harBand) bandaSten(e);
          break;
        case "klangsten": if (e.glod > 0) e.glod--; break;
        case "hjartdroppe": if (--e.liv <= 0) e.borta = true; break;
        default: e.t++;
      }
      if (S.lage !== "spel") return;
    }
    S.ent.forEach(function (e) { if (e.typ === "ballong" && synlig(e)) uppdateraBallong(e); });
    S.ent = S.ent.filter(function (e) { return !(e.borta && (e.typ === "hjartdroppe" || e.typ === "honung")); });
  }

  function uppdateraPartiklar() {
    S.partiklar = S.partiklar.filter(function (q) {
      q.x += q.vx; q.y += q.vy; q.vy += q.tyngd || 0; q.vx *= 0.97; q.vy *= 0.97;
      return --q.liv > 0;
    });
    // Krusningar, prasslande gräs och poängtexter
    S.ringar = S.ringar.filter(function (q) { q.r += 0.25; return --q.liv > 0; });
    S.texter = S.texter.filter(function (q) { q.y -= 0.35; return --q.liv > 0; });
    for (var k in S.prassel) { if (--S.prassel[k] <= 0) delete S.prassel[k]; }
    // Ibland vakar en fisk
    if (S.vattenRutor && S.vattenRutor.length && Math.random() < 0.012) {
      var v = S.vattenRutor[(Math.random() * S.vattenRutor.length) | 0];
      S.ringar.push({ x: v[0] * RUTA + 4 + Math.random() * 8, y: v[1] * RUTA + 4 + Math.random() * 8, r: 1, liv: 60, max: 60 });
    }
  }

  // ---------- Huvudloopen ----------
  function uppdatera() {
    S.tid++;
    if (S.skak > 0) S.skak--;
    if (S.tonaIn > 0) S.tonaIn--;
    switch (S.lage) {
      case "spel":
        if (S.nyHemlis) { S.nyHemlis = null; hemlisHittad(); }
        if (S.tid % 20 === 0) glimmerHemlis();
        if (S.rum.drag && S.tid % 5 === 0) {
          var dr = RIKT[S.rum.drag];
          S.partiklar.push({ x: Math.random() * BRED, y: 2 * RUTA + Math.random() * 7 * RUTA, vx: dr[0] * 1.3, vy: dr[1] * 1.3, liv: 70, farg: Math.random() < 0.5 ? "L" : "e" });
        }
        for (var i = S.timers.length - 1; i >= 0; i--) {
          if (--S.timers[i].t <= 0) { var f = S.timers[i].f; S.timers.splice(i, 1); f(); }
        }
        if (S.lage !== "spel") break;
        uppdateraSpelare();
        if (S.lage === "spel") uppdateraSkott();
        if (S.lage === "spel") uppdateraRedskap();
        if (S.lage === "spel") uppdateraEntiteter();
        uppdateraPartiklar();
        break;
      case "dialog": uppdateraDialog(); uppdateraPartiklar(); break;
      case "byte": uppdateraByte(); break;
      case "svimmar": uppdateraSvimma(); break;
      case "fest": uppdateraFest(); break;
    }
  }

  // ---------- Ritning ----------
  // Modern stil: marken ritas i lager till en sparad bild (mark, mjuka kanter,
  // skuggor, sedan träd/stenar ovanpå) och ritas om bara när något ändras.
  var MARKBAS = { p: "~", e: "~", w: "~", "4": "t", T: ".", "#": ".", I: ".", b: ".", s: ".", D: ".", M: ".", X: "P", n: "~", Y: ".", q: ".", Z: ".", N: ".", U: ".", J: ".", E: ".", f: ".", x: "=", r: ".", g: ".", "1": ".", "2": ".", "3": ".", "6": ".", "9": ".", "*": ".", "5": ".", "^": ".", "Ä": ".", "Å": ".", "$": "." };
  var KASTAR = { T: 1, H: 1, d: 1, W: 1, D: 1, V: 1, L: 1, R: 1, "8": 1, "&": 1, "@": 1, "!": 1, "{": 1, "/": 1, "[": 1, "ö": 1 };
  var SKUGGSAK = { "6": [6, 2.2], "9": [5, 2], "3": [7, 2.6], Z: [7.5, 2.6], q: [6.5, 2.2], K: [7.5, 2.4], Y: [6, 2.2], T: [7, 2.8], D: [6, 2.4], M: [7, 2.6], "#": [7.5, 2.4], I: [5.5, 2], b: [6.5, 2.2], s: [4, 1.6], X: [6, 2], "Ä": [5, 2], "Å": [6.5, 2.2], "$": [7, 2] };
  var STIGLIK = { ":": 1, S: 1, _: 1 };
  var GRASLIK = { ".": 1, ",": 1, T: 1, b: 1, s: 1, "#": 1, I: 1, D: 1, M: 1, m: 1, h: 1, q: 1, K: 1 };
  var VATTEN = { "~": 1, n: 1, v: 1, p: 1, e: 1, w: 1 };
  var kartBild = { duk: null, nyckel: "" };

  function vattenBild() { return MODERN ? Math.floor(S.tid / 12) % 6 : Math.floor(S.tid / 28) % 3; }
  function rutOppen(ch) {
    if (ch === "G") return grindOppen();
    if (ch === "L") return lasOppet();
    if (ch === "A") return S.vaxel || vaxelKlar();   // nere = öppen
    if (ch === "B") return !S.vaxel || vaxelKlar();
    if (ch === "(") return S.vaxel || vaxelKlar();   // häck med rosor: nere när växeln är på
    if (ch === ")") return !S.vaxel || vaxelKlar();  // häck med blåklockor: nere när växeln är av
    if (BAND[ch]) return S.vaxel;                    // rullbandet går baklänges
    return false;
  }
  function variant(tx, ty) { return (tx * 7 + ty * 13 + S.hash) & 3; }

  function byggKarta(fr) {
    var c = kartBild.duk, bw = BRED * SK, bh = SPELH * SK;
    if (!c) c = kartBild.duk = nyDuk(bw, bh);
    if (c.width !== bw || c.height !== bh) { c.width = bw; c.height = bh; }
    var g = c.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, bw, bh);
    g.setTransform(SK, 0, 0, SK, 0, 0);
    g.imageSmoothingEnabled = false;
    var tx, ty, ch, v;
    // 1. Marken
    for (ty = 0; ty < RAD; ty++) for (tx = 0; tx < KOL; tx++) {
      ch = S.karta[ty][tx]; v = variant(tx, ty);
      var golv = S.rum.golv || S.varld.golv;
      var bas = MARKBAS[ch] === "." && golv ? golv : (MARKBAS[ch] || ch);
      g.drawImage(Grafik.ruta(bas, v, VATTEN[bas] || bas === "F" || BAND[bas] ? fr : 0, rutOppen(ch)), tx * RUTA, ty * RUTA);
    }
    // 2. Mjuka kanter: gräs över stigar, strandkant i vatten
    var DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    for (ty = 0; ty < RAD; ty++) for (tx = 0; tx < KOL; tx++) {
      ch = S.karta[ty][tx];
      var ar = STIGLIK[ch] ? "gras" : VATTEN[ch] ? "strand" : null;
      if (!ar) continue;
      for (var r = 0; r < 4; r++) {
        var nx = tx + DIR[r][0], ny = ty + DIR[r][1];
        if (nx < 0 || ny < 0 || nx >= KOL || ny >= RAD) continue;
        var n = S.karta[ny][nx];
        if (ar === "gras" ? GRASLIK[n] : (!VATTEN[n] && n !== "=" && !(ch === "v" && n === "i"))) g.drawImage(Grafik.kant(ar, r, variant(tx, ty)), tx * RUTA, ty * RUTA);
      }
    }
    // 3. Skuggor: mjuka fläckar under träd och stenar, och skugga under väggar
    for (ty = 0; ty < RAD; ty++) for (tx = 0; tx < KOL; tx++) {
      ch = S.karta[ty][tx];
      var sk = SKUGGSAK[ch];
      if (sk) Effekter.skugga(g, tx * RUTA + 9.5, ty * RUTA + 14.5, sk[0] * 2, 0.36);
      if (KASTAR[ch] && ty + 1 < RAD && !KASTAR[S.karta[ty + 1][tx]] && !(ch === "L" && lasOppet())) {
        var lin = g.createLinearGradient(0, (ty + 1) * RUTA, 0, (ty + 1) * RUTA + 7);
        lin.addColorStop(0, "rgba(10,12,30,0.28)");
        lin.addColorStop(1, "rgba(10,12,30,0)");
        g.fillStyle = lin;
        g.fillRect(tx * RUTA, (ty + 1) * RUTA, RUTA, 7);
      }
    }
    // 4. Sakerna på marken (träd, stenar, buskar ...)
    for (ty = 0; ty < RAD; ty++) for (tx = 0; tx < KOL; tx++) {
      ch = S.karta[ty][tx];
      if (MARKBAS[ch]) g.drawImage(Grafik.ruta(ch, variant(tx, ty), VATTEN[ch] ? fr : 0, false, true), tx * RUTA, ty * RUTA);
    }
  }

  function ritaKarta(g, ox, oy) {
    var fr = vattenBild();
    if (MODERN) {
      var nyckel = [S.varldId, S.rumId, S.kartVer, S.harVatten ? fr : 0, rutOppen("G") ? 1 : 0, rutOppen("L") ? 1 : 0, S.vaxel ? 1 : 0, vaxelKlar() ? 1 : 0, SK, Grafik.tema()].join("|");
      if (kartBild.nyckel !== nyckel) { byggKarta(fr); kartBild.nyckel = nyckel; }
      g.drawImage(kartBild.duk, 0, 0, kartBild.duk.width, kartBild.duk.height, ox, oy, BRED, SPELH);
      return;
    }
    for (var ty = 0; ty < RAD; ty++) {
      for (var tx = 0; tx < KOL; tx++) {
        var ch = S.karta[ty][tx];
        g.drawImage(Grafik.ruta(ch, variant(tx, ty), VATTEN[ch] || ch === "F" ? fr : 0, rutOppen(ch)), ox + tx * RUTA, oy + ty * RUTA);
      }
    }
  }

  function skugga(g, x, y, b) {
    if (MODERN) { Effekter.skugga(g, x + b / 2, y, b); return; }
    g.globalAlpha = 0.25;
    g.fillStyle = Grafik.farg("k");
    g.fillRect(Math.round(x + 2), Math.round(y), b - 4, 2);
    g.fillRect(Math.round(x + 1), Math.round(y - 1), b - 2, 1);
    g.globalAlpha = 1;
  }
  // Skugga under saker som står still – bara i modern stil (de hade ingen förut)
  function markSkugga(g, x, y, b) { if (MODERN) Effekter.skugga(g, x + 8, y + 15, b || 13, 0.34); }

  function ritaEntitet(g, e, ox, oy) {
    var x = R(e.x + ox), y = R(e.y + oy), d = e.def, F = Grafik.figur;
    switch (e.typ) {
      case "npc": {
        var namn = d.figur;
        if (d.anim) namn = d.anim[Math.floor((S.tid + (d.x | 0) * 11) / (d.animFart || 40)) % d.anim.length];
        if (namn === "uggla" && (S.tid % 200) < 10) namn = "uggla_blink";
        if (namn === "groda" && (S.tid % 160) < 20) namn = "groda_2";
        if (!d.stor) markSkugga(g, x, y);
        // Lite andning i modern stil
        var andas = MODERN && (S.tid + (d.x | 0) * 37) % 120 < 60 ? 0.25 : 0;
        if (d.stor) { skugga(g, x + 4, y + 31, 24); g.drawImage(F(namn, false, d.byt), x, y + andas, 32, 32); }
        else g.drawImage(F(namn, false, d.byt), x, y + andas);
        break;
      }
      case "sten": markSkugga(g, x, y, 14); g.drawImage(F(d.figur || "sten", false, d.byt), x, y); break;
      case "klangsten":
        markSkugga(g, x, y - 2, 12);
        g.drawImage(F(d.figur || "klangsten", false, { X: KLANGFARG[d.farg] }), x, y);
        if (e.glod > 0) {
          g.globalAlpha = e.glod / 60;
          g.fillStyle = Grafik.farg(KLANGFARG[d.farg]);
          g.beginPath(); g.arc(x + 8, y + 7, 6 + (40 - e.glod) / 4, 0, 6.29); g.fill();
          g.globalAlpha = 1;
        }
        break;
      case "kista": markSkugga(g, x, y - 2, 13); g.drawImage(F(har(d.flagga) ? "kista_oppen" : "kista"), x, y); break;
      case "sak": {
        var info = SAKER[d.sak] || {};
        var gung = MODERN ? Math.sin(S.tid / 12) * 1.5 : Math.round(Math.sin(S.tid / 12) * 1.5);
        skugga(g, x + 2, y + 14, 12);
        g.drawImage(F(info.figur || d.sak), x, R(y - 2 + gung));
        if (S.tid % 40 < 6) { g.fillStyle = Grafik.farg("w"); g.fillRect(x + 11, R(y + 1 + gung), 1, 1); }
        break;
      }
      case "blomma": {
        var bg = Math.sin(S.tid / 16 + e.x) * 1.2;
        skugga(g, x + 3, y + 14, 10);
        g.drawImage(F("blomma"), x, R(y - 1 + (MODERN ? bg : Math.round(bg))));
        if ((S.tid + (e.x | 0)) % 50 < 5) { g.fillStyle = Grafik.farg("w"); g.fillRect(x + 4, R(y + 3 + bg), 1, 1); }
        break;
      }
      case "hjartdroppe":
        if (e.liv > 120 || (e.liv >> 3) % 2) {
          // Hjärtat hoppar upp när det dyker upp och gungar sedan sakta
          var alder = 600 - e.liv;
          var hopp = alder < 24 ? Math.sin(alder / 24 * Math.PI) * 8 : Math.sin(S.tid / 10);
          if (!MODERN) hopp = Math.round(hopp);
          skugga(g, x + 3, y + 13, 10);
          g.drawImage(F("hjarta"), x + 4, R(y + 5 - hopp));
          if (S.tid % 30 < 5) { g.fillStyle = Grafik.farg("w"); g.fillRect(x + 6, R(y + 6 - hopp), 1, 1); }
        }
        break;
      case "piedestal":
        markSkugga(g, x, y, 14);
        var tand = har(d.flagga) || (S.fest && S.fest.e === e);
        g.drawImage(F(d.figur || "piedestal", false, !tand && d.figurFore ? d.figurFore : null), x, y);
        if (tand) {
          var puls = 0.25 + Math.sin(S.tid / 15) * 0.1;
          g.globalAlpha = puls;
          g.fillStyle = Grafik.farg(d.glodFarg || "C");
          g.beginPath(); g.arc(x + 8, y + 1, 12, 0, 6.29); g.fill();
          g.globalAlpha = 1;
          var sv = Math.sin(S.tid / 20);
          if (d.sten !== false) g.drawImage(F(d.sten || "ljussten"), x, R(y - 8 + (MODERN ? sv * 1.5 : Math.round(sv))));
        }
        break;
      case "portal": {
        var vaken = d.vaken || (S.varld.flugFlagga && har(S.varld.flugFlagga));
        var inre = vaken ? (["p", "c", "C"][Math.floor(S.tid / 12) % 3]) : "v";
        if (d.figur) { g.drawImage(F(d.figur), x, y); break; }
        markSkugga(g, x, y, 15);
        g.drawImage(F("portal", false, { X: inre, W: vaken ? "w" : "v" }), x, y);
        break;
      }
      case "fackla": {
        var lyser = e.tand && !(e.kvar > 0 && e.kvar < 120 && (S.tid >> 3) % 2);
        var fl = Math.floor(S.tid / 6) % 3;
        markSkugga(g, x, y, 9);
        g.drawImage(F("fackla", false, lyser ? (fl === 0 ? { X: "o", W: "y" } : { X: "y", W: "w" }) : { X: "v", W: "E" }), x, y);
        break;
      }
      case "mal": {
        if (d.snacka) {
          var slackt = e.traffad && !(e.kvar > 0 && e.kvar < 90 && (S.tid >> 3) % 2);
          if (d.kapp) {
            if (!slackt) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(" + (d.glodFarg || "255,80,70") + "," + (0.16 + ((S.tid >> 4) % 2) * 0.12).toFixed(2) + ")"; g.beginPath(); g.arc(x + 8, y + 8, 9, 0, 6.29); g.fill(); g.restore(); }
            g.drawImage(F(d.figur || "uttag", false, slackt ? d.paByt || { r: "l", R: "g" } : null), x, y);
            break;
          }
          if (!slackt && !d.utanGlod) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,200,90," + (0.18 + Math.sin(S.tid / 9) * 0.08).toFixed(2) + ")"; g.beginPath(); g.arc(x + 8, y + 8, 9, 0, 6.29); g.fill(); g.restore(); }
          g.drawImage(F(d.figur || "kraftsnacka", false, slackt ? { y: "L", o: "e", w: "e" } : null), x, y);
          break;
        }
        var lyser = e.traffad || (S.rum.malen && har(S.rum.malen.flagga));
        if (lyser && e.kvar > 0 && e.kvar < 90 && (S.tid >> 3) % 2) lyser = false;
        g.drawImage(F(d.figur || "mal", false, lyser ? (d.lysByt || { r: "g", w: "l" }) : null), x, y);
        break;
      }
      case "brunn": markSkugga(g, x, y, 15); g.drawImage(F(d.figur || "brunn"), x, y); break;
      case "kanon": {
        markSkugga(g, x, y, 14);
        var kr = KANON_RIKT[e.r], kl = Math.hypot(kr[0], kr[1]);
        g.drawImage(F("kanon"), x, y);
        g.strokeStyle = Grafik.farg("k"); g.lineWidth = 5; g.lineCap = "round";
        g.beginPath(); g.moveTo(x + 8, y + 7); g.lineTo(x + 8 + kr[0] / kl * 9, y + 7 + kr[1] / kl * 9); g.stroke();
        g.strokeStyle = Grafik.farg(e.vila > 0 ? "E" : "e"); g.lineWidth = 3;
        g.beginPath(); g.moveTo(x + 8, y + 7); g.lineTo(x + 8 + kr[0] / kl * 8, y + 7 + kr[1] / kl * 8); g.stroke();
        g.lineCap = "butt"; g.lineWidth = 1;
        break;
      }
      case "fro": {
        markSkugga(g, x, y, 12);
        g.drawImage(F(har(d.flagga) ? d.figurKlar || "bonstjalk" : d.figur || "fro"), x, y);
        if (!har(d.flagga) && (S.tid >> 4) % 3 === 0) { g.fillStyle = Grafik.farg(d.pollen ? "y" : "c"); g.fillRect(x + 7, y + 2 - ((S.tid >> 2) % 4), 1, 2); }
        break;
      }
      case "flakt": {
        markSkugga(g, x, y, 13);
        var vinkel = { hoger: 0, ner: Math.PI / 2, vanster: Math.PI, upp: -Math.PI / 2 }[e.rikt];
        g.save(); g.translate(x + 8, y + 8); g.rotate(vinkel);
        g.drawImage(F((S.tid >> 2) % 2 ? "flakt_2" : "flakt_1"), -8, -8);
        g.restore();
        break;
      }
      case "arstidsspak": case "farghink": case "fargport": case "pollenblomma": case "honungskruka": case "honung":
      case "pil": case "ror": case "kalla": case "rormal": case "robot": case "robotmal": case "talskylt": case "sparr":
        ritaNy(g, e, x, y);
        break;
      case "kopia": {
        g.globalAlpha = e.alfa;
        var kf = d.figur + (e.tillstand === "kast" ? "_kast" : e.tillstand === "yr" ? "_yr" : "");
        g.drawImage(F(kf, S.sp && S.sp.x < e.x, d.byt), x, y, 32, 32);
        g.globalAlpha = 1;
        break;
      }      case "dekor": {
        var dn = d.figur;
        if (d.anim) dn = d.anim[Math.floor(((d.ur ? S.urTid : S.tid) || 0) / (d.animFart || 30)) % d.anim.length];
        if (d.stor) { if (!d.platt) skugga(g, x + 4, y + 31, 24); g.drawImage(F(dn, d.spegel, d.byt), x, y, 32, 32); }
        else { if (!d.platt) markSkugga(g, x, y, 13); g.drawImage(F(dn, d.spegel, d.byt), x, y); }
        break;
      }
      case "spegel":
        markSkugga(g, x, y, 12);
        g.drawImage(F("spegel", e.rikt === "\\"), x, y);
        break;
      case "solstrale": g.drawImage(F(d.figur || "solkalla"), x, y); break;
      case "ljusmal": {
        var lt = har(d.flagga) || e.glod > 0;
        markSkugga(g, x, y, 12);
        if (lt) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,230,120," + (har(d.flagga) ? 0.3 : e.glod / 100).toFixed(2) + ")"; g.beginPath(); g.arc(x + 8, y + 6, 10, 0, 6.29); g.fill(); g.restore(); }
        g.drawImage(F("ljusmal", false, har(d.flagga) ? { l: "y", G: "Y", g: "o" } : null), x, y);
        break;
      }
      case "skeppsklocka": {
        markSkugga(g, x, y, 12);
        var sv2 = e.ring > 0 ? Math.round(Math.sin(e.ring / 3) * 2) : 0;
        g.drawImage(F("skeppsklocka"), x + sv2, y);
        break;
      }
      case "tidsspak": {
        markSkugga(g, x, y, 12);
        var redo = !(S.tidStopp > 0) && e.ladd <= 0;
        g.drawImage(F("tidsspak", S.tidStopp > 0, redo ? null : { y: "e", o: "E" }), x, y);
        if (redo && (S.tid >> 4) % 2) { g.fillStyle = Grafik.farg("w"); g.fillRect(x + 7, y + 2, 1, 1); }
        if (!redo && !(S.tidStopp > 0)) { var lf = 1 - e.ladd / (d.laddTid || 420); g.fillStyle = Grafik.farg("k"); g.fillRect(x + 2, y - 3, 12, 3); g.fillStyle = Grafik.farg("y"); g.fillRect(x + 3, y - 2, Math.round(10 * lf), 1); }
        break;
      }
      case "tavla": {
        if (d.slag === "monster") {
          // Isvägg med mönster av kristaller i ett rutnät 3 × 3
          g.fillStyle = Grafik.blanda("c", "k", 0.5); g.fillRect(x - 8, y, 32, 18);
          g.fillStyle = Grafik.blanda("C", "c", 0.5); g.fillRect(x - 7, y + 1, 30, 16);
          var mf = ["r", "b", "l"];
          for (var my = 0; my < 3; my++) for (var mx = 0; mx < 3; mx++) {
            g.fillStyle = Grafik.blanda("w", "C", 0.4); g.fillRect(x - 3 + mx * 8, y + 2 + my * 5, 6, 4);
            if (my === 2 && mx === 2) { g.fillStyle = Grafik.farg("E"); g.fillRect(x + 15, y + 13, 2, 2); continue; }
            g.fillStyle = Grafik.farg(mf[(mx + my) % 3]); g.fillRect(x - 1 + mx * 8, y + 3 + my * 5, 2, 2);
          }
          break;
        }
        if (d.slag === "medaljer" || Akademi.AMNEN[d.slag] || d.slag === "musik") {
          // Akademins tavlor: träram och en liten bild för ämnet
          g.fillStyle = Grafik.blanda("N", "k", 0.3); g.fillRect(x - 8, y, 32, 18);
          g.fillStyle = Grafik.farg("n"); g.fillRect(x - 7, y + 1, 30, 16);
          var bx = x - 6, by = y + 2;
          if (d.slag === "geografi") {
            g.fillStyle = Grafik.farg("b"); g.fillRect(bx, by, 28, 14);
            g.fillStyle = Grafik.farg("l"); g.fillRect(bx + 3, by + 3, 7, 4); g.fillRect(bx + 5, by + 7, 3, 4); g.fillRect(bx + 15, by + 2, 9, 5); g.fillRect(bx + 18, by + 7, 4, 4);
          } else if (d.slag === "ord") {
            g.fillStyle = Grafik.blanda("G", "k", 0.45); g.fillRect(bx, by, 28, 14);
            g.fillStyle = "rgba(240,240,230,0.85)";
            g.fillRect(bx + 3, by + 3, 1, 8); g.fillRect(bx + 6, by + 3, 1, 8); g.fillRect(bx + 3, by + 3, 4, 1); g.fillRect(bx + 3, by + 7, 4, 1);
            g.fillRect(bx + 10, by + 3, 4, 1); g.fillRect(bx + 10, by + 3, 1, 8); g.fillRect(bx + 10, by + 7, 3, 1); g.fillRect(bx + 10, by + 10, 4, 1);
            g.fillRect(bx + 17, by + 3, 1, 8); g.fillRect(bx + 17, by + 10, 4, 1); g.fillRect(bx + 23, by + 8, 1, 3);
          } else if (d.slag === "engelska") {
            g.fillStyle = Grafik.farg("b"); g.fillRect(bx, by, 28, 14);
            g.fillStyle = Grafik.farg("w"); g.fillRect(bx + 11, by, 6, 14); g.fillRect(bx, by + 5, 28, 4);
            g.fillStyle = Grafik.farg("r"); g.fillRect(bx + 12, by, 4, 14); g.fillRect(bx, by + 6, 28, 2);
          } else if (d.slag === "klocka") {
            g.fillStyle = Grafik.blanda("w", "y", 0.2); g.fillRect(bx, by, 28, 14);
            g.fillStyle = Grafik.farg("w"); g.beginPath(); g.arc(x + 8, y + 9, 6, 0, Math.PI * 2); g.fill();
            g.strokeStyle = Grafik.farg("k"); g.lineWidth = 1; g.stroke();
            var vm = (S.tid / 40) % (Math.PI * 2);
            g.beginPath(); g.moveTo(x + 8, y + 9); g.lineTo(x + 8 + Math.cos(vm) * 5, y + 9 + Math.sin(vm) * 5); g.stroke();
            g.beginPath(); g.moveTo(x + 8, y + 9); g.lineTo(x + 8, y + 6); g.stroke();
          } else if (d.slag === "syror") {
            g.fillStyle = Grafik.blanda("w", "C", 0.3); g.fillRect(bx, by, 28, 14);
            [["g", 3], ["b", 11], ["r", 19]].forEach(function (k) {
              g.fillStyle = Grafik.farg("k"); g.fillRect(bx + k[1], by + 2, 6, 11);
              g.fillStyle = Grafik.farg("w"); g.fillRect(bx + k[1] + 1, by + 3, 4, 4);
              g.fillStyle = Grafik.farg(k[0]); g.fillRect(bx + k[1] + 1, by + 7, 4, 5);
            });
            if ((S.tid >> 4) % 2) { g.fillStyle = Grafik.farg("w"); g.fillRect(bx + 5, by + 1, 1, 1); g.fillRect(bx + 21, by + 2, 1, 1); }
          } else if (d.slag === "musik") {
            g.fillStyle = Grafik.blanda("N", "k", 0.5); g.fillRect(bx, by, 28, 14);
            ["r", "b", "l", "y"].forEach(function (f, i) {
              var lys = ((S.tid >> 4) % 4) === i;
              g.fillStyle = lys ? Grafik.blanda(f, "w", 0.5) : Grafik.farg(f);
              g.fillRect(bx + 2 + i * 6.5, by + 3, 5, 8);
            });
          } else {
            g.fillStyle = Grafik.blanda("N", "k", 0.5); g.fillRect(bx, by, 28, 14);
            ["o", "w", "y"].forEach(function (f, i) {
              g.fillStyle = Grafik.farg("r"); g.fillRect(bx + 5 + i * 8, by + 2, 2, 4);
              g.fillStyle = Grafik.farg(f); g.beginPath(); g.arc(bx + 6 + i * 8, by + 9, 3, 0, Math.PI * 2); g.fill();
            });
            if ((S.tid >> 5) % 2) { g.fillStyle = Grafik.farg("w"); g.fillRect(bx + 23, by + 7, 1, 1); }
          }
          break;
        }
        if (d.slag === "matte") {
          // Griffeltavla med krita
          g.fillStyle = Grafik.blanda("N", "k", 0.3); g.fillRect(x - 8, y, 32, 18);
          g.fillStyle = Grafik.farg("n"); g.fillRect(x - 7, y + 1, 30, 16);
          g.fillStyle = Grafik.blanda("G", "k", 0.45); g.fillRect(x - 6, y + 2, 28, 14);
          g.fillStyle = "rgba(240,240,230,0.85)";
          [[-4, 4, 6], [3, 4, 2], [7, 4, 7], [-4, 8, 3], [0, 8, 9], [-4, 12, 10], [8, 12, 4]].forEach(function (k) { g.fillRect(x + k[0], y + k[1], k[2], 1); });
          g.fillRect(x + 4, y + 3, 1, 3);
          break;
        }
        // En liten periodisk tavla: ram och färgade rutor
        g.fillStyle = Grafik.blanda("N", "k", 0.3); g.fillRect(x - 8, y, 32, 18);
        g.fillStyle = Grafik.farg("n"); g.fillRect(x - 7, y + 1, 30, 16);
        g.fillStyle = Grafik.blanda("k", "v", 0.5); g.fillRect(x - 6, y + 2, 28, 14);
        var kf = ["r", "o", "y", "c", "l", "p", "b", "P"];
        for (var ry = 0; ry < 5; ry++) for (var rx = 0; rx < 13; rx++) {
          var finns = ry === 0 ? (rx === 0 || rx === 12) : ry < 2 ? (rx < 2 || rx > 7) : true;
          if (!finns) continue;
          g.fillStyle = Grafik.farg(kf[(rx < 2 ? 0 : rx > 9 ? 4 + (rx % 2) : 2 + (rx % 2)) + (ry === 4 ? 1 : 0)]);
          g.fillRect(x - 5 + rx * 2, y + 3 + ry * 2.4, 1.5, 1.8);
        }
        if ((S.tid >> 5) % 2) { g.fillStyle = Grafik.farg("w"); g.fillRect(x + 18, y + 4, 1, 1); }
        break;
      }
      case "haxa": {
        if (e.tillstand === "traffad" && (S.tid >> 2) % 2) break;
        g.globalAlpha = e.alfa * (d.kopior ? 1 : 0.5); skugga(g, x + 8, e.basY + oy + 31, 16);
        if (d.kopior) { g.globalAlpha = e.alfa * 0.6; skugga(g, x + 6, e.basY + oy + 30, 20); }
        g.globalAlpha = e.alfa;
        var hb = d.figur || "haxa";
        var hf = e.tillstand === "yr" || e.tillstand === "traffad" ? hb + "_yr" : e.tillstand === "kast" ? hb + "_kast" : hb;
        g.drawImage(F(hf, d.smyg ? (e.blick || 1) < 0 : S.sp && S.sp.x < e.x, d.byt), x, y, 32, 32);
        if (d.fargKrav && (e.tillstand === "svava" || e.tillstand === "kast")) {
          var fk = FARGER[fargBehov(e)], fy = R(y - 7 + Math.sin(S.tid / 10));
          g.fillStyle = Grafik.farg("k"); g.fillRect(x + 11, fy, 10, 8); g.fillRect(x + 15, fy + 8, 2, 2);
          g.fillStyle = Grafik.farg("w"); g.fillRect(x + 12, fy + 1, 8, 6);
          g.fillStyle = Grafik.farg(fk); g.fillRect(x + 13, fy + 2, 6, 4);
        }
        if (d.lykta && e.sug > 0) { g.fillStyle = Grafik.farg("k"); g.fillRect(x + 6, y - 4, 20, 3); g.fillStyle = Grafik.farg("C"); g.fillRect(x + 7, y - 3, Math.round(18 * e.sug / 90), 1); }
        if (d.smyg && e.tillstand === "svava" && e.vand > (d.vandTid || 170) / bossFart(e) - 40 && (S.tid >> 3) % 2) ritaText(g, "?", x + 14, y - 6, "y");
        if (e.tillstand === "kast") {
          g.save(); g.globalCompositeOperation = "lighter";
          var kp = d.kastPunkt || [16, 10], kx = S.sp && S.sp.x < e.x ? 32 - kp[0] : kp[0];
          g.fillStyle = "rgba(" + (d.kastFarg || "200,120,255") + "," + (0.2 + e.t / 100).toFixed(2) + ")";
          g.beginPath(); g.arc(x + kx, y + kp[1], (d.kastStorlek || 4) + e.t / (d.kastPunkt ? 10 : 6), 0, 6.29); g.fill(); g.restore();
        }
        if (e.tillstand === "yr") ritaStjarnor(g, x + 8, y);
        g.globalAlpha = 1;
        break;
      }
      case "guld": {
        var gb = Math.sin(S.tid / 14 + e.x) * 1.2;
        skugga(g, x + 3, y + 14, 10);
        var gf = F(d.figur || "guldklimp");
        g.drawImage(gf, x + (16 - gf.width) / 2, R(y + (16 - gf.height) / 2 - 1 + (MODERN ? gb : Math.round(gb))));
        if ((S.tid + (e.x | 0)) % 45 < 5) { g.fillStyle = Grafik.farg("w"); g.fillRect(x + 10, R(y + 5 + gb), 1, 1); }
        break;
      }
      case "hjalpare": {
        var hb = Math.sin(S.tid / 6) > 0 ? 0 : -1;
        g.globalAlpha = Math.min(1, e.t / 20, e.liv / 20);
        g.drawImage(F(d.figur, e.vx < 0, d.byt), x, y + hb);
        g.globalAlpha = 1;
        break;
      }
      case "utmaning": case "rusning": {
        markSkugga(g, x, y, 13);
        var ledig = !S.utmaning && !S.revansch;
        var gl = e.typ === "utmaning" ? ["y", "o", "y", "w"] : ["r", "o", "R", "r"];
        g.globalAlpha = ledig ? 1 : 0.5;
        g.drawImage(F("ekosten", false, { X: ledig ? gl[Math.floor(S.tid / 15) % 4] : "E", G: e.typ === "utmaning" ? "Y" : "R" }), x, y);
        g.globalAlpha = 1;
        break;
      }
      case "slutboss": {
        if (e.fas === "traffad" && (S.tid >> 2) % 2) break;
        g.globalAlpha = e.alfa;
        skugga(g, x + 6, d.y * RUTA + oy + 32, 22);
        if (e.fas === "sten") g.drawImage(F("morkerhjarta_sten"), x, y, 32, 32);
        else {
          var oppet = e.fas === "oga" || e.fas === "traffad";
          var puls = (Math.sin(S.tid / 10) + 1) / 2;
          g.drawImage(F("morkerhjarta", false, oppet ? { X: "r", w: "y" } : { X: "p", w: "p", k: "v" }), x, y, 32, 32);
          if (e.fas === "skold") {
            g.save();
            g.globalCompositeOperation = "lighter";
            g.strokeStyle = "rgba(170,120,255," + (0.35 + puls * 0.3).toFixed(2) + ")";
            g.lineWidth = 1.5;
            g.beginPath(); g.arc(x + 16, y + 16, 18 + puls * 2, 0, 6.29); g.stroke();
            g.restore();
          }
        }
        g.globalAlpha = 1;
        break;
      }
      case "ekosten": {
        markSkugga(g, x, y, 13);
        var aktiv = !S.revansch;
        var glod = aktiv ? ["p", "c", "C", "c"][Math.floor(S.tid / 15) % 4] : "E";
        g.globalAlpha = aktiv ? 1 : 0.5;
        g.drawImage(F("ekosten", false, { X: glod }), x, y);
        g.globalAlpha = 1;
        break;
      }
      case "orn": {
        if (e.tillstand === "traffad" && (S.tid >> 2) % 2) break;
        var oy2 = R(y - e.hojd + (e.tillstand === "sitt" ? 0 : Math.sin(S.tid / 8) * 1.5));
        g.globalAlpha = e.alfa * Math.max(0.15, 0.5 - e.hojd / 80);
        skugga(g, x + 6, y + 28, 20);
        g.globalAlpha = e.alfa;
        if (d.komet) {
          g.save(); g.strokeStyle = "rgba(255,230,150," + (0.55 + Math.sin(S.tid / 20) * 0.15).toFixed(2) + ")"; g.setLineDash([4, 4]); g.lineDashOffset = -S.tid / 4; g.lineWidth = 1.5;
          g.beginPath(); g.ellipse(BRED / 2 + ox, SPELH / 2 + oy, 80, 40, 0, 0, 6.29); g.stroke(); g.restore();
        }
        var ob = d.figur || "orn", of = e.tillstand === "sitt" ? ob + "_sitt" : (Math.floor((d.tidstopp ? S.urTid || 0 : S.tid) / 8) % 2 ? ob + "_2" : ob + "_1");
        g.drawImage(F(of, e.vx < 0, d.byt), x, oy2, 32, 32);
        g.globalAlpha = 1;
        break;
      }
      case "spak": {
        var pa = d.flagga ? har(d.flagga) : S.vaxel;
        markSkugga(g, x, y, 12);
        g.drawImage(F("spak", pa, d.flagga ? { y: "r" } : null), x, y);
        break;
      }
      case "krabba":
        skugga(g, x + 2, y + 14, 12);
        g.drawImage(F((e.gang >> 3) % 2 || (e.t % 90 > 70 && (S.tid >> 3) % 2) ? "krabba_2" : "krabba_1", false, e.frusen ? FRUSEN : d.byt), x, y);
        if (e.stel > 0 && !e.frusen) ritaStjarnor(g, x, y);
        break;
      case "bagge":
        skugga(g, x + 2, y + 14, 12);
        g.drawImage(F((d.figur || "bagge") + ((e.gang >> 3) % 2 ? "_2" : "_1"), false, e.frusen ? FRUSEN : d.byt), x, y);
        if (e.stel > 0 && !e.frusen) ritaStjarnor(g, x, y);
        break;
      case "fladdermus": {
        skugga(g, x + 3, y + 17, 10);
        var vinge = Math.floor(S.tid / 7) % 2;
        if (e.stel > 0) vinge = 0;
        g.drawImage(F(vinge ? "fladdermus_2" : "fladdermus_1", false, e.frusen ? FRUSEN : d.byt), x, y + (vinge ? 1 : 0));
        if (e.stel > 0 && !e.frusen) ritaStjarnor(g, x, y);
        break;
      }
      case "troll": {
        if (e.tillstand === "traffad" && (S.tid >> 2) % 2) break;
        var tx = x, ty = y;
        if (e.tillstand === "laddar") tx += (S.tid % 4 < 2) ? -1 : 1;
        skugga(g, tx + 4, ty + 31, 24);
        var bas = d.figur || "troll", steg4 = ["_1", "_2", "_1", "_3"][(e.gang >> 4) % 4];
        if (bas !== "troll" && steg4 === "_3") steg4 = "_2";
        var fig = e.tillstand === "yr" || e.tillstand === "besegrad" ? bas + "_yr" : e.tillstand === "laddar" ? bas + "_arg" : bas + steg4;
        var gung = e.tillstand === "gar" && steg4 !== "_1" ? -1 : 0;
        var tb2 = d.frys && (e.tillstand === "yr" || e.tillstand === "besegrad") ? d.frysByt || FRUSEN : d.byt;
        g.drawImage(F(fig, e.rx < 0, tb2), tx, ty + gung, 32, 32);
        if (e.kyla > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(150,220,255," + (0.12 * e.kyla).toFixed(2) + ")"; g.beginPath(); g.arc(tx + 16, ty + 18, 13, 0, 6.29); g.fill(); g.restore(); }
        if (e.tillstand === "yr" || e.tillstand === "besegrad") {
          for (var i = 0; i < 3; i++) {
            var v = S.tid / 10 + i * 2.09;
            g.drawImage(F("stjarna"), R(tx + 15 + Math.cos(v) * 10), R(ty + 2 + Math.sin(v) * 3));
          }
        }
        break;
      }
      case "skugga": {
        if (e.tillstand === "traffad" && (S.tid >> 2) % 2) break;
        var sy = R(y + Math.sin(S.tid / 18) * 2);
        g.globalAlpha = e.alfa * 0.5;
        skugga(g, x + 6, y + 31, 20);
        g.globalAlpha = e.alfa * (e.sarbar || e.tillstand === "besegrad" ? 1 : 0.42);
        g.drawImage(F(["skugga_1", "skugga_2", "skugga_3", "skugga_2"][Math.floor(S.tid / 12) % 4], e.vx < 0), x, sy, 32, 32);
        g.globalAlpha = 1;
        break;
      }
    }
  }

  var FRUSEN = { p: "C", P: "w", r: "C", R: "c", v: "c", E: "b", o: "C" };
  function ritaStjarnor(g, x, y) {
    for (var i = 0; i < 2; i++) {
      var v = S.tid / 9 + i * 3.14;
      g.drawImage(Grafik.figur("stjarna"), R(x + 6 + Math.cos(v) * 6), R(y + Math.sin(v) * 2));
    }
  }

  function ritaKapp(g, ox, oy) {
    var p = S.sp, x = R(p.x + ox), y = R(p.y + oy);
    var L = p.slag > 12 ? 6 : p.slag > 4 ? 13 : 7;
    var r;
    switch (p.riktning) {
      case "hoger": r = [x + 12, y + 9, L, 2]; break;
      case "vanster": r = [x + 4 - L, y + 9, L, 2]; break;
      case "upp": r = [x + 4, y + 4 - L, 2, L]; break;
      default: r = [x + 10, y + 12, 2, L];
    }
    g.fillStyle = MODERN ? Grafik.blanda("n", "k", 0.6) : Grafik.farg("k"); g.fillRect(r[0] - 1, r[1] - 1, r[2] + 2, r[3] + 2);
    g.fillStyle = Grafik.farg(S.saker.guldkapp ? "Y" : "n"); g.fillRect(r[0], r[1], r[2], r[3]);
    g.fillStyle = Grafik.farg(S.saker.guldkapp ? "w" : "T");
    if (p.riktning === "hoger") g.fillRect(r[0] + r[2] - 2, r[1], 2, 2);
    else if (p.riktning === "vanster") g.fillRect(r[0], r[1], 2, 2);
    else if (p.riktning === "upp") g.fillRect(r[0], r[1], 2, 2);
    else g.fillRect(r[0], r[1] + r[3] - 2, 2, 2);
    if (p.slag <= 12 && p.slag > 4) {
      var b = slagRuta();
      if (MODERN) {
        // Mjuk båge där käppen sveper
        g.save();
        g.globalCompositeOperation = "lighter";
        g.strokeStyle = "rgba(255,250,230," + ((p.slag - 4) / 8 * 0.45).toFixed(2) + ")";
        g.lineWidth = 1.5;
        g.beginPath();
        var cx = x + 8, cy = y + 10, a0 = { hoger: -1.1, vanster: 2.0, upp: -2.6, ner: 0.5 }[p.riktning];
        g.arc(cx, cy, 12, a0, a0 + 1.6);
        g.stroke();
        g.restore();
      } else {
        g.fillStyle = Grafik.farg("w");
        g.globalAlpha = 0.5;
        if (p.riktning === "hoger" || p.riktning === "vanster") g.fillRect(Math.round(b.x + ox) + 2, Math.round(b.y + oy) - 1, b.w - 4, 1);
        else g.fillRect(Math.round(b.x + ox) - 1, Math.round(b.y + oy) + 2, 1, b.h - 4);
        g.globalAlpha = 1;
      }
    }
  }

  function ritaSpelare(g, ox, oy) {
    var p = S.sp;
    if (!p) return;
    var x = R(p.x + ox), y = R(p.y + oy);
    skugga(g, x + 2, y + 15, 12);
    if (p.osarbar > 0 && (S.tid >> 2) % 2) return;
    var namn = p.haller ? "sp_ner" : { ner: "sp_ner", upp: "sp_upp", hoger: "sp_sida", vanster: "sp_sida" }[p.riktning];
    var spegel = !p.haller && p.riktning === "vanster";
    var fr = (p.slag > 0 || p.haller || p.glid) ? 1 : [1, 2, 1, 3][Math.floor(p.gang / 8) % 4];
    if (p.slag > 0 && p.riktning === "upp") ritaKapp(g, ox, oy);
    g.drawImage(Grafik.figur(namn + "_" + fr, spegel), x, y);
    if (har("allaBlommor")) {
      var kr = ["P", "y", "w", "P", "y", "P"];
      for (var ki = 0; ki < 6; ki++) { g.fillStyle = Grafik.farg(kr[ki]); g.fillRect(x + 5 + ki, y + (ki % 2), 1, 1); }
    }
    if (rutaUnder(p) === "v") {
      // Vattnet döljer fötterna
      g.globalAlpha = 0.75;
      g.fillStyle = Grafik.blanda("b", "c", 0.5);
      g.fillRect(x + 2, y + 13, 12, 3);
      g.globalAlpha = 0.9;
      g.fillStyle = Grafik.blanda("b", "C", 0.6);
      g.fillRect(x + 3 + Math.round(Math.sin(S.tid / 8)), y + 13, 10, 1);
      g.globalAlpha = 1;
    }
    if (p.slag > 0 && p.riktning !== "upp") ritaKapp(g, ox, oy);
    if (p.haller) {
      var info = SAKER[p.haller] || {};
      g.drawImage(Grafik.figur(info.figur || p.haller), x, y - 14);
    }
  }

  function ritaFigurer(g, ox, oy, medSpelare) {
    var lista = [];
    S.ent.forEach(function (e) {
      if (!synlig(e)) return;
      var b = ruta(e);
      // Flygande saker ritas ovanpå det mesta
      if (e.typ === "ballong") {
        lista.push({ y: e.y + 1, f: function () { ritaBallong(g, e, ox, oy, false); } });
        lista.push({ y: e.y + 26, f: function () { ritaBallong(g, e, ox, oy, true); } });
        return;
      }
      var djup = PLATT[e.typ] ? e.y - 60 : e.typ === "hjalpare" ? 999 : e.typ === "fladdermus" || e.typ === "skugga" || e.typ === "orn" || e.typ === "slutboss" || e.typ === "haxa" || e.typ === "kopia" ? e.y + 70 : b.y + b.h;
      lista.push({ y: djup, f: function () { ritaEntitet(g, e, ox, oy); } });
    });
    if (medSpelare && S.sp) lista.push({ y: S.sp.y + 15, f: function () { ritaSpelare(g, ox, oy); } });
    for (var ty = 0; ty < RAD; ty++) {
      if (S.karta[ty].indexOf("h") < 0) continue;
      (function (rad) { lista.push({ y: rad * RUTA + 15.5, f: function () { ritaGrasRad(g, rad, ox, oy); } }); })(ty);
    }
    lista.sort(function (a, b) { return a.y - b.y; });
    lista.forEach(function (o) { o.f(); });
  }

  // ---------- Ljus och mörker ----------
  function morkerNu() {
    var r = S.rum, v = S.varld, tand = v.flugFlagga && har(v.flugFlagga);
    if (r.morker != null) return tand && r.morkerTand != null ? r.morkerTand : r.morker;
    if (v.morker != null) return tand && v.morkerTand != null ? v.morkerTand : v.morker;
    return 0;
  }

  function ljuskallor(morker) {
    var L = [], t = S.tid;
    function lagg(x, y, r, farg, styrka, glod) { L.push({ x: x, y: y, r: r, farg: farg, styrka: styrka, glod: glod }); }
    if (S.sp && S.saker.lykta && morker > 0.05) lagg(S.sp.x + 8, S.sp.y + 9, 54 + Math.sin(t / 7) * 1.5, "255,180,100", 1, 0.4);
    else if (S.sp && S.saker.fackla && morker > 0.05) lagg(S.sp.x + 8, S.sp.y + 9, 38 + Math.sin(t / 5) * 2, "255,150,70", 1, 0.35);
    if (S.sp && S.sp.facklaT > 0) { var fp2 = framfor(12); lagg(fp2.x, fp2.y, 34, "255,160,60", 1, 0.5); }
    S.hskott.forEach(function (q) { if (q.typ === "svamp" || q.typ === "glodsten") lagg(q.x, q.y, 18, q.typ === "svamp" ? "120,230,220" : "255,200,90", 0.8, 0.4); });
    S.ent.forEach(function (e) {
      if (!synlig(e)) return;
      var d = e.def;
      switch (e.typ) {
        case "fackla":
          if (e.tand) lagg(e.x + 8, e.y + 6, 44 + Math.sin(t / 5 + e.x) * 2, "255,150,60", 1, 0.45);
          break;
        case "piedestal":
          if (har(d.flagga) || (S.fest && S.fest.e === e)) lagg(e.x + 8, e.y, 62, d.ljusFarg || "180,230,255", 1, 0.3);
          break;
        case "portal":
          if (d.vaken || (S.varld.flugFlagga && har(S.varld.flugFlagga))) lagg(e.x + 8, e.y + 8, 36, "190,150,255", 0.8, 0.3);
          break;
        case "klangsten":
          if (e.glod > 0) lagg(e.x + 8, e.y + 7, 14 + e.glod * 0.5, KLANGLJUS[d.farg], 0.8, 0.4);
          break;
        case "sak":
          lagg(e.x + 8, e.y + 6, 22, "255,240,200", 0.6, 0.18);
          break;
        case "hjartdroppe":
          lagg(e.x + 8, e.y + 8, 12, "255,120,150", 0.5, 0.25);
          break;
        case "blomma":
          lagg(e.x + 8, e.y + 7, 18, "255,170,210", 0.7, 0.3);
          break;
        case "guld":
          lagg(e.x + 8, e.y + 8, 16, "255,220,120", 0.6, 0.3);
          break;
        case "haxa":
          if (e.alfa > 0.5) lagg(e.x + 16, e.y + 12, e.tillstand === "kast" ? 30 : 18, "200,120,255", 0.6, 0.35);
          break;
        case "mal":
          lagg(e.x + 8, e.y + 8, 16, e.traffad ? "140,255,140" : "255,120,100", 0.6, 0.35);
          break;
        case "ekosten":
          if (!S.revansch) lagg(e.x + 8, e.y + 8, 16, "190,160,255", 0.5, 0.25);
          break;
        case "skugga":
          if (e.alfa > 0.5) lagg(e.x + 16, e.y + 12, 10, "255,220,120", 0.25, 0.15);
          break;
      }
    });
    (S.ljusRutor || []).forEach(function (l) { L.push(l); });
    S.skott.forEach(function (q) { if (q.typ === "eld") lagg(q.x, q.y, 22, "255,150,60", 0.9, 0.4); });
    S.smallar.forEach(function (q) { lagg(q.x, q.y, 50, "255,180,80", 1, 0.5); });
    S.ent.forEach(function (e) {
      if (e.typ === "slutboss" && synlig(e) && e.fas !== "sten") lagg(e.x + 16, e.y + 16, e.fas === "oga" ? 40 : 26, e.fas === "oga" ? "255,90,90" : "170,110,255", 0.7, 0.4);
    });
    if (morker > 0.15) {
      S.flugor.forEach(function (f) {
        var ljus = (Math.sin(f.fas * 4) + 1) / 2;
        if (ljus > 0.3) lagg(f.x, f.y, 10, "255,240,150", ljus * 0.7, 0.25);
      });
    }
    return L;
  }

  function effektInfo() {
    var m = morkerNu();
    return {
      sk: SK, bred: BRED, hojd: SPELH, modern: MODERN, tid: S.tid, morker: m,
      ljus: ljuskallor(m), ute: !S.rum.inne, morkerFarg: S.rum.morkerFarg || S.varld.morkerFarg,
      blek: S.varld.blekTill && !har(S.varld.blekTill) ? (S.varld.blekStyrka != null ? S.varld.blekStyrka : 0.4) : 0,
      stralar: S.varld.flugFlagga && har(S.varld.flugFlagga) && m < 0.35 // månsken när världens ljus är tillbaka
    };
  }

  function ritaRumTill(c) {
    var g = c.getContext("2d");
    g.setTransform(SK, 0, 0, SK, 0, 0);
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, BRED, SPELH);
    ritaKarta(g, 0, 0);
    ritaFigurer(g, 0, 0, false);
    Effekter.rita(g, 0, 0, effektInfo());
  }

  function ritaHud() {
    ctx.fillStyle = Grafik.farg("k");
    ctx.fillRect(0, 0, BRED, HUD);
    if (MODERN) {
      ctx.fillStyle = Grafik.blanda("k", "w", 0.08);
      ctx.fillRect(0, HUD - 1, BRED, 1);
    }
    // Hjärtan: en rad, eller två rader när man har fler än åtta
    var tva = S.max > 16;
    for (var i = 0; i < S.max / 2; i++) {
      var v = S.hjartan - i * 2, rad = tva && i >= 8 ? 1 : 0, kol = rad ? i - 8 : i;
      ctx.drawImage(Grafik.figur(v >= 2 ? "hjarta" : v === 1 ? "hjarta_halv" : "hjarta_tom"), 4 + kol * 8, tva ? 2 + rad * 7 : 5);
    }
    // Poäng i mitten
    var pt = S.utmaning ? tidText(Math.max(0, S.utmaning.slut - S.tid) + 59) :
      S.revansch ? tidText(S.revansch.start == null ? 0 : S.tid - S.revansch.start) : String(S.poang || 0);
    ritaText(ctx, pt, Math.round(BRED / 2 - pt.length * 2), 6, S.utmaning ? "o" : S.revansch ? "y" : "w");
    // Vald sak på B-knappen
    if (!harB(S.bSak)) S.bSak = BSAKER.filter(harB)[0] || null;
    if (S.bSak) {
      var bx2 = Math.round(BRED / 2 - 30);
      ctx.fillStyle = Grafik.blanda("k", "w", 0.15); ctx.fillRect(bx2 - 1, 3, 11, 10);
      ctx.drawImage(Grafik.figur({ slangbella: "ikon_slangbella", fackla: "ikon_fackla", flojt: "ikon_flojt", eldsten: "ikon_eldsten", issten: "ikon_issten", bumerang: "ikon_bumerang", bomber: "ikon_bomb", flaskor: "ikon_flaska", syror: "ikon_syra" }[S.bSak]), bx2 + 1, 5);
    }
    var x = BRED - 12;
    if (S.saker.kapp) { ctx.drawImage(Grafik.figur("ikon_kapp"), x, 4); x -= 11; }
    for (var n = 0; n < (S.saker.nycklar || 0); n++) { ctx.drawImage(Grafik.figur("ikon_nyckel"), x, 5); x -= 10; }
    if (S.saker.ljussten) { ctx.drawImage(Grafik.figur("ikon_ljussten"), x, 5); x -= 10; }
    if (S.saker.lykta) { ctx.drawImage(Grafik.figur("ikon_lykta"), x + 1, 5); x -= 9; }
    if (S.saker.slangbella) { ctx.drawImage(Grafik.figur("ikon_slangbella"), x + 1, 5); x -= 8; }
    if (S.saker.stovlar) { ctx.drawImage(Grafik.figur("ikon_stovlar"), x + 1, 6); x -= 8; }
    if (S.saker.mantel) { ctx.drawImage(Grafik.figur("ikon_mantel"), x, 6); x -= 9; }
    if (S.saker.brev) { ctx.drawImage(Grafik.figur("ikon_brev"), x, 6); x -= 9; }
    if (S.saker.spo) { ctx.drawImage(Grafik.figur("ikon_spo"), x + 1, 5); x -= 9; }
    if (S.saker.klapp) { ctx.drawImage(Grafik.figur("ikon_klapp"), x + 1, 5); x -= 8; }
    if (S.saker.manljus) { ctx.drawImage(Grafik.figur("ikon_manljus"), x + 1, 5); x -= 8; }
    else if (!S.flaggor.skarvorKlara) for (var s = 0; s < (S.saker.skarvor || 0); s++) { ctx.drawImage(Grafik.figur("ikon_skarva"), x + 2, 5); x -= 7; }
  }

  function ritaFlugor(g, ox, oy) {
    S.flugor.forEach(function (f) {
      f.fas += 0.02;
      f.x += Math.cos(f.fas * 1.3) * f.fart; f.y += Math.sin(f.fas) * f.fart * 0.6;
      if (f.x < 0) f.x += BRED; if (f.x > BRED) f.x -= BRED; if (f.y < 0) f.y += SPELH; if (f.y > SPELH) f.y -= SPELH;
      var ljus = (Math.sin(f.fas * 4) + 1) / 2;
      if (MODERN) {
        g.globalCompositeOperation = "lighter";
        g.globalAlpha = 0.25 + ljus * 0.75;
        g.fillStyle = "rgba(255,240,150,0.35)";
        g.beginPath(); g.arc(f.x + ox, f.y + oy, 2.2, 0, 6.29); g.fill();
        g.fillStyle = Grafik.farg("y");
        g.beginPath(); g.arc(f.x + ox, f.y + oy, 0.7, 0, 6.29); g.fill();
        g.globalCompositeOperation = "source-over";
        return;
      }
      g.globalAlpha = 0.3 + ljus * 0.7;
      g.fillStyle = Grafik.farg(ljus > 0.6 ? "y" : "l");
      g.fillRect(Math.round(f.x + ox), Math.round(f.y + oy), 1, 1);
      if (ljus > 0.8) { g.globalAlpha = 0.25; g.fillRect(Math.round(f.x + ox) - 1, Math.round(f.y + oy), 3, 1); g.fillRect(Math.round(f.x + ox), Math.round(f.y + oy) - 1, 1, 3); }
    });
    g.globalAlpha = 1;
  }

  var GLODER = { y: 1, w: 1, C: 1, c: 1, P: 1, o: 1 };
  function ritaPartiklar(g, ox, oy) {
    S.partiklar.forEach(function (q) {
      var a = Math.min(1, q.liv / 15);
      g.fillStyle = Grafik.farg(q.farg);
      g.globalAlpha = a;
      if (MODERN) {
        g.fillRect(R(q.x + ox), R(q.y + oy), 1, 1);
        if (GLODER[q.farg]) {
          g.globalCompositeOperation = "lighter";
          g.globalAlpha = a * 0.3;
          g.beginPath(); g.arc(q.x + ox + 0.5, q.y + oy + 0.5, 2, 0, 6.29); g.fill();
          g.globalCompositeOperation = "source-over";
        }
      } else g.fillRect(Math.round(q.x + ox), Math.round(q.y + oy), 1, 1);
    });
    g.globalAlpha = 1;
  }

  // Högt gräs: stråna vajar i vinden och böjer sig när någon går igenom
  function ritaGrasRad(g, ty, ox, oy) {
    var rot = Grafik.blanda("G", "k", 0.25), mork = Grafik.farg("G"), mitt = Grafik.blanda("g", "l", 0.45), topp = Grafik.farg("l");
    for (var tx = 0; tx < KOL; tx++) {
      if (S.karta[ty][tx] !== "h") continue;
      var stor = (S.prassel[ty * KOL + tx] || 0) / 24;
      for (var i = 0; i < 11; i++) {
        var fro = tx * 7 + ty * 13 + i * 5;
        var bx = tx * RUTA + 0.3 + i * 1.4 + (fro % 3) * 0.3, hojd = 10 + (fro % 5);
        var vaj = Math.sin(S.tid / 45 + tx * 0.7 + i * 0.9) * 0.9 + stor * Math.sin(S.tid / 2.5 + i) * 2.6;
        for (var s2 = 0; s2 < hojd; s2++) {
          var f = s2 / hojd, xx = bx + vaj * f * f, bred = f < 0.4 && i % 2 === 0 ? 2 : 1;
          g.fillStyle = f < 0.12 ? rot : f < 0.45 ? mork : f < 0.8 ? mitt : topp;
          g.fillRect(ox + (MODERN ? R(xx) : Math.round(xx)), oy + ty * RUTA + 15 - s2, bred, 1);
        }
      }
    }
  }

  // Buskar som någon just stött i skakar lite
  function ritaSkakandeBuskar(g, ox, oy) {
    for (var k in S.prassel) {
      var tx = k % KOL, ty = (k / KOL) | 0;
      if (S.karta[ty][tx] !== "b") continue;
      var v = variant(tx, ty), dx = Math.sin(S.tid / 1.6) * S.prassel[k] / 12;
      g.drawImage(Grafik.ruta(".", v, 0, false), ox + tx * RUTA, oy + ty * RUTA);
      g.drawImage(Grafik.ruta("b", v, 0, false, true), ox + tx * RUTA + (MODERN ? R(dx) : Math.round(dx)), oy + ty * RUTA);
    }
  }

  // Solglitter som rör sig över vattnet (modern stil)
  function ritaGlitter(g, ox, oy) {
    if (!MODERN || !S.vattenRutor || !S.vattenRutor.length || S.rum.inne) return;
    g.save();
    g.globalCompositeOperation = "lighter";
    S.vattenRutor.forEach(function (q, i) {
      for (var j = 0; j < 2; j++) {
        var fas = S.tid / 40 + i * 1.7 + j * 3.1, a = Math.max(0, Math.sin(fas)) * 0.55;
        if (a < 0.05) continue;
        var x = q[0] * RUTA + ((i * 5 + j * 9 + S.tid * 0.05) % 14) + 1, y = q[1] * RUTA + ((i * 7 + j * 6) % 13) + 2;
        g.fillStyle = "rgba(255,255,240," + a.toFixed(2) + ")";
        g.fillRect(ox + R(x), oy + y, 1.5, 0.5);
        g.fillRect(ox + R(x) + 0.5, oy + y - 0.5, 0.5, 1.5);
      }
    });
    g.restore();
  }

  function ritaRingar(g, ox, oy) {
    S.ringar.forEach(function (q) {
      var a = q.liv / q.max;
      g.save();
      g.translate(ox + q.x, oy + q.y);
      g.scale(1, 0.45);
      g.strokeStyle = "rgba(235,248,255," + (a * 0.7).toFixed(2) + ")";
      g.lineWidth = MODERN ? 0.8 : 1;
      g.beginPath(); g.arc(0, 0, q.r, 0, 6.29); g.stroke();
      g.restore();
    });
  }

  // Stjärnhimmel och jorden över månens horisont
  function ritaRymd(g, ox, oy) {
    if (!S.rum.jorden) return;
    for (var ty = 0; ty < RAD; ty++) for (var tx = 0; tx < KOL; tx++) {
      if (S.karta[ty][tx] !== "k") continue;
      for (var i = 0; i < 2; i++) {
        var fro = tx * 13 + ty * 7 + i * 5, a = 0.4 + 0.6 * Math.abs(Math.sin(S.tid / (30 + fro % 20) + fro));
        g.fillStyle = "rgba(255,255,240," + a.toFixed(2) + ")";
        g.fillRect(ox + tx * RUTA + (fro * 3) % 15, oy + ty * RUTA + (fro * 5) % 15, 1, 1);
      }
    }
    var jx = ox + S.rum.jorden[0] * RUTA, jy = oy + S.rum.jorden[1] * RUTA;
    g.save();
    g.beginPath(); g.arc(jx, jy, 11, 0, 6.29); g.clip();
    g.fillStyle = Grafik.farg("b"); g.fillRect(jx - 12, jy - 12, 24, 24);
    g.fillStyle = Grafik.farg("g");
    g.fillRect(jx - 7, jy - 6, 6, 4); g.fillRect(jx - 2, jy - 3, 4, 7); g.fillRect(jx + 3, jy - 8, 4, 3); g.fillRect(jx + 2, jy + 4, 5, 3);
    g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(jx - 9, jy - 9, 8, 2); g.fillRect(jx + 1, jy + 7, 7, 1);
    g.fillStyle = "rgba(0,0,30,0.45)"; g.beginPath(); g.arc(jx + 6, jy + 4, 11, 0, 6.29); g.fill();
    g.restore();
    g.save(); g.globalCompositeOperation = "lighter";
    var gr = g.createRadialGradient(jx, jy, 9, jx, jy, 18);
    gr.addColorStop(0, "rgba(120,180,255,0.35)"); gr.addColorStop(1, "rgba(120,180,255,0)");
    g.fillStyle = gr; g.fillRect(jx - 18, jy - 18, 36, 36);
    g.restore();
  }

  function ritaSno(g, ox, oy) {
    var v = S.varld;
    if (v.bubblor) {
      g.fillStyle = "rgba(235,250,255,0.8)";
      for (var b = 0; b < 22; b++) {
        var bx = ((b * 89 + Math.sin(S.tid / 30 + b) * 4) % BRED + BRED) % BRED;
        var by = SPELH - ((b * 61 + S.tid * (0.2 + (b % 3) * 0.1)) % (SPELH + 10));
        if (MODERN) { g.beginPath(); g.arc(ox + bx, oy + by, b % 4 ? 1.1 : 2, 0, 6.29); g.fill(); }
        else g.fillRect(ox + Math.round(bx), oy + Math.round(by), b % 4 ? 1 : 2, b % 4 ? 1 : 2);
      }
      return;
    }
    if (!v.sno || S.rum.inne || (v.snoTill && har(v.snoTill))) return;
    g.fillStyle = "rgba(255,255,255,0.85)";
    for (var i = 0; i < 46; i++) {
      var fart = 0.25 + (i % 4) * 0.12;
      var x = ((i * 53 + S.tid * 0.18 + Math.sin(S.tid / 50 + i) * 6) % BRED + BRED) % BRED;
      var y = (i * 37 + S.tid * fart) % SPELH;
      if (MODERN) { g.beginPath(); g.arc(ox + x, oy + y, i % 3 ? 0.6 : 0.9, 0, 6.29); g.fill(); }
      else g.fillRect(ox + Math.round(x), oy + Math.round(y), 1, 1);
    }
  }

  // Liten text med pixelsiffror, t.ex. "+10" eller "120"
  function ritaText(g, txt, x, y, farg) {
    for (var i = 0; i < txt.length; i++) {
      g.drawImage(Grafik.figur("siffra_" + txt[i], false, { w: "k" }), x + i * 4 + 1, y + 1);
      g.drawImage(Grafik.figur("siffra_" + txt[i], false, farg ? { w: farg } : null), x + i * 4, y);
    }
  }

  var FSKOTT_FIG = { istapp: 1, hastsko: 1, provror_kast: 1, flamma: 1, laser: 1, vattendroppe: 1, spiralfjader: 1, smaragd: 1, kula: 1, stjarnkula: 1, spokboll: 1, kotte: 1, blackklick: 1, isbit: 1, bona: 1, rok: 1, paketkast: 1, bult: 1, vindpust: 1, graklick: 1, snoboll: 1, siffernoll: 1, kotte2: 1, bit: 1 };
  function ritaScen(ox, oy) {
    ritaKarta(ctx, ox, oy);
    ritaSkakandeBuskar(ctx, ox, oy);
    ritaGlitter(ctx, ox, oy);
    ritaRingar(ctx, ox, oy);
    ritaStralar(ctx, ox, oy);
    ritaVind(ctx, ox, oy);
    ritaFigurer(ctx, ox, oy, true);
    S.skott.forEach(function (q) {
      skugga(ctx, q.x + ox - 2, q.y + oy + 5, 4);
      if (q.typ === "flaska" || q.typ === "syra") { ctx.drawImage(Grafik.figur(q.typ === "syra" ? "ikon_syra" : "ikon_flaska"), R(q.x + ox) - 1, R(q.y + oy) - 3); return; }
      if (q.typ === "kanonkula") { ctx.drawImage(Grafik.figur("kanonkula"), R(q.x + ox) - 3, R(q.y + oy) - 3); return; }
      var fg = q.typ === "eld" ? ["r", "y"] : q.typ === "is" ? ["c", "w"] : ["e", "L"];
      ctx.fillStyle = Grafik.farg(fg[0]); ctx.fillRect(R(q.x + ox) - 1, R(q.y + oy) - 1, 2, 2);
      ctx.fillStyle = Grafik.farg(fg[1]); ctx.fillRect(R(q.x + ox) - 1, R(q.y + oy) - 1, 1, 1);
      if (q.typ === "eld" && S.tid % 3 === 0) poff(q.x, q.y, ["o", "y"], 1);
    });
    if (S.bomb) {
      var bx = S.bomb.x + ox - 8, by = S.bomb.y + oy - 10, blink = S.bomb.t < 40 && (S.tid >> 2) % 2;
      skugga(ctx, bx + 3, by + 13, 10);
      ctx.drawImage(Grafik.figur("bomb", false, blink ? { E: "r", e: "o" } : null), R(bx), R(by));
    }
    if (S.bum) {
      skugga(ctx, S.bum.x + ox - 5, S.bum.y + oy + 8, 10);
      ctx.drawImage(Grafik.figur(Math.floor(S.tid / 4) % 2 ? "bumerang_2" : "bumerang_1"), R(S.bum.x + ox - 8), R(S.bum.y + oy - 8));
    }
    S.fskott.forEach(function (q) { if (FSKOTT_FIG[q.typ]) ctx.drawImage(Grafik.figur(q.typ), R(q.x + ox - 2), R(q.y + oy - 2.5)); else ctx.drawImage(Grafik.figur("morkerkula"), R(q.x + ox - 2.5), R(q.y + oy - 2.5)); });
    S.hskott.forEach(function (q) {
      var hf = HJALPFARG[q.typ] || ["w", "L"];
      ctx.fillStyle = Grafik.farg(hf[1]); ctx.fillRect(R(q.x + ox) - 1.5, R(q.y + oy) - 1.5, 3, 3);
      ctx.fillStyle = Grafik.farg(hf[0]); ctx.fillRect(R(q.x + ox) - 1, R(q.y + oy) - 1.5, 1.5, 1.5);
    });
    if (S.sp && S.sp.facklaT > 0) {
      var fp = framfor(12);
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "rgba(255,160,60,0.5)"; ctx.beginPath(); ctx.arc(fp.x + ox, fp.y + oy, 5 + Math.sin(S.tid) * 1, 0, 6.29); ctx.fill();
      ctx.fillStyle = "rgba(255,240,170,0.7)"; ctx.beginPath(); ctx.arc(fp.x + ox, fp.y + oy, 2.5, 0, 6.29); ctx.fill();
      ctx.restore();
    }
    S.smallar.forEach(function (q) {
      var f = 1 - q.t / 24;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "rgba(255," + Math.round(200 - f * 120) + ",60," + (0.7 * (1 - f)).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(q.x + ox, q.y + oy, 6 + f * 22, 0, 6.29); ctx.fill();
      ctx.restore();
    });
    ritaBarna(ctx, ox, oy);
    ritaPartiklar(ctx, ox, oy);
    ritaFlugor(ctx, ox, oy);
    ritaSno(ctx, ox, oy);
    ritaRymd(ctx, ox, oy);
    ritaLykta(ctx, ox, oy);
    if (S.tidStopp > 0) {
      ctx.fillStyle = "rgba(150,160,220," + (S.tidStopp < 50 && (S.tid >> 3) % 2 ? 0.08 : 0.2) + ")";
      ctx.fillRect(ox, oy, BRED, SPELH);
    }
    Effekter.rita(ctx, ox, oy, effektInfo());
    S.texter.forEach(function (q) {
      ctx.globalAlpha = Math.min(1, q.liv / 15);
      ritaText(ctx, q.txt, R(q.x + ox - q.txt.length * 2), R(q.y + oy), "y");
    });
    ctx.globalAlpha = 1;
  }

  function svart(alfa) {
    if (alfa <= 0) return;
    ctx.globalAlpha = Math.min(1, alfa);
    ctx.fillStyle = Grafik.farg("k");
    ctx.fillRect(0, HUD, BRED, SPELH);
    ctx.globalAlpha = 1;
  }

  function rita() {
    ctx.setTransform(SK, 0, 0, SK, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = Grafik.farg("k");
    ctx.fillRect(0, 0, BRED, HUD + SPELH);
    if (!S.karta) return;
    ritaHud();
    ctx.save();
    ctx.beginPath(); ctx.rect(0, HUD, BRED, SPELH); ctx.clip();
    if (S.lage === "byte" && S.byte.typ === "glid") {
      var f = S.byte.t / S.byte.langd, d = RIKT[S.byte.r];
      f = f * f * (3 - 2 * f);
      var ox = R(-d[0] * BRED * f), oy = R(-d[1] * SPELH * f);
      ctx.drawImage(bildGammal, 0, 0, bildGammal.width, bildGammal.height, ox, HUD + oy, BRED, SPELH);
      ctx.drawImage(bildNy, 0, 0, bildNy.width, bildNy.height, ox + d[0] * BRED, HUD + oy + d[1] * SPELH, BRED, SPELH);
      ritaSpelare(ctx, ox + d[0] * BRED, HUD + oy + d[1] * SPELH);
    } else {
      var sx = 0, sy = 0;
      if (S.skak > 0) { sx = (Math.random() * 3 - 1.5) | 0; sy = (Math.random() * 3 - 1.5) | 0; }
      ritaScen(sx, HUD + sy);
      if (S.lage === "byte" && S.byte.typ === "tona") svart(1 - Math.abs(S.byte.t - 20) / 20);
      if (S.lage === "svimmar") svart(S.svimT / 60);
      if (S.tonaIn > 0) svart(S.tonaIn / 40);
      if (S.lage === "fest") {
        var a = Math.sin(Math.min(1, S.fest.t / 180) * Math.PI) * 0.55;
        ctx.globalAlpha = a;
        ctx.fillStyle = Grafik.farg("w");
        ctx.fillRect(0, HUD, BRED, SPELH);
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
  }

  // ---------- Handkontroll (gamepad) ----------
  // Styrkors eller vänster spak = gå, A/X = handling, B = stäng, Start = meny, Select/Y = saker.
  var padForra = {};
  function lasHandkontroll() {
    var lista = navigator.getGamepads ? navigator.getGamepads() : [];
    var gp = null;
    for (var i = 0; i < (lista ? lista.length : 0); i++) if (lista[i] && lista[i].connected) { gp = lista[i]; break; }
    if (!gp) { K.pad = null; return; }
    var b = function (n) { return !!(gp.buttons[n] && gp.buttons[n].pressed); };
    var ax = gp.axes[0] || 0, ay = gp.axes[1] || 0, r = null;
    if (b(12) || ay < -0.5) r = "upp"; else if (b(13) || ay > 0.5) r = "ner";
    if (b(14) || ax < -0.5) r = "vanster"; else if (b(15) || ax > 0.5) r = "hoger";
    var nytt = function (n) { var nu = b(n), fore = padForra[n]; padForra[n] = nu; return nu && !fore; };
    var a = nytt(0) | nytt(2), bk = nytt(1), start = nytt(9), sel = nytt(8), ybyt = nytt(3);
    if (ybyt && S.lage === "spel") bytB();
    if (bk && S.lage === "spel") { K.b = true; bk = false; }
    var fokusNer = r === "ner" && padForra.r !== "ner", fokusUpp = r === "upp" && padForra.r !== "upp";
    padForra.r = r;
    if (S.lage === "titel" || S.lage === "meny" || S.lage === "saker" || S.lage === "resa" || S.lage === "kemi" || S.lage === "matte" || S.lage === "monster" || S.lage === "akademi") {
      K.pad = null;
      if (fokusNer || fokusUpp) flyttaFokus(fokusNer ? 1 : -1);
      if (a && document.activeElement && document.activeElement.click) { Ljud.starta(); document.activeElement.click(); }
      if (bk || start) { if (S.lage === "meny") stangMeny(); else if (S.lage === "saker") stangSaker(); else if (S.lage === "resa") stangResa(); else if (S.lage === "kemi") Kemi.stang(); else if (S.lage === "matte") Matte.stang(); else if (S.lage === "monster") Monster.stang(); else if (S.lage === "akademi") Akademi.stang(); }
      if (sel && S.lage === "saker") stangSaker();
      return;
    }
    K.pad = r;
    if (a) { Ljud.starta(); K.a = true; }
    if (start) vaxlaMeny();
    if (sel) vaxlaSaker();
  }
  function flyttaFokus(steg) {
    var ruta = S.lage === "titel" ? titel : S.lage === "meny" ? meny : S.lage === "resa" ? resaRuta : S.lage === "kemi" ? document.getElementById("kemi") : S.lage === "matte" ? document.getElementById("matte") : S.lage === "monster" ? document.getElementById("monster") : S.lage === "akademi" ? (document.getElementById("minne").hidden ? document.getElementById("fsport") : document.getElementById("minne")) : sakSkarm;
    var knappar = Array.prototype.slice.call(ruta.querySelectorAll("button")).filter(function (k) { return k.offsetParent; });
    if (!knappar.length) return;
    var i = knappar.indexOf(document.activeElement);
    knappar[(i + steg + knappar.length) % knappar.length].focus();
  }

  // ---------- Vibration ----------
  function vibrera(m) {
    if (inst.vibration === false || !navigator.vibrate) return;
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // först när man har rört skärmen
    try { navigator.vibrate(m); } catch (e) { /* tomt */ }
  }

  // Fast tidssteg: 60 uppdateringar per sekund oavsett skärmens bildfrekvens.
  var senast = 0, ackum = 0;
  function loop(t) {
    if (!senast) senast = t;
    ackum += Math.min(100, t - senast);
    senast = t;
    lasHandkontroll();
    var steg = 0;
    while (ackum >= 1000 / 60 && steg < 5) {
      if (S.lage !== "titel" && S.lage !== "meny" && S.lage !== "saker" && S.lage !== "resa" && S.lage !== "kemi" && S.lage !== "matte" && S.lage !== "monster" && S.lage !== "akademi") uppdatera();
      else S.tid++;
      ackum -= 1000 / 60;
      steg++;
    }
    rita();
    requestAnimationFrame(loop);
  }

  // ---------- Sparning (en sparplats per spelare) ----------
  var MAXPLATSER = 30;
  var plats = inst.plats || 1;
  function sparNyckel(n) { n = n || plats; return n === 1 ? SPARNYCKEL : SPARNYCKEL + "-" + n; }
  // ---------- Framstegsmätaren: hur mycket av hela spelet som är avklarat ----------
  function totalFramsteg() {
    var k = 0, a = 0;
    Object.keys(VARLDAR).forEach(function (vid) { var fv = varldFramsteg(vid); k += fv.klart; a += fv.alla; });
    k += medaljer(); a += MEDALJAMNEN.length * 3;
    return { klart: k, alla: a, procent: Math.floor(k / Math.max(1, a) * 100) };
  }
  function ritaMatare(el) {
    if (!el) return;
    var f = totalFramsteg();
    el.innerHTML = '<div class="matareText"><b>Avklarat</b><span>' + f.klart + " av " + f.alla + " · " + f.procent + ' %</span></div>' +
      '<div class="stapel"><span style="width:' + f.procent + '%"></span></div>';
  }

  function spara() {
    if (!S.varld || !S.ingang || S.lage === "titel") return; // startskärmens bakgrund får aldrig sparas över ett äventyr
    var tf = totalFramsteg(), nyckel = plats + "|" + (S.namn || "") + "|" + (S.ngPlus || 0);
    if (S._klartNyckel === nyckel && tf.klart > S._klart) {
      efter(80, function () { visaOmrade("★ Avklarat " + tf.klart + " av " + tf.alla + " · " + tf.procent + " %", 2800); });
    }
    S._klart = tf.klart; S._klartNyckel = nyckel;
    try {
      localStorage.setItem(sparNyckel(), JSON.stringify({
        v: 1, varld: S.varldId, rum: S.ingang.rum, x: S.ingang.x, y: S.ingang.y, riktning: S.ingang.riktning,
        hjartan: Math.max(2, S.hjartan), max: S.max, saker: S.saker, flaggor: S.flaggor,
        poang: S.poang || 0, dodade: S.dodade || 0, besokt: S.besokt || {}, rekord: S.rekord || {}, ngPlus: S.ngPlus || 0, bSak: S.bSak, namn: S.namn || "", procent: tf.procent
      }));
    } catch (e) { /* tomt */ }
  }
  function lasSparning(n) {
    try {
      var d = JSON.parse(localStorage.getItem(sparNyckel(n)) || "null");
      if (d && VARLDAR[d.varld] && !VARLDAR[d.varld].rum[d.rum]) {
        // Rummet finns inte längre (t.ex. ändrad värld): börja vid världens startplats
        var st = VARLDAR[d.varld].start;
        d.rum = st.rum; d.x = st.x * RUTA; d.y = st.y * RUTA; d.riktning = st.riktning;
      }
      if (d && VARLDAR[d.varld] && VARLDAR[d.varld].rum[d.rum]) return d;
    } catch (e) { /* tomt */ }
    return null;
  }

  function forstaVarld() { return VARLDAR.mossmarken ? "mossmarken" : Object.keys(VARLDAR)[0]; }

  // behall = data från ett klarat äventyr (Nytt spel+): hjärtan, poäng och rekord följer med
  function nyttSpel(behall) {
    try { localStorage.removeItem(sparNyckel()); } catch (e) { /* tomt */ }
    S.flaggor = {}; S.saker = { nycklar: 0 }; S.max = 6; S.hjartan = 6; S.sett = {}; S.poang = 0; S.dodade = 0; S.besokt = {}; S.rekord = {};
    S.ngPlus = 0; S.bSak = null; S.namn = S.nyttNamn || "";
    if (behall) {
      S.namn = behall.namn || "";
      S.max = behall.max || 6; S.hjartan = S.max; S.poang = behall.poang || 0; S.dodade = behall.dodade || 0;
      S.rekord = behall.rekord || {}; S.ngPlus = (behall.ngPlus || 0) + 1;
    }
    valjVarld(forstaVarld());
    var st = S.varld.start;
    S.lage = "spel";
    laddaRum(st.rum);
    S.sp = nySpelare(st.x, st.y, st.riktning);
    S.ingang = { rum: st.rum, x: S.sp.x, y: S.sp.y, riktning: S.sp.riktning };
    spara();
    S.tonaIn = 40;
    visaOmrade(S.rum.namn);
    if (S.varld.intro) efter(45, function () { visaDialog(S.varld.intro); });
  }

  function fortsattSpel() {
    var d = lasSparning();
    if (!d) { nyttSpel(); return; }
    S.flaggor = d.flaggor || {}; S.saker = d.saker || { nycklar: 0 }; S.max = d.max || 6;
    S.hjartan = Math.min(S.max, d.hjartan || S.max); S.sett = {};
    S.poang = d.poang || 0; S.dodade = d.dodade || 0; S.besokt = d.besokt || {}; S.rekord = d.rekord || {};
    S.ngPlus = d.ngPlus || 0; S.bSak = d.bSak || null; S.namn = d.namn || "";
    valjVarld(d.varld);
    S.lage = "spel";
    laddaRum(d.rum);
    S.sp = nySpelare(0, 0, d.riktning);
    S.sp.x = d.x; S.sp.y = d.y;
    S.ingang = { rum: d.rum, x: d.x, y: d.y, riktning: d.riktning };
    S.tonaIn = 40;
    visaOmrade(S.rum.namn);
  }

  // ---------- Titel och spelare ----------
  // Varje spelare har en egen sparplats (mossmark-spar-v1, -2, -3 ...) med sitt namn.
  // Startskärmen visar "Fortsätt som ..." för den som spelade senast, och
  // "Välj spelare" öppnar listan med alla spelare.
  var titel = document.getElementById("titel"), meny = document.getElementById("meny");
  var platsLista = document.getElementById("platser");
  var titelStart = document.getElementById("titelStart"), titelSpelare = document.getElementById("titelSpelare");
  var raderaVantar = 0;

  function sammanfattning(d) {
    var v = VARLDAR[d.varld], r = v && v.rum[d.rum];
    return (v ? v.namn : "") + (r && r.namn && r.namn !== v.namn ? " · " + r.namn : "") +
      " · ♥ " + Math.round((d.max || 6) / 2) + " · " + (d.poang || 0) + " p" + (d.procent != null ? " · " + d.procent + " % klart" : "") + (d.ngPlus ? " · NG+" + d.ngPlus : "");
  }
  function spelarNamn(d, n) { return d && d.namn ? d.namn : "Äventyr " + n + " (utan namn)"; }
  function allaPlatser() {
    var ut = [];
    for (var n = 1; n <= MAXPLATSER; n++) if (lasSparning(n)) ut.push(n);
    return ut;
  }
  function ledigPlats() {
    for (var n = 1; n <= MAXPLATSER; n++) {
      var finns = false;
      try { finns = localStorage.getItem(sparNyckel(n)) !== null; } catch (e) { /* tomt */ }
      if (!finns) return n;
    }
    return 0;
  }
  // Finns namnet redan hos en annan spelare? (stora och små bokstäver räknas lika)
  function namnUpptaget(namn, utom) {
    var t = namn.trim().toLowerCase();
    return allaPlatser().some(function (n) { var d = lasSparning(n); return n !== utom && d && (d.namn || "").trim().toLowerCase() === t; });
  }
  function rensaNamn(namn) { return (namn || "").replace(/\s+/g, " ").trim().slice(0, 16); }

  function startaPlats(n) {
    Ljud.starta();
    plats = n; inst.plats = n; sparaInst();
    titel.hidden = true;
    fortsattSpel();
  }

  // Startvyn: "Fortsätt som ..." och "Välj spelare"
  function byggStart() {
    var ruta = document.getElementById("fortsattRuta");
    ruta.innerHTML = "";
    var d = lasSparning(plats), k = document.createElement("button");
    k.className = "stor huvud fortsatt";
    var b = document.createElement("b"), s = document.createElement("small");
    if (d) {
      b.textContent = "▶ Fortsätt som " + (d.namn || "Äventyr " + plats);
      s.textContent = sammanfattning(d);
      k.addEventListener("click", function () { startaPlats(plats); });
    } else {
      b.textContent = "▶ Börja ett nytt äventyr";
      s.textContent = allaPlatser().length ? "Eller välj en spelare nedanför" : "Skriv ditt namn och sätt igång";
      k.addEventListener("click", function () { visaSpelare(true); });
    }
    k.appendChild(b); k.appendChild(s);
    ruta.appendChild(k);
    k.focus();
  }

  // Spelarlistan
  function byggPlatser() {
    platsLista.innerHTML = "";
    var lista = allaPlatser();
    if (!lista.length) {
      var tom = document.createElement("p"); tom.className = "hjalp"; tom.textContent = "Inga sparade spelare än. Tryck på Ny spelare för att börja.";
      platsLista.appendChild(tom);
    }
    lista.forEach(function (n) {
      var d = lasSparning(n);
      var rad = document.createElement("div");
      rad.className = "plats";
      var k = document.createElement("button");
      k.className = "stor" + (n === plats ? " huvud" : "");
      var rubrik = document.createElement("b"); rubrik.textContent = spelarNamn(d, n);
      var info = document.createElement("small"); info.textContent = sammanfattning(d);
      k.appendChild(rubrik); k.appendChild(info);
      k.addEventListener("click", function () { startaPlats(n); });
      rad.appendChild(k);

      var penna = document.createElement("button");
      penna.className = "radera";
      penna.textContent = "✎";
      penna.setAttribute("aria-label", "Byt namn på " + spelarNamn(d, n));
      penna.addEventListener("click", function () {
        var namn = null;
        try { namn = window.prompt("Nytt namn:", d.namn || ""); } catch (e) { /* tomt */ }
        if (namn === null) return;
        namn = rensaNamn(namn);
        if (namn && namnUpptaget(namn, n)) { window.alert("Det finns redan en spelare som heter " + namn + "."); return; }
        d.namn = namn;
        try { localStorage.setItem(sparNyckel(n), JSON.stringify(d)); } catch (e) { /* tomt */ }
        byggPlatser();
      });
      rad.appendChild(penna);

      if (d.flaggor && d.flaggor.slutBesegrad) {
        var plus = document.createElement("button");
        plus.className = "radera";
        plus.textContent = "Nytt spel+";
        plus.setAttribute("aria-label", "Nytt spel plus för " + spelarNamn(d, n));
        plus.addEventListener("click", function () {
          Ljud.starta();
          plats = n; inst.plats = n; sparaInst();
          titel.hidden = true;
          nyttSpel(d);
          visaOmrade("Nytt spel+ " + S.ngPlus + " – monstren är starkare!", 3500);
        });
        rad.appendChild(plus);
      }

      var bort = document.createElement("button");
      bort.className = "radera";
      bort.textContent = raderaVantar === n ? "Säker?" : "Radera";
      bort.setAttribute("aria-label", "Radera " + spelarNamn(d, n));
      bort.addEventListener("click", function () {
        if (raderaVantar !== n) { raderaVantar = n; byggPlatser(); return; }
        raderaVantar = 0;
        try { localStorage.removeItem(sparNyckel(n)); } catch (e) { /* tomt */ }
        byggPlatser();
      });
      rad.appendChild(bort);
      platsLista.appendChild(rad);
    });
  }

  function visaSpelare(nyDirekt) {
    titelStart.hidden = true;
    titelSpelare.hidden = false;
    raderaVantar = 0;
    byggPlatser();
    var nyRuta = document.getElementById("nySpelareRuta");
    nyRuta.hidden = !nyDirekt;
    document.getElementById("nySpelareSvar").textContent = "";
    document.getElementById("lasInRuta").hidden = true;
    if (nyDirekt) document.getElementById("nySpelareNamn").focus();
    else { var forsta = platsLista.querySelector("button") || document.getElementById("nySpelareKnapp"); forsta.focus(); }
  }
  function visaStartvy() {
    titelSpelare.hidden = true;
    titelStart.hidden = false;
    byggStart();
  }
  document.getElementById("valjSpelareKnapp").addEventListener("click", function () { Ljud.starta(); visaSpelare(false); });
  document.getElementById("spelareTillbaka").addEventListener("click", visaStartvy);
  document.getElementById("nySpelareKnapp").addEventListener("click", function () {
    var r = document.getElementById("nySpelareRuta");
    r.hidden = !r.hidden;
    if (!r.hidden) document.getElementById("nySpelareNamn").focus();
  });
  function borjaNySpelare() {
    var falt = document.getElementById("nySpelareNamn"), svar = document.getElementById("nySpelareSvar");
    var namn = rensaNamn(falt.value);
    if (!namn) { svar.textContent = "Skriv ditt namn först, så att du hittar ditt äventyr igen."; falt.focus(); return; }
    if (namnUpptaget(namn, 0)) { svar.textContent = "Det finns redan en spelare som heter " + namn + ". Välj det namnet i listan, eller skriv ett annat."; falt.focus(); return; }
    var n = ledigPlats();
    if (!n) { svar.textContent = "Det får inte plats fler spelare. Radera en gammal spelare först."; return; }
    Ljud.starta();
    falt.value = "";
    plats = n; inst.plats = n; sparaInst();
    titel.hidden = true;
    S.nyttNamn = namn;
    nyttSpel();
    S.nyttNamn = "";
  }
  document.getElementById("nySpelareBorja").addEventListener("click", borjaNySpelare);
  document.getElementById("nySpelareNamn").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); borjaNySpelare(); } });

  // ---------- Sparkod: flytta ett äventyr mellan telefoner ----------
  function tillKod(d) { return "MOSSMARK:" + btoa(unescape(encodeURIComponent(JSON.stringify(d)))); }
  function franKod(text) {
    try {
      var t = (text || "").trim().replace(/\s+/g, "");
      if (t.indexOf("MOSSMARK:") !== 0) return null;
      var d = JSON.parse(decodeURIComponent(escape(atob(t.slice(9)))));
      return d && VARLDAR[d.varld] ? d : null;
    } catch (e) { return null; }
  }
  var lasInRuta = document.getElementById("lasInRuta"), lasInText = document.getElementById("lasInText"), lasInSvar = document.getElementById("lasInSvar");
  document.getElementById("lasInKnapp").addEventListener("click", function () {
    lasInRuta.hidden = !lasInRuta.hidden;
    lasInSvar.textContent = "";
    if (!lasInRuta.hidden) lasInText.focus();
  });
  document.getElementById("lasInLagg").addEventListener("click", function () {
    var d = franKod(lasInText.value);
    if (!d) { lasInSvar.textContent = "Koden fungerade inte. Kopiera hela koden och försök igen."; return; }
    var n = ledigPlats();
    if (!n) { lasInSvar.textContent = "Det får inte plats fler spelare. Radera en gammal spelare först."; return; }
    // Samma namn som en spelare som redan finns? Lägg till en siffra så att de går att skilja åt.
    var bas = rensaNamn(d.namn) || "Inläst", namn = bas, i = 2;
    while (namnUpptaget(namn, 0)) namn = rensaNamn(bas.slice(0, 13) + " " + i++);
    d.namn = namn;
    try { localStorage.setItem(sparNyckel(n), JSON.stringify(d)); } catch (e) { /* tomt */ }
    lasInSvar.textContent = "Klart! " + namn + " finns nu i listan.";
    lasInText.value = "";
    byggPlatser();
  });

  function visaTitel() {
    var d = lasSparning();
    titel.hidden = false;
    S.lage = "titel";
    visaStartvy();
    // Visa senaste äventyrets rum i bakgrunden
    S.flaggor = d ? d.flaggor || {} : {};
    S.saker = d ? d.saker || { nycklar: 0 } : { nycklar: 0 };
    S.max = d ? d.max || 6 : 6;
    S.hjartan = d ? Math.min(S.max, d.hjartan || S.max) : 6;
    S.poang = d ? d.poang || 0 : 0;
    valjVarld(d ? d.varld : forstaVarld());
    laddaRum(d ? d.rum : S.varld.start.rum);
    S.sp = null;
    Ljud.musik(null);
  }

  function vaxlaMeny() {
    if (S.lage === "titel") return;
    if (S.lage === "saker") stangSaker();
    if (S.lage === "meny") { stangMeny(); return; }
    S.foreMeny = S.lage;
    S.lage = "meny";
    meny.hidden = false;
    document.getElementById("sparaRuta").hidden = true;
    document.getElementById("kodRuta").hidden = true;
    uppdateraMenyKnappar();
    document.getElementById("menyStang").focus();
  }
  function stangMeny() {
    meny.hidden = true;
    S.lage = S.foreMeny || "spel";
    K.a = false;
  }
  document.getElementById("menyKnapp").addEventListener("click", function () { Ljud.starta(); vaxlaMeny(); });
  document.getElementById("menyStang").addEventListener("click", stangMeny);
  // ---------- Ledtrådar ----------
  function ledtrad() {
    var rader = S.varld.ledtradar || [];
    for (var i = 0; i < rader.length; i++) {
      var r = rader[i];
      if (!villkor(r)) continue;
      if (r.inteRum && S.besokt && S.besokt[S.varldId + "|" + r.inteRum]) continue;
      return r.text;
    }
    return "Utforska vidare! Se 🎒 → Karta för vad som är kvar i varje rum.";
  }
  document.getElementById("menyLedtrad").addEventListener("click", function () {
    var text = ledtrad();
    stangMeny();
    visaDialog([text], "💡 Ledtråd");
  });

  // Spara nu: första gången skriver man sitt namn, sedan sparas spelet under det namnet
  var sparaRuta = document.getElementById("sparaRuta");
  function sparaHar() {
    if (S.sp && S.foreMeny === "spel") S.ingang = { rum: S.rumId, x: S.sp.x, y: S.sp.y, riktning: S.sp.riktning };
    spara();
    var nu = new Date();
    document.getElementById("sparaNamnRad").hidden = true;
    document.getElementById("sparaText").textContent = "";
    document.getElementById("sparaSvar").textContent = "✓ Sparat som " + S.namn + " (kl. " + ("0" + nu.getHours()).slice(-2) + ":" + ("0" + nu.getMinutes()).slice(-2) +
      "). Nästa gång väljer du ditt namn under Välj spelare på startskärmen.";
  }
  function sparaMedNamn() {
    var falt = document.getElementById("sparaNamn"), svar = document.getElementById("sparaSvar");
    var namn = rensaNamn(falt.value);
    if (!namn) { svar.textContent = "Skriv ditt namn först."; falt.focus(); return; }
    if (namnUpptaget(namn, plats)) { svar.textContent = "Det finns redan en spelare som heter " + namn + ". Skriv ett annat namn, till exempel med en bokstav efter."; falt.focus(); return; }
    S.namn = namn;
    falt.value = "";
    sparaHar();
  }
  document.getElementById("menySpara").addEventListener("click", function () {
    document.getElementById("kodRuta").hidden = true;
    if (!sparaRuta.hidden) { sparaRuta.hidden = true; return; }
    sparaRuta.hidden = false;
    document.getElementById("sparaSvar").textContent = "";
    if (S.namn) { sparaHar(); return; }
    document.getElementById("sparaText").textContent = "Vad heter du? Spelet sparas under ditt namn, så att flera kan spela på samma telefon utan att äventyren blandas ihop.";
    document.getElementById("sparaNamnRad").hidden = false;
    document.getElementById("sparaNamn").focus();
  });
  document.getElementById("sparaKnapp").addEventListener("click", sparaMedNamn);
  document.getElementById("sparaNamn").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); sparaMedNamn(); } });
  document.getElementById("menyKod").addEventListener("click", function () {
    var ruta = document.getElementById("kodRuta"), text = document.getElementById("kodText");
    sparaRuta.hidden = true;
    if (!ruta.hidden) { ruta.hidden = true; return; }
    if (S.sp && S.foreMeny === "spel") S.ingang = { rum: S.rumId, x: S.sp.x, y: S.sp.y, riktning: S.sp.riktning };
    spara();
    text.value = tillKod(lasSparning() || {});
    ruta.hidden = false;
    document.getElementById("kodSvar").textContent = "";
  });
  document.getElementById("kodKopiera").addEventListener("click", function () {
    var text = document.getElementById("kodText"), svar = document.getElementById("kodSvar");
    text.select();
    var klart = function () { svar.textContent = "Kopierad! Klistra in den i en annan telefon: startskärmen → Välj spelare → Läs in sparkod."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text.value).then(klart, function () { try { document.execCommand("copy"); klart(); } catch (e) { svar.textContent = "Markera koden och kopiera den själv."; } });
    else { try { document.execCommand("copy"); klart(); } catch (e) { svar.textContent = "Markera koden och kopiera den själv."; } }
  });
  document.getElementById("menyTitel").addEventListener("click", function () {
    spara();
    meny.hidden = true;
    dlg.hidden = true; S.dialog = null;
    visaTitel();
  });

  // ---------- Sakskärm och karta ----------
  var sakSkarm = document.getElementById("saker");
  var sakFlik = "saker", kartVarld = null;

  // Beskrivningar av sakerna (i den ordning de visas)
  var SAKLISTA = [
    { sak: "kapp", namn: "Ylvas käpp", text: "Svinga den med A. Röjer buskar och gräs, knackar på sångstenar och tänder lyktor." },
    { sak: "nycklar", namn: "Mässingsnyckel", text: "Passar en stor, låst dörr.", figur: "nyckel" },
    { sak: "ljussten", namn: "Ljusstenen", text: "Varm och lysande. Den hör hemma i Ljusets tempel." },
    { sak: "lykta", namn: "Lykta", text: "Lyser upp mörka platser. Svinga käppen mot släckta lyktor för att tända dem." },
    { sak: "skarvor", namn: "Månskärvor", text: "Bitar av den sönderslagna månen. Tre stycken blir en hel.", figur: "manskarva" },
    { sak: "manljus", namn: "Månljuset", text: "Månens ljus, lagat igen. Det ska tillbaka upp i Månlyktan." },
    { sak: "stovlar", namn: "Vadarstövlar", text: "Mor Vides gamla stövlar. Med dem kan du vada genom grunt, ljusare vatten." },
    { sak: "brev", namn: "Ylvas brev", text: "Till Ylvas syster Vide, som försvann genom portalen för länge sedan." },
    { sak: "spo", namn: "Fiskespö", text: "Det står \"BO\" på handtaget. Någon saknar det säkert." },
    { sak: "klapp", namn: "Klockkläppen", text: "Kläppen till Vårklockan på Klocktoppen." },
    { sak: "brod", namn: "Ylvas limpa", text: "Nybakat bröd. Någon har aldrig smakat bröd..." },
    { sak: "solros", namn: "Solros", text: "Den första blomman på Frostfjället efter vintern. Den vänder sig mot ljuset." },
    { sak: "solsten", namn: "Solstenen", text: "Glöder som en liten sol. Den ska lysa i fyren på Solkusten." },
    { sak: "regnbagssten", namn: "Regnbågsstenen", text: "Skimrar i alla färger. Den hör hemma i Vindharpan i Molnporten." },
    { sak: "kalldroppe", namn: "Källdroppen", text: "En droppe som aldrig torkar. Lägg den i den torra källan i Oasen." },
    { sak: "ackord_a", namn: "A-ackordet", text: "Ett förlorat ackord. Rockbandet Åskvägg på Rockscenen saknar det." },
    { sak: "ackord_d", namn: "D-ackordet", text: "Ett förlorat ackord. Rockbandet Åskvägg på Rockscenen saknar det." },
    { sak: "ackord_e", namn: "E-ackordet", text: "Ett förlorat ackord. Rockbandet Åskvägg på Rockscenen saknar det." },
    { sak: "strake", namn: "Cellons stråke", text: "Lång och smidig. Den coolaste punkbandet i stan vill nog ha den." },
    { sak: "syror", namn: "Syraflaskor", text: "Rätt blandad syra. Lägg den på B och kasta! Professor Galenius i Bubbellabbet tål inget annat." },
    { sak: "flaskor", namn: "Tomma flaskor", text: "Lägg dem på B och kasta! Svarte Sam i Gyllene Sporren tål inget annat." },
    { sak: "norrsken", namn: "Norrskenskristallen", text: "Den skimrar grönt och lila som norrsken. Den hör hemma i Norrskensaltaret i Igloobyn." },
    { sak: "silkesnystan", namn: "Spindeldrottningens silke", text: "Ett nystan av skimrande spindelsilke. Det är starkare än stål men mjukt som moln." },
    { sak: "jaguaroga", namn: "Jaguarens smaragd", text: "Den gröna stenen från jaguarstatyns öga. Den glittrar som solljus genom djungelns blad." },
    { sak: "trex_tand", namn: "Tyrannus mjölktand", text: "Kung Tyrannus tappade sin första mjölktand. Den är större än din hand!" },
    { sak: "stjarnkristall", namn: "Zirkonias stjärnkristall", text: "Robotdrottningens kristall. Den surrar lite och lyser som en liten stjärna." },
    { sak: "guldklubba", namn: "Den gyllene klubban", text: "Godisrikets finaste klubba. Den smakar honung och tar aldrig slut." },
    { sak: "speldosa", namn: "Speldosan", text: "En liten speldosa från leksaksaffären. Den spelar en vaggvisa när man öppnar locket." },
    { sak: "vikingahjalm", namn: "Vikingahjälmen", text: "En riktig vikingahjälm från fjorden. (Riktiga vikingar hade faktiskt inga horn – men den här har det.)" },
    { sak: "fickur", namn: "Urverkets fickur", text: "Ett guldfickur från Klocktornet. Det tickar lugnt och går alltid rätt." },
    { sak: "kikare", namn: "Kapten Krokigs kikare", text: "En kikare i mässing. Med den kan man se ända bort till horisonten – och lite till." },
    { sak: "trollstav", namn: "Trollkarlens stav", text: "Hokus trollstav. Den gör inga trick längre, men den glittrar fint i solen." },
    { sak: "spoklykta", namn: "Spöklyktan", text: "Lyktan som fångade Greve Gnissel. Nu lyser den bara mysigt blått." },
    { sak: "guldagg", namn: "Guldägget", text: "Ett ägg av rent guld från Bondgården. Hönsen är väldigt stolta över det." },
    { sak: "guldpenna", namn: "Den gyllene pennan", text: "Pennan som skrev Bokstavslandets alla sagor. Den skriver bara snälla ord." },
    { sak: "stjarnkarta", namn: "Stjärnkartan", text: "En karta över alla planeter och stjärnor. Kometen ritade den själv." },
    { sak: "guldharpa", namn: "Guldharpan", text: "Jättens harpa av guld. Den spelar en vaggvisa alldeles själv." },
    { sak: "drakfjall", namn: "Drakfjället", text: "Ett skimrande grönt fjäll från Sotdraken. Det är varmt som en liten brasa." },
    { sak: "vinterkrona", namn: "Vinterkronan", text: "Vinterkungens krona av is. Den smälter aldrig, och den glittrar som frost i solen." },
    { sak: "kulram", namn: "Den gyllene kulramen", text: "Räknetrollets kulram. Med den blir det lätt att räkna ut vad som helst." },
    { sak: "skiftnyckel", namn: "Guldskiftnyckeln", text: "En skiftnyckel av guld från Robotverkstaden. Den passar alla muttrar i hela världen." },
    { sak: "guldnackros", namn: "Guldnäckrosen", text: "En näckros av guld från Grodträsket. Den flyter, fast den är av metall!" },
    { sak: "pensel", namn: "Regnbågspenseln", text: "Gråmannens pensel. Den målar i alla regnbågens färger på en gång." },
    { sak: "frimarke", namn: "Guldfrimärket", text: "Världens finaste frimärke. Ett brev med det kommer alltid fram." },
    { sak: "guldpussel", namn: "Den gyllene pusselbiten", text: "Den sista biten i Pusselmästarens stora pussel. Den passar överallt." },
    { sak: "honungsburk", namn: "Honungsburken", text: "En burk med Bikupans godaste honung. Den tar aldrig slut." },
    { sak: "vindros", namn: "Vindrosen", text: "Vindhäxans vindros. Den visar alltid åt vilket håll vinden blåser." },
    { sak: "guldsax", namn: "Den gyllene saxen", text: "Häcktrollets trädgårdssax. Den klipper de vackraste häckar." },
    { sak: "guldminne", namn: "Det gyllene minnet", text: "RAMonas finaste minnessticka, av rent guld. Den glömmer aldrig någonting – inte ens när strömmen går." },
    { sak: "treudd", namn: "Neptuns treudd", text: "Havskungens gyllene treudd. Den sprutar inte eld längre – nu bubblar den bara lite, lugnt och snällt." },
    { sak: "rubin", namn: "Kleopatras rubin", text: "Drottningens röda ädelsten. Den glöder varmt, som solnedgången över Nilen." },
    { sak: "slangbella", namn: "Slangbella", text: "Skjut med B (X på tangentbordet). Träffar monster, måltavlor, spakar och sångstenar på avstånd – och spräcker sprickiga klippor." },
    { sak: "mantel", namn: "Ylvas mantel", text: "Sydd med en pärla från havet. Halverar skadan du tar." },
    { sak: "ring", namn: "Linneas ring", text: "Prinsessans tack. Fler hjärtan att plocka upp – och de läker dubbelt så mycket." },
    { sak: "flojt", namn: "Vindflöjten", text: "Spela den (på B, eller med knappen här) så bär vinden dig till vilken värld du vill av dem du har besökt." },
    { sak: "sandaler", namn: "Vindsandaler", text: "En gåva från Stella på Pärlstranden. Du springer snabbare." },
    { sak: "fackla", namn: "Fackla", text: "Lägg den på B. Bränner buskar, högt gräs och taggsnår – där kan det gömma sig saker och hemliga ingångar." },
    { sak: "eldsten", namn: "Eldstenar", text: "Till slangbellan. Tänder lyktor på avstånd och bränner buskar." },
    { sak: "issten", namn: "Isstenar", text: "Till slangbellan. Fryser vatten till is och får lava att stelna. Fryser monster en stund." },
    { sak: "bumerang", namn: "Bumerang", text: "Flyger iväg och kommer tillbaka. Hämtar saker utom räckhåll och lamslår monster." },
    { sak: "bomber", namn: "Bomber", text: "Spränger stenblock och sprickiga klippor. Håll avstånd!" },
    { sak: "djupnyckel", namn: "Djupnyckeln", text: "Öppnar porten till Hjärtkammaren, längst ner i Underjorden.", figur: "nyckel" },
    { sak: "guldkapp", namn: "Guldkäppen", text: "Sångstenarnas gåva. Käppen slår dubbelt så hårt på bossar." },
    { sak: "knapp", namn: "Glänsande knapp", text: "Kväk hittade den i dammen. Någon som gillar glittriga saker vill kanske ha den?" },
    { sak: "fjader", namn: "Uggelfjäder", text: "En mjuk fjäder från Ruva. Den skulle bli en fin penna." },
    { sak: "notblad", namn: "Notblad", text: "Toves nya visa. Någon som tycker om sång blir säkert glad." },
    { sak: "iskristall", namn: "Iskristall", text: "Den smälter aldrig. Perfekt för den som behöver hålla något kallt." },
    { sak: "parla", namn: "Pärla", text: "Skimrande och vacker. Ylva brukar sy fina saker..." }
  ];

  function ikon(namn, byt, storlek) {
    var c = document.createElement("canvas"), f = Grafik.figur(namn, false, byt);
    storlek = storlek || 48;
    c.width = storlek; c.height = storlek;
    var g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    var sk = Math.floor(storlek / Math.max(f.width, f.height));
    g.drawImage(f, (storlek - f.width * sk) / 2, (storlek - f.height * sk) / 2, f.width * sk, f.height * sk);
    return c;
  }

  function vaxlaSaker() {
    if (S.lage === "saker") { stangSaker(); return; }
    if (S.lage !== "spel" && S.lage !== "dialog") return;
    S.foreSaker = S.lage;
    S.lage = "saker";
    kartVarld = S.varldId;
    sakSkarm.hidden = false;
    byggSaker();
    document.getElementById("sakerStang").focus();
  }
  function stangSaker() {
    sakSkarm.hidden = true;
    S.lage = S.foreSaker || "spel";
    K.a = false;
  }
  document.getElementById("sakKnapp").addEventListener("click", function () { Ljud.starta(); vaxlaSaker(); });
  document.getElementById("sakerStang").addEventListener("click", stangSaker);
  document.querySelectorAll("[data-flik]").forEach(function (b) {
    b.addEventListener("click", function () { sakFlik = b.dataset.flik; byggSaker(); });
  });

  function byggSaker() {
    document.querySelectorAll("[data-flik]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.flik === sakFlik); });
    var inne = document.getElementById("sakerInne");
    inne.innerHTML = "";
    ritaMatare(document.getElementById("sakMatare"));
    if (sakFlik === "saker") byggSakLista(inne); else if (sakFlik === "akademi") byggAkademiFlik(inne); else byggKartFlik(inne);
  }

  function byggSakLista(inne) {
    var topp = document.createElement("p");
    topp.className = "sakTopp";
    topp.textContent = "♥ " + S.max / 2 + " hjärtan · " + (S.poang || 0) + " poäng · " + (S.dodade || 0) + " monster besegrade";
    inne.appendChild(topp);
    var lista = document.createElement("div");
    lista.className = "sakLista";
    var antal = 0;
    SAKLISTA.forEach(function (s) {
      var har2 = s.sak === "nycklar" ? (S.saker.nycklar || 0) > 0 : s.sak === "skarvor" ? (S.saker.skarvor || 0) > 0 && !S.flaggor.skarvorKlara : !!S.saker[s.sak];
      if (!har2) return;
      antal++;
      var rad = document.createElement("div");
      rad.className = "sakRad";
      rad.appendChild(ikon(s.figur || (SAKER[s.sak] && SAKER[s.sak].figur) || s.sak));
      var t = document.createElement("div");
      if (BSAKER.indexOf(s.sak) >= 0 && harB(s.sak)) {
        var valj = document.createElement("button");
        valj.className = "val valjB";
        valj.textContent = S.bSak === s.sak ? "På B ✓" : "Lägg på B";
        valj.setAttribute("aria-pressed", S.bSak === s.sak);
        valj.addEventListener("click", function () { S.bSak = s.sak; Ljud.klick(); byggSaker(); });
        rad.appendChild(t);
        rad.appendChild(valj);
        if (s.sak === "flojt") {
          var spela = document.createElement("button");
          spela.className = "val valjB";
          spela.textContent = "Spela ♪";
          spela.addEventListener("click", function () { stangSaker(); spelaFlojt(); });
          rad.appendChild(spela);
        }
      } else rad.appendChild(t);
      var b = document.createElement("b");
      b.textContent = s.namn + (s.sak === "nycklar" && S.saker.nycklar > 1 ? " × " + S.saker.nycklar : "") + (s.sak === "skarvor" ? " (" + S.saker.skarvor + " av 3)" : "");
      var p = document.createElement("span"); p.textContent = s.text;
      t.appendChild(b); t.appendChild(p);
      lista.appendChild(rad);
    });
    if (!antal) { var tom = document.createElement("p"); tom.className = "hjalp"; tom.textContent = "Du bär inte på något än. Prata med Ylva i Gläntan!"; lista.appendChild(tom); }
    inne.appendChild(lista);

    // Hemligheter med ledtrådar
    var hem = allaHemligheter();
    if (hem.length) {
      var hh = document.createElement("h3");
      hh.textContent = "Hemligheter " + hem.filter(hemlisHittad2).length + " av " + hem.length;
      inne.appendChild(hh);
      Object.keys(VARLDAR).forEach(function (vid) {
        var lista2 = hem.filter(function (h) { return h.varld === vid; });
        if (!lista2.length) return;
        var p3 = document.createElement("p"); p3.className = "hjalp";
        if (!harBesokt(vid)) { p3.textContent = "???: " + lista2.length + " hemligheter väntar i en värld du inte har besökt än."; inne.appendChild(p3); return; }
        var b3 = document.createElement("b"); b3.textContent = VARLDAR[vid].namn; p3.appendChild(b3);
        lista2.forEach(function (h) {
          var rad3 = document.createElement("span");
          rad3.style.display = "block";
          rad3.textContent = hemlisHittad2(h) ? "✓ " + h.namn : "? " + h.ledtrad;
          p3.appendChild(rad3);
        });
        inne.appendChild(p3);
      });
    }

    // Revanschrekord
    var rek = Object.keys(S.rekord || {});
    if (rek.length) {
      var hr = document.createElement("h3"); hr.textContent = "Revanschrekord"; inne.appendChild(hr);
      rek.forEach(function (k) {
        var p2 = document.createElement("p"); p2.className = "hjalp";
        p2.textContent = (S.rekord[k].namn || k) + ": " + tidText(S.rekord[k].tid);
        inne.appendChild(p2);
      });
    }

    // Stjärnblommor per värld
    var h = document.createElement("h3");
    h.textContent = "Stjärnblommor " + blommorHittade() + " av " + allaBlommor().length;
    inne.appendChild(h);
    Object.keys(VARLDAR).forEach(function (vid) {
      var v = VARLDAR[vid], flaggor = [];
      Object.keys(v.rum).forEach(function (rid) { (v.rum[rid].saker || []).forEach(function (d) { if (d.typ === "blomma") flaggor.push(d.flagga); }); });
      if (!flaggor.length) return;
      var rad = document.createElement("div");
      rad.className = "blomRad";
      var namn = document.createElement("span");
      namn.textContent = harBesokt(vid) ? v.namn : "???";
      rad.appendChild(namn);
      flaggor.forEach(function (f) {
        var c = ikon("blomma", har(f) ? null : { P: "E", y: "e", w: "e", G: "E", g: "E" }, 32);
        if (!har(f)) c.style.opacity = "0.45";
        rad.appendChild(c);
      });
      inne.appendChild(rad);
    });
  }

  function harBesokt(vid) {
    return Object.keys(S.besokt || {}).some(function (k) { return k.indexOf(vid + "|") === 0; }) || vid === S.varldId;
  }

  function byggAkademiFlik(inne) {
    var topp = document.createElement("p");
    topp.className = "sakTopp";
    topp.textContent = "Medaljer: " + medaljer() + " av " + MEDALJAMNEN.length * 3 + ". Minst 75 % rätt ger brons på Lätt, silver på Medel och guld på Svår.";
    inne.appendChild(topp);
    var lista = document.createElement("div");
    lista.className = "medaljLista";
    MEDALJAMNEN.forEach(function (m) {
      var n = S.flaggor["medalj_" + m.id] || 0;
      var rad = document.createElement("div");
      rad.className = "medaljRad";
      var med = "";
      for (var i = 1; i <= 3; i++) med += '<span class="' + (i <= n ? "fatt" : "saknas") + '">' + MEDALJIKON[i] + "</span>";
      rad.innerHTML = '<b>' + m.ikon + " " + m.namn + '</b><span class="medaljer">' + med + '</span><small>' + m.plats + "</small>";
      lista.appendChild(rad);
    });
    inne.appendChild(lista);
  }

  function byggKartFlik(inne) {
    var rad = document.createElement("div");
    rad.className = "rad";
    Object.keys(VARLDAR).forEach(function (vid) {
      if (!harBesokt(vid)) return;
      var b = document.createElement("button");
      b.className = "val";
      b.textContent = VARLDAR[vid].namn;
      b.setAttribute("aria-pressed", vid === kartVarld);
      b.addEventListener("click", function () { kartVarld = vid; byggSaker(); });
      rad.appendChild(b);
    });
    inne.appendChild(rad);

    var v = VARLDAR[kartVarld], rumLista = Object.keys(v.rum);
    // Översikt för världen
    var fs = varldFramsteg(kartVarld);
    var ov = document.createElement("div");
    ov.className = "framsteg";
    var stapel = document.createElement("div");
    stapel.className = "stapel";
    var fyll = document.createElement("span"); fyll.style.width = fs.procent + "%"; stapel.appendChild(fyll);
    var rubrik = document.createElement("b"); rubrik.textContent = v.namn + ": " + fs.procent + " % klart";
    ov.appendChild(rubrik); ov.appendChild(stapel);
    var rader = [];
    if (v.flugFlagga) rader.push((har(v.flugFlagga) ? "✓ " : "○ ") + "Huvuduppdraget");
    [["bossar", "Bossar"], ["gator", "Gåtor"], ["kistor", "Kistor"], ["hjartan", "Hjärtbehållare"], ["blommor", "Stjärnblommor"], ["hemligheter", "Hemligheter"]].forEach(function (k) {
      var f = fs[k[0]];
      if (f[1]) rader.push((f[0] >= f[1] ? "✓ " : "○ ") + k[1] + " " + f[0] + " av " + f[1]);
    });
    var ul = document.createElement("div"); ul.className = "framstegRader";
    rader.forEach(function (t) { var sp = document.createElement("span"); sp.textContent = t; ul.appendChild(sp); });
    ov.appendChild(ul);
    inne.appendChild(ov);
    var ute = rumLista.filter(function (r) { return v.rum[r].plats; });
    var minX = 99, minY = 99, maxX = -99, maxY = -99;
    ute.forEach(function (r) { var p = v.rum[r].plats; minX = Math.min(minX, p[0]); minY = Math.min(minY, p[1]); maxX = Math.max(maxX, p[0]); maxY = Math.max(maxY, p[1]); });
    var CB = 84, CH = 58, PAD = 8;
    var c = document.createElement("canvas");
    var dpr = window.devicePixelRatio || 1;
    var bw = (maxX - minX + 1) * CB + PAD * 2, bh = (maxY - minY + 1) * CH + PAD * 2;
    c.width = bw * dpr; c.height = bh * dpr;
    c.style.width = bw + "px"; c.style.maxWidth = "100%";
    c.className = "karta";
    var g = c.getContext("2d");
    g.scale(dpr, dpr);
    var stil = getComputedStyle(document.documentElement);
    var accent = stil.getPropertyValue("--accent").trim() || "#3f7d3a", text = stil.getPropertyValue("--text").trim() || "#222", dov = stil.getPropertyValue("--dov").trim() || "#777", linje = stil.getPropertyValue("--linje").trim() || "#ccc";
    var harRum = function (rid) { return !!(S.besokt && S.besokt[kartVarld + "|" + rid]) || (kartVarld === S.varldId && rid === S.rumId); };
    // Gångar mellan grannar
    g.strokeStyle = linje; g.lineWidth = 3;
    ute.forEach(function (rid) {
      if (!harRum(rid)) return;
      var p = v.rum[rid].plats;
      [[1, 0], [0, 1]].forEach(function (d) {
        var gr = v._plats && v._plats[(p[0] + d[0]) + "," + (p[1] + d[1])];
        if (!gr || !harRum(gr)) return;
        var x = PAD + (p[0] - minX) * CB + CB / 2, y = PAD + (p[1] - minY) * CH + CH / 2;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + d[0] * CB, y + d[1] * CH); g.stroke();
      });
    });
    ute.forEach(function (rid) {
      var r = v.rum[rid], p = r.plats;
      var x = PAD + (p[0] - minX) * CB + 4, y = PAD + (p[1] - minY) * CH + 4, w = CB - 8, h = CH - 8;
      var nu = kartVarld === S.varldId && (rid === S.rumId || (S.rum && !S.rum.plats && narmasteUte() === rid));
      if (!harRum(rid)) {
        g.setLineDash([4, 4]); g.strokeStyle = linje; g.lineWidth = 1.5;
        g.strokeRect(x + 0.5, y + 0.5, w, h); g.setLineDash([]);
        return;
      }
      g.fillStyle = nu ? accent : linje;
      g.globalAlpha = nu ? 0.35 : 0.6;
      g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 8) : g.rect(x, y, w, h); g.fill();
      g.globalAlpha = 1;
      if (nu) { g.strokeStyle = accent; g.lineWidth = 2.5; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 8) : g.rect(x, y, w, h); g.stroke(); }
      g.fillStyle = text;
      g.font = "600 11px system-ui, sans-serif";
      g.textAlign = "center"; g.textBaseline = "middle";
      var ord = r.namn.split(" "), rader = ord.length > 1 && r.namn.length > 11 ? [ord.slice(0, Math.ceil(ord.length / 2)).join(" "), ord.slice(Math.ceil(ord.length / 2)).join(" ")] : [r.namn];
      rader.forEach(function (t, i) { g.fillText(t, x + w / 2, y + h / 2 + (i - (rader.length - 1) / 2) * 13); });
      if (nu) { g.fillStyle = accent; g.beginPath(); g.arc(x + 9, y + 9, 4, 0, 6.29); g.fill(); }
      // Hur mycket som är kvar i rummet
      var rk = rumFramsteg(kartVarld, rid);
      if (rk.totalt) {
        var klar = rk.kvar === 0;
        g.fillStyle = klar ? "#4caf50" : "#e0a020";
        g.beginPath(); g.arc(x + w - 9, y + 9, 6.5, 0, 6.29); g.fill();
        g.fillStyle = "#fff"; g.font = "700 10px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText(klar ? "✓" : String(rk.kvar), x + w - 9, y + 9.5);
      }
    });
    inne.appendChild(c);
    // Inomhus
    var inomhus = rumLista.filter(function (rid) { return !v.rum[rid].plats && harRum(rid); });
    if (inomhus.length) {
      var p = document.createElement("p");
      p.className = "hjalp";
      p.textContent = "Inomhus: " + inomhus.map(function (rid) { return v.rum[rid].namn + (kartVarld === S.varldId && rid === S.rumId ? " (du är här)" : ""); }).join(", ");
      inne.appendChild(p);
    }
    var forklaring = document.createElement("p");
    forklaring.className = "hjalp";
    forklaring.style.color = dov;
    forklaring.textContent = "Streckade rutor: platser du inte har besökt än. Gul siffra: så många saker är kvar i rummet (kistor, gåtor, blommor, bossar). Grön bock: allt klart!";
    inne.appendChild(forklaring);
  }

  // Vilket uterum en dörr leder ut till (för att markera var man är när man är inne)
  function narmasteUte() {
    var hitta = null;
    Object.keys(S.varld.rum).forEach(function (rid) {
      (S.varld.rum[rid].dorrar || []).forEach(function (d) { if (d.till && d.till.rum === S.rumId && S.varld.rum[rid].plats) hitta = rid; });
    });
    return hitta;
  }

  function uppdateraMenyKnappar() {
    document.querySelectorAll("[data-valtema]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.valtema === inst.tema); });
    document.querySelectorAll("[data-vallage]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.vallage === inst.lage); });
    document.querySelectorAll("[data-valstil]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.valstil === inst.stil); });
    var vk = document.getElementById("valVibration");
    if (vk) { vk.hidden = !navigator.vibrate; vk.setAttribute("aria-pressed", inst.vibration !== false); vk.textContent = inst.vibration !== false ? "Vibration: på" : "Vibration: av"; }
    ritaMatare(document.getElementById("menyMatare"));
    var fs = document.getElementById("framsteg");
    if (fs) {
      var kvar = MONSTER_PER_HJ - ((S.dodade || 0) % MONSTER_PER_HJ);
      fs.innerHTML = "";
      [
        "Poäng: " + (S.poang || 0),
        "Besegrade monster: " + (S.dodade || 0) + (S.max < MAXHJ ? " (" + kvar + " till nästa hjärta)" : ""),
        "Hjärtan: " + S.max / 2 + " av " + MAXHJ / 2,
        "Stjärnblommor: " + blommorHittade() + " av " + allaBlommor().length,
        "Alkemistens frågesport: " + (S.flaggor.kemiBast ? "bäst " + S.flaggor.kemiBast + " av 8" : "inte provad än"),
        "Räknemästarens formler: " + (S.flaggor.matteBast ? "bäst " + S.flaggor.matteBast + " av 6" : "inte provade än"),
        "Mönsterkammaren: " + (S.flaggor.monsterBast ? "bäst " + S.flaggor.monsterBast + " av 6" : "inte provad än"),
        "Akademins medaljer: " + medaljer() + " av " + MEDALJAMNEN.length * 3
      ].forEach(function (t) { var p = document.createElement("p"); p.textContent = t; fs.appendChild(p); });
    }
    document.getElementById("valMusik").setAttribute("aria-pressed", inst.musik);
    document.getElementById("valLjud").setAttribute("aria-pressed", inst.ljud);
    document.getElementById("valMusik").textContent = inst.musik ? "Musik: på" : "Musik: av";
    document.getElementById("valLjud").textContent = inst.ljud ? "Ljudeffekter: på" : "Ljudeffekter: av";
  }
  document.querySelectorAll("[data-valtema]").forEach(function (b) {
    b.addEventListener("click", function () { inst.tema = b.dataset.valtema; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });
  });
  document.querySelectorAll("[data-valstil]").forEach(function (b) {
    b.addEventListener("click", function () { inst.stil = b.dataset.valstil; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });
  });
  document.querySelectorAll("[data-vallage]").forEach(function (b) {
    b.addEventListener("click", function () { inst.lage = b.dataset.vallage; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });
  });
  document.getElementById("valMusik").addEventListener("click", function () { inst.musik = !inst.musik; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });
  document.getElementById("valVibration").addEventListener("click", function () { inst.vibration = inst.vibration === false; sparaInst(); uppdateraMenyKnappar(); vibrera(40); });
  document.getElementById("valLjud").addEventListener("click", function () { inst.ljud = !inst.ljud; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });

  function tillampaInst() {
    MODERN = inst.stil !== "klassisk";
    Grafik.satStil(inst.stil);
    document.body.classList.toggle("modern", MODERN);
    kartBild.nyckel = "";
    anpassa();
    Grafik.satTema(inst.tema);
    document.documentElement.dataset.speltema = inst.tema;
    var lage = inst.lage;
    if (lage === "auto") lage = matchMedia("(prefers-color-scheme: dark)").matches ? "morkt" : "ljust";
    document.documentElement.dataset.lage = lage;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#1b1b2a";
    Ljud.satMusik(inst.musik);
    Ljud.satEffekter(inst.ljud);
  }
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", tillampaInst);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { Ljud.pausa(); spara(); if (S.lage === "spel" || S.lage === "dialog") vaxlaMeny(); }
    else Ljud.fortsatt();
  });

  // ---------- Storlek på skärmen ----------
  var ram = document.getElementById("ram");
  function arPek() { return matchMedia("(pointer: coarse)").matches || "ontouchstart" in window; }
  function anpassa() {
    var pek = arPek();
    var liggande = pek && innerWidth > innerHeight;
    document.body.classList.toggle("pek", pek);
    document.body.classList.toggle("liggande", liggande);
    var huvud = document.querySelector("header").offsetHeight;
    var bredd = innerWidth - (liggande ? 340 : 12);
    var hojd = innerHeight - huvud - (pek ? (liggande ? 12 : 210) : 60);
    var skala = Math.min(bredd / BRED, hojd / (HUD + SPELH));
    if (!pek && skala >= 2) skala = Math.floor(skala);
    skala = Math.max(1, skala);
    ram.style.width = Math.round(BRED * skala) + "px";
    ram.style.height = Math.round((HUD + SPELH) * skala) + "px";
    ram.style.fontSize = Math.max(12, Math.round(skala * 6.5)) + "px";
    // Rita med ungefär lika många pixlar som skärmen har (max 5 per spelpixel)
    var nySK = MODERN ? klamp(Math.round(skala * (window.devicePixelRatio || 1)), 2, 5) : 1;
    if (nySK !== SK || duk.width !== BRED * nySK) {
      SK = nySK;
      duk.width = BRED * SK; duk.height = (HUD + SPELH) * SK;
      [bildGammal, bildNy].forEach(function (c) { c.width = BRED * SK; c.height = SPELH * SK; });
      kartBild.nyckel = "";
    }
  }
  window.addEventListener("resize", anpassa);
  window.addEventListener("orientationchange", function () { setTimeout(anpassa, 200); });

  // ---------- Start ----------
  tillampaInst();
  anpassa();
  visaTitel();
  requestAnimationFrame(loop);

  // För felsökning i webbläsarens konsol
  window.Mossmark = {
    S: S, K: K, nyttSpel: nyttSpel, visaDialog: visaDialog, bytRum: bytRum, laddaRum: laddaRum, nySpelare: nySpelare, valjVarld: valjVarld, handkontroll: lasHandkontroll,
    steg: function (n) { for (var i = 0; i < (n || 1); i++) uppdatera(); rita(); }
  };
})();
