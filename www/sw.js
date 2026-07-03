const CACHE_NAME = 'lifesync-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './icon-192.png',
  './icon-512.png',
  './manifest.json'
];

// Install Event
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('LifeSync PWA: Caching assets...');
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate Event
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('LifeSync PWA: Clearing old cache...');
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Network first fallback to cache, or Cache first for static assets
self.addEventListener('fetch', (e) => {
  // If the request is for PHP API calls, always go to network and catch error
  if (e.request.url.includes('api.php')) {
    e.respondWith(
      fetch(e.request).catch(() => {
        return new Response(JSON.stringify({ status: "offline_cached" }), {
          headers: { 'Content-Type': 'application/json' }
        });
      })
    );
    return;
  }

  // For static assets, try cache first, fallback to network
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(e.request).then((networkResponse) => {
        // Cache new static requests dynamically if needed
        return networkResponse;
      });
    })
  );
});
