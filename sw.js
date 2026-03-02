// Basic Service Worker for PWA
const CACHE_NAME = 'jamia-anwar-v1';
const assets = [
    '/',
    '/index.html',
    '/css/style.css',
    '/js/main.js',
    '/js/components.js'
];

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            cache.addAll(assets);
        })
    );
});

self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(res => {
            return res || fetch(e.request);
        })
    );
});
