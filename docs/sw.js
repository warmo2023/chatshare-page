const CACHE_NAME="chatshare-quik-v13";
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(["./","./index.html","./index.bundle.css","./index.bundle.js","./assets/localforage.js"]))));
self.addEventListener("fetch",event=>event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request))));
