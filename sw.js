/* NAQSH — نقش · service worker
   The shell is precached so the app opens offline.
   Product content (assets/data.json, img/*) is fetched network-first / cached on use,
   so new pieces appear without touching this file. Bump VERSION only when the shell changes. */
const VERSION = 'naqsh-v2';
const CACHE = VERSION;

const SHELL = [
  './',
  './index.html',
  './offline.html',
  './manifest.json',
  './assets/style.css',
  './assets/app.js',
  './assets/pwa.js',
  './assets/data.json',
  './img/mark.jpg',
  './img/logo.jpg',
  './img/hero.jpg',
  './img/qr.jpg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon-180.png',
  './icons/favicon-32.png'
];

const IMG = /\.(?:jpe?g|png|webp|avif|gif|svg|ico)$/i;
const NAV_TIMEOUT = 3500;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(SHELL.map(url =>
      cache.add(new Request(url, { cache: 'reload' })).catch(() => {})   // one bad file must not abort install
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('naqsh-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

async function fetchAndCache(request, cache) {
  const res = await fetch(request);
  if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone()).catch(() => {});
  return res;
}

/* fresh when the network is there, instant when it is not */
async function networkFirst(request, fallbackUrl, timeout) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  const net = fetchAndCache(request, cache).catch(() => null);
  if (cached && timeout) {
    const res = await Promise.race([net, new Promise(r => setTimeout(() => r(null), timeout))]);
    if (res) return res;
    net.catch(() => {});
    return cached;
  }
  const res = await net;
  if (res) return res;
  if (cached) return cached;
  if (fallbackUrl) {
    const fb = await cache.match(fallbackUrl);
    if (fb) return fb;
  }
  return Response.error();
}

/* cache first, refresh in the background */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreSearch: false });
  const net = fetchAndCache(request, cache).catch(() => null);
  if (cached) { net.catch(() => {}); return cached; }
  const res = await net;
  if (res) return res;
  if (IMG.test(new URL(request.url).pathname)) return placeholder();
  return Response.error();
}

function placeholder() {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 5"><rect width="4" height="5" fill="#f0e5d2"/></svg>';
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, './offline.html', NAV_TIMEOUT));
    return;
  }
  if (url.origin === self.location.origin) {
    if (IMG.test(url.pathname)) { event.respondWith(staleWhileRevalidate(request)); return; }
    if (/\.(?:css|js|json|webmanifest|xml|txt)$/i.test(url.pathname) || url.pathname.endsWith('/')) {
      event.respondWith(networkFirst(request, null, 0));
    }
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(request));
  }
});
