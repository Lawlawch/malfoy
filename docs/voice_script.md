# 馬份語音英文譯稿（一年級第一至十二章）

語音用的英文台詞。只翻馬份（跩珂妮雅）的台詞；劇本文字以 `story/*.txt` 為準，這份只管英文配音稿。

- 聲音：ElevenLabs **Elowen**（`3bMMFnv44fDwVPsFtKwZ`），模型 `eleven_v4`
- 流程：Claude Code 翻譯 → Antigravity 校對 → Lawch 確認 → Claude Code 生成
- 狀態：`✅ 已生成`，備註的編號即檔名 `draconia_<章>_<編號>.mp3`（例：`✅ 016` → `draconia_ch1_01_016.mp3`）；空白＝未生成
- 編號規則：依章內台詞順序分配，一旦分配就固定；新增台詞接續最大號，刪除的號碼不重用；共用音檔的句子沿用第一次出現的編號

## 翻譯規則

1. **語氣標籤**：放在方括號內，可以組合使用（v1.5.0 起）：
   - **單一標籤**：句首一個，例如 `[smug]`。常用：`[sighs]` `[whispers]` `[chuckles]` `[laughs]` `[scoffs]` `[gasps]` `[surprised]` `[curious]` `[smug]` `[teasing]` `[happy]` `[excited]` `[sad]` `[crying]` `[angry]` `[shouting]` `[cold]` `[nervous]` `[hesitant]` `[embarrassed]` `[flustered]` `[annoyed]` `[exasperated]`。
   - **疊加**：句首連寫兩個，同時表現兩種情緒，例如 `[hurt][angry]`、`[embarrassed][whispers]`、`[hesitant][embarrassed]`。最多兩個。
   - **句中轉折**：情緒在句中改變時，在轉折處再放一個，例如 `[crying] Yes, you're a Gryffindor. [whispers] But to me, you're Potter.`、`[smug] I'll be in Slytherin. [embarrassed] ...Hmph.`。一句最多兩段。
   - **描述式與聲音動作**：可用短語或動作，例如 `[trying not to cry]` `[hurt]` `[relieved]` `[determined]` `[quietly]` `[softly]` `[panicked]` `[terrified]` `[screaming]` `[hopeful]` `[sniffs]`。
   - **害羞**：一般的害羞照用 `[embarrassed]`（難為情）、`[flustered]`（慌張、結巴嘴硬）、`[hesitant]`（說不出口）；含蓄、內斂的害羞用 `[bashful]`（例：小聲承認心意、被稱讚時不吭聲）。
   - 原則：馬份「嘴硬心軟」的句子（逞強後轉害羞、生氣裡帶受傷、哭著罵人）優先用複合標籤；平鋪直敘的句子維持單一標籤或不加。標籤一律放在完整句子或子句之前，不放在單字中間。
2. **不用星號**強調（v4 可能唸出來或忽略）；要加重語氣用全大寫單字（例：`NOT`、`THE Potter`），少用。
3. **英式用詞**：Mother／Father、first-years、trunk、jumper、apologise、term、told off。
4. **口吻**：十一歲的純血大小姐，驕傲、嘴硬；害羞時結巴（`Wh-what`、`I-I`），中文「你、你」→ 英文 `Y-you`。
5. **省略號**照原文保留（`...`），破折號用 `—`。
6. **專有名詞**：波特 Potter、衛斯理 Weasley、克拉 Crabbe、高爾 Goyle、潘西 Pansy、隆巴頓 Longbottom、格蘭傑 Granger、麥教授 Professor McGonagall、石內卜教授 Professor Snape、鄧不利多 Dumbledore、史萊哲林 Slytherin、葛來分多 Gryffindor、魁地奇 Quidditch、搜捕手 Seeker、記憶球 Remembrall、巧克力蛙 Chocolate Frog、鵰鴞 eagle owl、獵場看守 gamekeeper、純血 pure-blood、黑魔王 the Dark Lord、學校董事 school governor、巫師決鬥 wizard's duel、獎盃室 trophy room、魔鬼網 Devil's Snare、藥草學 Herbology、龐芮夫人 Madam Pomfrey、雷文克勞 Ravenclaw、吼叫信（紅色信封）Howler、去去，武器走 Expelliarmus、學院盃 House Cup、選拔 trials。
7. **重複台詞**：不同分支裡中英文和語氣標籤都相同的句子，共用同一個音檔（備註會寫「同 Lxx」）；字一樣但情境語氣不同就分開生成。
8. **行號**會隨劇本加指令而位移，插 `@voice` 時以台詞文字定位。



## ch1_01　第一章　長袍店裡的陌生人

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 69 |  | normal | 「袖口再收半吋。上次那件，母親說看起來像借來的。」 | [sighs] Take the cuffs in another half inch. Mother said the last one looked borrowed. | ✅ `001` |
| 74 |  | normal | 「你也是霍格華茲的新生嗎？」 | [curious] Are you starting at Hogwarts too? | ✅ `002` |
| 80 |  | normal | 「我也是。今天父母帶我來買學校用品。」 | So am I. My parents brought me to buy my school things today. | ✅ `003` |
| 81 |  | normal | 「父親和母親在隔壁幫我挑課本和看飛天掃帚，我就先過來量尺寸了。」 | Father and Mother are next door picking out my textbooks and looking at broomsticks, so I came here first to be fitted. | ✅ `004` |
| 84 |  | smug | 「……對了，你可別跟別人說。」 | [whispers][smug] ...By the way, don't you dare tell anyone. | ✅ `005` |
| 85 |  | smug | 「我打算帶飛天掃帚去學校。藏在行李最底下，沒人會發現。」 | [quietly][smug] I'm planning to bring a broomstick to school. Hidden at the very bottom of my trunk, no one will ever know. | ✅ `006` |
| 90 |  | happy | 「就是不能帶，才有意思！」 | [chuckles] That's exactly what makes it fun! | ✅ `007` |
| 91 |  | happy | 「一年級新生連魁地奇球隊都不能進，真沒道理！」 | [exasperated] It's completely ridiculous that first-years aren't even allowed on the Quidditch team! | ✅ `008` |
| 102 |  | smug | 「看你的表情，你該不會連魁地奇是什麼都不知道吧？」 | [scoffs] Look at you... don't tell me you don't even know what Quidditch is? | ✅ `009` |
| 112 | c1_open_a | surprised | 「……你還真的不知道？」 | [surprised] ...You really don't know? | ✅ `010` |
| 117 | c1_open_a | happy | 「騎著掃帚在天上打的球賽。全巫師界最棒的運動，沒有任何比賽比得上。」 | [excited] It's a game played on broomsticks, up in the air. The best sport in the whole wizarding world. [smug] Nothing else comes close. | ✅ `011` |
| 119 | c1_open_a | smug | 「我從小就在家裡騎掃帚，早就飛得比誰都穩了。」 | [smug] I've been flying at home since I was little. I'm steadier on a broom than anyone. | ✅ `012` |
| 120 | c1_open_a | smug | 「明年要是還進不了學院代表隊，我可丟不起這個臉。」 | If I don't make my house team next year, I'll never live it down. | ✅ `013` |
| 121 | c1_open_a | smug | 「算了，以後再慢慢教你。」 | [sighs] Oh, never mind. I'll teach you properly some other time. | ✅ `014` |
| 128 | c1_open_b | disdain | 「哼。不敢說就是不知道吧。」 | [scoffs] Hmph. If you won't say, then you don't know. | ✅ `015` |
| 129 | c1_open_b | disdain | 「看你這樣子，大概連掃帚都沒見過吧。」 | [cold] Looking at you, I doubt you've ever even seen a broomstick. | ✅ `016` |
| 140 | c1_open_c | smug | 「哼。看你那一臉什麼都不知道的樣子。」 | [scoffs] Hmph. You've got 'no idea' written all over your face. | ✅ `017` |
| 141 | c1_open_c | smug | 「騎著掃帚在天上打的球賽。全巫師界最棒的運動，沒有任何比賽比得上。」 | [excited] It's a game played on broomsticks, up in the air. The best sport in the whole wizarding world. [smug] Nothing else comes close. | ✅ 共用 `011` |
| 142 | c1_open_c | smug | 「我從小就在家裡騎掃帚，早就飛得比誰都穩了。」 | [smug] I've been flying at home since I was little. I'm steadier on a broom than anyone. | ✅ 共用 `012` |
| 143 | c1_open_c | smug | 「明年要是還進不了學院代表隊，我可丟不起這個臉。」 | If I don't make my house team next year, I'll never live it down. | ✅ 共用 `013` |
| 144 | c1_open_c | smug | 「算了，以後再慢慢教你。」 | [sighs] Oh, never mind. I'll teach you properly some other time. | ✅ 共用 `014` |
| 148 |  | normal | 「你知道自己會分到哪個學院嗎？」 | [curious] Do you know which house you'll be in? | ✅ `022` |
| 152 |  | normal | 「也是，沒有人真的知道。不過我一定是史萊哲林，我們家的人全都是。」 | No, nobody really knows, I suppose. [smug] But I'll be in Slytherin. My whole family has been. | ✅ `023` |
| 153 |  | normal | 「你父母也是巫師吧？」 | Your parents are wizards too, aren't they? | ✅ `024` |
| 158 |  | surprised | 「……喔。抱歉。」 | [surprised] ...Oh. [hesitant] Sorry. | ✅ `025` |
| 160 |  | normal | 「不過他們一定是巫師吧。父親說，霍格華茲根本不該收那些家裡不是巫師的人。」 | But they must have been wizards. Father says Hogwarts shouldn't let in people who don't come from wizarding families at all. | ✅ `026` |
| 161 |  | normal | 「那些人連魔法界的規矩都不懂。」 | They don't even know how things are done in our world. | ✅ `027` |
| 189 |  | normal | 「那個人……是你的朋友？」 | [curious] That man... is he your friend? | ✅ `028` |
| 194 |  | disdain | 「那種沒文化的野人，居然也能在斜角巷隨便走。」 | [cold] Fancy letting a great savage like that wander about Diagon Alley. | ✅ `029` |
| 200 |  | disdain | 「聽說他是霍格華茲的獵場看守？學校還真是什麼人都收。」 | [scoffs] He's the gamekeeper at Hogwarts, isn't he? Honestly, the school will take anyone. | ✅ `030` |
| 210 | c1_hagrid_a | surprised | 「……你認真的？」 | [surprised] ...You're serious? | ✅ `031` |
| 215 | c1_hagrid_a | cute | 「我又沒說錯……他……」 | [hesitant] I wasn't wrong, though... [whispers] he's... | ✅ `032` |
| 217 | c1_hagrid_a | disdain | 「哼。隨便你，看來你的眼光也就這樣。」 | [scoffs] Hmph. Suit yourself. Clearly your taste isn't up to much. | ✅ `033` |
| 218 | c1_hagrid_a | disdain | 「好心提醒你還不領情。」 | [annoyed] I was only trying to warn you, and that's the thanks I get. | ✅ `034` |
| 225 | c1_hagrid_b | smug | 「聽說他笨手笨腳的，連自己的房子都能燒掉，哪裡沒問題？」 | [smug] I heard he's so clumsy he set fire to his own house. How is that not a problem? | ✅ `035` |
| 233 | c1_hagrid_b | smug | 「哼。隨便你，反正你什麼也不懂。」 | [scoffs] Hmph. Suit yourself. You don't understand anything anyway. | ✅ `036` |
| 234 | c1_hagrid_b | smug | 「我父親說的話，還從來沒錯過。」 | Father has never once been wrong. | ✅ `037` |
| 241 | c1_hagrid_c | smug | 「那種野蠻的傢伙，本來就不值得結交。」 | [smug] Brutes like him simply aren't worth knowing. | ✅ `038` |
| 242 | c1_hagrid_c | smug | 「聰明人懂得挑選朋友。你最好也學著點。」 | Clever people choose their friends carefully. You'd do well to learn that. | ✅ `039` |
| 260 |  | normal | 「等等……」 | [hesitant] Wait... | ✅ `040` |
| 261 |  | normal | 「對了，我還不知道你的名字。」 | I still don't know your name. | ✅ `041` |
| 268 |  | surprised | 「……波特？那個波特？」 | [gasps] ...Potter? [surprised] THE Potter? | ✅ `042` |
| 276 |  | happy | 「怎麼可能不認識，你可是魔法界的大名人！」 | [excited] Of course I do! You're famous in the wizarding world! | ✅ `043` |
| 278 |  | smug | 「哼，難怪那種大塊頭會急著討好你。」 | [scoffs] Hmph. No wonder that great lump is so keen to please you. | ✅ `044` |
| 283 |  | smug | 「想知道我的名字？」 | [teasing] You want to know my name? | ✅ `045` |
| 284 |  | smug | 「我正要去買魔杖。跟我一起去，我就告訴你。」 | I'm off to buy my wand. Come with me, and I'll tell you. | ✅ `046` |
| 293 | c1_wand_a | smug | 「……算你聰明。」 | [smug] ...Clever boy. | ✅ `047` |
| 304 | c1_wand_b | angry | 「那個大塊頭到底有什麼好！」 | [angry] What is so special about that great oaf?! | ✅ `048` |
| 305 | c1_wand_b | angry | 「哼……隨便你。」 | [scoffs] Hmph... [cold] fine. Suit yourself. | ✅ `049` |
| 307 | c1_wand_b | cute | 「不過，你一定要記得我。」 | [hesitant][embarrassed] But you'd better remember me. | ✅ `050` |
| 308 | c1_wand_b | cute | 「波特，九月一日見。到時我會來找你的。」 | [embarrassed] See you on the first of September, Potter. [smug] I'll come and find you. | ✅ `051` |
| 328 |  | normal | 「右手。」 | My right. | ✅ `052` |
| 347 |  | angry | 「……這家店的魔杖是不是有問題？」 | [annoyed] ...Is there something wrong with the wands in this shop? | ✅ `053` |
| 372 | c1_box_a | shy | 「……你、你在幹什麼？」 | [flustered] ...Wh-what do you think you're doing? | ✅ `054` |
| 376 | c1_box_a | shy | 「誰、誰要你救啊！我自己也躲得開！」 | [flustered] Wh-who asked you to save me?! [annoyed] I could have got out of the way myself! | ✅ `055` |
| 389 | c1_box_b | shy | 「放、放手！我自己站得穩！」 | [flustered] L-let go! I can stand perfectly well on my own! | ✅ `056` |
| 393 | c1_box_b | shy | 「……別把我的手腕弄疼了。」 | [embarrassed][whispers] ...Don't hurt my wrist. | ✅ `057` |
| 403 | c1_box_c | disdain | 「……你剛才，躲得倒是挺快。」 | [cold] ...You were awfully quick to get out of the way just now. | ✅ `058` |
| 430 |  | happy | 「我、我只是打噴嚏。」 | [flustered] I-I was only sneezing. | ✅ `059` |
| 459 |  | normal | 「霍格華茲准許帶一隻寵物。貓、貓頭鷹，或是蟾蜍。」 | You're allowed to bring one pet to Hogwarts. A cat, an owl, or a toad. | ✅ `060` |
| 460 |  | normal | 「我已經有一隻鵰鴞了，不用再買。」 | I've already got an eagle owl, so I don't need another. | ✅ `061` |
| 465 |  | smug | 「這些都太普通了。你在這裡等著。」 | [scoffs] These are all far too ordinary. Wait here. | ✅ `062` |
| 473 |  | happy | 「這隻很安靜，也很漂亮。就這隻吧。錢我已經付了。」 | [happy] This one's quiet, and it's pretty. This one, then. [smug] I've already paid. | ✅ `063` |
| 478 |  | smug | 「不用。這是你陪我挑魔杖的謝禮。」 | [smug] Don't bother. It's a thank-you for coming with me to choose my wand. | ✅ `064` |
| 480 |  | shy | 「只是剛好看那隻順眼而已。你、你可別想太多。」 | [embarrassed] I just happened to like the look of it, that's all. [flustered] D-don't go getting ideas. | ✅ `065` |
| 485 |  | normal | 「我得去找父母了，不然會被罵。」 | I'd better go and find my parents, or I'll be told off. | ✅ `066` |
| 487 |  | happy | 「波特，九月一日見。到時我會來找你的。」 | [happy] See you on the first of September, Potter. I'll come and find you. | ✅ `067` |
| 753 |  | happy | 「波特，又見面了。」 | [happy] Potter. We meet again. | ✅ `068` |
| 760 |  | smug | 「紅頭髮，舊袍子，還有一件打了補丁的外套。」 | [smug] Red hair, second-hand robes, and a patched-up jumper. | ✅ `069` |
| 761 |  | smug | 「你一定是衛斯理家的。一家都是紅頭髮，這是你們的標誌嗎？」 | You must be a Weasley. The whole lot of you have red hair. Is that your family crest? | ✅ `070` |
| 766 |  | smug | 「沒什麼。只是覺得有點好笑。生了這麼多孩子，連長袍都要輪流穿，真有辦法養得起嗎？」 | [scoffs] Nothing. I just find it a bit funny. So many children, they have to take turns with the robes. Can your family even afford them all? | ✅ `071` |
| 773 |  | happy | 「上次光顧著挑魔杖，連名字都忘了告訴你。」 | [happy] Last time I was so busy choosing my wand, I forgot to tell you my name. | ✅ `072` |
| 776 |  | happy | 「上次你急著走，我還來不及自我介紹。」 | [happy] Last time you rushed off before I could introduce myself. | ✅ `073` |
| 780 |  | happy | 「我是跩珂妮雅‧馬份。叫我馬份就好。」 | [smug] I'm Draconia Malfoy. Just call me Malfoy. | ✅ `074` |
| 785 |  | normal | 「巫師家族有好有壞。你剛來，什麼都不認得，我可以教你。」 | Some wizarding families are much better than others. You're new, you don't know who's who. I can teach you. | ✅ `075` |
| 787 |  | disdain | 「別跟這種人混在一起。跟我來，我給你介紹真正值得結交的人。」 | [cold] Don't mix with the wrong sort. Come with me, and I'll introduce you to people actually worth knowing. | ✅ `076` |
| 804 | c1_hand_a | happy | 「哼，看來你還分得清輕重。」 | [happy] Hmph. So you can tell what matters after all. | ✅ `077` |
| 806 | c1_hand_a | smug | 「開學之後，我期待你的表現。波特。」 | [smug] I'm expecting great things from you once term starts, Potter. | ✅ `078` |
| 833 | c1_hand_b | angry | 「……你會後悔的。」 | [hurt][cold] ...You'll regret this. | ✅ `079` |
| 849 | c1_hand_c | surprised | 「……什麼？要我向他道歉？」 | [surprised] ...What? Apologise to HIM? | ✅ `080` |
| 854 | c1_hand_c | angry | 「馬份家，從來不會向人道歉！」 | [angry] A Malfoy never apologises to anyone! | ✅ `081` |
| 858 | c1_hand_c | angry | 「……我會記住你的，波特。」 | [cold] ...I'll remember this, Potter. | ✅ `082` |
| 930 | c1_boat_b | shy | 「這邊。」 | [embarrassed] Over here. | ✅ `083` |
| 934 | c1_boat_b | shy | 「別誤會。她們兩個坐不滿，剛好多一個位子而已。」 | [flustered] Don't get the wrong idea. Those two don't fill the boat, so there happens to be a spare seat. That's all. | ✅ `084` |
| 938 | c1_boat_b | disdain | 「……你不是分得出誰好誰壞嗎？怎麼，還是來了？」 | [cold] ...Didn't you say you could tell the right sort from the wrong? And yet here you are? | ✅ `085` |
| 943 | c1_boat_b | smug | 「哼。馬份的船，當然不會沉。」 | [smug] Hmph. A Malfoy's boat would never sink. | ✅ `086` |
| 947 | c1_boat_b | cute | 「船上還有位子。你要坐就坐，我可沒有邀請你。」 | [embarrassed] There's room in the boat. [scoffs] Sit if you like. I certainly didn't invite you. | ✅ `087` |
| 948 | c1_boat_b | cute | 「……先說好，馬份家可不會道歉的。」 | [whispers] ...And just so you know, a Malfoy doesn't apologise. | ✅ `088` |
| 960 | c1_boat_b | normal | 「介紹一下。這是克拉，那是高爾。」 | Let me introduce you. This is Crabbe, and that's Goyle. | ✅ `089` |
| 961 | c1_boat_b | normal | 「她們家跟我們家，從祖父那一輩就認識了。」 | Our families have known each other since our grandfathers' day. | ✅ `090` |
| 966 | c1_boat_b | normal | 「不用跟她們說話，她們也沒什麼話好說。不過很可靠。」 | You needn't talk to them. They haven't much to say anyway. But they're reliable. | ✅ `091` |
| 974 | c1_boat_b | normal | 「……看吧。」 | [sighs] ...See? | ✅ `092` |
| 980 | c1_boat_b | cute | 「……你、你在看什麼？」 | [flustered] ...Wh-what are you looking at? | ✅ `093` |
| 985 | c1_boat_b | normal | 「湖在下面。」 | [teasing] The lake is down there. | ✅ `094` |

