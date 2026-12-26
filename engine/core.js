/* =============================================================
   core.js  共用：版面常數、畫面縮放、系統變數（sf）、IndexedDB、小工具
   ============================================================= */
import * as story from "../story/story.js";

export const SAVE_FORMAT = 1;                     // 存檔資料結構的版本：只有結構改了才升（不同的無法讀取）
// 版本號：首頁右下角顯示。每次推送與 README 標題同步
export const VERSION = "v1.8.3";
export const DEBUG = /[?&]debug=1(&|$)/.test(location.search || "");
export { story };

/* ---------- 版面：橫向 1280×720、直向 720×1280（遊戲內邏輯像素）---------- */
export const LAYOUT = {
  // 立繪：以下數字都是「立繪上方 3:4 那一段」（頭頂到腰）的高度與底邊。長立繪（9:16）頭部位置大小不變，多出來的下半身往下延伸
  //   （藏在對話框後面或超出畫面）；舊的 3:4 立繪照樣能用。換算見 stage.js charaPos。
  //   chara_h = 1 倍時的高度，chara_bottom = 3:4 段的底邊（橫向 640，雙臂露在對話框上方）
  //   chara_k = 1／2／3 人同框時的縮小比例，chara_x = 各人的中心位置（畫面寬度的比例）
  //   chara_trio（只有直向）：3 人改用三角排，中間那人站後排；k 縮小比例、x 中心、bottom 各人 3:4 段的底邊
  land: { w: 1280, h: 720, font: 28, chara_h: 620, chara_bottom: 640, chara_k: [1, 1, 0.9], chara_x: [[0.5], [0.33, 0.67], [0.22, 0.5, 0.78]], sel: 28 },
  port: { w: 720, h: 1280, font: 36, chara_h: 860, chara_bottom: 1000, chara_k: [1, 0.72, 0.55], chara_x: [[0.5], [0.3, 0.7], [0.2, 0.5, 0.8]], sel: 36,
          chara_trio: { k: 0.744, x: [0.25, 0.5, 0.75], bottom: [1066, 806, 1066] } }   // 前排兩人長立繪剛好貼到畫面底緣，後排頭部夾在兩人之間
};
export const G = {
  land: true,
  L: LAYOUT.land,
  root: null,                                     // #game
  onResize: []                                    // 轉向／縮放後要呼叫的函式
};

