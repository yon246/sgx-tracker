const CACHE = "sgx-pwa-v2";
const ASSETS = ["./", "./index.html", "./manifest.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});

self.addEventListener("fetch", (e) => {
  if (e.request.url.includes("workers.dev")) return; // Always fetch fresh stock data
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