## ch1_02　第二章　分院儀式

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 56 |  | smug | 「你看起來很緊張啊，波特。」 | [teasing] You look rather nervous, Potter. | ✅ `001` |
| 61 |  | surprised | 「緊張？我？」 | [surprised] Nervous? [scoffs] Me? | ✅ `002` |
| 63 |  | smug | 「我一定是史萊哲林。馬份家的人都是，有什麼好緊張的。」 | [smug] I'll be in Slytherin. Every Malfoy is. What is there to be nervous about? | ✅ `003` |
| 69 |  | smug | 「這還不簡單。」 | [smug] Oh, that's simple. | ✅ `004` |
| 70 |  | smug | 「就是……就是一種測驗，很難的那種。」 | [smug] It's... [nervous] it's a sort of test. A very hard one. | ✅ `005` |
| 78 |  | cute | 「那、那種事，到時候你就知道了！」 | [flustered] Y-you'll find out when we get there! | ✅ `006` |
| 113 |  | shy | 「我、我才沒有被嚇到！」 | [flustered] I-I was NOT scared! | ✅ `007` |
| 115 |  | angry | 「是那個胖胖的幽靈突然從我旁邊穿過去！太沒禮貌了！」 | [angry] That fat ghost just floated straight past me! How rude! | ✅ `008` |
| 128 | c2_wait_a | normal | 「……對吧？突然從牆裡跑出來，誰都會嚇到的。」 | [hesitant] ...Right? Popping out of the wall like that, anyone would jump. | ✅ `009` |
| 130 | c2_wait_a | smug | 「我只是……比較有禮貌，沒有尖叫而已。」 | [smug] I simply... have better manners. I didn't scream, that's all. | ✅ `010` |
| 140 | c2_wait_b | shy | 「那、那是……我怕你被嚇到跌倒！」 | [flustered] Th-that was... I was worried you'd be so frightened you'd fall over! | ✅ `011` |
| 142 | c2_wait_b | angry | 「我是在扶你！你應該謝謝我才對！」 | [angry] I was holding you up! You ought to be thanking me! | ✅ `012` |
| 149 | c2_wait_b | angry | 「高爾！」 | [shouting] Goyle! | ✅ `013` |
| 159 | c2_wait_c | angry | 「……你再說一次試試看。」 | [cold] ...Say that again. I dare you. | ✅ `014` |
| 161 | c2_wait_c | disdain | 「馬份家的人什麼都不怕。今天的事，你最好忘掉。」 | [cold] A Malfoy is afraid of nothing. You'd better forget what happened today. | ✅ `015` |
| 484 |  | normal | 「葛來分多啊……算了。」 | [sighs] Gryffindor... oh, well. | ✅ `016` |
| 486 |  | smug | 「你在火車上握過我的手。可別以為分了學院，就能當作沒這回事。」 | [smug] You shook my hand on the train. Don't think being in a different house means you can pretend that never happened. | ✅ `017` |
| 487 |  | smug | 「跟我做朋友，絕不會讓你吃虧。你想要什麼，馬份家都能幫你弄到。」 | [smug] Being my friend will never do you any harm. Whatever you want, the Malfoys can get it for you. | ✅ `018` |
| 490 |  | smug | 「葛來分多。哼，我早就猜到了。」 | [scoffs] Gryffindor. Hmph. I knew it. | ✅ `019` |
| 492 |  | smug | 「分得出誰好誰壞的人，當然要去那種地方。」 | [smug] Someone who can 'tell the right sort from the wrong'. Of course that's where you'd end up. | ✅ `020` |
| 494 |  | cute | 「不過本小姐心情好，你要是真的想跟我做朋友……也不是不可以。」 | [smug] But I'm in a good mood today, so if you really want to be my friend... [embarrassed] I suppose I wouldn't say no. | ✅ `021` |
| 497 |  | cute | 「葛來分多……結果你還是去了那種地方啊？」 | [sighs] Gryffindor... so you ended up there after all? | ✅ `022` |
| 499 |  | smug | 「算了……倒是挺像你會去的地方。」 | [smug] Oh, never mind... it does rather suit you. | ✅ `023` |
| 501 |  | cute | 「反正你要是想跟我做朋友……也不是不可以的。」 | [hesitant] Anyway, if you want to be my friend... [embarrassed] I suppose I wouldn't say no. | ✅ `024` |
| 508 |  | normal | 「那隻貓頭鷹，你取名字了嗎？」 | [curious] That owl. Have you named it yet? | ✅ `025` |
| 513 |  | smug | 「……還算有品味。配得上我挑的貓頭鷹。」 | [smug] ...Not bad taste. Worthy of the owl I chose. | ✅ `026` |
| 523 |  | disdain | 「我在跟波特說話，衛斯理。輪不到你插嘴。」 | [cold] I'm talking to Potter, Weasley. Nobody asked you. | ✅ `027` |
| 527 |  | disdain | 「那又怎樣？他在斜角巷就先認識我了。」 | [smug] So what? He met me first, in Diagon Alley. | ✅ `028` |
| 535 |  | normal | 「不過既然你是葛來分多，那你就要知道……葛來分多和史萊哲林，從來就是死對頭。」 | [hesitant] But since you're in Gryffindor, you ought to know... [cold] Gryffindor and Slytherin have always been bitter rivals. | ✅ `029` |
| 536 |  | normal | 「從今天起，我們就是敵人了。」 | [cold] From today on, we're enemies. | ✅ `030` |
| 549 | c2_rival_a | shy | 「我、我哪有說！我說的是『可以』，又沒說『已經是』！」 | [flustered] I-I never said that! I said I wouldn't say no, not that we already were! | ✅ `031` |
| 550 | c2_rival_a | shy | 「而、而且，兩個學院本來就不合，這又不是你說了算的事！」 | [flustered] A-and anyway, our houses don't get along. That's not up to you! | ✅ `032` |
| 556 | c2_rival_a | cute | 「……晚安，波特。」 | [whispers] ...Goodnight, Potter. | ✅ `033` |
| 563 | c2_rival_b | smug | 「……很好。你可別後悔。」 | [smug] ...Very well. You'd better not regret it. | ✅ `034` |
| 564 | c2_rival_b | smug | 「到時候別指望我會對你手下留情。」 | [smug] And don't expect me to go easy on you. | ✅ `035` |
| 573 | c2_rival_c | surprised | 「……什麼？」 | [surprised] ...What? | ✅ `036` |
| 580 | c2_rival_c | shy | 「……誰、誰要你的巧克力蛙。我自己買得起。」 | [flustered] ...Wh-who wants your Chocolate Frogs? [smug] I can buy my own. | ✅ `037` |
| 582 | c2_rival_c | cute | 「……有鄧不利多以外的卡片嗎？」 | [whispers][curious] ...Have you got any cards that aren't Dumbledore? | ✅ `038` |
| 588 | c2_rival_c | angry | 「沒人問妳！」 | [angry] Nobody asked you! | ✅ `039` |

## ch1_03　第三章　地窖裡的魔藥課

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 119 |  | shy | 「誰、誰跟他熟！是他先挑釁的！」 | [flustered] Wh-who said we're close?! He started it! | ✅ `001` |
| 129 |  | shy | 「我、我只是剛好在喝南瓜汁！」 | [flustered] I-I just happened to be drinking pumpkin juice! | ✅ `002` |
| 139 |  | angry | 「我才沒在看他！我是在看……天花板！」 | [angry] I was NOT looking at him! [flustered] I was looking at... the ceiling! | ✅ `003` |
| 187 |  | smug | 「喲，波特。還有衛斯理。」 | [teasing] Well, well. Potter. And Weasley. | ✅ `004` |
| 188 |  | smug | 「開學第一天就在走廊上原地打轉？」 | [chuckles] First day of term and you're already walking round in circles? | ✅ `005` |
| 189 |  | smug | 「葛來分多的方向感，跟你們的品味一樣差。」 | [smug] Gryffindors have about as much sense of direction as they have taste. | ✅ `006` |
| 195 |  | normal | 「你們要去哪裡？變形學教室？」 | Where are you trying to go? Transfiguration? | ✅ `007` |
| 199 |  | normal | 「往這邊。穿過那幅掛毯，上一層樓，右轉第二扇門。」 | This way. Through that tapestry, up one floor, second door on the right. | ✅ `008` |
| 204 |  | smug | 「馬份從不會迷路。」 | [smug] A Malfoy never gets lost. | ✅ `009` |
| 216 | c3_lost_a | disdain | 「……隨便你。遲到了可別怪我。」 | [cold] ...Suit yourself. Don't blame me when you're late. | ✅ `010` |
| 239 | c3_lost_b | happy | 「算你識相。跟緊一點，別又走丟了。」 | [happy] Sensible of you. Keep up, and don't get lost again. | ✅ `011` |
| 246 | c3_lost_b | shy | 「我、我只是順路而已！」 | [flustered] I-I was only going this way anyway! | ✅ `012` |
| 311 |  | surprised | 「波、波特？你來這裡做什麼？」 | [surprised] P-Potter? What are you doing here? | ✅ `013` |
| 316 |  | smug | 「馬份才不需要預習。這些東西，我不用看也懂。」 | [smug] A Malfoy doesn't need to study ahead. I know all this without even looking. | ✅ `014` |
| 342 | c3_shelf_a | cute | 「……這次倒是沒有整個人撲過來。」 | [embarrassed][teasing] ...At least you didn't throw yourself on top of me this time. | ✅ `015` |
| 346 | c3_shelf_a | cute | 「哼。算你學乖了。」 | [scoffs] Hmph. So you've learned your lesson. | ✅ `016` |
| 350 | c3_shelf_a | cute | 「……我、我自己也拿得到。」 | [embarrassed] ...I-I could have reached it myself. | ✅ `017` |
| 351 | c3_shelf_a | cute | 「只是懶得爬而已。」 | [scoffs] I just couldn't be bothered to climb up, that's all. | ✅ `018` |
| 362 | c3_shelf_b | angry | 「誰需要你扶！我又不是小孩子！」 | [angry] Who needs you to hold it?! [flustered] I'm not a little child! | ✅ `019` |
| 369 | c3_shelf_b | cute | 「……不准放手。」 | [nervous][whispers] ...Don't you dare let go. | ✅ `020` |
| 377 | c3_shelf_c | angry | 「你、你什麼都沒看到！」 | [flustered] Y-you didn't see anything! | ✅ `021` |
| 392 |  | disdain | 「格蘭傑？……沒聽過的姓氏。」 | [cold] Granger? ...Never heard the name. | ✅ `022` |
| 393 |  | disdain | 「家裡是麻瓜吧？真搞不懂霍格華茲怎麼連這種人都收。」 | [scoffs] Muggle family, I suppose? I can't think why Hogwarts takes people like that. | ✅ `023` |
| 404 |  | smug | 「哼。不打擾你們用功了。」 | [smug] Hmph. I'll leave you to your studying, then. | ✅ `024` |
| 579 | c3_answer_c | normal | 「我才沒有笑！」 | [flustered] I was NOT smiling! | ✅ `025` |
| 611 | c3_cauldron_a | shy | 「……你、你為什麼每次都抓我的手腕！」 | [flustered] ...Wh-why do you always grab my wrist?! | ✅ `026` |
| 615 | c3_cauldron_a | shy | 「別抓我手腕！」 | [flustered] Stop grabbing my wrist! | ✅ `027` |
| 620 | c3_cauldron_a | shy | 「……哼。」 | [embarrassed] ...Hmph. | ✅ `028` |
| 635 | c3_cauldron_b | angry | 「……這是我新做的袍子。」 | [angry] ...These are my new robes. | ✅ `029` |
| 655 |  | normal | 「你說我們是朋友？」 | [scoffs] So we're friends, are we? | ✅ `030` |
| 657 |  | smug | 「看你今天這副樣子……我還真不想承認認識你。」 | [smug] After the state of you today... I'd rather not admit I know you. | ✅ `031` |
| 660 |  | smug | 「第一回合，我贏了，波特。」 | [smug] Round one goes to me, Potter. | ✅ `032` |
| 662 |  | smug | 「被扣分的人，可沒資格說要打敗我。」 | [smug] Someone who loses house points has no business talking about beating me. | ✅ `033` |
| 665 |  | smug | 「巧克力蛙的卡片，我還在等。」 | [teasing] I'm still waiting for those Chocolate Frog cards. | ✅ `034` |
| 667 |  | smug | 「看你今天這麼慘，就再給你一點時間好了。」 | [smug] Since you had such a dreadful day, I'll give you a little more time. | ✅ `035` |
| 671 |  | smug | 「……還有，今天沒迷路吧？」 | [teasing] ...And you didn't get lost today, did you? | ✅ `036` |
| 675 |  | smug | 「隨便猜也猜得到。」 | [chuckles] It wasn't hard to guess. | ✅ `037` |
| 680 |  | cute | 「對了……下次自己把課本背好。」 | [embarrassed] Oh, and... learn your textbook yourself next time. | ✅ `038` |
| 681 |  | cute | 「我可不會每次都幫你。」 | [scoffs] I won't be helping you every time. | ✅ `039` |
| 684 |  | cute | 「不過，你今天頂撞石內卜教授的時候……」 | [hesitant] But when you talked back to Professor Snape today... | ✅ `040` |
| 685 |  | cute | 「還挺有膽量的嘛。」 | [embarrassed] That took some nerve. | ✅ `041` |
| 872 |  | smug | 「妳搞錯了。」 | [smug] You've got it wrong. | ✅ `042` |
| 873 |  | smug | 「波特不是純血出身。可是，他是打敗黑魔王的那個男孩。」 | [cold] Potter isn't a pure-blood. [smug] But he's the boy who defeated the Dark Lord. | ✅ `043` |
| 874 |  | smug | 「這種人留在葛來分多，簡直是浪費。遲早，他都應該要被馬份家所用。」 | [smug] Someone like that is wasted in Gryffindor. Sooner or later, he ought to be of use to the Malfoys. | ✅ `044` |
| 881 |  | shy | 「才、才不是！我、我要睡了！」 | [flustered] Th-that's NOT it! I-I'm going to sleep! | ✅ `045` |

