/* =============================================================
   audio.js  背景音樂、效果音、語音
   檔案：assets/bgm/<名稱>.mp3、assets/sound/<名稱>.mp3、assets/voice/<名稱>.mp3
         介面音效：assets/sound/ui_*.wav（很短，mp3 開頭會多一小段空白，所以用 WAV）
   手機瀏覽器（尤其 iOS）要等使用者點過畫面才能出聲，所以第一次點擊時解鎖，
   之前排定的背景音樂會在解鎖後自動開始。
   效果音（介面音效、劇本 @se）用 Web Audio：解碼一次後快取，播放時 BufferSource → Gain → 喇叭。
   用 new Audio() 播很短的音，手機或藍牙耳機剛開始輸出時會漸強，把聲音吃掉；Web Audio 沒有這個問題。
   背景音樂（v1.2.5 起）也用 Web Audio：iOS 不會把它當成「正在播放」的媒體放進控制中心，
   而且淡入淡出用 GainNode，iPhone 上也能真的漸弱（<audio> 的音量在 iOS 不能調）。
   每首整首解碼放進記憶體，只快取最近 3 首；不支援 Web Audio 的瀏覽器退回 new Audio()。
   語音（v1.4.5 起）也用 Web Audio：iPhone 上 new Audio() 每句都要等下載與媒體播放器啟動，約慢 0.45 秒才出聲。
   改成播到某句時先預載後面幾句語音並解碼，輪到時直接從記憶體播；只快取最近 8 句。
   ============================================================= */
import { cfg, DEBUG } from "./core.js";

let bgm = null, bgmName = "", bgmVol = 100, unlocked = false;
const url = (dir, name, ext = "mp3") => `./assets/${dir}/${name}.${ext}`;

/* ---------- Web Audio：效果音 ---------- */
let ctx = null;
const bufs = new Map(), loading = new Map();
const UI_SFX = ["ui_click", "ui_choice", "ui_open", "ui_close", "ui_page", "ui_save", "ui_slide", "ui_chapter"];
function getCtx() {
  if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) { try { ctx = new C(); } catch (e) { ctx = null; } } }
  return ctx;
}
function load(path) {
  if (bufs.has(path)) return Promise.resolve(bufs.get(path));
  if (loading.has(path)) return loading.get(path);
  const c = getCtx();
  if (!c) return Promise.resolve(null);
  const p = fetch(path).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then((ab) => new Promise((res, rej) => { const q = c.decodeAudioData(ab, res, rej); if (q && q.then) q.then(res, rej); }))   // 舊版 Safari 只有回呼寫法
    .then((b) => { bufs.set(path, b); loading.delete(path); return b; })
    .catch(() => { loading.delete(path); return null; });
  loading.set(path, p);
  return p;
}
function playBuf(path, vol) {
  const c = getCtx();
  if (!c || vol <= 0) return;
  if (c.state !== "running") c.resume().catch(() => {});
  const go = (b) => {
    if (!b) return;
    const src = c.createBufferSource(), g = c.createGain();
    src.buffer = b; g.gain.value = vol;
    src.connect(g); g.connect(c.destination);
    src.start(0);
  };
  const b = bufs.get(path);
  if (b) go(b); else load(path).then(go);      // 第一次播放：解碼完再播，之後直接用快取
}

