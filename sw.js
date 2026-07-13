const CACHE = 'canakkale-gezi-v2-map-fix';
const ASSETS = [
  './', './index.html', './styles.css', './app.js', './manifest.json',
  './assets/icon-192.png', './assets/icon-512.png', './assets/hero.svg',
  './assets/sehitlik.svg', './assets/conkbayiri.svg', './assets/kilitbahir.svg',
  './assets/troya.svg', './assets/bozcaada.svg', './assets/bozcaada-street.svg',
  './assets/ayazma.svg', './assets/merkez.svg', './assets/kordon.svg',
  './assets/troya-museum.svg', './assets/route-gelibolu.svg', './assets/route-bozcaada.svg',
  './assets/route-center.svg', './assets/route-troya.svg', './assets/route-bosphorus.svg'
];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const clone = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, clone)); return response;
  }).catch(() => caches.match('./index.html'))));
});
