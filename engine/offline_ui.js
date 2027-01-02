/* =============================================================
   offline_ui.js  離線下載的畫面：「離線下載」面板、首頁右下角的更新提示、選單上的紅色星芒
   下載本身在 offline.js
   ============================================================= */
import { G, $, el, tap } from "./core.js";
import * as ui from "./ui.js";
import * as audio from "./audio.js";
import * as off from "./offline.js";
import { decorateRange } from "./deco.js";

const S = off.S, mb = off.mb;
const pctOf = () => (S.total ? Math.min(99, Math.floor(S.done / S.total * 100)) : 0);

/* ---------- 大寶石：未下載＝空的、下載中＝由下往上填滿、可離線遊玩＝打勾、有更新＝循環箭頭 ---------- */
const ICON = { none: "M50 33V60M39 50L50 61L61 50M37 69H63", ok: "M36 51L46 61L65 40", new: "M62 44A13.5 13.5 0 1 0 63.5 54M63 34V45H52" };
ICON.load = ICON.none;
function gemHtml(st, pct) {
  const D = (r) => `M50 ${50 - r}L${50 + r} 50L50 ${50 + r}L${50 - r} 50Z`, top = 14 + 72 * (1 - pct / 100), hw = 36 - Math.abs(50 - top);
  const fill = st === "none" ? "" : st !== "load" ? `<path d="${D(36)}" fill="url(#dzGem)"/>`
    : `<clipPath id="offGemClip"><rect x="0" y="${top}" width="100" height="100"/></clipPath><path d="${D(36)}" fill="url(#dzGem)" clip-path="url(#offGemClip)"/><path d="M${50 - hw} ${top}H${50 + hw}" stroke="#d8ffe8" stroke-width="2"/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${D(49)}" fill="url(#dzBrass)"/><path d="${D(49)}" fill="url(#dzPatMetal)" style="mix-blend-mode:multiply" opacity=".5"/><path d="${D(49)}" fill="none" stroke="#4a3008" stroke-width="1.5"/>
    <path d="${D(39)}" fill="#2a1a0e"/><path d="${D(36)}" fill="#4a3018"/>${fill}<path d="M50 14L32 50L50 86L68 50ZM14 50H86" fill="none" stroke="#fff" stroke-opacity="${st === "none" ? 0.1 : 0.2}"/><path d="${D(36)}" fill="none" stroke="#1a0e06" stroke-width="1.5"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[st]}" stroke="#0c2418" stroke-width="8.5"/><path d="${ICON[st]}" stroke="${st === "none" ? "#d8c098" : "#fff6dc"}" stroke-width="4.5"/></g></svg>`;
}
const SPK = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5H7.5L12 5.5V18.5L7.5 14.5H4Z" fill="currentColor"/><path d="${d}"/></svg>`;
const voiceTag = (v) => el("b.off_vt" + (v ? ".y" : ""), { html: SPK(v ? "M15.5 9Q17.5 12 15.5 15M18.3 6.5Q22 12 18.3 17.5" : "M16 9.5L21 14.5M21 9.5L16 14.5") + (v ? "含語音" : "不含語音") });
// 二選一卡片（含語音／不含語音、全部刪除／只刪語音）。回傳 [元件, 取得選了第幾個]
function choices(list) {
  let cur = 0;
  const box = el("div.off_opt", {}, list.map(([a, b], i) => tap(el("div.o" + (i ? "" : ".on"), { role: "button" }, a, el("small", { text: b })), () => { cur = i; [...box.children].forEach((x, j) => x.classList.toggle("on", j === i)); })));
  return [box, () => cur];
}

/* ---------- 面板 ---------- */
const ERR = { net: "網路中斷了，連上網路後會自動接續。", space: "裝置的空間不足，請清出空間後再繼續。", busy: "網站正在更新，請過幾分鐘再繼續。", store: "裝置的儲存空間沒有回應，請關掉遊戲重開後再繼續。", deny: "這個瀏覽器不允許離線下載。\n如果是無痕模式，請改用一般模式。" };
// iPhone、iPad 的主畫面 App 和 Safari 各存各的：在 Safari 下載，主畫面打開時用不到
const needHomeScreen = () => navigator.standalone === false && navigator.maxTouchPoints > 1;

