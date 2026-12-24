/* رفيق المسنّ — Service Worker: تخزين مؤقت شامل للعمل دون اتصال */
'use strict';

var VERSION = '2.3.0';
var CACHE = 'rafiq-almusin-v' + VERSION;

var ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/icons.js',
  './js/i18n.js',
  './js/app.js',
  './js/data/meta.js',
  './js/data/cardio.js',
  './js/data/neuro.js',
  './js/data/metabolic.js',
  './js/data/msk.js',
  './js/data/resp.js',
  './js/data/gi.js',
  './js/data/renal.js',
  './js/data/senses.js',
  './js/data/geriatric.js',
  './js/data/fr/cardio.fr.js',
  './js/data/fr/neuro.fr.js',
  './js/data/fr/metabolic.fr.js',
  './js/data/fr/msk.fr.js',
  './js/data/fr/resp.fr.js',
  './js/data/fr/gi.fr.js',
  './js/data/fr/renal.fr.js',
  './js/data/fr/senses.fr.js',
  './js/data/fr/geriatric.fr.js',
  './js/sim-data.js',
  './js/organ-3d.js',
  './js/body-3d.js',
  './js/sim.js',
  './js/vendor/three.module.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) {
        return caches.delete(k);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // ملف APK يُحمَّل مباشرة من الشبكة ولا يُخزَّن في ذاكرة التطبيق المؤقتة
  if (/\.apk$/i.test(url.pathname)) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 503, statusText: 'Offline' });
      });
    })
  );
});
