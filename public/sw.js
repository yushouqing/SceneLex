const CACHE_NAME = 'scenelex-v6-offline';
const CORE_ASSETS = [
  '/',
  '/icon.svg',
  '/manifest.webmanifest',
  '/audio-manifest.json',
  '/scenes/kitchen-vocabulary.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Cache-First for immutable media: Pixar 3D clay WebPs, Neural Human MP3s & search index
  if (
    url.pathname.startsWith('/scenes/') ||
    url.pathname.startsWith('/vocab-art/') ||
    url.pathname.startsWith('/audio/') ||
    url.pathname === '/audio-manifest.json' ||
    url.pathname === '/search-index.json' ||
    url.pathname === '/icon.svg'
  ) {
    event.respondWith(
      caches.match(req).then(
        (cached) =>
          cached ||
          fetch(req).then((res) => {
            if (res.ok) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
            }
            return res;
          })
      )
    );
    return;
  }

  // Network-First with offline cache fallback for HTML pages & static chunks
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && (url.pathname.startsWith('/_next/static/') || req.mode === 'navigate')) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('/')))
  );
});
