// Service worker: gör att spelet går att installera och spela utan uppkoppling.
// Strategi "nätverk först": med uppkoppling hämtas alltid senaste versionen,
// utan uppkoppling används den sparade kopian.
// Framstegen sparas lokalt i webbläsaren (localStorage).

var CACHE = "mossmark-v27";
var FILES = [
  "./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png",
  "js/grafik.js", "js/effekter.js", "js/kemi.js", "js/matte.js", "js/monster.js", "js/akademi.js", "js/ljud.js", "js/motor.js",
  "varldar/mossmarken.js", "varldar/skymningsskogen.js", "varldar/frostfjallet.js", "varldar/solkusten.js", "varldar/underjorden.js", "varldar/djupgruvan.js", "varldar/slottet.js", "varldar/molnriket.js", "varldar/hagringsoknen.js", "varldar/faraonernasdal.js", "varldar/nordpolen.js", "varldar/tonstaden.js", "varldar/kaktusdalen.js", "varldar/bubbellabbet.js", "varldar/havsdjupet.js",
  "varldar/pyttelandet.js", "varldar/djungeltemplet.js", "varldar/dinosauriedalen.js", "varldar/rymdbasen.js", "varldar/godisriket.js", "varldar/leksaksaffaren.js", "varldar/vikingafjorden.js", "varldar/klocktornet.js",
  "varldar/sjorovaron.js", "varldar/cirkusen.js", "varldar/spokslottet.js", "varldar/bondgarden.js", "varldar/bokstavslandet.js", "varldar/planetresan.js", "varldar/jattebonan.js", "varldar/drakon.js",
  "varldar/arstidsdalen.js", "varldar/sifferlandet.js", "varldar/robotverkstaden.js", "varldar/grodtrasket.js", "varldar/fargfabriken.js", "varldar/postkontoret.js", "varldar/pussellandet.js", "varldar/bikupan.js", "varldar/ballongfarden.js", "varldar/hacklabyrinten.js",
  "varldar/moderkortet.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
                             .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  if (!e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    // "no-cache": fråga alltid servern om det finns en ny version (GitHub Pages
    // låter annars webbläsaren använda en gammal kopia i upp till 10 minuter).
    fetch(e.request, { cache: "no-cache" }).then(function (resp) {
      if (resp.ok) {
        var copy = resp.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return resp;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match("./"); });
    })
  );
});
