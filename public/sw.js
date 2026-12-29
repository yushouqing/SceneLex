const CACHE_NAME = 'scenelex-v7-offline';
const BASE = self.location.pathname.replace(/\/sw\.js$/, '');
const withBase = (p) => `${BASE}${p}`;

const CORE_ASSETS = [
  withBase('/'),
  withBase('/icon.svg'),
  withBase('/manifest.webmanifest'),
  withBase('/audio-manifest.json'),
  withBase('/scenes/kitchen-vocabulary.webp'),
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

  const relPath = BASE && url.pathname.startsWith(BASE)
    ? url.pathname.slice(BASE.length) || '/'
    : url.pathname;

  // Cache-First for immutable media: Pixar 3D clay WebPs, SVGs, Neural Human MP3s & search index
  if (
    relPath.startsWith('/scenes/') ||
    relPath.startsWith('/vocab-art/') ||
    relPath.startsWith('/audio/') ||
    relPath === '/audio-manifest.json' ||
    relPath === '/search-index.json' ||
    relPath === '/icon.svg'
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
        if (res.ok && (relPath.startsWith('/_next/static/') || req.mode === 'navigate')) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match(withBase('/'))))
  );
});
