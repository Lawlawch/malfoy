# 馬份語音英文譯稿（一年級第一至四章）

語音用的英文台詞。只翻馬份（跩珂妮雅）的台詞；劇本文字以 `story/*.txt` 為準，這份只管英文配音稿。

- 聲音：ElevenLabs **Elowen**（`3bMMFnv44fDwVPsFtKwZ`），模型 `eleven_v4`
- 流程：Claude Code 翻譯 → Antigravity 校對 → Lawch 確認 → Claude Code 生成
- 狀態：`✅ 已生成`，備註的編號即檔名 `draconia_<章>_<編號>.mp3`（例：`✅ 016` → `draconia_ch1_01_016.mp3`）；空白＝未生成
- 編號規則：依章內台詞順序分配，一旦分配就固定；新增台詞接續最大號，刪除的號碼不重用；共用音檔的句子沿用第一次出現的編號

## 翻譯規則

1. **語氣標籤**：放在句首，一句最多一個，只用單字標籤。常用：`[sighs]` `[whispers]` `[chuckles]` `[laughs]` `[scoffs]` `[gasps]` `[surprised]` `[curious]` `[smug]` `[teasing]` `[happy]` `[excited]` `[sad]` `[crying]` `[angry]` `[shouting]` `[cold]` `[nervous]` `[hesitant]` `[embarrassed]` `[flustered]` `[annoyed]` `[exasperated]`。新標籤先試一句再大量使用。
2. **不用星號**強調（v4 可能唸出來或忽略）；要加重語氣用全大寫單字（例：`NOT`、`THE Potter`），少用。
3. **英式用詞**：Mother／Father、first-years、trunk、jumper、apologise、term、told off。
4. **口吻**：十一歲的純血大小姐，驕傲、嘴硬；害羞時結巴（`Wh-what`、`I-I`），中文「你、你」→ 英文 `Y-you`。
5. **省略號**照原文保留（`...`），破折號用 `—`。
6. **專有名詞**：波特 Potter、衛斯理 Weasley、克拉 Crabbe、高爾 Goyle、潘西 Pansy、隆巴頓 Longbottom、格蘭傑 Granger、麥教授 Professor McGonagall、石內卜教授 Professor Snape、鄧不利多 Dumbledore、史萊哲林 Slytherin、葛來分多 Gryffindor、魁地奇 Quidditch、搜捕手 Seeker、記憶球 Remembrall、巧克力蛙 Chocolate Frog、鵰鴞 eagle owl、獵場看守 gamekeeper、純血 pure-blood、黑魔王 the Dark Lord、學校董事 school governor、巫師決鬥 wizard's duel、獎盃室 trophy room。
7. **重複台詞**：不同分支裡中英文和語氣標籤都相同的句子，共用同一個音檔（備註會寫「同 Lxx」）；字一樣但情境語氣不同就分開生成。
8. **行號**會隨劇本加指令而位移，插 `@voice` 時以台詞文字定位。



