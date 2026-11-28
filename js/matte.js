// matte.js – Räknemästarens tavla: formler med förklaring och fyra svarsalternativ.
//
// Matte.oppna({ poang(n), ljud(ratt), stang(resultat) }) öppnar tavlan. resultat är
// { ratt, totalt } om en omgång blev klar, annars null.
// Uppgifterna står i UPPGIFTER: namn, formel, kort förklaring, fråga,
// rätt svar (först i "svar") och tre felaktiga, samt en förklaring av uträkningen.

var Matte = (function () {
  "use strict";

  var UPPGIFTER = [
    { namn: "Rektangelns area", formel: "A = b · h", forklaring: "Arean är basen gånger höjden.",
      fraga: "En rektangel är 6 m bred och 4 m hög. Hur stor är arean?", svar: ["24 m²", "20 m²", "10 m²", "12 m²"], losning: "6 · 4 = 24" },
    { namn: "Triangelns area", formel: "A = (b · h) / 2", forklaring: "En triangel är halva rektangeln med samma bas och höjd.",
      fraga: "Basen är 8 cm och höjden 5 cm. Hur stor är arean?", svar: ["20 cm²", "40 cm²", "13 cm²", "26 cm²"], losning: "8 · 5 / 2 = 20" },
    { namn: "Cirkelns omkrets", formel: "O = 2 · π · r", forklaring: "Omkretsen är två gånger pi gånger radien. π ≈ 3,14.",
      fraga: "En cirkel har radien 5 cm. Ungefär hur lång är omkretsen?", svar: ["31,4 cm", "15,7 cm", "78,5 cm", "10 cm"], losning: "2 · 3,14 · 5 ≈ 31,4" },
    { namn: "Cirkelns area", formel: "A = π · r²", forklaring: "Arean är pi gånger radien i kvadrat. π ≈ 3,14.",
      fraga: "En cirkel har radien 3 cm. Ungefär hur stor är arean?", svar: ["28,3 cm²", "9,4 cm²", "18,8 cm²", "6,3 cm²"], losning: "3,14 · 3 · 3 ≈ 28,3" },
    { namn: "Pythagoras sats", formel: "a² + b² = c²", forklaring: "I en rätvinklig triangel är kvadraten på den längsta sidan (hypotenusan) lika med summan av kvadraterna på de två andra.",
      fraga: "Kateterna är a = 3 och b = 4. Hur lång är hypotenusan c?", svar: ["5", "7", "12", "25"], losning: "9 + 16 = 25, och √25 = 5" },
    { namn: "Hastighet", formel: "v = s / t", forklaring: "Hastigheten är sträckan delat med tiden.",
      fraga: "Ett tåg åker 120 km på 2 timmar. Vilken är medelhastigheten?", svar: ["60 km/h", "240 km/h", "122 km/h", "30 km/h"], losning: "120 / 2 = 60" },
    { namn: "Procent", formel: "delen = procentsatsen · det hela", forklaring: "25 % är samma sak som 0,25.",
      fraga: "Hur mycket är 25 % av 80?", svar: ["20", "25", "40", "32"], losning: "0,25 · 80 = 20" },
    { namn: "Medelvärde", formel: "medelvärde = summan / antalet", forklaring: "Lägg ihop alla tal och dela med hur många de är.",
      fraga: "Vad är medelvärdet av 4, 6, 8 och 10?", svar: ["7", "28", "6", "8"], losning: "(4 + 6 + 8 + 10) / 4 = 28 / 4 = 7" },
    { namn: "Ekvationer", formel: "x + 7 = 12", forklaring: "Gör samma sak på båda sidor om likhetstecknet, tills x står ensamt.",
      fraga: "Vad är x?", svar: ["5", "19", "7", "84"], losning: "Ta bort 7 från båda sidor: x = 12 − 7 = 5" },
    { namn: "Potenser", formel: "2⁵ = 2 · 2 · 2 · 2 · 2", forklaring: "Exponenten säger hur många gånger talet ska multipliceras med sig självt.",
      fraga: "Vad är 2⁵?", svar: ["32", "10", "25", "16"], losning: "2 · 2 · 2 · 2 · 2 = 32" },
    { namn: "Kvadratrot", formel: "√a = b  om  b · b = a", forklaring: "Roten ur ett tal är det tal som gånger sig självt blir talet.",
      fraga: "Vad är √81?", svar: ["9", "40,5", "8", "18"], losning: "9 · 9 = 81" },
    { namn: "Rätblockets volym", formel: "V = l · b · h", forklaring: "Volymen är längden gånger bredden gånger höjden.",
      fraga: "En låda är 2 dm lång, 3 dm bred och 4 dm hög. Hur stor är volymen?", svar: ["24 dm³", "9 dm³", "20 dm³", "26 dm³"], losning: "2 · 3 · 4 = 24" },
    { namn: "Räta linjens ekvation", formel: "y = k · x + m", forklaring: "k är lutningen och m är där linjen skär y-axeln.",
      fraga: "Om k = 2 och m = 1, vad är y när x = 3?", svar: ["7", "6", "9", "5"], losning: "2 · 3 + 1 = 7" },
    { namn: "Vinkelsumman i en triangel", formel: "A + B + C = 180°", forklaring: "De tre vinklarna i en triangel blir alltid 180 grader tillsammans.",
      fraga: "Två vinklar är 50° och 60°. Hur stor är den tredje?", svar: ["70°", "110°", "90°", "80°"], losning: "180 − 50 − 60 = 70" },
    { namn: "Bråk med samma nämnare", formel: "a/n + b/n = (a + b)/n", forklaring: "Har bråken samma nämnare lägger man bara ihop täljarna.",
      fraga: "Vad är 1/4 + 2/4?", svar: ["3/4", "3/8", "1/2", "2/16"], losning: "1 + 2 = 3, nämnaren är fortfarande 4" },
    { namn: "Ohms lag", formel: "U = R · I", forklaring: "Spänningen (volt) är resistansen (ohm) gånger strömmen (ampere).",
      fraga: "R = 10 Ω och I = 2 A. Hur stor är spänningen U?", svar: ["20 V", "5 V", "12 V", "0,2 V"], losning: "10 · 2 = 20" },
    { namn: "Densitet", formel: "ρ = m / V", forklaring: "Densiteten är massan delat med volymen.",
      fraga: "En sten väger 200 g och har volymen 50 cm³. Vilken densitet har den?", svar: ["4 g/cm³", "250 g/cm³", "10 000 g/cm³", "150 g/cm³"], losning: "200 / 50 = 4" },
    { namn: "Ränta", formel: "ränta = kapital · räntesats", forklaring: "5 % är samma sak som 0,05.",
      fraga: "Du sparar 1 000 kr med 5 % ränta i ett år. Hur mycket ränta får du?", svar: ["50 kr", "500 kr", "5 kr", "1 050 kr"], losning: "1 000 · 0,05 = 50" },
    { namn: "Räkneordning", formel: "3 + 4 · 2", forklaring: "Multiplikation och division räknas före addition och subtraktion.",
      fraga: "Vad blir 3 + 4 · 2?", svar: ["11", "14", "10", "24"], losning: "4 · 2 = 8 först, sedan 3 + 8 = 11" },
    { namn: "Negativa tal", formel: "(−a) · (−b) = a · b", forklaring: "Minus gånger minus blir plus.",
      fraga: "Vad är (−3) · (−4)?", svar: ["12", "−12", "−7", "7"], losning: "Minus gånger minus blir plus: 3 · 4 = 12" },
    { namn: "Kvadreringsregeln", formel: "(a + b)² = a² + 2ab + b²", forklaring: "En parentes i kvadrat blir första i kvadrat, plus dubbla produkten, plus andra i kvadrat.",
      fraga: "Om a = 2 och b = 3, vad är (a + b)²?", svar: ["25", "13", "10", "36"], losning: "4 + 12 + 9 = 25 (eller 5² = 25)" },
    { namn: "Sannolikhet", formel: "P = gynnsamma utfall / möjliga utfall", forklaring: "Sannolikheten är hur många sätt det kan bli rätt, delat med alla sätt det kan bli.",
      fraga: "Hur stor är sannolikheten att få en sexa med en vanlig tärning?", svar: ["1/6", "1/2", "6", "1/3"], losning: "1 gynnsamt utfall av 6 möjliga" },
    { namn: "Celsius till Fahrenheit", formel: "F = 1,8 · C + 32", forklaring: "Så räknar man om grader Celsius till grader Fahrenheit.",
      fraga: "Hur många grader Fahrenheit är 10 °C?", svar: ["50 °F", "42 °F", "28 °F", "18 °F"], losning: "1,8 · 10 + 32 = 50" },
    { namn: "Kraft", formel: "F = m · a", forklaring: "Kraften (newton) är massan (kg) gånger accelerationen (m/s²).",
      fraga: "En vagn på 5 kg accelererar med 2 m/s². Hur stor är kraften?", svar: ["10 N", "7 N", "2,5 N", "3 N"], losning: "5 · 2 = 10" },
    { namn: "Lutning", formel: "k = (y₂ − y₁) / (x₂ − x₁)", forklaring: "Lutningen är hur mycket linjen stiger, delat med hur långt den går åt sidan.",
      fraga: "En linje går från (1, 2) till (3, 8). Vad är lutningen k?", svar: ["3", "6", "2", "4"], losning: "(8 − 2) / (3 − 1) = 6 / 2 = 3" }
  ];
  var ANTAL = 6;
  var NIVAUPPG = { 1: [0, 1, 5, 6, 7, 8, 9, 10, 18], 2: [2, 3, 4, 11, 13, 14, 16, 17, 19], 3: [12, 15, 20, 21, 22, 23, 24] };
  var NIVANAMN = ["", "Lätt", "Medel", "Svår"];

  var ruta, rubrikEl, formelNamnEl, formelEl, forklaringEl, fragaEl, svarEl, infoEl, startEl, nastaEl, stangEl;
  var niva = 1, lage = "start", omgang = [], nr = 0, ratt = 0, svarat = false, resultat = null, motor = null;

  function hamtaEl() {
    ruta = document.getElementById("matte");
    rubrikEl = document.getElementById("matteRubrik");
    formelNamnEl = document.getElementById("matteFormelNamn");
    formelEl = document.getElementById("matteFormel");
    forklaringEl = document.getElementById("matteForklaring");
    fragaEl = document.getElementById("matteFraga");
    svarEl = document.getElementById("matteSvar");
    infoEl = document.getElementById("matteInfo");
    startEl = document.getElementById("matteStart");
    nastaEl = document.getElementById("matteNasta");
    stangEl = document.getElementById("matteStang");
    nastaEl.onclick = nasta;
    stangEl.onclick = stang;
  }

  function blanda(lista) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visaUppgift() {
    var u = omgang[nr];
    svarat = false;
    rubrikEl.textContent = "Uppgift " + (nr + 1) + " av " + omgang.length;
    document.getElementById("matteKort").hidden = false;
    formelNamnEl.textContent = u.namn;
    formelEl.textContent = u.formel;
    forklaringEl.textContent = u.forklaring;
    fragaEl.textContent = u.fraga;
    infoEl.textContent = "Rätt hittills: " + ratt;
    nastaEl.hidden = true;
    svarEl.innerHTML = "";
    blanda(u.svar).forEach(function (alt) {
      var b = document.createElement("button");
      b.className = "stor matteAlt";
      b.textContent = alt;
      b.onclick = function () { valj(u, alt, b); };
      svarEl.appendChild(b);
    });
    svarEl.firstChild.focus();
  }

  function valj(u, alt, knapp) {
    if (svarat) return;
    svarat = true;
    var arRatt = alt === u.svar[0];
    svarEl.querySelectorAll("button").forEach(function (b) {
      b.disabled = true;
      if (b.textContent === u.svar[0]) b.classList.add("ratt");
    });
    if (arRatt) {
      ratt++;
      infoEl.textContent = "Rätt! " + u.losning + ". +50 poäng";
      if (motor && motor.poang) motor.poang(50);
    } else {
      knapp.classList.add("fel");
      infoEl.textContent = "Inte riktigt. Rätt svar är " + u.svar[0] + ": " + u.losning + ".";
    }
    if (motor && motor.ljud) motor.ljud(arRatt);
    nastaEl.hidden = false;
    nastaEl.textContent = nr + 1 >= omgang.length ? "Se resultatet" : "Nästa uppgift";
    nastaEl.focus();
  }

  function starta(n) {
    if (n) niva = n;
    omgang = blanda(NIVAUPPG[niva].map(function (i) { return UPPGIFTER[i]; })).slice(0, ANTAL);
    nr = 0; ratt = 0; lage = "omgang"; resultat = null;
    startEl.hidden = true;
    visaUppgift();
  }

  function nasta() {
    if (lage === "klar") { starta(); return; }
    nr++;
    if (nr >= omgang.length) {
      lage = "klar";
      resultat = { ratt: ratt, totalt: omgang.length, niva: niva };
      document.getElementById("matteKort").hidden = true;
      svarEl.innerHTML = "";
      rubrikEl.textContent = "Klart! Du fick " + ratt + " av " + omgang.length + " rätt.";
      infoEl.textContent = ratt === omgang.length ? "Alla rätt! Räknemästaren tar av sig hatten." :
        ratt >= 5 ? "Riktigt bra! Stäng tavlan för att få din belöning." : "Bra försök! Fem rätt eller fler ger en belöning – försök igen!";
      nastaEl.textContent = "Spela igen";
      nastaEl.hidden = false;
      stangEl.focus();
      return;
    }
    visaUppgift();
  }

  function oppna(m) {
    motor = m;
    if (!ruta) hamtaEl();
    lage = "start"; resultat = null;
    rubrikEl.textContent = "Räknemästarens tavla";
    document.getElementById("matteKort").hidden = true;
    svarEl.innerHTML = "";
    infoEl.textContent = "Välj nivå. Du får " + ANTAL + " formler; varje formel förklaras kort, och sedan väljer du rätt svar bland fyra alternativ. Fem rätt ger en belöning – och medalj: brons på Lätt, silver på Medel, guld på Svår.";
    startEl.hidden = false; nastaEl.hidden = true;
    ruta.hidden = false;
    Akademi.nivaKnappar(startEl, starta);
  }

  function stang() {
    ruta.hidden = true;
    var r = lage === "klar" ? resultat : null;
    lage = "start";
    if (motor && motor.stang) motor.stang(r);
  }

  return { oppna: oppna, stang: stang, UPPGIFTER: UPPGIFTER };
})();
