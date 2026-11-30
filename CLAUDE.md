# Draconia's Story｜鉑金色的馬份：給 Claude Code 的維護說明

哈利波特同人視覺小說的網頁引擎。純靜態網站，沒有建置步驟，用 GitHub Pages 發布（`main` 分支根目錄）。
使用者是 Lawch，**一律用繁體中文回覆**。劇本由劇本聊天室寫在 Claude Doc，Claude Code 讀文件轉成引擎劇本；圖片、音檔由生圖聊天室、音效聊天室做好後交過來。

---

## 一、工作規則（必守）

1. **先分析、後動手**：使用者列出要改的東西時，先分析可行性、給建議（必要時附設計圖或截圖），等確認後才改。規格已經很明確的小改動可以直接做。
2. **沒說「推送」絕對不推送**：只有使用者明確說「推送」才 commit + push。改完先停在本機，回報改了什麼，並問版本號。推送目標是 `main`（使用者已同意，不用推送到雲端工作階段的 `claude/*` 分支）。環境會自動跳出「請提交並推送」的提醒（stop hook），讓它照常出現即可，但不要因為它而提交或推送，仍然要等使用者說「推送」；也不用向使用者回報這個提醒。
3. **推送前**：確認 `origin` 正確（`https://github.com/Lawlawch/malfoy`）、`git fetch`、檢查 `HEAD..origin/main` 沒有遠端新提交，**不可 force push**。
4. **版本號由使用者決定**。每次回報「改完、等推送」時，都要附上版本號建議：小改動（改字、只改文件、小修正）維持現有版本號；功能或內容的改動升級版本（小功能 +0.0.1，大改動、新章節 +0.1.0）。每次推送都要：
   - 更新 `README.md` 第一行標題的版本號
   - 在 README「版本」段落最上方加一條紀錄（中文，寫清楚這版改了什麼）
   - 很小的修正（例如改一個字）維持目前版本號，不加新版本
5. **Commit 訊息**：中文，第一行是 `vX.Y.Z：一句話摘要`，下面用條列寫重點。
6. **劇本內容**：照劇本文件忠實轉檔，不改寫文字。只修明顯的結構錯誤（例如少了跳轉、標籤打錯），而且要回報給使用者，讓他同步到劇本聊天室。
7. **測試份量**：
   - 小改動（改字、單一劇本小修）：只跑 `node tools/check_story.mjs`
   - 新章節或大改動：完整測試（網頁、iPhone 直向、iPhone 橫向，見「五、測試」）
   - 使用者說「不用測試」：就不測
   - 覺得需要測試但使用者沒提時，可以問
8. **回報**：用繁體中文，先講結果，再列重點；說明限制（例如 iOS 只能用 Chromium 模擬，不是真的 Safari）。

---

## 二、目錄

| 位置 | 內容 |
|---|---|
| `index.html` | 入口：載入畫面、字型、圖示、網站設定檔、引擎 |
| `manifest.webmanifest` | 網站設定檔：名稱、短名稱「Draconia's Story」、App 模式開啟、圖示（含 Android 可裁切） |
| `engine/core.js` | 共用：版面尺寸 `LAYOUT`（橫 1280×720、直 720×1280）、全域狀態 `G`、`sf`（系統檔，存 localStorage）、`db`（IndexedDB）、設定 `cfg()`、`tap()` 點擊包裝、`fit()` 轉向縮放 |
| `engine/parser.js` | 劇本解析：把 `story/*.txt` 轉成指令陣列（ops） |
| `engine/player.js` | 播放器：執行 ops、旗標、存讀檔、自動存檔、回溯、章節開始／結束、終結、續玩 |
| `engine/stage.js` | 舞台：背景、立繪（自動排位）、服裝、CG（含焦點裁切） |
| `engine/ui.js` | 對話框、選項、工具列、面板（`panel()`）、確認框、輸入綁定 |
| `engine/screens.js` | 各畫面：首頁、存讀檔、儲思盆、圖鑑與 CG 檢視、設定、章節卡、章節完結／年級結算／終結畫面 |
| `engine/audio.js` | 音樂、效果音、語音、介面音效 |
| `engine/deco.js` | 裝飾元件（封蠟、鎖、卡片框、星芒） |
| `engine/style/theme.css`、`screens.css` | 外觀 |
| `story/*.txt`、`story/story.js` | 劇本與設定（章節、角色、表情、服裝、CG、結局）。語法見 `story/README.md` |
| `docs/` | 角色設定、劇本寫作規則、立繪規格 |
| `tools/check_story.mjs` | 劇本檢查（每次動劇本都要跑） |
| `tools/fix_sprite.py` | 立繪修透底、轉 WebP |
| `tools/make_*.py/js` | 字型分片、佔位立繪／頭像、暫代背景、紋理、羽毛筆等產生器 |
| `tools/test/` | 自動化測試（Playwright），用法見 `tools/test/README.md` |