export function $(sel, root) { return (root || document).querySelector(sel); }
export function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
// el("div.cls#id", {attr}, children...)
export function el(spec, attrs, ...kids) {
  const m = /^(\w+)?((?:[.#][\w-]+)*)$/.exec(spec);
  const e = document.createElement(m[1] || "div");
  (m[2].match(/[.#][\w-]+/g) || []).forEach((t) => (t[0] === "." ? e.classList.add(t.slice(1)) : (e.id = t.slice(1))));
  if (attrs) for (const k in attrs) {
    if (k === "text") e.textContent = attrs[k];
    else if (k === "html") e.innerHTML = attrs[k];
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
    else if (attrs[k] !== undefined && attrs[k] !== null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
  }
  kids.flat().forEach((k) => k != null && e.append(k));
  return e;
}
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const clone = (o) => JSON.parse(JSON.stringify(o));
export function esc(s) { return String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

// 按鈕：用原生 click（滑鼠、觸控都可靠；引擎沒有攔截觸控，所以不需要額外處理）
export function tap(e, fn) { e.addEventListener("click", (ev) => { ev.stopPropagation(); fn(ev); }); return e; }

/* ---------- 畫面縮放與橫直向 ---------- */
export function fit() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const land = vw >= vh;
  const changed = land !== G.land || !G.root.classList.contains(land ? "land" : "port");
  G.land = land; G.L = land ? LAYOUT.land : LAYOUT.port;
  const { w, h } = G.L;
  const s = Math.min(vw / w, vh / h);
  G.scale = s;
  Object.assign(G.root.style, { width: w + "px", height: h + "px", transform: `translate(${(vw - w * s) / 2}px, ${(vh - h * s) / 2}px) scale(${s})` });
  G.root.classList.toggle("land", land);
  G.root.classList.toggle("port", !land);
  if (changed) G.onResize.forEach((fn) => { try { fn(); } catch (e) { console.warn(e); } });
}

/* ---------- 系統變數 sf：跨存檔共用（已讀、解鎖、設定、儲思盆進度）---------- */
const SF_KEY = "malfoy_sf";
export let sf = {};
try { sf = JSON.parse(localStorage.getItem(SF_KEY)) || {}; } catch (e) { sf = {}; }
let warnedStorage = false;
export function storageWarn() {
  if (warnedStorage) return;
  warnedStorage = true;
  import("./ui.js").then((u) => u.toast("瀏覽器儲存空間無法寫入，進度可能無法保存"));
}
export function saveSf() {
  try { localStorage.setItem(SF_KEY, JSON.stringify(sf)); } catch (e) { console.warn("saveSf", e); storageWarn(); }
}

/* ---------- IndexedDB（存檔用，容量比 localStorage 大；不能用時退回 localStorage）----------
   iPhone 上資料庫偶爾會一直不回應，或切到背景回來後連線已斷。所以：
   - 開啟最多等 OPEN_MS，每次讀寫最多等 TX_MS，不會讓畫面一直等下去
   - 連線斷了就重開一次再試，還是不行才退回 localStorage
   - 資料庫之後恢復時，把退回期間存在 localStorage 的存檔搬回去 */
export const db = (() => {
  const LS = "malfoy_db_", OPEN_MS = 4000, TX_MS = 5000;
  const lsKey = (store, key) => LS + store + "_" + key;
  let h = null, failed = false, waiting = null;
  const drop = () => { try { h && h.close(); } catch (e) {} h = null; waiting = null; };
  function open() {
    if (h || failed) return Promise.resolve(h);
    if (waiting) return waiting;
    waiting = new Promise((res) => {
      const fail = () => { if (h) return; failed = true; console.warn("IndexedDB 無法使用，改用 localStorage"); res(null); };
      const timer = setTimeout(fail, OPEN_MS);
      try {
        const rq = indexedDB.open("malfoy_vn", 1);
        rq.onupgradeneeded = () => { rq.result.createObjectStore("meta"); rq.result.createObjectStore("snap"); };
        rq.onsuccess = async () => {                    // 逾時之後才成功也接受：之後改回資料庫
          clearTimeout(timer);
          const d = rq.result;
          d.onclose = () => { if (h === d) drop(); };
          d.onversionchange = () => { d.close(); if (h === d) drop(); };
          try { await fromLocal(d); } catch (e) { console.warn("搬回存檔", e); }
          h = d; failed = false; res(h);
        };
        rq.onerror = rq.onblocked = () => { clearTimeout(timer); fail(); };
      } catch (e) { clearTimeout(timer); fail(); }
    });
    return waiting;
  }
  // 在資料庫上做一件事；連線斷了或沒回應就重開再試一次。回傳 { ok, v }；ok=false 代表資料庫不能用
  async function use(job) {
    for (let i = 0; i < 2; i++) {
      const d = await open();
      if (!d) return { ok: false };
      try {
        const v = await new Promise((res, rej) => { const t = setTimeout(() => rej(new Error("逾時")), TX_MS); job(d, (x) => { clearTimeout(t); res(x); }); });
        return { ok: true, v };
      } catch (e) { console.warn("IndexedDB", e); if (h === d) drop(); }
    }
    failed = true;                                      // 重開也沒用：這次開啟網頁期間改用 localStorage，下次開啟時再搬回資料庫
    return { ok: false };
  }
  const putJob = (store, key, val) => (d, done) => {
    const tx = d.transaction(store, "readwrite");
    tx.objectStore(store).put(val, key);
    tx.oncomplete = () => done(true);
    tx.onerror = tx.onabort = () => done(false);
  };
  function localKeys(pre) { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(pre)) out.push(k); } } catch (e) {} return out; }
  // 把退回期間存在 localStorage 的存檔搬回資料庫；兩份都寫成功才刪掉 localStorage 那份，中途有任何失敗就停，下次再搬。
  // 手動存檔格：退回期間讀不到資料庫裡的存檔，玩家看到的是空格。那一格其實已有存檔時，改放到下一個空格，兩份都留著
  const SLOT_N = 18;                                    // 手動存檔 3 頁 × 6 格（screens.js）
  async function fromLocal(d) {
    const ask = (job) => new Promise((res) => { setTimeout(() => res(undefined), TX_MS); try { job(d, res); } catch (e) { res(undefined); } });
    const has = (id) => ask((d, done) => { const rq = d.transaction("snap").objectStore("snap").count(id); rq.onsuccess = () => done(rq.result > 0); rq.onerror = () => done(undefined); });
    const ids = [...new Set(["snap", "meta"].flatMap((s) => localKeys(LS + s + "_").map((k) => k.slice((LS + s + "_").length))))];
    for (const id of ids) {
      let to = id;
      if (/^m\d+$/.test(id)) {
        let used = await has(id);
        for (let n = 1; used && n <= SLOT_N; n++) if (!ids.includes("m" + n)) { used = await has("m" + n); to = "m" + n; }
        if (used === undefined) return;
        if (used) continue;                             // 18 格全滿：先留在 localStorage，有空格時再搬
      }
      for (const store of ["snap", "meta"]) {
        const raw = localStorage.getItem(lsKey(store, id));
        if (raw && !(await ask(putJob(store, to, JSON.parse(raw))))) return;
      }
      for (const store of ["snap", "meta"]) localStorage.removeItem(lsKey(store, id));
    }
  }
  return {
    async put(store, key, val) {
      const r = await use(putJob(store, key, val));
      if (r.ok) { if (!r.v) storageWarn(); return r.v; }
      try { localStorage.setItem(lsKey(store, key), JSON.stringify(val)); return true; } catch (e) { storageWarn(); return false; }
    },
    async get(store, key) {
      const r = await use((d, done) => { const rq = d.transaction(store).objectStore(store).get(key); rq.onsuccess = () => done(rq.result ?? null); rq.onerror = () => done(null); });
      if (r.ok) return r.v;
      try { return JSON.parse(localStorage.getItem(lsKey(store, key))); } catch (e) { return null; }
    },
    async all(store) {
      const r = await use((d, done) => {
        const out = {}, rq = d.transaction(store).objectStore(store).openCursor();
        rq.onsuccess = () => { const c = rq.result; if (c) { out[c.key] = c.value; c.continue(); } else done(out); };
        rq.onerror = () => done(out);
      });
      if (r.ok) return r.v;
      const out = {}, pre = LS + store + "_";
      for (const k of localKeys(pre)) try { out[k.slice(pre.length)] = JSON.parse(localStorage.getItem(k)); } catch (e) {}
      return out;
    },
    async del(store, key) {
      const r = await use((d, done) => { const tx = d.transaction(store, "readwrite"); tx.objectStore(store).delete(key); tx.oncomplete = () => done(true); tx.onerror = tx.onabort = () => done(false); });
      if (r.ok) return r.v;
      try { localStorage.removeItem(lsKey(store, key)); } catch (e) {}
      return true;
    }
  };
})();

/* ---------- 設定 ---------- */
export const TEXT_SPEED = [60, 35, 15];           // 每個字的毫秒數：慢、普通、快
export const AUTO_SPEED = [2600, 1300, 700];      // 自動播放：每句停留的基本毫秒數（另加每字 30 毫秒）
export const FONT_SCALE = [0.9, 1, 1.2];
export const CFG_DEF = { text: 1, auto: 1, font: 1, skipRead: 1, bgm: 60, voice: 80, se: 80 };   // v1.6.5：依實測響度調整（語音約 -19、背景音樂約 -22、效果音約 -21 LUFS）
export function cfg() {
  sf.cfg = sf.cfg || {};
  for (const k in CFG_DEF) if (sf.cfg[k] === undefined) sf.cfg[k] = CFG_DEF[k];
  sf.cfg.font = 1;                                  // 字體大小設定已移除：一律標準大小
  for (const k of ["text", "auto"]) if (!(sf.cfg[k] >= 0 && sf.cfg[k] < TEXT_SPEED.length)) sf.cfg[k] = TEXT_SPEED.length - 1;   // 舊設定的「極快」改為「快」
  return sf.cfg;
}
export function fontPx() { return Math.round(G.L.font * FONT_SCALE[cfg().font]); }

/* ---------- 章節與角色 ---------- */
export const chapterById = (id) => story.chapters.find((c) => c.id === id) || null;
// 角色目前的服裝：記在數值 f.outfit_<角色>（跟著存檔、場景起點、章節起點一起保存）；沒設過就用 story.js 的預設。
// 沒有 outfits 的角色回傳 null（立繪直接放在 assets/chara/<角色>/<表情>.webp）
export function outfitOf(f, id) {
  const ch = story.characters[id];
  if (!ch || !ch.outfits) return null;
  const o = f && f["outfit_" + id];
  return ch.outfits.includes(o) ? o : (ch.outfit || ch.outfits[0]);
}
const CN_D = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
// 中文數字 0～99：十一、二十、二十三……（章號、年級用）
export const NUM_CN = Array.from({ length: 100 }, (_, n) => n < 10 ? CN_D[n] : (n < 20 ? "" : CN_D[Math.floor(n / 10)]) + "十" + CN_D[n % 10]);
export function chapterLabel(c) { return `${story.years[c.year - 1] || ""}．第${NUM_CN[c.n] || c.n}章`; }
// 對話紀錄的頭像。角色設了 avatar: false（哈利）或不在角色表／說話者表裡：回傳 null，頭像留空
export function avatarUrl(key) {
  const ch = story.characters[key];
  if (ch) return ch.avatar === false ? null : `./assets/avatar/${key}.webp`;
  const file = story.speakers[key];
  return file ? `./assets/avatar/${file}.webp` : null;
}

/* ---------- 已讀記錄（逐句）：用「章節＋句子文字」算短代碼，劇本改動後只有改過的句子變回未讀 ---------- */
import { hash } from "./parser.js";
const readCache = {};
let readDirty = 0;
export function readMark(ch, text) {
  sf.read = sf.read || {};
  const key = hash(ch + "|" + text.replace(/\s+/g, " ").trim());
  const str = sf.read[ch] || "";
  let c = readCache[ch];
  if (!c || c.str !== str) { c = readCache[ch] = { str, set: new Set(str ? str.split(",") : []) }; }
  if (c.set.has(key)) return true;
  c.set.add(key);
  c.str = sf.read[ch] = str ? str + "," + key : key;
  if (++readDirty >= 15) { readDirty = 0; saveSf(); }
  return false;
}