## ch1_01　第一章　長袍店裡的陌生人

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 69 |  | normal | 「袖口再收半吋。上次那件，母親說看起來像借來的。」 | [sighs] Take the cuffs in another half inch. Mother said the last one looked borrowed. | ✅ `001` |
| 74 |  | normal | 「你也是霍格華茲的新生嗎？」 | [curious] Are you starting at Hogwarts too? | ✅ `002` |
| 80 |  | normal | 「我也是。今天父母帶我來買學校用品。」 | So am I. My parents brought me to buy my school things today. | ✅ `003` |
| 81 |  | normal | 「父親和母親在隔壁幫我挑課本和看飛天掃帚，我就先過來量尺寸了。」 | Father and Mother are next door picking out my textbooks and looking at broomsticks, so I came here first to be fitted. | ✅ `004` |
| 84 |  | smug | 「……對了，你可別跟別人說。」 | [whispers] ...By the way, don't you dare tell anyone. | ✅ `005` |
| 85 |  | smug | 「我打算帶飛天掃帚去學校。藏在行李最底下，沒人會發現。」 | [smug] I'm planning to bring a broomstick to school. Hidden at the very bottom of my trunk, no one will ever know. | ✅ `006` |
| 90 |  | happy | 「就是不能帶，才有意思！」 | [chuckles] That's exactly what makes it fun! | ✅ `007` |
| 91 |  | happy | 「一年級新生連魁地奇球隊都不能進，真沒道理！」 | [exasperated] It's completely ridiculous that first-years aren't even allowed on the Quidditch team! | ✅ `008` |
| 102 |  | smug | 「看你的表情，你該不會連魁地奇是什麼都不知道吧？」 | [scoffs] Look at you... don't tell me you don't even know what Quidditch is? | ✅ `009` |
| 112 | c1_open_a | surprised | 「……你還真的不知道？」 | [surprised] ...You really don't know? | ✅ `010` |
| 117 | c1_open_a | happy | 「騎著掃帚在天上打的球賽。全巫師界最棒的運動，沒有任何比賽比得上。」 | [excited] It's a game played on broomsticks, up in the air. The best sport in the whole wizarding world. Nothing else comes close. | ✅ `011` |
| 119 | c1_open_a | smug | 「我從小就在家裡騎掃帚，早就飛得比誰都穩了。」 | [smug] I've been flying at home since I was little. I'm steadier on a broom than anyone. | ✅ `012` |
| 120 | c1_open_a | smug | 「明年要是還進不了學院代表隊，我可丟不起這個臉。」 | If I don't make my house team next year, I'll never live it down. | ✅ `013` |
| 121 | c1_open_a | smug | 「算了，以後再慢慢教你。」 | [sighs] Oh, never mind. I'll teach you properly some other time. | ✅ `014` |
| 128 | c1_open_b | disdain | 「哼。不敢說就是不知道吧。」 | [scoffs] Hmph. If you won't say, then you don't know. | ✅ `015` |
| 129 | c1_open_b | disdain | 「看你這樣子，大概連掃帚都沒見過吧。」 | Looking at you, I doubt you've ever even seen a broomstick. | ✅ `016` |
| 140 | c1_open_c | smug | 「哼。看你那一臉什麼都不知道的樣子。」 | [scoffs] Hmph. You've got 'no idea' written all over your face. | ✅ `017` |
| 141 | c1_open_c | smug | 「騎著掃帚在天上打的球賽。全巫師界最棒的運動，沒有任何比賽比得上。」 | [excited] It's a game played on broomsticks, up in the air. The best sport in the whole wizarding world. Nothing else comes close. | ✅ 共用 `011` |
| 142 | c1_open_c | smug | 「我從小就在家裡騎掃帚，早就飛得比誰都穩了。」 | [smug] I've been flying at home since I was little. I'm steadier on a broom than anyone. | ✅ 共用 `012` |
| 143 | c1_open_c | smug | 「明年要是還進不了學院代表隊，我可丟不起這個臉。」 | If I don't make my house team next year, I'll never live it down. | ✅ 共用 `013` |
| 144 | c1_open_c | smug | 「算了，以後再慢慢教你。」 | [sighs] Oh, never mind. I'll teach you properly some other time. | ✅ 共用 `014` |
| 148 |  | normal | 「你知道自己會分到哪個學院嗎？」 | [curious] Do you know which house you'll be in? | ✅ `022` |
| 152 |  | normal | 「也是，沒有人真的知道。不過我一定是史萊哲林，我們家的人全都是。」 | No, nobody really knows, I suppose. But I'll be in Slytherin. My whole family has been. | ✅ `023` |
| 153 |  | normal | 「你父母也是巫師吧？」 | Your parents are wizards too, aren't they? | ✅ `024` |
| 158 |  | surprised | 「……喔。抱歉。」 | [hesitant] ...Oh. Sorry. | ✅ `025` |
| 160 |  | normal | 「不過他們一定是巫師吧。父親說，霍格華茲根本不該收那些家裡不是巫師的人。」 | But they must have been wizards. Father says Hogwarts shouldn't let in people who don't come from wizarding families at all. | ✅ `026` |
| 161 |  | normal | 「那些人連魔法界的規矩都不懂。」 | They don't even know how things are done in our world. | ✅ `027` |
| 189 |  | normal | 「那個人……是你的朋友？」 | [curious] That man... is he your friend? | ✅ `028` |
| 194 |  | disdain | 「那種沒文化的野人，居然也能在斜角巷隨便走。」 | [cold] Fancy letting a great savage like that wander about Diagon Alley. | ✅ `029` |
| 200 |  | disdain | 「聽說他是霍格華茲的獵場看守？學校還真是什麼人都收。」 | [scoffs] He's the gamekeeper at Hogwarts, isn't he? Honestly, the school will take anyone. | ✅ `030` |
| 210 | c1_hagrid_a | surprised | 「……你認真的？」 | [surprised] ...You're serious? | ✅ `031` |
| 215 | c1_hagrid_a | cute | 「我又沒說錯……他……」 | [hesitant] I wasn't wrong, though... he's... | ✅ `032` |
| 217 | c1_hagrid_a | disdain | 「哼。隨便你，看來你的眼光也就這樣。」 | [scoffs] Hmph. Suit yourself. Clearly your taste isn't up to much. | ✅ `033` |
| 218 | c1_hagrid_a | disdain | 「好心提醒你還不領情。」 | I was only trying to warn you, and that's the thanks I get. | ✅ `034` |
| 225 | c1_hagrid_b | smug | 「聽說他笨手笨腳的，連自己的房子都能燒掉，哪裡沒問題？」 | [smug] I heard he's so clumsy he set fire to his own house. How is that not a problem? | ✅ `035` |
| 233 | c1_hagrid_b | smug | 「哼。隨便你，反正你什麼也不懂。」 | [scoffs] Hmph. Suit yourself. You don't understand anything anyway. | ✅ `036` |
| 234 | c1_hagrid_b | smug | 「我父親說的話，還從來沒錯過。」 | Father has never once been wrong. | ✅ `037` |
| 241 | c1_hagrid_c | smug | 「那種野蠻的傢伙，本來就不值得結交。」 | [smug] Brutes like him simply aren't worth knowing. | ✅ `038` |
| 242 | c1_hagrid_c | smug | 「聰明人懂得挑選朋友。你最好也學著點。」 | Clever people choose their friends carefully. You'd do well to learn that. | ✅ `039` |
| 260 |  | normal | 「等等……」 | [hesitant] Wait... | ✅ `040` |
| 261 |  | normal | 「對了，我還不知道你的名字。」 | I still don't know your name. | ✅ `041` |
| 268 |  | surprised | 「……波特？那個波特？」 | [gasps] ...Potter? THE Potter? | ✅ `042` |
| 276 |  | happy | 「怎麼可能不認識，你可是魔法界的大名人！」 | [excited] Of course I do! You're famous in the wizarding world! | ✅ `043` |
| 278 |  | smug | 「哼，難怪那種大塊頭會急著討好你。」 | [scoffs] Hmph. No wonder that great lump is so keen to please you. | ✅ `044` |
| 283 |  | smug | 「想知道我的名字？」 | [teasing] You want to know my name? | ✅ `045` |
| 284 |  | smug | 「我正要去買魔杖。跟我一起去，我就告訴你。」 | I'm off to buy my wand. Come with me, and I'll tell you. | ✅ `046` |
| 293 | c1_wand_a | smug | 「……算你聰明。」 | [smug] ...Clever boy. | ✅ `047` |
| 304 | c1_wand_b | angry | 「那個大塊頭到底有什麼好！」 | [angry] What is so special about that great oaf?! | ✅ `048` |
| 305 | c1_wand_b | angry | 「哼……隨便你。」 | [scoffs] Hmph... fine. Suit yourself. | ✅ `049` |
| 307 | c1_wand_b | cute | 「不過，你一定要記得我。」 | [embarrassed] But you'd better remember me. | ✅ `050` |
| 308 | c1_wand_b | cute | 「波特，九月一日見。到時我會來找你的。」 | See you on the first of September, Potter. I'll come and find you. | ✅ `051` |
| 328 |  | normal | 「右手。」 | My right. | ✅ `052` |
| 347 |  | angry | 「……這家店的魔杖是不是有問題？」 | [annoyed] ...Is there something wrong with the wands in this shop? | ✅ `053` |
| 372 | c1_box_a | shy | 「……你、你在幹什麼？」 | [flustered] ...Wh-what do you think you're doing? | ✅ `054` |
| 376 | c1_box_a | shy | 「誰、誰要你救啊！我自己也躲得開！」 | [flustered] Wh-who asked you to save me?! I could have got out of the way myself! | ✅ `055` |
| 389 | c1_box_b | shy | 「放、放手！我自己站得穩！」 | [flustered] L-let go! I can stand perfectly well on my own! | ✅ `056` |
| 393 | c1_box_b | shy | 「……別把我的手腕弄疼了。」 | [whispers] ...Don't hurt my wrist. | ✅ `057` |
| 403 | c1_box_c | disdain | 「……你剛才，躲得倒是挺快。」 | [cold] ...You were awfully quick to get out of the way just now. | ✅ `058` |
| 430 |  | happy | 「我、我只是打噴嚏。」 | [flustered] I-I was only sneezing. | ✅ `059` |
| 459 |  | normal | 「霍格華茲准許帶一隻寵物。貓、貓頭鷹，或是蟾蜍。」 | You're allowed to bring one pet to Hogwarts. A cat, an owl, or a toad. | ✅ `060` |
| 460 |  | normal | 「我已經有一隻鵰鴞了，不用再買。」 | I've already got an eagle owl, so I don't need another. | ✅ `061` |
| 465 |  | smug | 「這些都太普通了。你在這裡等著。」 | [scoffs] These are all far too ordinary. Wait here. | ✅ `062` |
| 473 |  | happy | 「這隻很安靜，也很漂亮。就這隻吧。錢我已經付了。」 | [happy] This one's quiet, and it's pretty. This one, then. I've already paid. | ✅ `063` |
| 478 |  | smug | 「不用。這是你陪我挑魔杖的謝禮。」 | [smug] Don't bother. It's a thank-you for coming with me to choose my wand. | ✅ `064` |
| 480 |  | shy | 「只是剛好看那隻順眼而已。你、你可別想太多。」 | [embarrassed] I just happened to like the look of it, that's all. D-don't go getting ideas. | ✅ `065` |
| 485 |  | normal | 「我得去找父母了，不然會被罵。」 | I'd better go and find my parents, or I'll be told off. | ✅ `066` |
| 487 |  | happy | 「波特，九月一日見。到時我會來找你的。」 | [happy] See you on the first of September, Potter. I'll come and find you. | ✅ `067` |
| 753 |  | happy | 「波特，又見面了。」 | [happy] Potter. We meet again. | ✅ `068` |
| 760 |  | smug | 「紅頭髮，舊袍子，還有一件打了補丁的外套。」 | [smug] Red hair, second-hand robes, and a patched-up jumper. | ✅ `069` |
| 761 |  | smug | 「你一定是衛斯理家的。一家都是紅頭髮，這是你們的標誌嗎？」 | You must be a Weasley. The whole lot of you have red hair. Is that your family crest? | ✅ `070` |
| 766 |  | smug | 「沒什麼。只是覺得有點好笑。生了這麼多孩子，連長袍都要輪流穿，真有辦法養得起嗎？」 | [scoffs] Nothing. I just find it a bit funny. So many children, they have to take turns with the robes. Can your family even afford them all? | ✅ `071` |
| 773 |  | happy | 「上次光顧著挑魔杖，連名字都忘了告訴你。」 | [happy] Last time I was so busy choosing my wand, I forgot to tell you my name. | ✅ `072` |
| 776 |  | happy | 「上次你急著走，我還來不及自我介紹。」 | [happy] Last time you rushed off before I could introduce myself. | ✅ `073` |
| 780 |  | happy | 「我是跩珂妮雅‧馬份。叫我馬份就好。」 | I'm Draconia Malfoy. Just call me Malfoy. | ✅ `074` |
| 785 |  | normal | 「巫師家族有好有壞。你剛來，什麼都不認得，我可以教你。」 | Some wizarding families are much better than others. You're new, you don't know who's who. I can teach you. | ✅ `075` |
| 787 |  | disdain | 「別跟這種人混在一起。跟我來，我給你介紹真正值得結交的人。」 | [cold] Don't mix with the wrong sort. Come with me, and I'll introduce you to people actually worth knowing. | ✅ `076` |
| 804 | c1_hand_a | happy | 「哼，看來你還分得清輕重。」 | [happy] Hmph. So you can tell what matters after all. | ✅ `077` |
| 806 | c1_hand_a | smug | 「開學之後，我期待你的表現。波特。」 | [smug] I'm expecting great things from you once term starts, Potter. | ✅ `078` |
| 833 | c1_hand_b | angry | 「……你會後悔的。」 | [angry] ...You'll regret this. | ✅ `079` |
| 849 | c1_hand_c | surprised | 「……什麼？要我向他道歉？」 | [surprised] ...What? Apologise to HIM? | ✅ `080` |
| 854 | c1_hand_c | angry | 「馬份家，從來不會向人道歉！」 | [angry] A Malfoy never apologises to anyone! | ✅ `081` |
| 858 | c1_hand_c | angry | 「……我會記住你的，波特。」 | [cold] ...I'll remember this, Potter. | ✅ `082` |
| 930 | c1_boat_b | shy | 「這邊。」 | [embarrassed] Over here. | ✅ `083` |
| 934 | c1_boat_b | shy | 「別誤會。她們兩個坐不滿，剛好多一個位子而已。」 | Don't get the wrong idea. Those two don't fill the boat, so there happens to be a spare seat. That's all. | ✅ `084` |
| 938 | c1_boat_b | disdain | 「……你不是分得出誰好誰壞嗎？怎麼，還是來了？」 | [cold] ...Didn't you say you could tell the right sort from the wrong? And yet here you are? | ✅ `085` |
| 943 | c1_boat_b | smug | 「哼。馬份的船，當然不會沉。」 | [smug] Hmph. A Malfoy's boat would never sink. | ✅ `086` |
| 947 | c1_boat_b | cute | 「船上還有位子。你要坐就坐，我可沒有邀請你。」 | [embarrassed] There's room in the boat. Sit if you like. I certainly didn't invite you. | ✅ `087` |
| 948 | c1_boat_b | cute | 「……先說好，馬份家可不會道歉的。」 | [whispers] ...And just so you know, a Malfoy doesn't apologise. | ✅ `088` |
| 960 | c1_boat_b | normal | 「介紹一下。這是克拉，那是高爾。」 | Let me introduce you. This is Crabbe, and that's Goyle. | ✅ `089` |
| 961 | c1_boat_b | normal | 「她們家跟我們家，從祖父那一輩就認識了。」 | Our families have known each other since our grandfathers' day. | ✅ `090` |
| 966 | c1_boat_b | normal | 「不用跟她們說話，她們也沒什麼話好說。不過很可靠。」 | You needn't talk to them. They haven't much to say anyway. But they're reliable. | ✅ `091` |
| 974 | c1_boat_b | normal | 「……看吧。」 | [sighs] ...See? | ✅ `092` |
| 980 | c1_boat_b | cute | 「……你、你在看什麼？」 | [flustered] ...Wh-what are you looking at? | ✅ `093` |
| 985 | c1_boat_b | normal | 「湖在下面。」 | The lake is down there. | ✅ `094` |

