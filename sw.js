// Version name: change it whenever files change (old caches are deleted on update)
const CACHE = 'shifts-v13';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png', './logo.png', './logo-dark.png',
  './fonts/Vazirmatn-Regular.woff2', './fonts/Vazirmatn-SemiBold.woff2', './fonts/Vazirmatn-Bold.woff2', './fonts/Vazirmatn-ExtraBold.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // The page itself: try the internet first so updates show at once; use the saved copy when offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Everything else (fonts, images): saved copy first, internet if missing
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
