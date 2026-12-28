// Increment this version whenever you publish changes to the app.
const VERSION = "v25";
const PREFIX = "chuc-tet-pwa-";
const CACHE = PREFIX + VERSION;
const FILES = [
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/tet-logo.png",
  "./assets/tet-mai-lantern.png"
];
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith(PREFIX) && key !== CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin ||
      !url.href.startsWith(self.registration.scope)) return;
  if (event.request.mode === "navigate") {
    event.respondWith(caches.open(CACHE).then(cache =>
      cache.match("./index.html").then(response => response || fetch(event.request))
    ));
    return;
  }
  event.respondWith(caches.open(CACHE).then(cache =>
    cache.match(event.request).then(response => {
      if (response) return response;
      return fetch(event.request).then(networkRes => {
        if (networkRes.ok && (url.pathname.includes("/assets/fonts/") || url.pathname.includes("/assets/templates/"))) {
          cache.put(event.request, networkRes.clone());
        }
        return networkRes;
      });
    })
  ));
});
