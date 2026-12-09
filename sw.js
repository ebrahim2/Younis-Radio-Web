const CACHE_NAME = 'younis-radio-v8.1';
const OFFLINE_AUDIO_CACHE = 'younis-offline-surahs-v4';
const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './v7-themes.css',
  './v8-calm.css',
  './stations.js',
  './app.js',
  './v4-features.js',
  './dynamic-island.js',
  './v5-upgrade.js',
  './v6-spiritual.js',
  './v7-ultimate.js',
  './v8-upgrade.js',
  './manifest.json',
  './icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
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

  // Serve downloaded offline surahs from Cache API seamlessly
  if (url.hostname.includes('mp3quran.net') && url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.open(OFFLINE_AUDIO_CACHE).then((cache) =>
        cache.match(req.url).then((cached) => cached || fetch(req))
      )
    );
    return;
  }

  // Never intercept other external live radio streams or APIs
  if (url.origin !== self.location.origin) return;

  // Network-First for App Shell so updates on GitHub/Netlify apply immediately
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
