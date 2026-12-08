const BASE = new URL('./', self.location.href).pathname;
const PREFIX = `fala:${BASE}:`;
const CACHE = PREFIX + '__BUILD_VERSION__';
const PRECACHE = ['', 'index.html', 'icon.svg', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest', /* BUILD_ASSETS */].map(path => BASE + path);
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE))); self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if(event.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  event.respondWith(fetch(event.request).then(response => { if(response.ok) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, copy))); } return response; }).catch(async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(event.request)) || (event.request.mode === 'navigate' ? cache.match(BASE + 'index.html') : Response.error());
  }));
});
