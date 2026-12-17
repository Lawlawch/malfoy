/* =============================================================
   backup.js  存檔代碼：匯出／匯入（複製一串文字到別的裝置或瀏覽器）
   代碼＝"DCS1:" ＋ base64（gzip 壓縮的 JSON）
   內容：系統檔 sf（已讀、圖鑑、儲思盆、設定……）＋全部存檔（meta、snap，含自動存檔）
   縮圖不放進代碼（太大），匯入後由 stage.thumbnail() 重新畫
   ============================================================= */
import { sf, saveSf, db } from "./core.js";
import { P } from "./player.js";
import * as stage from "./stage.js";
import { gunzip } from "./inflate.js";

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

// 解碼並檢查。成功回傳 { d }；失敗回傳 { err: 原因 }（不寫入任何東西）
// 只保留 base64 字元（貼上時可能混入零寬空格、換行等看不見的字元）
// 解壓先用瀏覽器內建的 DecompressionStream，失敗或不支援時改用 inflate.js
export async function decodeCode(code) {
  const raw = String(code || "");
  const i = raw.toUpperCase().indexOf(PREFIX);   // iPhone 貼上時可能把開頭改成小寫「dcs1:」，前綴不分大小寫
  if (i < 0) return { err: raw.trim() ? "開頭不是存檔代碼" : "沒有貼上代碼" };
  const b64 = raw.slice(i + PREFIX.length).replace(/[^A-Za-z0-9+/=]/g, "");
  let bytes;
  try { bytes = fromB64(b64); } catch (e) { return { err: "代碼不完整（長度 " + b64.length + "）" }; }
  let text = null;
  try { text = await (await gzip(bytes, "unzip")).text(); } catch (e) {}
  if (text === null) {
    try { text = new TextDecoder().decode(gunzip(bytes)); } catch (e) { return { err: "解壓失敗，代碼可能不完整（長度 " + b64.length + "）" }; }
  }
  let d;
  try { d = JSON.parse(text); } catch (e) { return { err: "內容格式錯誤" }; }
  if (!d || d.v !== VER || typeof d.sf !== "object" || typeof d.meta !== "object" || typeof d.snap !== "object") return { err: "代碼版本不符" };
  return { d };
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