網址加 `?debug=1` 是測試模式：圖鑑可全部解鎖、主控台顯示數值，並開放 `window.VN = { P }`、`window.VN_TRACE`（條件判斷紀錄）、`window.VN_SFX`（播過的介面音效），自動化測試都靠這些。

---

## 三、引擎重點（改之前先懂這些）

### 劇本指令
- 指令：`@scene @bg @show @face @outfit @hide @choice @if/@elif/@else/@endif @jump @set @showcg @hidecg @ending @tag @se` 等，完整語法見 `story/README.md`。
- parser 產生的 ops：`text`、`choice`（opts 有 text、fx、target）、`jf`（條件不成立就跳）、`j`、`jump`、`unlock`（`kind` 是 `cg` 或 `ending`）、`end`、`scene`，舞台指令另有對應的 op。
- 選項的旗標效果（fx）在**選下去時**才寫入。

### 旗標與數值
- `bond`：羈絆，0–100。
- `end_y1`：一年級結局。終結**不會**寫入這個旗標。
- 服裝存在旗標裡，會跨章沿用。
- 羈絆門檻是 `@if bond >= N`。
- **跨年級**（v0.7.5）：進入新年級第一章時，`bond` 重設為 `story.yearStart[年級].bond`（沒寫就用 `initialFlags`），其他旗標全部保留（`yearEntry()`）。在 `endChapter` 寫入下一章的 `chStart` 時套用；`startChapter` 沒有 `chStart` 時由 `entryFlags()` 從上一章的 `chEnd`／`chStart` 推算。

### 系統檔 `sf`（localStorage）
| 欄位 | 內容 |
|---|---|
| `unlocked` | 已解鎖章節 |
| `done` | 已讀完章節 |
| `chStart[章]` | 最近一次抵達該章時的數值，儲思盆用 |
| `chEnd[章]` | 最近一次讀完該章時的數值（v0.7.5）。下一章晚於玩家通關才上線時，進入下一章改用這份；更舊的系統檔沒有，退而用上一章的 `chStart` |
| `head` | 進度 |
| `endScr` | 停在哪個完結畫面，見下面「章節完結與續玩」 |
| `cont` | 舊版續玩，仍相容 |
| `endings` | 已解鎖結局 |
| `cgsSeen` | 已看過的 CG |
| `cfg` | 設定 |

存檔放在 IndexedDB：`snap` 存快照，`meta` 存縮圖和說明；手動存檔格是 `m1…`，自動存檔是 `auto`。

### 快照
- 每句台詞和每個選擇都會 `capture()`，內容包括 pc、旗標、舞台，以及一個指紋 `fp`。
- 劇本改動後，用指紋重新定位 `relocate()`，所以改字不影響舊存檔。
- 選項快照讀回時，會重新顯示最後一句和選項。

### 回溯（v0.7.1，只退一步）
- 快照帶著 `lc`（上一個選擇的快照，裡面不再帶 `lc`）。
- 在台詞中按，回到 `P.lastChoice`；停在選項上按（`P.atChoice`），回到 `P.snap.lc`。
- 每章開始時清空，不跨章。
- 按鈕變灰的時機：章節開頭、本章第一個選項、剛回溯完、終結後按了「回到上一個選擇」。
- 舊存檔沒有 `lc`，要做過下一個選擇才能回溯。

