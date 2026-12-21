/* 书架离线缓存:cache-first + 后台更新 */
const CACHE = "bookshelf-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;
  /* 页面文档网络优先:推送更新后首次打开即拿到最新版 */
  const isPage = e.request.mode === "navigate" || /index\.html$/.test(new URL(e.request.url).pathname);
  if (isPage) {
    e.respondWith(
      fetch(e.request).then(r => {
        if (r && r.ok) caches.open(CACHE).then(c => c.put(e.request, r.clone()));
        return r;
      }).catch(() => caches.open(CACHE).then(c => c.match(e.request)).then(h => h || Response.error()))
    );
    return;
  }
  e.respondWith(
    caches.open(CACHE).then(c => c.match(e.request).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r && r.ok) c.put(e.request, r.clone());
        return r;
      }).catch(() => hit);
      return hit || net;
    }))
  );
});
