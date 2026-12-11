const CACHE = 'pocket-legends-arena-clash-v10';
const FILES = [
 './','./index.html','./manifest.json','./icon.svg',
 './assets/blaze.svg','./assets/bones.svg','./assets/grim.svg','./assets/crow.svg',
 './assets/blaze-art.webp','./assets/bones-art.webp','./assets/grim-art.webp','./assets/crow-art.webp',
 './assets/imp.svg','./assets/fly-imp.svg','./assets/arena-greenfield.svg'
];
self.addEventListener('install', event => event.waitUntil(
 caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())
));
self.addEventListener('activate', event => event.waitUntil(
 caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
  .then(() => self.clients.claim())
));
self.addEventListener('fetch', event => {
 if (event.request.method !== 'GET') return;
 event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
  if (response && response.ok && new URL(event.request.url).origin === self.location.origin) {
   const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy));
  }
  return response;
 }).catch(() => caches.match('./index.html'))));
});