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
   - 同步更新 `engine/core.js` 的 `VERSION`（首頁右下角顯示的版本號）
   - 版本號改好之後、commit 之前跑 `node tools/make_offline_list.mjs`，重做 `offline.json`（離線下載的檔案清單）。**只要動過 `index.html`、`engine/`、`story/`、`assets/` 就要跑，版本號沒變也一樣**：清單和網站上的檔案對不上，玩家的離線下載會失敗
   - 在 README「版本」段落最上方加一條紀錄（中文，寫清楚這版改了什麼）
   - 很小的修正（例如改一個字）維持目前版本號，不加新版本
   - README 的版本紀錄超過約 15 條時，把最舊的整段小版本號（例如整個 v1.4.x）移到 `CHANGELOG.md` 最上方，文字不改，並更新兩邊與本表的「vX.Y.Z 以前」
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
| `sw.js`、`offline.json` | 離線下載：沒有網路時怎麼給檔案、檔案清單（由 `tools/make_offline_list.mjs` 產生，勿手改） |
| `manifest.webmanifest` | 網站設定檔：名稱、短名稱「Draconia's Story」、App 模式開啟、圖示（含 Android 可裁切） |
| `engine/core.js` | 共用：版面尺寸 `LAYOUT`（橫 1280×720、直 720×1280）、全域狀態 `G`、`sf`（系統檔，存 localStorage）、`db`（IndexedDB）、設定 `cfg()`、`tap()` 點擊包裝、`fit()` 轉向縮放 |
| `engine/parser.js` | 劇本解析：把 `story/*.txt` 轉成指令陣列（ops） |
| `engine/player.js` | 播放器：執行 ops、旗標、存讀檔、自動存檔、回溯、章節開始／結束、終結、續玩 |
| `engine/stage.js` | 舞台：背景、立繪（自動排位）、服裝、CG（含焦點裁切） |
| `engine/ui.js` | 對話框、選項、工具列、面板（`panel()`）、確認框、輸入綁定 |
| `engine/screens.js` | 各畫面：首頁、存讀檔、儲思盆、圖鑑與 CG 檢視、設定、章節卡、章節完結／年級結算／終結畫面 |
| `engine/audio.js` | 音樂、效果音、語音、介面音效 |
| `engine/backup.js` | 存檔代碼：匯出／匯入（設定底欄），見 `docs/engine_notes.md` |
| `engine/offline.js`、`offline_ui.js` | 離線下載：下載／更新／刪除、面板與首頁右下角的更新提示，見 `docs/engine_notes.md` |
| `engine/deco.js` | 裝飾元件（封蠟、鎖、卡片框、星芒） |
| `engine/style/theme.css`、`screens.css` | 外觀 |
| `story/*.txt`、`story/story.js` | 劇本與設定（章節、角色、表情、服裝、CG、結局）。語法見 `story/README.md` |
| `docs/` | `characters.md` 角色、`writing_rules.md` 劇本寫作規則、`sprite_spec.md` 立繪規格與收圖處理、`engine_notes.md` 引擎筆記、`voice_script/` 語音英文譯稿（`README.md` 規則與各角色的聲音，其餘依角色分檔，例：`draconia.md`） |
| `CHANGELOG.md` | v1.7.4 以前的版本紀錄（新紀錄寫在 README） |
| `tools/check_story.mjs` | 劇本檢查（每次動劇本都要跑） |
| `tools/make_offline_list.mjs` | 重做離線下載的檔案清單（推送前跑；`--check` 只檢查） |
| `.claude/skills/sprite-expression/` | 專案 skill：收到立繪時的流程（修透底、轉 WebP、合成表情、新服裝、遊戲截圖） |
| `tools/fix_sprite.py` | 立繪修透底、轉 WebP（`--keep`：不補透底） |
| `tools/compose_sprite.py`、`sprite_faces.json` | 立繪「只換五官」合成、各角色的臉部範圍 |
| `tools/make_*.py/js` | 字型分片、佔位立繪／頭像、暫代背景、回憶圖層與回憶版背景（圖層在 `tools/layers/`）、紋理、羽毛筆等產生器 |
| `tools/test/` | 自動化測試（Playwright），用法見 `tools/test/README.md`；輸出在 `tools/test/out/`，不進版控 |