## ch1_04　第四章　飛行課與記憶球

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 30 |  | smug | 「飛行課？那種東西，我五歲就會了。」 | [smug] Flying lessons? I could do that when I was five. | ✅ `001` |
| 31 |  | smug | 「去年暑假，我還差點撞上一架麻瓜的直升機。」 | [chuckles] Last summer I very nearly crashed into a Muggle helicopter. | ✅ `002` |
| 58 |  | cute | 「才、才沒有！我只是在喝南瓜汁！」 | [flustered] I-I was NOT! [embarrassed] I was just drinking my pumpkin juice! | ✅ `003` |
| 73 |  | angry | 「潘西！」 | [flustered][angry] Pansy! | ✅ `004` |
| 163 |  | smug | 「哦，是嗎？那我替他放到樹梢上，讓隆巴頓自己爬上去拿好了。」 | [smug] Oh, is it? Then I'll leave it up a tree for him. Longbottom can climb up and fetch it himself. | ✅ `005` |
| 185 | c4_chase_a | smug | 「我才不要。」 | [smug] I don't think so. | ✅ `006` |
| 188 | c4_chase_a | smug | 「你還記得在斜角巷的時候，我跟你說過的話嗎？」 | [smug] Do you remember what I told you in Diagon Alley? | ✅ `007` |
| 191 | c4_chase_a | smug | 「我可是從小就在騎掃帚的。」 | [smug] I've been flying since I was little. | ✅ `008` |
| 194 | c4_chase_a | smug | 「現在就讓你見識一下。」 | [teasing] Now let me show you. | ✅ `009` |
| 201 | c4_chase_b | disdain | 「我才不要。」 | [cold] I don't think so. | ✅ `010` |
| 203 | c4_chase_b | smug | 「有種就上來拿啊，波特！」 | [teasing] Come and get it, if you dare, Potter! | ✅ `011` |
| 210 | c4_chase_c | happy | 「好啊！誰怕誰！」 | [excited] You're on! As if I'm scared of you! | ✅ `012` |
| 212 | c4_chase_c | smug | 「到時候輸了，可別哭著找教授告狀！」 | [smug] And when you lose, don't go running to a professor in tears! | ✅ `013` |
| 228 |  | surprised | 「你……真的是第一次騎？」 | [surprised] You've... really never flown before? | ✅ `014` |
| 236 |  | smug | 「……哼。我就勉強承認你有點實力吧。這記憶球就……」 | [smug] ...Hmph. I suppose I'll admit you're not completely hopeless. As for the Remembrall... | ✅ `015` |
| 253 | c4_save_a | shy | 「笨、笨蛋！我沒事！」 | [flustered] Y-you idiot! [embarrassed] I'm fine! | ✅ `016` |
| 254 | c4_save_a | shy | 「記憶球要掉到地上了！」 | [shouting] The Remembrall's going to hit the ground! | ✅ `017` |
| 387 |  | sad | 「……怎麼樣？」 | [nervous] ...Well? | ✅ `018` |
| 388 |  | sad | 「麥教授說了什麼？你、你不會真的被退學了吧？」 | [nervous] What did Professor McGonagall say? Y-you haven't really been expelled, have you? | ✅ `019` |
| 389 |  | sad | 「如果被退學的話……我會寫信給父親，叫他讓學校撤銷這個決定。」 | [nervous] If you have... I'll write to Father and make him get the school to reverse it. | ✅ `020` |
| 390 |  | sad | 「父親是學校的董事。他說的話，校長也要聽。」 | [nervous] Father is one of the school governors. [determined] Even the Headmaster has to listen to him. | ✅ `021` |
| 402 | c4_ask_a | surprised | 「……什麼？」 | [surprised] ...What? | ✅ `022` |
| 403 | c4_ask_a | surprised | 「一年級……進代表隊？」 | [surprised] A first-year... on the house team? | ✅ `023` |
| 404 | c4_ask_a | surprised | 「……這怎麼可能？」 | [surprised][whispers] ...How is that even possible? | ✅ `024` |
| 413 | c4_ask_b | angry | 「沒事？麥教授把你抓走，會是沒事？」 | [angry] Nothing? Professor McGonagall drags you off, and it's nothing? | ✅ `025` |
| 414 | c4_ask_b | angry | 「波特，你說謊的技術爛透了。」 | [scoffs] Potter, you are a terrible liar. | ✅ `026` |
| 421 | c4_ask_b | surprised | 「……一年級？進代表隊？」 | [surprised] ...A first-year? On the house team? | ✅ `027` |
| 422 | c4_ask_b | surprised | 「……這怎麼可能？」 | [surprised][whispers] ...How is that even possible? | ✅ 共用 `024` |
| 431 | c4_ask_c | cry | 「……真的？」 | [trying not to cry] ...Really? | ✅ `029` |
| 435 | c4_ask_c | cry | 「不行！我現在就去寫信，父親一定有辦法——」 | [trying not to cry] No! I'm going to write to Father right now. He'll know what to do— | ✅ `030` |
| 440 | c4_ask_c | angry | 「……你在笑什麼？」 | [trying not to cry][angry] ...What are you smiling about? | ✅ `031` |
| 441 | c4_ask_c | angry | 「你都快被開除了，還笑得出來！」 | [trying not to cry][angry] You're about to be expelled and you're laughing?! | ✅ `032` |
| 445 | c4_ask_c | angry | 「你、你這個人！」 | [crying][angry] Y-you... you are UNBELIEVABLE! | ✅ `033` |
| 451 |  | normal | 「哼……算你運氣好。」 | [scoffs] Hmph... lucky you. | ✅ `034` |
| 456 |  | normal | 「……恭喜你。」 | [hesitant][whispers] ...Congratulations. | ✅ `035` |
| 517 |  | normal | 「波特。」 | [smug] Potter. | ✅ `036` |
| 518 |  | normal | 「一年級就當上搜捕手，挺威風的嘛。」 | [teasing] Seeker in your first year. Aren't we grand? | ✅ `037` |
| 520 |  | smug | 「以第一次騎掃帚來說，勉強還算可以吧。」 | [smug] For someone who'd never flown before, I suppose you were passable. | ✅ `038` |
| 524 |  | smug | 「不過，總不能一直讓葛來分多出風頭。」 | But we can't let Gryffindor have all the glory. | ✅ `039` |
| 525 |  | smug | 「我也要讓大家見識一下，史萊哲林的厲害。」 | [smug] I'm going to show everyone what Slytherin can do as well. | ✅ `040` |
| 527 |  | normal | 「我要用行動證明給你看——真正有資格上場的人，是我。」 | [determined] I'll prove it to you — the one who really deserves to play is me. | ✅ `041` |
| 528 |  | normal | 「就今晚吧。巫師決鬥，只准用魔杖，不准碰到對方。」 | [cold] Tonight, then. A wizard's duel. Wands only — no contact. | ✅ `042` |
| 532 |  | normal | 「你該不會連巫師決鬥是什麼都沒聽過吧？」 | [scoffs] Don't tell me you've never even heard of a wizard's duel? | ✅ `043` |
| 542 |  | disdain | 「克拉。」 | [cold] Crabbe. | ✅ `044` |
| 548 |  | normal | 「午夜十二點，獎盃室見。那裡從來不上鎖。」 | [whispers] Midnight. The trophy room. It's never locked. | ✅ `045` |
| 553 |  | normal | 「要不是我拿走記憶球，你哪有機會被麥教授看到？」 | [smug] If I hadn't taken the Remembrall, Professor McGonagall would never have seen you fly. | ✅ `046` |
| 555 |  | cute | 「你能進球隊，有一半是我的功勞。所以，你不能不來！」 | [embarrassed] Half the reason you're on the team is me. [flustered] So you have to come! | ✅ `047` |
| 573 | c4_go_a | smug | 「哼，這才像話。」 | [smug] Hmph. That's more like it. | ✅ `048` |
| 574 | c4_go_a | smug | 「波特，希望你能撐得久一點。」 | [teasing] I do hope you last a little while, Potter. | ✅ `049` |
| 575 | c4_go_a | smug | 「要是敢爽約或遲到，你就等著瞧。」 | If you dare stand me up, or turn up late, you'll be sorry. | ✅ `050` |
| 592 | c4_go_b | disdain | 「哼。」 | [sad][scoffs] Hmph. | ✅ `051` |
| 593 | c4_go_b | disdain | 「馬份說話算話。」 | [cold] A Malfoy keeps her word. | ✅ `052` |
| 594 | c4_go_b | disdain | 「無論你來不來，我都會在那裡等你。」 | [sad] Whether you come or not, I'll be there waiting for you. | ✅ `053` |

## ch1_05　第五章　午夜決鬥

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 120 |  | normal | 「克、克拉睡過頭了。」 | [nervous] C-Crabbe overslept. | ✅ `001` |
| 121 |  | normal | 「沒有見證人，決鬥就不算數。所以……決鬥取消。」 | [hesitant] No second, no duel. So... the duel's off. | ✅ `002` |
| 127 |  | disdain | 「好了，衛斯理，沒你的事了。你可以滾了。」 | [cold] Right, Weasley, this has nothing to do with you. You can clear off. | ✅ `003` |
| 135 |  | angry | 「叫你滾還敢頂嘴，衛斯理，你是想在這裡試試我的魔杖嗎？」 | [angry] I tell you to clear off and you answer back? Fancy a taste of my wand, Weasley? | ✅ `004` |
| 151 |  | normal | 「我從小就有一個夢想，一年級就進學院代表隊。」 | [hesitant] Ever since I was little, I've dreamed of making my house team in first year. | ✅ `005` |
| 152 |  | normal | 「父親說，馬份家的人，什麼都要做到第一。」 | [quietly] Father says a Malfoy has to be first at everything. | ✅ `006` |
| 153 |  | normal | 「所以今天聽到你進了球隊……算了，你飛得確實還不錯。」 | [sighs] So when I heard you'd made the team... oh, fine. You do fly rather well. | ✅ `007` |
| 154 |  | normal | 「可是也有一點嫉妒。」 | [hesitant][embarrassed] But I'm a bit jealous, too. | ✅ `008` |
| 156 |  | sad | 「今天下午，我去找了石內卜教授。」 | [softly] This afternoon, I went to see Professor Snape. | ✅ `009` |
| 157 |  | sad | 「我問他，既然麥教授可以為你破例，史萊哲林為什麼不行。」 | [softly] I asked him, if Professor McGonagall could bend the rules for you, why couldn't Slytherin? | ✅ `010` |
| 158 |  | sad | 「他只說，規定就是規定。」 | [sad] All he said was, rules are rules. | ✅ `011` |
| 159 |  | sad | 「要是我明年還進不了球隊，父親一定會很失望。」 | [sad] If I don't make the team next year either, Father will be so disappointed. | ✅ `012` |
| 163 |  | sad | 「……什麼證明不證明的，我只是不甘心而已。」 | [sad] ...Proving anything had nothing to do with it. [whispers] I just couldn't stand losing. | ✅ `013` |
| 177 | *c5_talk_a | smug | 「……那還用你說。」 | [smug] ...You don't need to tell me that. | ✅ `014` |
| 178 | *c5_talk_a | smug | 「我可是騎掃帚的天才。」 | [smug] I'm a natural on a broomstick. | ✅ `015` |
| 179 | *c5_talk_a | smug | 「等我明年進了史萊哲林代表隊，你們葛來分多就別想再贏我們任何一場。」 | [excited] Once I'm on the Slytherin team next year, you Gryffindors can forget about ever beating us again. | ✅ `016` |
| 186 | *c5_talk_b | surprised | 「一起？葛來分多的搜捕手，跟史萊哲林的人一起練習？」 | [surprised] Together? The Gryffindor Seeker, practising with a Slytherin? | ✅ `017` |
| 187 | *c5_talk_b | surprised | 「你、你是白痴嗎？」 | [flustered] A-are you an idiot? | ✅ `018` |
| 189 | *c5_talk_b | cute | 「……你、你要是不怕被人說閒話的話。」 | [bashful] ...I-if you don't mind people talking, that is. | ✅ `019` |
| 200 | *c5_talk_c | sad | 「……不知道。」 | [sad] ...I don't know. | ✅ `020` |
| 201 | *c5_talk_c | sad | 「有時候，我也分不清楚，自己是因為父親的期待才想進球隊……」 | [hesitant] Sometimes I can't tell whether I want to make the team because Father expects it... | ✅ `021` |
| 202 | *c5_talk_c | sad | 「還是因為，我本來就真的很喜歡魁地奇。」 | [whispers] or because I really do just love Quidditch. | ✅ `022` |
| 212 | *c5_talk_d | angry | 「……『這種事』？」 | [cold] ...'This'? | ✅ `023` |
| 213 | *c5_talk_d | angry | 「對你來說，大概真的只是『這種事』吧。一年級就進了球隊的人，當然不會懂。」 | [hurt][angry] To you, I suppose it really is just 'this'. Someone who made the team in first year wouldn't understand. | ✅ `024` |
| 215 | *c5_talk_d | disdain | 「是我自作多情，跟你說這些。」 | [hurt][cold] My mistake, telling you any of it. | ✅ `025` |
| 225 | *c5_talk_end | angry | 「誰叫你要跟來！」 | [angry] Nobody asked you to come! | ✅ `026` |
| 229 | *c5_talk_end | angry | 「我約的是波特，不是你！」 | [angry] I challenged Potter, not you! | ✅ `027` |
| 233 | *c5_talk_end | angry | 「白、白天人太多了！」 | [flustered] Th-there are too many people about in the daytime! | ✅ `028` |
| 247 | *c5_talk_end | panic | 「來不及跑了！快找地方躲起來！」 | [nervous][whispers] No time to run! Hide, quickly! | ✅ `029` |
| 262 | *c5_hide_a | shy | 「……你、你的手肘。」 | [bashful][whispers] ...Y-your elbow. | ✅ `030` |
| 273 | *c5_hide_b | shy | 「……擠死了。衛斯理，往那邊去一點！」 | [annoyed][whispers] ...I'm being squashed. Weasley, shove over! | ✅ `031` |
| 280 | *c5_hide_b | shy | 「噓！」 | [whispers] Shh! | ✅ `032` |
| 288 | *c5_hide_c | shy | 「……好痛。」 | [whispers] ...Ow. | ✅ `033` |
| 312 | *c5_hide_end | surprised | 「不、不是我說的！」 | [flustered] I-it wasn't me who told! | ✅ `034` |
| 330 | *c5_hide_end | angry | 「衛斯理！你這個大笨蛋！」 | [angry] Weasley! You great idiot! | ✅ `035` |
| 450 |  | normal | 「阿咯哈呣啦。」 | Alohomora. | ✅ `036` |
| 458 |  | normal | 「這麼簡單的咒語，馬份當然會。」 | [smug] A spell this simple? Of course a Malfoy knows it. | ✅ `037` |
| 467 |  | normal | 「……好險。」 | [sighs] ...That was close. | ✅ `038` |
| 501 | *c5_fluffy_b | panic | 「呃！痛……」 | [gasps] Ah! That hurts... | ✅ `039` |
| 525 | *c5_fluffy_d | panic | 「波特——！」 | [terrified][screaming] Potter—! | ✅ `040` |
| 554 | *c5_fluffy_end | panic | 「……你們，看到了嗎？」 | [nervous] ...Did you see it? | ✅ `041` |
| 559 | *c5_fluffy_end | disdain | 「不是那個，笨蛋。那隻狗的腳底下。」 | [scoffs] Not that, you idiot. Under that dog's feet. | ✅ `042` |
| 560 | *c5_fluffy_end | disdain | 「牠站在一扇活板門上面。牠在看守什麼東西。」 | [nervous] It was standing on a trapdoor. It's guarding something. | ✅ `043` |
| 568 | *c5_fluffy_end | smug | 「這大概是你今晚說過唯一一句有用的話，衛斯理。」 | [smug] That's probably the only useful thing you've said all night, Weasley. | ✅ `044` |
| 573 | *c5_fluffy_end | normal | 「……今晚的事，誰都不准說。」 | [whispers] ...Nobody breathes a word about tonight. | ✅ `045` |
| 574 | *c5_fluffy_end | normal | 「聽到沒有，衛斯理？」 | [cold] Did you hear me, Weasley? | ✅ `046` |
| 580 | *c5_fluffy_end | angry | 「你把我當成什麼人了！」 | [angry] What do you take me for?! | ✅ `047` |
| 586 | *c5_fluffy_end | disdain | 「哼。」 | [scoffs] Hmph. | ✅ `048` |
| 591 | *c5_fluffy_end | cute | 「……晚安。」 | [whispers] ...Goodnight. | ✅ `049` |
| 778 |  | sad | 「……你昨晚，沒有來。」 | [hurt] ...You didn't come last night. | ✅ `050` |
| 788 | *c5_reply_a | normal | 「……是嗎。」 | [hesitant] ...Is that so. | ✅ `051` |
| 792 | *c5_reply_a | normal | 「……下次，不准遲到。」 | [embarrassed] ...Next time, don't be late. | ✅ `052` |
| 808 | *c5_reply_b | cute | 「……笨、笨蛋。去那麼晚，有什麼用。」 | [flustered] ...Y-you idiot. [embarrassed] What's the use of turning up that late? | ✅ `053` |
| 823 | *c5_reply_c | normal | 「……嗯。」 | [sad] ...Right. | ✅ `054` |
| 909 |  | shy | 「……可以讓我看一看嗎？」 | [embarrassed] ...Could I have a look at it? | ✅ `055` |
| 910 |  | shy | 「光輪兩千。只、只看一眼就好。」 | [nervous] The Nimbus Two Thousand. J-just one look. | ✅ `056` |
| 930 | *c5_broom_a | happy | 「……真漂亮。」 | [whispers] ...It's beautiful. | ✅ `057` |
| 940 | *c5_broom_b | angry | 「誰、誰羨慕了！」 | [flustered] Wh-who's jealous?! | ✅ `058` |
| 942 | *c5_broom_b | smug | 「這種掃帚，我寫信給父親，要買十把都行。」 | [smug] A broom like this? I could write to Father and get ten of them. | ✅ `059` |
| 948 | *c5_broom_b | angry | 「閉嘴，衛斯理！」 | [angry] Shut up, Weasley! | ✅ `060` |
| 955 | *c5_broom_c | surprised | 「……真、真的？」 | [surprised][happy] ...R-really? | ✅ `061` |
| 960 | *c5_broom_c | shy | 「哼。誰稀罕。」 | [scoffs] Hmph. As if I care. | ✅ `062` |
| 961 | *c5_broom_c | shy | 「……什麼時候？」 | [embarrassed][whispers] ...When? | ✅ `063` |
| 975 | *c5_broom_d | angry | 「……私人東西？」 | [hurt][cold] ...Private property? | ✅ `064` |
| 980 | *c5_broom_d | smug | 「哼，不過是一把爛掃帚。」 | [scoffs] Hmph. It's only a rubbish old broom. | ✅ `065` |
| 981 | *c5_broom_d | smug | 「這種東西，我寫信給父親，十把都有！」 | [angry] I could write to Father and get ten of them! | ✅ `066` |
| 989 | *c5_broom_d | angry | 「閉嘴，衛斯理！」 | [angry] Shut up, Weasley! | ✅ 共用 `060` |
| 996 | *c5_broom_end | normal | 「……好好練習。別摔下來了，波特。」 | [hesitant] ...Practise properly. [teasing] And don't fall off, Potter. | ✅ `068` |

