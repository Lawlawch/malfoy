/* =============================================================
   story.js  故事資料：章節、角色、圖鑑
   ============================================================= */

// 章節。ready = 已經做好（劇本檔 story/<id>.txt 存在）。
export const chapters = [
  { id: "ch1_01", year: 1, n: 1,  title: "長袍店裡的陌生人", ready: true },
  { id: "ch1_02", year: 1, n: 2,  title: "分院儀式", ready: true },
  { id: "ch1_03", year: 1, n: 3,  title: "地窖裡的魔藥課", ready: true },
  { id: "ch1_04", year: 1, n: 4,  title: "飛行課與記憶球", ready: true },
  { id: "ch1_05", year: 1, n: 5,  title: "午夜決鬥", ready: true },
  { id: "ch1_06", year: 1, n: 6,  title: "萬聖節的山怪", ready: true },
  { id: "ch1_07", year: 1, n: 7,  title: "魁地奇首戰", ready: true },
  { id: "ch1_08", year: 1, n: 8,  title: "聖誕節與意若思鏡", ready: true },
  { id: "ch1_09", year: 1, n: 9,  title: "挪威脊背龍", ready: true },
  { id: "ch1_10", year: 1, n: 10, title: "禁忌森林", ready: true },
  { id: "ch1_11", year: 1, n: 11, title: "活板門之下", ready: true },
  { id: "ch1_12", year: 1, n: 12, title: "學年末宴會", ready: true }
];

export const years = ["一年級", "二年級", "三年級", "四年級"];

