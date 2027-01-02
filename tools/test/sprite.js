// 立繪遊戲內截圖：node sprite.js <角色> <表情,表情…> [新圖資料夾] [服裝,服裝…] [輸出資料夾]
// 新圖資料夾＝tools/compose_sprite.py 的輸出（裡面是 chara/<角色>/…）：有新圖就用新圖，其他照 repo，所以不用先放進 assets。用 repo 現有的圖時寫 -
// 輸出：sprite_<角色>_<模式>.png（每列一套服裝、每欄一個表情），橫向和直向各一張
const fs = require('fs'), path = require('path');
const H = require('./h.js');
const [who, faceArg, dir = '-', outfitArg, outArg] = process.argv.slice(2);
if (!who || !faceArg) { console.log('用法：node sprite.js <角色> <表情,表情…> [新圖資料夾] [服裝,服裝…] [輸出資料夾]'); process.exit(1); }
const faces = faceArg.split(','), out = H.outDir(outArg), BG = 'great_hall_day';

async function run(b, mode) {
  const p = await H.newPage(b, mode), used = new Set();
  if (dir !== '-') await p.route('**/assets/chara/**', (r) => {
    const rel = decodeURIComponent(new URL(r.request().url()).pathname).split('/assets/')[1], f = path.join(dir, rel);
    if (!fs.existsSync(f)) return r.continue();
    used.add(rel); return r.fulfill({ path: f, contentType: 'image/webp' });
  });
  await H.boot(p); await H.startCh(p, 'ch1_01', null, true); await H.playing(p);
  const outfits = await p.evaluate(async ([who, arg, bg]) => {
    const s = await import('./engine/stage.js'), { characters: C } = await import('./story/story.js'), st = window.VN.P.state.stage;
    const all = arg ? arg.split(',') : (C[who].outfits || ['']);
    if (C[who].outfits) for (const o of all) if (!C[who].outfits.includes(o)) C[who].outfits.push(o);   // 還沒登記的新服裝也能看
    await s.hideAll(st, 0); await s.setBg(st, bg, 0);
    return all;
  }, [who, outfitArg, BG]);
  const rows = [];
  for (const o of outfits) {
    const row = [];
    for (const f of faces) {
      await p.evaluate(async ([who, f, o]) => { const s = await import('./engine/stage.js'), st = window.VN.P.state.stage; await s.hideAll(st, 0); await s.show(st, who, f, 'c', 0, o || undefined); }, [who, f, o]);
      const want = `chara/${who}/${o ? o + '/' : ''}${f}.webp`;
      await p.waitForFunction((w) => { const i = [...document.querySelectorAll('img.chara')]; return i.length === 1 && i[0].getAttribute('src').endsWith(w) && i[0].complete && i[0].naturalWidth > 0; }, want, { timeout: 20000 })
        .catch(() => { throw new Error(`${mode}：${want} 沒有顯示出來（檔案不存在，或檔名打錯）`); });
      await p.waitForTimeout(250);
      row.push((await p.screenshot()).toString('base64'));
    }
    rows.push(row);
  }
  const errs = p.errs.slice();
  const w = mode === 'desktop' ? 480 : 300, sheet = await b.newPage({ viewport: { width: Math.max(300, faces.length * (w + 6)), height: 300 }, deviceScaleFactor: 2 });
  await sheet.setContent(`<body style="margin:0;font:13px sans-serif">` + rows.map((r, i) => `<div style="display:flex;gap:6px">` + r.map((s, j) => `<figure style="margin:0 0 6px"><figcaption>${outfits[i] || who} ${faces[j]}</figcaption><img width=${w} src="data:image/png;base64,${s}"></figure>`).join('') + `</div>`).join(''));
  const file = path.join(out, `sprite_${who}_${mode}.png`);
  await sheet.screenshot({ path: file, fullPage: true });
  await sheet.close(); await p.context().close();
  console.log(`${errs.length ? '✗' : '✓'} ${mode}：${outfits.length} 套 × ${faces.length} 表情，用到新圖 ${used.size} 張${errs.length ? '，錯誤：' + errs.slice(0, 3).join('；') : ''}\n  ${file}`);
  return !errs.length;
}
(async () => {
  const b = await H.chromium.launch();
  const r = await Promise.all(['desktop', 'iphone-port'].map((m) => run(b, m).catch((e) => { console.log('✗ ' + e.message); return false; })));
  await b.close(); process.exit(r.every(Boolean) ? 0 : 1);
})();