## ch1_02　第二章　分院儀式

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 56 |  | smug | 「你看起來很緊張啊，波特。」 | [teasing] You look rather nervous, Potter. |  |
| 61 |  | surprised | 「緊張？我？」 | [surprised] Nervous? Me? |  |
| 63 |  | smug | 「我一定是史萊哲林。馬份家的人都是，有什麼好緊張的。」 | [smug] I'll be in Slytherin. Every Malfoy is. What is there to be nervous about? |  |
| 69 |  | smug | 「這還不簡單。」 | Oh, that's simple. |  |
| 70 |  | smug | 「就是……就是一種測驗，很難的那種。」 | [nervous] It's... it's a sort of test. A very hard one. |  |
| 78 |  | cute | 「那、那種事，到時候你就知道了！」 | [flustered] Y-you'll find out when we get there! |  |
| 113 |  | shy | 「我、我才沒有被嚇到！」 | [flustered] I-I was NOT scared! |  |
| 115 |  | angry | 「是那個胖胖的幽靈突然從我旁邊穿過去！太沒禮貌了！」 | [angry] That fat ghost just floated straight past me! How rude! |  |
| 128 | c2_wait_a | normal | 「……對吧？突然從牆裡跑出來，誰都會嚇到的。」 | [hesitant] ...Right? Popping out of the wall like that, anyone would jump. |  |
| 130 | c2_wait_a | smug | 「我只是……比較有禮貌，沒有尖叫而已。」 | [smug] I simply... have better manners. I didn't scream, that's all. |  |
| 140 | c2_wait_b | shy | 「那、那是……我怕你被嚇到跌倒！」 | [flustered] Th-that was... I was worried you'd be so frightened you'd fall over! |  |
| 142 | c2_wait_b | angry | 「我是在扶你！你應該謝謝我才對！」 | [angry] I was holding you up! You ought to be thanking me! |  |
| 149 | c2_wait_b | angry | 「高爾！」 | [shouting] Goyle! |  |
| 159 | c2_wait_c | angry | 「……你再說一次試試看。」 | [cold] ...Say that again. I dare you. |  |
| 161 | c2_wait_c | disdain | 「馬份家的人什麼都不怕。今天的事，你最好忘掉。」 | A Malfoy is afraid of nothing. You'd better forget what happened today. |  |
| 484 |  | normal | 「葛來分多啊……算了。」 | [sighs] Gryffindor... oh, well. |  |
| 486 |  | smug | 「你在火車上握過我的手。可別以為分了學院，就能當作沒這回事。」 | [smug] You shook my hand on the train. Don't think being in a different house means you can pretend that never happened. |  |
| 487 |  | smug | 「跟我做朋友，絕不會讓你吃虧。你想要什麼，馬份家都能幫你弄到。」 | Being my friend will never do you any harm. Whatever you want, the Malfoys can get it for you. |  |
| 490 |  | smug | 「葛來分多。哼，我早就猜到了。」 | [scoffs] Gryffindor. Hmph. I knew it. |  |
| 492 |  | smug | 「分得出誰好誰壞的人，當然要去那種地方。」 | [smug] Someone who can 'tell the right sort from the wrong'. Of course that's where you'd end up. |  |
| 494 |  | cute | 「不過本小姐心情好，你要是真的想跟我做朋友……也不是不可以。」 | [embarrassed] But I'm in a good mood today, so if you really want to be my friend... I suppose I wouldn't say no. |  |
| 497 |  | cute | 「葛來分多……結果你還是去了那種地方啊？」 | [sighs] Gryffindor... so you ended up there after all? |  |
| 499 |  | smug | 「算了……倒是挺像你會去的地方。」 | [smug] Oh, never mind... it does rather suit you. |  |
| 501 |  | cute | 「反正你要是想跟我做朋友……也不是不可以的。」 | [embarrassed] Anyway, if you want to be my friend... I suppose I wouldn't say no. |  |
| 508 |  | normal | 「那隻貓頭鷹，你取名字了嗎？」 | [curious] That owl. Have you named it yet? |  |
| 513 |  | smug | 「……還算有品味。配得上我挑的貓頭鷹。」 | [smug] ...Not bad taste. Worthy of the owl I chose. |  |
| 523 |  | disdain | 「我在跟波特說話，衛斯理。輪不到你插嘴。」 | [cold] I'm talking to Potter, Weasley. Nobody asked you. |  |
| 527 |  | disdain | 「那又怎樣？他在斜角巷就先認識我了。」 | So what? He met me first, in Diagon Alley. |  |
| 535 |  | normal | 「不過既然你是葛來分多，那你就要知道……葛來分多和史萊哲林，從來就是死對頭。」 | But since you're in Gryffindor, you ought to know... Gryffindor and Slytherin have always been bitter rivals. |  |
| 536 |  | normal | 「從今天起，我們就是敵人了。」 | From today on, we're enemies. |  |
| 549 | c2_rival_a | shy | 「我、我哪有說！我說的是『可以』，又沒說『已經是』！」 | [flustered] I-I never said that! I said I wouldn't say no, not that we already were! |  |
| 550 | c2_rival_a | shy | 「而、而且，兩個學院本來就不合，這又不是你說了算的事！」 | [flustered] A-and anyway, our houses don't get along. That's not up to you! |  |
| 556 | c2_rival_a | cute | 「……晚安，波特。」 | [whispers] ...Goodnight, Potter. |  |
| 563 | c2_rival_b | smug | 「……很好。你可別後悔。」 | [smug] ...Very well. You'd better not regret it. |  |
| 564 | c2_rival_b | smug | 「到時候別指望我會對你手下留情。」 | And don't expect me to go easy on you. |  |
| 573 | c2_rival_c | surprised | 「……什麼？」 | [surprised] ...What? |  |
| 580 | c2_rival_c | shy | 「……誰、誰要你的巧克力蛙。我自己買得起。」 | [flustered] ...Wh-who wants your Chocolate Frogs? I can buy my own. |  |
| 582 | c2_rival_c | cute | 「……有鄧不利多以外的卡片嗎？」 | [curious] ...Have you got any cards that aren't Dumbledore? |  |
| 588 | c2_rival_c | angry | 「沒人問妳！」 | [angry] Nobody asked you! |  |

