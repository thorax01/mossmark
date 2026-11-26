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
  var FAST = { "T": 1, "#": 1, "I": 1, "~": 1, "n": 1, "b": 1, "s": 1, "H": 1, "R": 1, "d": 1, "W": 1, "X": 1 };

  // Saker man kan få. figur = hur den ser ut när man håller upp den.
  var SAKER = {
    kapp: { namn: "Ylvas käpp", figur: "kapp" },
    nyckel: { namn: "en nyckel", figur: "nyckel" },
    ljussten: { namn: "Ljusstenen", figur: "ljussten" },
    hjarta: { namn: "en hjärtbehållare", figur: "hjarta_stor" }
  };
  var KLANGFARG = { bla: "c", gron: "l", guld: "y" };

  var duk = document.getElementById("duk");
  var ctx = duk.getContext("2d");
  function nyDuk(b, h) { var c = document.createElement("canvas"); c.width = b; c.height = h; return c; }
  var bildGammal = nyDuk(BRED, SPELH), bildNy = nyDuk(BRED, SPELH);

  var S = {
    lage: "titel", tid: 0,
    varldId: null, varld: null, rumId: null, rum: null,
    karta: null, ent: [], partiklar: [], flugor: [], timers: [],
    flaggor: {}, saker: { nycklar: 0 }, hjartan: 6, max: 6,
    sp: null, skak: 0, byte: null, dialog: null, klangFoljd: [],
    ingang: null, sett: {}, tonaIn: 0, fest: null, foreMeny: null
  };

  var inst = { tema: "dag", lage: "auto", musik: true, ljud: true };
  try { Object.assign(inst, JSON.parse(localStorage.getItem(INSTNYCKEL) || "{}")); } catch (e) { /* tomt */ }
  function sparaInst() { try { localStorage.setItem(INSTNYCKEL, JSON.stringify(inst)); } catch (e) { /* tomt */ } }

  // ---------- Hjälpfunktioner ----------
  function klamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function overlapp(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
  function har(n) { return !!(S.flaggor[n] || S.saker[n]); }
  function villkor(d) {
    if (!d) return true;
    if (d.om && !har(d.om)) return false;
    if (d.inte && har(d.inte)) return false;
    return true;
  }
  function satt(n) { if (n) { S.flaggor[n] = true; spara(); } }
  function efter(bilder, f) { S.timers.push({ t: bilder, f: f }); }
  function slumpRikt() { return ["upp", "ner", "vanster", "hoger"][(Math.random() * 4) | 0]; }

  // ---------- Inmatning ----------
  var K = { tangenter: [], dpad: null, a: false };
  var TANGENT = {
    ArrowUp: "upp", ArrowDown: "ner", ArrowLeft: "vanster", ArrowRight: "hoger",
    w: "upp", s: "ner", a: "vanster", d: "hoger", W: "upp", S: "ner", A: "vanster", D: "hoger"
  };
  function riktningNu() {
    if (K.dpad) return K.dpad;
    return K.tangenter.length ? K.tangenter[K.tangenter.length - 1] : null;
  }
  function handling() { if (K.a) { K.a = false; return true; } return false; }

  document.addEventListener("keydown", function (e) {
    if (e.target && e.target.tagName === "BUTTON" && (e.key === " " || e.key === "Enter") && S.lage === "meny") return;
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
    if (e.key === "Escape" || e.key === "m" || e.key === "M") { e.preventDefault(); vaxlaMeny(); }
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
  document.getElementById("dialog").addEventListener("pointerdown", function (e) { e.preventDefault(); K.a = true; });

  // ---------- Världar och rum ----------
  function valjVarld(id) {
    S.varldId = id;
    S.varld = VARLDAR[id];
    if (!S.varld._plats) {
      S.varld._plats = {};
      Object.keys(S.varld.rum).forEach(function (rid) {
        var r = S.varld.rum[rid];
        if (r.plats) S.varld._plats[r.plats.join(",")] = rid;
      });
    }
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
    if (r.platta && har(r.platta)) {
      var pl = hittaRuta("_"), st = S.ent.filter(function (e) { return e.typ === "sten"; })[0];
      if (pl && st) { st.tx = pl[0]; st.ty = pl[1]; st.x = pl[0] * RUTA; st.y = pl[1] * RUTA; }
    }
    S.klangFoljd = [];
    S.partiklar = [];
    S.timers = [];
    skapaFlugor();
    Ljud.musik(r.musik || S.varld.musik || "lugn");
  }

  function hittaRuta(ch) {
    for (var y = 0; y < RAD; y++) for (var x = 0; x < KOL; x++) if (S.karta[y][x] === ch) return [x, y];
    return null;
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
      case "troll": e.hp = def.hp || 3; e.tillstand = "halsar"; e.rx = 0; e.ry = 0; break;
    }
    return e;
  }
  function ruta(e) {
    switch (e.typ) {
      case "sten": return { x: e.x + 1, y: e.y + 1, w: 14, h: 14 };
      case "troll": return { x: e.x + 4, y: e.y + 12, w: 24, h: 19 };
      case "bagge": return { x: e.x + 3, y: e.y + 5, w: 10, h: 9 };
      case "sak": case "hjartdroppe": return { x: e.x + 3, y: e.y + 3, w: 10, h: 10 };
      default: return { x: e.x + 1, y: e.y + 3, w: 14, h: 13 };
    }
  }
  function synlig(e) { return !e.borta && villkor(e.def); }

  // ---------- Kollisioner ----------
  function rutaVid(tx, ty) { return S.karta[klamp(ty, 0, RAD - 1)][klamp(tx, 0, KOL - 1)]; }
  function lasOppet() { return !!(S.rum.las && har(S.rum.las.flagga)); }
  function arFast(ch) {
    if (ch === "G") return !har(S.rum.grind);
    if (ch === "L") return !lasOppet();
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
    if (p.knuff > 0) {
      p.knuff--;
      flyttaSpelare(p.kvx, p.kvy, false);
      p.x = klamp(p.x, -3, BRED - 14);
      p.y = klamp(p.y, -8, SPELH - 16);
      return;
    }
    if (p.slag > 0) { p.slag--; slagTraff(); return; }

    if (handling()) {
      if (!forsokInteragera() && S.saker.kapp) borjaSlag();
      return;
    }
    var r = riktningNu();
    if (r) {
      p.riktning = r;
      var d = RIKT[r];
      var fore = p.x + p.y;
      flyttaSpelare(d[0] * FART, d[1] * FART, true);
      if (p.x + p.y !== fore) p.gang++;
      var b = spRuta(p, p.x + d[0] * 1.5, p.y + d[1] * 1.5);
      if (!fri(b)) forsokPutta(r); else p.putt = 0;
    } else p.putt = 0;

    kollaPlock();
    kollaDorr();
    if (S.lage === "spel") kollaKant();
  }

  function forsokPutta(r) {
    var p = S.sp, d = RIKT[r];
    var e = entKrock(spRuta(p, p.x + d[0] * 2, p.y + d[1] * 2));
    if (e && e.typ === "sten" && !e.rorelse) {
      p.putt++;
      if (p.putt >= 16) { p.putt = 0; puttaSten(e, r); }
      return;
    }
    var pt = framfor(9);
    if (rutaVid(Math.floor(pt.x / RUTA), Math.floor(pt.y / RUTA)) === "L" && !lasOppet() && S.saker.nycklar > 0) {
      p.putt++;
      if (p.putt >= 20) { p.putt = 0; lasUpp(); }
      return;
    }
    p.putt = 0;
  }

  function puttaSten(e, r) {
    var d = RIKT[r], tx = e.tx + d[0], ty = e.ty + d[1];
    if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD) return;
    if (arFast(S.karta[ty][tx])) return;
    if (entKrock({ x: tx * RUTA + 1, y: ty * RUTA + 1, w: 14, h: 14 }, e)) return;
    e.rorelse = { dx: d[0], dy: d[1], kvar: 16 };
    e.tx = tx; e.ty = ty;
    Ljud.putt();
  }

  function stenStannat(e) {
    var r = S.rum;
    if (S.karta[e.ty][e.tx] === "_" && r.platta && !har(r.platta)) {
      satt(r.platta);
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
    var p = S.sp, gammaltNamn = S.rum.namn;
    laddaRum(id);
    if (r === "hoger") p.x = -2; else if (r === "vanster") p.x = BRED - 15;
    else if (r === "ner") p.y = -7; else p.y = SPELH - 15;
    ritaRumTill(bildNy);
    S.byte = { typ: "glid", r: r, t: 0, langd: 44 };
    S.lage = "byte";
    S.ingang = { rum: id, x: p.x, y: p.y, riktning: p.riktning };
    spara();
    if (S.rum.namn !== gammaltNamn) visaOmrade(S.rum.namn);
  }

  function kollaDorr() {
    var p = S.sp, tx = Math.floor((p.x + 8) / RUTA), ty = Math.floor((p.y + 12) / RUTA);
    var ch = rutaVid(tx, ty);
    if (ch !== "O" && !(ch === "L" && lasOppet())) return;
    var dorrar = S.rum.dorrar || [];
    for (var i = 0; i < dorrar.length; i++) {
      var d = dorrar[i];
      var xok = Array.isArray(d.x) ? d.x.indexOf(tx) >= 0 : d.x === tx;
      if (xok && d.y === ty) { gaGenomDorr(d.till); return; }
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
      var till = b.till, p = S.sp;
      if (till.varld && till.varld !== S.varldId) valjVarld(till.varld);
      laddaRum(till.rum);
      p.x = till.x * RUTA; p.y = till.y * RUTA;
      if (till.riktning) p.riktning = till.riktning;
      S.ingang = { rum: till.rum, x: p.x, y: p.y, riktning: p.riktning };
      spara();
      visaOmrade(S.rum.namn);
    }
    if (b.t >= b.langd) { S.byte = null; S.lage = "spel"; }
  }

  // ---------- Prata, öppna, läsa ----------
  function forsokInteragera() {
    var pt = framfor(10);
    var b = { x: pt.x - 4, y: pt.y - 4, w: 8, h: 8 };
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if (!synlig(e) || !overlapp(b, ruta(e))) continue;
      if (e.typ === "portal" && e.def.till && (!e.def.kraver || har(e.def.kraver))) { gaGenomDorr(e.def.till); return true; }
      if (e.typ === "npc" || e.typ === "portal") { prata(e); return true; }
      if (e.typ === "kista" && !har(e.def.flagga)) { oppnaKista(e); return true; }
      if (e.typ === "piedestal") { piedestal(e); return true; }
    }
    var tx = Math.floor(pt.x / RUTA), ty = Math.floor(pt.y / RUTA), ch = rutaVid(tx, ty);
    if (ch === "s") {
      var t = S.rum.skyltar && S.rum.skyltar[tx + "," + ty];
      visaDialog(t || ["Skylten är för väderbiten för att gå att läsa."], "Skylt");
      return true;
    }
    if (ch === "L" && !lasOppet()) { lasUpp(); return true; }
    if (ch === "d") { visaDialog(S.rum.dorrText || ["Dörren är stängd."]); return true; }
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
      if (rad.satt) satt(rad.satt);
      if (rad.ger) fa(rad.ger, rad.gerText);
    });
  }

  function fa(sak, text) {
    if (sak === "nyckel") S.saker.nycklar = (S.saker.nycklar || 0) + 1;
    else if (sak === "hjarta") { S.max += 2; S.hjartan = S.max; }
    else S.saker[sak] = true;
    spara();
    S.sp.haller = sak;
    Ljud.plock();
    var info = SAKER[sak] || { namn: sak };
    visaDialog(text || ["Du fick " + info.namn + "!"], null, function () { S.sp.haller = null; });
  }

  function oppnaKista(e) {
    satt(e.def.flagga);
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
    if (S.saker[d.kraver]) {
      S.saker[d.kraver] = false;
      S.lage = "fest";
      S.fest = { t: 0, e: e };
      Ljud.musik(null);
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
    if (f.t === 70) satt(f.e.def.flagga);
    if (f.t >= 180) {
      S.fest = null;
      S.lage = "spel";
      skapaFlugor();
      Ljud.musik(S.rum.musik || S.varld.musik || "lugn");
      visaDialog(f.e.def.efter || ["Ljuset är tillbaka!"]);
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
  function visaOmrade(namn) {
    if (!namn) return;
    omrade.textContent = namn;
    omrade.classList.add("visa");
    clearTimeout(omradeTimer);
    omradeTimer = setTimeout(function () { omrade.classList.remove("visa"); }, 2200);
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
        if (tx < 0 || ty < 0 || tx >= KOL || ty >= RAD || S.karta[ty][tx] !== "b") continue;
        S.karta[ty][tx] = ".";
        Ljud.buske();
        poff(tx * RUTA + 8, ty * RUTA + 8, ["g", "l", "G"], 10);
        if (Math.random() < hjartChans(0.3, 0.1)) slappHjarta(tx * RUTA, ty * RUTA);
      }
    }
    // Figurer
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if (!synlig(e) || p.traffade.indexOf(e) >= 0 || !overlapp(b, ruta(e))) continue;
      p.traffade.push(e);
      if (e.typ === "bagge") {
        e.borta = true;
        Ljud.traff();
        poff(e.x + 8, e.y + 9, ["w", "L", "p"], 10);
        if (Math.random() < hjartChans(0.75, 0.2)) slappHjarta(e.x, e.y);
      } else if (e.typ === "troll") {
        trollTraff(e);
      } else if (e.typ === "klangsten") {
        klinga(e);
      } else if (e.typ === "sten" || e.typ === "kista" || e.typ === "piedestal" || e.typ === "portal") {
        Ljud.klonk();
      }
    }
  }

  // Chansen att något tappar ett hjärta: stor när man är skadad, liten när man är frisk.
  function hjartChans(skadad, frisk) { return S.hjartan < S.max ? skadad : frisk; }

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
    S.hjartan -= halvor;
    p.osarbar = 70;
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
  function uppdateraBagge(e) {
    e.t++;
    if (e.t % 90 === 0 || e.blockad) { e.rikt = slumpRikt(); e.blockad = false; }
    var d = RIKT[e.rikt], nx = e.x + d[0] * 0.45, ny = e.y + d[1] * 0.45;
    var b = { x: nx + 3, y: ny + 5, w: 10, h: 9 };
    if (inomRummet(b) && !rutKrock(b) && !entKrock(b, e)) { e.x = nx; e.y = ny; e.gang++; } else e.blockad = true;
    if (overlapp(ruta(e), spRuta(S.sp))) skada(1, ruta(e));
  }

  function trollFlytta(e, dx, dy) {
    var b = ruta(e);
    b.x += dx; b.y += dy;
    if (!inomRummet(b) || rutKrock(b) || entKrock(b, e)) return false;
    e.x += dx; e.y += dy;
    return true;
  }

  function uppdateraTroll(e) {
    var p = S.sp, tb = ruta(e), pb = spRuta(p);
    var tcx = tb.x + tb.w / 2, tcy = tb.y + tb.h / 2, pcx = pb.x + pb.w / 2, pcy = pb.y + pb.h / 2;
    e.t++;
    switch (e.tillstand) {
      case "halsar":
        if (e.t === 25) {
          var forsta = !S.sett[S.rumId];
          S.sett[S.rumId] = true;
          visaDialog(forsta ? e.def.halsning : ["GRRUMF! Du igen!"], e.def.namn || "Trollet", function () {
            e.tillstand = "gar"; e.t = 0; Ljud.musik("troll");
          });
        }
        break;
      case "gar":
        if (Math.abs(pcx - tcx) > 2) trollFlytta(e, Math.sign(pcx - tcx) * 0.5, 0);
        if (Math.abs(pcy - tcy) > 2) trollFlytta(e, 0, Math.sign(pcy - tcy) * 0.5);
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
        if (!trollFlytta(e, e.rx * 2.6, e.ry * 2.6)) {
          e.tillstand = "yr"; e.t = 0; S.skak = 16;
          Ljud.krasch();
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
        if (e.t === 40) {
          Ljud.seger();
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

  function trollTraff(e) {
    if (e.tillstand === "yr") {
      e.hp--;
      e.tillstand = "traffad"; e.t = 0;
      S.skak = 6;
      Ljud.traff();
      poff(e.x + 16, e.y + 12, ["y", "w"], 8);
    } else if (e.tillstand !== "traffad" && e.tillstand !== "besegrad") {
      Ljud.klonk();
      var d = RIKT[S.sp.riktning];
      S.sp.kvx = -d[0] * 2; S.sp.kvy = -d[1] * 2; S.sp.knuff = 6;
    }
  }

  function klinga(e) {
    e.glod = 40;
    Ljud.klang(e.def.farg);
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
      if ((e.typ !== "sak" && e.typ !== "hjartdroppe") || !synlig(e) || !overlapp(pb, ruta(e))) continue;
      e.borta = true;
      if (e.typ === "hjartdroppe") {
        // Plocka bara upp hjärtat när det har landat
        if (e.liv > 600 - 20) { e.borta = false; continue; }
        S.hjartan = Math.min(S.max, S.hjartan + 2);
        Ljud.hjarta();
        poff(e.x + 8, e.y + 8, ["r", "P", "w"], 8);
      }
      else { satt(e.def.flagga); fa(e.def.sak, e.def.text); return; }
    }
  }

  function uppdateraEntiteter() {
    for (var i = 0; i < S.ent.length; i++) {
      var e = S.ent[i];
      if (!synlig(e)) continue;
      switch (e.typ) {
        case "bagge": uppdateraBagge(e); break;
        case "troll": uppdateraTroll(e); break;
        case "sten":
          if (e.rorelse) {
            e.x += e.rorelse.dx; e.y += e.rorelse.dy;
            if (--e.rorelse.kvar <= 0) { e.rorelse = null; e.x = e.tx * RUTA; e.y = e.ty * RUTA; stenStannat(e); }
          }
          break;
        case "klangsten": if (e.glod > 0) e.glod--; break;
        case "hjartdroppe": if (--e.liv <= 0) e.borta = true; break;
        default: e.t++;
      }
      if (S.lage !== "spel") return;
    }
    S.ent = S.ent.filter(function (e) { return !(e.borta && e.typ === "hjartdroppe"); });
  }

  function uppdateraPartiklar() {
    S.partiklar = S.partiklar.filter(function (q) {
      q.x += q.vx; q.y += q.vy; q.vy += q.tyngd || 0; q.vx *= 0.97; q.vy *= 0.97;
      return --q.liv > 0;
    });
  }

  // ---------- Huvudloopen ----------
  function uppdatera() {
    S.tid++;
    if (S.skak > 0) S.skak--;
    if (S.tonaIn > 0) S.tonaIn--;
    switch (S.lage) {
      case "spel":
        for (var i = S.timers.length - 1; i >= 0; i--) {
          if (--S.timers[i].t <= 0) { var f = S.timers[i].f; S.timers.splice(i, 1); f(); }
        }
        if (S.lage !== "spel") break;
        uppdateraSpelare();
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
  function ritaKarta(g, ox, oy) {
    var fr = Math.floor(S.tid / 28) % 3;
    for (var ty = 0; ty < RAD; ty++) {
      for (var tx = 0; tx < KOL; tx++) {
        var ch = S.karta[ty][tx];
        var v = (tx * 7 + ty * 13 + S.hash) & 3;
        var oppen = ch === "G" ? har(S.rum.grind) : ch === "L" ? lasOppet() : false;
        g.drawImage(Grafik.ruta(ch, v, (ch === "~" || ch === "n") ? fr : 0, oppen), ox + tx * RUTA, oy + ty * RUTA);
      }
    }
  }

  function skugga(g, x, y, b) {
    g.globalAlpha = 0.25;
    g.fillStyle = Grafik.farg("k");
    g.fillRect(Math.round(x + 2), Math.round(y), b - 4, 2);
    g.fillRect(Math.round(x + 1), Math.round(y - 1), b - 2, 1);
    g.globalAlpha = 1;
  }

  function ritaEntitet(g, e, ox, oy) {
    var x = Math.round(e.x + ox), y = Math.round(e.y + oy), d = e.def, F = Grafik.figur;
    switch (e.typ) {
      case "npc": {
        var namn = d.figur;
        if (namn === "uggla" && (S.tid % 200) < 10) namn = "uggla_blink";
        if (namn === "groda" && (S.tid % 160) < 20) namn = "groda_2";
        g.drawImage(F(namn), x, y);
        break;
      }
      case "sten": g.drawImage(F("sten"), x, y); break;
      case "klangsten":
        g.drawImage(F("klangsten", false, { X: KLANGFARG[d.farg] }), x, y);
        if (e.glod > 0) {
          g.globalAlpha = e.glod / 60;
          g.fillStyle = Grafik.farg(KLANGFARG[d.farg]);
          g.beginPath(); g.arc(x + 8, y + 7, 6 + (40 - e.glod) / 4, 0, 6.29); g.fill();
          g.globalAlpha = 1;
        }
        break;
      case "kista": g.drawImage(F(har(d.flagga) ? "kista_oppen" : "kista"), x, y); break;
      case "sak": {
        var info = SAKER[d.sak] || {};
        var gung = Math.round(Math.sin(S.tid / 12) * 1.5);
        skugga(g, x + 2, y + 14, 12);
        g.drawImage(F(info.figur || d.sak), x, y - 2 + gung);
        if (S.tid % 40 < 6) { g.fillStyle = Grafik.farg("w"); g.fillRect(x + 11, y + 1 + gung, 1, 1); }
        break;
      }
      case "hjartdroppe":
        if (e.liv > 120 || (e.liv >> 3) % 2) {
          // Hjärtat hoppar upp när det dyker upp och gungar sedan sakta
          var alder = 600 - e.liv;
          var hopp = alder < 24 ? Math.round(Math.sin(alder / 24 * Math.PI) * 8) : Math.round(Math.sin(S.tid / 10));
          skugga(g, x + 3, y + 13, 10);
          g.drawImage(F("hjarta"), x + 4, y + 5 - hopp);
          if (S.tid % 30 < 5) { g.fillStyle = Grafik.farg("w"); g.fillRect(x + 6, y + 6 - hopp, 1, 1); }
        }
        break;
      case "piedestal":
        g.drawImage(F("piedestal"), x, y);
        if (har(d.flagga) || (S.fest && S.fest.e === e)) {
          var puls = 0.25 + Math.sin(S.tid / 15) * 0.1;
          g.globalAlpha = puls;
          g.fillStyle = Grafik.farg("C");
          g.beginPath(); g.arc(x + 8, y + 1, 12, 0, 6.29); g.fill();
          g.globalAlpha = 1;
          g.drawImage(F("ljussten"), x, y - 8 + Math.round(Math.sin(S.tid / 20)));
        }
        break;
      case "portal": {
        var vaken = S.varld.flugFlagga && har(S.varld.flugFlagga);
        var inre = vaken ? (["p", "c", "C"][Math.floor(S.tid / 12) % 3]) : "v";
        g.drawImage(F("portal", false, { X: inre, W: vaken ? "w" : "v" }), x, y);
        break;
      }
      case "bagge":
        skugga(g, x + 2, y + 14, 12);
        g.drawImage(F((e.gang >> 3) % 2 ? "bagge_2" : "bagge_1"), x, y);
        break;
      case "troll": {
        if (e.tillstand === "traffad" && (S.tid >> 2) % 2) break;
        var tx = x, ty = y;
        if (e.tillstand === "laddar") tx += (S.tid % 4 < 2) ? -1 : 1;
        skugga(g, tx + 4, ty + 31, 24);
        var fig = e.tillstand === "yr" || e.tillstand === "besegrad" ? "troll_yr" : ((e.gang >> 4) % 2 ? "troll_2" : "troll_1");
        g.drawImage(F(fig, e.rx < 0), tx, ty, 32, 32);
        if (e.tillstand === "yr" || e.tillstand === "besegrad") {
          for (var i = 0; i < 3; i++) {
            var v = S.tid / 10 + i * 2.09;
            g.drawImage(F("stjarna"), Math.round(tx + 15 + Math.cos(v) * 10), Math.round(ty + 2 + Math.sin(v) * 3));
          }
        }
        break;
      }
    }
  }

  function ritaKapp(g, ox, oy) {
    var p = S.sp, x = Math.round(p.x + ox), y = Math.round(p.y + oy);
    var L = p.slag > 12 ? 6 : p.slag > 4 ? 13 : 7;
    var r;
    switch (p.riktning) {
      case "hoger": r = [x + 12, y + 9, L, 2]; break;
      case "vanster": r = [x + 4 - L, y + 9, L, 2]; break;
      case "upp": r = [x + 4, y + 4 - L, 2, L]; break;
      default: r = [x + 10, y + 12, 2, L];
    }
    g.fillStyle = Grafik.farg("k"); g.fillRect(r[0] - 1, r[1] - 1, r[2] + 2, r[3] + 2);
    g.fillStyle = Grafik.farg("n"); g.fillRect(r[0], r[1], r[2], r[3]);
    g.fillStyle = Grafik.farg("T");
    if (p.riktning === "hoger") g.fillRect(r[0] + r[2] - 2, r[1], 2, 2);
    else if (p.riktning === "vanster") g.fillRect(r[0], r[1], 2, 2);
    else if (p.riktning === "upp") g.fillRect(r[0], r[1], 2, 2);
    else g.fillRect(r[0], r[1] + r[3] - 2, 2, 2);
    if (p.slag <= 12 && p.slag > 4) {
      g.fillStyle = Grafik.farg("w");
      var b = slagRuta();
      g.globalAlpha = 0.5;
      if (p.riktning === "hoger" || p.riktning === "vanster") g.fillRect(Math.round(b.x + ox) + 2, Math.round(b.y + oy) - 1, b.w - 4, 1);
      else g.fillRect(Math.round(b.x + ox) - 1, Math.round(b.y + oy) + 2, 1, b.h - 4);
      g.globalAlpha = 1;
    }
  }

  function ritaSpelare(g, ox, oy) {
    var p = S.sp;
    if (!p) return;
    var x = Math.round(p.x + ox), y = Math.round(p.y + oy);
    skugga(g, x + 2, y + 15, 12);
    if (p.osarbar > 0 && (S.tid >> 2) % 2) return;
    var namn = p.haller ? "sp_ner" : { ner: "sp_ner", upp: "sp_upp", hoger: "sp_sida", vanster: "sp_sida" }[p.riktning];
    var spegel = !p.haller && p.riktning === "vanster";
    var fr = (p.slag > 0 || p.haller) ? 1 : (Math.floor(p.gang / 9) % 2) + 1;
    if (p.slag > 0 && p.riktning === "upp") ritaKapp(g, ox, oy);
    g.drawImage(Grafik.figur(namn + "_" + fr, spegel), x, y);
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
      lista.push({ y: b.y + b.h, f: function () { ritaEntitet(g, e, ox, oy); } });
    });
    if (medSpelare && S.sp) lista.push({ y: S.sp.y + 15, f: function () { ritaSpelare(g, ox, oy); } });
    lista.sort(function (a, b) { return a.y - b.y; });
    lista.forEach(function (o) { o.f(); });
  }

  function ritaRumTill(c) {
    var g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    ritaKarta(g, 0, 0);
    ritaFigurer(g, 0, 0, false);
  }

  function ritaHud() {
    ctx.fillStyle = Grafik.farg("k");
    ctx.fillRect(0, 0, BRED, HUD);
    for (var i = 0; i < S.max / 2; i++) {
      var v = S.hjartan - i * 2;
      ctx.drawImage(Grafik.figur(v >= 2 ? "hjarta" : v === 1 ? "hjarta_halv" : "hjarta_tom"), 4 + i * 9, 5);
    }
    var x = BRED - 12;
    if (S.saker.kapp) { ctx.drawImage(Grafik.figur("ikon_kapp"), x, 4); x -= 11; }
    for (var n = 0; n < (S.saker.nycklar || 0); n++) { ctx.drawImage(Grafik.figur("ikon_nyckel"), x, 5); x -= 10; }
    if (S.saker.ljussten) { ctx.drawImage(Grafik.figur("ikon_ljussten"), x, 5); x -= 10; }
  }

  function ritaFlugor(g, ox, oy) {
    S.flugor.forEach(function (f) {
      f.fas += 0.02;
      f.x += Math.cos(f.fas * 1.3) * f.fart; f.y += Math.sin(f.fas) * f.fart * 0.6;
      if (f.x < 0) f.x += BRED; if (f.x > BRED) f.x -= BRED; if (f.y < 0) f.y += SPELH; if (f.y > SPELH) f.y -= SPELH;
      var ljus = (Math.sin(f.fas * 4) + 1) / 2;
      g.globalAlpha = 0.3 + ljus * 0.7;
      g.fillStyle = Grafik.farg(ljus > 0.6 ? "y" : "l");
      g.fillRect(Math.round(f.x + ox), Math.round(f.y + oy), 1, 1);
      if (ljus > 0.8) { g.globalAlpha = 0.25; g.fillRect(Math.round(f.x + ox) - 1, Math.round(f.y + oy), 3, 1); g.fillRect(Math.round(f.x + ox), Math.round(f.y + oy) - 1, 1, 3); }
    });
    g.globalAlpha = 1;
  }

  function ritaScen(ox, oy) {
    ritaKarta(ctx, ox, oy);
    ritaFigurer(ctx, ox, oy, true);
    S.partiklar.forEach(function (q) {
      ctx.fillStyle = Grafik.farg(q.farg);
      ctx.globalAlpha = Math.min(1, q.liv / 15);
      ctx.fillRect(Math.round(q.x + ox), Math.round(q.y + oy), 1, 1);
    });
    ctx.globalAlpha = 1;
    ritaFlugor(ctx, ox, oy);
  }

  function svart(alfa) {
    if (alfa <= 0) return;
    ctx.globalAlpha = Math.min(1, alfa);
    ctx.fillStyle = Grafik.farg("k");
    ctx.fillRect(0, HUD, BRED, SPELH);
    ctx.globalAlpha = 1;
  }

  function rita() {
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
      var ox = Math.round(-d[0] * BRED * f), oy = Math.round(-d[1] * SPELH * f);
      ctx.drawImage(bildGammal, ox, HUD + oy);
      ctx.drawImage(bildNy, ox + d[0] * BRED, HUD + oy + d[1] * SPELH);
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

  // Fast tidssteg: 60 uppdateringar per sekund oavsett skärmens bildfrekvens.
  var senast = 0, ackum = 0;
  function loop(t) {
    if (!senast) senast = t;
    ackum += Math.min(100, t - senast);
    senast = t;
    var steg = 0;
    while (ackum >= 1000 / 60 && steg < 5) {
      if (S.lage !== "titel" && S.lage !== "meny") uppdatera();
      else S.tid++;
      ackum -= 1000 / 60;
      steg++;
    }
    rita();
    requestAnimationFrame(loop);
  }

  // ---------- Sparning ----------
  function spara() {
    if (!S.varld || !S.ingang) return;
    try {
      localStorage.setItem(SPARNYCKEL, JSON.stringify({
        v: 1, varld: S.varldId, rum: S.ingang.rum, x: S.ingang.x, y: S.ingang.y, riktning: S.ingang.riktning,
        hjartan: Math.max(2, S.hjartan), max: S.max, saker: S.saker, flaggor: S.flaggor
      }));
    } catch (e) { /* tomt */ }
  }
  function lasSparning() {
    try {
      var d = JSON.parse(localStorage.getItem(SPARNYCKEL) || "null");
      if (d && VARLDAR[d.varld] && VARLDAR[d.varld].rum[d.rum]) return d;
    } catch (e) { /* tomt */ }
    return null;
  }

  function forstaVarld() { return VARLDAR.mossmarken ? "mossmarken" : Object.keys(VARLDAR)[0]; }

  function nyttSpel() {
    try { localStorage.removeItem(SPARNYCKEL); } catch (e) { /* tomt */ }
    S.flaggor = {}; S.saker = { nycklar: 0 }; S.max = 6; S.hjartan = 6; S.sett = {};
    valjVarld(forstaVarld());
    var st = S.varld.start;
    laddaRum(st.rum);
    S.sp = nySpelare(st.x, st.y, st.riktning);
    S.ingang = { rum: st.rum, x: S.sp.x, y: S.sp.y, riktning: S.sp.riktning };
    spara();
    S.lage = "spel";
    S.tonaIn = 40;
    visaOmrade(S.rum.namn);
    if (S.varld.intro) efter(45, function () { visaDialog(S.varld.intro); });
  }

  function fortsattSpel() {
    var d = lasSparning();
    if (!d) { nyttSpel(); return; }
    S.flaggor = d.flaggor || {}; S.saker = d.saker || { nycklar: 0 }; S.max = d.max || 6;
    S.hjartan = Math.min(S.max, d.hjartan || S.max); S.sett = {};
    valjVarld(d.varld);
    laddaRum(d.rum);
    S.sp = nySpelare(0, 0, d.riktning);
    S.sp.x = d.x; S.sp.y = d.y;
    S.ingang = { rum: d.rum, x: d.x, y: d.y, riktning: d.riktning };
    S.lage = "spel";
    S.tonaIn = 40;
    visaOmrade(S.rum.namn);
  }

  // ---------- Titel och meny ----------
  var titel = document.getElementById("titel"), meny = document.getElementById("meny");
  var knappFortsatt = document.getElementById("knappFortsatt"), knappNytt = document.getElementById("knappNytt");

  function visaTitel() {
    var d = lasSparning();
    knappFortsatt.hidden = !d;
    knappNytt.textContent = d ? "Nytt äventyr" : "Börja äventyret";
    titel.hidden = false;
    S.lage = "titel";
    // Visa startrummet i bakgrunden
    S.flaggor = d ? d.flaggor || {} : {};
    S.saker = d ? d.saker || { nycklar: 0 } : { nycklar: 0 };
    S.max = d ? d.max || 6 : 6;
    S.hjartan = d ? Math.min(S.max, d.hjartan || S.max) : 6;
    valjVarld(d ? d.varld : forstaVarld());
    laddaRum(d ? d.rum : S.varld.start.rum);
    S.sp = null;
    Ljud.musik(null);
    (d ? knappFortsatt : knappNytt).focus();
  }

  var bekraftaNytt = false;
  knappNytt.addEventListener("click", function () {
    Ljud.starta();
    if (lasSparning() && !bekraftaNytt) {
      bekraftaNytt = true;
      knappNytt.textContent = "Säker? Sparade framsteg försvinner";
      return;
    }
    bekraftaNytt = false;
    titel.hidden = true;
    nyttSpel();
  });
  knappFortsatt.addEventListener("click", function () {
    Ljud.starta();
    titel.hidden = true;
    fortsattSpel();
  });

  function vaxlaMeny() {
    if (S.lage === "titel") return;
    if (S.lage === "meny") { stangMeny(); return; }
    S.foreMeny = S.lage;
    S.lage = "meny";
    meny.hidden = false;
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
  document.getElementById("menyTitel").addEventListener("click", function () {
    spara();
    meny.hidden = true;
    dlg.hidden = true; S.dialog = null;
    visaTitel();
  });

  function uppdateraMenyKnappar() {
    document.querySelectorAll("[data-valtema]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.valtema === inst.tema); });
    document.querySelectorAll("[data-vallage]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.vallage === inst.lage); });
    document.getElementById("valMusik").setAttribute("aria-pressed", inst.musik);
    document.getElementById("valLjud").setAttribute("aria-pressed", inst.ljud);
    document.getElementById("valMusik").textContent = inst.musik ? "Musik: på" : "Musik: av";
    document.getElementById("valLjud").textContent = inst.ljud ? "Ljudeffekter: på" : "Ljudeffekter: av";
  }
  document.querySelectorAll("[data-valtema]").forEach(function (b) {
    b.addEventListener("click", function () { inst.tema = b.dataset.valtema; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });
  });
  document.querySelectorAll("[data-vallage]").forEach(function (b) {
    b.addEventListener("click", function () { inst.lage = b.dataset.vallage; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });
  });
  document.getElementById("valMusik").addEventListener("click", function () { inst.musik = !inst.musik; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });
  document.getElementById("valLjud").addEventListener("click", function () { inst.ljud = !inst.ljud; tillampaInst(); sparaInst(); uppdateraMenyKnappar(); });

  function tillampaInst() {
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
    S: S, K: K, nyttSpel: nyttSpel, visaDialog: visaDialog, bytRum: bytRum, laddaRum: laddaRum, nySpelare: nySpelare,
    steg: function (n) { for (var i = 0; i < (n || 1); i++) uppdatera(); rita(); }
  };
})();
