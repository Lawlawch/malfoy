/* =============================================================
   sw.js  離線遊玩（Service Worker）。只有按過「離線下載」的玩家才會註冊，其他人完全不經過這裡
   下載、更新、刪除在 engine/offline.js；這裡只決定每個檔案要用網路還是用下載好的
   - 每次開遊戲（載入 index.html）決定這一次的模式：連得上＝online，連不上＝offline，中途不換，避免新舊混用
   - online：程式與劇本一律抓新的；圖片、聲音的雜湊沒變就用下載好的（省流量），變了就抓新的
   - offline：全部用下載好的那一版
   這裡卡住，遊戲就打不開：每個會等待的步驟都要有時間上限，出錯時都要有退路
   ============================================================= */
const FILES = "draconia-files", META = "draconia-meta";          // 跟 engine/offline.js 一致
const ROOT = new URL("./", self.location).href;
const TEXT = /\.(html|js|css|txt|webmanifest)$/, JS = /\.js$/;
const SKIP_MS = 120000;                                           // 新版程式抓不齊時，這段時間內重開遊戲直接用下載好的那一版
let weak = false;                                                 // 這次開遊戲有程式檔逾時過：之後少等一點

const within = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
// 有時間上限的連線：逾時就中斷，不然卡住的連線會佔著名額，後面的檔案都跟著等
const timed = (ms, fn) => { const ac = new AbortController(); return within(fn(ac.signal), ms).catch((err) => { ac.abort(); throw err; }); };
/* ---------- META：installed（已下載的版本）、live（網站上的清單）、mode、skip。記憶體留一份，SW 被系統收掉再醒來時讀回 ---------- */
const mem = {};
const metaReq = (n) => ROOT + "__offline/" + n + ".json";
async function readMeta(n) {
  if (!(await caches.has(META))) return null;
  const r = await (await caches.open(META)).match(metaReq(n));
  return r ? r.json() : null;
}
function meta(n) {
  if (!mem[n]) {
    const p = mem[n] = within(readMeta(n), 3000).catch(() => { setTimeout(() => { if (mem[n] === p) delete mem[n]; }, 10000); return null; });   // 儲存空間沒回應：先當作沒有，10 秒後才再試
  }
  return mem[n];
}
// 先改記憶體，再寫進 META（沒有 META＝已經刪除離線下載，不要又建一個出來）
function setMeta(e, n, v) {
  const p = mem[n] = Promise.resolve(v);
  e.waitUntil(p.then(async (x) => { if (await caches.has(META)) await (await caches.open(META)).put(metaReq(n), new Response(JSON.stringify(x))); }).catch(() => {}));
}
async function saved(path, I) {
  const h = I && I.files[path];
  if (!h) return undefined;
  return within(caches.open(FILES).then((c) => c.match(ROOT + path + "?h=" + h[0])), 5000).catch(() => undefined);
}
// 抓程式與劇本：整個收完才算數（只收到一半就停住也會逾時）。標成 no-store，不讓瀏覽器自己留著：
// 不然剛玩過新版、接著斷線重開時，會拿到新版程式配舊版檔案
async function pull(req, opt) {
  const r = await fetch(req, opt);
  if (!r.ok || r.redirected) return r;
  return new Response(await r.arrayBuffer(), { headers: { "Content-Type": r.headers.get("content-type") || "text/plain", "Cache-Control": "no-store" } });
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
// 下載完、刪除後：丟掉記憶體裡的舊清單，再回覆（頁面等到回覆才清掉舊檔）
self.addEventListener("message", (e) => {
  if (e.data !== "refresh") return;
  delete mem.installed; delete mem.live;
  if (e.ports[0]) e.ports[0].postMessage("ok");
});

self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || !r.url.startsWith(ROOT) || r.headers.has("range")) return;
  const path = decodeURIComponent(u.origin + u.pathname).slice(ROOT.length) || "index.html";
  if (u.searchParams.has("dl") || path === "offline.json" || path === "sw.js") return;   // 下載與檢查更新：直接走網路
  if (r.mode === "navigate") { if (path === "index.html") e.respondWith(open(e, r)); return; }
  e.respondWith(serve(e, path, r));
});

// 開遊戲：決定這一次的模式
async function open(e, r) {
  weak = false;
  const I = await meta("installed"), old = await saved("index.html", I);
  if (!old) { setMeta(e, "mode", "online"); return fetch(r); }
  if (self.navigator.onLine !== false && !((await meta("skip")) > Date.now())) {
    try {
      const res = await timed(5000, (signal) => pull(ROOT, { cache: "no-cache", signal }));
      if (res.ok && !res.redirected) {                              // 轉址＝公共 Wi-Fi 的登入頁
        setMeta(e, "mode", "online");
        setMeta(e, "live", timed(5000, (signal) => fetch(ROOT + "offline.json?t=" + Date.now(), { cache: "no-store", signal }).then((x) => (x.ok ? x.json() : null))).catch(() => null));
        return res;
      }
    } catch (err) {}
  }
  setMeta(e, "mode", "offline");
  return old;
}

async function serve(e, path, r) {
  const I = await meta("installed");
  if (!I) return fetch(r);
  const h = I.files[path];
  if ((await meta("mode")) === "offline") {
    const c = await saved(path, I);
    if (c) return c;
    if (self.navigator.onLine === false) return Response.error();    // 例：沒下載語音。馬上回覆，不讓遊戲等
    return timed(5000, (signal) => fetch(r, { signal })).catch(() => Response.error());
  }
  const text = TEXT.test(path), L = await meta("live"), n = L && L.files[path], same = !!(h && n && n[0] === h[0]);
  if (!text && h && (same || !L)) { const c = await saved(path, I); if (c) return c; }   // 清單抓不到＝網路不好，圖片先用下載好的
  try {
    const res = await timed(text ? (weak ? 1500 : 6000) : h ? 8000 : 10000, (signal) => (text ? pull(r, { cache: "no-cache", signal }) : fetch(r, { signal })));
    if (res.ok) return res;
    return (await saved(path, I)) || res;
  } catch (err) {
    // 抓不到：用下載好的頂著。程式檔例外：舊的配新的會開不起來，寧可讓載入畫面提示重新載入，重開時整套用下載好的那一版
    if (text) weak = true;
    if (JS.test(path) && !same) { setMeta(e, "skip", Date.now() + SKIP_MS); if (L) return Response.error(); }
    return (await saved(path, I)) || Response.error();
  }
}
