/* =============================================================
   screens.js  首頁、存檔／讀檔、儲思盆、圖鑑、設定、過渡畫面、章節完結、年級結算
   ============================================================= */
import { G, $, el, tap, sf, saveSf, db, cfg, CFG_DEF, fontPx, story, chapterById, chapterLabel, NUM_CN, DEBUG, VERSION } from "./core.js";
import * as ui from "./ui.js";
import * as audio from "./audio.js";
import * as backup from "./backup.js";
import * as offline from "./offline.js";
import { openOffline, renderHomeCard } from "./offline_ui.js";
import { sealHtml, LOCK_HTML, decorateRange, cardFrameHtml, CARD_STAR, cardRuleHtml, cardMotes } from "./deco.js";
import { P, hooks, preloadChapter, preloadContinue, startChapter, hasContinue, doContinue, makeSave, loadSnap, saveStatus, quitToTitle, setAuto, setSkip, toggleHide, stopAutoSkip, syncTools, rewindTarget, rewind } from "./player.js";

/* =============================================================
   首頁
   ============================================================= */
const HOME = "./assets/ui/home/";
const homeBgName = () => (G.land ? "home_bg_land" : "home_bg_port");
let homeTimers = [], homeOff = null;
const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
["draconia_home", "draconia_home_half", "draconia_home_blink", "title_frame"].forEach((n) => { const i = new Image(); i.src = HOME + n + ".webp"; });   // 預載：避免眨眼閃白（背景圖只載當前方向，由 essentials / showHome 處理）

// 眨眼：半閉 → 閉 → 半閉 → 原圖，各約 50ms；每 4–7 秒一次，偶爾連眨兩下（面板開著時跳過，不觸發底層重繪）
function blinkLoop(ch) {
  const set = (e) => { if (!G.root.querySelector(".vn_scr, #vn_confirm")) ch.dataset.e = e; };
  const once = (t0) => [[0, "1"], [50, "2"], [100, "1"], [150, "0"]].forEach(([d, e]) => homeTimers.push(setTimeout(() => set(e), t0 + d)));
  const next = () => homeTimers.push(setTimeout(() => { once(0); if (Math.random() < 0.25) once(260); next(); }, 4000 + Math.random() * 3000));
  next();
}
function leaves(n) {
  const frag = [];
  for (let i = 0; i < n; i++) {
    const s = 0.6 + Math.random() * 0.8;
    frag.push(el("i.leaf", { style: `left:${5 + Math.random() * 90}%;--dx:${(Math.random() * 2 - 1) * 60}px;scale:${s};animation-duration:${14 + Math.random() * 12}s,${1.5 + Math.random() * 2}s;animation-delay:${-Math.random() * 26}s,${-Math.random() * 3}s` }));
  }
  return frag;
}
export function showHome(panelName) {
  hideHome();
  audio.playBgm("title");   // 標題、儲思盆、圖鑑、設定都在首頁上開，主題曲持續播；第一次點擊畫面後才有聲音（瀏覽器限制）
  ui.closeOverlays();
  $("#vn_end")?.remove();
  const items = [];
  if (hasContinue()) items.push(["continue", "繼續"]);
  items.push(["new", "新遊戲"], ["load", "讀檔"], ["chapters", "儲思盆"], ["gallery", "圖鑑"], ["offline", "離線下載"], ["config", "設定"]);
  const menu = el("div.menu");
  items.forEach(([a, label]) => menu.append(tap(el("div.item", { "data-a": a, text: label }), () => homeAction(a))));
  const img = (n, c) => el("img" + (c ? "." + c : ""), { src: HOME + n + ".webp", alt: "", draggable: "false" });
  const still = reduceMotion();
  const bgImg = img(homeBgName(), "bg");
  const ch = el("div.hch", { "data-e": "0" }, img("draconia_home", "e0"), img("draconia_home_half", "e1"), img("draconia_home_blink", "e2"), still ? null : el("div.shine"));
  const lv = still ? [] : leaves(8);
  const h = el("div#vn_home", {},
    el("div.hl.hbg", {}, bgImg),
    ...lv.slice(0, 3),                                                 // 立繪後方的光葉
    ch,
    el("div.hl.hvig"),
    ...lv.slice(3),                                                    // 立繪前方的光葉
    el("div.ttl", {}, el("div.fr", {}, img("title_frame"), el("div.t1", { text: "鉑金色的馬份" })), el("div.sub", { text: "DRACONIA'S STORY" })),
    menu,
    el("div.hver", {}, tap(el("span.hcr", { role: "button", text: "鳴謝" }), () => openPanel("credits")), el("span", { text: VERSION })));
  G.root.append(h);
  renderHomeCard();
  blinkLoop(ch);
  // 轉向時才切換另一張首頁背景，避免開機同時把橫直兩張大圖都解碼進記憶體
  const onResize = () => {
    if (!h.isConnected) { setTimeout(() => { const i = G.onResize.indexOf(onResize); if (i >= 0) G.onResize.splice(i, 1); }, 0); return; }
    const nextSrc = HOME + homeBgName() + ".webp";
    if (!bgImg.getAttribute("src").endsWith(nextSrc.slice(1))) bgImg.src = nextSrc;
  };
  G.onResize.push(onResize);
  homeOff = () => { const i = G.onResize.indexOf(onResize); if (i >= 0) G.onResize.splice(i, 1); };
  // 首頁停穩後才做單一目標精準預載（自動存檔的那一章＋當下背景，或第一章），不與秒開儲思盆搶資源
  homeTimers.push(setTimeout(() => { if (!G.root.querySelector(".vn_scr, #vn_confirm")) preloadContinue(); offline.check(); }, 800));   // 順便確認離線下載有沒有更新（沒下載過的不會連線）
  preloadUi();
  if (panelName) openPanel(panelName);
}
// 高優先度介面圖補載：只補目前方向會馬上用到的章名卡與面板紙紋（不強制 decode 全套結算／終結／反方向大圖，也不全載 12 章劇本與 14 個音效）
let uiPreloaded = false;
function preloadUi() {
  if (uiPreloaded) return; uiPreloaded = true;
  const port = !G.land;
  const list = ["parchment", "tex_paper", "tex_lite", "tex_metal", "tex_mottle", "tex_grain", "scr/card" + (port ? "_p" : ""), "quill.png?v=2", "seal0", "seal1", "seal2", "seal3"]
    .map((n) => "./assets/ui/" + (/\.png/.test(n) ? n : n + ".webp"));
  const go = () => list.forEach((u, i) => setTimeout(() => { const im = new Image(); im.decoding = "async"; im.src = u; }, i * 120));
  setTimeout(() => (window.requestIdleCallback || ((f) => f()))(go), 800);
}
export function hideHome() {
  homeTimers.forEach(clearTimeout); homeTimers = [];
  homeOff?.(); homeOff = null;
  $("#vn_home")?.remove();
}

