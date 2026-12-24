// Offline-First Service Worker for BULL RUN: Wall Street Adventure
// Enables instant offline play on iOS/Android PWAs & Capacitor WebViews.

const CACHE_NAME = 'bull-run-wall-street-v49';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css?v=35',
  './manifest.json',
  './assets/icon.png',
  './js/game.js?v=49',
  './js/audio.js?v=48',
  './js/boss.js?v=48',
  './js/broker.js?v=46',
  './js/haptics.js?v=46',
  './js/i18n.js?v=49',
  './js/investors.js?v=43',
  './js/levels.js?v=43',
  './js/liveTicker.js?v=43',
  './js/market.js?v=49',
  './js/particles.js?v=43',
  './js/quotes.js?v=43',
  './js/stocks.js?v=43',
  './assets/investors/intern.png?v=39',
  './assets/investors/retail.png?v=39',
  './assets/investors/quant.png?v=39',
  './assets/investors/wood.png?v=39',
  './assets/investors/burry.png?v=39',
  './assets/investors/mellody.png?v=39',
  './assets/investors/charlie.png?v=39',
  './assets/investors/nancy.png?v=39',
  './assets/investors/dalio.png?v=39',
  './assets/investors/buffett.png?v=39',
  './assets/investors/ghost.png?v=39',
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
