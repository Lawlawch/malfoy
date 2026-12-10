# 語音英文譯稿（一年級）

語音用的英文台詞，依角色分檔。劇本文字以 `story/*.txt` 為準，這裡只管英文配音稿。

| 檔案 | 角色 | 聲音（ElevenLabs，模型 `eleven_v4`） | 狀態 |
|---|---|---|---|
| [`draconia.md`](draconia.md) | 馬份（跩珂妮雅） | Elowen（`3bMMFnv44fDwVPsFtKwZ`） | 第一至十二章已生成 |
| [`ron.md`](ron.md) | 榮恩 | Leo（`e9aG5hBFsYhmXeNr5KaG`） | 第一至十二章已生成 |
| [`hermione.md`](hermione.md) | 妙麗 | Emmaline（`nDJIICjR9zfJExIFeSCN`） | 第一至十二章已生成 |
| [`pansy.md`](pansy.md) | 潘西 | Cass（`WbwwsO6cCyUItWWlHOKN`） | 第一至十二章已生成 |
| [`hagrid.md`](hagrid.md) | 海格 | Matthew Schmitz（`4Vl3K2x290GidNvuaLm7`） | 第一至十二章已生成 |
| [`dumbledore.md`](dumbledore.md) | 鄧不利多 | Eldrin（`LvmvHEBEmMJBJw9UuhwO`） | 第一至十二章已生成 |
| [`snape.md`](snape.md) | 石內卜 | Lance Blackwood（`agL69Vji082CshT65Tcy`） | 第一至十二章已生成 |
| [`mcgonagall.md`](mcgonagall.md) | 麥教授 | Asha（`UjprAOteKt2kCnWActec`） | 第一至十二章已生成 |
| [`neville.md`](neville.md) | 奈威 | Peter（`bTrXJpbeuC5KgriLhQeC`） | 第一至十二章已生成 |
| [`quirrell.md`](quirrell.md) | 奎若 | Professor Nathaniel Mandrake（`dUercWozs0yhe4xBCgZ0`） | 第一至十二章已生成 |
| [`voldemort.md`](voldemort.md) | 佛地魔（含 ？？？） | Victor（`ttNi9wVM8M97tsxE7PFZ`） | 第一至十二章已生成 |
| [`sorting_hat.md`](sorting_hat.md) | 分類帽 | Elderon（`NwyAvGnfbFoNNEi4UuTq`） | 第一至十二章已生成 |
| [`ollivander.md`](ollivander.md) | 奧利凡德 | Gerald（`fGIZlgPQ75MMlvQ6WxgY`） | 第一至十二章已生成 |
| [`wood.md`](wood.md) | 木透 | Crofty（`keLVje3aBMuRpxuu0bqO`） | 第一至十二章已生成 |
| [`filch.md`](filch.md) | 飛七 | Gravel Midnight（`M5E055lOUxMi0kJpGyE9`） | 第一至十二章已生成 |
| [`peeves.md`](peeves.md) | 皮皮鬼 | Snorre（`JSV4pJFuHRMCWZTxkpoQ`） | 第一至十二章已生成 |
| [`firenze.md`](firenze.md) | 翡冷翠 | Nathaniel（Meditative）（`pFQStpMdprGFILRDrWR2`） | 第一至十二章已生成 |
| [`fred.md`](fred.md) | 弗雷 | James（Energetic & Charismatic）（`yBXjgyIwt8fF3slvxWZi`） | 第一至十二章已生成 |
| [`george.md`](george.md) | 喬治 | James（Energetic & Charismatic）（`yBXjgyIwt8fF3slvxWZi`） | 第一至十二章已生成 |
| [`hooch.md`](hooch.md) | 胡奇夫人 | Elariel X（`ksryVoNAGZT8GxWCTiVm`） | 第一至十二章已生成 |
| [`molly.md`](molly.md) | 茉莉 | Beth（`8N2ng9i2uiUWqstgmWlH`） | 第一至十二章已生成 |
| [`pomfrey.md`](pomfrey.md) | 龐芮夫人 | Philippa（`IbXTsH7MlHi5GQco8zZH`） | 第一至十二章已生成 |
| [`lee.md`](lee.md) | 李‧喬丹 | Nathaniel（Live Football）（`9rR45HW0vcBmpCbkc4m9`） | 第一至十二章已生成 |
| [`percy.md`](percy.md) | 派西 | Well Spoken English Man（`cwo4ramDmreHdb4b1Jxz`） | 第一至十二章已生成 |
| [`flitwick.md`](flitwick.md) | 孚立維教授 | Timmy（`chcMmmtY1cmQh2ye1oXi`） | 第一至十二章已生成 |
| [`narcissa.md`](narcissa.md) | 水仙 | Samara X（`19STyYD15bswVz51nqLf`） | 第一至十二章已生成 |
| [`nick.md`](nick.md) | 差點沒頭的尼克 | Richard Basston（`i6icHCFicH3kzHTat04x`） | 第一至十二章已生成 |
| [`malkin.md`](malkin.md) | 摩金夫人 | Beatrice（`kkPJzQOWz2Oz9cUaEaQd`） | 第一至十二章已生成 |
| [`crabbe.md`](crabbe.md) | 克拉 | Tonia（`ui11Rd52NKH2DbWlcbvw`） | 第一至十二章已生成 |
| [`goyle.md`](goyle.md) | 高爾 | Tonia（`ui11Rd52NKH2DbWlcbvw`） | 第一至十二章已生成 |