## ch1_06　第六章　萬聖節的山怪

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 48 | *c6_pitch_a | surprised | 「你、你幹嘛突然飛過來！」 | [flustered] Wh-what do you think you're doing, flying over here like that?! | ✅ `001` |
| 55 | *c6_pitch_a | shy | 「快、快回去練習啦！你們隊長在叫你！」 | [flustered] G-go back to practice! Your captain's calling you! | ✅ `002` |
| 78 | *c6_pitch_end | normal | 「我、我只是路過。」 | [nervous] I-I was only passing. | ✅ `003` |
| 82 | *c6_pitch_end | normal | 「散、散步不行嗎！」 | [flustered] C-can't a person go for a walk?! | ✅ `004` |
| 94 | *c6_fly_a | surprised | 「……真、真的可以？」 | [surprised] ...R-really? [excited] I can? | ✅ `005` |
| 98 | *c6_fly_a | cute | 「上次只拿了一下……這次總可以騎了吧？」 | [embarrassed] Last time I only got to hold it... so this time I can ride it, surely? | ✅ `006` |
| 102 | *c6_fly_a | smug | 「我、我只是想確認一下，它到底值不值得我父親買十把。」 | [flustered][smug] I-I just want to see whether it's worth Father buying ten. | ✅ `007` |
| 106 | *c6_fly_a | smug | 「哼。你說過要借我騎的，我可沒忘。」 | [smug] Hmph. You said you'd let me ride it. I haven't forgotten. | ✅ `008` |
| 110 | *c6_fly_a | disdain | 「哼。現在把你的『私人東西』借我了？那我就勉為其難幫你鑑定一下吧。」 | [cold] Hmph. So now you'll lend me your 'private property'? Then I suppose I'll do you the favour of assessing it. | ✅ `009` |
| 120 | *c6_fly_a | disdain | 「……比學校那些破掃帚好太多了。」 | [excited] ...It's so much better than those rubbish school brooms. | ✅ `010` |
| 123 | *c6_fly_a | shy | 「謝……」 | [bashful] Thank... | ✅ `011` |
| 125 | *c6_fly_a | cute | 「……沒什麼。」 | [bashful][whispers] ...Never mind. | ✅ `012` |
| 132 | *c6_fly_b | surprised | 「……真、真的可以？」 | [surprised] ...R-really? [excited] I can? | ✅ 共用 `005` |
| 136 | *c6_fly_b | cute | 「上次只拿了一下……這次總可以騎了吧？」 | [embarrassed] Last time I only got to hold it... so this time I can ride it, surely? | ✅ 共用 `006` |
| 140 | *c6_fly_b | smug | 「我、我只是想確認一下，它到底值不值得我父親買十把。」 | [flustered][smug] I-I just want to see whether it's worth Father buying ten. | ✅ 共用 `007` |
| 144 | *c6_fly_b | smug | 「哼。你說過要借我騎的，我可沒忘。」 | [smug] Hmph. You said you'd let me ride it. I haven't forgotten. | ✅ 共用 `008` |
| 148 | *c6_fly_b | disdain | 「哼。現在把你的『私人東西』借我了？那我就勉為其難幫你鑑定一下吧。」 | [cold] Hmph. So now you'll lend me your 'private property'? Then I suppose I'll do you the favour of assessing it. | ✅ 共用 `009` |
| 156 | *c6_fly_b | smug | 「波特，你那把破掃帚，追得上我嗎？」 | [teasing] Potter, think that rubbish broom of yours can keep up with me? | ✅ `018` |
| 165 | *c6_fly_b | happy | 「……下次換你騎光輪，我騎那把破掃帚，照樣贏你。」 | [happy][teasing] ...Next time you take the Nimbus and I'll ride that rubbish broom, and I'll still beat you. | ✅ `019` |
| 172 | *c6_fly_c | sad | 「……喔。」 | [sad] ...Oh. | ✅ `020` |
| 174 | *c6_fly_c | disdain | 「那、那你快回去啊，誰要你陪了。」 | [sad] Th-then go on back. [cold] Nobody asked you to stay. | ✅ `021` |
| 184 | *c6_fly_end | shy | 「……今天的事，不准跟任何人說。」 | [embarrassed] ...You're not to tell anyone about today. | ✅ `022` |
| 302 |  | normal | 「剛、剛好經過而已。」 | [nervous] I-I just happened to be passing. | ✅ `023` |
| 304 |  | smug | 「倒是你，波特。沒有我在旁邊提醒，你有沒有認真上課？」 | [smug] More to the point, Potter, have you been paying attention in class without me there to remind you? | ✅ `024` |
| 305 |  | smug | 「聽說你們早上學了漂浮咒。該不會連一根羽毛都飄不起來吧？」 | [teasing] I heard you learned the Levitation Charm this morning. Don't tell me you can't even get a feather off the ground? | ✅ `025` |
| 314 |  | happy | 「……噗。被我說中了吧？」 | [chuckles] ...Told you so. | ✅ `026` |
| 318 |  | happy | 「笨死了。手腕要這樣——一揮、一點。」 | [teasing] Honestly. Your wrist goes like this — swish and flick. | ✅ `027` |
| 325 |  | shy | 「看、看什麼。唸啊。」 | [flustered] Wh-what are you staring at? Say it! | ✅ `028` |
| 337 | *c6_lesson_a | surprised | 「哇——！」 | [gasps] Whoa—! | ✅ `029` |
| 342 | *c6_lesson_a | happy | 「……還勉強算可以吧。是我教得好。」 | [happy][smug] ...I suppose that'll do. It's because I'm a good teacher. | ✅ `030` |
| 349 | *c6_lesson_b | shy | 「……！誰、誰叫你注意這種事的！」 | [flustered] ...Wh-who told you to notice things like that?! | ✅ `031` |
| 353 | *c6_lesson_b | shy | 「少廢話，快唸！」 | [flustered] Stop talking and say it! | ✅ `032` |
| 360 | *c6_lesson_b | surprised | 「哇——！」 | [gasps] Whoa—! | ✅ 共用 `029` |
| 365 | *c6_lesson_b | happy | 「……還勉強算可以吧。是我教得好。」 | [happy][smug] ...I suppose that'll do. It's because I'm a good teacher. | ✅ 共用 `030` |
| 374 | *c6_lesson_c | angry | 「……哼。隨便你。」 | [hurt][cold] ...Hmph. Suit yourself. | ✅ `035` |
| 383 | *c6_lesson_c | smug | 「……噗。」 | [chuckles] Heh. | ✅ `036` |
| 384 | *c6_lesson_c | smug | 「看吧。不聽本小姐的，就是這種下場。」 | [smug] See? That's what happens when you don't listen to me. | ✅ `037` |
| 393 | *c6_lesson_end | smug | 「衛斯理，你那張臉是怎麼回事？」 | [teasing] Weasley, what's wrong with your face? | ✅ `038` |
| 394 | *c6_lesson_end | smug | 「該不會是咒語學不會，被教授罵了吧？」 | [teasing] Don't tell me you couldn't do the charm and got told off by the professor? | ✅ `039` |
| 405 | *c6_lesson_end | disdain | 「……衛斯理是喝錯魔藥了嗎？突然發什麼脾氣。」 | [scoffs] ...Has Weasley drunk the wrong potion or something? What's he losing his temper for? | ✅ `040` |
| 423 | *c6_tell_a | disdain | 「……就這樣？」 | [scoffs] ...That's all? | ✅ `041` |
| 424 | *c6_tell_a | disdain | 「這次我難得同意衛斯理。」 | [smug] For once, I actually agree with Weasley. | ✅ `042` |
| 425 | *c6_tell_a | disdain | 「畢竟是麻瓜家庭出身的土包子，以為學會一個咒語、多讀兩本書，就能到處顯擺。」 | [cold] She's a Muggle-born bumpkin. Learns one spell, reads a couple of extra books, and thinks she can show off everywhere. | ✅ `043` |
| 426 | *c6_tell_a | disdain | 「那股麻瓜味，怎樣都洗不掉。」 | [cold] That Muggle smell never washes off. | ✅ `044` |
| 429 | *c6_tell_a | disdain | 「上次在圖書館也是，一開口就報上全名和學院，好像怕別人不知道她多用功。」 | [scoffs] Same as in the library that time. The moment she opened her mouth, out came her full name and house, as if she was afraid nobody would notice how hard she studies. | ✅ `045` |
| 443 | *c6_shut_a | sad | 「……兇、兇什麼。」 | [hurt][sad] ...Wh-what are you shouting at me for? | ✅ `046` |
| 447 | *c6_shut_a | sad | 「……這算什麼。」 | [hurt][whispers] ...What's that supposed to mean? | ✅ `047` |
| 448 | *c6_shut_a | sad | 「……我只是實話實說而已。」 | [sad] ...I was only telling the truth. | ✅ `048` |
| 455 | *c6_shut_b | surprised | 「……幹嘛這樣看我？我又沒說錯。」 | [nervous] ...Why are you looking at me like that? I'm not wrong. | ✅ `049` |
| 463 | *c6_shut_b | sad | 「……這算什麼。」 | [hurt][whispers] ...What's that supposed to mean? | ✅ 共用 `047` |
| 464 | *c6_shut_b | sad | 「……我只是實話實說而已。」 | [sad] ...I was only telling the truth. | ✅ 共用 `048` |
| 471 | *c6_shut_c | surprised | 「……你在替那個萬事通說話？」 | [surprised] ...You're sticking up for that know-it-all? | ✅ `052` |
| 473 | *c6_shut_c | angry | 「哼。你該不會以為只有她才用功吧？」 | [angry] Hmph. You don't think she's the only one who works hard, do you? | ✅ `053` |
| 474 | *c6_shut_c | angry | 「我只是不屑像她那樣在課堂上出風頭罷了！」 | [angry] I just can't be bothered to show off in class like she does! | ✅ `054` |
| 481 | *c6_shut_c | disdain | 「……無聊，我懶得跟你爭這個。」 | [scoffs] ...How boring. I'm not arguing with you about this. | ✅ `055` |
| 489 | *c6_tell_b | disdain | 「波特，你說謊的技術還是一樣爛。」 | [scoffs] Potter, you're still a terrible liar. | ✅ `056` |
| 490 | *c6_tell_b | disdain | 「算了……你不想說就算了。」 | [sad][sighs] Oh, fine... if you don't want to tell me, don't. | ✅ `057` |
| 678 | *c6_troll_end | angry | 「溫咖癲啦唯啊薩！」 | [shouting] Wingardium Leviosa! | ✅ `058` |
| 685 | *c6_troll_end | panic | 「格、格蘭傑！妳沒事吧！」 | [panicked][shouting] G-Granger! Are you all right?! | ✅ `059` |
| 691 | *c6_troll_end | angry | 「衛斯理！漂浮咒！快！」 | [shouting] Weasley! The Levitation Charm! Now! | ✅ `060` |
| 771 | *c6_snape_b | shy | 「我……我只是剛好來洗手。」 | [nervous] I... I just happened to come in to wash my hands. | ✅ `061` |
| 782 | *c6_snape_c | angry | 「誰、誰是來找她的！」 | [flustered] Wh-who came looking for her?! | ✅ `062` |
| 787 | *c6_snape_c | shy | 「我……我只是剛好來洗手。」 | [nervous] I... I just happened to come in to wash my hands. | ✅ 共用 `061` |
| 856 |  | disdain | 「……我沒打算跟麻瓜家庭出身的傢伙打好關係。昨晚，只是路過。」 | [cold] ...I've no intention of making friends with a Muggle-born. Last night, I was only passing. | ✅ `064` |
| 865 |  | angry | 「我、我都說了，是路過！」 | [flustered][angry] I-I told you, I was passing! | ✅ `065` |
| 868 |  | angry | 「我、我只是剛好去洗手而已！」 | [flustered][angry] I-I just happened to be going to wash my hands! | ✅ `066` |
| 873 |  | angry | 「哼。」 | [scoffs] Hmph. | ✅ `067` |
| 880 |  | angry | 「閉嘴，衛斯理。」 | [cold] Shut up, Weasley. | ✅ `068` |
| 893 |  | angry | 「波特，你等一下。」 | [cold] Potter, wait a moment. | ✅ `069` |
| 895 |  | angry | 「你昨晚是瘋了嗎？跑去跟山怪打架？」 | [angry] Were you mad last night? Picking a fight with a troll? | ✅ `070` |
| 896 |  | angry | 「你為什麼不叫我？那種咒語，我比衛斯理熟練多了！」 | [angry] Why didn't you call me? I'm far better at that charm than Weasley! | ✅ `071` |
| 898 |  | sad | 「……要是你出了什麼事……」 | [sad][whispers] ...If anything had happened to you... | ✅ `072` |
| 900 |  | cute | 「我、我是說！要是你出了事，誰來當我的對手！」 | [flustered] I-I mean! If anything happened to you, who'd be my rival?! | ✅ `073` |

