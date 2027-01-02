// 離線下載的檔案清單：node tools/make_offline_list.mjs（推送前跑）；加 --check 只檢查清單是不是最新
// 輸出根目錄的 offline.json：{ version, files: { "路徑": [內容雜湊, 位元組] } }
// 玩家下載與更新都靠它：雜湊沒變的檔案不重抓，變了＝有更新。清單跟網站上的檔案對不上時，離線下載會失敗，所以一定要在推送前重做
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "offline.json");
const TOP = ["index.html", "manifest.webmanifest"], DIRS = ["engine", "story", "assets"];
const SKIP = /\.md$|-OFL\.txt$|(^|\/)\./;                        // 說明文件、授權文字、隱藏檔：遊戲用不到
const TEXT = /\.(html|js|css|txt|svg|webmanifest)$/;             // git 存成 LF：換行統一後再算，跟網站上的內容一致

function walk(dir) {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? walk(dir + "/" + e.name) : [dir + "/" + e.name]));
}
function buildList() {
  const version = /VERSION = "([^"]+)"/.exec(fs.readFileSync(path.join(root, "engine/core.js"), "utf8"))[1];
  const files = [...TOP, ...DIRS.flatMap(walk)].filter((f) => !SKIP.test(f)).sort();
  const rows = files.map((f) => {
    let b = fs.readFileSync(path.join(root, f));
    if (TEXT.test(f) && b.includes("\r\n")) b = Buffer.from(b.toString("utf8").replace(/\r\n/g, "\n"));
    return `${JSON.stringify(f)}:["${createHash("sha256").update(b).digest("hex").slice(0, 16)}",${b.length}]`;
  });
  return `{"version":${JSON.stringify(version)},"files":{\n${rows.join(",\n")}\n}}\n`;
}
export function listIsFresh() { return fs.existsSync(OUT) && fs.readFileSync(OUT, "utf8").replace(/\r\n/g, "\n") === buildList(); }

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--check")) {
    const ok = listIsFresh();
    console.log(ok ? "離線清單是最新的" : "✗ 離線清單不是最新的：請跑 node tools/make_offline_list.mjs");
    process.exit(ok ? 0 : 1);
  }
  const text = buildList(), d = JSON.parse(text), all = Object.entries(d.files);
  const mb = (l) => (l.reduce((a, [, v]) => a + v[1], 0) / 1e6).toFixed(1);
  fs.writeFileSync(OUT, text);
  console.log(`offline.json：${d.version}，${all.length} 個檔案，${mb(all)} MB（不含語音 ${mb(all.filter(([f]) => !f.startsWith("assets/voice/")))} MB）`);
}
