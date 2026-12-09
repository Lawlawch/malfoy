# 引擎筆記（給 Claude Code）

改引擎前先讀相關段落。

### 劇本指令
- 指令：`@scene @bg @show @face @outfit @hide @hideall @wait @bgm @se @voice @choice @if/@elif/@else/@endif @jump @set @bond @showcg @hidecg @cg @ending @tag @hint @end` 等，完整語法見 `story/README.md`。
- parser 產生的 ops：`text`、`choice`（opts 有 text、fx、target）、`jf`（條件不成立就跳）、`j`、`jump`、`unlock`（`kind` 是 `cg` 或 `ending`）、`end`、`scene`，舞台指令另有對應的 op。
- 選項的旗標效果（fx）在**選下去時**才寫入。

### 旗標與數值
- `bond`：羈絆，0–100。
- `end_y1`：一年級結局。終結**不會**寫入這個旗標。
- 服裝存在旗標裡，會跨章沿用。
- 羈絆門檻是 `@if bond >= N`。
- **跨年級**：進入新年級第一章時，`bond` 重設為 `story.yearStart[年級].bond`（沒寫就用 `initialFlags`），其他旗標全部保留（`yearEntry()`）。在 `endChapter` 寫入下一章的 `chStart` 時套用；`startChapter` 沒有 `chStart` 時由 `entryFlags()` 從上一章的 `chEnd`／`chStart` 推算。

### 系統檔 `sf`（localStorage）
| 欄位 | 內容 |
|---|---|
| `unlocked` | 已解鎖章節 |
| `done` | 已讀完章節 |
| `chStart[章]` | 最近一次抵達該章時的數值，儲思盆用 |
| `chEnd[章]` | 最近一次讀完該章時的數值。下一章晚於玩家通關才上線時，進入下一章改用這份；更舊的系統檔沒有，退而用上一章的 `chStart` |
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

### 回溯
- 快照帶著 `lc`（上一個選擇的快照，裡面不再帶 `lc`）。
- 在台詞中按，回到 `P.lastChoice`；停在選項上按（`P.atChoice`），回到 `P.snap.lc`。
- 每章開始時清空，不跨章。
- 按鈕變灰的時機：章節開頭、本章第一個選項、剛回溯完、終結後按了「回到上一個選擇」。
- 舊存檔沒有 `lc`，要做過下一個選擇才能回溯。

### 終結
- 定義：`story.cgs.ending` 裡 `terminal: true` 的項目（`end_ward`、`end_death`、`end_mirror`），各有一張 `cg`。
- 觸發後：
  - 自動存檔改寫成觸發終結的那個選擇
  - 不解鎖下一章、不標記已讀、不寫 `end_y`、不改儲思盆的開始數值
  - 顯示暗紅色終結畫面，按鈕是：返回標題／儲思盆／回到上一個選擇
- 終結 CG 只列在圖鑑的「結局」分頁。
- `check_story` 會檢查：終結分支裡不能再有 `@choice`；終結的 `cg` 必須存在。

### 章節完結與續玩
- 年級最後一章（有年級結局時）：最後一句之後不出章節完結頁，直接播結局過渡畫面 `showEndingTransition`（結局 CG 微放大＋光暈＋光點，背景音樂 `ending`，10 秒（掃光同步放慢）、點擊可略過），再進年級結算（`ending` 不中斷）。在年級結算頁點 CG 會重看過渡畫面（疊在結算頁上，`ending` 不重播）。
- 完成章節時寫入 `sf.endScr`，格式是 `{ k: "ch" | "yr" | "term", ch, end?, id? }`。
- 首頁按「繼續」會重開完結頁、年級結算或終結畫面。
- 開始玩下一句時，`commitAutosave` 會清掉 `endScr`。讀檔、`startChapter` 也會清掉。

### 儲思盆
- 選章時一律用 `sf.chStart[id]`，也就是最近一次抵達該章時的數值。**這點很重要，使用者特別在意。**

### 版面與轉向
- 有兩套座標：`.land` 和 `.port`。`fit()` 轉向後依序呼叫 `G.onResize` 裡的函式。
- **注意**：不要在 `onResize` 的處理函式裡同步刪除陣列元素，要延後到 `setTimeout` 再刪。同步刪除會讓下一個處理函式被跳過。

### 介面音效
- 檔案：`assets/sound/ui_*.wav`，共 8 個（另有 `ui_slide` 拉條、`ui_chapter` 章名，不在下列優先順序內）。介面音效、劇本 `@se`、背景音樂、語音都用 Web Audio（不支援時退回 `new Audio()`）。背景音樂改用 Web Audio 是為了不出現在 iOS 控制中心，且淡入淡出在 iPhone 上也有效；只快取最近 3 首。
- 一次點擊只播一個聲音，先收集再播。優先順序：
  `ui_choice` ＞ `ui_save` ＞ `ui_open`／`ui_close`／`ui_page` ＞ `ui_click`
- 一般按鈕的點擊聲，在 `document` 的捕獲階段統一處理（`CLICKABLE` 選擇器）。
- `uiCancel()`：存檔要等寫入成功才出聲，用它取消點擊當下的聲音。
- 不出聲的情況：推進劇情、停用的按鈕、點目前所在的分頁。

### 語音
- `@voice 檔名` 放在台詞前一行，檔案 `assets/voice/<角色>_<章>_<編號>.mp3`（編號對應 `docs/voice_script/` 的譯稿）。
- 用 Web Audio 播放，解碼後的語音快取最近 8 句；播到某句時預先下載、解碼後面 3 句（`prefetchNextVoice`）。
- 換到下一句就停掉上一句的語音；略過模式不播語音；自動模式會等語音播完才前進。

### 圖鑑 CG 檢視
- 預設是「遊戲畫面」：橫向 16:9、直向 9:16，依 `pos` 焦點裁切。可切換成「原圖」方框，每次打開都從遊戲畫面開始。

### 標題與圖示
- 遊戲名稱《Draconia's Story｜鉑金色的馬份》。首頁主標「鉑金色的馬份」用鉑金漸層；副標「DRACONIA'S STORY」用花體字 Pinyon Script（`assets/font/pinyon-script.woff2`，授權 SIL OFL）。
- 圖示放在 `assets/icon/`，有 favicon、apple-touch-icon、192／512 尺寸、SVG。

### 已知的 iOS 注意事項
- 面板紋理用預先做好的圖片（`tools/make_textures.js`），不用 `feTurbulence`，因為後者在 iOS WebKit 會卡。
- iOS 的「加到主畫面」預設用網頁 App 模式開，它的存檔和 Safari 裡的存檔是分開的。使用者已知道並接受。
