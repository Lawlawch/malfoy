// 離線下載：node tools/test/offline.js [模式] [a|b|c]（不寫＝三段都跑）。自己開伺服器（不用 8765），可以模擬斷線與網站更新
// a：下載（暫停、重開、接續）→ 斷線遊玩。b：空間不足、網站更新（提示、稍後、更新、更新到一半斷線、檔案對不上）→ 語音增減 → 刪除。c：當機防護（網路很慢或停住、儲存空間沒回應、檔案被清掉、無痕模式、sw.js 被系統收掉）
const http = require('http'), zlib = require('zlib'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const H = require('./h.js');
const MODE = process.argv[2] || 'desktop', PART = process.argv[3] || 'abc', ROOT = path.join(__dirname, '..', '..'), OUT = H.outDir();
const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) process.exitCode = 1; };
const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', txt: 'text/plain; charset=utf-8', json: 'application/json', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', mp3: 'audio/mpeg', wav: 'audio/wav', webmanifest: 'application/manifest+json' };
const real = JSON.parse(fs.readFileSync(path.join(ROOT, 'offline.json'), 'utf8'));
// b、c 段只測更新流程：清單只留引擎、劇本、介面、字型和 30 句語音，不必每次下載 200 MB
if (!PART.includes('a')) { let n = 0; for (const f in real.files) if (!/^(index|manifest|engine|story|assets\/(ui|font|icon|sound))/.test(f) && !(f.startsWith('assets/voice/') && n++ < 30)) delete real.files[f]; }
// 假網站：patch＝網站更新後內容不同的檔案；down＝斷線；hang＝收了請求卻不回應的檔案；half＝只給一半就停住的檔案；failAfter＝再給 N 個下載後斷線；delay＝每個檔案慢幾毫秒
const W = { patch: {}, stale: '', down: false, hang: null, half: null, failAfter: -1, delay: 0, hits: {}, dl: {} };
const body = (f) => (f !== W.stale && W.patch[f]) || fs.readFileSync(path.join(ROOT, f));
const list = () => { const files = { ...real.files }; for (const f in W.patch) files[f] = [crypto.createHash('sha256').update(W.patch[f]).digest('hex').slice(0, 16), W.patch[f].length]; return JSON.stringify({ version: W.patch['engine/core.js'] ? 'v9.9.9' : real.version, files }); };
const srv = http.createServer(async (q, r) => {
  const u = new URL(q.url, 'http://x'), f = decodeURIComponent(u.pathname).replace(/^\/malfoy\//, '') || 'index.html';
  if (W.down) return q.socket.destroy();
  W.hits[f] = (W.hits[f] || 0) + 1;
  if (W.hang && W.hang.test(f)) return;
  if (u.searchParams.has('dl')) { if (W.failAfter === 0) { W.down = true; return q.socket.destroy(); } if (W.failAfter > 0) W.failAfter--; if (W.delay) await new Promise((s) => setTimeout(s, W.delay)); }
  let b; try { b = f === 'offline.json' ? list() : body(f); } catch (e) { r.writeHead(404); return r.end(); }
  if (u.searchParams.has('dl')) W.dl[f] = (W.dl[f] || 0) + 1;
  const type = TYPE[f.split('.').pop()] || 'application/octet-stream', head = { 'Content-Type': type, 'Cache-Control': 'max-age=600' };
  if (W.half && W.half.test(f)) { r.writeHead(200, { ...head, 'Content-Length': b.length }); return r.write(b.subarray(0, b.length >> 1)); }
  if (/text|json/.test(type)) { b = zlib.gzipSync(b, { level: 1 }); head['Content-Encoding'] = 'gzip'; }   // 跟 GitHub Pages 一樣壓縮文字檔
  r.writeHead(200, head); r.end(b);
});
(async () => {
  await new Promise((s) => srv.listen(0, '127.0.0.1', s));
  const URL0 = `http://localhost:${srv.address().port}/malfoy/?debug=1`;
  const b = await H.chromium.launch();
  const p = await H.newPage(b, MODE);
  const errs = () => p.errs.filter((e) => !/ERR_|Failed to fetch|Failed to load/.test(e));   // 斷線時的連線錯誤是預期的
  const tapEl = async (sel) => { let x = null; for (let i = 0; i < 50 && !x; i++) { const e = await p.waitForSelector(sel, { timeout: 30000 }); x = await e.boundingBox(); } const at = [x.x + x.width / 2, x.y + x.height / 2]; if (MODE === 'desktop') await p.mouse.click(...at); else await p.touchscreen.tap(...at); };
  const open = async () => { await p.goto(URL0); await p.waitForSelector('#vn_home .item'); await p.waitForFunction(() => !document.querySelector('#vn_boot')); };
  // 按面板、確認框、首頁提示上的按鈕（用文字找）：在同一步裡找到並量位置，確定沒被蓋住才按
  const btn = async (t) => {
    const at = await p.waitForFunction((t) => {
      const e = [...document.querySelectorAll('.vn_cf_btn, .off_main .bt > span, .off_opt .o, .off_card .bs span')].find((x) => x.textContent.trim().startsWith(t)); if (!e) return null;
      const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2; return e.contains(document.elementFromPoint(x, y)) ? [x, y] : null;
    }, t, { timeout: 30000 }).then((h) => h.jsonValue());
    if (MODE === 'desktop') await p.mouse.click(...at); else await p.touchscreen.tap(...at);
  };
  const title = (t, ms = 120000) => p.waitForFunction((t) => document.querySelector('.off_main .h')?.textContent === t, t, { timeout: ms }).then(() => true, () => false);
  const panel = async () => { await tapEl('#vn_home .item[data-a=offline]'); await p.waitForSelector('.off_main .bt > span'); };
  const close = async () => { await tapEl('.vn_close_btn'); await p.waitForFunction(() => !document.querySelector('.vn_scr')); };
  const S = () => p.evaluate(async () => { const o = await import('./engine/offline.js'); return JSON.parse(JSON.stringify(o.S)); });
  const cardK = (k, ms = 30000) => p.waitForFunction((k) => (document.querySelector('.off_card')?.dataset.k || '') === k, k, { timeout: ms }).then(() => true, () => false);
  // 「完成」的提示只出現 3 秒：出現與消失都由頁面自己記錄（時間、文字），機器慢也不會錯過
  const watchDone = () => p.evaluate(() => { const D = window.__done = {}; const f = () => { const c = document.querySelector('.off_card[data-k=done]'); if (c && !D.t0) { D.t0 = performance.now(); D.text = c.textContent; } if (!c && D.t0 && !D.t1) D.t1 = performance.now(); }; new MutationObserver(f).observe(document.body, { childList: true, subtree: true }); f(); });
  const doneCard = async (ms = 180000) => { await p.waitForFunction(() => window.__done?.t1, null, { timeout: ms }); return p.evaluate(() => ({ text: window.__done.text, ms: Math.round(window.__done.t1 - window.__done.t0) })); };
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
  W.delay = 2; await watchDone(); await btn('繼續'); await title('正在下載'); await close();
  ok(await cardK('load'), '關掉面板：首頁顯示下載進度');
  { const d = await doneCard(); ok(d.text === '下載完成' && d.ms > 2500, `下載完成的提示，顯示 ${d.ms} 毫秒後消失`); }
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
  const finish = async () => { ok(!errs().length, '沒有錯誤 ' + errs().slice(0, 3).join(' | ')); await b.close(); srv.closeAllConnections(); srv.close(); };
  if (PART.includes('b')) {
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
  await open(); await cardK('ask'); await watchDone(); await btn('更新');
  await cardK('done', 60000); await shot('8_done');
  { const d = await doneCard(); ok(d.text === '已是最新版本' && d.ms > 2500 && d.ms < 4500, `更新完成，「${d.text}」顯示 ${d.ms} 毫秒後消失`); }
  ok(await stored() === all.length, '舊檔已清掉');
  W.down = true; await open(); ok(await ver() === 'v9.9.9', '更新後斷線：玩到新版'); W.down = false;

  /* 語音增減 */
  await open(); await panel(); await btn('刪除'); await p.waitForSelector('#vn_confirm .off_opt'); await shot('9_del'); await btn('只刪語音'); await tapEl('.vn_cf_yes');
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
  await close();
  }

  /* 當機防護 */
  if (PART.includes('c')) {
    W.patch = {}; W.down = false;
    const sw = async (fn) => p.context().serviceWorkers()[0].evaluate(fn);
    const boot = async () => { const t = Date.now(); await p.goto(URL0, { waitUntil: 'commit', timeout: 40000 }); const r = await p.waitForFunction(() => (document.querySelector('#vn_home .item') ? 'home' : /載入失敗|重新載入/.test(document.querySelector('#vn_boot .txt')?.textContent || '') ? 'fail' : ''), null, { timeout: 60000 }).then((h) => h.jsonValue()); return [r, ((Date.now() - t) / 1000).toFixed(1)]; };
    const wait = (o) => p.evaluate(async (o) => { Object.assign((await import('./engine/offline.js')).WAIT, o); }, o);
    const net = (o) => { Object.assign(W, { hang: null, half: null, down: false }, o); srv.closeAllConnections(); };   // 換網路狀況：先關掉上一種狀況卡住的連線（每站只有 6 條，會影響下一項）
    const note = () => p.textContent('.off_main .p');

    await open(); await panel(); W.dl = {};
    await p.evaluate(() => { const C = ServiceWorkerContainer.prototype; window.__reg = C.register; C.register = async () => { throw new DOMException('x', 'SecurityError'); }; });
    await btn('一鍵下載'); ok(await title('下載中斷') && /無痕/.test(await note()) && !Object.keys(W.dl).length, '不能離線下載的環境（無痕模式）：一開始就說明，不白白下載'); await shot('13_deny');
    await p.evaluate(() => { ServiceWorkerContainer.prototype.register = window.__reg; });
    await wait({ stall: 1200 }); W.half = /^assets\/ui\/home\//; await btn('繼續');
    ok(await title('下載中斷', 60000) && /網路中斷/.test(await note()), '下載到一半網路停住：會停下來並說明，不會永遠等');
    const s1 = await S(); ok(s1.done >= 0 && s1.done < s1.total, `進度正確（${s1.done}／${s1.total}）`);
    net(); await wait({ stall: 30000 }); await btn('繼續'); ok(await title('已下載整個遊戲'), '網路恢復：接續下載完成'); await close();

    net({ hang: /./ }); let r = await boot(); ok(r[0] === 'home' && r[1] < 25 && await ver() === real.version, `有訊號但完全沒回應：${r[1]} 秒進首頁`);
    net({ hang: /^(?!index\.html$)/ }); r = await boot(); ok(r[0] === 'home' && r[1] < 25, `只有首頁連得上、其他停住：${r[1]} 秒進首頁`);
    await H.startCh(p, 'ch1_02', null, true); await H.playing(p); ok(true, '這種網路下仍能開始章節');
    await sw(() => { mem.skip = Promise.resolve(0); });
    W.patch['engine/core.js'] = Buffer.from(body('engine/core.js').toString().replace(/VERSION = "[^"]+"/, 'VERSION = "v9.9.9"'));
    net({ hang: /^engine\/core\.js$/ }); r = await boot(); ok(r[0] === 'fail' && r[1] < 25, `新版程式抓不齊：${r[1]} 秒提示重新載入，不會新舊混用（${r[0]}）`);
    await tapEl('#vn_boot'); ok(await p.waitForSelector('#vn_home .item', { timeout: 30000 }).then(() => true, () => false) && await ver() === real.version, '重新載入：改用下載好的那一版，進得了首頁');
    await sw(() => { mem.skip = Promise.resolve(0); }); W.patch = {}; net();

    await open(); W.down = true; await H.startCh(p, 'ch1_02', null, true); await H.playing(p); ok(true, '玩到一半斷線：下一章照樣打得開');
    const killSw = async () => { const c = await p.context().newCDPSession(p); await c.send('ServiceWorker.enable'); await c.send('ServiceWorker.stopAllWorkers'); await c.detach(); };
    await open(); await killSw(); await H.startCh(p, 'ch1_03', null, true); await H.playing(p); ok(await p.evaluate(() => fetch('./assets/ui/parchment.webp').then((x) => x.ok, () => false)), '斷線中 sw.js 被系統收掉：醒來後照樣給檔案');
    W.down = false;

    const lost = all.filter((f) => f.startsWith('assets/font/')).slice(0, 8);
    await open(); await p.evaluate(async (l) => { const c = await caches.open('draconia-files'); for (const k of await c.keys()) if (l.some((f) => k.url.includes(f + '?'))) await c.delete(k); }, lost);
    await open(); ok(await cardK('ask'), '檔案被系統清掉：提示更新，不會謊稱可以離線遊玩');
    await watchDone(); await btn('更新'); await doneCard(20000); ok(await stored() === all.length, '補下載後檔案齊全');

    await p.evaluate(() => { window.__has = CacheStorage.prototype.has; CacheStorage.prototype.has = () => new Promise(() => {}); }); await wait({ store: 1000 });
    await panel(); ok(true, '儲存空間沒回應：面板打得開，有按鈕可按'); await p.evaluate(() => { CacheStorage.prototype.has = window.__has; }); await close();
    await sw(() => { for (const k in mem) delete mem[k]; caches.has = () => new Promise(() => {}); });
    r = await boot(); ok(r[0] === 'home' && r[1] < 25, `開遊戲時儲存空間沒回應：${r[1]} 秒進首頁`);
    await killSw(); await open();
    await panel(); await btn('刪除'); await p.waitForSelector('#vn_confirm .off_opt'); await tapEl('.vn_cf_yes'); ok(await title('下載整個遊戲', 30000), '最後仍能正常刪除');
  }
  await finish();
})().catch((e) => { console.log('✗ 測試中斷：' + e.stack); process.exit(1); });
