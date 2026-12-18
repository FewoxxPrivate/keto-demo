/* KetOn Demo: erst Netz (am Browser-Cache vorbei), bei Funkloch die zuletzt geladene Version. Cache-Name bei jeder Veröffentlichung hochzählen.
   Läuft unter /keto-demo/neu/ neben der alten Demo: nur eigene Caches löschen. */
const C = "keton-neu-v35";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("keton-neu-") && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // GitHub Pages schickt max-age=600: ohne "no-cache" bekäme man bis zu 10 Minuten die alte Seite
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then((r) => { const c = r.clone(); caches.open(C).then((x) => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