function unlock() {
  const c = getCtx();
  if (c && c.state !== "running") c.resume().catch(() => {});   // iOS：每次使用者操作時都試著喚醒（切到背景回來會再被暫停）
  if (unlocked) return;
  unlocked = true;
  UI_SFX.forEach((n) => load(url("sound", n, "wav")));               // 預載介面音效
  if (bgmName && bgm && bgm.play) bgm.play().catch(() => {});   // 只有退回 <audio> 時才需要；Web Audio 在 resume 後自動出聲
}
for (const ev of ["pointerdown", "touchend", "keydown", "click"]) window.addEventListener(ev, unlock, { capture: true });
// iOS 切到其他 App 再回來：AudioContext 會變成 "interrupted"／"suspended"，回到前景時主動喚醒（不行的話下一次點擊再喚醒）
// v1.3.6：鎖定螢幕再打開後，iOS 的 AudioContext 常常顯示 running 卻沒有任何輸出，resume 救不回來。
// 所以離開前景超過 1 秒再回來時，直接關掉舊的 AudioContext、建一個新的，並重新播放當下的背景音樂。
let hiddenAt = 0;
function rebuild() {
  const old = ctx, name = bgmName, vol = bgmVol;
  if (!old) return;
  stopVoice();                                                    // 舊的 AudioContext 關掉後語音不會再回報「播完」，不停掉的話自動播放會一直等
  for (const [k, v] of [...voiceBufs]) if (v && v.then) voiceBufs.delete(k);   // 還在用舊的解碼的也丟掉
  ctx = null; bufs.clear(); loading.clear(); bgmBufs.clear(); bgmTok++;
  bgm = null; bgmName = "";
  try { old.close(); } catch (e) {}
  const c = getCtx();
  if (c && c.state !== "running") c.resume().catch(() => {});   // 不在使用者操作中可能失敗；下一次點擊時 unlock() 會再喚醒
  if (unlocked) UI_SFX.forEach((n) => load(url("sound", n, "wav")));
  if (name) playBgm(name, 600, vol);
}
function wake() {
  if (document.hidden) { if (!hiddenAt) hiddenAt = Date.now(); return; }
  const away = hiddenAt ? Date.now() - hiddenAt : 0;
  hiddenAt = 0;
  if (!ctx || !unlocked) return;
  if (away > 1000) rebuild();
  else if (ctx.state !== "running") ctx.resume().catch(() => {});
}
document.addEventListener("visibilitychange", wake);
window.addEventListener("pagehide", () => { if (!hiddenAt) hiddenAt = Date.now(); });
window.addEventListener("pageshow", wake);
window.addEventListener("focus", wake);

/* ---------- 介面音效 ----------
   一次點擊只播一個聲音：同一個事件裡先收集，最後只播優先順序最高的那個。
   ui_choice ＞ ui_save ＞ ui_open／ui_close／ui_page ＞ ui_click */
const PRI = { ui_choice: 4, ui_save: 3, ui_open: 2, ui_close: 2, ui_page: 2, ui_click: 1 };
let pend = null, pendT = 0;
export function uiSfx(name) {
  if (!PRI[name]) return;
  if (!pend || PRI[name] > PRI[pend]) pend = name;
  if (!pendT) pendT = setTimeout(flushUi, 0);
}
// 取消這次點擊已收集的聲音（例：存檔要等寫入成功才出聲，點擊當下不出聲）
export function uiCancel() { pend = null; }
// 不經點擊收集、直接播放的介面音效：拉條（拖動中最多每 70 毫秒一聲）、章節入場
let slideT = 0;
export function uiSlide() { const now = performance.now(); if (now - slideT < 70 || !unlocked) return; slideT = now; playBuf(url("sound", "ui_slide", "wav"), Math.min(1, cfg().se / 100) * 0.7); }
export function uiChapter() { if (DEBUG) (window.VN_SFX = window.VN_SFX || []).push("ui_chapter"); if (unlocked) playBuf(url("sound", "ui_chapter", "wav"), Math.min(1, cfg().se / 100)); }
// 開關面板時立即播放已收集的介面音效，不等面板畫完（否則畫面卡住時聲音也跟著晚出來）
export function uiFlushNow() { if (pendT) { clearTimeout(pendT); flushUi(); } }
function flushUi() {
  const n = pend; pend = null; pendT = 0;
  if (DEBUG && n) (window.VN_SFX = window.VN_SFX || []).push(n);   // 測試用：記錄播放了哪個介面音效
  if (n && unlocked) playBuf(url("sound", n, "wav"), Math.min(1, cfg().se / 100));
}
// 其他所有按鈕：ui_click。掛在 document 的捕獲階段：
// 被 ui.js「剛推進劇情 0.35 秒內」擋掉的點擊（在 window 捕獲階段就停止）不會走到這裡
const CLICKABLE = "#vn_toolbar button, #vn_home .item, .vn_cf_btn, .vn_slot, .vn_slot .del, .vn_tab, .vn_pg_btn, .vn_year_arrow, .vn_close_btn, .vn_seg > span, .se_btn, .vn_cg_item, #vn_cgview, .vn_ch_row, .vn_opt, button, [role=button]";
document.addEventListener("click", (e) => {
  const t = e.target && e.target.closest && e.target.closest(CLICKABLE);
  if (!t) return;
  if (t.closest(".off, [aria-disabled=true], .locked, .blank, .vn_debug")) return;   // 停用的按鈕不出聲
  uiSfx("ui_click");
}, true);

