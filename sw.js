// Offline support: keeps the tracker, fonts, icons and PDF on the device.
// Bump VERSION whenever any of these files change so devices pick up the update.
const VERSION = 'revision-v22';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './winter-timetable-print.pdf',
  './flashcards-print.pdf',
  './biology-practice-papers.pdf',
  './papers.html',
  './bio-jun2026-01-mistakes.pdf',
  './past-paper-sprint-print.pdf',
  './fonts/figtree-latin.woff2',
  './fonts/figtree-latin-ext.woff2',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Page: try the network for a fresh copy, fall back to the saved one offline.
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        if (res.ok) caches.open(VERSION).then(c => c.put(req, copy));
        return res;
      }).catch(async () => (await caches.match(req, {ignoreSearch:true})) || (await caches.match('./index.html')))
    );
    return;
  }
  // Everything else: saved copy first, network if missing.
  // School PDFs are saved the first time they are opened, so they work offline after that.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.status === 200 && new URL(req.url).pathname.includes('/school/')) {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy));
    }
    return res;
  })));
});
