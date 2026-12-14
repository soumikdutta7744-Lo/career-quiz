/* BongoQuiz-Gk v74 Offline Service Worker (Solo Quiz & Core Pages) */
const CACHE_NAME = "bongoquiz-gk-offline-v74";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./login.html",
  "./main.html",
  "./quiz.html",
  "./topics.html",
  "./style.css",
  "./theme.js",
  "./script.js"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: "no-cache" })
            .then((res) => { if (res && res.ok) return cache.put(url, res); })
            .catch(() => {})
        )
      )
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Never cache Firebase, API endpoints, or external third-party hosts
  if (
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/") ||
    url.pathname.includes("admin.html")
  ) {
    return;
  }

  // Network-first, fallback to cache (keeps online fresh, guarantees offline Solo Quiz works)
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./quiz.html") || caches.match("./main.html") || caches.match("./index.html");
          }
          return new Response("", { status: 503, statusText: "Offline" });
        })
      )
  );
});
