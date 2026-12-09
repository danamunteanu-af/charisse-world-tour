/* Saves the whole tour on the first visit. Later loads use this copy. */
var CACHE = "charisse-tour-v8";
var ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./js/audio.js",
  "./js/store.js",
  "./js/math.js",
  "./js/content.js",
  "./js/track.js",
  "./js/path.js",
  "./js/decks.js",
  "./js/deepen.js",
  "./js/labs.js",
  "./js/trivia.js",
  "./js/trivia-more.js",
  "./js/subjectbank.js",
  "./js/lesson.js",
  "./js/curr.js",
  "./js/curr3.js",
  "./js/curr4.js",
  "./js/curr5.js",
  "./js/curr6.js",
  "./js/curr7.js",
  "./js/curr8.js",

  "./js/sync.js",
  "./js/app.js"
];

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "skip-waiting") self.skipWaiting();
});

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE) return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.slice(-6) === "/sw.js") {
    event.respondWith(fetch(request).catch(function () {
      return caches.match(request);
    }));
    return;
  }
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok && response.type === "basic") {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        return cached || (request.mode === "navigate" ? caches.match("./index.html") : undefined);
      });
      return cached || network;
    })
  );
});
