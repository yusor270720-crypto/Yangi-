const CACHE = 'ilm-olami-v15-cache';
const FILES = [
  './',
  './index.html',
  './style.css',
  './content.js',
  './manners_data.js',
  './app.js',
  './manifest.webmanifest',
  './assets/banner_odob.jpeg',
  './assets/banner_paygambar.jpeg',
  './assets/banner_namoz.jpeg',
  './assets/banner_rukn.jpeg'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {})
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
