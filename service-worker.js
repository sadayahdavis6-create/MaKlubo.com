const CACHE_NAME = "maklubo-static-v1";
const APP_SHELL = [
  "/",
  "/index.html",
  "/style.css?v=navy-verification-20261226-2",
  "/app.js?v=navy-verification-20261226-2",
  "/klubo.jpg",
  "/favicon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("maklubo-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache only public static assets. Never cache HTML pages, account pages,
  // admin pages, Supabase requests, or other potentially private responses.
  if (!/\\.(?:css|js|svg|png|jpe?g|webp|ico|woff2?)$/i.test(url.pathname)) return;

  event.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
      return cached || network;
    })
  );
});