## ch1_03　第三章　地窖裡的魔藥課

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 119 |  | shy | 「誰、誰跟他熟！是他先挑釁的！」 | [flustered] Wh-who said we're close?! He started it! |  |
| 129 |  | shy | 「我、我只是剛好在喝南瓜汁！」 | [flustered] I-I just happened to be drinking pumpkin juice! |  |
| 139 |  | angry | 「我才沒在看他！我是在看……天花板！」 | [angry] I was NOT looking at him! I was looking at... the ceiling! |  |
| 187 |  | smug | 「喲，波特。還有衛斯理。」 | [teasing] Well, well. Potter. And Weasley. |  |
| 188 |  | smug | 「開學第一天就在走廊上原地打轉？」 | First day of term and you're already walking round in circles? |  |
| 189 |  | smug | 「葛來分多的方向感，跟你們的品味一樣差。」 | [smug] Gryffindors have about as much sense of direction as they have taste. |  |
| 195 |  | normal | 「你們要去哪裡？變形學教室？」 | Where are you trying to go? Transfiguration? |  |
| 199 |  | normal | 「往這邊。穿過那幅掛毯，上一層樓，右轉第二扇門。」 | This way. Through that tapestry, up one floor, second door on the right. |  |
| 204 |  | smug | 「馬份從不會迷路。」 | [smug] A Malfoy never gets lost. |  |
| 216 | c3_lost_a | disdain | 「……隨便你。遲到了可別怪我。」 | [cold] ...Suit yourself. Don't blame me when you're late. |  |
| 239 | c3_lost_b | happy | 「算你識相。跟緊一點，別又走丟了。」 | [happy] Sensible of you. Keep up, and don't get lost again. |  |
| 246 | c3_lost_b | shy | 「我、我只是順路而已！」 | [flustered] I-I was only going this way anyway! |  |
| 311 |  | surprised | 「波、波特？你來這裡做什麼？」 | [surprised] P-Potter? What are you doing here? |  |
| 316 |  | smug | 「馬份才不需要預習。這些東西，我不用看也懂。」 | [smug] A Malfoy doesn't need to study ahead. I know all this without even looking. |  |
| 342 | c3_shelf_a | cute | 「……這次倒是沒有整個人撲過來。」 | [teasing] ...At least you didn't throw yourself on top of me this time. |  |
| 346 | c3_shelf_a | cute | 「哼。算你學乖了。」 | [scoffs] Hmph. So you've learned your lesson. |  |
| 350 | c3_shelf_a | cute | 「……我、我自己也拿得到。」 | [embarrassed] ...I-I could have reached it myself. |  |
| 351 | c3_shelf_a | cute | 「只是懶得爬而已。」 | I just couldn't be bothered to climb up, that's all. |  |
| 362 | c3_shelf_b | angry | 「誰需要你扶！我又不是小孩子！」 | [angry] Who needs you to hold it?! I'm not a little child! |  |
| 369 | c3_shelf_b | cute | 「……不准放手。」 | [whispers] ...Don't you dare let go. |  |
| 377 | c3_shelf_c | angry | 「你、你什麼都沒看到！」 | [flustered] Y-you didn't see anything! |  |
| 392 |  | disdain | 「格蘭傑？……沒聽過的姓氏。」 | [cold] Granger? ...Never heard the name. |  |
| 393 |  | disdain | 「家裡是麻瓜吧？真搞不懂霍格華茲怎麼連這種人都收。」 | [scoffs] Muggle family, I suppose? I can't think why Hogwarts takes people like that. |  |
| 404 |  | smug | 「哼。不打擾你們用功了。」 | [smug] Hmph. I'll leave you to your studying, then. |  |
| 579 | c3_answer_c | normal | 「我才沒有笑！」 | [flustered] I was NOT smiling! |  |
| 611 | c3_cauldron_a | shy | 「……你、你為什麼每次都抓我的手腕！」 | [flustered] ...Wh-why do you always grab my wrist?! |  |
| 615 | c3_cauldron_a | shy | 「別抓我手腕！」 | [flustered] Stop grabbing my wrist! |  |
| 620 | c3_cauldron_a | shy | 「……哼。」 | [embarrassed] ...Hmph. |  |
| 635 | c3_cauldron_b | angry | 「……這是我新做的袍子。」 | [angry] ...These are my new robes. |  |
| 655 |  | normal | 「你說我們是朋友？」 | [scoffs] So we're friends, are we? |  |
| 657 |  | smug | 「看你今天這副樣子……我還真不想承認認識你。」 | [smug] After the state of you today... I'd rather not admit I know you. |  |
| 660 |  | smug | 「第一回合，我贏了，波特。」 | [smug] Round one goes to me, Potter. |  |
| 662 |  | smug | 「被扣分的人，可沒資格說要打敗我。」 | Someone who loses house points has no business talking about beating me. |  |
| 665 |  | smug | 「巧克力蛙的卡片，我還在等。」 | I'm still waiting for those Chocolate Frog cards. |  |
| 667 |  | smug | 「看你今天這麼慘，就再給你一點時間好了。」 | [smug] Since you had such a dreadful day, I'll give you a little more time. |  |
| 671 |  | smug | 「……還有，今天沒迷路吧？」 | [teasing] ...And you didn't get lost today, did you? |  |
| 675 |  | smug | 「隨便猜也猜得到。」 | [chuckles] It wasn't hard to guess. |  |
| 680 |  | cute | 「對了……下次自己把課本背好。」 | [embarrassed] Oh, and... learn your textbook yourself next time. |  |
| 681 |  | cute | 「我可不會每次都幫你。」 | I won't be helping you every time. |  |
| 684 |  | cute | 「不過，你今天頂撞石內卜教授的時候……」 | [hesitant] But when you talked back to Professor Snape today... |  |
| 685 |  | cute | 「還挺有膽量的嘛。」 | [embarrassed] That took some nerve. |  |
| 872 |  | smug | 「妳搞錯了。」 | [smug] You've got it wrong. |  |
| 873 |  | smug | 「波特不是純血出身。可是，他是打敗黑魔王的那個男孩。」 | Potter isn't a pure-blood. But he's the boy who defeated the Dark Lord. |  |
| 874 |  | smug | 「這種人留在葛來分多，簡直是浪費。遲早，他都應該要被馬份家所用。」 | Someone like that is wasted in Gryffindor. Sooner or later, he ought to be of use to the Malfoys. |  |
| 881 |  | shy | 「才、才不是！我、我要睡了！」 | [flustered] Th-that's NOT it! I-I'm going to sleep! |  |

