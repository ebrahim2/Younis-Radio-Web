const CACHE_NAME = 'younis-radio-v9.2';
const OFFLINE_AUDIO_CACHE = 'younis-offline-surahs-v4';
const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './v7-themes.css',
  './v8-calm.css',
  './v9-edition.css',
  './v91-pro.css',
  './v92-suite.css',
  './stations.js',
  './app.js',
  './v4-features.js',
  './dynamic-island.js',
  './v5-upgrade.js',
  './v6-spiritual.js',
  './v9-library-data.js',
  './v7-ultimate.js',
  './v9-icons.js',
  './v91-pro.js',
  './v92-tools.js',
  './v8-upgrade.js',
  './manifest.json',
  './icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './icons/logo-raw.png',
  './icons/logo-branded.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== OFFLINE_AUDIO_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.hostname.includes('mp3quran.net') && url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.open(OFFLINE_AUDIO_CACHE).then((cache) =>
        cache.match(req.url).then((cached) => cached || fetch(req))
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
