// effekter.js – ljus, mörker och stämning som läggs ovanpå spelet.
//
// Motorn skickar in en beskrivning av rummet (info):
//   sk       hur många skärmpixlar en spelpixel är
//   bred/hojd spelytans storlek i spelpixlar
//   morker   0 = fullt dagsljus, 1 = kolsvart
//   ljus     lista med ljuskällor {x, y, r, farg: "r,g,b", styrka, glod}
//   modern   true = mjukt ljus, glöd, färgton och vinjett. false = enkel 8-bitarsstil.
//   ute      true utomhus (molnskuggor, solsken)
//   blek     0–1, hur mycket färg som saknas i världen (innan ljuset kommit tillbaka)
//   tid      bildräknare för rörelser

var Effekter = (function () {
  "use strict";

  var ljusDuk = document.createElement("canvas"), lg = ljusDuk.getContext("2d");

  function rgba(f, a) { return "rgba(" + f + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")"; }

  // Mörkret ritas på en egen yta där ljuskällorna "suddar bort" hål.
  function morker(g, ox, oy, info) {
    var sk = info.sk, B = info.bred, H = info.hojd;
    var bw = Math.ceil(B * sk), bh = Math.ceil(H * sk);
    if (ljusDuk.width !== bw || ljusDuk.height !== bh) { ljusDuk.width = bw; ljusDuk.height = bh; }
    lg.setTransform(1, 0, 0, 1, 0, 0);
    lg.globalCompositeOperation = "source-over";
    lg.clearRect(0, 0, bw, bh);
    lg.setTransform(sk, 0, 0, sk, 0, 0);
    lg.fillStyle = rgba(info.morkerFarg || "10,8,28", info.morker);
    lg.fillRect(0, 0, B, H);
    lg.globalCompositeOperation = "destination-out";
    info.ljus.forEach(function (l) {
      var s = l.styrka == null ? 1 : l.styrka;
      var gr = lg.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
      if (info.modern) {
        gr.addColorStop(0, rgba("0,0,0", s));
        gr.addColorStop(0.4, rgba("0,0,0", s * 0.8));
        gr.addColorStop(1, "rgba(0,0,0,0)");
      } else {
        // Klassiskt: två hårda ringar i stället för mjuk övergång
        gr.addColorStop(0, rgba("0,0,0", s)); gr.addColorStop(0.62, rgba("0,0,0", s));
        gr.addColorStop(0.62, rgba("0,0,0", s * 0.55)); gr.addColorStop(0.88, rgba("0,0,0", s * 0.55));
        gr.addColorStop(0.88, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      }
      lg.fillStyle = gr;
      lg.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
    });
    lg.globalCompositeOperation = "source-over";
    g.drawImage(ljusDuk, 0, 0, bw, bh, ox, oy, B, H);
  }

  // Färgat sken runt ljuskällorna (adderas ovanpå, syns mest i mörker).
  function glod(g, ox, oy, info) {
    g.globalCompositeOperation = "lighter";
    info.ljus.forEach(function (l) {
      if (!l.farg) return;
      var a = (l.glod == null ? 0.22 : l.glod) * (0.45 + info.morker * 0.8);
      var r = l.r * 0.7, x = l.x + ox, y = l.y + oy;
      var gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, rgba(l.farg, a));
      gr.addColorStop(1, rgba(l.farg, 0));
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    });
    g.globalCompositeOperation = "source-over";
  }

  function stamning(g, ox, oy, info) {
    var B = info.bred, H = info.hojd, t = info.tid, dag = info.ute && info.morker < 0.3;

    // Molnskuggor som glider förbi på dagen
    if (dag) {
      for (var i = 0; i < 3; i++) {
        var x = ((t * 0.1 + i * 160) % (B + 260)) - 130, y = 30 + i * 55 + Math.sin(t / 500 + i) * 10;
        g.save();
        g.translate(ox + x, oy + y);
        g.scale(1.7, 1);
        var gr = g.createRadialGradient(0, 0, 0, 0, 0, 60);
        gr.addColorStop(0, "rgba(16,24,52,0.10)");
        gr.addColorStop(1, "rgba(16,24,52,0)");
        g.fillStyle = gr;
        g.fillRect(-60, -60, 120, 120);
        g.restore();
      }
    }

    // Ljusstrålar som faller snett in mellan träden och sakta vandrar
    if (dag || (info.ute && info.stralar)) {
      g.save();
      g.globalCompositeOperation = "lighter";
      g.beginPath(); g.rect(ox, oy, B, H); g.clip();
      for (var s = 0; s < 4; s++) {
        var bas = ((s * 83 + t * 0.04) % (B + 120)) - 60 + ox, bredd = 14 + (s % 3) * 8;
        var styrka = (0.05 + 0.03 * Math.sin(t / 90 + s * 1.9)) * (dag ? 1 : 0.6);
        var gr = g.createLinearGradient(bas, oy, bas - 60, oy + H);
        var farg = dag ? "255,240,190" : "190,210,255";
        gr.addColorStop(0, rgba(farg, styrka));
        gr.addColorStop(0.7, rgba(farg, styrka * 0.5));
        gr.addColorStop(1, rgba(farg, 0));
        g.fillStyle = gr;
        g.beginPath();
        g.moveTo(bas, oy); g.lineTo(bas + bredd, oy);
        g.lineTo(bas + bredd - 70, oy + H); g.lineTo(bas - 70, oy + H);
        g.closePath(); g.fill();
      }
      g.restore();
    }

    // Blek värld: dra ur en del av färgen
    if (info.blek > 0) {
      g.globalCompositeOperation = "saturation";
      g.fillStyle = rgba("128,128,128", info.blek);
      g.fillRect(ox, oy, B, H);
      g.globalCompositeOperation = "source-over";
    }

    // Färgton: varmt solljus uppifrån vänster ute, svalare inne och i skymning
    g.globalCompositeOperation = "soft-light";
    var lin = g.createLinearGradient(ox, oy, ox + B * 0.8, oy + H);
    if (dag) { lin.addColorStop(0, "rgba(255,224,150,0.55)"); lin.addColorStop(1, "rgba(60,80,170,0.35)"); }
    else { lin.addColorStop(0, "rgba(140,150,255,0.35)"); lin.addColorStop(1, "rgba(40,25,90,0.4)"); }
    g.fillStyle = lin;
    g.fillRect(ox, oy, B, H);
    g.globalCompositeOperation = "source-over";

    // Svävande pollen (ute) eller damm (inne)
    g.globalCompositeOperation = "lighter";
    for (var j = 0; j < 9; j++) {
      var px = (j * 41 + t * (0.08 + (j % 3) * 0.05)) % B;
      var py = (j * 67 + Math.sin(t / 60 + j) * 8 + t * 0.03 * ((j % 2) ? 1 : -1)) % H;
      if (py < 0) py += H;
      var a = 0.18 + 0.14 * Math.sin(t / 25 + j * 2);
      g.fillStyle = dag ? rgba("255,245,200", a) : rgba("190,210,255", a);
      g.beginPath();
      g.arc(ox + px, oy + py, 0.6, 0, 6.29);
      g.fill();
    }
    g.globalCompositeOperation = "source-over";

    // Vinjett: mörkare mot kanterna
    var cx = ox + B / 2, cy = oy + H / 2;
    var vg = g.createRadialGradient(cx, cy, H * 0.38, cx, cy, B * 0.64);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,0.34)");
    g.fillStyle = vg;
    g.fillRect(ox, oy, B, H);
  }

  function rita(g, ox, oy, info) {
    if (info.morker > 0.01) morker(g, ox, oy, info);
    if (!info.modern) return;
    glod(g, ox, oy, info);
    stamning(g, ox, oy, info);
  }

  // Mjuk rund skugga under en figur (modern stil).
  function skugga(g, cx, cy, bredd, styrka) {
    g.save();
    g.translate(cx, cy);
    g.scale(1, 0.38);
    var r = bredd / 2 + 1;
    var gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
    gr.addColorStop(0, rgba("10,12,30", styrka == null ? 0.42 : styrka));
    gr.addColorStop(1, "rgba(10,12,30,0)");
    g.fillStyle = gr;
    g.fillRect(-r, -r, r * 2, r * 2);
    g.restore();
  }

  return { rita: rita, skugga: skugga };
})();
