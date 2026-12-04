// akademi.js – Kunskapsakademin: frågesporter med fyra svarsalternativ
// (geografi, ordgåtor, engelska, klockan) och musikminnet.
//
// Akademi.oppna(amne, { poang(n), ljud(ratt), stang(resultat) })
//   amne: "geografi" | "ord" | "engelska" | "klocka" | "musik"
//   resultat: { ratt, totalt, niva } när en omgång blev klar, annars null
// Alla ämnen har tre nivåer: 1 = Lätt, 2 = Medel, 3 = Svår.

var Akademi = (function () {
  "use strict";

  function slump(n) { return (Math.random() * n) | 0; }
  function blanda(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = slump(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function valjFel(ratt, lista, n) { return blanda(lista.filter(function (x) { return x !== ratt; })).slice(0, n || 3); }
  var NIVANAMN = ["", "Lätt", "Medel", "Svår"];

  // ---------- Flaggor (ritas med kod) ----------
  var FLAGGOR = {
    Sverige: { typ: "kors", f: ["#006AA7", "#FECC00"] },
    Norge: { typ: "kors", f: ["#BA0C2F", "#FFFFFF", "#00205B"] },
    Danmark: { typ: "kors", f: ["#C8102E", "#FFFFFF"] },
    Finland: { typ: "kors", f: ["#FFFFFF", "#002F6C"] },
    Island: { typ: "kors", f: ["#02529C", "#FFFFFF", "#DC1E35"] },
    Tyskland: { typ: "vagrat", f: ["#000000", "#DD0000", "#FFCE00"] },
    Frankrike: { typ: "lodrat", f: ["#0055A4", "#FFFFFF", "#EF4135"] },
    Italien: { typ: "lodrat", f: ["#009246", "#FFFFFF", "#CE2B37"] },
    Irland: { typ: "lodrat", f: ["#169B62", "#FFFFFF", "#FF883E"] },
    Belgien: { typ: "lodrat", f: ["#000000", "#FAE042", "#ED2939"] },
    "Nederländerna": { typ: "vagrat", f: ["#AE1C28", "#FFFFFF", "#21468B"] },
    Polen: { typ: "vagrat", f: ["#FFFFFF", "#DC143C"] },
    Ukraina: { typ: "vagrat", f: ["#0057B7", "#FFD700"] },
    Estland: { typ: "vagrat", f: ["#0072CE", "#000000", "#FFFFFF"] },
    "Österrike": { typ: "vagrat", f: ["#ED2939", "#FFFFFF", "#ED2939"] },
    Japan: { typ: "cirkel", f: ["#FFFFFF", "#BC002D"] },
    Schweiz: { typ: "schweiz", f: ["#DA291C", "#FFFFFF"] }
  };
  function ritaFlagga(namn) {
    return function (c) {
      var d = FLAGGOR[namn], g = forbered(c, 1.5), b = c._b, h = c._h;
      if (d.typ === "kors") {
        g.fillStyle = d.f[0]; g.fillRect(0, 0, b, h);
        var t = h * 0.22, x = b * 0.32;
        g.fillStyle = d.f[1]; g.fillRect(x, 0, t, h); g.fillRect(0, (h - t) / 2, b, t);
        if (d.f[2]) { var t2 = t * 0.5; g.fillStyle = d.f[2]; g.fillRect(x + (t - t2) / 2, 0, t2, h); g.fillRect(0, (h - t2) / 2, b, t2); }
      } else if (d.typ === "vagrat") {
        d.f.forEach(function (f, i) { g.fillStyle = f; g.fillRect(0, i * h / d.f.length, b, h / d.f.length + 1); });
      } else if (d.typ === "lodrat") {
        d.f.forEach(function (f, i) { g.fillStyle = f; g.fillRect(i * b / d.f.length, 0, b / d.f.length + 1, h); });
      } else if (d.typ === "cirkel") {
        g.fillStyle = d.f[0]; g.fillRect(0, 0, b, h);
        g.fillStyle = d.f[1]; g.beginPath(); g.arc(b / 2, h / 2, h * 0.3, 0, Math.PI * 2); g.fill();
      } else if (d.typ === "schweiz") {
        g.fillStyle = d.f[0]; g.fillRect(0, 0, b, h);
        var s = h * 0.6, k = s / 3.2;
        g.fillStyle = d.f[1]; g.fillRect((b - k) / 2, (h - s) / 2, k, s); g.fillRect((b - s) / 2, (h - k) / 2, s, k);
      }
      g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 1; g.strokeRect(0.5, 0.5, b - 1, h - 1);
    };
  }
  function forbered(c, forhallande) {
    var dpr = window.devicePixelRatio || 1, b = c.clientWidth || 180, h = Math.round(b / forhallande);
    c.style.height = h + "px";
    c.width = b * dpr; c.height = h * dpr;
    var g = c.getContext("2d"); g.scale(dpr, dpr);
    c._b = b; c._h = h;
    return g;
  }

  // ---------- Klockan (ritas med kod) ----------
  var TIMMAR = ["tolv", "ett", "två", "tre", "fyra", "fem", "sex", "sju", "åtta", "nio", "tio", "elva", "tolv"];
  function tidOrd(h, m) {
    var t = h % 12, n = (t + 1) % 12, T = TIMMAR[t], N = TIMMAR[n];
    var ord = {
      0: "klockan " + T, 5: "fem över " + T, 10: "tio över " + T, 15: "kvart över " + T, 20: "tjugo över " + T,
      25: "fem i halv " + N, 30: "halv " + N, 35: "fem över halv " + N, 40: "tjugo i " + N, 45: "kvart i " + N,
      50: "tio i " + N, 55: "fem i " + N
    }[m];
    return ord.charAt(0).toUpperCase() + ord.slice(1);
  }
  function ritaKlocka(h, m) {
    return function (c) {
      var g = forbered(c, 1), s = c._b, cx = s / 2, cy = s / 2, r = s * 0.44;
      g.fillStyle = "#fbf8ee"; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      g.lineWidth = 3; g.strokeStyle = "#6b4a2a"; g.stroke();
      g.fillStyle = "#2a2a22"; g.font = "700 " + Math.round(s * 0.09) + "px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      for (var i = 1; i <= 12; i++) {
        var v = i * Math.PI / 6 - Math.PI / 2;
        g.fillText(String(i), cx + Math.cos(v) * r * 0.8, cy + Math.sin(v) * r * 0.8);
      }
      for (var j = 0; j < 60; j++) {
        var vv = j * Math.PI / 30, l = j % 5 ? 0.04 : 0.08;
        g.beginPath(); g.moveTo(cx + Math.cos(vv) * r * (0.97 - l), cy + Math.sin(vv) * r * (0.97 - l));
        g.lineTo(cx + Math.cos(vv) * r * 0.97, cy + Math.sin(vv) * r * 0.97);
        g.lineWidth = j % 5 ? 1 : 2; g.strokeStyle = "#2a2a22"; g.stroke();
      }
      var vm = m * Math.PI / 30 - Math.PI / 2, vh = ((h % 12) + m / 60) * Math.PI / 6 - Math.PI / 2;
      g.lineCap = "round";
      g.lineWidth = 6; g.strokeStyle = "#2a2a22"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(vh) * r * 0.5, cy + Math.sin(vh) * r * 0.5); g.stroke();
      g.lineWidth = 3.5; g.strokeStyle = "#c8504a"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(vm) * r * 0.78, cy + Math.sin(vm) * r * 0.78); g.stroke();
      g.fillStyle = "#2a2a22"; g.beginPath(); g.arc(cx, cy, 4, 0, Math.PI * 2); g.fill();
    };
  }
  function klockfraga(niva) {
    var steg = niva === 1 ? [0, 30] : niva === 2 ? [0, 15, 30, 45] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    var h = 1 + slump(12), m = steg[slump(steg.length)];
    if (niva === 3 && Math.random() < 0.5) {
      var plus = [15, 20, 25, 30, 40, 45][slump(6)], tot = h * 60 + m + plus, h2 = Math.floor(tot / 60) % 12 || 12, m2 = tot % 60;
      var ratt2 = tidOrd(h2, m2), fel2 = {};
      [[0, 5], [0, -5], [1, 0], [0, 30], [-1, 0], [0, 15]].forEach(function (d) {
        var t = h2 * 60 + m2 + d[0] * 60 + d[1], x = tidOrd(Math.floor(((t % 720) + 720) % 720 / 60) || 12, ((t % 60) + 60) % 60);
        if (x !== ratt2) fel2[x] = 1;
      });
      return { fraga: "Vad är klockan om " + plus + " minuter?", svar: [ratt2].concat(blanda(Object.keys(fel2)).slice(0, 3)),
        forklaring: "Nu är den " + tidOrd(h, m).toLowerCase() + ". Om " + plus + " minuter är den " + ratt2.toLowerCase() + ".", bild: ritaKlocka(h, m) };
    }
    var ratt = tidOrd(h, m), fel = {};
    var kandidater = [[h, (m + 30) % 60], [(h % 12) + 1, m], [h === 1 ? 12 : h - 1, m], [Math.round(m / 5) || 12, (h % 12) * 5]];
    steg.forEach(function (mm) { kandidater.push([h, mm]); });
    kandidater.forEach(function (k) { var x = tidOrd(k[0], k[1]); if (x !== ratt) fel[x] = 1; });
    return { fraga: "Vad är klockan?", svar: [ratt].concat(blanda(Object.keys(fel)).slice(0, 3)),
      forklaring: "Den korta visaren visar timmen och den långa röda visaren visar minuterna. Klockan är " + ratt.toLowerCase() + ".", bild: ritaKlocka(h, m) };
  }

  // ---------- Frågebanker ----------
  function huvudstad(land, stad, fel, niva) { return { niva: niva, fraga: "Vad är " + land + "s huvudstad?", svar: [stad].concat(fel), forklaring: stad + " är huvudstad i " + land + "." }; }
  var GEOGRAFI = [
    huvudstad("Sverige", "Stockholm", ["Göteborg", "Malmö", "Uppsala"], 1),
    huvudstad("Norge", "Oslo", ["Bergen", "Köpenhamn", "Helsingfors"], 1),
    huvudstad("Danmark", "Köpenhamn", ["Århus", "Oslo", "Odense"], 1),
    huvudstad("Finland", "Helsingfors", ["Åbo", "Tammerfors", "Tallinn"], 1),
    { niva: 1, fraga: "Vilken är Sveriges största sjö?", svar: ["Vänern", "Vättern", "Mälaren", "Siljan"], forklaring: "Vänern är Sveriges – och EU:s – största sjö." },
    { niva: 1, fraga: "I vilken världsdel ligger Sverige?", svar: ["Europa", "Asien", "Afrika", "Nordamerika"], forklaring: "Sverige ligger i norra Europa." },
    huvudstad("Tyskland", "Berlin", ["München", "Hamburg", "Wien"], 2),
    huvudstad("Frankrike", "Paris", ["Lyon", "Marseille", "Bryssel"], 2),
    huvudstad("Spanien", "Madrid", ["Barcelona", "Lissabon", "Sevilla"], 2),
    huvudstad("Italien", "Rom", ["Milano", "Venedig", "Neapel"], 2),
    huvudstad("Storbritannien", "London", ["Manchester", "Dublin", "Edinburgh"], 2),
    { niva: 2, fraga: "Vilket är Sveriges nordligaste landskap?", svar: ["Lappland", "Jämtland", "Härjedalen", "Dalarna"], forklaring: "Lappland når ända upp till Treriksröset." },
    { niva: 2, fraga: "Vilket är Sveriges högsta berg?", svar: ["Kebnekaise", "Sarek", "Åreskutan", "Helagsfjället"], forklaring: "Kebnekaise i Lappland är drygt 2 000 meter högt." },
    { niva: 2, fraga: "Vilken stad ligger vid Öresund?", svar: ["Malmö", "Göteborg", "Luleå", "Västerås"], forklaring: "Malmö ligger vid Öresund, mitt emot Köpenhamn." },
    { niva: 2, fraga: "I vilken världsdel ligger Egypten?", svar: ["Afrika", "Asien", "Europa", "Sydamerika"], forklaring: "Egypten ligger i nordöstra Afrika." },
    huvudstad("Australien", "Canberra", ["Sydney", "Melbourne", "Perth"], 3),
    huvudstad("Kanada", "Ottawa", ["Toronto", "Vancouver", "Montreal"], 3),
    huvudstad("Brasilien", "Brasília", ["Rio de Janeiro", "São Paulo", "Buenos Aires"], 3),
    huvudstad("Turkiet", "Ankara", ["Istanbul", "Izmir", "Aten"], 3),
    { niva: 3, fraga: "Vilken är världens längsta flod?", svar: ["Nilen", "Amazonas", "Mississippi", "Donau"], forklaring: "Nilen brukar räknas som längst, med Amazonas tätt efter." },
    { niva: 3, fraga: "Vilket är världens största hav?", svar: ["Stilla havet", "Atlanten", "Indiska oceanen", "Norra ishavet"], forklaring: "Stilla havet är större än alla världens land tillsammans." },
    { niva: 3, fraga: "Vilket är världens högsta berg?", svar: ["Mount Everest", "K2", "Kilimanjaro", "Mont Blanc"], forklaring: "Mount Everest är nästan 8 850 meter högt." },
    { niva: 3, fraga: "Vilket land har flest invånare?", svar: ["Indien", "Kina", "USA", "Ryssland"], forklaring: "Indien gick om Kina år 2023." }
  ];
  var FLAGGNIVA = { 1: ["Sverige", "Norge", "Danmark", "Finland"], 2: ["Island", "Tyskland", "Frankrike", "Italien", "Japan", "Polen", "Ukraina"], 3: ["Irland", "Belgien", "Nederländerna", "Schweiz", "Estland", "Österrike"] };
  function flaggfraga(niva) {
    var land = FLAGGNIVA[niva][slump(FLAGGNIVA[niva].length)];
    var alla = Object.keys(FLAGGOR);
    // Felalternativ: helst länder med liknande flaggor
    var lika = alla.filter(function (x) { return x !== land && FLAGGOR[x].typ === FLAGGOR[land].typ; });
    var fel = blanda(lika).slice(0, 3);
    if (fel.length < 3) fel = fel.concat(valjFel(land, alla.filter(function (x) { return fel.indexOf(x) < 0; }), 3 - fel.length));
    return { fraga: "Vilket land har den här flaggan?", svar: [land].concat(fel), forklaring: "Det är " + land + "s flagga.", bild: ritaFlagga(land) };
  }

  var ORD = [
    { niva: 1, fraga: "Vad är motsatsen till varm?", svar: ["kall", "het", "ljum", "blöt"], forklaring: "Varm – kall." },
    { niva: 1, fraga: "Vad är motsatsen till stor?", svar: ["liten", "lång", "bred", "tung"], forklaring: "Stor – liten." },
    { niva: 1, fraga: "Vad är motsatsen till glad?", svar: ["ledsen", "trött", "arg", "rädd"], forklaring: "Glad – ledsen." },
    { niva: 1, fraga: "Vad är motsatsen till snabb?", svar: ["långsam", "stark", "liten", "tyst"], forklaring: "Snabb – långsam." },
    { niva: 1, fraga: "Vilket djur blir det om du kastar om bokstäverna i KTAT?", svar: ["KATT", "TAKT", "KAKA", "TATT"], forklaring: "K-A-T-T." },
    { niva: 1, fraga: "Vilket djur blir det om du kastar om bokstäverna i NDUH?", svar: ["HUND", "DUNH", "HUSD", "NUDH"], forklaring: "H-U-N-D." },
    { niva: 1, fraga: "Vad är motsatsen till ljus?", svar: ["mörk", "tung", "kall", "låg"], forklaring: "Ljus – mörk." },
    { niva: 2, fraga: "Vilket ord betyder ungefär samma sak som snabb?", svar: ["kvick", "tung", "trög", "lugn"], forklaring: "Snabb och kvick är synonymer." },
    { niva: 2, fraga: "Vilket ord betyder ungefär samma sak som börja?", svar: ["starta", "sluta", "vänta", "stanna"], forklaring: "Börja och starta är synonymer." },
    { niva: 2, fraga: "Vilket ord betyder ungefär samma sak som prata?", svar: ["tala", "tiga", "lyssna", "skriva"], forklaring: "Prata och tala är synonymer." },
    { niva: 2, fraga: "Vilket ord betyder ungefär samma sak som glad?", svar: ["lycklig", "ledsen", "sur", "trött"], forklaring: "Glad och lycklig är synonymer." },
    { niva: 2, fraga: "Vad blir det om du kastar om bokstäverna i SOMSA?", svar: ["MOSSA", "MASSO", "SAMOS", "OSSAM"], forklaring: "M-O-S-S-A – som i Mossmarken!" },
    { niva: 2, fraga: "Vad blir det om du kastar om bokstäverna i NNRUB?", svar: ["BRUNN", "BURNN", "NUBRN", "BRUNA"], forklaring: "B-R-U-N-N – som brunnen i Gläntan." },
    { niva: 2, fraga: "Vad blir det om du kastar om bokstäverna i TLTOS?", svar: ["SLOTT", "STOLT", "TOTLS", "LOTTS"], forklaring: "S-L-O-T-T. (STOLT går också att bilda – men det var slottet vi sökte!)" },
    { niva: 3, fraga: "Vilket ord är rätt stavat?", svar: ["intressant", "interessant", "intresant", "intressangt"], forklaring: "Intressant – med två s." },
    { niva: 3, fraga: "Vilket ord är rätt stavat?", svar: ["nödvändig", "nödvendig", "nödvändigg", "nödväntig"], forklaring: "Nödvändig." },
    { niva: 3, fraga: "Vilket ord är rätt stavat?", svar: ["parallell", "paralell", "parralell", "parallel"], forklaring: "Parallell – två l i mitten och två i slutet." },
    { niva: 3, fraga: "Hur slutar ordspråket: \"Den som gapar efter mycket …\"", svar: ["mister ofta hela stycket", "får alltid mer", "blir ofta mätt", "har tur i spel"], forklaring: "Den som gapar efter mycket mister ofta hela stycket." },
    { niva: 3, fraga: "Att \"ha en räv bakom örat\" betyder att man är …", svar: ["listig", "rädd", "döv", "snäll"], forklaring: "Den som har en räv bakom örat är listig och slug." },
    { niva: 3, fraga: "Vad betyder det att \"dra alla över en kam\"?", svar: ["behandla alla lika, utan att skilja på dem", "kamma allas hår", "vinna över alla", "gå över ett berg"], forklaring: "Att dra alla över en kam är att inte se skillnad på folk." }
  ];
  function glosa(sv, en, fel, niva, omvand) {
    return omvand ? { niva: niva, fraga: "Vad betyder \"" + en + "\" på svenska?", svar: [sv].concat(fel), forklaring: en + " = " + sv + "." }
      : { niva: niva, fraga: "Vad heter \"" + sv + "\" på engelska?", svar: [en].concat(fel), forklaring: sv + " = " + en + "." };
  }
  var ENGELSKA = [
    glosa("katt", "cat", ["dog", "car", "hat"], 1), glosa("hund", "dog", ["cat", "duck", "door"], 1),
    glosa("hus", "house", ["horse", "mouse", "home run"], 1), glosa("röd", "red", ["read", "rod", "road"], 1),
    glosa("sol", "sun", ["son", "soul", "moon"], 1), glosa("äpple", "apple", ["pear", "ample", "apply"], 1),
    glosa("fågel", "bird", ["fish", "bread", "bear"], 1), glosa("vatten", "water", ["winter", "wetter", "wait"], 1),
    glosa("fjäril", "butterfly", ["dragonfly", "bumblebee", "ladybird"], 2, true), glosa("bibliotek", "library", ["bokhandel", "laboratorium", "lärare"], 2, true),
    glosa("trött", "tired", ["arg", "tråkig", "hungrig"], 2, true), glosa("kök", "kitchen", ["kyckling", "kyrka", "källare"], 2, true),
    glosa("onsdag", "Wednesday", ["tisdag", "torsdag", "måndag"], 2, true), glosa("billig", "cheap", ["dyr", "glad", "kycklingunge"], 2, true),
    glosa("väder", "weather", ["vatten", "vädur", "vind"], 2, true),
    glosa("faktiskt", "actually", ["aktuellt", "egentligen inte", "akut"], 3, true),
    glosa("till slut", "eventually", ["eventuellt", "kanske", "snart"], 3, true),
    glosa("förnuftig", "sensible", ["känslig", "sensationell", "sensuell"], 3, true),
    glosa("tyg", "fabric", ["fabrik", "fabel", "favorit"], 3, true),
    glosa("generad", "embarrassed", ["omfamnad", "glad", "inbäddad"], 3, true),
    glosa("modig", "brave", ["bra", "bråkig", "brutal"], 3, true)
  ];

  var SYROR = [
    { niva: 1, fraga: "Vilket pH har en syra?", svar: ["Under 7", "Exakt 7", "Över 7", "Över 14"], forklaring: "Syror har pH under 7. Ju lägre, desto surare." },
    { niva: 1, fraga: "Vilket pH har en bas?", svar: ["Över 7", "Under 7", "Exakt 7", "Exakt 0"], forklaring: "Baser har pH över 7." },
    { niva: 1, fraga: "Vilket pH har rent vatten?", svar: ["7", "0", "14", "3"], forklaring: "Rent vatten är neutralt: pH 7." },
    { niva: 1, fraga: "Vilken av dessa är sur?", svar: ["Citronsaft", "Tvål", "Rent vatten", "Bakpulver"], forklaring: "Citronsaft innehåller citronsyra." },
    { niva: 1, fraga: "Vilken av dessa är basisk?", svar: ["Tvål", "Ättika", "Citronsaft", "Läsk"], forklaring: "Tvål är basisk – därför känns den hal." },
    { niva: 1, fraga: "Vad händer när en syra och en bas blandas i rätt mängd?", svar: ["De tar ut varandra", "Det smäller", "Det blir guld", "Ingenting alls"], forklaring: "De neutraliserar varandra, och det bildas ett salt och vatten." },
    { niva: 1, fraga: "Vad ska man alltid ha på sig när man blandar syror?", svar: ["Skyddsglasögon", "Solglasögon", "Badmössa", "Vantar"], forklaring: "Skyddsglasögon skyddar ögonen mot stänk." },
    { niva: 2, fraga: "Vad bildas när saltsyra blandas med natriumhydroxid?", svar: ["Koksalt och vatten", "Socker och vatten", "Guld och syre", "Olja och koldioxid"], forklaring: "HCl + NaOH → NaCl (koksalt) + H₂O." },
    { niva: 2, fraga: "Vilken syra finns i ättika?", svar: ["Ättiksyra", "Saltsyra", "Svavelsyra", "Citronsyra"], forklaring: "Ättika är utspädd ättiksyra." },
    { niva: 2, fraga: "Vilken syra finns i magen?", svar: ["Saltsyra", "Ättiksyra", "Citronsyra", "Kolsyra"], forklaring: "Magsaften innehåller saltsyra som hjälper till att bryta ner maten." },
    { niva: 2, fraga: "Vad kallas natriumhydroxid i vardagligt tal?", svar: ["Kaustiksoda", "Bakpulver", "Koksalt", "Ättika"], forklaring: "Natriumhydroxid kallas kaustiksoda – en stark bas." },
    { niva: 2, fraga: "Vilken färg får BTB i en sur lösning?", svar: ["Gul", "Blå", "Grön", "Lila"], forklaring: "BTB är gul i sur lösning, grön i neutral och blå i basisk." },
    { niva: 2, fraga: "Vilken syra ger bubblorna i läsk?", svar: ["Kolsyra", "Saltsyra", "Myrsyra", "Svavelsyra"], forklaring: "Koldioxid löst i vatten blir kolsyra." },
    { niva: 2, fraga: "Vilken syra finns i myrors bett?", svar: ["Myrsyra", "Citronsyra", "Mjölksyra", "Kolsyra"], forklaring: "Myror sprutar myrsyra – därav namnet." },
    { niva: 3, fraga: "Hur ska man blanda en stark syra med vatten?", svar: ["Häll syran i vattnet", "Häll vattnet i syran", "Häll allt på en gång", "Värm syran först"], forklaring: "Syra i vatten (\"SIV\")! Annars kan det koka upp och stänka." },
    { niva: 3, fraga: "Hur mycket surare är pH 3 än pH 4?", svar: ["Tio gånger", "Två gånger", "Hundra gånger", "Lika surt"], forklaring: "Varje pH-steg är en tiopotens." },
    { niva: 3, fraga: "Vilka joner gör en lösning sur?", svar: ["Vätejoner (H⁺)", "Hydroxidjoner (OH⁻)", "Natriumjoner (Na⁺)", "Kloridjoner (Cl⁻)"], forklaring: "Syror lämnar ifrån sig vätejoner." },
    { niva: 3, fraga: "Vilka joner gör en lösning basisk?", svar: ["Hydroxidjoner (OH⁻)", "Vätejoner (H⁺)", "Kloridjoner (Cl⁻)", "Kalciumjoner (Ca²⁺)"], forklaring: "Baser ger hydroxidjoner." },
    { niva: 3, fraga: "Vilket salt bildas av svavelsyra och natriumhydroxid?", svar: ["Natriumsulfat", "Natriumklorid", "Kalciumkarbonat", "Natriumnitrat"], forklaring: "H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O." },
    { niva: 3, fraga: "Vilken lösning är surast?", svar: ["pH 1", "pH 4", "pH 6", "pH 9"], forklaring: "Lägst pH är surast." },
    { niva: 3, fraga: "Vad heter syran med formeln H₂SO₄?", svar: ["Svavelsyra", "Saltsyra", "Salpetersyra", "Fosforsyra"], forklaring: "H₂SO₄ är svavelsyra." }
  ];

  // ---------- Ämnen ----------
  var AMNEN = {
    geografi: { titel: "Geografi", ikon: "🌍", intro: "Huvudstäder, sjöar, berg och flaggor.",
      hamta: function (niva) {
        var pool = blanda(GEOGRAFI.filter(function (q) { return q.niva === niva; })).slice(0, 4);
        var f1 = flaggfraga(niva), f2 = flaggfraga(niva), forsok = 0;
        while (f2.svar[0] === f1.svar[0] && forsok++ < 20) f2 = flaggfraga(niva);
        pool.push(f1); pool.push(f2);
        return blanda(pool);
      } },
    ord: { titel: "Ordgåtor", ikon: "🔤", intro: "Motsatsord, synonymer, anagram, stavning och ordspråk.",
      hamta: function (niva) { return blanda(ORD.filter(function (q) { return q.niva === niva; })).slice(0, 6); } },
    engelska: { titel: "Engelska", ikon: "🇬🇧", intro: "Glosor – och på svår nivå: falska vänner som ser svenska ut men betyder något annat.",
      hamta: function (niva) { return blanda(ENGELSKA.filter(function (q) { return q.niva === niva; })).slice(0, 6); } },
    syror: { titel: "Syror och baser", ikon: "🧪", intro: "Blanda rätt! Minst 75 % rätt ger perfekta syraflaskor – och medalj.",
      hamta: function (niva) { return blanda(SYROR.filter(function (q) { return q.niva === niva; })).slice(0, 6); } },
    klocka: { titel: "Klockan", ikon: "🕒", intro: "Läs av klockan och välj rätt tid i ord.",
      hamta: function (niva) { var u = [], sett = {}; while (u.length < 6) { var f = klockfraga(niva); if (!sett[f.svar[0] + f.fraga]) { sett[f.svar[0] + f.fraga] = 1; u.push(f); } } return u; } }
  };

  // ---------- Frågesporten ----------
  var el = {}, motor = null, amne = null, lage = "start", fragor = [], nr = 0, ratt = 0, niva = 1, svarat = false, resultat = null;
  function hamtaEl() {
    ["fsport", "fsRubrik", "fsNivaer", "fsBild", "fsFraga", "fsSvar", "fsInfo", "fsNasta", "fsStang"].forEach(function (id) { el[id] = document.getElementById(id); });
    el.fsNasta.onclick = nasta;
    el.fsStang.onclick = stang;
  }
  function nivaKnappar(behallare, startFn) {
    behallare.innerHTML = "";
    behallare.hidden = false;
    [1, 2, 3].forEach(function (n) {
      var b = document.createElement("button");
      b.className = "val";
      b.textContent = ["", "🥉 Lätt", "🥈 Medel", "🥇 Svår"][n];
      b.onclick = function () { startFn(n); };
      behallare.appendChild(b);
    });
    behallare.firstChild.focus();
  }

  function starta(n) {
    if (!AMNEN[amne]) return;
    niva = n;
    fragor = AMNEN[amne].hamta(n);
    nr = 0; ratt = 0; lage = "omgang"; resultat = null;
    el.fsNivaer.hidden = true;
    visa();
  }
  function visa() {
    var q = fragor[nr];
    svarat = false;
    el.fsRubrik.textContent = AMNEN[amne].ikon + " " + AMNEN[amne].titel + " · " + NIVANAMN[niva] + " · fråga " + (nr + 1) + " av " + fragor.length;
    el.fsFraga.textContent = q.fraga;
    el.fsInfo.textContent = "Rätt hittills: " + ratt;
    el.fsNasta.hidden = true;
    if (q.bild) { el.fsBild.hidden = false; requestAnimationFrame(function () { q.bild(el.fsBild); }); }
    else el.fsBild.hidden = true;
    el.fsSvar.innerHTML = "";
    blanda(q.svar).forEach(function (alt) {
      var b = document.createElement("button");
      b.className = "stor matteAlt";
      b.textContent = alt;
      b.onclick = function () { valj(q, alt, b); };
      el.fsSvar.appendChild(b);
    });
    el.fsSvar.firstChild.focus();
  }
  function valj(q, alt, knapp) {
    if (svarat) return;
    svarat = true;
    var ok = alt === q.svar[0];
    el.fsSvar.querySelectorAll("button").forEach(function (b) { b.disabled = true; if (b.textContent === q.svar[0]) b.classList.add("ratt"); });
    var p = [0, 30, 50, 80][niva];
    if (ok) { ratt++; if (motor && motor.poang) motor.poang(p); }
    else knapp.classList.add("fel");
    el.fsInfo.textContent = (ok ? "Rätt! +" + p + " poäng. " : "Inte riktigt. ") + (q.forklaring || "");
    if (motor && motor.ljud) motor.ljud(ok);
    el.fsNasta.hidden = false;
    el.fsNasta.textContent = nr + 1 >= fragor.length ? "Se resultatet" : "Nästa fråga";
    el.fsNasta.focus();
  }
  function nasta() {
    if (lage === "klar") { lage = "start"; visaStart(); return; }
    nr++;
    if (nr >= fragor.length) {
      lage = "klar";
      resultat = { ratt: ratt, totalt: fragor.length, niva: niva };
      el.fsBild.hidden = true; el.fsSvar.innerHTML = "";
      el.fsRubrik.textContent = AMNEN[amne].titel + " · " + NIVANAMN[niva] + ": " + ratt + " av " + fragor.length + " rätt";
      el.fsFraga.textContent = ratt / fragor.length >= 0.75 ? "Bra gjort! Du klarade nivån – stäng för att få din medalj." : "Bra försök! Minst " + Math.ceil(fragor.length * 0.75) + " rätt behövs för medaljen.";
      el.fsInfo.textContent = "";
      el.fsNasta.textContent = "Spela igen";
      el.fsNasta.hidden = false;
      el.fsStang.focus();
      return;
    }
    visa();
  }
  function visaStart() {
    el.fsRubrik.textContent = AMNEN[amne].ikon + " " + AMNEN[amne].titel;
    el.fsFraga.textContent = AMNEN[amne].intro;
    el.fsInfo.textContent = "Välj nivå. Minst 75 % rätt ger medalj: brons på Lätt, silver på Medel och guld på Svår.";
    el.fsBild.hidden = true; el.fsSvar.innerHTML = ""; el.fsNasta.hidden = true;
    nivaKnappar(el.fsNivaer, starta);
  }

  // ---------- Musikminnet ----------
  var PLATTOR = [["C5", "#d9534f"], ["E5", "#3b7dd8"], ["G5", "#3fa34d"], ["A5", "#e0a020"]];
  var MAL = { 1: 5, 2: 7, 3: 10 };
  var mel = [], pos = 0, lyssnar = false, mEl = {};
  function hamtaMinne() {
    ["minne", "minneRubrik", "minneNivaer", "minnePlattor", "minneInfo", "minneStang"].forEach(function (id) { mEl[id] = document.getElementById(id); });
    mEl.minneStang.onclick = stangMinne;
    mEl.minnePlattor.innerHTML = "";
    PLATTOR.forEach(function (p, i) {
      var b = document.createElement("button");
      b.className = "platta"; b.style.background = p[1]; b.setAttribute("aria-label", "Ton " + (i + 1));
      b.onclick = function () { tryckPlatta(i); };
      mEl.minnePlattor.appendChild(b);
    });
  }
  function lys(i, ms) {
    var b = mEl.minnePlattor.children[i];
    b.classList.add("lyser");
    if (window.Ljud && Ljud.not) Ljud.not(PLATTOR[i][0]);
    setTimeout(function () { b.classList.remove("lyser"); }, ms || 380);
  }
  function spelaMelodi() {
    lyssnar = false;
    mEl.minneInfo.textContent = "Lyssna... (" + mel.length + " toner)";
    var tempo = niva === 3 ? 430 : niva === 2 ? 520 : 620;
    mel.forEach(function (t, i) { setTimeout(function () { lys(t, tempo * 0.6); }, 500 + i * tempo); });
    setTimeout(function () { lyssnar = true; pos = 0; mEl.minneInfo.textContent = "Din tur! Spela samma melodi."; }, 500 + mel.length * tempo);
  }
  function startaMinne(n) {
    niva = n; mel = [slump(4)]; lage = "omgang"; resultat = null;
    mEl.minneNivaer.hidden = true;
    mEl.minneRubrik.textContent = "🎵 Musikminnet · " + NIVANAMN[n] + " · mål: " + MAL[n] + " toner";
    spelaMelodi();
  }
  function tryckPlatta(i) {
    if (!lyssnar) return;
    lys(i, 220);
    if (i !== mel[pos]) {
      lyssnar = false; lage = "klar";
      resultat = { ratt: mel.length - 1, totalt: MAL[niva], niva: niva };
      mEl.minneInfo.textContent = "Oj, fel ton! Du klarade " + (mel.length - 1) + " av " + MAL[niva] + " toner.";
      if (motor && motor.ljud) motor.ljud(false);
      setTimeout(function () { nivaKnappar(mEl.minneNivaer, startaMinne); }, 800);
      return;
    }
    pos++;
    if (pos >= mel.length) {
      lyssnar = false;
      if (motor && motor.poang) motor.poang(20 * niva);
      if (mel.length >= MAL[niva]) {
        lage = "klar";
        resultat = { ratt: MAL[niva], totalt: MAL[niva], niva: niva };
        mEl.minneInfo.textContent = "Strålande! Du klarade hela melodin – stäng för att få din medalj.";
        if (motor && motor.ljud) motor.ljud(true);
        return;
      }
      mel.push(slump(4));
      setTimeout(spelaMelodi, 700);
    }
  }
  function visaMinneStart() {
    mEl.minneRubrik.textContent = "🎵 Musikminnet";
    mEl.minneInfo.textContent = "Klangplattorna spelar en melodi. Spela den efter! Den blir en ton längre varje gång. Lätt: 5 toner, Medel: 7, Svår: 10.";
    nivaKnappar(mEl.minneNivaer, startaMinne);
  }
  function stangMinne() {
    lyssnar = false;
    mEl.minne.hidden = true;
    var r = resultat && resultat.ratt >= resultat.totalt ? resultat : (resultat ? { ratt: resultat.ratt, totalt: resultat.totalt, niva: resultat.niva } : null);
    resultat = null; lage = "start";
    if (motor && motor.stang) motor.stang(r);
  }

  // ---------- Öppna / stäng ----------
  function oppna(a, m) {
    motor = m; amne = a; lage = "start"; resultat = null;
    if (a === "musik") {
      if (!mEl.minne) hamtaMinne();
      mEl.minne.hidden = false;
      visaMinneStart();
      return;
    }
    if (!el.fsport) hamtaEl();
    el.fsport.hidden = false;
    visaStart();
  }
  function stang() {
    if (mEl.minne && !mEl.minne.hidden) { stangMinne(); return; }
    el.fsport.hidden = true;
    var r = lage === "klar" ? resultat : null;
    lage = "start";
    if (motor && motor.stang) motor.stang(r);
  }

  return { oppna: oppna, stang: stang, AMNEN: AMNEN, aktuell: function () { return fragor[nr]; }, melodi: function () { return mel.slice(); }, nivaKnappar: nivaKnappar, klockfraga: klockfraga, tidOrd: tidOrd, FLAGGOR: FLAGGOR };
})();
