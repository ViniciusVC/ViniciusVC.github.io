const CACHE_NAME = 'breakfast-tray-v1';
const OFFLINE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './js/game.js',
  './js/board.js',
  './js/renderer.js',
  './js/input.js',
  './js/ui.js',
  './js/effects.js',
  './js/levels.js',
  './js/audio.js',
  './js/animation.js',
  './js/utils.js',
  './js/tile.js',
  './img/mesa_pequena.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(OFFLINE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then((response) => {
          const responseClone = response.clone();

          if (response && response.status === 200 && event.request.url.startsWith(self.location.origin)) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }

          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