async function homeAction(a) {
  if (a === "continue") { await doContinue(); return; }
  if (a === "new") {
    if (hasContinue() && !(await ui.confirm({ title: "開始新遊戲？", sub: "目前的自動存檔會被取代。手動存檔不受影響。", ok: "開始", cancel: "取消" }))) return;
    startChapter(story.chapters[0].id, { fresh: true });   // 首頁由 startChapter 在章名畫面蓋滿後才移除
    return;
  }
  openPanel(a);
}

export function openPanel(name) {
  $("#vn_boot")?.remove();   // 秒開面板時立即清掉仍在淡出的開機畫面，避免三層全螢幕疊加
  stopAutoSkip();
  ({ save: () => openSaveLoad("save"), load: () => openSaveLoad("load"), chapters: openChapters, gallery: openGallery, offline: openOffline, config: openConfig, credits: openCredits })[name]?.();
}

/* =============================================================
   存檔／讀檔：3 頁 × 6 格
   ============================================================= */
function tabs(S, names, active, onPick) {
  S.tabs.innerHTML = "";
  names.forEach((t, i) => S.tabs.append(tap(el("span.vn_tab" + (i === active ? ".on" : ""), { text: t }), () => { if (i === active) { audio.uiCancel(); return; } audio.uiSfx("ui_page"); onPick(i); })));
}
function shortChapter(meta) { const c = chapterById(meta.ch); return c ? chapterLabel(c) : ""; }

function openSaveLoad(mode) {
  const S = ui.panel(mode === "save" ? "存檔" : "讀檔");
  let page = 0;
  async function render() {
    tabs(S, ["1", "2", "3"], page, (i) => { page = i; render(); });
    const metas = await db.all("meta");
    const grid = el("div.vn_slots");
    S.body.innerHTML = ""; S.body.append(grid);
    for (let j = 0; j < 6; j++) {
      const n = page * 6 + j + 1, id = "m" + n, meta = metas[id] || null, label = "No." + String(n).padStart(2, "0");
      const slot = el("div.vn_slot" + (meta ? "" : ".empty"));
      if (!meta) slot.append(el("div.no", { text: label }), el("div.vn_slot_empty", { text: "— 空 —" }));
      else {
        const status = await saveStatus(meta);
        const note = status === "old" ? "舊格式的存檔，無法讀取" : status === "missing" ? "找不到這個存檔的章節" : status === "changed" ? "劇本已更新，將從段落開頭讀取" : "";
        const thumb = el("div.thumb" + (meta.th > meta.tw ? ".p" : ""));
        if (meta.thumb) thumb.style.backgroundImage = `url(${meta.thumb})`;
        const del = tap(el("span.del", { text: "刪除" }), async () => {
          if (!(await ui.confirm({ title: "刪除這個存檔？", sub: "刪除後無法復原。", ok: "刪除", cancel: "取消" }))) return;
          await db.del("snap", id); await db.del("meta", id);
          ui.panelMsg(S, "已刪除 " + label); render();
        });
        slot.append(thumb, el("div.info", {},
          el("div.hd", {}, el("span.no", { text: label }), el("span.tm", { text: meta.time }), del),   // 刪除鈕放在標題列右側，有存檔的格子不會比空格高
          el("div.ch", { text: shortChapter(meta) }),
          note ? el("div.old", { text: note }) : null,
          el("div.ln", { text: meta.line })));
      }
      tap(slot, async () => {
        if (mode === "save" && !meta) audio.uiCancel();   // 空格直接存檔：等寫入成功才出聲（ui_save），點擊當下不出聲
        if (mode === "load") {
          if (!meta) return;
          const snap = await db.get("snap", id);
          if (snap) loadSnap(snap);
          return;
        }
        if (meta && !(await ui.confirm({ title: "覆蓋這個存檔？", sub: "原有的存檔內容將被取代，無法復原。", ok: "覆蓋", cancel: "取消" }))) return;
        audio.uiCancel();                               // 按「覆蓋」也不出聲，等存檔結果
        const data = await makeSave();
        if (!data) { ui.panelMsg(S, "現在無法存檔，請稍候再試"); return; }
        const ok = (await db.put("snap", id, data.snap)) && (await db.put("meta", id, data.meta));
        if (ok) audio.uiSfx("ui_save");
        ui.panelMsg(S, ok ? "已存入 " + label : "存檔失敗（瀏覽器容量不足？）");
        render();
      });
      grid.append(slot);
    }
  }
  render();
}

/* =============================================================
   儲思盆（章節選擇）
   ============================================================= */
function openChapters() {
  const S = ui.panel("儲思盆");
  sf.unlocked = sf.unlocked || {}; sf.unlocked[story.chapters[0].id] = 1;
  let yi = 0;
  const CH_SLOTS = 12;
  const TITLE_MAX = 10;   // 章名一行最多約 10 字（橫向、有已讀印章的格子）；超過時縮小字體保持一行（check_story 也會提醒）   // 每個年級暫定 12 章：沒做好的顯示上鎖格
  function render() {
    const multi = story.years.length > 1;
    S.tabs.innerHTML = "";
    S.tabs.append(el("div.vn_year", {},
      tap(el("span.vn_year_arrow" + (multi ? "" : ".off"), { text: "‹" }), () => { if (multi) { yi = (yi + story.years.length - 1) % story.years.length; audio.uiSfx("ui_page"); render(); } }),
      el("span.vn_year_name", { text: story.years[yi] }),
      tap(el("span.vn_year_arrow" + (multi ? "" : ".off"), { text: "›" }), () => { if (multi) { yi = (yi + 1) % story.years.length; audio.uiSfx("ui_page"); render(); } })));
    const list = el("div.vn_ch_list");
    const chs = story.chapters.filter((c) => c.year === yi + 1);
    for (let i = 0, n = Math.max(CH_SLOTS, chs.length); i < n; i++) {
      const c = chs[i];
      const open = !!(c && c.ready && sf.unlocked[c.id]);
      if (!open) { list.append(el("div.vn_ch_row.locked", {}, el("span.lock", { html: LOCK_HTML }))); continue; }
      const row = el("div.vn_ch_row", {}, el("span.no", { text: "第" + NUM_CN[c.n] + "章" }), el("span.nm", { text: c.title, style: c.title.length > TITLE_MAX ? `font-size:${Math.max(18, Math.floor(26 * TITLE_MAX / c.title.length))}px` : "" }), sf.done && sf.done[c.id] ? el("span.done", { "aria-label": "已讀", html: sealHtml() }) : null);
      tap(row, async () => {
        preloadChapter(c.id);   // 點下某一章時才預載那一章（確認框與章名卡期間即可載完）
        const note = sf.head !== undefined && c.n > sf.head && !!(sf.chStart && sf.chStart[c.id]);   // 沿用舊時間線留下的進度
        const auto = hasContinue();
        if (note || auto) {
          const sub = [note ? "此章將沿用先前的進度。" : "", auto ? "目前的自動存檔會被取代。手動存檔不受影響。" : ""].filter(Boolean).join("\n");
          if (!(await ui.confirm({ title: "從這一章開始？", sub, ok: "開始", cancel: "取消" }))) return;
        }
        S.close(); hideHome();
        startChapter(c.id);
      });
      list.append(row);
    }
    S.body.innerHTML = ""; S.body.append(chs.length ? list : soonBox());   // 這個年級一章都沒有：尚未開放
  }
  render();
}

