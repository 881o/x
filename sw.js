"use strict";
/* ネットワークファースト：通信できれば最新版、失敗や4秒超過ならキャッシュ。 */
const CACHE = "hitsuji-chat-v1";
const ASSETS = ["./", "index.html", "style.css", "data.js", "app.js", "manifest.webmanifest", "image/icon.png", "image/souta.webp", "image/haruto.webp", "image/yuma.webp", "image/minato.webp"];

/* fetch で受け取った本文は解凍済みなので、圧縮系ヘッダを残したまま
   キャッシュすると、キャッシュから返したときに画像などが壊れる。 */
async function putCache(url, res) {
  const headers = new Headers(res.headers);
  headers.delete("content-encoding");
  headers.delete("content-length");
  const body = await res.clone().blob();
  const cache = await caches.open(CACHE);
  await cache.put(url, new Response(body, {status: res.status, statusText: res.statusText, headers}));
}

self.addEventListener("install", e => {
  /* プリキャッシュの完了を待たずに有効化し、古いキャッシュを早く捨てる */
  self.skipWaiting();
  /* 1つでも失敗すると addAll は全体が失敗するので、個別にキャッシュする */
  e.waitUntil(Promise.all(ASSETS.map(u =>
    fetch(u, {cache: "reload"})
      .then(res => res.ok ? putCache(new URL(u, location.href).href, res) : undefined)
      .catch(() => {})
  )));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("minna-talk-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  /* caches.match は他所のキャッシュも探すので、自分のキャッシュだけを見る */
  const cached = async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(req.url, {ignoreSearch: true}))
      || (req.mode === "navigate" ? cache.match("index.html") : undefined);
  };
  const store = async res => {
    if (res.status === 200) {
      /* キャッシュ保存に失敗しても、取得できた応答はそのまま返す */
      try { await putCache(req.url, res); } catch (err) {}
    }
    return res;
  };
  const fromNetwork = () => (req.destination === "image" ? fetch(req.url) : fetch(req, {cache: "no-cache"})).then(async res => {
    /* 304 を respondWith に渡すと読み込みが失敗する。キャッシュ側が古い
       こともあるので、まず再取得し、失敗したときだけキャッシュを使う。 */
    if (res.status === 304) {
      try { return await store(await fetch(req.url, {cache: "reload"})); }
      catch (err) { return (await cached()) || Response.error(); }
    }
    return store(res);
  });
  const network = fromNetwork();
  e.waitUntil(network.catch(() => {}));
  const timeout = new Promise(r => setTimeout(r, 4000)).then(cached);
  e.respondWith(Promise.race([network, timeout.then(r => r || network)])
    .catch(async () => (await cached()) || Response.error()));
});
