const CACHE_NAME = "dop-portal-shell-v14";
const APP_SHELL = [
  "./",
  "./index.html",
  "./404.html",
  "./manifest.json",
  "./icons/favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(APP_SHELL);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // កុំ cache API ខាងក្រៅ (Apps Script, Telegram, SheetJS, Google Fonts, Drive Images)
  if (url.origin !== self.location.origin) return;
  if (
    url.hostname.indexOf("script.google.com") !== -1 ||
    url.hostname.indexOf("googleusercontent.com") !== -1 ||
    url.hostname.indexOf("api.telegram.org") !== -1
  ) {
    return;
  }

  // Network-first សម្រាប់ HTML / Navigation ដើម្បីទទួលបានកំណែថ្មីជានិច្ច
  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/")) {
    event.respondWith(
      fetch(req)
        .then(function (res) {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(req, copy);
            });
          }
          return res;
        })
        .catch(function () {
          return caches.match(req).then(function (cached) {
            return cached || caches.match("./index.html");
          });
        })
    );
    return;
  }

  // Cache-first សម្រាប់ឯកសារ static ក្នុង Repo (icons, manifest)
  event.respondWith(
    caches.match(req).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return res;
      });
    })
  );
});
