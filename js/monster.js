// monster.js – Mönsterkammaren: logiska mönsteruppgifter i ett rutnät 3 × 3.
//
// Uppgifterna skapas av spelet självt. Varje figur har fyra egenskaper:
// form, antal, färg och fyllning. Några egenskaper följer en regel genom raderna:
//   "rad"      – samma i hela raden (men olika rader kan skilja sig)
//   "okar"     – ökar ett steg för varje ruta i raden (antal 1, 2, 3)
//   "alla"     – varje rad har alla tre varianterna, en gång var
// Övriga egenskaper är desamma i alla rutor. Den sista rutan saknas – välj
// rätt bland sex alternativ.
//
// Monster.oppna({ poang(n), ljud(ratt), stang(resultat) })

var Monster = (function () {
  "use strict";

  var FORMER = ["cirkel", "kvadrat", "triangel", "stjarna", "romb"];
  var FORMNAMN = { cirkel: "en cirkel", kvadrat: "en kvadrat", triangel: "en triangel", stjarna: "en stjärna", romb: "en romb" };
  var FARGER = [["#d9534f", "röd"], ["#3b7dd8", "blå"], ["#3fa34d", "grön"], ["#e0a020", "gul"]];
  var FYLL = ["fylld", "tom", "halv"];
  var FYLLNAMN = { fylld: "fylld", tom: "bara kant", halv: "halvfylld" };
  var EGENSKAPER = ["form", "antal", "farg", "fyll"];
  var ANTAL_UPPG = 6;
  // Hur många egenskaper som följer en regel, per uppgift och svårighetsnivå
  var NIVAER = { 1: [1, 1, 1, 2, 2, 2], 2: [1, 1, 2, 2, 3, 3], 3: [2, 2, 3, 3, 3, 3] };
  var vald = 1;
  var NIVANAMN = ["", "Lätt", "Medel", "Svår"];

  function slump(n) { return (Math.random() * n) | 0; }
  function blanda(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = slump(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function tre(lista) { return blanda(lista).slice(0, 3); }

  // Skapar en uppgift med "aktiva" egenskaper som följer en regel
  function skapa(niva) {
    var varden = {
      form: tre(FORMER), antal: [1, 2, 3], farg: tre(FARGER.map(function (f, i) { return i; })), fyll: blanda(FYLL)
    };
    var aktiva = blanda(EGENSKAPER).slice(0, niva), regler = {};
    EGENSKAPER.forEach(function (e) {
      if (aktiva.indexOf(e) < 0) { regler[e] = "fast"; return; }
      if (e === "antal") regler[e] = Math.random() < 0.6 ? "okar" : "alla";
      else regler[e] = Math.random() < 0.65 ? "alla" : "rad";
    });
    var skift = Math.random() < 0.5 ? 1 : 2; // hur de tre varianterna förskjuts mellan raderna
    var rutor = [];
    for (var r = 0; r < 3; r++) {
      rutor.push([]);
      for (var k = 0; k < 3; k++) {
        var ruta = {};
        EGENSKAPER.forEach(function (e) {
          var v = varden[e], regel = regler[e];
          if (regel === "fast") ruta[e] = v[0];
          else if (regel === "rad") ruta[e] = v[r];
          else if (regel === "okar") ruta[e] = v[k];
          else ruta[e] = v[(k + r * skift) % 3];
        });
        rutor[r].push(ruta);
      }
    }
    var svar = rutor[2][2];
    // Felaktiga alternativ: ändra en (ibland två) egenskaper
    var alternativ = [svar], nyckel = function (c) { return c.form + c.antal + c.farg + c.fyll; }, sett = {};
    sett[nyckel(svar)] = 1;
    var andra = { form: FORMER, antal: [1, 2, 3], farg: [0, 1, 2, 3], fyll: FYLL };
    var forsok = 0;
    while (alternativ.length < 6 && forsok++ < 200) {
      var c = { form: svar.form, antal: svar.antal, farg: svar.farg, fyll: svar.fyll };
      var byt = forsok % 3 === 0 ? 2 : 1;
      // Ändra helst egenskaper som är aktiva, så att alternativen ser rimliga ut
      for (var b = 0; b < byt; b++) {
        var e = Math.random() < 0.7 ? aktiva[slump(aktiva.length)] : EGENSKAPER[slump(4)];
        var lista = regler[e] === "fast" ? andra[e] : varden[e].concat(andra[e]);
        c[e] = lista[slump(lista.length)];
      }
      if (sett[nyckel(c)]) continue;
      sett[nyckel(c)] = 1;
      alternativ.push(c);
    }
    return { rutor: rutor, svar: svar, alternativ: blanda(alternativ), regler: regler, varden: varden, niva: niva };
  }

  function forklara(u) {
    var t = [], r = u.regler, v = u.varden;
    if (r.form === "alla") t.push("Varje rad har " + v.form.map(function (f) { return FORMNAMN[f]; }).join(", ") + ".");
    if (r.form === "rad") t.push("Formen är densamma i hela raden.");
    if (r.antal === "okar") t.push("Antalet ökar med ett för varje ruta i raden.");
    if (r.antal === "alla") t.push("Varje rad har en, två och tre figurer.");
    if (r.farg === "alla") t.push("Varje rad har alla tre färgerna: " + v.farg.map(function (i) { return FARGER[i][1]; }).join(", ") + ".");
    if (r.farg === "rad") t.push("Färgen är densamma i hela raden.");
    if (r.fyll === "alla") t.push("Varje rad har en fylld, en tom och en halvfylld.");
    if (r.fyll === "rad") t.push("Fyllningen är densamma i hela raden.");
    var fasta = EGENSKAPER.filter(function (e) { return r[e] === "fast"; });
    if (fasta.length) {
      var s = u.svar, ord = [];
      if (r.form === "fast") ord.push("formen (" + FORMNAMN[s.form].replace("en ", "") + ")");
      if (r.antal === "fast") ord.push("antalet (" + s.antal + ")");
      if (r.farg === "fast") ord.push("färgen (" + FARGER[s.farg][1] + ")");
      if (r.fyll === "fast") ord.push("fyllningen (" + FYLLNAMN[s.fyll] + ")");
      t.push("Samma i alla rutor: " + ord.join(", ") + ".");
    }
    return t.join(" ");
  }

  // ---------- Ritning av en ruta ----------
  function ritaForm(g, form, cx, cy, r) {
    g.beginPath();
    if (form === "cirkel") g.arc(cx, cy, r, 0, Math.PI * 2);
    else if (form === "kvadrat") g.rect(cx - r * 0.85, cy - r * 0.85, r * 1.7, r * 1.7);
    else if (form === "triangel") { g.moveTo(cx, cy - r); g.lineTo(cx + r * 0.95, cy + r * 0.75); g.lineTo(cx - r * 0.95, cy + r * 0.75); g.closePath(); }
    else if (form === "romb") { g.moveTo(cx, cy - r); g.lineTo(cx + r * 0.8, cy); g.lineTo(cx, cy + r); g.lineTo(cx - r * 0.8, cy); g.closePath(); }
    else {
      for (var i = 0; i < 10; i++) {
        var v = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
        if (i) g.lineTo(cx + Math.cos(v) * rr, cy + Math.sin(v) * rr); else g.moveTo(cx + Math.cos(v) * rr, cy + Math.sin(v) * rr);
      }
      g.closePath();
    }
  }
  function ritaRuta(c, ruta) {
    var dpr = window.devicePixelRatio || 1, s = c.clientWidth || 60;
    c.width = s * dpr; c.height = s * dpr;
    var g = c.getContext("2d");
    g.scale(dpr, dpr);
    g.clearRect(0, 0, s, s);
    if (!ruta) {
      g.fillStyle = "#8a8f99"; g.font = "700 " + Math.round(s * 0.5) + "px system-ui, sans-serif";
      g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", s / 2, s / 2 + 2);
      return;
    }
    var farg = FARGER[ruta.farg][0], n = ruta.antal;
    var r = n === 1 ? s * 0.28 : n === 2 ? s * 0.2 : s * 0.15;
    var pos = n === 1 ? [[0.5, 0.5]] : n === 2 ? [[0.3, 0.5], [0.7, 0.5]] : [[0.5, 0.28], [0.27, 0.7], [0.73, 0.7]];
    pos.forEach(function (p) {
      var cx = p[0] * s, cy = p[1] * s;
      g.lineWidth = Math.max(2, s / 28);
      g.strokeStyle = farg;
      if (ruta.fyll === "fylld") { ritaForm(g, ruta.form, cx, cy, r); g.fillStyle = farg; g.fill(); }
      else if (ruta.fyll === "halv") {
        g.save(); ritaForm(g, ruta.form, cx, cy, r); g.clip();
        g.fillStyle = farg; g.fillRect(cx - r - 2, cy, r * 2 + 4, r + 2);
        g.restore();
      }
      ritaForm(g, ruta.form, cx, cy, r);
      g.stroke();
    });
  }

  // ---------- Tavlan ----------
  var el = {}, lage = "start", omgang = [], nr = 0, ratt = 0, svarat = false, resultat = null, motor = null;

  function hamta() {
    ["monster", "monsterRubrik", "monsterRutnat", "monsterAlt", "monsterInfo", "monsterStart", "monsterNasta", "monsterStang"].forEach(function (id) { el[id] = document.getElementById(id); });
    el.monsterNasta.onclick = nasta;
    el.monsterStang.onclick = stang;
  }

  function canvasRuta(klass) { var c = document.createElement("canvas"); c.className = klass; return c; }

  function visa() {
    var u = omgang[nr];
    svarat = false;
    el.monsterRubrik.textContent = NIVANAMN[vald] + " · mönster " + (nr + 1) + " av " + omgang.length;
    el.monsterRutnat.innerHTML = "";
    el.monsterRutnat.hidden = false;
    var rutnat = [];
    for (var r = 0; r < 3; r++) for (var k = 0; k < 3; k++) {
      var c = canvasRuta("mRuta" + (r === 2 && k === 2 ? " saknas" : ""));
      el.monsterRutnat.appendChild(c);
      rutnat.push([c, r === 2 && k === 2 ? null : u.rutor[r][k]]);
    }
    el.monsterAlt.innerHTML = "";
    var knappar = [];
    u.alternativ.forEach(function (alt, i) {
      var b = document.createElement("button");
      b.className = "mAlt";
      b.setAttribute("aria-label", "Alternativ " + (i + 1));
      var c = canvasRuta("mAltBild");
      b.appendChild(c);
      b.onclick = function () { valj(u, alt, b); };
      el.monsterAlt.appendChild(b);
      knappar.push([c, alt]);
    });
    el.monsterInfo.textContent = "Vilken figur saknas? Titta på hur raderna förändras.";
    el.monsterNasta.hidden = true;
    // Rita när rutorna har fått sin storlek
    requestAnimationFrame(function () {
      rutnat.forEach(function (x) { ritaRuta(x[0], x[1]); });
      knappar.forEach(function (x) { ritaRuta(x[0], x[1]); });
    });
    if (el.monsterAlt.firstChild) el.monsterAlt.firstChild.focus();
  }

  function valj(u, alt, knapp) {
    if (svarat) return;
    svarat = true;
    var ok = alt === u.svar;
    el.monsterAlt.querySelectorAll("button").forEach(function (b, i) {
      b.disabled = true;
      if (u.alternativ[i] === u.svar) b.classList.add("ratt");
    });
    if (ok) { ratt++; if (motor && motor.poang) motor.poang(50); }
    else knapp.classList.add("fel");
    el.monsterInfo.textContent = (ok ? "Rätt! +50 poäng. " : "Inte riktigt – rätt svar är markerat i grönt. ") + forklara(u);
    if (motor && motor.ljud) motor.ljud(ok);
    // Visa svaret i rutnätet
    var sista = el.monsterRutnat.lastChild;
    sista.classList.remove("saknas");
    ritaRuta(sista, u.svar);
    el.monsterNasta.hidden = false;
    el.monsterNasta.textContent = nr + 1 >= omgang.length ? "Se resultatet" : "Nästa mönster";
    el.monsterNasta.focus();
  }

  function starta(n) {
    if (n) vald = n;
    omgang = NIVAER[vald].map(skapa);
    nr = 0; ratt = 0; lage = "omgang"; resultat = null;
    el.monsterStart.hidden = true;
    visa();
  }

  function nasta() {
    if (lage === "klar") { starta(); return; }
    nr++;
    if (nr >= omgang.length) {
      lage = "klar";
      resultat = { ratt: ratt, totalt: omgang.length, niva: vald };
      el.monsterRutnat.hidden = true;
      el.monsterAlt.innerHTML = "";
      el.monsterRubrik.textContent = "Klart! Du fick " + ratt + " av " + omgang.length + " rätt.";
      el.monsterInfo.textContent = ratt === omgang.length ? "Alla rätt! Flinga tappar hakan." :
        ratt >= 5 ? "Riktigt bra! Stäng tavlan för att få din belöning." : "Bra försök! Fem rätt eller fler ger en belöning – försök igen, mönstren blir nya varje gång.";
      el.monsterNasta.textContent = "Spela igen";
      el.monsterNasta.hidden = false;
      el.monsterStang.focus();
      return;
    }
    visa();
  }

  function oppna(m) {
    motor = m;
    if (!el.monster) hamta();
    lage = "start"; resultat = null;
    el.monsterRubrik.textContent = "Mönsterkammaren";
    el.monsterRutnat.hidden = true;
    el.monsterAlt.innerHTML = "";
    el.monsterInfo.textContent = "Du får " + ANTAL_UPPG + " mönster i ett rutnät med 3 × 3 rutor. Figurerna följer regler genom raderna – form, antal, färg och fyllning. Välj den figur som saknas. Välj nivå – 75 % rätt ger medalj: brons på Lätt, silver på Medel, guld på Svår.";
    el.monsterStart.hidden = false; el.monsterNasta.hidden = true;
    el.monster.hidden = false;
    Akademi.nivaKnappar(el.monsterStart, starta);
  }

  function stang() {
    el.monster.hidden = true;
    var r = lage === "klar" ? resultat : null;
    lage = "start";
    if (motor && motor.stang) motor.stang(r);
  }

  // aktuell() är till för felsökning i webbläsarens konsol
  return { oppna: oppna, stang: stang, skapa: skapa, forklara: forklara, aktuell: function () { return omgang[nr]; } };
})();
