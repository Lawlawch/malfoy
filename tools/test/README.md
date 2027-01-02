# 測試工具（tools/test）

先在 repo 根目錄開本機伺服器：`python3 -m http.server 8765`
需要 Node 與 Playwright（Chromium）。Claude Code 雲端環境已預裝，不要再執行 `playwright install`；自己的電腦才需要：`npm i -D playwright && npx playwright install chromium`
模式：`desktop`（1280×720）、`iphone-port`（iPhone 13 直向）、`iphone-land`（iPhone 13 橫向）。iOS 是 Chromium 模擬，不是真的 Safari。

| 檔案 | 測什麼 | 用法 |
|---|---|---|
| `h.js` | 共用：開頁、開章、依策略自動遊玩、逐個選項檢查羈絆、等待狀態的函式 | — |
| `chain.js` | 完整 12 章連續遊玩：羈絆、羈絆門檻、結局、章節開始數值、已讀／解鎖；可隨機回溯 | `node chain.js desktop out ABCDRR 0.5`（A–D 指定路線、R 隨機；最後的數字＝每個選擇後回溯的機率）。一條路線約 4～5 分鐘，多條時分開並行跑，例：`node chain.js desktop out R` |
| `term.js` | 各終結：終結畫面、不解鎖下一章、回到上一個選擇、自動存檔；圖鑑編號 | `node term.js out desktop`（第三個參數可只跑名稱含某字的項目，例：`山怪`） |
| `saveload.js` | 存讀檔 12 項 | `node saveload.js desktop` |
| `pensieve.js` | 儲思盆：已讀、解鎖、沿用最近一次的數值 | `node pensieve.js desktop` |
| `stress.js` | 連點、選項中亂點、開關面板、旋轉 | `node stress.js desktop` |
| `endscr.js` | 完結頁／年級結算／終結畫面離開後「繼續」 | `node endscr.js desktop` |
| `rewind.js`、`rwstress.js` | 工具列「回溯」與壓力測試 | `node rewind.js desktop` |
| `sfx.js` | 介面音效：每個操作只出一個、出對的聲音 | `node sfx.js desktop` |
| `cgview.js` | 圖鑑 CG 檢視：遊戲畫面／原圖、關閉方式、轉向 | `node cgview.js iphone-port out` |
| `sprite.js` | 立繪遊戲內截圖：橫向、直向各一張，每列一套服裝、每欄一個表情。可以直接看還沒放進 `assets` 的合成結果 | `node sprite.js draconia sad,happy <合成輸出資料夾>`（只看現有的圖寫 `-`） |
| `offline.js` | 離線下載：a 下載、暫停、接續、斷線遊玩；b 空間不足、更新提示、更新到一半斷線、語音增減、刪除；c 當機防護（網路停住、儲存空間沒回應、檔案被清掉、無痕模式、新版抓不齊）。自己開伺服器模擬斷線與網站更新，不用 8765；先跑過 `make_offline_list.mjs` | `node offline.js iphone-port a`（三段可同時跑，各約 1 分鐘；不寫＝全部） |
| `perf.js` | 卡頓：CPU 降速模擬手機，點擊反應、面板開啟、畫面停頓（只列數字，不判斷過不過） | `node perf.js iphone-port 4` |
| `analyze.mjs` | 靜態分析：沿每條路線模擬舞台，找合流時立繪不一致、說話者不在場、服裝、日夜用字；輸出每個選擇的分支開頭與合流點 | `node analyze.mjs out` → `out/static_report.txt`、`out/choice_review.txt` |

- 輸出資料夾不用先建立；沒寫時放在 `tools/test/out/`（不進版控）。
- 測試要網址加 `?debug=1`（`h.js` 已處理）。
- 有 ✗ 時結束碼是 1。`chain.js` 的「選項與台詞不一致」有已知的刻意改寫，只列出、不算失敗。

## 環境變數

| 變數 | 用途 |
|---|---|
| `SEED=數字` | 隨機路線的種子。`chain.js`、`pensieve.js` 開頭會印出這次的 `SEED`，失敗時用同一個數字重跑，選擇會完全一樣 |
| `SLOW=4` | 模擬慢 4 倍的機器。測試改過之後用它跑一次，確認不是靠機器夠快才過 |
| `VN_URL=網址` | 換伺服器，例：`VN_URL=http://localhost:9000/index.html` |

## 寫測試時要注意

- **等狀態，不要等固定秒數**：用 `h.js` 的 `playing`（台詞已出現）、`slots`（存檔格 6 格到齊）、`panelMsg`（面板訊息）、`autosaved`（自動存檔已寫入）。
- **找按鈕和量位置要在同一步**：畫面可能在兩步之間重畫，先找到再量就會點空（做法見 `offline.js` 的 `btn`）。只出現幾秒的提示，由頁面自己記錄（`watchDone`），不要等截圖後再讀。
- **換網路狀況前先關掉卡住的連線**（`offline.js` 的 `net`）：瀏覽器對同一個網站只有 6 條連線，上一項卡住的會影響下一項。
- **點選項前用 `choiceReady`**：選項剛出現的 0.35 秒內，引擎刻意不接受點擊（防連點誤選）。
- **要停在劇情半路**：用 `play()` 的 `until`，不要用 `maxMs`（機器快慢會停在不同地方）。
- **編號、頁數從 `story.js` 算**，不要寫死；**亂數用 `H.rand()`**，不要用 `Math.random()`。
