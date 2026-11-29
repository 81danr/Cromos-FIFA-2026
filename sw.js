const root = self.registration.scope;
const cacheName = 'cromos-offline-' + root + '-v1';
self.addEventListener('install', event => {
 event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  await cache.add(new Request(new URL('index.html', root), {cache:'reload'}));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
 if (event.request.method !== 'GET' || !event.request.url.startsWith(root)) return;
 if (event.request.mode === 'navigate') {
  event.respondWith(caches.open(cacheName).then(cache => cache.match(new URL('index.html',root).href)));
 }
});
