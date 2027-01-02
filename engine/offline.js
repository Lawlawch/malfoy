/* =============================================================
   offline.js  離線下載：下載、更新、暫停、刪除（畫面在 screens.js，離線時怎麼給檔案在 /sw.js）
   - offline.json（tools/make_offline_list.mjs 產生）列出全部檔案的雜湊與大小
   - 檔案存在 Cache Storage，鑰匙是「路徑?h=雜湊」：新舊兩版可以並存，全部下載完才一次換成新版，
     所以更新到一半斷線或暫停，離線時仍是完整的舊版；已下載的部分下次接著用
   - META 裡的 installed＝目前能離線玩的那一版（清單＋有沒有語音）、job＝沒做完的下載
   ============================================================= */
import { VERSION } from "./core.js";

const FILES = "draconia-files", META = "draconia-meta";          // 跟 sw.js 一致
const ROOT = new URL("./", document.baseURI).href;
const isVoice = (f) => f.startsWith("assets/voice/");
const keyOf = (f, h) => ROOT + f + "?h=" + h;
const metaKey = (n) => ROOT + "__offline/" + n + ".json";
const PARALLEL = 6, RETRY = [1000, 2000, 4000, 8000];

export const supported = !!(window.isSecureContext && navigator.serviceWorker && window.caches && window.crypto?.subtle);
// phase：idle 沒在下載｜running 下載中｜paused 暫停（或上次沒下載完）｜error 中斷（err：net 網路、space 空間不足、busy 網站正在更新）
// installed：{ version, voice, bytes }；need：要更新的位元組（0＝最新）；size／voiceSize：全部檔案與語音的大小
export const S = { phase: "idle", err: "", voice: true, done: 0, total: 0, installed: null, need: 0, size: 0, voiceSize: 0 };
const subs = new Set();
export function onChange(fn) { subs.add(fn); return () => subs.delete(fn); }   // fn(事件)："state" 狀態改變、"progress" 進度、"done" 下載完成
const emit = (ev) => [...subs].forEach((fn) => { try { fn(ev); } catch (e) { console.warn(e); } });

let inst = null, list = null, ctl = null;                         // 已安裝的清單、網站上的清單、正在下載的中止開關

async function readMeta(n) {
  if (!(await caches.has(META))) return null;                     // 沒下載過的人不要留下空的快取
  const r = await (await caches.open(META)).match(metaKey(n));
  return r ? r.json() : null;
}
const writeMeta = async (n, v) => (await caches.open(META)).put(metaKey(n), new Response(JSON.stringify(v)));
const dropMeta = async (n) => { if (await caches.has(META)) await (await caches.open(META)).delete(metaKey(n)); };
const sum = (fs) => fs.reduce((a, [, v]) => a + v[1], 0);
const wanted = (L, voice) => Object.entries(L.files).filter(([f]) => voice || !isVoice(f));

async function fetchList() {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 10000);
  try {
    const r = await fetch("./offline.json?t=" + Date.now(), { cache: "no-store", signal: ac.signal });
    if (!r.ok) throw new Error(r.status);
    list = await r.json();
    S.size = sum(wanted(list, true)); S.voiceSize = S.size - sum(wanted(list, false));
    return list;
  } finally { clearTimeout(t); }
}
// 還要下載哪些：已安裝且沒變的不算；之前下載到一半的算「已完成」
async function plan(L, voice) {
  const fresh = wanted(L, voice).filter(([f, [h]]) => !(inst && inst.files[f] && inst.files[f][0] === h && (inst.voice || !isVoice(f))));
  if (!fresh.length) return { todo: [], total: 0, done: 0 };
  const have = (await caches.has(FILES)) ? new Set((await (await caches.open(FILES)).keys()).map((r) => r.url)) : new Set();
  const todo = fresh.filter(([f, [h]]) => !have.has(keyOf(f, h))), total = sum(fresh);
  return { todo, total, done: total - sum(todo) };
}
function setInstalled(v) {
  inst = v;
  S.installed = v ? { version: v.version, voice: v.voice, bytes: sum(wanted(v, v.voice)) } : null;
}

