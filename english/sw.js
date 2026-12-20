/* 데일리 실전 영어 — Service Worker
   앱 셸(HTML/CSS/JS/아이콘)과 오디오 mp3를 캐시해서
   두 번째 방문부터는 오프라인에서도 열리고 재생할 수 있게 한다. */
var CACHE = 'daily-english-v2';
var ASSETS = [
  "./index.html",
  "./styles.css",
  "./data.js",
  "./app.js",
  "./manifest.json",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-16.png",
  "./icons/favicon-32.png",
  "./icons/favicon-64.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./audio/chunk-b1.mp3",
  "./audio/chunk-b2.mp3",
  "./audio/chunk-b3.mp3",
  "./audio/chunk-b4.mp3",
  "./audio/chunk-b5.mp3",
  "./audio/chunk-b6.mp3",
  "./audio/chunk-d1.mp3",
  "./audio/chunk-d2.mp3",
  "./audio/chunk-d3.mp3",
  "./audio/chunk-d4.mp3",
  "./audio/chunk-d5.mp3",
  "./audio/chunk-d6.mp3",
  "./audio/chunk-f1.mp3",
  "./audio/chunk-f2.mp3",
  "./audio/chunk-f3.mp3",
  "./audio/chunk-f4.mp3",
  "./audio/chunk-f5.mp3",
  "./audio/chunk-f6.mp3",
  "./audio/chunk-t1.mp3",
  "./audio/chunk-t2.mp3",
  "./audio/chunk-t3.mp3",
  "./audio/chunk-t4.mp3",
  "./audio/chunk-t5.mp3",
  "./audio/chunk-t6.mp3",
  "./audio/rp-b1-a.mp3",
  "./audio/rp-b1-q.mp3",
  "./audio/rp-b2-a.mp3",
  "./audio/rp-b2-q.mp3",
  "./audio/rp-d1-a.mp3",
  "./audio/rp-d1-q.mp3",
  "./audio/rp-d2-a.mp3",
  "./audio/rp-d2-q.mp3",
  "./audio/rp-f1-a.mp3",
  "./audio/rp-f1-q.mp3",
  "./audio/rp-f2-a.mp3",
  "./audio/rp-f2-q.mp3",
  "./audio/rp-t1-a.mp3",
  "./audio/rp-t1-q.mp3",
  "./audio/rp-t2-a.mp3",
  "./audio/rp-t2-q.mp3",
  "./audio/shadow-business.mp3",
  "./audio/shadow-daily.mp3",
  "./audio/shadow-foundation.mp3",
  "./audio/shadow-travel.mp3"
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // 파일 하나가 실패해도 나머지는 캐시되도록 개별 요청
      return Promise.all(ASSETS.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE && k.indexOf('daily-english-') === 0) return caches.delete(k);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // CDN 폰트 등 외부 요청은 그대로 통과

  // Safari 등은 미디어에 Range 요청을 보내므로 206 응답이 필요한 경우 SW 캐시를 건너뛴다
  if (req.headers.has('range')) return;

  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res && res.status === 200 && res.type === 'basic') {
            cache.put(req, res.clone()).catch(function () {});
          }
          return res;
        }).catch(function (err) {
          if (req.mode === 'navigate') {
            return cache.match('./index.html').then(function (fallback) {
              if (fallback) return fallback;
              throw err;
            });
          }
          throw err;
        });
      });
    })
  );
});