/* =============================================================
   圖鑑
   ============================================================= */
function openGallery() {
  const S = ui.panel("圖鑑");
  S.root.classList.add("vn_gallery");
  // 終結結局的圖（cg 欄位）只放在「結局」分頁，不在一般 CG 重複出現
  const termCg = new Set(story.cgs.ending.filter((x) => x.cg).map((x) => x.cg));
  const yearOf = (ch) => (chapterById(ch) || {}).year;
  // 年級 y 的三個分頁。編號：一年級 #1 起、二年級 #101 起……；一般 CG → 年級結局 → 終結 → 彩蛋，連續編號
  function catsOf(y) {
    const inY = (x) => (x.years || []).includes(y);
    const normal = story.cgs.normal.filter((x) => !termCg.has(x.id) && yearOf(x.ch) === y);
    const ends = story.cgs.ending.filter((x) => inY(x) && !x.hidden && !x.terminal).concat(story.cgs.ending.filter((x) => inY(x) && x.terminal));
    const eggs = story.cgs.ending.filter((x) => inY(x) && x.hidden);
    const base = (y - 1) * 100;
    return [{ name: "一般", list: normal, flag: "cgsSeen", base }, { name: "結局", list: ends, flag: "endings", base: base + normal.length }, { name: "彩蛋", list: eggs, flag: "endings", base: base + normal.length + ends.length }];
  }
  let yi = 0, cat = 0, page = 0;
  function yearPick(d) { const n = story.years.length; if (n < 2) return; yi = (yi + n + d) % n; cat = 0; page = 0; audio.uiSfx("ui_page"); render(); }
  function render() {
    const y = yi + 1, cats = catsOf(y), empty = cats.every((c) => !c.list.length), multi = story.years.length > 1;
    tabs(S, cats.map((c) => c.name), cat, (i) => { cat = i; page = 0; render(); });
    // 年級切換：直向在分頁上方「‹ 一年級 ›」；橫向在左側欄，上下箭嘴夾直排年級名（兩種都放，CSS 依方向顯示）
    S.tabs.prepend(
      el("div.vn_year.vn_year_h", {},
        tap(el("span.vn_year_arrow" + (multi ? "" : ".off"), { text: "‹" }), () => yearPick(-1)),
        el("span.vn_year_name", { text: story.years[yi] }),
        tap(el("span.vn_year_arrow" + (multi ? "" : ".off"), { text: "›" }), () => yearPick(1))),
      el("div.vn_year_v", {},
        tap(el("span.ar.up" + (multi ? "" : ".off")), () => yearPick(-1)),
        el("span.nm", { text: story.years[yi] }),
        tap(el("span.ar.dn" + (multi ? "" : ".off")), () => yearPick(1))));
    S.foot.querySelector(".vn_pager")?.remove();
    S.body.innerHTML = "";
    const C = cats[cat], pages = Math.max(1, Math.ceil(C.list.length / 6));
    page = Math.min(page, pages - 1);
    const grid = el("div.vn_cg_grid");
    C.list.slice(page * 6, page * 6 + 6).forEach((it, ix) => {
      const no = C.base + page * 6 + ix + 1, got = !!(sf[C.flag] && sf[C.flag][it.id]);
      const th = el("div.thumb");
      if (got) tryImg(imgId(it), (u) => { th.style.backgroundImage = `url(${u})`; th.style.backgroundPosition = cgPos(imgId(it)); });   // 圖還沒載入時格子留空（名稱已在下方）
      else th.append(el("span.q", { text: "？" }));
      const item = el("div.vn_cg_item" + (got ? "" : ".locked"), {}, th, el("div.nm", { text: "#" + no + " " + (got ? it.name : "？？？") }));
      if (got) tap(item, () => viewCG(it, no));
      else tap(item, () => { audio.uiSfx("ui_open"); ui.confirm({ title: "#" + no + " ？？？", sub: cgHint(it, y), ok: "知道了", single: true }).then(() => audio.uiSfx("ui_close")); });
      grid.append(item);
    });
    // 不滿 6 張時補空格，縮圖區永遠是一整頁的高度，頁碼位置不會跳動
    while (grid.children.length < 6) grid.append(el("div.vn_cg_item.blank", {}, el("div.thumb"), el("div.nm", { text: "　" })));
    const pager = el("div.vn_pager", {},
      tap(el("span.vn_pg_btn" + (page === 0 ? ".off" : ""), { text: "‹" }), () => { if (page > 0) { page--; audio.uiSfx("ui_page"); render(); } }),
      el("span.vn_pg_no", { text: `${page + 1} / ${pages}` }),
      tap(el("span.vn_pg_btn" + (page >= pages - 1 ? ".off" : ""), { text: "›" }), () => { if (page < pages - 1) { page++; audio.uiSfx("ui_page"); render(); } }),
      el("span.vn_pg_dots", { html: Array.from({ length: pages }, (_, i) => `<i${i === page ? ' class="on"' : ""}></i>`).join("") }));
    // 該年級沒有 CG：格子與頁碼照樣排版但隱藏，「尚未開放」疊在上面，版面尺寸和有圖的年級完全相同
    if (empty) { grid.classList.add("ghost"); pager.classList.add("ghost"); S.body.append(el("div.vn_soon_wrap", {}, grid, soonBox())); }
    else S.body.append(grid);
    S.foot.append(pager);                          // 頁碼與翻頁鈕放在底欄，緊接縮圖區下方
    if (DEBUG) {
      const d = el("div.vn_debug", { text: "測試用：" });
      d.append(tap(el("span", { text: "全部解鎖" }), () => { debugUnlock(true); render(); }), "　", tap(el("span", { text: "全部重置" }), () => { debugUnlock(false); render(); }));
      S.body.append(d);
    }
  }
  render();
}
/* 鳴謝：只列授權規定必須標註作者的素材（目前是 CC BY 效果音，見 assets/sound/CREDITS.md）；新增 CC BY 素材時要補上 */
const CREDITS = [
  ["效果音", [
    ["applause", "Littleboot（Freesound #198091）CC BY 4.0"],
    ["cheer", "Johanneskristjansson（Freesound #371339）CC BY 3.0"],
    ["troll_roar", "Sea Fury（Freesound #48688）CC BY 3.0"],
    ["unlock", "digifishmusic（Freesound #43707）CC BY 4.0"]]],
];
function openCredits() {
  const S = ui.panel("鳴謝");
  S.root.classList.add("vn_credits");
  S.tabs.remove();
  CREDITS.forEach(([sec, rows]) => {
    S.body.append(el("div.vn_cfg_sec", { text: sec }));
    rows.forEach(([a, b]) => S.body.append(el("div.vn_cr_row", {}, el("span.a", { text: a }), el("span.b", { text: b }))));
  });
}
// 該年級還沒有任何 CG／章節時的「尚未開放」
function soonBox() { return el("div.vn_soon", {}, el("div.em", {}, el("b", { text: "？" })), el("div.t", { text: "尚未開放" }), el("div.s", { text: "記憶仍在沉睡" })); }
// 未解鎖格子的提示：該年級達成任一年級結局（不含終結、彩蛋）後才顯示，否則「？？？」。必得的 CG 沒寫 hint，顯示通用句
function cgHint(it, y) {
  const open = story.cgs.ending.some((e) => !e.terminal && !e.hidden && (e.years || []).includes(y) && sf.endings && sf.endings[e.id]);
  return open ? (it.hint || "再讀一次這一章，就會遇見") : "？？？";
}
// 圖鑑與年級結算的 CG 縮圖：載入成功後套上圖檔與焦點（story.js cgs 的 pos）
const imgId = (it) => it.cg || it.id;   // 結局項目可用 cg 欄位指定要顯示的圖（終結結局）
function tryImg(id, ok) { const u = `./assets/cg/${id}.webp`, im = new Image(); im.onload = () => ok(u); im.src = u; }
function cgPos(id) { const c = [...story.cgs.normal, ...story.cgs.ending].find((x) => x.id === id); return (c && ((!G.land && c.posP) || c.pos)) || "50% 50%"; }   // 直向可另設 posP
/* CG 檢視：預設「遊戲畫面」（橫向 16:9、直向 9:16，依焦點裁切，跟劇情中一致），可切換「原圖」（方框完整原圖）
   每次打開都從遊戲畫面開始。關閉：✕、Esc、點圖框外的暗處；點圖片本身不關閉 */