// 角色。id = 立繪資料夾名（assets/chara/<id>/<表情>.webp，規格見 docs/sprite_spec.md）與頭像檔名（assets/avatar/<id>.webp）
export const characters = {
  // outfits：有這一欄的角色立繪放在 assets/chara/<角色>/<服裝>/<表情>.webp，劇本用 @outfit 切換（跨場景、跨章節沿用）；outfit：預設服裝
  draconia: { name: "馬份",     faces: ["normal", "happy", "sad", "angry", "disdain", "shy", "surprised", "smug", "panic", "cute", "cry", "flustered"], outfits: ["casual", "slytherin", "winter", "quidditch", "harry_scarf"], outfit: "casual" },   // casual 貴族服（便服）（第一、二章）、slytherin 史萊哲林校服（第三章起）、winter 冬裝（史萊哲林校服＋頸巾）、quidditch 史萊哲林球隊服、harry_scarf 校服＋哈利的葛來分多圍巾；五套表情相同
  ron:      { name: "榮恩",     faces: ["normal", "happy", "sad", "angry", "surprised", "disdain", "shy", "panic"], outfits: ["casual", "gryffindor", "winter"], outfit: "casual" },   // casual 便服（第一、二章）、gryffindor 葛來分多校服、winter 冬裝（校服＋頸巾）
  hermione: { name: "妙麗",     faces: ["normal", "happy", "sad", "angry", "shy", "surprised", "cry", "panic", "disdain"], outfits: ["casual", "gryffindor", "winter"], outfit: "casual" },   // casual 便服（第一、二章）、gryffindor 葛來分多校服、winter 冬裝（校服＋頸巾）
  hagrid:   { name: "海格",     faces: ["normal", "happy", "sad", "cry"], outfits: ["adult"], outfit: "adult", scale: 1 },   // adult 成年（現時）；二年級第七章的少年 young 有圖後再加。scale：立繪縮放倍率（預設 1），高大的角色往上長（原 1.15，頭會被裁切，暫時改回 1）
  molly:    { name: "茉莉", faces: ["normal"] },
  ollivander: { name: "奧利凡德", faces: ["normal"] },
  malkin:   { name: "摩金夫人", faces: ["normal"] },
  crabbe:   { name: "克拉",     faces: ["normal"], outfits: ["casual", "slytherin"], outfit: "casual" },   // casual 便服（第一、二章）、slytherin 史萊哲林校服
  goyle:    { name: "高爾",     faces: ["normal"], outfits: ["casual", "slytherin"], outfit: "casual" },
  mcgonagall:  { name: "麥教授",   faces: ["normal", "angry"] },
  sorting_hat: { name: "分類帽",   faces: ["normal"] },
  neville:     { name: "奈威",     faces: ["normal", "happy", "sad", "cry", "panic"], outfits: ["casual", "gryffindor", "winter"], outfit: "casual" },   // casual 便服（第一、二章）、gryffindor 葛來分多校服、winter 冬裝（校服＋頸巾）
  fred:        { name: "弗雷",     faces: ["normal", "angry"], outfits: ["casual", "gryffindor", "quidditch"], outfit: "gryffindor" },   // casual 便服（茉莉手織毛衣，胸前織 F）、gryffindor 葛來分多校服、quidditch 葛來分多球隊服
  george:      { name: "喬治",     faces: ["normal", "angry"], outfits: ["casual", "gryffindor", "quidditch"], outfit: "gryffindor" },   // casual 便服（茉莉手織毛衣，胸前織 G）、gryffindor 葛來分多校服、quidditch 葛來分多球隊服；angry 跟弗雷共用五官
  dumbledore:  { name: "鄧不利多", faces: ["normal", "happy"], outfits: ["elder"], outfit: "elder" },   // elder 年老（現時）
  percy:       { name: "派西",     faces: ["normal"] },
  pansy:       { name: "潘西",     faces: ["normal", "happy", "sad", "angry", "smug", "disdain", "surprised", "panic", "cry"], outfits: ["slytherin", "winter"], outfit: "slytherin" },   // slytherin 史萊哲林校服、winter 冬裝（校服＋頸巾）
  snape:       { name: "石內卜",   faces: ["normal", "angry", "disdain"] },
  hooch:       { name: "胡奇夫人", faces: ["normal"] },
  wood:        { name: "木透",     faces: ["normal"] },
  flitwick:    { name: "孚立維教授", faces: ["normal"] },
  quirrell:    { name: "奎若",   faces: ["normal", "evil", "angry", "panic"] },   // evil＝暴露陰謀後的邪惡表情
  filch:       { name: "飛七",     faces: ["normal", "panic", "angry"], outfits: ["casual"], outfit: "casual" },   // casual 平常（肩上趴著拿樂絲太太）；二年級第三章的 nocat 沒抱貓有圖後再加
  firenze:     { name: "翡冷翠",   faces: ["normal"] },   // 人馬
  peeves:      { name: "皮皮鬼",   faces: ["normal"], alpha: 0.7 },   // alpha：立繪半透明（幽靈）
  nick:        { name: "差點沒頭的尼克", faces: ["normal"], alpha: 0.7 },   // 葛來分多的幽靈（第二章新增）
  flint:       { name: "福林",     faces: ["normal"] },
  pomfrey:     { name: "龐芮夫人", faces: ["normal"] },
  narcissa:    { name: "水仙", faces: ["normal", "happy"] },
  lucius:      { name: "魯休思", faces: ["normal", "smug", "angry"] },   // 馬份的父親；smug＝囂張挑釁的閉嘴冷笑、angry＝冷漠沉著的狂怒
  james:       { name: "詹姆", faces: ["normal"] },   // 哈利的父親；主要當 CG 參考（cg_mirror、cg_album）
  lily:        { name: "莉莉", faces: ["normal"] },   // 哈利的母親；同上
  harry:       { name: "哈利", faces: ["normal"], outfits: ["casual", "gryffindor", "quidditch", "winter"], outfit: "casual", avatar: false },   // 主角，第一人稱：劇本裡不上台，對話紀錄不顯示頭像（avatar: false）；立繪只當 CG 參考。quidditch 球隊服、winter 校服＋頸巾（不戴手套）
  lee:         { name: "李‧喬丹", faces: ["normal"] },   // 只出聲音、從不 @show；頭像 assets/avatar/lee.webp
  unknown:     { name: "？？？",     faces: ["normal"] }   // 刻意隱藏身分的說話者共用：無形黑影立繪（說話者寫 #？？？，用 @show unknown 上台）；頭像 assets/avatar/unknown.webp
};

// 沒有立繪、但會說話的人（#名字 不會被當成打錯字）。值 = 頭像檔名
export const speakers = { "德思禮姨丈": "unknown", "佛地魔": "unknown" };   // 哈利已登記在 characters（不顯示頭像）

