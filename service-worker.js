const CACHE_NAME = 'child-safety-cache-v1';
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/js/app.jsx',
  '/js/i18n.js',
  '/locales/ja.json',
  '/locales/en.json'
];
self.addEventListener('install', (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache)=>cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});
self.addEventListener('fetch', (evt) => {
  evt.respondWith(
    caches.match(evt.request).then((resp)=>resp || fetch(evt.request))
  );
});