const CG_ICON_ORIG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="5" width="14" height="14" rx="1"/></svg>';
const CG_ICON_GAME = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="6" width="19" height="12" rx="1"/></svg>';
const CLOSE_SVG = '<svg viewBox="0 0 24 24"><g fill="none" stroke-linecap="round"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" stroke-width="2.8" stroke-dasharray="7 0.9 5 0.7 9"/><path d="M6.5 5.5L9 8M16 16.5L18 18.4" stroke="#fff6dc" stroke-opacity=".5" stroke-width="0.9"/></g></svg>';
function viewCG(it, no) {
  $("#vn_cgview")?.remove();
  const id = imgId(it), ph = el("span.ph", { text: it.name });
  const img = el("div.img", {}, ph);
  const fr = el("div.fr", {}, img, el("i.tl"), el("i.tr"), el("i.bl"), el("i.br"));
  const tg = el("span.tg");
  const x = el("span.vn_close_btn.x", { "aria-label": "關閉", html: CLOSE_SVG });
  const v = el("div#vn_cgview.vn_overlay", {}, fr, el("div.bar", {}, el("span.cap", { text: "#" + no + " " + it.name }), tg), x);
  let orig = false;
  function size() {
    const { w: W, h: H } = G.L;
    let fw, fh;
    if (G.land) { fh = Math.min(H - 160, (W - 220) * 9 / 16); fw = fh * 16 / 9; }      // 橫向：16:9 橫框
    else { fw = Math.min(W - 160, (H - 300) * 9 / 16); fh = fw * 16 / 9; }             // 直向：9:16 直框
    if (orig) fw = fh = G.land ? fh : fw;                                                 // 原圖：方框（取短邊）
    fr.style.width = fw + "px"; fr.style.height = fh + "px";
    img.style.backgroundPosition = orig ? "50% 50%" : cgPos(id);
    tg.innerHTML = orig ? CG_ICON_GAME + "遊戲畫面" : CG_ICON_ORIG + "原圖";
  }
  const close = () => { audio.uiSfx("ui_close"); v.remove(); };
  tap(tg, () => { orig = !orig; size(); });
  tap(x, close);
  tap(v, (e) => { if (e.target.closest(".fr, .bar")) { audio.uiCancel(); return; } close(); });   // 點圖片／說明文字：不關閉、不出聲
  tryImg(id, (u) => { img.style.backgroundImage = `url(${u})`; ph.remove(); });
  // 轉向時重算圖框；檢視已關閉就移除自己（延後移除：不能在 onResize 逐一呼叫的途中改動陣列，會跳過下一個）
  const onResize = () => { if (v.isConnected) { size(); return; } setTimeout(() => { const i = G.onResize.indexOf(onResize); if (i >= 0) G.onResize.splice(i, 1); }, 0); };
  G.onResize.push(onResize);
  size();
  G.root.append(v);
}
function debugUnlock(on) {
  sf.cgsSeen = {}; sf.endings = {};
  if (on) { story.cgs.normal.forEach((c) => (sf.cgsSeen[c.id] = 1)); story.cgs.ending.forEach((c) => (sf.endings[c.id] = 1)); }
  saveSf();
}

/* =============================================================
   設定
   ============================================================= */
