const SW_VER = "1798025468";
self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.clients.claim();
    const cls = await self.clients.matchAll({ type: "window" });
    cls.forEach(c => c.postMessage({ type: "SW_UPDATED", v: SW_VER }));
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.mode === "navigate" || req.url.endsWith("index.html") || req.url.endsWith("version.json")) {
    e.respondWith(fetch(req, { cache: "no-store" }).catch(() => caches.match(req)));
    return;
  }
  e.respondWith(fetch(req).catch(() => caches.match(req)));
});
