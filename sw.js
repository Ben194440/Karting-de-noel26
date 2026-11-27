// Garde le jeu et la fiche en cache pour jouer sans réseau (par exemple au karting).
// Change la version ci-dessous à chaque mise à jour des fichiers.
const CACHE = "kart-bisca-v1";
const CORE = ["./", "./index.html", "./fiche.html", "./three.min.js", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const net = fetch(e.request).then(r => {
    if (r && (r.ok || r.type === "opaque")) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => null);
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || net.then(r => r || new Response("Hors ligne", {status: 503, headers: {"Content-Type": "text/plain; charset=utf-8"}}))));
  e.waitUntil(net);
});