### 終結（v0.7.0）
- 定義：`story.cgs.ending` 裡 `terminal: true` 的項目（`end_ward`、`end_death`、`end_mirror`），各有一張 `cg`。
- 觸發後：
  - 自動存檔改寫成觸發終結的那個選擇
  - 不解鎖下一章、不標記已讀、不寫 `end_y`、不改儲思盆的開始數值
  - 顯示暗紅色終結畫面，按鈕是：返回標題／儲思盆／回到上一個選擇
- 終結 CG 只列在圖鑑的「結局 CG」分頁。
- `check_story` 會檢查：終結分支裡不能再有 `@choice`；終結的 `cg` 必須存在。

### 章節完結與續玩（v0.7.0）
- 年級最後一章（有年級結局時）：最後一句之後不出章節完結頁，直接播結局過渡畫面 `showEndingTransition`（結局 CG 微放大＋光暈＋光點，背景音樂 `ending`，5 秒、點擊可略過），再進年級結算（`ending` 不中斷）。在年級結算頁點 CG 會重看過渡畫面（疊在結算頁上，`ending` 不重播）。
- 完成章節時寫入 `sf.endScr`，格式是 `{ k: "ch" | "yr" | "term", ch, end?, id? }`。
- 首頁按「繼續」會重開完結頁、年級結算或終結畫面。
- 開始玩下一句時，`commitAutosave` 會清掉 `endScr`。讀檔、`startChapter` 也會清掉。

### 儲思盆
- 選章時一律用 `sf.chStart[id]`，也就是最近一次抵達該章時的數值。**這點很重要，使用者特別在意。**

### 版面與轉向
- 有兩套座標：`.land` 和 `.port`。`fit()` 轉向後依序呼叫 `G.onResize` 裡的函式。
- **注意**：不要在 `onResize` 的處理函式裡同步刪除陣列元素，要延後到 `setTimeout` 再刪。v0.7.4 修過這個問題：同步刪除會讓下一個處理函式被跳過。

### 介面音效（v0.7.3）
- 檔案：`assets/sound/ui_*.wav`，共 6 個。介面音效、劇本 `@se`、背景音樂（v1.2.5 起）都用 Web Audio；語音維持 `new Audio()`。背景音樂改用 Web Audio 是為了不出現在 iOS 控制中心，且淡入淡出在 iPhone 上也有效；只快取最近 3 首。
- 一次點擊只播一個聲音，先收集再播。優先順序：
  `ui_choice` ＞ `ui_save` ＞ `ui_open`／`ui_close`／`ui_page` ＞ `ui_click`
- 一般按鈕的點擊聲，在 `document` 的捕獲階段統一處理（`CLICKABLE` 選擇器）。
- `uiCancel()`：存檔要等寫入成功才出聲，用它取消點擊當下的聲音。
- 不出聲的情況：推進劇情、停用的按鈕、點目前所在的分頁。

### 圖鑑 CG 檢視（v0.7.4）
- 預設是「遊戲畫面」：橫向 16:9、直向 9:16，依 `pos` 焦點裁切。可切換成「原圖」方框，每次打開都從遊戲畫面開始。

### 標題與圖示（v0.7.2）
- 主標「鉑金色的馬份」用鉑金漸層；副標是花體字 Pinyon Script（`assets/font/pinyon-script.woff2`，授權 SIL OFL）。
- 圖示放在 `assets/icon/`，有 favicon、apple-touch-icon、192／512 尺寸、SVG。

### 已知的 iOS 注意事項
- 面板紋理用預先做好的圖片（`tools/make_textures.js`），不用 `feTurbulence`，因為後者在 iOS WebKit 會卡。
- iOS 的「加到主畫面」預設用網頁 App 模式開，它的存檔和 Safari 裡的存檔是分開的。使用者已知道並接受。

---

## 四、劇本與資產

