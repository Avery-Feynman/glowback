// Keeps a copy of the app on the device so it works without signal.
// Change the version whenever any file changes.
const CACHE = "glowback-1.2.4";
const FRESH = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
// These are large and rarely change. ?h= is the start of the file's SHA-256, so a copy already on the device is reused, and a wrong one never is.
const KEEP = ["family.jpg?h=90765874d81f", "sample.jpg?h=258ee3193592", "portrait.jpg?h=e8ada846ed79", "boat.jpg?h=a3c36d08d2fd", "hotels.jpg?h=085fd8488ded", "detector.js?h=49c42ab52525", "serif.woff2?h=c9e2c9ebf73e", "figtree.woff2?h=4ba7d3d09669", "mono.woff2?h=7eb3f237a5a8"];
const right = async (r, f) => r && r.ok && [...new Uint8Array(await crypto.subtle.digest("SHA-256", await r.clone().arrayBuffer()))].map(b => b.toString(16).padStart(2, "0")).join("").startsWith(f.split("?h=")[1]);
async function keep(c, f) {
  let r = await caches.match(f);
  if (!await right(r, f)) r = await fetch(new Request(f, {cache: "reload"}));
  if (!await right(r, f)) throw new Error(f);
  await c.put(f, r);
}
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(FRESH.map(f => new Request(f, {cache: "reload"}))), ...KEEP.map(f => keep(c, f))])).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("glowback-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Page: newest when online, saved copy when not. Everything else: saved copy first.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put("index.html", c))); } return r; }).catch(() => caches.match("index.html")));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { const c = n.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return n; })));
});