網址加 `?debug=1` 是測試模式：圖鑑可全部解鎖、主控台顯示數值，並開放 `window.VN = { P }`、`window.VN_TRACE`（條件判斷紀錄）、`window.VN_SFX`（播過的介面音效），自動化測試都靠這些。

---

## 三、引擎重點

細節（ops、旗標、系統檔、快照、回溯、終結、續玩、轉向、介面音效、圖鑑）見 `docs/engine_notes.md`，改引擎前先讀相關段落。最常踩到的：
- **儲思盆**選章一律用 `sf.chStart[id]`（最近一次抵達該章時的數值）。**使用者特別在意。**
- 選項的旗標效果在**選下去時**才寫入；終結不寫 `end_y1`、不解鎖下一章、不標記已讀。
- 跨年級：進新年級第一章時 `bond` 重設為 `story.yearStart[年級].bond`，其他旗標保留。
- 劇本改動靠快照指紋 `relocate()` 找回位置，所以 **`@scene` id、標籤、旗標名稱不可改**。
- `G.onResize` 的處理函式裡不要同步刪陣列元素，延後到 `setTimeout`。
- **離線下載**：`sw.js` 卡住，下載過的玩家就打不開遊戲。改 `sw.js` 或 `engine/offline*.js` 時，每個等待都要有時間上限和退路，改完一定要跑 `tools/test/offline.js`。
- iOS：面板紋理用預先做好的圖片，不用 `feTurbulence`；「加到主畫面」的存檔與 Safari 分開（使用者已接受）。

---

## 四、劇本與資產

**套用劇本（Claude Doc → 引擎劇本）**
- 劇本寫在 Claude Doc《X 年級劇本》（每章一個分頁、頂端有版本紀錄）。劇本聊天室不再交 txt，由 Claude Code 讀文件轉成 `story/chN_xx.txt`。
- 讀文件：用 Claude Docs 的 `export`。結果夠大時會自動存成檔案（tool-results），再用程式解碼；小分頁可用 `read` 的 XML。匯出每分鐘約限 9 次。
- **新章節**：照文件完整轉檔、完整測試。文件沒寫的演出由 Claude Code 判斷，回報時列出補了什麼，讓劇本聊天室補進文件。
- **已轉檔的章節**（一年級十二章，以及之後轉過的章節）：以 repo 的 txt 為底，只改版本紀錄那一行說的對應幾行，**不要從文件整章重新轉檔**（現有 txt 已逐句比對、測試過）。保留現有的 `@scene` id、標籤、旗標名稱（舊存檔靠它們）。
- 回報時註明轉的是「第 N 章第 M 版」，劇本聊天室會在版本紀錄註明「已轉檔」。
- **每次轉檔都要做的檢查**：① `check_story`；② 流程：每個選項接到正確的後續、每條分支結尾都有 `@jump` 回合流點（沒有掉進下一個選項或標籤）、條件分支讀的旗標都有地方設定且值對得上、終結結局只由指定選項觸發；③ 立繪：台上最多 3 人、沒有重複登場、沒有對不在場的角色下指令。
- **`story.js` 的資料來源**：章名、年級結局與終結結局（id、名稱、語句、CG）、CG 名稱以劇本文件的總覽分頁和各章附註為準；轉檔時同步，兩邊不一致時以文件為準並回報。圖鑑提示（`cgs` 的 `ch`、`hint`、結局的 `years`）以 Claude Doc《X 年級圖鑑觸發條件》為準，新章節的 CG 要補 `ch`，有條件的要請 Lawch 在文件寫提示。
- **旗標命名**：一年級 `c章_事件`（維持原名）；二年級起 `y年級c章_事件`（例：`y2c3_xxx`）。
- 文件格式（旁白：、［角色 登場，表情 x］、【選擇 N】、（A）～（合流）、［若 …］、【CG】、［效果音 x］、［BGM：x］等）見交給劇本聊天室的指令；`@` 指令語法見 `story/README.md`。
- 套用後跑 `node tools/check_story.mjs`（要顯示「全部正確」），把結構問題（少合流、缺表情、缺背景、超字數）回報給使用者，讓劇本聊天室修文件。
- 效果音、背景音樂：**劇本文件的標記是唯一依據**（`［BGM：名稱］`→`@bgm 名稱`、`［BGM：停］`→`@bgm stop`、`［BGM：停，3 秒淡出］`→`@bgm stop fade=3000`、`［效果音 名稱］`→`@se`；舊寫法 `［音樂 …］` 同樣照轉），轉檔時照劇本寫，不再對照《音樂與效果音清單》（清單只管曲目與音檔）。
- 也可能收到 zip（`story/*.txt`、`story.js`、說明文件）：解壓到暫存資料夾 → 比對差異 → 覆蓋 → 檢查 → 回報；有說明就先照說明處理。