**套用劇本（Claude Doc → 引擎劇本）**
- 劇本寫在 Claude Doc《X 年級劇本》（每章一個分頁、頂端有版本紀錄）。劇本聊天室不再交 txt，由 Claude Code 讀文件轉成 `story/chN_xx.txt`。
- 讀文件：用 Claude Docs 的 `export`。結果夠大時會自動存成檔案（tool-results），再用程式解碼；小分頁可用 `read` 的 XML。匯出每分鐘約限 9 次。
- **新章節**：照文件完整轉檔、完整測試。文件沒寫的演出由 Claude Code 判斷，回報時列出補了什麼，讓劇本聊天室補進文件。
- **已轉檔的章節**（一年級十二章，以及之後轉過的章節）：以 repo 的 txt 為底，只改版本紀錄那一行說的對應幾行，**不要從文件整章重新轉檔**（現有 txt 已逐句比對、測試過）。保留現有的 `@scene` id、標籤、旗標名稱（舊存檔靠它們）。
- 回報時註明轉的是「第 N 章第 M 版」，劇本聊天室會在版本紀錄註明「已轉檔」。
- **每次轉檔都要做的檢查**：① `check_story`；② 流程：每個選項接到正確的後續、每條分支結尾都有 `@jump` 回合流點（沒有掉進下一個選項或標籤）、條件分支讀的旗標都有地方設定且值對得上、終結結局只由指定選項觸發；③ 立繪：台上最多 3 人、沒有重複登場、沒有對不在場的角色下指令。
- **`story.js` 的資料來源**：章名、年級結局與終結結局（id、名稱、語句、CG）、CG 名稱以劇本文件的總覽分頁和各章附註為準；轉檔時同步，兩邊不一致時以文件為準並回報。
- **旗標命名**：一年級 `c章_事件`（維持原名）；二年級起 `y年級c章_事件`（例：`y2c3_xxx`）。
- 文件格式（旁白：、［角色 登場，表情 x］、【選擇 N】、（A）～（合流）、［若 …］、【CG】、［效果音 x］、［BGM：x］等）見交給劇本聊天室的指令；`@` 指令語法見 `story/README.md`。
- 套用後跑 `node tools/check_story.mjs`（要顯示「全部正確」），把結構問題（少合流、缺表情、缺背景、超字數）回報給使用者，讓劇本聊天室修文件。
- 效果音、背景音樂：**劇本文件的標記是唯一依據**（`［BGM：名稱］`→`@bgm 名稱`、`［BGM：停］`→`@bgm stop`、`［BGM：停，3 秒淡出］`→`@bgm stop fade=3000`、`［效果音 名稱］`→`@se`；舊寫法 `［音樂 …］` 同樣照轉），轉檔時照劇本寫，不再對照《音樂與效果音清單》（清單只管曲目與音檔）。
- 也可能收到 zip（`story/*.txt`、`story.js`、說明文件）：解壓到暫存資料夾 → 比對差異 → 覆蓋 → 檢查 → 回報；有說明就先照說明處理。

**收到圖片時**
- 立繪：Lawch 用 Grok 去背後上傳**透明 PNG**（1008×1792）。Claude Code 只做三件事，**不移位、不縮放、不調色**（同一套表情之間的細微位置差照原圖保留）：
  1. 修正透底：Grok 常把深色衣服內部弄成半透明。輪廓內縮 4px 以內、alpha > 100 的區域補成完全不透明，髮絲邊緣（輪廓外圈）保持原樣。做法：`inner = ndimage.binary_erosion(a > 100, iterations=4)`，`a = np.where(inner, 255, a)`。不要用 `binary_fill_holes`（會把頭髮和身體之間的縫隙也填滿）。
  2. 檢查：疊在亮粉紅（#FF00C8）、深色、白色底上看，衣服內部不可透色、不可有破洞。
  3. 轉成 1008×1792 透明 WebP（品質約 92、method 6），遊戲內截圖（橫向、直向）並給意見。
  - 1～3 用 `python3 tools/fix_sprite.py <來源.png> <輸出.webp> <檢查圖.png>` 一次做完（檢查圖是疊在粉紅、深色、白色底的並排圖）。
  - 例外：收到沒有去背的原圖（藍灰底）時，才由 Claude Code 去背。
