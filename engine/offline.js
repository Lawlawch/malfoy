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
export const WAIT = { store: 8000, stall: 30000 };                // 時間上限：讀寫儲存空間、下載時多久沒收到資料算停住（測試會改短）

export const supported = !!(window.isSecureContext && navigator.serviceWorker && window.caches && window.crypto?.subtle);
// phase：idle 沒在下載｜running 下載中｜paused 暫停（或上次沒下載完）｜error 中斷（err：net 網路、space 空間不足、busy 網站正在更新、store 儲存空間沒回應、deny 瀏覽器不允許）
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
// 儲存空間偶爾會沒回應（iPhone 切到背景再回來）：超過時間就當作失敗，不讓畫面一直等
const within = (p, ms = WAIT.store) => { let t; return Promise.race([p, new Promise((_, rej) => { t = setTimeout(() => rej(new Error("timeout")), ms); })]).finally(() => clearTimeout(t)); };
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
const stored = async () => new Set((await caches.has(FILES)) ? (await (await caches.open(FILES)).keys()).map((r) => r.url) : []);
// 還要下載哪些：已安裝、沒變而且檔案還在的不算；之前下載到一半的算「已完成」。檔案被系統清掉的會算進來補下載
async function plan(L, voice) {
  const have = await within(stored(), 20000);
  const fresh = wanted(L, voice).filter(([f, [h]]) => !(have.has(keyOf(f, h)) && inst && inst.files[f] && inst.files[f][0] === h && (inst.voice || !isVoice(f))));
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
      setInstalled(await within(readMeta("installed")));
      if (inst && !navigator.serviceWorker.controller) registerSw().catch(() => {});   // 瀏覽器清掉了 sw.js：補註冊
      const job = await within(readMeta("job"));
      if (job && S.phase === "idle") { S.phase = "paused"; S.voice = job.voice; S.done = job.done || 0; S.total = job.total || 0; }
      await fetchList().catch(() => null);
      if (S.phase === "running") return;                          // 等清單的期間玩家已經按了下載
      if (list && S.phase !== "idle") { const p = await plan(list, S.voice); S.done = p.done; S.total = p.total; }
      if (list && inst) { const p = await plan(list, inst.voice); S.need = p.total - p.done; }
      if (list) checkedAt = Date.now();
    } catch (e) { console.warn("離線下載", e); }
  })().finally(() => { loading = null; emit("state"); }));
}

// 首頁用：下載過（或下載到一半）的人才去確認更新，其他人不多花流量；10 分鐘內回首頁不再查
let checkedAt = 0;
export async function check() { if (supported && Date.now() - checkedAt > 600000 && await within(caches.has(META)).catch(() => false)) await refresh(); }

async function hash(buf) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", buf));
  return Array.from(d.subarray(0, 8), (b) => b.toString(16).padStart(2, "0")).join("");
}
const fail = (code) => Object.assign(new Error(code), { why: code });
const wait = (ms, sig) => new Promise((r) => { const t = setTimeout(r, ms); sig.addEventListener("abort", () => { clearTimeout(t); r(); }, { once: true }); });