function openConfig() {
  const S = ui.panel("設定");
  const c = cfg();
  function seg(T, label, key, names, onChange) {
    const box = el("span.ctl.vn_seg");
    names.forEach((nm, i) => box.append(tap(el("span" + (c[key] === i ? ".on" : ""), { text: nm }), () => {
      c[key] = i; [...box.children].forEach((x, j) => x.classList.toggle("on", j === i));
      saveSf(); onChange && onChange();
    })));
    T.append(el("div.vn_cfg_row", {}, el("span.lb", { text: label }), box));
  }
  function slider(T, label, key) {
    const val = el("span.val", { text: c[key] });
    const input = el("input", { type: "range", min: 0, max: 100, step: 1, value: c[key] });
    input.addEventListener("input", () => { c[key] = Number(input.value); val.textContent = c[key]; audio.applyVolumes(); audio.uiSlide(); });
    input.addEventListener("change", saveSf);
    T.append(el("div.vn_cfg_row", {}, el("span.lb", { text: label }), el("span.ctl", {}, decorateRange(input), val)));
  }
  function render() {
    // 文字與音效放在同一頁
    const main = el("div.vn_cfg_main");
    seg(main, "文字顯示速度", "text", ["慢", "普通", "快"]);
    seg(main, "自動播放速度", "auto", ["慢", "普通", "快"]);
    const box = el("span.ctl.vn_seg");
    [["只限已讀", 1], ["全部", 0]].forEach(([nm, v], i) => box.append(tap(el("span" + (c.skipRead === v ? ".on" : ""), { text: nm }), () => {
      c.skipRead = v; [...box.children].forEach((x, j) => x.classList.toggle("on", j === i)); saveSf();   // 用位置判斷：按鈕裡有裝飾元素時，比對文字會失準
    })));
    main.append(el("div.vn_cfg_row", {}, el("span.lb", { text: "略過範圍" }), box));
    slider(main, "背景音樂", "bgm"); slider(main, "語音", "voice"); slider(main, "效果音", "se");
    S.body.innerHTML = ""; S.body.append(el("div.vn_cfg_wrap", {}, main));
  }
  render();
  // 底欄：左邊匯出／匯入存檔代碼，右邊還原預設
  const btn = (t, fn) => tap(el("span.vn_tab.vn_cfg_btn", { text: t }), fn);
  S.foot.classList.add("vn_cfg_foot");
  S.foot.append(el("div", {}, btn("匯出存檔", exportSave), btn("匯入存檔", importSave)), el("div", {}, btn("還原預設", async () => {
    audio.uiSfx("ui_open");
    if (!(await ui.confirm({ title: "還原預設？", sub: "文字速度、自動播放與音量會回到預設值。\n存檔與進度不受影響。", ok: "還原", cancel: "取消" }))) { audio.uiSfx("ui_close"); return; }
    for (const k in CFG_DEF) c[k] = CFG_DEF[k];
    saveSf(); audio.applyVolumes(); audio.uiSfx("ui_save"); render();
  })));
}
const codeBox = (attrs) => el("textarea.vn_code", { spellcheck: "false", autocomplete: "off", autocorrect: "off", autocapitalize: "off", ...attrs });
async function exportSave() {
  audio.uiSfx("ui_open");
  let code = "";
  try { code = await backup.exportCode(); } catch (e) { ui.toast("無法產生存檔代碼"); return; }
  const ta = codeBox({ readonly: "readonly" }); ta.value = code;
  // 在按鈕的點擊事件裡直接複製：先選取畫面上的代碼框用 execCommand，再用 clipboard API 補一次
  let copied = false;
  const copy = () => {
    try { ta.focus(); ta.select(); ta.setSelectionRange(0, code.length); copied = document.execCommand("copy"); } catch (e) {}
    try { navigator.clipboard?.writeText(code).then(() => { copied = true; }, () => {}); } catch (e) {}
  };
  const ok = await ui.confirm({ title: "匯出存檔", sub: "複製這串代碼，貼到備忘錄或訊息裡保存。\n換裝置時，在「匯入存檔」貼上即可。", node: ta, ok: "複製代碼", cancel: "關閉", onOk: copy });
  if (!ok) { audio.uiSfx("ui_close"); return; }
  await new Promise((r) => setTimeout(r, 300));     // 等 clipboard API 的結果
  audio.uiSfx(copied ? "ui_save" : "ui_close");
  ui.toast(copied ? "已複製代碼" : "無法自動複製，請長按代碼手動複製");
}
async function importSave() {
  audio.uiSfx("ui_open");
  const ta = codeBox({ placeholder: "在這裡貼上代碼" });
  if (!(await ui.confirm({ title: "匯入存檔", sub: "貼上之前匯出的代碼。", node: ta, ok: "匯入", cancel: "取消" }))) { audio.uiSfx("ui_close"); return; }
  const { d, err } = await backup.decodeCode(ta.value);
  if (!d) { audio.uiSfx("ui_close"); ui.toast("代碼無法辨識：" + err + (ta.value.trim() ? "（貼上的開頭：" + ta.value.trim().slice(0, 12) + "）" : "")); return; }
  if (!(await ui.confirm({ title: "確定匯入？", sub: "匯入會取代目前所有存檔與進度，無法復原。", ok: "匯入", cancel: "取消" }))) { audio.uiSfx("ui_close"); return; }
  await backup.applyBackup(d);
  location.reload();
}

/* =============================================================
   章節流程畫面：過渡畫面（章名）、章節完結、年級結算
   ============================================================= */
const yearName = (y) => story.years[y - 1] || (NUM_CN[y] || y) + "年級";

// 過渡畫面：每章開始前顯示章名，約 2.5 秒；點一下可提早結束。回傳 { ready, close }
function showCard(c) {
  $("#vn_card")?.remove();
  if (!P.skip) audio.uiChapter();                  // 章節入場的效果音（略過模式不播；讀檔不經過這裡）
  const first = true;                              // v0.8.2：每一章都用「年級（大）／第X章（小）」的寫法
  const e = el("div#vn_card.first", {},
    el("div.deco", { html: starSky(G.L.w, G.L.h, SKY_GOLD_CARD) + cardMotes(44) }),
    el("div.in", {},
      el("div.star", { html: CARD_STAR }),
      el("div.small", { text: first ? yearName(c.year) : chapterLabel(c).replace("．", "・") }),
      first ? el("div.sub", { text: "第" + (NUM_CN[c.n] || c.n) + "章" }) : null,
      el("div.rule2", { html: cardRuleHtml(true) }),
      el("div.big", { text: c.title }),
      el("div.rule2.under", { html: cardRuleHtml(false) })));
  G.root.append(e);
  let done;
  const ready = new Promise((r) => (done = r));
  const t0 = performance.now(), MIN = 2500;
  setTimeout(done, MIN);
  tap(e, () => { if (performance.now() - t0 > 300) done(); });
  return {
    ready,
    close() { e.classList.add("out"); setTimeout(() => e.remove(), 700); }
  };
}