**收到圖片時**
- 立繪：用 `sprite-expression` skill（修透底、合成新表情到每套服裝、為新服裝補齊表情）。Lawch 上傳 Grok 去背的透明 PNG（1008×1792）。只修透底時跑 `python3 tools/fix_sprite.py <來源.png> <輸出.webp> <檢查圖.png>`（修透底、轉 WebP、出檢查圖），**不移位、不縮放、不調色**，再做遊戲內截圖（橫向、直向）並給意見。詳細做法見 `docs/sprite_spec.md` 第六節。
- 背景：對照《背景生圖指令》與劇本（代號、用到它的場景的日夜與描寫）檢查 → 1408×1408 WebP（Grok 方形最高解析度，不放大，品質約 90）→ 截圖確認裁切。收到的不是 1408 方圖時照原尺寸轉檔，不要放大。
- CG：對照《CG 生圖指令》與劇本的【CG】段落（在場角色、服裝、地點、台詞、id）檢查；並檢查**哈利視角**：畫面裡沒有哈利的臉或身體，如果露出手，構圖上確實需要（規則見 `docs/writing_rules.md` 第七節）→ 1408×1408 WebP（不放大，品質約 90）→ 由 Claude Code 決定 `pos` 焦點，原則是橫向、直向裁切後盡可能保持人物完整 → 遊戲與圖鑑截圖。
- 系統介面：直接轉 WebP（需要透明的先去背）；網站圖示維持 PNG／SVG。

**音檔**
- 聊天室的試聽 Artifact 把 mp3 以 base64 嵌在頁面裡：用 Artifact `read` 存下整頁，再用程式取出使用者選的版本，裁頭尾空白、統一音量、改檔名。
- 劇情效果音 `assets/sound/<名稱>.mp3`；背景音樂 `assets/bgm/<名稱>.mp3`（整首循環）；介面音效 `assets/sound/ui_*.wav`。

**語音（ElevenLabs）**
- 用 ElevenLabs API 生成（`api.elevenlabs.io` 由雲端環境代為驗證），模型 `eleven_v4`。各角色的聲音與 ID 見 `docs/voice_script/README.md`。
- 譯稿：英文台詞由 Claude Code 翻譯，寫在 `docs/voice_script/<角色>.md`（規則見該資料夾的 `README.md`：語氣標籤可疊加兩個或句中轉折一次、不用星號與波浪號；台詞本身不是叫聲時不用 `[screaming]`，改用 `[panicked][shouting]`，否則開頭可能多一聲尖叫）。外部校對（Antigravity 或 Gemini）、Lawch 確認後才生成。
- 生成：一次一個角色（或先試幾章），做試聽 Artifact 給 Lawch 聽；要重生成的句子逐句調整，定案後才放進遊戲。生成前後查 `/v1/user/subscription`，回報扣了多少點。
- 下載後：裁頭尾空白、`loudnorm` -16 LUFS、單聲道 96kbps → `assets/voice/<角色>_<章>_<編號>.mp3`（例：`draconia_ch1_01_016`），編號對應譯稿；中英文與標籤都相同的句子共用同一個音檔。
- 劇本：在台詞前一行加 `@voice 檔名`，不改台詞文字；插入後用程式確認每個 `@voice` 都在正確說話者的台詞前、檔案都存在。