// 每個音軌各自一個計時器：換曲時舊曲淡出、新曲淡入同時進行，互不打斷
// （v1.2.0 以前共用一個計時器，新曲淡入會把舊曲的淡出取消，舊曲停不下來、跟新曲疊在一起播）
function fadeTo(a, target, ms, done) {
  clearInterval(a._ft);
  if (!ms) { a.volume = target; if (done) done(); return; }
  const start = a.volume, t0 = performance.now();
  a._ft = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    a.volume = Math.max(0, Math.min(1, start + (target - start) * k));
    if (k >= 1) { clearInterval(a._ft); if (done) done(); }
  }, 40);
}
const masterBgm = () => (cfg().bgm / 100) * (bgmVol / 100);

// name = "" 代表停止
const BGM_FADE = 1000;   // 背景音樂預設淡出、淡入 1 秒；只有劇本明寫 fade= 時才用別的長度
const bgmBufs = new Map(), BGM_KEEP = 2;   // 背景音樂解碼後很大（平均 31MB／首），只留目前這首和預載的下一首，避免 iPhone 記憶體不足把網頁關掉
const BGM_RETRY = [3000, 10000, 30000];    // 下載失敗：隔幾秒再試（還在播這首的時候）
let bgmTok = 0;
function loadBgm(name) {
  const path = url("bgm", name);
  if (bgmBufs.has(path)) { const b = bgmBufs.get(path); bgmBufs.delete(path); bgmBufs.set(path, b); return b; }   // 移到最新
  const p = fetch(path).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then((ab) => new Promise((res, rej) => { const q = ctx.decodeAudioData(ab, res, rej); if (q && q.then) q.then(res, rej); }))
    .catch(() => null);
  bgmBufs.set(path, p);
  p.then((b) => { if (!b) bgmBufs.delete(path); });
  while (bgmBufs.size > BGM_KEEP) bgmBufs.delete(bgmBufs.keys().next().value);
  return p;
}
function rampGain(g, target, ms) {
  const t = ctx.currentTime;
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(g.gain.value, t);
  if (ms > 0) g.gain.linearRampToValueAtTime(target, t + ms / 1000); else g.gain.setValueAtTime(target, t);
}
export function playBgm(name, fade = BGM_FADE, vol = 100, retry = 0) {
  if (name === bgmName && bgm && !bgm.failed) return;
  const c = getCtx();
  if (!c) return playBgmTag(name, fade, vol);
  const old = bgm;
  if (old) { rampGain(old.gain, 0, fade); const s0 = old.src; setTimeout(() => { try { s0 && s0.stop(); } catch (e) {} old.gain.disconnect(); }, fade + 50); }
  bgmName = name; bgmVol = vol; bgm = null;
  const tok = ++bgmTok;
  if (!name) return;
  const g = c.createGain(); g.gain.value = 0; g.connect(c.destination);
  const cur = { gain: g, src: null };
  bgm = cur;
  Promise.resolve(loadBgm(name)).then((buf) => {
    if (tok !== bgmTok) { g.disconnect(); return; }
    if (!buf) { cur.failed = true; if (retry < BGM_RETRY.length) setTimeout(() => { if (tok === bgmTok) playBgm(name, fade, vol, retry + 1); }, BGM_RETRY[retry]); return; }
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(g);
    src.start(0); cur.src = src;
    rampGain(g, masterBgm(), fade);
  });
}
// 不支援 Web Audio 時的舊做法
function playBgmTag(name, fade, vol) {
  const old = bgm;
  if (old) fadeTo(old, 0, fade, () => old.pause());
  bgmName = name; bgmVol = vol; bgm = null;
  if (!name) return;
  const a = new Audio(url("bgm", name));
  a.loop = true; a.volume = 0;
  bgm = a;
  if (unlocked) a.play().catch(() => {});
  setTimeout(() => fadeTo(a, masterBgm(), fade), 0);
}
// 預先下載、解碼背景音樂（不播放）：開機時的標題曲、劇情中的下一首
export function prefetchBgm(name) { if (name && getCtx()) loadBgm(name); }
// 預先下載、解碼介面音效與劇情效果音（AudioContext 還沒被點擊喚醒也能解碼）
export function preloadUiSfx() { return getCtx() ? Promise.all(UI_SFX.map((n) => load(url("sound", n, "wav")))) : Promise.resolve(); }
export function preloadSe(names) { if (getCtx()) names.forEach((n) => load(url("sound", n))); }
export function currentBgm() { return bgmName; }
export function stopAll() { playBgm(""); stopVoice(); }