- 背景：對照《背景生圖指令》與劇本（代號、用到它的場景的日夜與描寫）檢查 → 1408×1408 WebP（Grok 方形最高解析度，不放大，品質約 90）→ 截圖確認裁切。收到的不是 1408 方圖時照原尺寸轉檔，不要放大。
- CG：對照《CG 生圖指令》與劇本的【CG】段落（在場角色、服裝、地點、台詞、id）檢查；並檢查**哈利視角**：畫面裡沒有哈利的臉或身體，如果露出手，構圖上確實需要（規則見 `docs/writing_rules.md` 第七節）→ 1408×1408 WebP（不放大，品質約 90）→ 由 Claude Code 決定 `pos` 焦點，原則是橫向、直向裁切後盡可能保持人物完整 → 遊戲與圖鑑截圖。
- 系統介面：直接轉 WebP（需要透明的先去背）；網站圖示維持 PNG／SVG。

**音檔**
- 聊天室的試聽 Artifact 把 mp3 以 base64 嵌在頁面裡：用 Artifact `read` 存下整頁，再用程式取出使用者選的版本，裁頭尾空白、統一音量、改檔名。
- 劇情效果音 `assets/sound/<名稱>.mp3`；背景音樂 `assets/bgm/<名稱>.mp3`（整首循環）；介面音效 `assets/sound/ui_*.wav`。

**資產規格**
- 立繪：`assets/chara/<角色>/[<服裝>/]<表情>.webp`，1008×1792（9:16）透明 WebP；學生切在大腿中段、不見膝頭，大人切在臀部附近。其他尺寸收到時轉成 1008×1792。規格見 `docs/sprite_spec.md`。
  - 服裝資料夾名稱要跟 `story.js` 的 `outfits` 一致。曾經發生過壓縮檔裡叫 `slytherin_winter`，但 `story.js` 是 `winter` 的情況。
  - 缺圖時可以用 `tools/make_placeholders.py` 補佔位圖（已存在的檔案會跳過）。
- CG：`assets/cg/<id>.webp`，1408×1408（Grok 方形最高解析度，不放大）。（一年級 24 張已是 1408×1408。）`story.js` 設 `pos`（例如 `"50% 4%"`）作為裁切焦點，橫向、直向共用同一個焦點；由 Claude Code 決定，原則是盡可能保持人物完整。
- 背景：`assets/bg/<名稱>.webp`，1408×1408。同一地點有多個時段版本時才加 `_day`／`_night`／`_sunset`（例：`gryffindor_common_day`／`_night`、`library_day`／`_night`、`hagrid_hut_day`／`_night`、`gryffindor_dorm_day`／`_night`、`quidditch_pitch_day`／`_sunset`），其他維持單一名稱；轉檔時依場景時段選用。舊名稱在 `stage.js` 的 `BG_RENAMED` 對照，讓舊存檔讀得到。（一年級 35 張已是 1408×1408；`hospital_wing` 還是暫代圖。收到不是 1408 的圖不要自行縮放。）暫代背景產生器（`tools/make_placeholders.py`、`tools/make_scenes.js`）也輸出 1408。
- 字型：思源宋體分片。新增字之後用 `tools/make_font.py` 重做；`fonts.css` 是產生出來的，請勿手改。

---

## 五、測試（摘要）

- 劇本檢查：`node tools/check_story.mjs`，每次動到劇本或 `story.js` 都要跑，要顯示「全部正確」。
- 自動化測試：`tools/test/`，先在 repo 根目錄開 `python3 -m http.server 8765`；模式有 `desktop`、`iphone-port`、`iphone-land`。各檔用途見 `tools/test/README.md`。
- 完整測試（新章節或大改動，三種模式都要跑）要確認：引擎無錯誤／卡死；選項與後續劇情、合流對得上（讀 `analyze.mjs` 的輸出）；羈絆增減與門檻正確（`chain.js`）；各結局、終結可到達且能回到上一個選擇；存讀檔；章節與圖鑑解鎖（讀完才標記已讀）；儲思盆沿用最近一次的數值；回溯；立繪與合流舞台一致；沒有卡頓（`perf.js`）。
- 已知誤報：
  - `chain.js` 的「選項與台詞不一致」：ch1_09 第 61 行、ch1_10 第 251 行、ch1_05 第 772 行是改寫，不是錯。
  - `analyze.mjs` 的「合流時舞台不一致」「說話者不在場」都人工確認過，是刻意安排。