**資產規格**
- 立繪：`assets/chara/<角色>/[<服裝>/]<表情>.webp`，規格見 `docs/sprite_spec.md`。服裝資料夾名要和 `story.js` 的 `outfits` 一致（曾有 `slytherin_winter` 對 `winter` 的錯）。缺圖用 `tools/make_placeholders.py` 補佔位圖。
- CG：`assets/cg/<id>.webp`，1408×1408（Grok 方形最高解析度，不放大）。`story.js` 設 `pos`（例如 `"50% 4%"`）作為裁切焦點，橫向、直向共用；直向需要不同焦點時另設 `posP`；由 Claude Code 決定，原則是盡可能保持人物完整。
- 背景：`assets/bg/<名稱>.webp`，1408×1408。同一地點有多個時段版本才加 `_day`／`_night`／`_sunset`，代號清單見 `docs/writing_rules.md` 第六節；轉檔時依場景時段選用。舊名稱在 `stage.js` 的 `BG_RENAMED` 對照。收到不是 1408 的圖不要自行縮放。
  - **回憶版**（`<原名>_memory`）：回憶場景的背景不另外生圖，用 `python3 tools/make_memory_bg.py <原名>` 把 `tools/layers/memory_layer.png`（只供合成，遊戲不讀取）疊在原圖上。轉檔時劇本寫了 `_memory` 代號而 `assets/bg` 沒有這張，就自動合成並放進 `assets/bg`。
  - 只去掉結尾的 `_memory`，時段要保留（`entrance_hall_night_memory` 的底圖是 `entrance_hall_night`）。底圖不存在時不要用別張代替，回報給使用者。底圖換了新版，`_memory` 版也要重新合成。
  - 合成後截圖檢查橫向和直向。底圖太亮（例如 `grounds_snow`）、霧看不清楚時回報給使用者，不要自己調圖層。使用者要求調整時改 `tools/make_memory_layer.py` 的數值重做圖層，現有的 `_memory` 背景全部重新合成。
- 字型：思源宋體分片，範圍是 Big5（約 1.3 萬字）。範圍內的字不重做也不會缺，但新字會多下載分片；範圍外的罕用字、簡體字要重做才有（重做時會自動收進）；新章節轉檔後用 `tools/make_font.py` 重做，每章下載量才維持約 3 MB（需要 Ubuntu 套件 `fonts-noto-cjk` 與 `pip install fonttools brotli`）；`fonts.css` 是產生出來的，請勿手改。

---

## 五、測試（摘要）

- 劇本檢查：`node tools/check_story.mjs`，每次動到劇本或 `story.js` 都要跑，要顯示「全部正確」。
- 自動化測試：`tools/test/`，先在 repo 根目錄開 `python3 -m http.server 8765`；模式有 `desktop`、`iphone-port`、`iphone-land`。各檔用途、環境變數（`SEED` 重現隨機路線、`SLOW` 模擬慢機器、`VN_URL` 換網址）與寫測試的注意事項見 `tools/test/README.md`。改過測試後用 `SLOW=4` 跑一次，確認不是靠機器夠快才過。
- 完整測試（新章節或大改動，三種模式都要跑）要確認：引擎無錯誤／卡死；選項與後續劇情、合流對得上（讀 `analyze.mjs` 的輸出）；羈絆增減與門檻正確（`chain.js`）；各結局、終結可到達且能回到上一個選擇；存讀檔；章節與圖鑑解鎖（讀完才標記已讀）；儲思盆沿用最近一次的數值；回溯；立繪與合流舞台一致；沒有卡頓（`perf.js`）；改過離線下載、`sw.js`、首頁或新增了載入檔案的方式時，離線下載也要測（`offline.js`，不用開 8765）。
- 已知誤報（都人工確認過）：
  - `chain.js`「選項與台詞不一致」：ch1_05（「我去了。」）、ch1_10（「那晚，妳為什麼會在那裡？」那一題）各一處是刻意改寫；只會列出，不算失敗。
  - `analyze.mjs`「合流時舞台不一致」「說話者不在場」是刻意安排。
  - `analyze.mjs`「換表情但角色不在場」：ch1_10 的 8 處（`*c10_team_a`、`c10_ask_a|b`）是分析工具沒有把兩處 `@if c9_route == 1` 連起來看，實際遊玩時馬份一定在場。
