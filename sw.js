/* =============================================================
   sw.js  離線遊玩（Service Worker）。只有按過「離線下載」的玩家才會註冊，其他人完全不經過這裡
   下載、更新、刪除在 engine/offline.js；這裡只決定每個檔案要用網路還是用下載好的
   - 每次開遊戲（載入 index.html）決定這一次的模式：連得上＝online，連不上＝offline，中途不換，避免新舊混用
   - online：程式與劇本一律抓新的；圖片、聲音的雜湊沒變就用下載好的（省流量），變了就抓新的
   - offline：全部用下載好的那一版
   ============================================================= */
const FILES = "draconia-files", META = "draconia-meta";          // 跟 engine/offline.js 一致
const ROOT = new URL("./", self.location).href;
const TEXT = /\.(html|js|css|txt|webmanifest)$/;
let inst = null, live = null, mode = null;                         // 記憶體裡的副本；SW 被系統收掉再醒來時從 META 讀回

const metaReq = (n) => ROOT + "__offline/" + n + ".json";
async function readMeta(n) { try { if (!(await caches.has(META))) return null; const r = await (await caches.open(META)).match(metaReq(n)); return r ? await r.json() : null; } catch (e) { return null; } }
async function writeMeta(n, v) { try { await (await caches.open(META)).put(metaReq(n), new Response(JSON.stringify(v))); } catch (e) {} }
const getInst = () => (inst = inst || readMeta("installed"));
const getLive = () => (live = live || readMeta("live"));
const getMode = () => (mode = mode || readMeta("mode").then((m) => m || "online"));
const within = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
async function saved(path, I) {
  const h = I && I.files[path];
  return h ? (await caches.open(FILES)).match(ROOT + path + "?h=" + h[0]) : undefined;
}

// 程式與劇本不讓瀏覽器自己留著：不然剛玩過新版、接著斷線重開時，會拿到新版程式配舊版檔案
function fresh(res) {
  const h = new Headers(res.headers);
  h.set("Cache-Control", "no-store");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
// 下載完、刪除後：丟掉記憶體裡的舊清單，再回覆（頁面等到回覆才清掉舊檔）
self.addEventListener("message", (e) => {
  if (e.data !== "refresh") return;
  inst = live = null;
  if (e.ports[0]) e.ports[0].postMessage("ok");
});

self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || !r.url.startsWith(ROOT) || r.headers.has("range")) return;
  const path = decodeURIComponent(u.origin + u.pathname).slice(ROOT.length) || "index.html";
  if (u.searchParams.has("dl") || path === "offline.json" || path === "sw.js") return;   // 下載與檢查更新：直接走網路
  if (r.mode === "navigate") { if (path === "index.html") e.respondWith(open(e, r)); return; }
  e.respondWith(serve(path, r));
});

// 開遊戲：決定這一次的模式
async function open(e, r) {
  const I = await getInst();
  if (!I) return fetch(r);
  try {
    if (self.navigator.onLine === false) throw new Error("offline");
    const res = await within(fetch(ROOT, { cache: "no-cache" }), 5000);
    if (!res.ok || res.redirected) throw new Error(res.status);     // 轉址＝公共 Wi-Fi 的登入頁
    mode = Promise.resolve("online");
    live = fetch(ROOT + "offline.json?t=" + Date.now(), { cache: "no-store" }).then((x) => (x.ok ? x.json() : null)).catch(() => null);
    const l = live;
    e.waitUntil(Promise.all([writeMeta("mode", "online"), l.then((v) => writeMeta("live", v))]));
    return res;
  } catch (err) {
    const c = await saved("index.html", I);
    if (!c) return fetch(r);
    mode = Promise.resolve("offline");
    e.waitUntil(writeMeta("mode", "offline"));
    return c;
  }
}

async function serve(path, r) {
  const I = await getInst();
  if (!I) return fetch(r);
  if ((await getMode()) === "offline") {
    const c = await saved(path, I);
    if (c) return c;
    if (self.navigator.onLine === false) return Response.error();    // 例：沒下載語音。馬上回覆，不讓遊戲等
    return within(fetch(r), 5000).catch(() => Response.error());
  }
  const text = TEXT.test(path), h = I.files[path];
  if (!text && h) {
    const L = await within(getLive(), 4000).catch(() => null), n = L && L.files[path];
    if (n && n[0] === h[0]) { const c = await saved(path, I); if (c) return c; }
  }
  try {
    const res = await within(text ? fetch(new Request(r, { cache: "no-cache" })) : fetch(r), text ? 8000 : 20000);
    if (res.ok) return text ? fresh(res) : res;
    return (await saved(path, I)) || res;
  } catch (err) {
    return (await saved(path, I)) || Response.error();               // 玩到一半斷線：先用下載好的舊版頂著
  }
}
