// Keeps a copy of the app on the device so it works without signal.
// Change the version whenever any file changes.
const CACHE = "glowback-1.2.1";
const FILES = ["./", "index.html", "manifest.webmanifest", "family.jpg", "sample.jpg", "portrait.jpg", "boat.jpg", "hotels.jpg", "serif.woff2", "figtree.woff2", "mono.woff2", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("glowback-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Page: newest when online, saved copy when not. Everything else: saved copy first.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put("index.html", c))); } return r; }).catch(() => caches.match("index.html")));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { const c = n.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return n; })));
});
