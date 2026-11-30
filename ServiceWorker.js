const cacheName = "DefaultCompany-Pantry-0.2";
const contentToCache = [
    "Build/ed7da5f2d1fe077ec609f2ac1c4bca77.loader.js",
    "Build/ae64b096ef35c360f0cf96be000bc651.framework.js.unityweb",
    "Build/8b8249fdf8033ad68c4a90f41bfdb67c.data.unityweb",
    "Build/faeb08e8511f427642cd69707479d1ce.wasm.unityweb",
    "TemplateData/style.css"

];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');
    
    e.waitUntil((async function () {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      await cache.addAll(contentToCache);
    })());
});

self.addEventListener('fetch', function (e) {
    e.respondWith((async function () {
      let response = await caches.match(e.request);
      console.log(`[Service Worker] Fetching resource: ${e.request.url}`);
      if (response) { return response; }

      response = await fetch(e.request);
      const cache = await caches.open(cacheName);
      console.log(`[Service Worker] Caching new resource: ${e.request.url}`);
      cache.put(e.request, response.clone());
      return response;
    })());
});
