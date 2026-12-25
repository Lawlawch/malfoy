// 測試共用工具：開頁、開始章節、自動遊玩（依策略選選項）、檢查羈絆
const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path');
// 伺服器網址可用環境變數換（例：VN_URL=http://localhost:9000/index.html）
const BASE = (process.env.VN_URL || 'http://localhost:8765/index.html') + '?debug=1';
// 截圖與報告的輸出資料夾（預設 tools/test/out，不進版控）；沒有就自動建立
const outDir = (d) => { const o = path.resolve(d || path.join(__dirname, 'out')); fs.mkdirSync(o, { recursive: true }); return o; };
// 隨機路線用固定種子：失敗時用同一個 SEED 重跑，就會走一模一樣的選擇
const SEED = Number(process.env.SEED) || Math.floor(Math.random() * 1e6);
let rs = SEED >>> 0;
const rand = () => { rs = (rs + 0x6D2B79F5) >>> 0; let t = rs; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const MODES = {
  desktop: { viewport: { width: 1280, height: 720 } },
  'iphone-port': devices['iPhone 13'],
  'iphone-land': devices['iPhone 13 landscape'],
};
const TERMINAL_FX = { c5_fluffy: 4, c6_troll: 4, c10_shadow: 4, c8_mirror: 3, c11_fight: 3, c11_potion: [2, 3] };   // c11_potion=2 是隱藏結局 sp_drunk

async function newPage(b, mode = 'desktop') {
  const ctx = await b.newContext(MODES[mode]);
  await ctx.addInitScript(() => { window.__lt = []; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([Math.round(e.duration), Math.round(e.startTime)]); }).observe({ entryTypes: ['longtask'] }); } catch (e) {} });
  const p = await ctx.newPage();
  if (Number(process.env.SLOW) > 1) await (await ctx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.SLOW) });   // SLOW=4：模擬慢 4 倍的機器，用來抓不穩定的測試
  p.errs = [];
  p.mode = mode;
  p.on('pageerror', (e) => p.errs.push('pageerror ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) p.errs.push('console ' + m.text()); });
  p.on('response', (r) => { if (r.status() >= 400 && !/assets\/(cg|bgm|sound|voice|se)\//.test(r.url())) p.errs.push(r.status() + ' ' + r.url()); });
  return p;
}
async function boot(p, { fastCfg = true } = {}) {
  await p.goto(BASE); await p.waitForSelector('#vn_home .item');
  if (fastCfg) await p.evaluate(async () => { const c = await import('./engine/core.js'); c.cfg().skipRead = 0; c.saveSf(); });
}
const PL = `import('./engine/player.js')`;
async function startCh(p, id, flags, fresh = false) {
  await p.evaluate(async ([id, flags, fresh]) => {
    const c = await import('./engine/core.js'); const P = await import('./engine/player.js');
    if (flags) { c.sf.chStart = c.sf.chStart || {}; c.sf.chStart[id] = flags; }
    P.startChapter(id, fresh ? { fresh: true } : {});
  }, [id, flags, fresh]);
  await p.waitForFunction(() => window.VN && window.VN.P.inGame, null, { timeout: 15000 });
}
/* ---------- 等狀態成立，不要等固定秒數（機器慢的時候固定秒數會不夠）---------- */
const T = 30000;
const slots = async (p) => { await p.waitForFunction(() => document.querySelectorAll('.vn_slot').length === 6, null, { timeout: T }); return p.$$('.vn_slot'); };   // 存讀檔的格子是一格一格畫出來的：6 格到齊才算好
const panelMsg = (p, re) => p.waitForFunction((r) => new RegExp(r).test(document.querySelector('.vn_scr_msg')?.textContent || ''), re.source, { timeout: T });
const playing = (p) => p.waitForFunction(() => window.VN.P.inGame && !document.querySelector('#vn_card') && document.querySelector('#msg.on .txt')?.textContent, null, { timeout: T });   // 回到遊戲中，而且台詞已經出現
const autosaved = (p) => p.waitForFunction(async () => { const c = await import('./engine/core.js'); const a = await c.db.get('snap', 'auto'), s = window.VN.P.snap; return !!(a && s && a.ch === s.ch && a.pc === s.pc); }, null, { timeout: T, polling: 100 });   // 自動存檔已寫入目前這一句
// 選項剛出現的 0.35 秒內引擎不接受點擊（防連點誤選），所以要等選項出現再多等 0.5 秒
const choiceReady = async (p, timeout = T) => { await p.waitForSelector('#choices.on .vn_opt', { timeout }); await p.waitForTimeout(500); };
const state = (p) => p.evaluate(() => { const P = window.VN.P; return { inGame: P.inGame, pc: P.pc, ch: P.state && P.state.ch, f: P.state && JSON.parse(JSON.stringify(P.state.f)), skip: P.skip }; });

function bondDelta(fx) { let d = 0, set = null; for (const e of fx || []) if (e.k === 'bond') { if (e.op === 'add') d += e.v; else set = e.v; } return { d, set }; }

// 策略：targets＝想要的旗標值；avoidTerminal＝避開終結選項；mode：'max'（羈絆最大）、'random'
function makePolicy({ targets = {}, avoidTerminal = true, mode = 'max', forceTerminal = null } = {}) {
  return (info) => {
    const sc = info.opts.map((o, i) => {
      let s = 0;
      for (const e of o.fx || []) {
        if (e.k === 'bond' && e.op === 'add') s += mode === 'max' ? e.v * 10 : 0;
        if (e.k in targets && e.op === 'set' && e.v === targets[e.k]) s += 1000;
        if (e.k in targets && e.op === 'set' && e.v !== targets[e.k]) s -= 1000;
        if ([].concat(TERMINAL_FX[e.k]).includes(e.v)) s += forceTerminal === e.k ? 5000 : (avoidTerminal ? -10000 : 0);
      }
      if (mode === 'random') s += rand() * 5;
      return s;
    });
    return sc.indexOf(Math.max(...sc));
  };
}

// 自動遊玩到 #vn_end（chend/yrend/term）；fast＝用略過（設定為略過全部）；until(p, log)＝成立就提早停下（要停在半路時用這個，不要用 maxMs）
async function play(p, policy, { fast = true, maxMs = 600000, onChoice, until } = {}) {
  const log = [], t0 = Date.now();
  let lastPc = -1, lastMove = Date.now();
  while (Date.now() - t0 < maxMs) {
    if (until && await until(p, log)) return { end: 'until', log };
    const pcNow = await p.evaluate(() => window.VN && window.VN.P ? window.VN.P.pc + ':' + (window.VN.P.state && window.VN.P.state.ch) : '');
    if (pcNow !== lastPc) { lastPc = pcNow; lastMove = Date.now(); }
    else if (Date.now() - lastMove > 25000 && !(await p.$('#choices.on')) && !(await p.$('#vn_confirm'))) return { end: 'stall@' + pcNow, log };
    const endCls = await p.evaluate(() => { const e = document.querySelector('#vn_end'); return e ? e.className : null; });
    if (endCls) { await p.waitForTimeout(300); return { end: endCls, log }; }
    if (await p.$('#vn_card')) { await p.waitForTimeout(250); continue; }
    const ch = await p.$('#choices.on .vn_opt');
    if (ch) {
      const info = await p.evaluate(() => {
        const P = window.VN.P, c = P.script.cmds[P.pc];
        if (!c || c.op !== 'choice') return null;
        const firstText = (t) => { const L = P.script.labels[t]; for (let i = L; i < P.script.cmds.length; i++) { const x = P.script.cmds[i]; if (x.op === 'text') return { sp: x.speaker && (x.speaker.name || x.speaker.id || x.speaker), text: x.text }; if (x.op === 'choice' || x.op === 'end') return null; } return null; };
        return { ch: P.state.ch, pc: P.pc, line: c.line, title: c.title, opts: c.opts.map((o) => ({ text: o.text, fx: o.fx, target: o.target, next: firstText(o.target) })), f: JSON.parse(JSON.stringify(P.state.f)), shown: [...document.querySelectorAll('#choices .vn_opt')].map((e) => e.textContent) };
      });
      if (!info) { await p.waitForTimeout(100); continue; }
      const idx = policy(info);
      const { d, set } = bondDelta(info.opts[idx].fx);
      const before = info.f.bond;
      await p.waitForTimeout(500);
      const els = await p.$$('#choices.on .vn_opt');
      if (p.mode === 'desktop') await els[idx].click(); else { const bx = await els[idx].boundingBox(); await p.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); }
      const done = await p.waitForFunction((pc) => window.VN.P.pc !== pc || !document.querySelector('#choices.on'), info.pc, { timeout: 10000 }).then(() => true, () => false);
      if (!done) return { end: '點了選項沒反應@' + info.ch + ' 第 ' + info.line + ' 行', log };   // 直接說明原因，不要變成「羈絆不對」
      const after = (await state(p)).f.bond;
      const exp = set !== null ? set : Math.max(0, Math.min(100, (before || 0) + d));
      const rec = { ch: info.ch, line: info.line, title: info.title, picked: info.opts[idx].text, all: info.opts.map((o) => o.text), shownOk: JSON.stringify(info.shown) === JSON.stringify(info.opts.map((o) => o.text)), bondBefore: before, bondAfter: after, bondExp: exp, next: info.opts[idx].next, fx: info.opts[idx].fx };
      log.push(rec); if (onChoice) await onChoice(rec, idx, info);
      continue;
    }
    if (fast) {
      const s = await state(p);
      if (s.inGame && !s.skip) await p.evaluate(() => import('./engine/player.js').then((P) => P.setSkip(true)));
      await p.waitForTimeout(60);
    } else {
      if (p.mode === 'desktop') await p.mouse.click(640, 250); else { const vp = p.viewportSize(); await p.touchscreen.tap(vp.width / 2, vp.height * 0.35); }
      await p.waitForTimeout(90);
    }
  }
  return { end: 'timeout', log };
}
module.exports = { slots, panelMsg, playing, autosaved, choiceReady, outDir, rand, SEED, chromium, devices, newPage, boot, startCh, play, state, makePolicy, bondDelta, TERMINAL_FX };
