// fanga_kartor.js – tar en kartbild per värld direkt ur spelet och skickar
// bilderna och en sammanställning (varldar.json) till mottagare.py.
//
// Körs i spelets sida (lokal förhandsvisning, t.ex. http://localhost:8768/)
// medan "python scripts/karta/mottagare.py" är igång. Klistra in hela filen
// i webbläsarens konsol, eller kör den med Claudes javascript-verktyg.
// Spelet startas om i aktuell sparplats, så använd inte en sparplats du vill behålla.

(async function () {
  const MOTTAGARE = "http://127.0.0.1:8799/?namn=";
  const M = window.Mossmark, S = M.S;
  document.getElementById("titel").hidden = true;
  M.nyttSpel();
  // Låt intoningen efter omstarten gå klart, annars blir de första rummen mörka
  for (let i = 0; i < 12; i++) { S.dialog = null; document.getElementById("dialog").hidden = true; S.lage = "spel"; M.steg(25); }
  S.lage = "spel"; S.dialog = null; document.getElementById("dialog").hidden = true;
  const sp0 = S.sp, duk = document.getElementById("duk");
  const SKALA = duk.width / 256, HUD = 16 * SKALA;   // duken är 256 × 192 spelpixlar, varav 16 är HUD
  const CW = 512, CH = 352, GAP = 10;                 // varje rum ritas i halv storlek (256 × 176 × 2)
  const skicka = (namn, data) => fetch(MOTTAGARE + namn, { method: "POST", body: data }).then(r => r.status);

  // Ett rum som bild, utan spelaren och med lite mörker så att grottor syns
  function rumBild(vid, rid) {
    const v = VARLDAR[vid], r = v.rum[rid];
    const m0 = r.morker, vm0 = v.morker, b0 = v.blekTill;
    r.morker = Math.min(r.morker ?? 0, 0.1); v.morker = Math.min(vm0 ?? 0, 0.1); v.blekTill = null;
    S.sp = sp0; M.laddaRum(rid);
    S.dialog = null; document.getElementById("dialog").hidden = true;
    S.lage = "meny"; S.sp = null;   // pausat läge: inget uppdateras, men allt ritas
    M.steg(2);
    const c = document.createElement("canvas"); c.width = CW; c.height = CH;
    c.getContext("2d").drawImage(duk, 0, HUD, duk.width, duk.height - HUD, 0, 0, CW, CH);
    r.morker = m0; v.morker = vm0; v.blekTill = b0; S.sp = sp0;
    return c;
  }
  function etikett(g, x, y, text) {
    g.font = "bold 22px system-ui, sans-serif";
    const w = g.measureText(text).width + 20;
    g.fillStyle = "rgba(20,20,30,0.78)"; g.beginPath(); g.roundRect(x + 8, y + 8, w, 34, 8); g.fill();
    g.fillStyle = "#fff"; g.textBaseline = "middle"; g.fillText(text, x + 18, y + 26);
  }

  const logg = [];
  for (const vid of Object.keys(VARLDAR)) {
    const v = VARLDAR[vid];
    S.sp = sp0; S.lage = "spel"; M.valjVarld(vid);
    const ids = Object.keys(v.rum), ute = ids.filter(id => v.rum[id].plats), inne = ids.filter(id => !v.rum[id].plats);
    let minX = 99, minY = 99, maxX = -1, maxY = -1;
    ute.forEach(id => { const [x, y] = v.rum[id].plats; minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); });
    const kol = ute.length ? maxX - minX + 1 : 0, rad = ute.length ? maxY - minY + 1 : 0;
    const ik = 4, ir = Math.ceil(inne.length / ik), rubrikH = inne.length ? 54 : 0;
    const bredd = Math.max(kol, Math.min(ik, inne.length)) * (CW + GAP) + GAP;
    const hojd = rad * (CH + GAP) + GAP + rubrikH + ir * (CH + GAP) + (ir ? GAP : 0);
    const k = document.createElement("canvas"); k.width = bredd; k.height = hojd;
    const g = k.getContext("2d"); g.fillStyle = "#1d2230"; g.fillRect(0, 0, bredd, hojd);
    ute.forEach(id => {
      const [x, y] = v.rum[id].plats, px = GAP + (x - minX) * (CW + GAP), py = GAP + (y - minY) * (CH + GAP);
      g.drawImage(rumBild(vid, id), px, py); etikett(g, px, py, v.rum[id].namn);
    });
    let y0 = rad * (CH + GAP) + GAP;
    if (inne.length) {
      g.fillStyle = "#e8e2c8"; g.font = "bold 26px system-ui, sans-serif"; g.textBaseline = "middle";
      g.fillText(ute.length ? "Inomhus, grottor och gömda platser" : "Platser", GAP + 6, y0 + 27);
      y0 += rubrikH;
    }
    inne.forEach((id, i) => {
      const px = GAP + (i % ik) * (CW + GAP), py = y0 + Math.floor(i / ik) * (CH + GAP);
      g.drawImage(rumBild(vid, id), px, py); etikett(g, px, py, v.rum[id].namn);
    });
    logg.push(vid + " " + bredd + "x" + hojd + " " + await skicka(vid + ".jpg", k.toDataURL("image/jpeg", 0.9)));
  }

  // Sammanställning av rummen till texten i Word-dokumentet
  const BOSS = { troll: 1, skugga: 1, orn: 1, slutboss: 1, haxa: 1 }, ut = {};
  for (const vid of Object.keys(VARLDAR)) {
    const v = VARLDAR[vid];
    const rum = Object.keys(v.rum).map(rid => {
      const r = v.rum[rid], sk = r.saker || [], gator = [];
      if (r.klang) gator.push("sångstenar");
      if (r.facklor) gator.push("facklor");
      if (r.malen) gator.push("måltavlor");
      if (r.platta) gator.push("sten på tryckplatta");
      if (sk.some(s => s.typ === "spak")) gator.push("spakar och bommar");
      if (r.labyrint) gator.push("labyrint");
      if (sk.some(s => s.typ === "tavla")) gator.push("frågesport");
      if (sk.some(s => s.typ === "piedestal")) gator.push("altare för världens sten");
      if (sk.some(s => s.typ === "utmaning" || s.typ === "rusning")) gator.push("utmaning");
      return {
        id: rid, namn: r.namn, plats: r.plats || null,
        npc: sk.filter(s => s.typ === "npc").map(s => s.namn),
        boss: sk.filter(s => BOSS[s.typ] && s.flagga).map(s => s.namn || s.typ),
        gator,
        kistor: sk.filter(s => s.typ === "kista").length,
        hjartan: sk.filter(s => (s.typ === "kista" && s.innehall === "hjarta") || (s.typ === "sak" && s.sak === "hjarta")).length,
        blommor: sk.filter(s => s.typ === "blomma").length,
        hemlig: (v.hemligheter || []).some(h => h.rum === rid)
      };
    });
    ut[vid] = { namn: v.namn, intro: v.intro || [], ledtradar: (v.ledtradar || []).map(l => l.text),
      hemligheter: (v.hemligheter || []).map(h => ({ namn: h.namn, ledtrad: h.ledtrad })), rum };
  }
  logg.push("varldar.json " + await skicka("varldar.json", JSON.stringify(ut, null, 1)));
  S.sp = sp0; S.lage = "spel";
  console.log(logg.join("\n"));
  return logg.join(" | ");
})();