## ch1_04　第四章　飛行課與記憶球

| 行 | 分支 | 表情 | 中文 | English | 備註 |
|---|---|---|---|---|---|
| 30 |  | smug | 「飛行課？那種東西，我五歲就會了。」 | [smug] Flying lessons? I could do that when I was five. |  |
| 31 |  | smug | 「去年暑假，我還差點撞上一架麻瓜的直升機。」 | Last summer I very nearly crashed into a Muggle helicopter. |  |
| 58 |  | cute | 「才、才沒有！我只是在喝南瓜汁！」 | [flustered] I-I was NOT! I was just drinking my pumpkin juice! |  |
| 73 |  | angry | 「潘西！」 | [angry] Pansy! |  |
| 163 |  | smug | 「哦，是嗎？那我替他放到樹梢上，讓隆巴頓自己爬上去拿好了。」 | [smug] Oh, is it? Then I'll leave it up a tree for him. Longbottom can climb up and fetch it himself. |  |
| 185 | c4_chase_a | smug | 「我才不要。」 | [smug] I don't think so. |  |
| 188 | c4_chase_a | smug | 「你還記得在斜角巷的時候，我跟你說過的話嗎？」 | Do you remember what I told you in Diagon Alley? |  |
| 191 | c4_chase_a | smug | 「我可是從小就在騎掃帚的。」 | I've been flying since I was little. |  |
| 194 | c4_chase_a | smug | 「現在就讓你見識一下。」 | [teasing] Now let me show you. |  |
| 201 | c4_chase_b | disdain | 「我才不要。」 | [cold] I don't think so. | 語氣與 L185 不同，分開生成 |
| 203 | c4_chase_b | smug | 「有種就上來拿啊，波特！」 | [teasing] Come and get it, if you dare, Potter! |  |
| 210 | c4_chase_c | happy | 「好啊！誰怕誰！」 | [excited] You're on! As if I'm scared of you! |  |
| 212 | c4_chase_c | smug | 「到時候輸了，可別哭著找教授告狀！」 | [smug] And when you lose, don't go running to a professor in tears! |  |
| 228 |  | surprised | 「你……真的是第一次騎？」 | [surprised] You've... really never flown before? |  |
| 236 |  | smug | 「……哼。我就勉強承認你有點實力吧。這記憶球就……」 | [smug] ...Hmph. I suppose I'll admit you're not completely hopeless. As for the Remembrall... |  |
| 253 | c4_save_a | shy | 「笨、笨蛋！我沒事！」 | [flustered] Y-you idiot! I'm fine! |  |
| 254 | c4_save_a | shy | 「記憶球要掉到地上了！」 | [shouting] The Remembrall's going to hit the ground! |  |
| 387 |  | sad | 「……怎麼樣？」 | [nervous] ...Well? |  |
| 388 |  | sad | 「麥教授說了什麼？你、你不會真的被退學了吧？」 | What did Professor McGonagall say? Y-you haven't really been expelled, have you? |  |
| 389 |  | sad | 「如果被退學的話……我會寫信給父親，叫他讓學校撤銷這個決定。」 | If you have... I'll write to Father and make him get the school to reverse it. |  |
| 390 |  | sad | 「父親是學校的董事。他說的話，校長也要聽。」 | Father is one of the school governors. Even the Headmaster has to listen to him. |  |
| 402 | c4_ask_a | surprised | 「……什麼？」 | [surprised] ...What? |  |
| 403 | c4_ask_a | surprised | 「一年級……進代表隊？」 | A first-year... on the house team? |  |
| 404 | c4_ask_a | surprised | 「……這怎麼可能？」 | ...How is that even possible? |  |
| 413 | c4_ask_b | angry | 「沒事？麥教授把你抓走，會是沒事？」 | [angry] Nothing? Professor McGonagall drags you off, and it's nothing? |  |
| 414 | c4_ask_b | angry | 「波特，你說謊的技術爛透了。」 | [scoffs] Potter, you are a terrible liar. |  |
| 421 | c4_ask_b | surprised | 「……一年級？進代表隊？」 | [surprised] ...A first-year? On the house team? |  |
| 422 | c4_ask_b | surprised | 「……這怎麼可能？」 | ...How is that even possible? | 同 L404 |
| 431 | c4_ask_c | cry | 「……真的？」 | [crying] ...Really? |  |
| 435 | c4_ask_c | cry | 「不行！我現在就去寫信，父親一定有辦法——」 | [crying] No! I'm going to write to Father right now. He'll know what to do— |  |
| 440 | c4_ask_c | angry | 「……你在笑什麼？」 | [angry] ...What are you smiling about? |  |
| 441 | c4_ask_c | angry | 「你都快被開除了，還笑得出來！」 | You're about to be expelled and you're laughing?! |  |
| 445 | c4_ask_c | angry | 「你、你這個人！」 | [angry] Y-you... you are UNBELIEVABLE! |  |
| 451 |  | normal | 「哼……算你運氣好。」 | [scoffs] Hmph... lucky you. |  |
| 456 |  | normal | 「……恭喜你。」 | [whispers] ...Congratulations. |  |
| 517 |  | normal | 「波特。」 | Potter. |  |
| 518 |  | normal | 「一年級就當上搜捕手，挺威風的嘛。」 | [teasing] Seeker in your first year. Aren't we grand? |  |
| 520 |  | smug | 「以第一次騎掃帚來說，勉強還算可以吧。」 | [smug] For someone who'd never flown before, I suppose you were passable. |  |
| 524 |  | smug | 「不過，總不能一直讓葛來分多出風頭。」 | But we can't let Gryffindor have all the glory. |  |
| 525 |  | smug | 「我也要讓大家見識一下，史萊哲林的厲害。」 | I'm going to show everyone what Slytherin can do as well. |  |
| 527 |  | normal | 「我要用行動證明給你看——真正有資格上場的人，是我。」 | I'll prove it to you — the one who really deserves to play is me. |  |
| 528 |  | normal | 「就今晚吧。巫師決鬥，只准用魔杖，不准碰到對方。」 | Tonight, then. A wizard's duel. Wands only — no contact. |  |
| 532 |  | normal | 「你該不會連巫師決鬥是什麼都沒聽過吧？」 | [scoffs] Don't tell me you've never even heard of a wizard's duel? |  |
| 542 |  | disdain | 「克拉。」 | [cold] Crabbe. |  |
| 548 |  | normal | 「午夜十二點，獎盃室見。那裡從來不上鎖。」 | Midnight. The trophy room. It's never locked. |  |
| 553 |  | normal | 「要不是我拿走記憶球，你哪有機會被麥教授看到？」 | If I hadn't taken the Remembrall, Professor McGonagall would never have seen you fly. |  |
| 555 |  | cute | 「你能進球隊，有一半是我的功勞。所以，你不能不來！」 | [embarrassed] Half the reason you're on the team is me. So you have to come! |  |
| 573 | c4_go_a | smug | 「哼，這才像話。」 | [smug] Hmph. That's more like it. |  |
| 574 | c4_go_a | smug | 「波特，希望你能撐得久一點。」 | I do hope you last a little while, Potter. |  |
| 575 | c4_go_a | smug | 「要是敢爽約或遲到，你就等著瞧。」 | If you dare stand me up, or turn up late, you'll be sorry. |  |
| 592 | c4_go_b | disdain | 「哼。」 | [sad] Hmph. |  |
| 593 | c4_go_b | disdain | 「馬份說話算話。」 | A Malfoy keeps her word. |  |
| 594 | c4_go_b | disdain | 「無論你來不來，我都會在那裡等你。」 | Whether you come or not, I'll be there waiting for you. |  |
