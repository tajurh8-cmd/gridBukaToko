const CACHE_NAME = 'grid-photo-buka-toko-v5';
const APP_SHELL = ['./', './index.html', './manifest.json'];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('grid-photo-buka-toko-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Always check the network first for the app shell so published updates appear promptly.
  if (request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request, {cache: 'no-store'});
        const copy = fresh.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        return fresh;
      } catch (error) {
        return (await caches.match(request)) || (await caches.match('./index.html'));
      }
    })());
    return;
  }

  event.respondWith((async () => {
    try {
      const fresh = await fetch(request, {cache: 'no-store'});
      if (fresh.ok) {
        const copy = fresh.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return fresh;
    } catch (error) {
      return (await caches.match(request)) || Response.error();
    }
  })());
});
