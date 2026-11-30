var CACHE = "adviento-sofia-v1";
var FILES = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "adviento.ics", "fotos/f01.jpg", "fotos/f02.jpg", "fotos/f03.jpg", "fotos/f04.jpg", "fotos/f05.jpg", "fotos/f06.jpg", "fotos/f07.jpg", "fotos/f08.jpg", "fotos/f09.jpg", "fotos/f10.jpg", "fotos/f11.jpg", "fotos/f12.jpg", "fotos/f13.jpg", "fotos/f14.jpg", "fotos/f15.jpg", "fotos/f16.jpg", "fotos/f17.jpg", "fotos/f18.jpg", "img/01.jpg", "img/02.jpg", "img/03.jpg", "img/04.jpg", "img/05.jpg", "img/06.jpg", "img/07.jpg", "img/08.jpg", "img/09.jpg", "img/10.jpg", "img/11.jpg", "img/12.jpg", "img/13.jpg", "img/14.jpg", "img/15.jpg", "img/16.jpg", "img/17.jpg", "img/18.jpg", "img/19.jpg", "img/20.jpg"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (/\.(jpg|png)$/.test(url.pathname)) {
    e.respondWith(caches.match(e.request).then(function (m) { return m || fetch(e.request); }));
    return;
  }
  e.respondWith(fetch(e.request).then(function (r) {
    var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }).catch(function () {}); return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || caches.match("index.html"); }); }));
});
