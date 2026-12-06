const CACHE_NAME = "chatshare-quik-v14";
const appFiles = new Set(["./", "./index.html", "./index.bundle.css", "./index.bundle.js", "./assets/localforage.js", "./assets/chatshare-icon.png"]
  .map(path => new URL(path, self.registration.scope).href));

self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  url.search = "";
  if (request.method !== "GET" || !appFiles.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request, { cache: "no-cache" });
      if (response.ok) await cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch (error) {
      const cached = await cache.match(request) || await caches.match(request);
      if (cached) return cached;
      throw error;
    }
  })());
});
