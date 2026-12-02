/* =============================================================
   main.js  開機：建立畫面、套用縮放與橫直向、預載字體、顯示首頁
   ============================================================= */
import { G, $, el, fit, fontPx, DEBUG } from "./core.js";
import { initStage } from "./stage.js";
import { initUI } from "./ui.js";
import { showHome } from "./screens.js";
import "./player.js";
import { initDeco } from "./deco.js";
import { preloadUiSfx, prefetchBgm } from "./audio.js";

const root = G.root = el("div#game");
document.body.append(root);
initStage(root);
initUI(root);
initDeco();                                        // 面板按鈕、章節格、存檔格的造型（自動套用）
const setFont = () => root.style.setProperty("--fs", fontPx() + "px");
G.onResize.unshift(setFont);

window.addEventListener("resize", fit);
window.addEventListener("orientationchange", () => setTimeout(fit, 150));
fit();
setFont();

// 字體：開機先預載劇本與介面用字所在的分片，出字時不會換字型閃一下
async function fonts() {
  if (!document.fonts) return;
  const pre = (window.VN_PRELOAD || "") + "，。「」？！…— ";
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('400 24px "VN Serif"', pre),
        document.fonts.load('700 24px "VN Serif"', pre)
      ]),
      new Promise((r) => setTimeout(r, 6000))       // 網路很慢時最多等 6 秒
    ]);
  } catch (e) {}
  document.fonts.addEventListener?.("loadingdone", () => G.onResize.forEach((fn) => { try { fn(); } catch (e) {} }));
}

// v1.3.7：載入畫面同時把首頁與面板一開始就用得到的小檔案載好、解碼好（最多等 4 秒，沒好就先進首頁，其餘在背景繼續）
function essentials() {
  const o = G.land ? "" : "_p";
  const imgs = ["parchment", "tex_fiber", "tex_grain", "tex_mottle", "tex_speck", "tex_paper", "tex_lite", "tex_metal", "seal0", "seal1", "seal2", "seal3", "scr/card" + o]
    .map((n) => "./assets/ui/" + n + ".webp").concat("./assets/ui/quill.png?v=2",
      ...[G.land ? "home_bg_land" : "home_bg_port", "draconia_home", "draconia_home_half", "draconia_home_blink", "title_frame"].map((n) => "./assets/ui/home/" + n + ".webp"));
  const one = (u) => new Promise((r) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().then(r, r) : r()); im.onerror = r; im.src = u; });
  return Promise.all([...imgs.map(one), preloadUiSfx()]);
}
prefetchBgm("title");                                  // 標題曲：一開始就下載，但不讓載入畫面等它（2.3 MB）
await Promise.all([fonts(), Promise.race([essentials().catch(() => {}), new Promise((r) => setTimeout(r, 4000))])]);
showHome();
const boot = $("#vn_boot");
if (boot) { boot.classList.add("hide"); setTimeout(() => boot.remove(), 600); }
if (DEBUG) console.log("測試模式：圖鑑可全部解鎖、主控台顯示數值");
