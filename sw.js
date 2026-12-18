// Keeps a copy of the app on the device so it works without signal.
// Change the version whenever any file changes.
const CACHE = "glowback-1.12.0";
const FRESH = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
// These are large and rarely change. ?h= is the start of the file's SHA-256, so a copy already on the device is reused, and a wrong one never is.
const KEEP = ["repairs.bin?h=8153681de49d", "bus.jpg?h=336aaec0cf18", "bus-color.webp?h=626f59297ae0", "quilt.jpg?h=ac311d3ee7fd", "quilt-color.webp?h=9dba351e3c89", "carnival.jpg?h=d2edc5f39418", "carnival-color.webp?h=a0a38995e3b8", "sergeant.jpg?h=6900a23db351", "sergeant-color.webp?h=2693e5631aff", "singing.jpg?h=a77a99d73edf", "singing-color.webp?h=1d58889ba1a9", "dance.jpg?h=91a5fb321547", "dance-color.webp?h=fc8de1cb9fa2", "dolls.jpg?h=593836a66f40", "dolls-color.webp?h=11c00be88f8a", "family.jpg?h=90765874d81f", "sample.jpg?h=258ee3193592", "portrait.jpg?h=e8ada846ed79", "boat.jpg?h=a3c36d08d2fd", "hotels.jpg?h=085fd8488ded", "detector.js?h=1ab4b0ef309b", "figtree.woff2?h=4ba7d3d09669"];
// Larger still, so they are only fetched when someone adds color or enlarges a photo. They live in their own cache and survive updates.
const BIG = "glowback-big", LATER = ["ort.js?h=63a7b31b3c58", "ort.mjs?h=30ed0b5cd118", "ort.wasm?h=4b884c203b0f", "enlarge.onnx?h=3c79ae9ede96", "sharpen.onnx?h=ac94c2d5b8d1", "color-1.bin?h=0890367d5a89", "color-2.bin?h=2b7d7c61239e", "color-3.bin?h=21b95323e816"];
const right = async (r, f) => r && r.ok && [...new Uint8Array(await crypto.subtle.digest("SHA-256", await r.clone().arrayBuffer()))].map(b => b.toString(16).padStart(2, "0")).join("").startsWith(f.split("?h=")[1]);
async function keep(c, f) {
  let r = await caches.match(f);
  if (!await right(r, f)) r = await fetch(new Request(f, {cache: "reload"}));
  if (!await right(r, f)) throw new Error(f);
  await c.put(f, r);
}
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(FRESH.map(f => new Request(f, {cache: "reload"}))), ...KEEP.map(f => keep(c, f))])).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("glowback-") && n !== CACHE && n !== BIG).map(n => caches.delete(n)))).then(() => caches.open(BIG)).then(async c => { const ok = LATER.map(f => new URL(f, location.href).href); for (const r of await c.keys()) if (!ok.includes(r.url)) await c.delete(r); }).then(() => self.clients.claim())));
// Page: newest when online, saved copy when not, or when the server has a problem. Everything else: saved copy first.
// Only the page itself is saved as the page, not a picture from this site that someone opened on its own.
const home = r => ["./", "index.html"].some(f => new URL(f, location.href).pathname === new URL(r.url).pathname);
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => { if (r.ok && home(e.request)) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put("index.html", c))); } return r.status < 500 ? r : caches.match("index.html").then(s => s || r); }).catch(() => caches.match("index.html")));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { const c = n.clone(); const big = LATER.some(f => new URL(f, location.href).href === e.request.url); e.waitUntil(caches.open(big ? BIG : CACHE).then(x => x.put(e.request, c)).catch(() => {})); } return n; })));
});
