/* =============================================================
   backup.js  存檔代碼：匯出／匯入（複製一串文字到別的裝置或瀏覽器）
   代碼＝"DCS1:" ＋ base64（gzip 壓縮的 JSON）
   內容：系統檔 sf（已讀、圖鑑、儲思盆、設定……）＋全部存檔（meta、snap，含自動存檔）
   縮圖不放進代碼（太大），匯入後由 stage.thumbnail() 重新畫
   ============================================================= */
import { sf, saveSf, db } from "./core.js";
import { P } from "./player.js";
import * as stage from "./stage.js";

const PREFIX = "DCS1:", VER = 1;

async function gzip(text, mode) {
  const cs = mode === "zip" ? new CompressionStream("gzip") : new DecompressionStream("gzip");
  return new Response(new Blob([text]).stream().pipeThrough(cs));
}
const toB64 = (buf) => { let s = ""; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const fromB64 = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

export async function exportCode() {
  const meta = await db.all("meta"), snap = await db.all("snap");
  for (const k in meta) { const m = meta[k] = { ...meta[k] }; delete m.thumb; delete m.tw; delete m.th; }
  const json = JSON.stringify({ v: VER, sf, meta, snap });
  const buf = await (await gzip(json, "zip")).arrayBuffer();
  return PREFIX + toB64(buf);
}

// 解碼並檢查；壞掉的代碼回傳 null（不寫入任何東西）
export async function decodeCode(code) {
  try {
    const s = String(code || "").replace(/\s+/g, "");
    if (!s.startsWith(PREFIX)) return null;
    const res = await gzip(fromB64(s.slice(PREFIX.length)), "unzip");
    const d = JSON.parse(await res.text());
    if (!d || d.v !== VER || typeof d.sf !== "object" || typeof d.meta !== "object" || typeof d.snap !== "object") return null;
    return d;
  } catch (e) { return null; }
}

// 取代目前的系統檔與全部存檔，之後由呼叫端重新載入頁面
export async function applyBackup(d) {
  P.autoPending = false;                                   // 重新載入時不要把目前的自動存檔寫回去
  for (const store of ["meta", "snap"]) for (const k of Object.keys(await db.all(store))) await db.del(store, k);
  for (const k in d.snap) await db.put("snap", k, d.snap[k]);
  for (const k in d.meta) {
    const m = d.meta[k];
    if (d.snap[k] && d.snap[k].stage) { try { const th = await stage.thumbnail(d.snap[k].stage); if (th) { m.thumb = th.url; m.tw = th.w; m.th = th.h; } } catch (e) {} }
    await db.put("meta", k, m);
  }
  for (const k of Object.keys(sf)) delete sf[k];           // sf 是共用物件：原地換內容，離開頁面時存回的就是匯入的版本
  Object.assign(sf, d.sf);
  saveSf();
}