// 讀出目前狀態，並向網站確認有沒有更新（連不上就略過）。打開面板時呼叫
let loading = null;
export function refresh() {
  if (!supported || S.phase === "running") return Promise.resolve();
  return (loading = loading || (async () => {
    try {
      setInstalled(await readMeta("installed"));
      if (inst && !navigator.serviceWorker.controller) registerSw().catch(() => {});   // 瀏覽器清掉了 sw.js：補註冊
      const job = await readMeta("job");
      if (job && S.phase === "idle") { S.phase = "paused"; S.voice = job.voice; S.done = job.done || 0; S.total = job.total || 0; }
      await fetchList().catch(() => null);
      if (S.phase === "running") return;                          // 等清單的期間玩家已經按了下載
      if (list && S.phase !== "idle") { const p = await plan(list, S.voice); S.done = p.done; S.total = p.total; }
      if (list && inst) { const p = await plan(list, inst.voice); S.need = p.total - p.done; }
    } catch (e) { console.warn("離線下載", e); }
  })().finally(() => { loading = null; emit("state"); }));
}

// 首頁用：下載過（或下載到一半）的人才去確認更新，其他人不多花流量
export async function check() { if (supported && await caches.has(META).catch(() => false)) await refresh(); }

async function hash(buf) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", buf));
  return Array.from(d.subarray(0, 8), (b) => b.toString(16).padStart(2, "0")).join("");
}
const fail = (code) => Object.assign(new Error(code), { why: code });
const wait = (ms, sig) => new Promise((r) => { const t = setTimeout(r, ms); sig.addEventListener("abort", () => { clearTimeout(t); r(); }, { once: true }); });

async function getOne(cache, [f, [h, size]], sig) {
  for (let i = 0; ; i++) {
    if (sig.aborted) throw fail("stop");
    let stale = false;
    try {
      const r = await fetch(`${ROOT}${f}?dl=${h}`, { cache: "no-store", signal: sig });
      if (r.ok) {
        const buf = await r.arrayBuffer();
        if (buf.byteLength === size && (await hash(buf)) === h) {
          const head = { "Content-Type": r.headers.get("content-type") || "application/octet-stream", "Content-Length": String(size) };
          try { await cache.put(keyOf(f, h), new Response(buf, { headers: head })); return; }
          catch (e) { throw fail("space"); }
        }
        stale = true;                                              // 內容跟清單對不上：網站剛好在更新
      } else stale = r.status === 404;
    } catch (e) { if (e.why) throw e; if (sig.aborted) throw fail("stop"); }
    if (stale && i) throw fail("busy");
    if (i >= RETRY.length) throw fail("net");
    await wait(RETRY[i], sig);
  }
}

