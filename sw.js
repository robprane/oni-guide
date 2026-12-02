const CACHE_NAME = 'oni-guide-v29';
const ASSETS = [
    '/',
    '/index.html',
    '/css/style.css?v=12',
    '/css/themes.css?v=3',
    '/js/main.js?v=19',
    '/js/theme.js?v=3',
    '/js/router.js?v=19',
    '/js/data-store.js?v=12',
    '/js/icons.js?v=9',
    '/js/calculator-state.js?v=17',
    '/js/pages/recipes.js?v=18',
    '/js/pages/calculator.js?v=18',
    '/js/pages/canvas.js?v=10',
    '/js/canvas/engine.js?v=2',
    '/js/utils.js?v=6',
    '/manifest.json'
];

self.addEventListener('install', (e) => {
    // Force the waiting service worker to become the active service worker.
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('activate', (e) => {
    // Delete old caches when a new service worker is activated
    e.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;

    const url = new URL(e.request.url);
    if (url.origin !== self.location.origin) return;

    // Let the browser's normal HTTP cache handle /images/* instead of storing them in
    // CacheStorage, keeping PWA site storage tiny (~1 MB) to avoid Android eviction.
    if (url.pathname.startsWith('/images/')) return;

    // Network First strategy: revalidate HTML/JS/CSS/JSON against server (ETag/304)
    // so deploys never mix stale cached scripts with newly deployed JSON data.
    const networkRequest = new Request(e.request, { cache: 'no-cache' });

    e.respondWith(
        fetch(networkRequest).then((response) => {
            if (!response || response.status !== 200 || response.type !== 'basic') {
                return response;
            }

            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
                cache.put(e.request, responseToCache);
            });

            return response;
        }).catch(() => {
            return caches.match(e.request);
        })
    );
});