- 流程：Claude Code 翻譯 → 外部校對（Antigravity 或 Gemini）→ Lawch 確認 → Claude Code 生成，做試聽頁給 Lawch 聽，定案後才放進遊戲並插入 `@voice`
- 狀態：`✅ 已生成`，備註的編號即檔名 `<角色>_<章>_<編號>.mp3`（例：`draconia_ch1_01_016.mp3`、之後的 `ron_ch1_01_001.mp3`）；空白＝未生成
- 編號規則：依章內該角色台詞的順序分配，一旦分配就固定；新增台詞接續最大號，刪除的號碼不重用；共用音檔的句子沿用第一次出現的編號

## 翻譯規則

1. **語氣標籤**：放在方括號內，可以組合使用（v1.5.0 起）：
   - **單一標籤**：句首一個，例如 `[smug]`。常用：`[sighs]` `[whispers]` `[chuckles]` `[laughs]` `[scoffs]` `[gasps]` `[surprised]` `[curious]` `[smug]` `[teasing]` `[happy]` `[excited]` `[sad]` `[crying]` `[angry]` `[shouting]` `[cold]` `[nervous]` `[hesitant]` `[embarrassed]` `[flustered]` `[annoyed]` `[exasperated]`。
   - **疊加**：句首連寫兩個，同時表現兩種情緒，例如 `[hurt][angry]`、`[embarrassed][whispers]`、`[hesitant][embarrassed]`。最多兩個。
   - **句中轉折**：情緒在句中改變時，在轉折處再放一個，例如 `[crying] Yes, you're a Gryffindor. [whispers] But to me, you're Potter.`、`[smug] I'll be in Slytherin. [embarrassed] ...Hmph.`。一句最多兩段。
   - **描述式與聲音動作**：可用短語或動作，例如 `[trying not to cry]` `[hurt]` `[relieved]` `[determined]` `[quietly]` `[softly]` `[panicked]` `[terrified]` `[screaming]` `[hopeful]` `[sniffs]`。
   - **害羞**：一般的害羞照用 `[embarrassed]`（難為情）、`[flustered]`（慌張、結巴嘴硬）、`[hesitant]`（說不出口）；含蓄、內斂的害羞用 `[bashful]`（例：小聲承認心意、被稱讚時不吭聲）。
   - 原則（所有角色）：同時有兩種情緒（逞強後轉害羞、生氣裡帶受傷、哭著罵人、鬆一口氣又哭）用疊加；句中情緒轉變（前半說明、後半難過；嘴上得意、心裡不安）用句中轉折；平鋪直敘的句子維持單一標籤或不加。標籤一律放在完整句子或子句之前，不放在單字中間。
2. **避免會被當成音效的標籤**：`[twinkling]` 會被唸成閃爍的音效，改用 `[playful]`、`[amused]` 等；台詞本身不是叫聲時不用 `[screaming]`（開頭可能多一聲尖叫），改用 `[panicked][shouting]`。
2a. **不用星號、波浪號**：星號強調、`~` 拉長音 v4 可能唸出來或停頓異常，拉長改用 `Oooh`、`...`；要加重語氣用全大寫單字（例：`NOT`、`THE Potter`），少用。
3. **英式用詞**：Mother／Father、first-years、trunk、jumper、apologise、term、told off。
4. **口吻**：各角色的口吻寫在各自的檔案開頭。共通：結巴寫成 `Wh-what`、`I-I`，中文「你、你」→ 英文 `Y-you`。
5. **省略號**照原文保留（`...`），破折號用 `—`。
6. **專有名詞**：波特 Potter、衛斯理 Weasley、克拉 Crabbe、高爾 Goyle、潘西 Pansy、隆巴頓 Longbottom、格蘭傑 Granger、麥教授 Professor McGonagall、石內卜教授 Professor Snape、鄧不利多 Dumbledore、史萊哲林 Slytherin、葛來分多 Gryffindor、魁地奇 Quidditch、搜捕手 Seeker、記憶球 Remembrall、巧克力蛙 Chocolate Frog、鵰鴞 eagle owl、獵場看守 gamekeeper、純血 pure-blood、黑魔王 the Dark Lord、學校董事 school governor、巫師決鬥 wizard's duel、獎盃室 trophy room、斑斑 Scabbers、愛落 Errol、《霍格華茲：一段歷史》Hogwarts: A History、柏蒂全口味豆 Bertie Bott's Every Flavour Beans、差點沒頭的尼克 Nearly Headless Nick、級長 prefect、男學生會長 Head Boy、巫師棋 wizard chess、鬼飛球 Quaffle、博格 Bludger、金探子 Golden Snitch、追蹤手 Chaser、打擊手 Beater、看守手 Keeper、狂風七號 Cleansweep Seven、加隆 Galleon、血腥男爵 the Bloody Baron、拿樂絲太太 Mrs Norris、小水仙（父母對馬份的暱稱）darling、毛毛 Fluffy、蘿蔔（龍）Norbert、魔法石 the Philosopher's Stone（每場首次或重點處用全稱，之後代稱用 the Stone）、長生不老藥 the Elixir of Life、尼樂‧勒梅 Nicolas Flamel、整整石化 Petrificus Totalus、凍火咒 Flame-Freezing Charm、芽菜教授 Professor Sprout、飛七 Filch、皮皮鬼 Peeves、魔鬼網 Devil's Snare、藥草學 Herbology、龐芮夫人 Madam Pomfrey、雷文克勞 Ravenclaw、吼叫信（紅色信封）Howler、去去，武器走 Expelliarmus、學院盃 House Cup、選拔 trials。
7. **重複台詞**：不同分支裡中英文和語氣標籤都相同的句子，共用同一個音檔（備註會寫「同 Lxx」）；字一樣但情境語氣不同就分開生成。
8. **行號**會隨劇本加指令而位移，插 `@voice` 時以台詞文字定位。