// 抓一個檔案。onBytes(收到的位元組)：讓進度連續；超過 WAIT.stall 沒收到任何資料就放棄這次
async function download(url, sig, onBytes) {
  const ac = new AbortController(), stop = () => ac.abort();
  sig.addEventListener("abort", stop, { once: true });
  let t, hung = false;
  const alive = () => { clearTimeout(t); t = setTimeout(() => { hung = true; stop(); }, WAIT.stall); };
  try {
    alive();
    const r = await fetch(url, { cache: "no-store", signal: ac.signal });
    if (!r.ok || !r.body?.getReader) return { ok: r.ok, status: r.status, type: r.headers.get("content-type"), buf: r.ok ? await r.arrayBuffer() : null };
    const rd = r.body.getReader(), parts = [];
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); onBytes(value.length); alive(); }
    return { ok: true, status: r.status, type: r.headers.get("content-type"), buf: await new Blob(parts).arrayBuffer() };
  } catch (e) { throw hung ? fail("stall") : e; }
  finally { clearTimeout(t); sig.removeEventListener("abort", stop); }
}
async function getOne(cache, [f, [h, size]], sig, add) {
  for (let i = 0; ; i++) {
    if (sig.aborted) throw fail("stop");
    let stale = false, got = 0;
    try {
      const r = await download(`${ROOT}${f}?dl=${h}`, sig, (n) => { got += n; add(n); });
      if (r.ok && r.buf.byteLength === size && (await hash(r.buf)) === h) {
        const head = { "Content-Type": r.type || "application/octet-stream", "Content-Length": String(size) };
        try { await within(cache.put(keyOf(f, h), new Response(r.buf, { headers: head })), 30000); }
        catch (e) { throw fail(e.message === "timeout" ? "store" : "space"); }
        add(size - got); return;
      }
      stale = r.ok || r.status === 404;                             // 內容跟清單對不上：網站剛好在更新
    } catch (e) {
      add(-got); got = 0;
      if (sig.aborted) throw fail("stop");
      if (e.why && e.why !== "stall") throw e;
      if (e.why && i) throw fail("net");                           // 停住兩次就不再等
    }
    add(-got);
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
  const saveJob = () => within(writeMeta("job", { voice: S.voice, done: S.done, total: S.total }));
  const add = (n) => { S.done += n; const now = performance.now(); if (now - last > 200) { last = now; emit("progress"); } };
  try {
    // 先註冊 sw.js 再下載：不能用的環境（例：無痕模式）一開始就知道，不會白白下載
    try { await within(registerSw(), 15000); } catch (e) { throw fail(e.name === "SecurityError" || e.name === "NotSupportedError" || e.name === "InvalidStateError" ? "deny" : "net"); }
    try { navigator.storage?.persist?.().catch(() => {}); } catch (e) {}   // 請瀏覽器不要自動清掉
    for (let round = 0; ; round++) {
      let L; try { L = await fetchList(); } catch (e) { throw fail("net"); }
      const p = await plan(L, S.voice);
      if (sig.aborted) throw fail("stop");
      S.done = p.done; S.total = p.total; emit("progress");
      const est = await within(navigator.storage?.estimate?.() || Promise.resolve(null), 3000).catch(() => null);
      if (est && est.quota && est.quota - est.usage < (p.total - p.done) * 1.05) throw fail("space");
      await saveJob();
      const cache = await within(caches.open(FILES)), q = p.todo.slice();
      let err = null;
      await Promise.all(Array.from({ length: PARALLEL }, async () => {
        while (q.length && !err && !sig.aborted) {
          const it = q.shift();
          try { await getOne(cache, it, sig, add); } catch (e) { err = err || e; return; }
        }
      }));
      if (sig.aborted) throw fail("stop");
      if (!err && !(await plan(L, S.voice)).todo.length) { await commit(L); break; }   // 換版前再確認一次檔案真的都在
      err = err || fail(round ? "store" : "busy");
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
async function stayAwake() { if (awake && !awake.released) return; try { awake = await navigator.wakeLock?.request("screen"); } catch (e) {} if (S.phase !== "running") { awake?.release?.().catch(() => {}); awake = null; } }
// 已經註冊好的直接用：不必為了更新內容再等一次註冊
async function registerSw() {
  const old = await navigator.serviceWorker.getRegistration("./");
  return old?.active ? old : navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
}

// 全部下載好了：換成新版，通知 sw.js，再清掉用不到的舊檔
async function commit(L) {
  const v = { version: L.version, voice: S.voice, files: L.files };
  await within(writeMeta("live", L));
  await within(writeMeta("installed", v));
  setInstalled(v);
  await attempt(async () => { await dropMeta("job"); await tellSw(); await sweep(); });   // 收尾沒做完也不影響新版，下次更新會再清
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

// 以下三個：儲存空間沒回應或出錯時也要走到 refresh()，畫面才會回到實際狀態
const attempt = (fn) => within(fn(), 30000).catch((e) => console.warn("離線下載", e));
// 取消沒做完的下載：丟掉已下載的部分；更新到一半的話，原來那一版還在
export async function cancel() {
  if (S.phase === "running") return;
  if (!inst) return removeAll();
  await attempt(async () => { await dropMeta("job"); await sweep(); });
  S.phase = "idle"; S.err = "";
  await refresh();
}
export async function removeVoice() {
  if (!inst || S.phase === "running") return;
  await attempt(async () => {
    const v = { ...inst, voice: false };
    await writeMeta("installed", v); setInstalled(v);
    await dropMeta("job");
    await tellSw(); await sweep();
  });
  Object.assign(S, { phase: "idle", err: "", voice: false });
  await refresh();
}
export async function removeAll() {
  if (S.phase === "running") return;
  await attempt(async () => {
    await caches.delete(META); await caches.delete(FILES);
    await tellSw();
    await (await navigator.serviceWorker.getRegistration("./"))?.unregister();
  });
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
