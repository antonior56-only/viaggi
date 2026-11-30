const CACHE_PREFIX = 'trip-planner-shell-';
const CACHE_NAME = CACHE_PREFIX + '83';
const CORE_SHELL = ['./', './index.html'];
const OPTIONAL_SHELL = [
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './Manuale_utente_I_miei_viaggi.pdf',
];

async function cacheFresh(cache, url) {
  const response = await fetch(new Request(url, { cache: 'reload' }));
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} per ${url}`);
  }
  await cache.put(url, response);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_SHELL.map(url => cacheFresh(cache, url)));
    await Promise.allSettled(OPTIONAL_SHELL.map(url => cacheFresh(cache, url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith('/app-version.json')) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  if (request.mode === 'navigate') {
    const forceReload = url.searchParams.has('_appupdate');
    event.respondWith(
      fetch(forceReload ? new Request(request.url, { cache: 'reload' }) : request)
        .then(response => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy))
            );
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok && response.type === 'basic') {
        const copy = response.clone();
        event.waitUntil(
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy))
        );
      }
      return response;
    }))
  );
});
