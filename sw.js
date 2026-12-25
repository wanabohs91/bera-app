/* Simpan rangka app sahaja. Sistem dan data sentiasa terus dari Google, tidak disimpan di sini. */
const NAMA = "bera-app-1", FAIL = ["./", "manifest.webmanifest", "ikon-180.png", "ikon-192.png", "ikon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(NAMA).then(c => c.addAll(FAIL))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("bera-app-") && n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const s = r.clone(); e.waitUntil(caches.open(NAMA).then(c => c.put(e.request, s))); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === "navigate" ? caches.match("./") : Response.error()))));
});