export function openOffline() {
  const P = ui.panel("離線下載");
  P.root.classList.add("vn_offline");
  P.tabs.remove(); P.foot.remove();
  const gem = el("span.off_gem"), tag = el("span.off_tag"), right = el("div.r");
  P.body.append(el("div.off_main", {}, el("div.gw", {}, gem, tag), right));
  let bar = null, ready = false, gemKey = "", drawn = "";
  const text = (t) => el("div.p", { text: t });
  const btn = (t, fn, on) => tap(el("span" + (on ? ".on" : ""), { text: t }), fn);
  const setGem = (st, pct = 0) => { const k = st + pct; if (k !== gemKey) { gemKey = k; gem.innerHTML = gemHtml(st, pct); } };

  function progress() {
    if (!bar) return;
    const pct = pctOf();
    bar.input.value = pct; bar.input.dispatchEvent(new Event("input"));
    bar.n.textContent = S.total ? `${Math.floor(S.done / 1e6)} / ${mb(S.total)}` : "準備中";
    bar.p.textContent = pct + "%";
    setGem("load", pct);
  }
  function render() {
    // 畫面上看得到的內容沒變就不重畫：重畫的瞬間按下去會沒反應
    const now = JSON.stringify([S.phase, S.err, S.installed, S.need, S.installed ? !S.installed.voice && S.voiceSize : S.size || ready]);
    if (now === drawn) return;
    drawn = now; bar = null;
    const I = S.installed, st = S.phase !== "idle" ? "load" : I ? (S.need ? "new" : "ok") : "none";
    const show = (label, title, ...kids) => {
      tag.className = "off_tag " + st; tag.textContent = label;
      setGem(st, st === "load" ? pctOf() : 0);
      right.replaceChildren(el("div.h", { text: title }), ...kids.filter(Boolean));
    };
    const btns = (...b) => el("div.vn_seg.bt", {}, b);
    if (!off.supported) return show("未下載", "無法離線下載", text("這個瀏覽器不支援離線下載。\n請改用 Safari 或 Chrome 打開遊戲。"));
    if (st === "load") {
      const input = el("input", { type: "range", min: 0, max: 100, value: 0, tabindex: "-1", "aria-label": "下載進度" }), n = el("span"), p = el("span"), run = S.phase === "running";
      bar = { input, n, p };
      show(run ? "下載中" : "已暫停", run ? (I ? "正在更新" : "正在下載") : S.phase === "error" ? "下載中斷" : "已暫停下載",
        el("div.bar", {}, decorateRange(input), el("div.n", {}, n, p)),
        text(run ? "請保持遊戲開啟，可以關閉這一頁繼續玩。\n中斷後會從上次的進度接續。" : ERR[S.err] || "繼續時，會從目前的進度接續。"),
        run ? btns(btn("暫停", off.pause)) : btns(btn("取消", askCancel), btn("繼續", () => off.start(S.voice), true)));
      return progress();
    }
    if (I) {
      const info = el("div.info", {}, voiceTag(I.voice), el("span", { text: S.need ? `需下載 ${mb(S.need)}` : mb(I.bytes) }));
      if (S.need) return show("有更新", "有新內容", info, text("有網路時，已經會玩到新版。\n更新後，沒有網路也能玩到新內容。"), btns(btn("刪除", askRemove), btn("更新", () => off.start(I.voice), true)));
      if (off.needsReload()) return show("可離線遊玩", "已下載新版本", info, text("重新打開遊戲後，就會換成新版本。"), btns(btn("刪除", askRemove), btn("重新打開", () => location.reload(), true)));
      return show("可離線遊玩", "已下載整個遊戲", info, text("沒有網路也能玩。" + (I.voice ? "" : "\n有網路時，仍會播放語音。")),
        btns(btn("刪除", askRemove), I.voice || !S.voiceSize ? null : btn("加語音 " + mb(S.voiceSize), () => off.start(true), true)));
    }
    if (!S.size) return show("未下載", "下載整個遊戲", text(ready ? "暫時讀不到檔案資料，請再試一次。" : "正在確認檔案大小……"), ready ? btns(btn("再試一次", load)) : null);
    const [box, pick] = choices([["含語音", mb(S.size)], ["不含語音", mb(S.size - S.voiceSize)]]);
    show("未下載", "下載整個遊戲", text("下載後，沒有網路也能玩。" + (needHomeScreen() ? "\niPhone、iPad 請先加到主畫面，再從主畫面打開下載。" : "\n建議使用 Wi-Fi。")), box, btns(btn("一鍵下載", () => off.start(pick() === 0), true)));
  }
  async function askCancel() {
    audio.uiSfx("ui_open");
    if (await ui.confirm({ title: "取消下載？", sub: S.installed ? "這次下載的部分會刪除，原來的離線版本還在。" : "已下載的部分會刪除。", ok: "取消下載", cancel: "返回" })) await off.cancel();
  }
  async function askRemove() {
    audio.uiSfx("ui_open");
    const v = S.installed.voice && S.voiceSize, [box, pick] = choices([["全部刪除", mb(S.installed.bytes)], ["只刪語音", mb(S.voiceSize)]]);
    if (await ui.confirm({ title: "刪除離線下載？", sub: "存檔與進度不受影響。", node: v ? box : null, ok: "刪除", cancel: "取消" })) await (v && pick() === 1 ? off.removeVoice() : off.removeAll());
  }
  function load() { ready = false; render(); off.refresh().then(() => { ready = true; if (P.root.isConnected) render(); }); }
  const stop = off.onChange((ev) => {
    if (!P.root.isConnected) return stop();
    if (ev === "progress") progress(); else if (ev === "state") render();
  });
  load();
}