// 下載、更新、繼續、加語音都是這一個：把「目前網站上的版本（含或不含語音）」補齊
export async function start(voice) {
  if (!supported || S.phase === "running") return;
  ctl = new AbortController();
  const sig = ctl.signal;
  Object.assign(S, { phase: "running", err: "", voice: !!voice });
  emit("state"); stayAwake();
  let last = 0;
  const saveJob = () => writeMeta("job", { voice: S.voice, done: S.done, total: S.total });
  try {
    try { navigator.storage?.persist?.().catch(() => {}); } catch (e) {}   // 請瀏覽器不要自動清掉
    for (let round = 0; ; round++) {
      let L; try { L = await fetchList(); } catch (e) { throw fail("net"); }
      const p = await plan(L, S.voice);
      if (sig.aborted) throw fail("stop");
      S.done = p.done; S.total = p.total; emit("progress");
      const est = await navigator.storage?.estimate?.().catch(() => null);
      if (est && est.quota && est.quota - est.usage < (p.total - p.done) * 1.05) throw fail("space");
      await saveJob();
      const cache = await caches.open(FILES), q = p.todo.slice();
      let err = null;
      await Promise.all(Array.from({ length: PARALLEL }, async () => {
        while (q.length && !err && !sig.aborted) {
          const it = q.shift();
          try { await getOne(cache, it, sig); } catch (e) { err = err || e; return; }
          S.done += it[1][1];
          const now = performance.now();
          if (now - last > 200) { last = now; emit("progress"); }
        }
      }));
      if (sig.aborted) throw fail("stop");
      if (!err) { await commit(L); break; }
      if (err.why !== "busy" || round >= 2) throw err;
      await wait(3000, sig);                                       // busy：等一下，重抓清單再補一次
    }
    S.phase = "idle"; S.need = 0;
    emit("state"); emit("done");
  } catch (e) {
    const why = e.why || (e.name === "QuotaExceededError" ? "space" : "net");
    S.phase = why === "stop" ? "paused" : "error"; S.err = why;
    if (!e.why) console.warn("離線下載", e);
    await saveJob().catch(() => {});
    emit("state");
  }
  awake?.release?.().catch(() => {}); awake = null;
}
export function pause() { ctl?.abort(); }
// 下載時不讓手機自動鎖定螢幕（鎖定後 iOS 會停掉下載；不支援的瀏覽器略過）
let awake = null;
async function stayAwake() { try { awake = await navigator.wakeLock?.request("screen"); } catch (e) {} if (S.phase !== "running") { awake?.release?.().catch(() => {}); awake = null; } }
const registerSw = () => navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });

// 全部下載好了：換成新版，通知 sw.js，再清掉用不到的舊檔
async function commit(L) {
  await registerSw();
  const v = { version: L.version, voice: S.voice, files: L.files };
  await writeMeta("live", L);
  await writeMeta("installed", v);
  setInstalled(v);
  await dropMeta("job");
  await tellSw();
  await sweep();
}
function tellSw() {
  const c = navigator.serviceWorker.controller;
  if (!c) return Promise.resolve();
  return new Promise((res) => { const ch = new MessageChannel(); ch.port1.onmessage = res; setTimeout(res, 1500); c.postMessage("refresh", [ch.port2]); });
}
async function sweep() {
  const keep = new Set(wanted(inst, inst.voice).map(([f, [h]]) => keyOf(f, h))), cache = await caches.open(FILES);
  for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
}

// 取消沒做完的下載：丟掉已下載的部分；更新到一半的話，原來那一版還在
export async function cancel() {
  if (!inst) return removeAll();
  await dropMeta("job"); S.phase = "idle"; S.err = "";
  await sweep(); await refresh();
}
export async function removeVoice() {
  if (!inst || S.phase === "running") return;
  const v = { ...inst, voice: false };
  await writeMeta("installed", v); setInstalled(v);
  await dropMeta("job"); S.phase = "idle"; S.voice = false;
  await tellSw(); await sweep();
  await refresh();
}
export async function removeAll() {
  if (S.phase === "running") return;
  await caches.delete(META); await caches.delete(FILES);
  await tellSw();
  const reg = await navigator.serviceWorker.getRegistration("./").catch(() => null);
  if (reg) await reg.unregister();
  setInstalled(null);
  Object.assign(S, { phase: "idle", err: "", voice: true, done: 0, total: 0, need: 0 });
  await refresh();
}
// 網路中斷而停下的下載：恢復連線或回到前景時自動接續（玩家自己按暫停的不算）
function resume() {
  if (S.phase === "running" && !document.hidden) stayAwake();      // 切到別的 App 時螢幕鎖定保護會失效，回來再要一次
  if (S.phase === "error" && S.err === "net" && navigator.onLine !== false && !document.hidden) start(S.voice);
}
window.addEventListener("online", resume);
document.addEventListener("visibilitychange", resume);
// 更新後，正在跑的程式還是舊版（例：離線開遊戲後才連上網路更新）：下次開遊戲才生效
export const needsReload = () => !!(S.installed && S.installed.version !== VERSION);
// 大小顯示：1 MB 以上取整數，以下取一位小數（最少 0.1）
export const mb = (n) => (n >= 1e6 ? Math.round(n / 1e6) : Math.max(0.1, Math.round(n / 1e5) / 10)) + " MB";
