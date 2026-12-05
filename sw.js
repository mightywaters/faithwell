// FaithWell offline support. Change VERSION whenever you upload new files.
const VERSION = "faithwell-v3";
const SHELL = ["./", "index.html", "install.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "inter-tight-400.woff2", "inter-tight-500.woff2", "inter-tight-600.woff2", "inter-tight-700.woff2", "inter-tight-800.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("faithwell-") && k !== VERSION && k !== "faithwell-dict").map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scope.pathname)) return;

  // Dictionary letters: keep each one after its first use
  if (url.pathname.includes("/dict/")) {
    e.respondWith(caches.open("faithwell-dict").then((c) =>
      c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))
    ));
    return;
  }
  // Pages: newest copy when online, saved copy when offline
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("index.html")))
    );
    return;
  }
  // Everything else: saved copy first
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