## ch1_07　第七章　魁地奇首戰

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 225 |  | smug | 「喲，波特。」 | [teasing] Well, well. Potter. | ✅ `001` |
| 228 |  | smug | 「聽說你跟石內卜教授說，那本魁地奇的書是課本？」 | [teasing] I hear you told Professor Snape that Quidditch book was a textbook? | ✅ `002` |
| 229 |  | smug | 「說謊之前，能不能先看一下封面？」 | [smug] Before you lie, could you at least look at the cover? | ✅ `003` |
| 232 |  | smug | 「聽說石內卜教授沒收了你的書？連圖書館的規矩都不懂，扣五分真是活該。」 | [smug] I hear Professor Snape confiscated your book? You don't even know the library rules. Five points serves you right. | ✅ `004` |
| 235 |  | smug | 「聽說你當面頂撞石內卜教授？葛來分多一口氣被扣了十五分？」 | [surprised] I hear you answered back to Professor Snape's face? And Gryffindor lost fifteen points in one go? | ✅ `005` |
| 239 |  | smug | 「……膽子倒是不小嘛。」 | [chuckles] ...You've certainly got some nerve. | ✅ `006` |
| 242 |  | smug | 「怎麼，比賽前一天還在臨時抱佛腳？連規則都還沒搞懂嗎？」 | [teasing] What, cramming the day before the match? Still haven't worked out the rules? | ✅ `007` |
| 247 |  | normal | 「……所以呢？」 | [hesitant] ...Well? | ✅ `008` |
| 251 |  | normal | 「星期六啊。你、你到底準備得怎麼樣了？」 | [nervous] Saturday. H-how ready are you, actually? | ✅ `009` |
| 252 |  | normal | 「光輪有沒有好好保養？木透有沒有教你，博格朝你飛過來的時候要怎麼閃？」 | [nervous] Have you looked after the Nimbus properly? Has Wood taught you how to dodge when a Bludger comes at you? | ✅ `010` |
| 263 |  | shy | 「誰、誰關心你了！」 | [flustered] Wh-who said I care about you?! | ✅ `011` |
| 264 |  | shy | 「我只是……只是要確定史萊哲林贏得夠漂亮而已！要是你一上場就摔下來，我們贏了也不光彩！」 | [flustered] I just... I just want to make sure Slytherin wins properly! If you fall off the moment you start, our win won't count for anything! | ✅ `012` |
| 282 | *c7_snape_a | normal | 「……當然記得。我又不是你。」 | [scoffs] ...Of course I remember. I'm not you. | ✅ `013` |
| 293 | *c7_snape_a | angry | 「石內卜教授才不會做這種事！」 | [angry] Professor Snape would never do something like that! | ✅ `014` |
| 294 | *c7_snape_a | angry | 「他是史萊哲林的院長。你只是因為他討厭你，就什麼壞事都往他身上推！」 | [angry] He's Head of Slytherin. You're blaming everything on him just because he doesn't like you! | ✅ `015` |
| 301 | *c7_snape_a | disdain | 「……好吧。」 | [sighs] ...Fine. | ✅ `016` |
| 302 | *c7_snape_a | disdain | 「我會盯著石內卜教授，然後我就能證明，是你搞錯了。」 | [determined] I'll keep an eye on Professor Snape. Then I'll be able to prove you've got it wrong. | ✅ `017` |
| 304 | *c7_snape_a | cute | 「我、我才不是為了你！是為了石內卜教授的名譽！」 | [flustered] I-I'm not doing it for you! It's for Professor Snape's reputation! | ✅ `018` |
| 315 | *c7_snape_b | disdain | 「波特，你好像有什麼事瞞著我。」 | [curious] Potter, you're hiding something from me. | ✅ `019` |
| 321 | *c7_snape_b | disdain | 「全都寫在你臉上了。」 | [scoffs] It's written all over your face. | ✅ `020` |
| 322 | *c7_snape_b | disdain | 「不說就算了。哼，隨便你。」 | [hurt][scoffs] Don't tell me, then. Hmph. Suit yourself. | ✅ `021` |
| 327 | *c7_snape_end | cute | 「總、總之，星期六不准摔下來。」 | [embarrassed] A-anyway, you're not allowed to fall off on Saturday. | ✅ `022` |
| 328 | *c7_snape_end | cute | 「別丟史萊哲林的臉——」 | [smug] Don't you embarrass Slytherin— | ✅ `023` |
| 329 | *c7_snape_end | cute | 「我、我是說，丟你們葛來分多的臉！」 | [flustered] I-I mean, embarrass Gryffindor! | ✅ `024` |
| 361 |  | normal | 「早啊，波特。臉色這麼差？」 | [teasing] Morning, Potter. Why so pale? | ✅ `025` |
| 364 |  | normal | 「原來是被開除去當搜捕手啊。」 | [smug] Oh, I see. Expelled — straight into the Seeker's job. | ✅ `026` |
| 367 |  | normal | 「等一下輸了，可別在大家面前哭鼻子。」 | [smug] And when you lose, don't go crying in front of everyone. | ✅ `027` |
| 377 | *c7_bf_a | surprised | 「哈？」 | [surprised] Huh? | ✅ `028` |
| 379 | *c7_bf_a | angry | 「我、我是史萊哲林的人！當然是替史萊哲林加油！」 | [flustered][angry] I-I'm a Slytherin! Of course I'm cheering for Slytherin! | ✅ `029` |
| 380 | *c7_bf_a | angry | 「你是睡昏頭了嗎！」 | [annoyed] Are you still half asleep?! | ✅ `030` |
| 387 | *c7_bf_b | disdain | 「哼。臉都白成這樣了，還在嘴硬。」 | [scoffs] Hmph. Pale as a ghost and still talking big. | ✅ `031` |
| 388 | *c7_bf_b | disdain | 「等一下被博格打下掃帚，可別說我沒提醒你。」 | [teasing] When a Bludger knocks you off your broom, don't say I didn't warn you. | ✅ `032` |
| 395 | *c7_bf_c | surprised | 「謝什麼？我是在嘲笑你耶。」 | [surprised] Thank me for what? [scoffs] I'm making fun of you. | ✅ `033` |
| 397 | *c7_bf_c | shy | 「……白痴。」 | [embarrassed][whispers] ...Idiot. | ✅ `034` |
| 407 | *c7_bf_end | normal | 「記得吃飽……」 | [whispers] Make sure you eat something... | ✅ `035` |
| 408 | *c7_bf_end | normal | 「還有，小心點。」 | [whispers] And be careful. | ✅ `036` |
| 441 | *c7_bf_end | normal | 「小心點。」 | [quietly] Be careful. | ✅ `037` |
| 591 |  | normal | 「……我一直盯著石內卜教授。」 | ...I was watching Professor Snape the whole time. | ✅ `038` |
| 592 |  | normal | 「你的掃帚開始亂飛之後，他的眼睛就一直盯著你，眨都沒眨，嘴巴裡不停在唸著什麼。」 | Once your broom started going wild, his eyes never left you. He didn't even blink, and he was muttering something the whole time. | ✅ `039` |
| 593 |  | normal | 「然後，格蘭傑不知道從哪裡冒出來，從教職員看台的後面擠了過去。」 | Then Granger popped up out of nowhere and squeezed past behind the staff stand. | ✅ `040` |
| 594 |  | normal | 「下一秒，石內卜教授的袍子就著火了。」 | The next second, Professor Snape's robes were on fire. | ✅ `041` |
| 595 |  | normal | 「沒過幾秒，你的掃帚就恢復正常了。」 | A few seconds later, your broom was back to normal. | ✅ `042` |
| 600 |  | disdain | 「可是這不代表跟石內卜教授有關。」 | [hesitant] But that doesn't mean Professor Snape had anything to do with it. | ✅ `043` |
| 603 |  | disdain | 「你的掃帚到底怎麼了？好端端的，怎麼會突然亂飛？」 | [curious] What happened to your broom? Why would it suddenly go wild like that? | ✅ `044` |
| 604 |  | disdain | 「光輪兩千是最新型的掃帚，不可能自己壞掉。」 | A Nimbus Two Thousand is the newest model. It can't just break on its own. | ✅ `045` |
| 606 |  | surprised | 「……是有人對它下了咒嗎？」 | [gasps] ...Did someone put a jinx on it? | ✅ `046` |
| 611 |  | normal | 「還有，剛才教職員看台那邊也出了事。石內卜教授的袍子，突然就著火了。」 | And something happened in the staff stand just now, too. Professor Snape's robes suddenly caught fire. | ✅ `047` |
| 612 |  | normal | 「這場比賽，奇怪的地方也太多了吧。」 | There were far too many strange things about this match. | ✅ `048` |
| 618 |  | sad | 「……幸好你沒事。」 | [relieved][whispers] ...I'm glad you're all right. | ✅ `049` |
| 619 |  | sad | 「嚇死人了。」 | [sighs] You scared me half to death. | ✅ `050` |
| 622 |  | sad | 「……飛行課那天，你抓住我的時候，是不是也是這種感覺。」 | [whispers] ...Is that how you felt, the day you caught me in our flying lesson? | ✅ `051` |
| 628 |  | cute | 「我、我是說，你要是在我面前摔死了，我會做惡夢的！就這樣而已！」 | [flustered] I-I mean, if you fell to your death right in front of me, I'd have nightmares! That's all! | ✅ `052` |
| 646 | *c7_end_a | surprised | 「誰、誰擔心你了！」 | [flustered] Wh-who's worried about you?! | ✅ `053` |
| 648 | *c7_end_a | shy | 「我只是……我只是……」 | [embarrassed] I was only... I was only... | ✅ `054` |
| 652 | *c7_end_a | shy | 「……一點點而已。」 | [bashful][whispers] ...Just a little. | ✅ `055` |
| 663 | *c7_end_b | normal | 「……不用謝。我說過我會盯著的。」 | [hesitant] ...You're welcome. I said I'd keep an eye on him. | ✅ `056` |
| 664 | *c7_end_b | normal | 「我只是說到做到而已。」 | [smug] I only did what I said I would. | ✅ `057` |
| 668 | *c7_end_b | normal | 「……不用謝。我只是剛好看到而已。」 | [hesitant] ...You're welcome. I just happened to see it. | ✅ `058` |
| 676 | *c7_end_c | angry | 「我沒說是他！你別亂下定論！」 | [angry] I never said it was him! Don't jump to conclusions! | ✅ `059` |
| 677 | *c7_end_c | angry | 「你就是一定要認定是他，對不對？」 | [hurt][angry] You've already decided it's him, haven't you? | ✅ `060` |
| 682 | *c7_end_c | sad | 「……算了。你沒事就好。」 | [sad] ...Never mind. As long as you're all right. | ✅ `061` |
| 692 | *c7_end_d | angry | 「……對，你沒有。是我自己多管閒事。」 | [hurt][angry] ...Right, you didn't. I was just sticking my nose in. | ✅ `062` |
| 697 | *c7_end_d | sad | 「……算了。你沒事就好。」 | [sad] ...Never mind. As long as you're all right. | ✅ 共用 `061` |
| 703 | *c7_end_end | normal | 「……你的臉。」 | [hesitant] ...Your face. | ✅ `064` |
| 707 | *c7_end_end | normal | 「髒死了。全是泥巴。」 | [scoffs] It's filthy. Covered in mud. | ✅ `065` |
| 715 | *c7_end_end | normal | 「……別動。還有一點。」 | [whispers] ...Hold still. There's a bit more. | ✅ `066` |
| 720 | *c7_end_end | shy | 「剩、剩下的你自己擦！」 | [flustered] Y-you can wipe off the rest yourself! | ✅ `067` |
| 725 | *c7_end_end | shy | 「還有，洗乾淨了才准還我！」 | [flustered] And you're not giving it back until it's been washed! | ✅ `068` |
| 726 | *c7_end_end | shy | 「不准跟別人說！聽到沒有！」 | [flustered] Don't tell anyone! Do you hear me?! | ✅ `069` |
| 732 | *c7_end_end | normal | 「……那天晚上，你說要陪我練習。」 | [hesitant] ...That night, you said you'd practise with me. | ✅ `070` |
| 733 | *c7_end_end | normal | 「今天看你在天上追金探子的時候，我就在想——換作是我，一定抓得比你漂亮。」 | [smug] Watching you chase the Snitch today, I kept thinking — if it were me, I'd have caught it far more elegantly. | ✅ `071` |
| 735 | *c7_end_end | smug | 「所以，說好的練習，你可別想賴掉。」 | [smug] So don't think you can wriggle out of that practice. | ✅ `072` |
| 736 | *c7_end_end | smug | 「……明年，我一定會進代表隊。」 | [smug] ...Next year, I'm making the team. | ✅ `073` |
| 737 | *c7_end_end | smug | 「到時候，換我來抓金探子！你給我等著！」 | [excited] And then it'll be my turn to catch the Snitch! Just you wait! | ✅ `074` |
| 742 | *c7_end_end | cute | 「……哼。」 | [embarrassed] ...Hmph. | ✅ `075` |
| 748 | *c7_end_end | normal | 「……那天晚上，你問我，我自己想不想進代表隊。」 | [quietly] ...That night, you asked me whether I wanted to make the team for myself. | ✅ `076` |
| 749 | *c7_end_end | normal | 「我後來一直在想。」 | [hesitant] I've been thinking about it ever since. | ✅ `077` |
| 750 | *c7_end_end | normal | 「今天，看你在天上追金探子的時候……我就知道答案了。」 | [softly] Today, watching you chase the Snitch... I knew the answer. | ✅ `078` |
| 752 | *c7_end_end | smug | 「……明年，我一定會進代表隊。」 | [smug] ...Next year, I'm making the team. | ✅ 共用 `073` |
| 753 | *c7_end_end | smug | 「到時候，換我來抓金探子！你給我等著！」 | [excited] And then it'll be my turn to catch the Snitch! Just you wait! | ✅ 共用 `074` |
| 758 | *c7_end_end | cute | 「……哼。」 | [embarrassed] ...Hmph. | ✅ 共用 `075` |
| 767 | *c7_end_end | surprised | 「潘、潘西……」 | P-Pansy... | ✅ `082` |