// 圖鑑（圖檔放 assets/cg/<id>.webp，沒有圖時顯示佔位）
// ch：CG 出現的章節（決定歸在哪個年級）；hint：圖鑑提示（該年級達成任一年級結局後，點未解鎖格子顯示；沒有 hint 時顯示通用句）。結局的 years：有這個結局的年級
// pos：CG 裁切焦點（"水平% 垂直%"，預設 "50% 50%"）。CG 是方圖，橫向會裁上下、直向會裁左右，焦點決定保留哪一塊；由 Claude Code 決定，原則是橫向、直向都盡可能保持人物完整。posP：直向另設的焦點（直向裁左右，常需要不同的水平焦點），沒寫就用 pos
export const cgs = {
  normal: [
    { id: "cg_robeshop", ch: "ch1_01", name: "長袍店的初遇", pos: "64% 13%" },
    { id: "cg_wandshop", ch: "ch1_01", hint: "盒子落下的那一刻，護住她", name: "魔杖店．落下的盒子", pos: "55% 32%" },
    { id: "cg_handshake", ch: "ch1_01", name: "伸出的手", pos: "50% 25%" },
    { id: "cg_hat", ch: "ch1_02",      name: "分類帽下的她", pos: "50% 15%" },
    { id: "cg_song", ch: "ch1_02",     name: "星空下的校歌", pos: "50% 70%" },
    { id: "cg_library", ch: "ch1_03", hint: "她拿不到的那本書",  name: "書本後的臉", pos: "50% 8%" },
    { id: "cg_mouth", ch: "ch1_03",    name: "地窖裡的嘴型", pos: "58% 14%" },
    { id: "cg_flight", ch: "ch1_04", hint: "在空中抓住她的手",   name: "空中握住的手", pos: "50% 6%" },
    { id: "cg_remembrall", ch: "ch1_04", name: "草地上的記憶球", pos: "62% 8%" },
    { id: "cg_duel", ch: "ch1_05", hint: "赴午夜之約，她會說出心底話",     name: "午夜的月光", pos: "50% 11%" },
    { id: "cg_closet", ch: "ch1_05", hint: "黑暗又狹窄的地方，只容得下兩個人",   name: "櫃子裡", pos: "50% 25%" },
    { id: "cg_fluffy", ch: "ch1_05", hint: "三頭犬面前，站在她身前",   name: "緊抓袍角的手", pos: "45% 78%" },
    { id: "cg_fluffy_b", ch: "ch1_05", hint: "三頭犬面前，護住所有人", name: "身後的同伴", pos: "70% 40%" },
    { id: "cg_broom", ch: "ch1_05", hint: "她羨慕那把光輪兩千，別拒絕她",    name: "捧著光輪的她", pos: "45% 0%" },
    { id: "cg_pitch_solo", ch: "ch1_06", hint: "把夕陽讓給她", name: "夕陽下的光輪", pos: "45% 17%" },
    { id: "cg_pitch_duo", ch: "ch1_06", hint: "和她一起看夕陽",  name: "並肩的晚霞", pos: "55% 12%" },
    { id: "cg_troll", ch: "ch1_06",      name: "山怪背上", pos: "55% 55%" },
    { id: "cg_shield", ch: "ch1_06", hint: "把秘密告訴她，山怪面前她會選擇保護妙麗",     name: "護在身後的人", pos: "50% 40%" },
    { id: "cg_candy", ch: "ch1_07", hint: "當她足夠在乎你的時候",      name: "掌心裡的糖", pos: "50% 3%" },
    { id: "cg_stands", ch: "ch1_07",     name: "看台上的她", pos: "51% 26%" },
    { id: "cg_handkerchief", ch: "ch1_07", name: "手帕", pos: "50% 20%" },
    { id: "cg_gift_hall", ch: "ch1_08", hint: "和她一起留校過聖誕節，她會親手送上禮物", name: "走廊上的禮物", pos: "50% 25%" },
    { id: "cg_cracker", ch: "ch1_08", hint: "在空蕩蕩的長桌旁，與她共度聖誕晚宴",  name: "拉炮裡的花帽子", pos: "50% 0%" },
    { id: "cg_xmas", ch: "ch1_08", hint: "她回家過聖誕節，但寄了聖誕禮物給你",     name: "聖誕節早晨的禮物", pos: "50% 95%" },
    { id: "cg_mirror", ch: "ch1_08",   name: "意若思鏡", pos: "50% 20%" },
    { id: "cg_cloak", ch: "ch1_08", hint: "再去看那面鏡子時，帶她一起去",    name: "斗篷下的兩人", pos: "40% 15%", posP: "55% 15%" },
    { id: "cg_mirror_her", ch: "ch1_08", hint: "鏡中映出的，是她內心的渴望", name: "鏡前的她", pos: "40% 3%" },
    { id: "cg_snowball", ch: "ch1_08", hint: "留校的聖誕節，和她打一場雪仗", name: "雪仗", pos: "50% 12%" },
    { id: "cg_norbert", ch: "ch1_09",  name: "破殼的蘿蔔", pos: "50% 73%" },
    { id: "cg_tower", ch: "ch1_09",    name: "飛向夜空的蘿蔔", pos: "14% 44%" },
    { id: "cg_sleeve", ch: "ch1_10", hint: "禁林裡，依然選擇與她同行",   name: "禁忌森林裡的手", pos: "62% 19%" },
    { id: "cg_shadow", ch: "ch1_10",   name: "戴著兜帽的黑影", pos: "50% 30%" },
    { id: "cg_tears", ch: "ch1_10", hint: "禁林裡，與她冰釋前嫌",    name: "月光下的眼淚", pos: "50% 12%" },
    { id: "cg_flute", ch: "ch1_11",    name: "笛聲與三頭犬", pos: "50% 55%" },
    { id: "cg_keys", ch: "ch1_11", hint: "鑰匙的房間裡，和她分頭包抄",     name: "並肩追逐", pos: "88% 12%" },
    { id: "cg_chess", ch: "ch1_11",    name: "榮恩的棋局", pos: "66% 3%" },
    { id: "cg_potions", ch: "ch1_11",  name: "七個瓶子", pos: "52% 18%" },
    { id: "cg_quirrell", ch: "ch1_11", name: "灼燒", pos: "50% 30%" },
    { id: "cg_blur", ch: "ch1_11", hint: "與她一起走下活板門，她始終在你身旁",     name: "朦朧中的金髮", pos: "50% 20%" },
    { id: "cg_album", ch: "ch1_12",    name: "爸媽的相簿", pos: "50% 65%" },
    { id: "cg_end_ward",    name: "缺席的一年", pos: "50% 15%" },   // 終結結局（重傷）；畫面：病房的天花板
    { id: "cg_end_glasses", name: "沒有活下來的男孩", pos: "35% 55%" },   // 終結結局（死亡）；畫面：碎裂的眼鏡
    { id: "cg_end_mirror",  name: "沉淪鏡中", pos: "50% 30%" },    // 終結結局（意若思鏡）
    { id: "sp_drunk",       name: "一杯倒的救世主", pos: "31% 22%" }    // 隱藏結局 sp_drunk（第十一章魔藥謎題）
  ],
  ending: [   // line：年級結算頁的結局語句（可用 \n 換行）
    { id: "y1_A", years: [1], hint: "跟她和好，如果她早知道你懷疑石內卜，就把秘密告訴她", name: "一年級結局：綠色的學院盃", pos: "45% 22%", line: "那一年的學院盃是綠色的。\n可是那天晚上，我一點也不覺得自己輸了。" },
    { id: "y1_B", years: [1], hint: "跟她和好，卻把秘密留在心裡", name: "一年級結局：紅與綠之間", pos: "45% 28%", line: "紅色與綠色的旗幟底下，\n她沒有看著獎盃，只是看著我。" },
    { id: "y1_C", years: [1], hint: "即使彼此有了心結，她依然在遠處守護著你", name: "一年級結局：隔著人群的約定", pos: "45% 12%", line: "隔著月台上的人群，她說：「寫信給我。」\n我們的友情，從這個夏天重新出發。" },
    { id: "y1_D", years: [1], hint: "跟原著一樣，由你們三個人走下活板門", name: "一年級結局：三個人的歸途", pos: "51% 26%", line: "那一年，我們三個一起走出了月台。\n九月一日，還會再來。" },
    // 終結結局（三種：重傷、死亡、沉淪鏡中；id 不分年級，名稱與 CG 同名）：terminal＝不解鎖下一章；cg＝結算頁與圖鑑要用的圖（共用一般 CG）。需引擎支援，見 terminal_ending_spec.md
    { id: "end_ward", years: [1], hint: "這一年，在病床上度過",   cg: "cg_end_ward",    name: "終結：缺席的一年", terminal: true, line: "等我能再握住魔杖的時候，\n這一年已經過完了。" },
    { id: "end_death", years: [1], hint: "不是每次都能活下來",  cg: "cg_end_glasses", name: "終結：沒有活下來的男孩", terminal: true, line: "那道閃電形的疤，\n再也不會痛了。" },
    { id: "end_mirror", years: [1], hint: "你終究沉溺在鏡中的夢裡", cg: "cg_end_mirror",  name: "終結：沉淪鏡中", terminal: true, line: "鏡子裡，他們一直對我笑。\n鏡子外面，已經沒有人在等我了。" },
    // 隱藏結局（彩蛋）：hidden＝跟終結一樣不解鎖下一章，改顯示搞笑風的隱藏結局頁；圖鑑列在「彩蛋 CG」分頁（#1001 起）
    { id: "sp_drunk", years: [1], hint: "在最後的房間前，你喝醉了",   cg: "sp_drunk",       name: "隱藏結局：一杯倒的救世主", hidden: true, line: "一杯蕁麻酒下肚，救世主倒了。\n奎若看了看，決定今晚先回去睡覺。" }
  ]
};

// 隱藏數值初始值（新遊戲時）
export const initialFlags = { bond: 50 };
// 數值上下限（自動夾住）
export const flagRange = { bond: [0, 100] };

// 每個年級開始時重設的數值（目前只有羈絆）。進入新年級的第一章時，bond 換成這裡的值，其他旗標全部保留。
// 沒寫的年級用 initialFlags 的 bond。起始值由 Lawch 決定（寫在該年級劇本的總覽分頁），例：{ 2: { bond: 50 } }
export const yearStart = { 2: { bond: 50 } };
