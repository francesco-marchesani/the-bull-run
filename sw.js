// Offline-First Service Worker for BULL RUN: Wall Street Adventure
// Enables instant offline play on iOS/Android PWAs & Capacitor WebViews.

const CACHE_NAME = 'bull-run-wall-street-v36';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css?v=29',
  './manifest.json',
  './js/game.js?v=36',
  './js/audio.js?v=36',
  './js/boss.js?v=36',
  './js/broker.js?v=36',
  './js/i18n.js?v=36',
  './js/investors.js?v=36',
  './js/levels.js?v=36',
  './js/liveTicker.js?v=36',
  './js/market.js?v=36',
  './js/particles.js?v=36',
  './js/stocks.js?v=36',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never intercept external live-ticker APIs — let them fail cleanly to SIM offline fallback
  if (url.origin !== self.location.origin) return;

  // Network-first with cache fallback so updates arrive immediately while offline stays 100% playable
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