## ch1_08　第八章　聖誕節與意若思鏡

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 30 |  | smug | 「喲，衛斯理。你也要留校？」 | [teasing] Well, Weasley. Staying for Christmas too? | ✅ `001` |
| 31 |  | smug | 「我懂了。家裡沒錢讓你回去，對吧？」 | [smug] Oh, I see. Your family can't afford to have you home, can they? | ✅ `002` |
| 57 | *c8_ron_a | sad | 「我只是說說而已……」 | [hesitant] I was only saying... | ✅ `003` |
| 77 | *c8_ron_c | normal | 「……當然。莊園每年都會辦聖誕舞會。」 | ...Of course. The Manor holds a Christmas ball every year. | ✅ `004` |
| 88 | *c8_ron_end | shy | 「……那天幫你抹臉的事，不准說出去。」 | [whispers] ...About me wiping your face that day — not a word to anyone. | ✅ `005` |
| 89 | *c8_ron_end | shy | 「還有，手帕洗了沒？」 | [embarrassed] And have you washed the handkerchief yet? | ✅ `006` |
| 93 | *c8_ron_end | shy | 「白、白痴！」 | [flustered] I-idiot! | ✅ `007` |
| 94 | *c8_ron_end | shy | 「那個……」 | [hesitant] Um... | ✅ `008` |
| 98 | *c8_ron_end | shy | 「聖、聖誕假……你留在學校，打算做什麼？」 | [nervous] Wh-what are you going to do over the Christmas holidays, staying at school? | ✅ `009` |
| 103 | *c8_ron_end | smug | 「算了，反正一定很無聊吧。整座城堡空蕩蕩的，你就跟幽靈作伴好了。」 | [nervous][smug] Oh, never mind, it's bound to be dull. The whole castle will be empty. You can keep the ghosts company. | ✅ `010` |
| 118 | *c8_xmas_a | disdain | 「……喔。果然很無聊。」 | [hurt][cold] ...Oh. Dull, just as I thought. | ✅ `011` |
| 134 | *c8_xmas_b | shy | 「誰、誰要陪你……」 | [flustered] Wh-who said I'd stay with you... | ✅ `012` |
| 135 | *c8_xmas_b | shy | 「我、我是說……我考慮看看！只是考慮！」 | [flustered] I-I mean... I'll think about it! Only think about it! | ✅ `013` |
| 136 | *c8_xmas_b | shy | 「才、才不是因為你！是家裡的舞會太無聊了！」 | [flustered][hesitant] I-it's not because of you! It's because the ball at home is boring! | ✅ `014` |
| 143 | *c8_xmas_b | shy | 「我、我才不要！父親在家等我。」 | [flustered] I-I will not! Father's expecting me at home. | ✅ `015` |
| 144 | *c8_xmas_b | shy | 「……你自己好好待著吧。」 | [hesitant] ...You'll just have to manage on your own. | ✅ `016` |
| 154 | *c8_xmas_c | surprised | 「……寫信？」 | [surprised] ...Write to me? | ✅ `017` |
| 156 | *c8_xmas_c | cute | 「隨、隨便你。我又不一定會回。」 | [embarrassed][happy] S-suit yourself. I won't necessarily write back. | ✅ `018` |
| 196 |  | angry | 「誰跟蹤你們！圖書館又不是你家開的！」 | [angry] Who's following you?! The library doesn't belong to your family! | ✅ `019` |
| 198 |  | smug | 「倒是你們三個，鬼鬼祟祟的，在找什麼？」 | [smug] More to the point, what are you three sneaking about looking for? | ✅ `020` |
| 209 | *c8_ask_a | normal | 「尼樂‧勒梅？」 | [curious] Nicolas Flamel? | ✅ `021` |
| 213 | *c8_ask_a | normal | 「……沒聽過。」 | ...Never heard of him. | ✅ `022` |
| 215 | *c8_ask_a | smug | 「不過，我家的書房，比這裡的書還多。」 | [smug] But our library at home has more books than this one. | ✅ `023` |
| 218 | *c8_ask_a | smug | 「我……寫信叫母親幫忙找找看好了。」 | [hesitant] I'll... write to Mother and ask her to look. | ✅ `024` |
| 221 | *c8_ask_a | smug | 「放假回家的時候，我幫你翻翻看好了。」 | [hesitant] When I go home for the holidays, I'll have a look for you. | ✅ `025` |
| 225 | *c8_ask_a | cute | 「別、別誤會！我只是好奇而已！」 | [flustered] D-don't get the wrong idea! I'm just curious, that's all! | ✅ `026` |
| 239 | *c8_ask_b | disdain | 「……哼。不說就算了。」 | [hurt][cold] ...Hmph. Don't tell me, then. | ✅ `027` |
| 271 |  | normal | 「沒什麼。寫信給父親而已。」 | [hesitant] Nothing. Just writing to Father. | ✅ `028` |
| 277 |  | normal | 「……不用了。」 | [hesitant] ...There's no need. | ✅ `029` |
| 278 |  | normal | 「父親最近很忙，未必有空招待客人。」 | [hesitant][evasive] Father's been very busy lately. He may not have time for guests. | ✅ `030` |
| 282 |  | normal | 「我先回房了。晚安，潘西。」 | I'm going up to bed. Goodnight, Pansy. | ✅ `031` |
| 324 |  | normal | 「聖誕快樂。」 | [quietly] Merry Christmas. | ✅ `032` |
| 331 |  | normal | 「書的事……我寫信叫母親幫忙找了。」 | [whispers] About the book... I've written to Mother to ask her to look. | ✅ `033` |
| 332 |  | normal | 「有消息的話，再、再告訴你。」 | [embarrassed] If I hear anything, I-I'll let you know. | ✅ `034` |
| 338 |  | shy | 「……我才不是因為你才留下來的。」 | [embarrassed][whispers] ...I'm not staying behind because of you. | ✅ `035` |
| 360 | *c8_bye_a | happy | 「聖誕快樂。」 | [happy] Merry Christmas. | ✅ `036` |
| 371 | *c8_bye_b | happy | 「……回來見。」 | [happy] ...See you when I'm back. | ✅ `037` |
| 435 |  | normal | 「我、我剛好經過而已！」 | [flustered] I-I just happened to be passing! | ✅ `038` |
| 440 |  | shy | 「給、給你。」 | [embarrassed] H-here. | ✅ `039` |
| 442 |  | shy | 「順、順便買的！不要誤會！」 | [flustered] I-I just picked it up while I was at it! Don't get the wrong idea! | ✅ `040` |
| 447 |  | shy | 「你在走廊上老是把手縮在袖子裡，看了就礙眼。」 | [annoyed] You're always hiding your hands in your sleeves in the corridors. It's annoying to look at. | ✅ `041` |
| 448 |  | shy | 「搜捕手的手要是凍壞了，還抓什麼金探子。」 | [scoffs] If a Seeker's hands freeze, how's he supposed to catch the Snitch? | ✅ `042` |
| 449 |  | shy | 「……我才沒有一直盯著你的手看！」 | [flustered] ...I have NOT been staring at your hands! | ✅ `043` |
| 454 |  | normal | 「對了，母親回信了。」 | Oh, and Mother wrote back. | ✅ `044` |
| 455 |  | normal | 「她說書房裡找不到那個人，不過我會繼續幫忙找的。」 | She says she couldn't find him anywhere in our library, but I'll keep looking. | ✅ `045` |
| 473 | *c8_gift_a | disdain | 「……你拿衛斯理家的東西送我？」 | [surprised][suspicious] ...You're giving me something from the Weasleys? | ✅ `046` |
| 483 | *c8_gift_a | cute | 「不用……又沒說不要。」 | [embarrassed] No need... I never said I didn't want it. | ✅ `047` |
| 494 | *c8_gift_b | surprised | 「這是……回禮？」 | [surprised] Is this... a present in return? | ✅ `048` |
| 496 | *c8_gift_b | angry | 「這、這本來就是我的東西！」 | [flustered][angry] Th-this was mine in the first place! | ✅ `049` |
| 501 | *c8_gift_b | cute | 「……白痴。」 | [embarrassed][happy] ...Idiot. | ✅ `050` |
| 502 | *c8_gift_b | cute | 「這不算數……你還欠我一份禮物。」 | [embarrassed] This doesn't count... you still owe me a present. | ✅ `051` |
| 504 | *c8_gift_b | shy | 「……你該不會偷偷拿起來聞過吧？」 | [flustered][quietly] ...You didn't secretly sniff it, did you? | ✅ `052` |
| 510 | *c8_gift_b | shy | 「哼。」 | [scoffs] Hmph. | ✅ `053` |
| 524 | *c8_gift_c | normal | 「沒關係。馬份不缺什麼。」 | [hesitant] It doesn't matter. A Malfoy doesn't want for anything. | ✅ `054` |
| 525 | *c8_gift_c | normal | 「只要我寫信給父親，什麼都能買到。」 | I only have to write to Father, and I can buy whatever I like. | ✅ `055` |
| 526 | *c8_gift_c | normal | 「手套好好用就是了。」 | [softly] Just make good use of the gloves. | ✅ `056` |
| 680 |  | disdain | 「吃飽了就跑到雪地裡大呼小叫，你們葛來分多是小孩子嗎？」 | [scoffs] Running about in the snow shrieking the moment you've eaten. Are you Gryffindors children? | ✅ `057` |
| 687 |  | smug | 「打雪仗？無聊死了。我才不玩那種——」 | [scoffs] A snowball fight? How tedious. I'd never play something like that— | ✅ `058` |
| 700 |  | smug | 「……誰丟的？」 | [cold] ...Who threw that? | ✅ `059` |
| 701 |  | smug | 「衛斯理，你們全都給我站好。」 | [angry] Weasley, all of you — line up. | ✅ `060` |
| 728 |  | smug | 「發什麼呆，波特？這可是打仗。」 | [teasing] What are you daydreaming for, Potter? This is war. | ✅ `061` |
| 741 | *c8_snow_a | happy | 「你完蛋了，波特！」 | [laughs] You're done for, Potter! | ✅ `062` |
| 750 | *c8_snow_b | disdain | 「戰場上哪有什麼偷襲。」 | [scoffs] There's no such thing as a sneak attack in war. | ✅ `063` |
| 755 | *c8_snow_b | smug | 「這叫戰術。」 | [smug] It's called tactics. | ✅ `064` |
| 763 | *c8_snow_c | surprised | 「……波特？喂，你、你沒事吧？」 | [nervous] ...Potter? Hey, a-are you all right? | ✅ `065` |
| 768 | *c8_snow_c | angry | 「你、你這個騙子！」 | [relieved][angry] Y-you liar! | ✅ `066` |
| 779 | *c8_snow_end | normal | 「……你今天也有戴。」 | [quietly] ...You're wearing them today, too. | ✅ `067` |
| 784 | *c8_snow_end | cute | 「……那當然。我挑的東西。」 | [embarrassed][smug] ...Of course they are. I picked them. | ✅ `068` |
| 872 | *c8_mirror_a | surprised | 「呀——！」 | [gasps] Ah—! | ✅ `069` |
| 877 | *c8_mirror_a | surprised | 「這、這是什麼斗篷？我的腳不見了！」 | [whispers] Wh-what is this cloak? My feet have vanished! | ✅ `070` |
| 881 | *c8_mirror_a | surprised | 「隱形斗篷……？你從哪裡弄來這麼稀有的東西？」 | [whispers] An Invisibility Cloak...? Where did you get something this rare? | ✅ `071` |
| 886 | *c8_mirror_a | shy | 「……不准靠太近。」 | [embarrassed][whispers] ...Don't stand so close. | ✅ `072` |
| 896 | *c8_mirror_a | normal | 「……什麼特別的東西？」 | [curious] ...What sort of special things? | ✅ `073` |
| 913 | *c8_mirror_a | surprised | 「……父親站在我後面。」 | [quietly] ...Father is standing behind me. | ✅ `074` |
| 914 | *c8_mirror_a | surprised | 「他把手放在我肩上……在對我笑。」 | [quietly] He's got his hand on my shoulder... and he's smiling at me. | ✅ `075` |
| 915 | *c8_mirror_a | surprised | 「好像我做了什麼……讓他很驕傲的事。」 | [quietly] As if I'd done something... that made him really proud. | ✅ `076` |
| 930 | *c8_mirror_a | sad | 「……你呢？你看到什麼？」 | [sad] ...What about you? What do you see? | ✅ `077` |
| 938 | *c8_mirror_a | sad | 「……你想念他們嗎？」 | [sad] ...Do you miss them? | ✅ `078` |
| 946 | *c8_mirror_a | sad | 「……這樣啊。」 | [whispers] ...I see. | ✅ `079` |
| 1014 | *c8_mirror_c | sad | 「波特，你最近到底——」 | [nervous] Potter, what on earth has been going on with you— | ✅ `080` |
| 1070 | *c8_night3_a | normal | 「……我就知道你還會再來。」 | [softly] ...I knew you'd come back again. | ✅ `081` |
| 1074 | *c8_night3_a | normal | 「剛、剛好經過而已。」 | [nervous] J-just happened to be passing. | ✅ `082` |
| 1081 | *c8_night3_a | sad | 「……是嗎。」 | [sad] ...Is that so. | ✅ `083` |
| 1085 | *c8_night3_a | sad | 「其實，那樣也好。」 | [sad] Actually, maybe that's for the best. | ✅ `084` |
| 1086 | *c8_night3_a | sad | 「再看下去，我大概會一直站在那裡，不想走了。」 | [sighs] If I kept looking, I'd probably stand there forever and never want to leave. | ✅ `085` |
| 1088 | *c8_night3_a | normal | 「……晚安，波特。」 | [whispers] ...Goodnight, Potter. | ✅ `086` |

## ch1_09　第九章　挪威脊背龍

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 34 |  | surprised | 「妳、妳在說什麼？」 | [flustered][nervous] Wh-what are you talking about? | ✅ `001` |
| 52 |  | normal | 「波特。聖誕節過得怎樣？」 | [happy] Potter. How was your Christmas? | ✅ `002` |
| 57 |  | disdain | 「無聊死了。莊園的舞會，每年都是那幾個大人在互相吹捧。」 | [exasperated] Deadly dull. The ball at the Manor is the same few grown-ups flattering each other every single year. | ✅ `003` |
| 58 |  | disdain | 「還有，你信裡說的雪仗……還真是夠幼稚。」 | [scoffs] And that snowball fight in your letter... honestly, how childish. | ✅ `004` |
| 60 |  | cute | 「……下次要打，記得叫我。」 | [embarrassed] ...Next time you have one, remember to ask me. | ✅ `005` |
| 64 |  | cute | 「……話說那個軟糖，勉強還算能入口啦。」 | [hesitant][embarrassed] ...Those sweets were just about edible, I suppose. | ✅ `006` |
| 68 |  | angry | 「對了！你、你居然把手帕當聖誕禮物寄給我？！」 | [angry] And another thing! Y-you actually sent me the handkerchief as a Christmas present?! | ✅ `007` |
| 72 |  | angry | 「我又不是那個意思！」 | [flustered] That's NOT what I meant! | ✅ `008` |
| 81 |  | normal | 「……至少有在用嘛。」 | [bashful] ...At least you're using them. | ✅ `009` |
| 85 |  | normal | 「總、總之，我先走了。」 | [flustered] A-anyway, I'm going. | ✅ `010` |
| 233 |  | surprised | 「……波特？」 | [surprised] ...Potter? | ✅ `011` |
| 237 |  | surprised | 「什麼？」 | [curious] What? | ✅ `012` |
| 251 |  | disdain | 「為什麼我要阻止？」 | [cold] Why should I stop her? | ✅ `013` |
| 252 |  | disdain | 「不過是個葛來分多，關我什麼事。」 | [cold] He's only a Gryffindor. What's it to me? | ✅ `014` |
| 253 |  | disdain | 「隆巴頓好歹也是個巫師，自己的麻煩就該自己解決，用不著別的學院替他出頭。」 | [cold] Longbottom's a wizard, isn't he? He can sort out his own problems. He doesn't need another house fighting his battles for him. | ✅ `015` |
| 267 | *c9_ask_a | normal | 「是啊……你也是葛來分多。」 | [hurt][sad] Yes... you are a Gryffindor. | ✅ `016` |
| 268 | *c9_ask_a | normal | 「不是史萊哲林，我差點就忘了。」 | [sad] Not a Slytherin. I'd almost forgotten. | ✅ `017` |
| 269 | *c9_ask_a | normal | 「我幫你？別往自己臉上貼金了，波特。」 | [cold] Me, help you? Don't flatter yourself, Potter. | ✅ `018` |
| 270 | *c9_ask_a | normal | 「那不過是一時興起，不代表我對你們學院有什麼好感。」 | [cold] That was a passing whim. It doesn't mean I've any fondness for your house. | ✅ `019` |
| 273 | *c9_ask_a | normal | 「……反正你不是一向分得出誰好誰壞嗎？」 | [hurt][sad] ...You've always been able to tell the right sort from the wrong sort, haven't you? | ✅ `020` |
| 283 | *c9_ask_b | angry | 「……你幹嘛這樣看著我？有話就直說啊！」 | [hurt][angry] ...Why are you looking at me like that? If you've something to say, say it! | ✅ `021` |
| 284 | *c9_ask_b | angry | 「你剛才是不是想問，是不是我叫潘西這麼做的？」 | [angry] You were about to ask whether I put Pansy up to it, weren't you? | ✅ `022` |
| 285 | *c9_ask_b | angry | 「在你眼中，史萊哲林的人就是這麼卑鄙，我一直都是個壞人，對吧。」 | [hurt][cold] To you, Slytherins are just that low. I've always been the villain, haven't I? | ✅ `023` |
| 289 | *c9_ask_b | angry | 「我沒打算解釋，也不會道歉。」 | [cold] I've no intention of explaining. And I won't apologise. | ✅ `024` |
| 290 | *c9_ask_b | angry | 「馬份從不向人低頭。」 | [cold] A Malfoy never bows her head to anyone. | ✅ `025` |
| 305 | *c9_ask_c | disdain | 「是啊……」 | [hurt][sad] Yes... | ✅ `026` |
| 306 | *c9_ask_c | disdain | 「……隨便你怎麼想。」 | [hurt][cold] ...Think whatever you like. | ✅ `027` |
| 666 | *c9_box_end | disdain | 「……路過。」 | [cold] ...Just passing. | ✅ `028` |
| 700 | *c9_box_end | disdain | 「波特先生，請問什麼事？」 | [cold] Mr Potter. What can I do for you? | ✅ `029` |