/* ---------- 章節完結、年級結算：藍色星空（v0.4.7）---------- */
// 星空：上深下淺的漸層＋藍白星點（部分閃爍）＋四芒小星；不用 CSS 模糊（iPhone 會出黑框）
const SKY_BLUE = { dot: ["#cfe0ff", "#a9c6ff", "#ffffff"], spark: ["#e4eeff", "#bcd4ff"] };
const SKY_GOLD = { dot: ["#f6e6bc", "#e8cf8a", "#fff8e8"], spark: ["#fff4d0", "#f0d99a"] };   // 章名畫面：配合墨綠底與金框
const SKY_GOLD_THIN = { ...SKY_GOLD, n: 140, sparks: 0 };   // 背景圖已有星空：只疊少量閃爍星點
const SKY_GOLD_CARD = { ...SKY_GOLD, n: 120, sparks: 0 };   // v1.3.8 章節進入、完結、結局頁不放星芒（省記憶體），改多放光點   // 章名畫面：背景已有細星，多疊閃爍星芒
const SKY_BLUE_THIN = { ...SKY_BLUE, n: 160, sparks: 0 };
const SKY_EMBER = { dot: ["#c0503c", "#e08a5a", "#f2c9a0"], spark: ["#e0a080", "#c97a6a"], n: 170, sparks: 0 };   // 終結頁：稀疏的暗紅餘燼
// 終結頁：從下方緩緩升起、忽明忽暗的火灰餘燼
function embers(n) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const r = (Math.random() * 2.6 + 1.2).toFixed(1);
    s += `<i style="left:${(Math.random() * 100).toFixed(1)}%;width:${r}px;height:${r}px;--dx:${((Math.random() * 2 - 1) * 60).toFixed(0)}px;animation-duration:${(7 + Math.random() * 7).toFixed(1)}s,${(0.8 + Math.random() * 1.6).toFixed(1)}s;animation-delay:${(-Math.random() * 14).toFixed(1)}s,${(-Math.random() * 2).toFixed(1)}s"></i>`;
  }
  return `<div class="vn_embers" aria-hidden="true">${s}</div>`;
}
function starSky(W, H, pal = SKY_BLUE) {
  const R = Math.random;
  let s = `<svg class="sky" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">`;
  for (let i = 0, N = pal.n || 520; i < N; i++) {
    const x = R() * W, y = R() * H, r = R() < 0.9 ? R() * 0.9 + 0.3 : R() * 1.4 + 1, c = R() < 0.55 ? pal.dot[0] : (R() < 0.5 ? pal.dot[1] : pal.dot[2]);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${c}" opacity="${(R() * 0.6 + 0.3).toFixed(2)}"${R() < 0.12 ? ` class="tw" style="animation-delay:${(-R() * 3).toFixed(1)}s"` : ""}/>`;
  }
  for (let i = 0, N = pal.sparks ?? 26; i < N; i++) {
    const x = R() * W, y = R() * H, k = R() * 7 + 4, q = k * 0.18;
    // 位置放在外層 <g>：閃爍動畫會改寫 path 的 transform（scale），位移若寫在 path 上會被蓋掉，星芒全擠到左上角
    s += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path class="tw" style="animation-delay:${(-R() * 3).toFixed(1)}s" d="M0 ${-k}L${q} ${-q} ${k} 0 ${q} ${q} 0 ${k} ${-q} ${q} ${-k} 0 ${-q} ${-q}z" fill="${R() < 0.5 ? pal.spark[0] : pal.spark[1]}"/></g>`;
  }
  return s + "</svg>";
}
const SE_DEFS = `<svg class="se_defs" width="0" height="0" aria-hidden="true"><defs>
  <linearGradient id="seNavy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(40,64,120,.78)"/><stop offset="1" stop-color="rgba(10,20,48,.88)"/></linearGradient>
  <linearGradient id="seIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f1ff"/><stop offset=".5" stop-color="#b4d0f6"/><stop offset="1" stop-color="#86a9dc"/></linearGradient>
  <linearGradient id="seWine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(84,22,30,.85)"/><stop offset="1" stop-color="rgba(36,8,12,.92)"/></linearGradient>
  <linearGradient id="seRose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcd6"/><stop offset=".5" stop-color="#e6bdb3"/><stop offset="1" stop-color="#c9958a"/></linearGradient>
  <linearGradient id="seAmber" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(96,66,18,.82)"/><stop offset="1" stop-color="rgba(42,26,6,.9)"/></linearGradient>
  <linearGradient id="seGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c8"/><stop offset=".5" stop-color="#f0cf78"/><stop offset="1" stop-color="#c99a3c"/></linearGradient></defs></svg>`;
const SE_IC = {
  home: '<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  pensieve: '<path d="M3 10h18c0 5-4 8-9 8s-9-3-9-8zM8 21h8M12 18v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9 7c1-2 5-2 6 0" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  next: '<path d="M5 12h12M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  rewind: '<path d="M9 6L4 11l5 5M4 11h10a6 6 0 0 1 0 12h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -2.5)"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.8"/>'
};
// 隱藏結局頁的按鈕：圓角糖果膠囊（主按鈕粉紅、其他莓果紫）
function eggBtn(act, label, fn) {
  const b = el("div.se_btn.egg" + (act === "rewind" ? ".main" : ""), { "data-a": act, html: `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${SE_IC[act]}</svg><span>${label}</span>` });
  tap(b, fn);
  return b;
}
function seBtn(act, label, fn, mode, pal = "") {   // mode：""（深色）、"main"（淺色主按鈕）、"off"（鎖住）；pal："term"＝終結頁的暗紅配色
  if (pal === "egg") return eggBtn(act, label, fn);
  const T = pal === "term", Y = pal === "gold";   // Y：年級結算的金色配色
  const fill = mode === "main" ? (T ? "url(#seRose)" : Y ? "url(#seGold)" : "url(#seIce)") : mode === "off" ? (Y ? "rgba(90,58,14,.28)" : "rgba(20,30,60,.5)") : (T ? "url(#seWine)" : Y ? "url(#seAmber)" : "url(#seNavy)");
  const stroke = mode === "main" ? (T ? "#fff1ec" : Y ? "#fff6dc" : "#eef5ff") : mode === "off" ? (Y ? "rgba(255,238,200,.45)" : "rgba(170,180,210,.35)") : (T ? "#b07a5a" : "#e6c36a");
  const halo = mode === "main" ? `<path d="M16 1H194L209 31 194 61H16L1 31z" fill="none" stroke="${T ? "rgba(255,200,190,.4)" : Y ? "rgba(255,220,140,.5)" : "rgba(170,205,255,.45)"}" stroke-width="7"/>` : "";
  const ic = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${SE_IC[mode === "off" ? "lock" : act]}</svg>`;
  const b = el("div.se_btn" + (mode ? "." + mode : ""), { "data-a": act, html:
    `<svg class="bg" viewBox="0 0 210 62" preserveAspectRatio="none" aria-hidden="true">${halo}<path d="M16 1H194L209 31 194 61H16L1 31z" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/><path d="M20 5H190L203 31 190 57H20L7 31z" fill="none" stroke="${stroke}" stroke-width=".7" opacity=".5"/><path class="hl" d="M16 1H194L209 31 194 61H16L1 31z" fill="#fff"/></svg>` +
    (act === "next" && mode !== "off" ? `<span>${label}</span>${ic}` : `${ic}<span>${label}</span>`) + (mode === "off" ? `<em class="note">敬請期待</em>` : "") });
  if (mode !== "off") tap(b, fn);
  return b;
}
function starScreen(kind, inner, nextOk, onNext, opts = {}) {
  $("#vn_end")?.remove();
  // 按下一章時，章名畫面要 0.5 秒才淡入蓋滿：這段時間先留著本頁，否則會露出舞台上的舊場景
  const go = (fn) => () => { fn(); if ($("#vn_card")) setTimeout(() => e.remove(), 600); else e.remove(); };
  const pal = opts.pal || "";
  const third = opts.third ? seBtn(opts.third.act, opts.third.label, go(opts.third.fn), "main", pal) : seBtn("next", "下一章", go(onNext), nextOk ? "main" : "off", pal);
  const e = el("div#vn_end." + kind, {},
    el("div.deco", { html: SE_DEFS + starSky(G.L.w, G.L.h, opts.sky || SKY_BLUE_THIN) + (opts.noFrame ? "" : cardFrameHtml(G.L.w, G.L.h)) + (opts.motes ? cardMotes(24) : "") + (opts.embers ? embers(24) : "") + (opts.confetti ? confetti(34) : "") }),
    el("div.in", {}, ...inner,
      el("div.btns", {},
        seBtn("home", "返回標題", go(() => showHome()), "", pal),
        seBtn("pensieve", "儲思盆", () => openPanel("chapters"), "", pal),   // 儲思盆疊在完結頁上開，關閉後留在原頁
        third)));
  G.root.append(e);
}

// 章節完結：年級、章號、章名、完結；下一章沒做好時鎖住。年級最後一章的「下一章」進入年級結算
function showChapterEnd(c, next, toYearEnd) {
  audio.playBgm("title");   // 完結頁播主題曲
  const nextOk = toYearEnd ? true : !!(next && next.ready);
  starScreen("chend", [
    el("div.star", { html: CARD_STAR }),
    el("div.yr.big", { text: yearName(c.year) }),
    el("div.chn", { text: "第" + (NUM_CN[c.n] || c.n) + "章" }),
    el("div.rl", { html: cardRuleHtml(true) }),
    el("div.ttl", { text: c.title }),
    el("div.rl", { html: cardRuleHtml(false) }),
    el("div.fin", {}, el("i"), el("span", { text: "完結" }), el("i"))
  ], nextOk, toYearEnd || (() => startChapter(next.id)));
}

// 「Ｘ年級．第X章」：該年級最後一章
function yearLast(year) {
  const ns = story.chapters.filter((x) => x.year === year).map((x) => x.n);
  const n = ns.length ? Math.max(...ns) : 0;
  return yearName(year) + (n ? "．第" + (NUM_CN[n] || n) + "章" : "");
}
// 年級結算：這個年級的結局 CG、結局標題、結局語句；下一章＝下一個年級的第一章
function showYearEnd(year, endId, next) {
  const it = story.cgs.ending.find((x) => x.id === endId);
  const img = el("div.cg", {}, el("span.ph", { text: "（CG 準備中）" }));
  if (it) tryImg(imgId(it), (u) => { img.style.backgroundImage = `url(${u})`; img.style.backgroundPosition = cgPos(imgId(it)); img.textContent = ""; });
  if (it) { img.classList.add("replay"); tap(img, () => showEndingTransition(year, endId, null, true)); }   // 點 CG 重看結局過渡
  // 結局名稱「True End：綠色的學院盃」→ 小標「True End」＋大標「綠色的學院盃」；沒有前綴時小標用「結局」
  const full = it ? it.name.replace(/^結局：/, "") : "（待定）";
  const mm = it && it.name.match(/^(.+?)：(.+)$/);
  const tag = mm && mm[1] !== "結局" ? mm[1] : "結局", name = mm ? mm[2] : full;
  starScreen("yrend.gold", [
    el("div.head", { html: CARD_STAR }, el("span", { text: yearName(year) + "．完結" }), el("span.s2", { html: CARD_STAR })),
    el("div.mid", {}, img,
      el("div.txt", {},
        el("div.etag", { text: tag }),
        el("div.ettl", { text: name }),
        el("div.rl", { html: cardRuleHtml(false) }),
        el("div.eline", { text: (it && it.line) || "" })))
  ], !!(next && next.ready && next.year === year + 1), () => startChapter(next.id), { pal: "gold", sky: SKY_GOLD_THIN, motes: true });
  audio.playBgm("ending");   // 從結局過渡畫面接續時是同一首，不會重播；從首頁「繼續」重開時從頭播
}

// 結局過渡：年級最後一句之後，結局 CG 全螢幕、緩慢放大＋光暈與金色光點，播 ending；5 秒後（或點擊略過）轉入年級結算（音樂不中斷）。
// replay：在年級結算頁點 CG 重看，疊在結算頁上面，結束後淡出回到結算頁；ending 已在播，不會重播。
const ETR_MS = 10000;
function showEndingTransition(year, endId, done, replay = false) {
  $("#vn_etr")?.remove();
  const it = story.cgs.ending.find((x) => x.id === endId);
  const cg = el("div.cg");
  if (it) { const u = `./assets/cg/${imgId(it)}.webp`; cg.style.backgroundImage = `url(${u})`; cg.style.backgroundPosition = cgPos(imgId(it)); }
  const e = el("div#vn_etr" + (replay ? ".replay" : ""), {}, cg, el("div.glow"), el("div.sweep"), el("div.deco", { html: cardMotes(20) }), el("div.vig"), el("div.veil"));
  let over = false;
  const finish = () => {
    if (over) return; over = true; clearTimeout(timer);
    if (replay) { e.classList.add("out"); setTimeout(() => e.remove(), 600); }
    else { done(); setTimeout(() => e.remove(), 700); }
  };
  ["pointerdown", "touchstart", "wheel"].forEach((t) => e.addEventListener(t, (ev) => ev.stopPropagation(), true));
  e.addEventListener("click", (ev) => { ev.stopPropagation(); if (Date.now() - t0 > 300) finish(); }, true);   // 點擊略過（剛出現 0.3 秒內的點擊不算，避免連點誤跳）
  G.root.append(e);
  audio.playBgm("ending");
  const t0 = Date.now(), timer = setTimeout(finish, ETR_MS);
}

// 終結結局：暗紅色調；結局的 CG（cg 欄位）、小標「終結」、結局名、語句；按鈕：返回標題、儲思盆、回到上一個選擇
function showTerminal(c, it, rewind) {
  if (it.hidden) return showHidden(c, it, rewind);
  audio.playBgm("terminal");   // 接續終結劇情的 terminal，不中斷（從首頁「繼續」重開時從頭播）
  const img = el("div.cg", {}, el("span.ph", { text: "（CG 準備中）" }));
  tryImg(imgId(it), (u) => { img.style.backgroundImage = `url(${u})`; img.style.backgroundPosition = cgPos(imgId(it)); img.textContent = ""; });
  const mm = it.name.match(/^(.+?)：(.+)$/);
  starScreen("yrend.term", [
    el("div.head", { html: CARD_STAR }, el("span", { text: (c ? yearName(c.year) + "．" : "") + "終結" }), el("span.s2", { html: CARD_STAR })),
    el("div.mid", {}, img,
      el("div.txt", {},
        el("div.etag", { text: mm ? mm[1] : "終結" }),
        el("div.ettl", { text: mm ? mm[2] : it.name }),
        el("div.rl", { html: cardRuleHtml(false) }),
        el("div.eline", { text: it.line || "" })))
  ], false, null, { pal: "term", sky: SKY_EMBER, noFrame: true, embers: true, third: { act: "rewind", label: "回到上一個選擇", fn: rewind } });
}

// 隱藏結局（彩蛋）：版面同終結頁，改成搞笑的糖果派對風（莓果紫底、往下飄的彩紙、標題彈跳）；背景音樂 curious
const SKY_CANDY = { dot: ["#ff9cc8", "#7fd8b8", "#f6c443"], spark: ["#ff8fc4", "#f0b400"], n: 90, sparks: 0 };
// 彩紙裡偶爾混入的糖果與跳跳蛙巧克力（小 SVG）
const SWEETS = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 20"><path d="M2 3l8 7-8 7zM38 3l-8 7 8 7z" fill="#ff8fc4"/><ellipse cx="20" cy="10" rx="11" ry="8" fill="#ff5fa8"/><path d="M13 6l14 8M13 12l9 5" stroke="#fff" stroke-width="2"/></svg>`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 20"><path d="M2 3l8 7-8 7zM38 3l-8 7 8 7z" fill="#7fe0c0"/><ellipse cx="20" cy="10" rx="11" ry="8" fill="#2fb48a"/><path d="M13 6l14 8M13 12l9 5" stroke="#fff" stroke-width="2"/></svg>`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 28"><ellipse cx="16" cy="18" rx="13" ry="9" fill="#7a4a22"/><circle cx="9" cy="9" r="5" fill="#7a4a22"/><circle cx="23" cy="9" r="5" fill="#7a4a22"/><circle cx="9" cy="9" r="2" fill="#fff"/><circle cx="23" cy="9" r="2" fill="#fff"/><circle cx="9" cy="9" r="1" fill="#000"/><circle cx="23" cy="9" r="1" fill="#000"/><path d="M10 20q6 4 12 0" stroke="#4a2a10" stroke-width="1.6" fill="none"/></svg>`
].map((v) => `url("data:image/svg+xml,${encodeURIComponent(v)}")`);
const CONFETTI = ["#ff8fc4", "#7fe0c0", "#ffe36e", "#8fc8ff", "#ffb36b", "#c9a2ff"];
function confetti(n) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const w = (Math.random() * 6 + 6).toFixed(0), h = (Math.random() * 6 + 10).toFixed(0);
    s += `<i style="left:${(Math.random() * 100).toFixed(1)}%;width:${w}px;height:${h}px;background:${CONFETTI[i % CONFETTI.length]};--dx:${((Math.random() * 2 - 1) * 80).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;animation-duration:${(6 + Math.random() * 6).toFixed(1)}s;animation-delay:${(-Math.random() * 12).toFixed(1)}s"></i>`;
  }
  for (let i = 0; i < 6; i++) {   // 糖果 ×4、跳跳蛙 ×2
    const k = i < 4 ? i % 2 : 2, w = k === 2 ? 34 : 38, h = k === 2 ? 30 : 19;
    s += `<i class="cd" style="left:${(Math.random() * 100).toFixed(1)}%;width:${w}px;height:${h}px;background-image:${SWEETS[k]};--dx:${((Math.random() * 2 - 1) * 60).toFixed(0)}px;--r:${(Math.random() * 540 - 270).toFixed(0)}deg;animation-duration:${(8 + Math.random() * 5).toFixed(1)}s;animation-delay:${(-Math.random() * 13).toFixed(1)}s"></i>`;
  }
  return `<div class="vn_confetti" aria-hidden="true">${s}</div>`;
}
function showHidden(c, it, rewind) {
  audio.playBgm("curious");
  const img = el("div.cg", {}, el("span.ph", { text: "（CG 準備中）" }));
  tryImg(imgId(it), (u) => { img.style.backgroundImage = `url(${u})`; img.style.backgroundPosition = cgPos(imgId(it)); img.textContent = ""; });
  const mm = it.name.match(/^(.+?)：(.+)$/);
  starScreen("yrend.egg", [
    el("div.head", { html: CARD_STAR }, el("span", { text: (c ? yearName(c.year) + "．" : "") + "彩蛋" }), el("span.s2", { html: CARD_STAR })),
    el("div.mid", {}, img,
      el("div.txt", {},
        el("div.stamp", { text: "彩蛋" }),
        el("div.etag", { text: mm ? mm[1] : "隱藏結局" }),
        el("div.ettl", { text: mm ? mm[2] : it.name }),
        el("div.rl", { html: cardRuleHtml(false) }),
        el("div.eline", { text: it.line || "" })))
  ], false, null, { pal: "egg", sky: SKY_CANDY, noFrame: true, confetti: true, third: { act: "rewind", label: "回到上一個選擇", fn: rewind } });
}

