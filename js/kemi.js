// kemi.js – Alkemistens tavla: det periodiska systemet med frågesport.
//
// Kemi.oppna({ poang(n), stang(resultat) }) öppnar tavlan. resultat är
// { ratt, totalt } om en frågesport blev klar, annars null.
// Frågorna står i FRAGOR nedan – lägg gärna till fler!

var Kemi = (function () {
  "use strict";

  // [atomnummer, symbol, svenskt namn, kategori]
  var KAT = {
    alkali: "Alkalimetall", jordalkali: "Alkalisk jordartsmetall", overgang: "Övergångsmetall",
    lantanid: "Lantanid", aktinid: "Aktinid", metall: "Övrig metall", halvmetall: "Halvmetall",
    ickemetall: "Icke-metall", halogen: "Halogen", adelgas: "Ädelgas"
  };
  var NAMN = ("H Väte|He Helium|Li Litium|Be Beryllium|B Bor|C Kol|N Kväve|O Syre|F Fluor|Ne Neon|" +
    "Na Natrium|Mg Magnesium|Al Aluminium|Si Kisel|P Fosfor|S Svavel|Cl Klor|Ar Argon|K Kalium|Ca Kalcium|" +
    "Sc Skandium|Ti Titan|V Vanadin|Cr Krom|Mn Mangan|Fe Järn|Co Kobolt|Ni Nickel|Cu Koppar|Zn Zink|" +
    "Ga Gallium|Ge Germanium|As Arsenik|Se Selen|Br Brom|Kr Krypton|Rb Rubidium|Sr Strontium|Y Yttrium|Zr Zirkonium|" +
    "Nb Niob|Mo Molybden|Tc Teknetium|Ru Rutenium|Rh Rodium|Pd Palladium|Ag Silver|Cd Kadmium|In Indium|Sn Tenn|" +
    "Sb Antimon|Te Tellur|I Jod|Xe Xenon|Cs Cesium|Ba Barium|La Lantan|Ce Cerium|Pr Praseodym|Nd Neodym|" +
    "Pm Prometium|Sm Samarium|Eu Europium|Gd Gadolinium|Tb Terbium|Dy Dysprosium|Ho Holmium|Er Erbium|Tm Tulium|Yb Ytterbium|" +
    "Lu Lutetium|Hf Hafnium|Ta Tantal|W Volfram|Re Rhenium|Os Osmium|Ir Iridium|Pt Platina|Au Guld|Hg Kvicksilver|" +
    "Tl Tallium|Pb Bly|Bi Vismut|Po Polonium|At Astat|Rn Radon|Fr Francium|Ra Radium|Ac Aktinium|Th Torium|" +
    "Pa Protaktinium|U Uran|Np Neptunium|Pu Plutonium|Am Americium|Cm Curium|Bk Berkelium|Cf Californium|Es Einsteinium|Fm Fermium|" +
    "Md Mendelevium|No Nobelium|Lr Lawrencium|Rf Rutherfordium|Db Dubnium|Sg Seaborgium|Bh Bohrium|Hs Hassium|Mt Meitnerium|Ds Darmstadtium|" +
    "Rg Röntgenium|Cn Copernicium|Nh Nihonium|Fl Flerovium|Mc Moskovium|Lv Livermorium|Ts Tenness|Og Oganesson").split("|");

  function kategori(z) {
    if ([3, 11, 19, 37, 55, 87].indexOf(z) >= 0) return "alkali";
    if ([4, 12, 20, 38, 56, 88].indexOf(z) >= 0) return "jordalkali";
    if (z >= 57 && z <= 71) return "lantanid";
    if (z >= 89 && z <= 103) return "aktinid";
    if ([2, 10, 18, 36, 54, 86, 118].indexOf(z) >= 0) return "adelgas";
    if ([9, 17, 35, 53, 85, 117].indexOf(z) >= 0) return "halogen";
    if ([5, 14, 32, 33, 51, 52].indexOf(z) >= 0) return "halvmetall";
    if ([1, 6, 7, 8, 15, 16, 34].indexOf(z) >= 0) return "ickemetall";
    if ([13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116].indexOf(z) >= 0) return "metall";
    return "overgang";
  }
  // Grupp och period. Lantanider och aktinider får egna rader (rad 9 och 10) på tavlan.
  function placering(z) {
    var p, g;
    if (z <= 2) { p = 1; g = z === 1 ? 1 : 18; }
    else if (z <= 18) { p = z <= 10 ? 2 : 3; var i = z - (p === 2 ? 2 : 10); g = i <= 2 ? i : i + 10; }
    else if (z <= 54) { p = z <= 36 ? 4 : 5; g = z - (p === 4 ? 18 : 36); }
    else { p = z <= 86 ? 6 : 7; var b = p === 6 ? 54 : 86, j = z - b; g = j <= 2 ? j : j >= 18 ? j - 14 : null; }
    var rad = p, kol = g;
    if (g === null) { rad = p === 6 ? 9 : 10; kol = z - (p === 6 ? 57 : 89) + 3; g = 3; }
    return { period: p, grupp: g, rad: rad, kol: kol };
  }
  var AMNEN = NAMN.map(function (t, i) {
    var d = t.split(" "), z = i + 1, pl = placering(z);
    return { z: z, sym: d[0], namn: d[1], kat: kategori(z), period: pl.period, grupp: pl.grupp, rad: pl.rad, kol: pl.kol };
  });
  function amne(sym) { return AMNEN.filter(function (a) { return a.sym === sym; })[0]; }
  function syms(lista) { return function (a) { return lista.indexOf(a.sym) >= 0; }; }
  function kat(k) { return function (a) { return a.kat === k; }; }

  // Frågor: text och vilka grundämnen som är rätt
  var FRAGOR = [
    { text: "Klicka på en ädelgas.", ratt: kat("adelgas") },
    { text: "Vilket grundämne har högst atomnummer?", ratt: syms(["Og"]) },
    { text: "Klicka på en alkalimetall.", ratt: kat("alkali") },
    { text: "Klicka på en halogen.", ratt: kat("halogen") },
    { text: "Vilket grundämne är det lättaste av alla?", ratt: syms(["H"]) },
    { text: "Var finns guld? Klicka på det!", ratt: syms(["Au"]) },
    { text: "Vilket grundämne har symbolen Fe?", ratt: syms(["Fe"]) },
    { text: "Vilket grundämne har symbolen K?", ratt: syms(["K"]) },
    { text: "Vilket grundämne har symbolen Na?", ratt: syms(["Na"]) },
    { text: "Vilket grundämne har symbolen W?", ratt: syms(["W"]) },
    { text: "Vilket grundämne har symbolen Pb?", ratt: syms(["Pb"]) },
    { text: "Klicka på silver.", ratt: syms(["Ag"]) },
    { text: "Klicka på kvicksilver.", ratt: syms(["Hg"]) },
    { text: "Vilket grundämne har symbolen Sn?", ratt: syms(["Sn"]) },
    { text: "Vilket grundämne har atomnummer 6?", ratt: syms(["C"]) },
    { text: "Vilket grundämne har atomnummer 26?", ratt: syms(["Fe"]) },
    { text: "Vilket grundämne har atomnummer 8?", ratt: syms(["O"]) },
    { text: "Klicka på ett grundämne som är flytande vid rumstemperatur.", ratt: syms(["Hg", "Br"]) },
    { text: "Vilket grundämne finns det mest av i luften?", ratt: syms(["N"]) },
    { text: "Vilket grundämne behöver vi andas in för att leva?", ratt: syms(["O"]) },
    { text: "Vad är diamanter gjorda av?", ratt: syms(["C"]) },
    { text: "Koksalt består av natrium och vilket grundämne?", ratt: syms(["Cl"]) },
    { text: "Vilken gas får ballonger att sväva?", ratt: syms(["He"]) },
    { text: "Vilken metall är vanligast i jordskorpan?", ratt: syms(["Al"]) },
    { text: "Klicka på ett grundämne som är uppkallat efter Ytterby i Sverige.", ratt: syms(["Y", "Yb", "Tb", "Er"]) },
    { text: "Klicka på ett grundämne som är uppkallat efter en planet.", ratt: syms(["U", "Np", "Pu"]) },
    { text: "Vilket grundämne är uppkallat efter Alfred Nobel?", ratt: syms(["No"]) },
    { text: "Vilket grundämne är uppkallat efter Albert Einstein?", ratt: syms(["Es"]) },
    { text: "Klicka på en lantanid.", ratt: kat("lantanid") },
    { text: "Klicka på en halvmetall.", ratt: kat("halvmetall") },
    { text: "Klicka på ett grundämne i grupp 1.", ratt: function (a) { return a.grupp === 1; } },
    { text: "Klicka på ett grundämne i period 2.", ratt: function (a) { return a.period === 2; } },
    { text: "Vilken metall leder elektricitet allra bäst?", ratt: syms(["Ag"]) },
    { text: "Vilken ädelgas lyser rödorange i gamla reklamskyltar?", ratt: syms(["Ne"]) },
    { text: "Sand består mest av syre och vilket grundämne?", ratt: syms(["Si"]) },
    { text: "Vilket grundämne har symbolen Cu, och används i elkablar?", ratt: syms(["Cu"]) }
  ];
  var ANTAL = 8;
  // Vilka frågor (index i FRAGOR) som hör till varje nivå
  var NIVAFRAGOR = {
    1: [4, 5, 6, 11, 12, 19, 20, 21, 22, 35],
    2: [0, 1, 2, 3, 7, 8, 14, 16, 17, 18, 23, 32, 34],
    3: [9, 10, 13, 15, 24, 25, 26, 27, 28, 29, 30, 31, 33]
  };
  var NIVANAMN = ["", "Lätt", "Medel", "Svår"];

  // ---------- Tavlan ----------
  var ruta, fragaEl, tavlaEl, infoEl, nastaEl, stangEl, startEl, utforskaEl, svaraEl, valt = null;
  var niva = 1, lage = "start", fragor = [], nr = 0, ratt = 0, svarat = false, resultat = null, motor = null;

  function hamtaEl() {
    ruta = document.getElementById("kemi");
    fragaEl = document.getElementById("kemiFraga");
    tavlaEl = document.getElementById("kemiTavla");
    infoEl = document.getElementById("kemiInfo");
    nastaEl = document.getElementById("kemiNasta");
    stangEl = document.getElementById("kemiStang");
    startEl = document.getElementById("kemiStart");
    utforskaEl = document.getElementById("kemiUtforska");
    nastaEl.onclick = nasta;
    stangEl.onclick = stang;
    utforskaEl.onclick = utforska;
    svaraEl = document.getElementById("kemiSvara");
    svaraEl.onclick = function () { if (valt) svara(valt.a, valt.knapp); };
  }

  function byggTavla() {
    tavlaEl.innerHTML = "";
    AMNEN.forEach(function (a) {
      var b = document.createElement("button");
      b.className = "amne k-" + a.kat;
      b.style.gridColumn = a.kol;
      b.style.gridRow = a.rad;
      b.dataset.sym = a.sym;
      b.setAttribute("aria-label", a.z + " " + a.namn);
      b.innerHTML = "<small>" + a.z + "</small>" + a.sym;
      b.onclick = function () { tryck(a, b); };
      tavlaEl.appendChild(b);
    });
  }

  function beskriv(a) { return a.z + " " + a.sym + " – " + a.namn + " · " + KAT[a.kat] + " · grupp " + a.grupp + ", period " + a.period; }
  function rensaMarkering() { tavlaEl.querySelectorAll(".amne").forEach(function (b) { b.classList.remove("ratt", "fel", "visa"); }); }

  function tryck(a, knapp) {
    if (lage === "utforska" || lage === "start") { rensaMarkering(); knapp.classList.add("visa"); infoEl.textContent = beskriv(a); return; }
    if (lage !== "quiz" || svarat) return;
    // Första trycket väljer bara ämnet (så att ett snedtryck inte blir fel svar).
    // Svara-knappen, eller ett tryck till på samma ruta, bekräftar.
    if (!valt || valt.a !== a) {
      rensaMarkering();
      knapp.classList.add("visa");
      valt = { a: a, knapp: knapp };
      infoEl.innerHTML = "";
      var v = document.createElement("span");
      v.className = "kemiVal";
      v.textContent = "Valt: " + a.namn + " (" + a.sym + ", nr " + a.z + ")";
      infoEl.appendChild(v);
      infoEl.appendChild(document.createTextNode(" – tryck Svara, eller på rutan igen."));
      svaraEl.hidden = false;
      return;
    }
    svara(a, knapp);
  }

  function svara(a, knapp) {
    if (lage !== "quiz" || svarat) return;
    svarat = true;
    valt = null;
    svaraEl.hidden = true;
    rensaMarkering();
    var f = fragor[nr];
    if (f.ratt(a)) {
      ratt++;
      knapp.classList.add("ratt");
      infoEl.textContent = "Rätt! " + a.namn + " (" + a.sym + ", nr " + a.z + "). +50 poäng";
      if (motor && motor.poang) motor.poang(50);
      if (motor && motor.ljud) motor.ljud(true);
    } else {
      knapp.classList.add("fel");
      var alla = AMNEN.filter(f.ratt);
      alla.forEach(function (x) { var k = tavlaEl.querySelector('[data-sym="' + x.sym + '"]'); if (k) k.classList.add("ratt"); });
      infoEl.textContent = "Inte riktigt – du tryckte på " + a.namn + ". Rätt: " +
        (alla.length <= 7 ? alla.map(function (x) { return x.namn; }).join(", ") : "t.ex. " + alla.slice(0, 4).map(function (x) { return x.namn; }).join(", ") + " (de gröna)") + ".";
      if (motor && motor.ljud) motor.ljud(false);
    }
    nastaEl.hidden = false;
    nastaEl.textContent = nr + 1 >= fragor.length ? "Se resultatet" : "Nästa fråga";
    nastaEl.focus();
  }

  function visaFraga() {
    rensaMarkering();
    svarat = false;
    valt = null;
    if (svaraEl) svaraEl.hidden = true;
    nastaEl.hidden = true;
    fragaEl.textContent = NIVANAMN[niva] + " · fråga " + (nr + 1) + " av " + fragor.length + ": " + fragor[nr].text;
    infoEl.textContent = "Rätt hittills: " + ratt;
  }

  function startaQuiz(n) {
    if (n) niva = n;
    var pool = NIVAFRAGOR[niva].map(function (i) { return FRAGOR[i]; });
    fragor = [];
    while (fragor.length < ANTAL && pool.length) fragor.push(pool.splice((Math.random() * pool.length) | 0, 1)[0]);
    nr = 0; ratt = 0; lage = "quiz"; resultat = null;
    startEl.hidden = true; utforskaEl.hidden = true;
    visaFraga();
  }

  function nasta() {
    if (lage === "klar") { startaQuiz(); return; }
    nr++;
    if (nr >= fragor.length) {
      lage = "klar";
      resultat = { ratt: ratt, totalt: fragor.length, niva: niva };
      rensaMarkering();
      fragaEl.textContent = "Klart! Du fick " + ratt + " av " + fragor.length + " rätt.";
      infoEl.textContent = ratt === fragor.length ? "Perfekt! Alkemisten är imponerad." : ratt >= 6 ? "Riktigt bra! Stäng tavlan för att få din belöning." : "Bra försök! Sex rätt eller fler ger en belöning – försök igen!";
      nastaEl.textContent = "Spela igen";
      nastaEl.hidden = false;
      stangEl.focus();
      return;
    }
    visaFraga();
  }

  function utforska() {
    lage = "utforska";
    startEl.hidden = false; utforskaEl.hidden = true; nastaEl.hidden = true;
    fragaEl.textContent = "Utforska: tryck på ett grundämne.";
    infoEl.textContent = "";
  }

  function oppna(m) {
    motor = m;
    if (!ruta) hamtaEl();
    if (!tavlaEl.children.length) byggTavla();
    lage = "start"; resultat = null;
    rensaMarkering();
    fragaEl.textContent = "Alkemistens tavla – det periodiska systemet";
    infoEl.textContent = "Välj nivå och svara på " + ANTAL + " frågor genom att trycka på rätt grundämne. Sex rätt ger en belöning – och medalj: brons på Lätt, silver på Medel, guld på Svår.";
    startEl.hidden = false; utforskaEl.hidden = false; nastaEl.hidden = true; svaraEl.hidden = true; valt = null;
    ruta.hidden = false;
    Akademi.nivaKnappar(startEl, startaQuiz);
  }

  function stang() {
    ruta.hidden = true;
    var r = lage === "klar" ? resultat : null;
    lage = "start";
    if (motor && motor.stang) motor.stang(r);
  }

  return { oppna: oppna, stang: stang, AMNEN: AMNEN, FRAGOR: FRAGOR, oppen: function () { return ruta && !ruta.hidden; } };
})();