/* ---------- 首頁右下角的提示（版本號上方）：不擋選單，首頁照常動 ---------- */
const DONE_MS = 3000;                                             // 「已是最新版本」顯示多久
let later = false, done = "", doneT = 0, updating = false;         // later：按過「稍後」，這次開遊戲不再提示
const STAR = '<svg class="nb" viewBox="-12 -12 24 24" aria-hidden="true"><circle r="11.5" fill="url(#dzBrass)"/><circle r="9" fill="#a5342c"/><path d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="#ffe9a8"/></svg>';

function card(kind, ...kids) {
  const c = el("div.off_card", { "data-k": kind }, ...kids);
  $("#vn_home").append(c);
  const w = c.offsetWidth, h = c.offsetHeight;
  const oct = (i, k) => `${k + i},${i} ${w - k - i},${i} ${w - i},${k + i} ${w - i},${h - k - i} ${w - k - i},${h - i} ${k + i},${h - i} ${i},${h - k - i} ${i},${k + i}`;
  c.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><polygon points="${oct(0, 12)}" fill="rgba(9,20,26,.86)" stroke="#d9b86a" stroke-width="1.6"/><polygon points="${oct(6, 10)}" fill="none" stroke="#d9b86a" stroke-opacity=".4"/><path d="M${w / 2} -5l5 5-5 5-5-5z" fill="#2fbf78" stroke="#d9b86a"/></svg>`);
}
export function renderHomeCard() {
  const home = $("#vn_home");
  if (!home) return;
  const item = $(".item[data-a=offline]", home), isNew = !!(S.installed && S.need);
  if (isNew !== !!$(".nb", item)) { if (isNew) item.insertAdjacentHTML("beforeend", STAR); else $(".nb", item).remove(); }
  const old = $(".off_card", home);
  const kind = S.phase === "running" ? "load" : done ? "done" : later || !isNew ? "" : S.phase === "error" ? "err" : "ask";
  if (kind === "load" && old?.dataset.k === "load") {              // 只更新數字，不重建
    $(".t", old).textContent = `${updating ? "更新中" : "下載中"}　${pctOf()}%`; $(".pb i", old).style.width = pctOf() + "%";
    return;
  }
  const key = [kind, done, S.need, S.err].join();
  if (old ? old.dataset.key === key : !kind) return;               // 沒變就不重建，免得按下去的瞬間按鈕被換掉
  old?.remove();
  const t = (s, size) => el("div.t", { text: s }, size ? el("small", { text: `（${size}）` }) : null);
  const bs = (yes) => el("div.bs", {}, tap(el("span", { role: "button", text: "稍後" }), () => { later = true; renderHomeCard(); }), tap(el("span.y", { role: "button", text: yes }), () => off.start(S.installed.voice)));
  if (kind === "load") { updating = !!S.installed; card(kind, t(`${updating ? "更新中" : "下載中"}　${pctOf()}%`), el("div.pb", {}, el("i", { style: `width:${pctOf()}%` }))); }
  else if (kind === "done") card(kind, t(done));
  else if (kind === "ask") card(kind, t("更新至最新版本", mb(S.need)), bs("更新"));
  else if (kind === "err") card(kind, t(S.err === "space" ? "空間不足，更新沒有完成" : "更新沒有完成"), bs("再試一次"));
  const now = $(".off_card", home);
  if (now) now.dataset.key = key;
}
off.onChange((ev) => {
  if (ev === "done") {
    done = updating ? "已是最新版本" : "下載完成"; updating = false;
    clearTimeout(doneT);
    doneT = setTimeout(() => {
      done = "";
      // 遊戲開著很久才更新：目前跑的還是舊程式，停在首頁時直接換成新版；正在玩或開著面板就等下次開遊戲
      if (off.needsReload() && $("#vn_home") && !G.root.querySelector(".vn_scr, #vn_confirm")) { location.reload(); return; }
      renderHomeCard();
    }, DONE_MS);
  } else if (ev === "state" && S.phase === "running") updating = !!S.installed;
  renderHomeCard();
});