## ch1_10　第十章　禁忌森林

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 57 | *c10_trust_a | disdain | 「是，又如何？」 | [hurt][cold] Yes. And what of it? | ✅ `001` |
| 74 | *c10_trust_b | surprised | 「你……相信我？」 | [surprised] You... [whispers] believe me? | ✅ `002` |
| 156 |  | sad | 「父親要是知道我被罰來禁忌森林，一定會……」 | [nervous][sad] If Father finds out I was given detention in the Forbidden Forest, he'll... | ✅ `003` |
| 194 | *c10_team_a | normal | 「……隨便你。」 | [softly] ...Suit yourself. | ✅ `004` |
| 201 | *c10_team_a | normal | 「這隻狗一直在發抖。」 | [nervous] This dog won't stop shaking. | ✅ `005` |
| 205 | *c10_team_a | normal | 「……哼。」 | [scoffs] ...Hmph. | ✅ `006` |
| 209 | *c10_team_a | normal | 「下星期就要期末考了。」 | Exams are next week. | ✅ `007` |
| 213 | *c10_team_a | normal | 「你的魔藥學，大概會不及格吧。」 | [teasing] You'll probably fail Potions. | ✅ `008` |
| 240 | *c10_ask_a | normal | 「……潘西說，你們半夜要去塔頂做見不得人的事。」 | [quietly] ...Pansy said you lot were sneaking up to the tower at midnight to get up to something. | ✅ `009` |
| 241 | *c10_ask_a | normal | 「她說要去抓你們，讓你們被開除。」 | She said she'd catch you and get you expelled. | ✅ `010` |
| 242 | *c10_ask_a | normal | 「我本來只是想攔住她……順便溜出來提醒你一聲。」 | [hesitant] I only meant to stop her... [embarrassed] and slip out to warn you while I was at it. | ✅ `011` |
| 243 | *c10_ask_a | normal | 「結果潘西跑掉了。被麥教授撞見的人，是我。」 | [sighs] Then Pansy ran off. And the one Professor McGonagall caught was me. | ✅ `012` |
| 249 | *c10_ask_a | normal | 「說不說都一樣，反正都會被扣分。」 | [quietly] It wouldn't have made any difference. We'd have lost points either way. | ✅ `013` |
| 251 | *c10_ask_a | disdain | 「跟那個整天變成虎斑貓的老太婆，有什麼好解釋的？」 | [scoffs] Why would I bother explaining myself to that old woman who keeps turning into a tabby cat? | ✅ `014` |
| 258 | *c10_ask_a | disdain | 「隆巴頓的事、葛來分多的事，我根本就不在乎。」 | [cold] Longbottom, Gryffindor — I couldn't care less about any of it. | ✅ `015` |
| 259 | *c10_ask_a | disdain | 「我是馬份家的人，是史萊哲林。」 | I'm a Malfoy. I'm a Slytherin. | ✅ `016` |
| 260 | *c10_ask_a | disdain | 「他是個巫師。要是有本事，就自己去反抗。」 | [cold] He's a wizard. If he's got any backbone, he can stand up for himself. | ✅ `017` |
| 266 | *c10_ask_a | disdain | 「反正我又沒做錯。」 | [hesitant][cold] Well, I didn't do anything wrong. | ✅ `018` |
| 279 | *c10_ask_b | disdain | 「隆巴頓的事、葛來分多的事，我根本就不在乎。」 | [cold] Longbottom, Gryffindor — I couldn't care less about any of it. | ✅ 共用 `015` |
| 280 | *c10_ask_b | disdain | 「我是馬份家的人，是史萊哲林。」 | I'm a Malfoy. I'm a Slytherin. | ✅ 共用 `016` |
| 281 | *c10_ask_b | disdain | 「他是個巫師。要是有本事，就自己去反抗。」 | [cold] He's a wizard. If he's got any backbone, he can stand up for himself. | ✅ 共用 `017` |
| 287 | *c10_ask_b | disdain | 「反正我又沒做錯。」 | [hesitant][cold] Well, I didn't do anything wrong. | ✅ 共用 `018` |
| 294 | *c10_ask_b | normal | 「……潘西說，你們半夜要去塔頂做見不得人的事。」 | [quietly] ...Pansy said you lot were sneaking up to the tower at midnight to get up to something. | ✅ 共用 `009` |
| 295 | *c10_ask_b | normal | 「她說要去抓你們，讓你們被開除。」 | She said she'd catch you and get you expelled. | ✅ 共用 `010` |
| 296 | *c10_ask_b | normal | 「我本來只是想攔住她……順便溜出來提醒你一聲。」 | [hesitant] I only meant to stop her... [embarrassed] and slip out to warn you while I was at it. | ✅ 共用 `011` |
| 297 | *c10_ask_b | normal | 「結果潘西跑掉了。被麥教授撞見的人，是我。」 | [sighs] Then Pansy ran off. And the one Professor McGonagall caught was me. | ✅ 共用 `012` |
| 303 | *c10_ask_b | normal | 「說不說都一樣，反正都會被扣分。」 | [quietly] It wouldn't have made any difference. We'd have lost points either way. | ✅ 共用 `013` |
| 305 | *c10_ask_b | disdain | 「跟那個整天變成虎斑貓的老太婆，有什麼好解釋的？」 | [scoffs] Why would I bother explaining myself to that old woman who keeps turning into a tabby cat? | ✅ 共用 `014` |
| 459 | *c10_shadow_b | panic | 「波特！波特！」 | [panicked][shouting] Potter! Potter! | ✅ `029` |
| 490 | *c10_shadow_c | panic | 「我才不會丟下你！」 | [terrified][shouting] I'm not leaving you! | ✅ `030` |
| 518 | *c10_shadow_d | panic | 「波特！你瘋了嗎！回來！」 | [panicked][shouting] Potter! Have you gone mad?! Come back! | ✅ `031` |
| 586 | *c10_shadow_end | panic | 「波特！」 | [panicked][shouting] Potter! | ✅ `032` |
| 590 | *c10_shadow_end | panic | 「你、你有沒有怎樣？你的額頭——」 | [panicked][trying not to cry] A-are you all right? Your forehead— | ✅ `033` |
| 600 | *c10_shadow_end | cry | 「笨蛋……你這個笨蛋……」 | [crying] Idiot... you complete idiot... | ✅ `034` |
| 603 | *c10_shadow_end | cry | 「……你是葛來分多沒錯。可是對我來說，你就是波特。」 | [sad] ...Yes, you're a Gryffindor. [whispers] But to me, you're Potter. | ✅ `035` |
| 604 | *c10_shadow_end | cry | 「……這不一樣。」 | [crying][whispers] ...That's different. | ✅ `036` |
| 607 | *c10_shadow_end | cry | 「那天你一句話都不說……我還以為，你已經不想理我了。」 | [trying not to cry] That day you didn't say a word... [crying] I thought you didn't want anything to do with me any more. | ✅ `037` |
| 622 | *c10_shadow_end | surprised | 「……什麼意思？」 | [surprised] ...What does that mean? | ✅ `038` |
| 670 | *c10_shadow_end | normal | 「……沒事。倒是你的狗，從頭到尾都在發抖。」 | [sniffs] ...I'm fine. [cold] Your dog, on the other hand, was shaking the entire time. | ✅ `039` |
| 675 | *c10_shadow_end | normal | 「……回城堡的路上走慢點。你額頭要是又痛起來，我可扶不動你。」 | [hesitant] ...Walk slowly on the way back. [scoffs] If your forehead starts hurting again, I'm not carrying you. | ✅ `040` |
| 691 | *c10_shadow_end | panic | 「……你有沒有怎樣？」 | [nervous] ...Are you all right? | ✅ `041` |
| 696 | *c10_shadow_end | normal | 「哼。命倒是挺硬的。」 | [relieved][scoffs] Hmph. You're harder to kill than you look. | ✅ `042` |
| 805 |  | normal | 「獎盃室那晚的事，我早就猜到是妳做的。」 | [cold] I'd already guessed that business in the trophy room was you. | ✅ `043` |
| 808 |  | normal | 「妳在背後可真沒少動手腳啊。」 | [cold] You've been awfully busy behind my back, haven't you? | ✅ `044` |
| 809 |  | normal | 「我懶得出聲，不代表我會一直容忍妳這樣做。」 | [cold] Just because I didn't bother saying anything doesn't mean I'll put up with it forever. | ✅ `045` |
| 824 |  | normal | 「潘西。」 | [cold] Pansy. | ✅ `046` |
| 825 |  | normal | 「我從來沒有忽視過妳。」 | [quietly] I've never once ignored you. | ✅ `047` |
| 826 |  | normal | 「可是，我想做什麼、跟誰說話，是我的自由。」 | [cold] But what I do, and who I talk to, is my own business. | ✅ `048` |
| 827 |  | normal | 「我最討厭的，就是別人在我背後指手畫腳，替我做決定。」 | [cold] What I hate most is people meddling behind my back and making my decisions for me. | ✅ `049` |
| 828 |  | normal | 「別忘了我是馬份。妳要是不滿意，要不要我寫信跟父親說一聲？」 | [cold] Don't forget I'm a Malfoy. If you're not happy, shall I write to Father about it? | ✅ `050` |
| 840 |  | normal | 「……走吧，波特。早餐要涼了。」 | [sighs][softly] ...Come on, Potter. Breakfast is getting cold. | ✅ `051` |
| 876 |  | smug | 「考得怎樣？」 | [smug] How did it go? | ✅ `052` |
| 881 |  | cute | 「……哼。」 | [embarrassed] ...Hmph. | ✅ `053` |
| 882 |  | cute | 「要是你考不及格，可就丟我的臉了。」 | [smug] If you'd failed, it would've been MY embarrassment. | ✅ `054` |
| 894 |  | normal | 「……留著吧。」 | [bashful] ...Keep it. | ✅ `055` |
| 895 |  | normal | 「考試考到一半把筆弄斷，你是在寫字還是在劈柴？」 | [scoffs] Breaking your quill halfway through an exam — were you writing or chopping firewood? | ✅ `056` |
| 896 |  | normal | 「那天在禁忌森林……你真的沒事吧？」 | [softly] That day in the Forbidden Forest... you really are all right? | ✅ `057` |
| 1022 | *c10_tell_a | surprised | 「今晚？就你們三個？」 | [surprised] Tonight? Just the three of you? | ✅ `058` |
| 1024 | *c10_tell_a | angry | 「你瘋了嗎，波特！」 | [angry] Have you gone mad, Potter?! | ✅ `059` |
| 1029 | *c10_tell_a | normal | 「……三頭犬的事，我知道。」 | [quietly] ...I know about the three-headed dog. | ✅ `060` |
| 1030 | *c10_tell_a | normal | 「你懷疑石內卜教授的事，你也跟我說過。」 | You've told me you suspect Professor Snape, too. | ✅ `061` |
| 1031 | *c10_tell_a | normal | 「那天在禁忌森林，你沒有丟下我。」 | [softly] That day in the Forbidden Forest, you didn't leave me behind. | ✅ `062` |
| 1032 | *c10_tell_a | normal | 「所以這一次，我也不會丟下你。」 | [determined] So this time, I won't leave you behind either. | ✅ `063` |
| 1033 | *c10_tell_a | normal | 「我也要去。」 | [determined] I'm coming too. | ✅ `064` |
| 1037 | *c10_tell_a | normal | 「你要是不讓我去，我就自己跟過去。」 | [cold] If you won't let me come, I'll follow you on my own. | ✅ `065` |
| 1039 | *c10_tell_a | smug | 「午夜，四樓走廊。不准遲到。」 | [smug] Midnight. Third-floor corridor. Don't be late. | ✅ `066` |

## ch1_11　第十一章　活板門之下

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 119 |  | smug | 「你們太慢了。」 | [smug][nervous] You're late. | ✅ `001` |
| 141 |  | disdain | 「哼。我可不是為了你們。」 | [scoffs] Hmph. I'm not doing this for you lot. | ✅ `002` |
| 146 |  | normal | 「……走吧，波特。」 | [whispers] ...Let's go, Potter. | ✅ `003` |
| 154 |  | normal | 「……波特。我知道你在那裡。」 | [quietly] ...Potter. I know you're there. | ✅ `004` |
| 162 |  | normal | 「四樓禁區平常連幽靈都不來，卻傳來三個人的腳步聲和喘氣聲。」 | [cold] Nobody comes to the forbidden corridor. Not even the ghosts. And yet I heard three sets of footsteps, and three people panting. | ✅ `005` |
| 164 |  | sad | 「下午我看見你，那副欲言又止的樣子就知道不對勁了。」 | [sad] This afternoon I saw you, all hesitating like you wanted to say something. I knew something was wrong. | ✅ `006` |
| 168 |  | angry | 「你是不是打算瞞著我，偷偷穿過那扇活板門？」 | [angry] Were you planning to go through that trapdoor behind my back? | ✅ `007` |
| 169 |  | angry | 「為什麼不告訴我？」 | [hurt] Why didn't you tell me? | ✅ `008` |
| 171 |  | sad | 「難道……你還在生我的氣嗎？」 | [hurt][sad] Are you... still angry with me? | ✅ `009` |
| 177 |  | angry | 「閉嘴，波特！」 | [angry] Shut up, Potter! | ✅ `010` |
| 178 |  | angry | 「這種話不准亂說！」 | [angry] Don't you DARE say things like that! | ✅ `011` |
| 185 |  | cry | 「笨蛋……」 | [crying] Idiot... | ✅ `012` |
| 186 |  | cry | 「那麼……至少讓我在這裡等你回來。」 | [crying] Then... [quietly] at least let me wait here for you to come back. | ✅ `013` |
| 191 |  | cry | 「你們要去做的事……很危險吧。」 | [whispers] Whatever you're going to do... it's dangerous, isn't it? | ✅ `014` |
| 195 |  | cry | 「不用說，我不會問。」 | [softly] You don't have to tell me. I won't ask. | ✅ `015` |
| 196 |  | cry | 「我只是……希望你們平安無事。」 | [whispers] I only... want you all to come back safe. | ✅ `016` |
| 219 | *c11_word_a | angry | 「波特！我剛才說了什麼？」 | [angry] Potter! What did I just say? | ✅ `017` |
| 220 | *c11_word_a | angry | 「你再說一次那種話，我就先把你丟給那隻三頭犬！」 | [angry] Say something like that one more time and I'll feed you to that three-headed dog myself! | ✅ `018` |
| 222 | *c11_word_a | cute | 「……烏鴉嘴。」 | [annoyed][embarrassed] ...Don't jinx yourself. | ✅ `019` |
| 229 | *c11_word_b | shy | 「誰、誰要你謝了。」 | [flustered] N-nobody wants your thanks. | ✅ `020` |
| 237 | *c11_word_c | disdain | 「……那隻三個頭的怪物？」 | [scoffs] ...That three-headed monster? | ✅ `021` |
| 238 | *c11_word_c | disdain | 「要不要我乾脆把牠牽回葛來分多的寢室，給你養？」 | [teasing] Shall I just walk it back to Gryffindor Tower so you can keep it as a pet? | ✅ `022` |
| 242 | *c11_word_c | disdain | 「……誰是毛毛？」 | [curious] ...Who's Fluffy? | ✅ `023` |
| 252 | *c11_word_d | normal | 「……這可是你說的。」 | [hesitant] ...I'll hold you to that. | ✅ `024` |
| 256 | *c11_word_end | sad | 「要小心。」 | [sad][whispers] Be careful. | ✅ `025` |
| 257 | *c11_word_end | sad | 「……我在這裡等你。你要是不回來，我就去告訴麥教授。」 | [trying not to cry] ...I'll wait here for you. If you don't come back, I'm going to Professor McGonagall. | ✅ `026` |
| 274 | *c11_word_end | panic | 「波特！快！」 | [panicked][shouting] Potter! Quickly! | ✅ `027` |
| 289 | *c11_word_end | normal | 「……我先吹著。你們快下去，我隨後就跟上。」 | [determined] ...I'll keep playing. You lot get down there. I'll be right behind you. | ✅ `028` |
| 298 | *c11_word_end | normal | 「……我來吹。你們快下去。」 | [determined] ...I'll play. You lot get down there. | ✅ `029` |
| 339 |  | panic | 「不要掙扎！這是魔鬼網！越動，它纏得越緊！」 | [shouting] Stop struggling! It's Devil's Snare! The more you move, the tighter it gets! | ✅ `030` |
| 360 |  | smug | 「……還好有人藥草學有在聽課。」 | [smug] ...Lucky somebody actually listens in Herbology. | ✅ `031` |
| 366 |  | angry | 「才、才不是。」 | [flustered] I-I was not. | ✅ `032` |
| 389 |  | angry | 「別亂揮手，衛斯理！你越揮，牠們越興奮！」 | [angry] Stop flapping your arms, Weasley! The more you wave, the wilder they get! | ✅ `033` |
| 446 | *c11_key_d | disdain | 「別命令我，波特！」 | [annoyed] Don't order me about, Potter! | ✅ `034` |
| 447 | *c11_key_d | disdain | 「還有，別以為只有你會飛。」 | [smug] And don't think you're the only one who can fly. | ✅ `035` |
| 454 | *c11_key_d | smug | 「……剛才是我讓你的。」 | [smug] ...I let you have that one. | ✅ `036` |
| 455 | *c11_key_d | smug | 「不過，還算可以嘛。」 | [embarrassed] Still, not bad. | ✅ `037` |
| 480 |  | normal | 「那我當另一個城堡。」 | Then I'll be the other castle. | ✅ `038` |
| 486 |  | smug | 「比你好就是了。」 | [smug] Better than you, at any rate. | ✅ `039` |
| 502 |  | panic | 「……！」 | [gasps] Ah—! | ✅ `040` |
| 535 | *c11_chess_end | normal | 「……衛斯理，算你厲害。」 | [hesitant] ...Weasley. I'll give you that one. | ✅ `041` |
| 573 | *c11_chess_end | normal | 「……只是昏過去而已。他沒事。」 | [relieved] ...He's only knocked out. He'll be fine. | ✅ `042` |
| 578 | *c11_chess_end | angry | 「不准說出去。」 | [flustered][angry] Not a word of this to anyone. | ✅ `043` |
| 582 | *c11_chess_end | angry | 「我替衛斯理檢查傷勢的事！」 | [flustered] About me checking Weasley's injuries! | ✅ `044` |
| 583 | *c11_chess_end | angry | 「要是讓他知道，他一定會囂張起來，到處胡說八道。」 | [annoyed] If he finds out, he'll get unbearably full of himself and go round telling everyone. | ✅ `045` |
| 648 |  | smug | 「左邊第二瓶和右邊第二瓶既然一樣，就不可能是往前或回頭的藥。那兩種都只有一瓶。」 | [smug] Second from the left and second from the right are the same, so they can't be the forward or backward potion. There's only one of each. | ✅ `046` |
| 649 |  | smug | 「所以那兩瓶，不是毒藥，就是酒。」 | [smug] So those two are either poison or wine. | ✅ `047` |
| 656 |  | smug | 「那還用說。」 | [smug] Naturally. | ✅ `048` |
| 690 |  | normal | 「……幹嘛？」 | [annoyed] ...What? | ✅ `049` |
| 694 |  | normal | 「……別死掉。」 | [hesitant][whispers] ...Don't die. | ✅ `050` |
| 696 |  | smug | 「不然明年就沒有人跟我搶金探子了。」 | [smug] Otherwise who's going to fight me for the Snitch next year? | ✅ `051` |
| 745 | *c11_potion_b | angry | 「波特！你居然在這種時候喝醉——」 | [angry] Potter! How could you get drunk at a time like this— | ✅ `052` |
| 749 | *c11_potion_b | angry | 「……我們現在要怎麼出去？」 | [nervous] ...How are we supposed to get out now? | ✅ `053` |
| 750 | *c11_potion_b | angry | 「我發誓，要是活著出去，以後絕對不讓你碰任何一瓶藥水。」 | [exasperated] I swear, if we get out of here alive, I'm never letting you near a potion again. | ✅ `054` |
| 797 | *c11_potion_c | panic | 「……波特？」 | [terrified][whispers] ...Potter? | ✅ `055` |
| 841 |  | normal | 「可別太快死在裡面啊，波特。」 | [determined][whispers] Don't you dare die in there too soon, Potter. | ✅ `056` |
| 1034 | *c11_fight_c | panic | 「……波特？」 | [terrified][whispers] ...Potter? | ✅ 共用 `055` |
| 1043 | *c11_fight_c | panic | 「波特呢？」 | [panicked] Where's Potter? | ✅ `058` |
| 1073 | *c11_fight_end | panic | 「去去，武器走！」 | [shouting] Expelliarmus! | ✅ `059` |
| 1088 | *c11_fight_end | cry | 「波特！波特！」 | [crying][shouting] Potter! Potter! | ✅ `060` |
| 1094 | *c11_fight_end | cry | 「笨蛋……你給我醒過來……」 | [crying] Idiot... wake up... | ✅ `061` |
| 1095 | *c11_fight_end | cry | 「不准死……你聽到沒有……」 | [crying] You're not allowed to die... do you hear me... | ✅ `062` |

