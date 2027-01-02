// 離線下載：node tools/test/offline.js [模式] [a|b]（a 下載與斷線遊玩、b 更新與刪除；不寫＝兩段都跑）。自己開伺服器（不用 8765），可以模擬斷線與網站更新
// a：下載（暫停、重開、接續）→ 斷線遊玩。b：空間不足、網站更新（提示、稍後、更新、更新到一半斷線、檔案對不上）→ 語音增減 → 刪除
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const H = require('./h.js');
const MODE = process.argv[2] || 'desktop', PART = process.argv[3] || 'ab', ROOT = path.join(__dirname, '..', '..'), OUT = H.outDir();
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', txt: 'text/plain; charset=utf-8', json: 'application/json', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', mp3: 'audio/mpeg', wav: 'audio/wav', webmanifest: 'application/manifest+json' };
const real = JSON.parse(fs.readFileSync(path.join(ROOT, 'offline.json'), 'utf8'));
// b 段只測更新流程：清單只留引擎、劇本、介面、字型和 30 句語音，不必每次下載 200 MB
if (!PART.includes('a')) { let n = 0; for (const f in real.files) if (!/^(index|manifest|engine|story|assets\/(ui|font|icon|sound))/.test(f) && !(f.startsWith('assets/voice/') && n++ < 30)) delete real.files[f]; }
// 假網站：patch＝網站更新後內容不同的檔案；down＝斷線；failAfter＝再給 N 個下載後斷線；delay＝每個檔案慢幾毫秒
const W = { patch: {}, stale: '', down: false, failAfter: -1, delay: 0, hits: {}, dl: {} };
const body = (f) => (f !== W.stale && W.patch[f]) || fs.readFileSync(path.join(ROOT, f));
const list = () => { const files = { ...real.files }; for (const f in W.patch) files[f] = [crypto.createHash('sha256').update(W.patch[f]).digest('hex').slice(0, 16), W.patch[f].length]; return JSON.stringify({ version: W.patch['engine/core.js'] ? 'v9.9.9' : real.version, files }); };
const srv = http.createServer(async (q, r) => {
  const u = new URL(q.url, 'http://x'), f = decodeURIComponent(u.pathname).replace(/^\/malfoy\//, '') || 'index.html';
  if (W.down) return q.socket.destroy();
  W.hits[f] = (W.hits[f] || 0) + 1;
  if (u.searchParams.has('dl')) { if (W.failAfter === 0) { W.down = true; return q.socket.destroy(); } if (W.failAfter > 0) W.failAfter--; if (W.delay) await new Promise((s) => setTimeout(s, W.delay)); }
  let b; try { b = f === 'offline.json' ? list() : body(f); } catch (e) { r.writeHead(404); return r.end(); }
  if (u.searchParams.has('dl')) W.dl[f] = (W.dl[f] || 0) + 1;
  r.writeHead(200, { 'Content-Type': TYPE[f.split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'max-age=600' }); r.end(b);
});
(async () => {
  await new Promise((s) => srv.listen(0, '127.0.0.1', s));
  const URL0 = `http://localhost:${srv.address().port}/malfoy/?debug=1`;
  const b = await H.chromium.launch();
  const p = await H.newPage(b, MODE);
  const errs = () => p.errs.filter((e) => !/ERR_|Failed to fetch|Failed to load/.test(e));   // 斷線時的連線錯誤是預期的
  const tapEl = async (sel) => { let x = null; for (let i = 0; i < 50 && !x; i++) { const e = await p.waitForSelector(sel, { timeout: 15000 }); x = await e.boundingBox(); } const at = [x.x + x.width / 2, x.y + x.height / 2]; if (MODE === 'desktop') await p.mouse.click(...at); else await p.touchscreen.tap(...at); };
  const open = async () => { await p.goto(URL0); await p.waitForSelector('#vn_home .item'); await p.waitForFunction(() => !document.querySelector('#vn_boot')); };
  const btn = async (t) => { await p.waitForFunction((t) => [...document.querySelectorAll('.off_main .bt > span, .vn_cf_btn, .off_opt .o, .off_card .bs span')].some((e) => e.textContent.trim().startsWith(t)), t, { timeout: 15000 }); const h = await p.evaluateHandle((t) => [...document.querySelectorAll('.vn_cf_btn, .off_main .bt > span, .off_opt .o, .off_card .bs span')].find((e) => e.textContent.trim().startsWith(t)), t); await h.evaluate((e) => e.setAttribute('data-test', '1')); await tapEl('[data-test="1"]'); await p.evaluate(() => document.querySelector('[data-test="1"]')?.removeAttribute('data-test')); };
  const title = (t, ms = 120000) => p.waitForFunction((t) => document.querySelector('.off_main .h')?.textContent === t, t, { timeout: ms }).then(() => true, () => false);
  const panel = async () => { await tapEl('#vn_home .item[data-a=offline]'); await p.waitForSelector('.off_main .bt > span'); };
  const close = async () => { await tapEl('.vn_close_btn'); await p.waitForFunction(() => !document.querySelector('.vn_scr')); };
  const S = () => p.evaluate(async () => { const o = await import('./engine/offline.js'); return JSON.parse(JSON.stringify(o.S)); });
  const cardK = (k, ms = 15000) => p.waitForFunction((k) => (document.querySelector('.off_card')?.dataset.k || '') === k, k, { timeout: ms }).then(() => true, () => false);
  const ver = () => p.$eval('.hver span:last-child', (e) => e.textContent);
  const stored = () => p.evaluate(async () => ((await caches.has('draconia-files')) ? (await (await caches.open('draconia-files')).keys()).length : 0));
  const shot = async (n) => { await p.waitForTimeout(400); const o = await p.evaluate(() => { const e = document.querySelector('.vn_scr_body'); return e ? [e.scrollHeight - e.clientHeight, e.scrollWidth - e.clientWidth] : [0, 0]; }); if (o[0] > 0 || o[1] > 0) ok(false, `${n}：內容超出面板 ${o}`); await p.screenshot({ path: path.join(OUT, `offline_${MODE}_${n}.png`) }); };
  const all = Object.keys(real.files), voice = all.filter((f) => f.startsWith('assets/voice/'));

  if (PART.includes('a')) {
  await open(); await p.waitForTimeout(1500);
  ok(!W.hits['offline.json'] && !W.hits['sw.js'], '沒下載過：不查更新、不註冊 sw.js');
  ok(await p.evaluate(() => [...document.querySelectorAll('#vn_home .item')].map((e) => e.textContent).join()) === '新遊戲,讀檔,儲思盆,圖鑑,離線下載,設定', '選單：離線下載在設定上面，沒有鳴謝');
  await tapEl('.hcr'); ok(!!(await p.waitForSelector('.vn_credits')), '版本號上面的「鳴謝」打得開'); await close();

  /* 下載：暫停 → 關掉遊戲重開 → 接續 */
  await panel(); await shot('1_none');
  W.delay = 20; await btn('一鍵下載'); await title('正在下載');
  await p.waitForFunction(async () => { const { S } = await import('./engine/offline.js'); return S.total && S.done / S.total > 0.1; }, null, { timeout: 120000 });
  await shot('2_load'); await btn('暫停'); ok(await title('已暫停下載'), '暫停'); await shot('3_paused');
  const half = await stored(); await open(); await panel();
  ok(await title('已暫停下載') && (await S()).done > 0, `重開遊戲後保留進度（已有 ${half} 個檔案）`);
  W.delay = 0; await btn('繼續'); await title('正在下載'); await close();
  ok(await cardK('load'), '關掉面板：首頁顯示下載進度');
  ok(await cardK('done', 180000) && (await p.textContent('.off_card')) === '下載完成', '下載完成的提示');
  ok(await cardK('', 4000), '提示自動消失');
  await panel(); ok(await title('已下載整個遊戲'), '面板：已下載'); await shot('4_ok'); await close();
  const twice = Object.entries(W.dl).filter(([, n]) => n > 1).length;
  ok(await stored() === all.length && twice <= 6, `檔案齊全 ${all.length} 個，重複下載 ${twice} 個（暫停當下正在抓的）`);

  /* 斷線遊玩 */
  W.down = true; await open();
  ok(await ver() === real.version, '斷線：首頁開得起來');
  const bad = await p.evaluate(async (all) => { const r = []; for (let i = 0; i < all.length; i += 40) await Promise.all(all.slice(i, i + 40).map(async (f) => { try { const x = await fetch('./' + f); if (!x.ok || !(await x.arrayBuffer()).byteLength) r.push(f); } catch (e) { r.push(f); } })); return r; }, all);
  ok(!bad.length, `斷線：${all.length} 個檔案全部讀得到 ${bad.slice(0, 3)}`);
  await p.evaluate(async () => { const c = await import('./engine/core.js'); c.cfg().skipRead = 0; c.saveSf(); });
  await H.startCh(p, 'ch1_03', null, true); await H.playing(p);
  const r3 = await H.play(p, H.makePolicy());
  ok(/chend/.test(r3.end) && !errs().length, `斷線：第三章能玩到章節完結（${r3.end}）` + errs().slice(0, 2).join('|'));
  W.down = false;
  }
  if (!PART.includes('b')) { await b.close(); srv.close(); return; }
  if (!PART.includes('a')) {
    await open(); await panel();
    await p.evaluate(() => { navigator.storage.estimate = async () => ({ quota: 1e7, usage: 9e6 }); });
    await btn('一鍵下載'); ok(await title('下載中斷') && /空間不足/.test(await p.textContent('.off_main .p')), '空間不足：不下載，提示清出空間'); await shot('12_space');
    await btn('取消'); await p.waitForSelector('#vn_confirm'); await tapEl('.vn_cf_yes'); ok(await title('下載整個遊戲'), '取消下載');
    await p.evaluate(() => { delete navigator.storage.estimate; }); await btn('一鍵下載'); ok(await title('已下載整個遊戲'), '下載完成'); await close();
  }

  /* 網站更新 */
  const img = all.find((f) => f === 'assets/ui/parchment.webp'), V1 = voice[0];
  W.patch['engine/core.js'] = Buffer.from(body('engine/core.js').toString().replace(/VERSION = "[^"]+"/, 'VERSION = "v9.9.9"'));
  W.patch['story/ch1_01.txt'] = Buffer.from(body('story/ch1_01.txt') + '\n');
  W.patch[img] = Buffer.concat([body(img), Buffer.alloc(3e6)]);
  W.hits = {}; await open();
  ok(await ver() === 'v9.9.9', '有網路：直接玩到新版');
  ok(!Object.keys(W.hits).some((f) => /\.(webp|woff2|mp3)$/.test(f) && f !== img), '有網路：沒變的圖片、字型、聲音用下載好的');
  ok(await cardK('ask') && /^更新至最新版本（\d+ MB）稍後更新$/.test((await p.textContent('.off_card')).trim()), '更新提示：' + (await p.textContent('.off_card').catch(() => '')));
  ok(await p.evaluate(() => [...document.querySelectorAll('#vn_home .item, .hcr')].every((e) => { const r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })), '提示出現時，選單與鳴謝都按得到');
  ok(await p.evaluate(() => { const c = document.querySelector('.off_card').getBoundingClientRect(), t = document.querySelector('.off_card .t'), r = document.createRange(); r.selectNodeContents(t); const q = r.getBoundingClientRect(); return q.left > c.left + 4 && q.right < c.right - 4 && !!document.querySelector('.item[data-a=offline] .nb'); }), '文字沒有超出提示框，選單有紅色星芒');
  await shot('5_card');
  await panel(); ok(await title('有新內容'), '面板：有更新'); await shot('6_new'); await close();
  await btn('稍後'); ok(await cardK(''), '按「稍後」後消失');
  await open(); ok(await cardK('ask'), '下次開遊戲再提示');
  W.down = true; await open(); ok(await ver() === real.version && await cardK('', 1000), '還沒更新、斷線：玩到原來那一版，不提示'); W.down = false;

  /* 更新到一半斷線：原來那一版仍完整 */
  await open(); await cardK('ask'); W.failAfter = 1; await btn('更新');
  ok(await cardK('err', 60000), '更新到一半斷線：提示沒有完成'); await shot('7_err');
  await open(); ok(await ver() === real.version, '更新沒完成：斷線時仍是完整的舊版');
  W.down = false; W.failAfter = -1;
  W.stale = 'story/ch1_01.txt'; await open(); await cardK('ask'); await btn('更新');
  ok(await cardK('err', 60000) && (await S()).err === 'busy', '清單和檔案對不上（網站剛好在更新）：停下來，不會存到錯的檔案'); W.stale = '';
  await open(); await cardK('ask'); await btn('更新');
  ok(await cardK('done', 60000) && (await p.textContent('.off_card')) === '已是最新版本', '更新完成'); await shot('8_done');
  const t0 = Date.now(); await cardK('', 6000); const gone = Date.now() - t0; ok(gone < 3400, `「已是最新版本」約三秒後消失（截圖後又等了 ${gone} 毫秒）`);
  ok(await stored() === all.length, '舊檔已清掉');
  W.down = true; await open(); ok(await ver() === 'v9.9.9', '更新後斷線：玩到新版'); W.down = false;

  /* 語音增減 */
  await open(); await panel(); await btn('刪除'); await p.waitForSelector('#vn_confirm .off_opt'); await shot('9_del'); await btn('只刪語音'); await p.evaluate(() => document.querySelector('.vn_cf_yes').setAttribute('data-test', '1')); await tapEl('.vn_cf_yes');
  await p.waitForFunction(() => document.querySelector('.off_vt')?.textContent === '不含語音'); await p.waitForFunction(async (n) => (await (await caches.open('draconia-files')).keys()).length === n, all.length - voice.length, { timeout: 60000 }).catch(() => {});
  ok(await stored() === all.length - voice.length, '只刪語音：其他檔案都在'); await shot('10_novoice');
  W.patch[V1] = Buffer.concat([body(V1), Buffer.alloc(10)]);
  await open(); await p.waitForTimeout(2000); ok((await S()).need === 0 && await cardK('', 500), '不含語音：語音有更新也不提示');
  W.down = true; await open();
  const tv = await p.evaluate(async (f) => { const t = performance.now(); const r = await fetch('./' + f).then(() => 'ok', () => 'fail'); return [r, Math.round(performance.now() - t)]; }, V1);
  ok(tv[0] === 'fail' && tv[1] < 2000, `斷線、沒有語音：馬上略過，不會等（${tv[1]} 毫秒）`); W.down = false;
  await open(); ok(await p.evaluate((f) => fetch('./' + f).then((r) => r.ok, () => false), V1), '有網路、沒下載語音：照樣播得到');
  await panel(); await btn('加語音'); ok(await title('已下載整個遊戲', 120000) && await p.$eval('.off_vt', (e) => e.textContent) === '含語音' && await stored() === all.length, '加語音');

  /* 刪除 */
  await btn('刪除'); await p.waitForSelector('#vn_confirm .off_opt'); await tapEl('.vn_cf_yes');
  ok(await title('下載整個遊戲', 30000) && await stored() === 0, '全部刪除'); await close();
  W.hits = {}; await open(); await p.waitForTimeout(1500);
  ok(!W.hits['offline.json'] && await p.evaluate(async () => !(await navigator.serviceWorker.getRegistration()) && !(await caches.keys()).length), '刪除後：sw.js 已取消、沒有殘留');
  await tapEl('#vn_home .item[data-a=config]'); await p.waitForSelector('.vn_cfg_main'); await shot('11_config');
  ok(!errs().length, '沒有錯誤 ' + errs().slice(0, 3).join(' | '));
  await b.close(); srv.close();
})().catch((e) => { console.log('✗ 測試中斷：' + e.stack); process.exit(1); });