let voice = null, voiceTok = 0;
const voiceBufs = new Map(), VOICE_KEEP = 8;   // 語音解碼後約 1 MB／句，只留最近幾句
function loadVoice(name) {
  const path = url("voice", name);
  if (voiceBufs.has(path)) { const b = voiceBufs.get(path); voiceBufs.delete(path); voiceBufs.set(path, b); return b; }   // 移到最新
  const p = fetch(path).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then((ab) => new Promise((res, rej) => { const q = ctx.decodeAudioData(ab, res, rej); if (q && q.then) q.then(res, rej); }))
    .catch(() => null);
  voiceBufs.set(path, p);
  p.then((b) => { if (!b) voiceBufs.delete(path); else if (voiceBufs.get(path) === p) voiceBufs.set(path, b); });
  while (voiceBufs.size > VOICE_KEEP) voiceBufs.delete(voiceBufs.keys().next().value);
  return p;
}
// 預先下載、解碼接下來幾句語音（不播放）
export function prefetchVoice(names) { if (getCtx()) names.forEach((n) => loadVoice(n)); }
export function stopVoice() {
  voiceTok++;
  if (!voice) return;
  if (voice.pause) voice.pause();
  else { voice.done = true; try { voice.src && voice.src.stop(); } catch (e) {} voice.gain.disconnect(); }
  voice = null;
}
// 自動模式用：語音還在唸（或還在載入）就先不換句
// 加上時間上限：下載停住（8 秒）或手機把聲音暫停時，不會收到「播完」的通知，自動播放不能一直等
export function voicePlaying() {
  if (!voice) return false;
  if (voice.pause) return !voice.paused && !voice.ended;
  if (voice.done) return false;
  return performance.now() - voice.t0 < (voice.len ? voice.len * 1000 + 1500 : 8000);
}
export function playSe(name, vol = 100) {
  if (!unlocked) return;
  const v = Math.min(1, (cfg().se / 100) * (vol / 100));
  if (getCtx()) { playBuf(url("sound", name), v); return; }
  const a = new Audio(url("sound", name));    // 不支援 Web Audio 的瀏覽器
  a.volume = v;
  a.play().catch(() => {});
}
export function playVoice(name, vol = 100) {
  stopVoice();
  if (!unlocked) return;
  const v = Math.min(1, (cfg().voice / 100) * (vol / 100));
  const c = getCtx();
  if (!c) {                                    // 不支援 Web Audio 的瀏覽器
    voice = new Audio(url("voice", name));
    voice.volume = v;
    voice.play().catch(() => {});
    return;
  }
  if (c.state !== "running") c.resume().catch(() => {});
  const g = c.createGain(); g.gain.value = v; g.connect(c.destination);
  const cur = { gain: g, src: null, done: false, t0: performance.now(), len: 0 };   // t0：開始載入或開始播的時間；len：語音長度（秒）
  voice = cur;
  const tok = voiceTok;
  const go = (b) => {
    if (tok !== voiceTok || !b) { if (tok === voiceTok) { cur.done = true; g.disconnect(); } return; }
    const src = c.createBufferSource(); src.buffer = b; src.connect(g);
    src.onended = () => { cur.done = true; };
    src.start(0); cur.src = src; cur.t0 = performance.now(); cur.len = b.duration;
  };
  const b = loadVoice(name);
  if (b && !b.then) go(b); else b.then(go);   // 已預載：馬上播；沒預載：下載、解碼完再播
}
// 設定畫面調音量時立即套用
export function applyVolumes() { if (!bgm) return; if (bgm.gain) rampGain(bgm.gain, masterBgm(), 0); else { clearInterval(bgm._ft); bgm.volume = masterBgm(); } }
