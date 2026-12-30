const CACHE_NAME = "fea-uk-app-v209";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./launch.html",
  "./board.html",
  "./notices.html",
  "./voting.html",
  "./verify.html",
  "./charter.html",
  "./admin.html",
  "./404.html",
  "./style.css?v=119",
  "./components.js?v=92",
  "./script.js?v=114",
  "./notices.js?v=36",
  "./voting.js?v=20",
  "./member-certs.js?v=23",
  "./fea-badges-idcard.js?v=6",
  "./fea-id-generator-2027.js?v=4",
  "./fea-assoc-certs.js",
  "./pwa.js?v=2",
  "./manifest.json",
  "./1000021500-modified.png",
  "./1000021500-modified.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Bypass caching for Firebase & external APIs so live notices/events stay real-time
  if (
    url.hostname.includes("firebaseio.com") ||
    url.hostname.includes("firebasedatabase.app") ||
    url.hostname.includes("googleapis.com") ||
    url.hostname.includes("gstatic.com")
  ) {
    return;
  }

  // Network-first strategy with offline cache fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});
