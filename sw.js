// Offline support. Bump VERSION whenever you publish a change.
const VERSION = 'v3';

// All your GitHub Pages apps (and their TEST copies) share one web address (github.io), so they
// share offline storage. Each copy names its storage after its own folder and only ever cleans up
// its own, so this app can never delete another app's offline files (or the other way round).
const SITE = new URL(self.registration.scope).pathname;          // e.g. "/ice-time-tracker/"
const PREFIX = 'ice-time:' + SITE + ':';
const CACHE = PREFIX + VERSION;
const TEST = /test/i.test(SITE) || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(self.location.hostname);
const FILES = ['./', './index.html', './manifest.webmanifest', './manifest-test.webmanifest',
  ...(TEST ? ['./icons/test-192.png', './icons/test-512.png'] : ['./icons/icon-192.png', './icons/icon-512.png'])];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(k => k.startsWith(PREFIX) && k !== CACHE)               // only this site's older versions
    .map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    // Page: try the network for the newest version, fall back to the saved copy at the rink.
    e.respondWith(
      fetch(e.request)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.open(CACHE).then(c => c.match('./index.html')))
    );
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
