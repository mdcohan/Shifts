// هر بار فایل‌ها را عوض کردید، این شماره را یکی بالا ببرید تا گوشی نسخه جدید را بگیرد
const CACHE = 'shifts-v6';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png', './logo.png',
  './fonts/Vazirmatn-Regular.woff2', './fonts/Vazirmatn-SemiBold.woff2', './fonts/Vazirmatn-Bold.woff2', './fonts/Vazirmatn-ExtraBold.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// اول از حافظه گوشی، اگر نبود از اینترنت
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