/* =============================================================
   工具列動作
   ============================================================= */
ui.handlers.tool = async (act) => {
  if (!P.inGame) return;
  if (act === "auto") setAuto(!P.auto);
  else if (act === "skip") setSkip(!P.skip);
  else if (act === "hide") toggleHide();
  else if (act === "rewind") {
    stopAutoSkip();
    if (!rewindTarget()) { ui.toast("沒有可回溯的選擇"); return; }
    if (await ui.confirm({ title: "回到上一個選擇？", sub: "之後的進度不會保留。", ok: "回溯", cancel: "取消" }) && P.inGame) await rewind();
  }
  else if (act === "log") { stopAutoSkip(); ui.openLog(); }
  else if (act === "title") {
    stopAutoSkip();
    if (await ui.confirm({ title: "返回標題畫面？", sub: "將從剛才的位置繼續。", ok: "返回標題", cancel: "取消" })) quitToTitle();
  } else openPanel(act);
  syncTools();
};

hooks.card = showCard;
hooks.yearEnd = showYearEnd;
hooks.endingTransition = showEndingTransition;
hooks.chapterEnd = showChapterEnd;
hooks.terminal = showTerminal;
hooks.home = () => showHome();
hooks.leaveHome = () => { hideHome(); $("#vn_end")?.remove(); };