## ch1_12　第十二章　學年末宴會

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 141 |  | angry | 「我已經等了三天了。」 | [angry] I've already waited three days. | ✅ `001` |
| 142 |  | angry | 「妳再阻止，我就寫信給父親！」 | [angry] Stop me again, and I'll write to Father! | ✅ `002` |
| 148 |  | cry | 「你說過，你一定會平安回來。」 | [trying not to cry] You said you'd definitely come back safe. | ✅ `003` |
| 149 |  | cry | 「結果呢？昏了三天！」 | [crying][angry] And what happened? Out cold for three days! | ✅ `004` |
| 152 |  | cry | 「還有，進去之前你說什麼？」 | [sniffs][angry] And what did you say before you went in? | ✅ `005` |
| 153 |  | cry | 「『要是我有什麼事？』——結果你還真的出事了！」 | [crying][angry] 'If anything happens to me'? And then something actually did! | ✅ `006` |
| 160 |  | cute | 「……說好了。」 | [bashful][softly] ...Promise. | ✅ `007` |
| 161 |  | cute | 「以後不管去哪裡，都一定要帶上我。」 | [embarrassed] From now on, wherever you go, you take me with you. | ✅ `008` |
| 162 |  | cute | 「畢竟沒有本小姐盯著，你這笨蛋什麼事都做不好。」 | [smug] After all, without me keeping an eye on you, you can't do anything right, you idiot. | ✅ `009` |
| 166 |  | cute | 「還有，你都不知道，那支笛子有多難吹。我吹到嘴唇都麻了。」 | [exasperated] And you've no idea how hard that flute was to play. My lips went completely numb. | ✅ `010` |
| 171 |  | angry | 「我是認真的！」 | [angry] I'm being serious! | ✅ `011` |
| 173 |  | normal | 「話說，葛來分多對雷文克勞的決賽，你應該還沒聽說吧。」 | [smug] By the way, you've probably not heard about the Gryffindor-Ravenclaw final. | ✅ `012` |
| 174 |  | normal | 「輸得真是慘不忍睹。」 | [scoffs] It was an absolute massacre. | ✅ `013` |
| 178 |  | normal | 「你連這個都不知道？」 | [surprised] You didn't even know that? | ✅ `014` |
| 180 |  | smug | 「明年選拔，我會讓你親眼看看，史萊哲林的搜捕手是什麼樣子。」 | [smug] At trials next year, I'll show you exactly what a Slytherin Seeker looks like. | ✅ `015` |
| 183 |  | smug | 「……所以這個暑假，你得陪我練習。這是你自己說的。」 | [bashful] ...So this summer, you're practising with me. You said so yourself. | ✅ `016` |
| 193 |  | cute | 「我、我才不要跟那兩個土包子擠在一起！我之後再來。」 | [flustered] I-I'm not squeezing in here with those two bumpkins! I'll come back later. | ✅ `017` |
| 256 |  | disdain | 「吵死了，衛斯理。整間病房都聽得到你在吹牛。」 | [annoyed] Pipe down, Weasley. The whole ward can hear you bragging. | ✅ `018` |
| 258 |  | smug | 「三百年來最慘的敗仗……這下可真是名留青史了。」 | [smug] The worst defeat in three hundred years... well, that's one for the history books. | ✅ `019` |
| 259 |  | smug | 「明年，還是乖乖讓我來抓金探子吧。」 | [teasing] Next year, be a good boy and let me catch the Snitch. | ✅ `020` |
| 262 |  | smug | 「……暑假你也別偷懶。說好要一起練習的。」 | [bashful] ...And don't slack off over the summer. We agreed to practise together. | ✅ `021` |
| 277 |  | angry | 「……至少擋住了一半。」 | [annoyed] ...It stopped half of it, at least. | ✅ `022` |
| 282 |  | sad | 「別說了。這種事要是被父親知道，我一定會收到紅色信封。」 | [sad] Don't. If Father ever hears about this, I'll definitely get a Howler. | ✅ `023` |
| 288 |  | angry | 「格蘭傑！」 | [flustered][angry] Granger! | ✅ `024` |
| 294 |  | angry | 「閉嘴，衛斯理！」 | [angry] Shut up, Weasley! | ✅ `025` |
| 295 |  | angry | 「是你倒在棋盤上，害我們差點過不去！」 | [angry] You're the one who collapsed on the chessboard and nearly stopped us getting through! | ✅ `026` |
| 302 |  | cute | 「……哼。」 | [embarrassed] ...Hmph. | ✅ `027` |
| 314 |  | disdain | 「我又沒有亂動。」 | [annoyed] I am NOT moving about. | ✅ `028` |
| 322 |  | normal | 「……幹嘛？」 | [hesitant] ...What? | ✅ `029` |
| 330 |  | normal | 「在禁忌森林，你擋在我前面。」 | [quietly] In the Forbidden Forest, you stood in front of me. | ✅ `030` |
| 332 |  | smug | 「馬份家的人，從不欠別人人情。」 | [smug] A Malfoy never owes anyone a favour. | ✅ `031` |
| 336 |  | normal | 「在禁忌森林，是你拉著我跑的。」 | [quietly] In the Forbidden Forest, you were the one who pulled me along. | ✅ `032` |
| 338 |  | smug | 「這次只是換我拉你一把而已。」 | [smug] This time I just returned the favour. | ✅ `033` |
| 342 |  | normal | 「我在禁忌森林就說過了，我才不會丟下你。」 | [quietly] I told you in the Forbidden Forest — I'd never leave you behind. | ✅ `034` |
| 344 |  | smug | 「馬份說話算話。」 | [smug] A Malfoy keeps her word. | ✅ `035` |
| 348 |  | shy | 「還不是因為你一個人跑進去，讓人放心不下。」 | [bashful] Only because you went in there on your own, and someone had to worry about you. | ✅ `036` |
| 350 |  | smug | 「你看，最後還不是我救了你。」 | [smug] See? In the end, I'm the one who saved you. | ✅ `037` |
| 352 |  | cute | 「……哼。」 | [embarrassed] ...Hmph. | ✅ 共用 `027` |
| 353 |  | cute | 「我、我要回去躺著了。龐芮夫人說我不能一直坐著。」 | [flustered] I-I'm going back to lie down. Madam Pomfrey says I can't sit up for too long. | ✅ `039` |
| 398 |  | sad | 「……我才沒有擔心你。」 | [hesitant][embarrassed] ...I wasn't worried about you. | ✅ `040` |
| 400 |  | normal | 「看你這副樣子，應該是死不了。」 | [scoffs] Looking at you, you're clearly not going to die. | ✅ `041` |
| 402 |  | disdain | 「話說，葛來分多對雷文克勞的決賽，你聽說了吧？」 | [smug] By the way, you've heard about the Gryffindor-Ravenclaw final, haven't you? | ✅ `042` |
| 403 |  | disdain | 「輸得真是慘不忍睹。」 | [scoffs] It was an absolute massacre. | ✅ 共用 `013` |
| 405 |  | smug | 「明年選拔，我會讓你親眼看看，史萊哲林的搜捕手是什麼樣子。」 | [smug] At trials next year, I'll show you exactly what a Slytherin Seeker looks like. | ✅ 共用 `015` |
| 408 |  | smug | 「……所以這個暑假，你得陪我練習。這是你自己說的。」 | [bashful] ...So this summer, you're practising with me. You said so yourself. | ✅ 共用 `016` |
| 417 |  | normal | 「……你之前說，回來以後要把全部的事告訴我。」 | [softly] ...You said that when you came back, you'd tell me everything. | ✅ `046` |
| 428 |  | normal | 「你都不知道，那支笛子有多難吹。我吹到嘴唇都麻了。」 | [exasperated] You've no idea how hard that flute was to play. My lips went completely numb. | ✅ `047` |
| 433 |  | angry | 「我是認真的！」 | [angry] I'm being serious! | ✅ 共用 `011` |
| 438 |  | normal | 「隆巴頓的事，不是我出的主意。天文塔那晚，去告密的人也不是我。」 | [sad] What happened to Longbottom wasn't my idea. And it wasn't me who told on you the night of the tower, either. | ✅ `049` |
| 444 |  | normal | 「哼。現在知道自己有多蠢了？」 | [scoffs] Hmph. Realised how stupid you've been, have you? | ✅ `050` |
| 453 |  | normal | 「……算你還算有點眼光。」 | [embarrassed][smug] ...So you've got some taste after all. | ✅ `051` |
| 456 |  | normal | 「馬份家的人向來光明磊落，才不屑用那種手段。」 | [smug] The Malfoys have always played fair. We'd never stoop to tricks like that. | ✅ `052` |
| 517 |  | normal | 「我沒打算接受野人的道謝。」 | [cold] I've no intention of accepting thanks from an oaf. | ✅ `053` |
| 533 |  | shy | 「……誰跟他是朋友了。」 | [flustered][hesitant] ...Who said I'm his friend? | ✅ `054` |
| 604 |  | smug | 「看到了沒，波特？今年，是我贏了。」 | [smug] Did you see that, Potter? This year, I won. | ✅ `055` |
| 622 | *c12_feast_a | smug | 「你就慢慢等吧，波特。」 | [teasing] Take your time waiting, Potter. | ✅ `056` |
| 623 | *c12_feast_a | smug | 「不過明年，還會是史萊哲林。」 | [smug] Next year, it'll still be Slytherin. | ✅ `057` |
| 629 | *c12_feast_b | smug | 「哼。你本來就該恭喜我。」 | [smug] Hmph. You ought to congratulate me. | ✅ `058` |
| 636 | *c12_feast_c | surprised | 「……你發什麼神經？有什麼好笑的。」 | [flustered][happy] ...What's got into you? What's so funny? | ✅ `059` |
| 652 | *c12_feast_end | normal | 「沒事。」 | [quietly] I'm fine. | ✅ `060` |
| 656 | *c12_feast_end | normal | 「潘西，暑假要來我家玩嗎？」 | Pansy, do you want to come and stay at my house over the summer? | ✅ `061` |
| 671 | *c12_feast_end | normal | 「波特。暑假的時候……我會寫信給你。」 | [hesitant] Potter. Over the summer... I'll write to you. | ✅ `062` |
| 672 | *c12_feast_end | normal | 「你一定要回信。聽到沒有？」 | [embarrassed] You'd better write back. Do you hear me? | ✅ `063` |
| 676 | *c12_feast_end | normal | 「真的？」 | [hopeful] Really? | ✅ `064` |
| 680 | *c12_feast_end | normal | 「這才像樣。」 | [smug] That's more like it. | ✅ `065` |
| 682 | *c12_feast_end | cute | 「要是你敢不回信，我就騎著掃帚飛到你家，把你家的屋頂掀了。」 | [teasing] If you dare not write back, I'll fly my broom to your house and rip the roof off. | ✅ `066` |
| 775 | *c12_feast2_end | smug | 「要不是我在上面守著，你們連活板門都爬不出來，衛斯理。」 | [smug] If I hadn't been keeping watch up there, you'd never have made it back through the trapdoor, Weasley. | ✅ `067` |
| 785 | *c12_feast2_end | normal | 「波特。暑假的時候……我會寫信給你。」 | [hesitant] Potter. Over the summer... I'll write to you. | ✅ 共用 `062` |
| 786 | *c12_feast2_end | normal | 「你一定要回信。聽到沒有？」 | [embarrassed] You'd better write back. Do you hear me? | ✅ 共用 `063` |
| 790 | *c12_feast2_end | normal | 「真的？」 | [hopeful] Really? | ✅ 共用 `064` |
| 794 | *c12_feast2_end | normal | 「這才像樣。」 | [smug] That's more like it. | ✅ 共用 `065` |
| 796 | *c12_feast2_end | cute | 「要是你敢不回信，我就騎著掃帚飛到你家，把你家的屋頂掀了。」 | [teasing] If you dare not write back, I'll fly my broom to your house and rip the roof off. | ✅ 共用 `066` |
| 800 | *c12_feast2_end | normal | 「波特。暑假別太鬆懈了，二年級開學後可不會再讓你那麼好過。」 | [smug] Potter. Don't get too lazy over the summer. Second year won't be so easy on you. | ✅ `073` |
| 802 | *c12_feast2_end | sad | 「還有，那個……暑假的時候……」 | [hesitant] And, um... over the summer... | ✅ `074` |
| 806 | *c12_feast2_end | sad | 「……算了。沒什麼。」 | [sighs][sad] ...Never mind. It's nothing. | ✅ `075` |
| 807 | *c12_feast2_end | sad | 「九月見。」 | See you in September. | ✅ `076` |
| 852 | *c12_feast3_end | normal | 「……波特。」 | [quietly] ...Potter. | ✅ `077` |
| 853 | *c12_feast3_end | normal | 「全校都在傳，你在地底下差點丟了命。」 | [quietly] The whole school's saying you nearly died down there. | ✅ `078` |
| 857 | *c12_feast3_end | normal | 「到底……發生了什麼事？」 | [hesitant] What... actually happened? | ✅ `079` |
| 861 | *c12_feast3_end | normal | 「原來如此。」 | [quietly] I see. | ✅ `080` |
| 862 | *c12_feast3_end | normal | 「幸好你沒死在裡面。」 | [relieved] Good thing you didn't die in there. | ✅ `081` |
| 863 | *c12_feast3_end | normal | 「要是你才一年級就這麼退場，史萊哲林贏起來也太沒意思了。」 | [smug] If you'd bowed out in first year, beating Gryffindor would be far too boring. | ✅ `082` |
| 865 | *c12_feast3_end | smug | 「今年就先讓你們得意一次。」 | [smug] I'll let you lot gloat just this once. | ✅ `083` |
| 866 | *c12_feast3_end | smug | 「明年開學，我會以史萊哲林的身分，親手把學院盃贏回來。」 | When term starts next year, I'll win the House Cup back with my own hands — as a Slytherin. | ✅ `084` |
| 877 | *c12_feast3_end | smug | 「……九月見，波特。」 | [softly] ...See you in September, Potter. | ✅ `085` |
| 903 |  | smug | 「及格？那當然。也不想想是誰的紙條。」 | [smug] A pass? Naturally. Think whose note it was. | ✅ `086` |
| 904 |  | smug | 「不過下次，別想再靠我。」 | [teasing] But next time, don't count on me. | ✅ `087` |
| 913 |  | disdain | 「魔藥學，及格邊緣。」 | [scoffs] Potions. Only just scraped through. | ✅ `088` |
| 915 |  | smug | 「暑假的時候，我會在信裡出作業給你。你敢不寫就試試看。」 | [smug] Over the summer, I'll set you homework in my letters. Just try not doing it. | ✅ `089` |
| 922 |  | normal | 「波特。聽說你考得還不差。」 | [quietly] Potter. I hear you didn't do too badly. | ✅ `090` |
| 963 |  | smug | 「波特。九月一日，不准遲到。」 | [smug] Potter. September the first. Don't be late. | ✅ `091` |
| 968 |  | happy | 「……我的朋友。」 | [bashful] ...My friend. | ✅ `092` |
| 973 |  | panic | 「母親！」 | [flustered][embarrassed] Mother! | ✅ `093` |
| 982 |  | cute | 「……只是個笨蛋而已。」 | [bashful][happy] ...He's just an idiot. | ✅ `094` |
| 983 |  | cute | 「再見，波特。」 | [happy][embarrassed] Goodbye, Potter. | ✅ `095` |
| 988 |  | cute | 「記得那隻貓頭鷹是我挑的。暑假別讓牠閒著。」 | [happy] Remember, I chose that owl. Don't let her sit idle over the summer. | ✅ `096` |
| 1018 |  | happy | 「……我的朋友。」 | [bashful] ...My friend. | ✅ 共用 `092` |
