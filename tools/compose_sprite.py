# 立繪：「只換五官」合成表情（做法見 docs/sprite_spec.md 第七節，操作流程見 .claude/skills/sprite-expression/SKILL.md）
# 需要：pip install numpy pillow opencv-python-headless
#
#   python3 tools/compose_sprite.py grid   <角色> <輸出.png> [圖檔]
#       基準 normal 的臉部加座標格，並畫出參數表裡的範圍（定新角色的臉部範圍用）
#   python3 tools/compose_sprite.py face   <角色> <表情> <表情圖> <輸出資料夾> [服裝,服裝…]
#       把表情圖的五官貼到每一套服裝的 normal 上；沒指定服裝就全部都做
#   python3 tools/compose_sprite.py outfit <角色> <新服裝> <去背 normal.png> <輸出資料夾>
#       新服裝：修透底後，把基準服裝現有的每個表情（含 normal）貼上去；keep_normal 的角色（雙胞胎）normal 保留自己的臉
#
# 輸出：<資料夾>/chara/<角色>/[<服裝>/]<表情>.webp（路徑和 assets/chara 相同，確認後整包複製過去）
#       <資料夾>/check_<…>.png：每列是一套服裝，左到右＝normal｜對齊後的表情圖｜合成結果｜貼上範圍
# 角色參數在 tools/sprite_faces.json，座標都是「基準服裝 normal」上的像素（1008×1792）。
import json
import os
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

sys.dont_write_bytecode = True
import cv2
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from fix_sprite import fix

CHARA = os.path.join(HERE, "..", "assets", "chara")
FACES = os.path.join(HERE, "sprite_faces.json")
W, H = 1008, 1792
GREY = (110, 123, 139)                       # 生成底色（灰藍）：把透明立繪疊在同色底上再跟表情圖比
I3 = np.eye(3)


# ---------- 讀圖、座標 ----------
def load(path):
    im = Image.open(path)
    if im.size != (W, H):
        sys.exit(f"✗ {path} 是 {im.size[0]}×{im.size[1]}，不是 {W}×{H}：不要自行縮放，請 Lawch 重新輸出")
    return np.array(im.convert("RGBA")).astype(np.float32)


def flat(im):
    k = im[..., 3:] / 255
    return im[..., :3] * k + np.array(GREY, np.float32) * (1 - k)


def gray(rgb):
    return cv2.GaussianBlur(cv2.cvtColor(rgb.clip(0, 255).astype(np.uint8), cv2.COLOR_RGB2GRAY), (0, 0), 0.8)


def moved(F, pts):                           # 基準座標 → 該服裝座標
    p = np.asarray(pts, np.float64).T
    return (F[:2] @ np.vstack([p, np.ones(p.shape[1])])).T


def fill(pts, F=I3):
    m = np.zeros((H, W), np.uint8)
    cv2.fillPoly(m, [np.round(moved(F, pts)).astype(np.int32)], 255)
    return m


def rect(b):
    return [(b[0], b[1]), (b[2], b[1]), (b[2], b[3]), (b[0], b[3])]


def warp(rgb, F):                            # F：輸出座標 → 來源座標
    return cv2.warpAffine(rgb, F[:2].astype(np.float32), (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP,
                          borderMode=cv2.BORDER_REPLICATE).clip(0, 255)


# ---------- 對齊（ECC 仿射）：回傳「a 座標 → b 座標」----------
def ecc(a, b, mask, box):
    x0, y0, x1, y1 = box
    M = np.eye(2, 3, dtype=np.float32)
    try:
        for blur in (15, 5):
            cc, M = cv2.findTransformECC(a[y0:y1, x0:x1], b[y0:y1, x0:x1], M, cv2.MOTION_AFFINE,
                                         (3, 200, 1e-6), mask[y0:y1, x0:x1], blur)
    except cv2.error:
        sys.exit("✗ 對不齊：表情圖的頭部和 normal 差太多（低頭、轉頭、大小不同，或不是同一個角色）")
    T = np.array([[1, 0, x0], [0, 1, y0], [0, 0, 1.0]])
    return cc, T @ np.vstack([M, [0, 0, 1]]) @ np.linalg.inv(T)


def face_points(c):                          # 臉的上緣中點、下緣中點（只用來量位移）
    p = np.array(c.get("line") or rect(c["box"]), np.float64)
    x = (p[:, 0].min() + p[:, 0].max()) / 2
    return (x, p[:, 1].min()), (x, p[:, 1].max())


def report(name, c, cc, F):
    ang = float(np.degrees(np.arctan2(F[1, 0], F[0, 0])))
    sc = float(np.sqrt(abs(np.linalg.det(F[:2, :2]))))
    d = [moved(F, [p])[0] - p for p in face_points(c)]
    bad = []
    if cc < 0.93: bad.append("相似度偏低")
    if abs(ang) > 1: bad.append("頭轉了")
    if abs(sc - 1) > 0.03: bad.append("頭的大小不同")
    if max(np.abs(x).max() for x in d) > 8: bad.append("頭的位置差太多")
    print(f"  對齊 {name}：相似度 {cc:.3f}，旋轉 {ang:+.2f}°，大小 {sc:.3f}，臉上緣 {d[0].round(1).tolist()}，下緣 {d[1].round(1).tolist()}"
          + (f"  ⚠ {'、'.join(bad)}：先看檢查圖，多半要請 Lawch 重生成" if bad else ""))


# ---------- 貼上 ----------
def soft(m, base, sigma):                    # 羽化；只貼在底圖完全不透明的地方，所以輪廓和透明度永遠跟 normal 一樣
    return np.where(base[..., 3] > 250, cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), sigma), 0)


def tone(d, ring, sigma):                    # 用範圍邊緣的膚色差，把表情圖的色調校正到跟底圖一樣
    G = lambda x: cv2.GaussianBlur(x, (0, 0), sigma)
    w = (ring & (np.abs(d).max(-1) < 14)).astype(np.float32)
    return np.stack([G(d[..., i] * w) for i in range(3)], -1) / (G(w) + 2e-3)[..., None]


def paste_two(b, s, c, F, k):
    """學生：line＝連線條一起換的範圍，color＝只帶入臉紅顏色的外圈（臉頰輪廓、髮絲旁，帶線條會疊出殘影）"""
    K = np.ones((3, 3), np.uint8)
    MC = soft(cv2.erode(fill(c["color"], F), K, iterations=c.get("color_erode", 3)), b, 4)
    ML = soft(cv2.erode(fill(c["line"], F), K, iterations=1), b, 2)
    for p in c.get("patch", {}).get(k, []):  # 個別表情另外補的地方：靠近輪廓的眼淚、伸進瀏海的眉尾
        ML = np.maximum(ML, soft(fill(p, F), b, 1.2))
    d = flat(b) - s
    e = (tone(d, np.abs(MC - 0.5) < 0.45, 22) - d).astype(np.float32)
    q = moved(F, c["color"])
    x0, y0 = np.maximum(q.min(0).astype(int) - 60, 0)
    x1, y1 = q.max(0).astype(int) + 60
    u = (e[y0:y1, x0:x1].clip(-127, 127) + 128).astype(np.uint8)
    low = np.zeros_like(e)
    low[y0:y1, x0:x1] = cv2.GaussianBlur(cv2.medianBlur(u, 25).astype(np.float32) - 128, (0, 0), 4)   # 中值濾波去掉線條，只剩顏色
    return e * ML[..., None] + low * np.maximum(MC - ML, 0)[..., None], np.maximum(ML, MC * 0.35)


def paste_one(b, s, m, sigma):
    M = soft(m, b, sigma)
    d = flat(b) - s
    return (tone(d, (M < 0.02) & (b[..., 3] > 250), 14) - d) * M[..., None], M


def paste_diff(b, s, c, F):
    """大人：box 內和 normal 不同的地方才換（差異範圍外擴約 6px）"""
    d = cv2.GaussianBlur(flat(b) - s, (0, 0), 1.2)
    box = fill(rect(c["box"]), F) > 0
    diff = np.abs(d - np.median(d[box], axis=0)).max(-1)
    m = (box & (diff > c.get("threshold", 12)) & (b[..., 3] > 250)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, L, st, _ = cv2.connectedComponentsWithStats(m)
    for i in range(1, n):
        if st[i, 4] < 60: m[L == i] = 0
    return paste_one(b, s, cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))) * 255, 2.2)


def compose(b, s, c, F, k):
    if c["mode"] == "two": e, M = paste_two(b, s, c, F, k)
    elif c["mode"] == "one": e, M = paste_one(b, s, fill(c["line"], F), 1.4)
    else: e, M = paste_diff(b, s, c, F)
    r = b.copy()
    r[..., :3] = np.where(M[..., None] > 0, b[..., :3] + e, b[..., :3])
    return r.clip(0, 255).round().astype(np.uint8), M


# ---------- 角色 ----------
def config(name):
    with open(FACES, encoding="utf-8") as f: table = json.load(f)
    if name not in table:
        sys.exit(f"✗ {name} 還沒有參數。已有：{'、'.join(table)}\n  新角色：先用 grid <角色> <輸出.png> <normal 圖> 看座標，再加進 tools/sprite_faces.json")
    c = table[name]
    return table[c["same_as"]] if "same_as" in c else c


def sprite(who, outfit, face):               # who 可能是共用臉的另一個角色（例如喬治用弗雷的臉）
    return os.path.join(CHARA, who, outfit, face + ".webp") if outfit else os.path.join(CHARA, who, face + ".webp")


def base_of(name, c):                        # 基準：ref＝「服裝」、「角色/服裝」或空字串（沒有分服裝）
    return c["ref"].split("/") if "/" in c["ref"] else (name, c["ref"])


def outfits_of(name):
    d = os.path.join(CHARA, name)
    subs = sorted(x for x in os.listdir(d) if os.path.isfile(os.path.join(d, x, "normal.webp")))
    return subs or [""]


def expression_map(n, s, c, name):           # 基準 normal → 表情圖：用頭部外框對齊，挖掉五官
    x0, y0, x1, y1 = c["head"]
    m = np.zeros((H, W), np.uint8)
    m[y0:c.get("head_ymax", y1), x0:x1] = 255
    m[fill(c["hole"]) > 0] = 0
    if c["mode"] != "two": m[n[..., 3] < 250] = 0
    if "align_xmax" in c: m[:, c["align_xmax"]:] = 0
    cc, F = ecc(gray(flat(n)), gray(flat(s)), m, c["head"])
    report(name, c, cc, F)
    return F


def outfit_map(n, b, c, name):               # 基準 normal → 該服裝 normal：同一張臉，直接用臉對齊
    m = fill(c.get("same_face") or c.get("color") or rect(c["box"]))
    cc, F = ecc(gray(flat(n)), gray(flat(b)), m, c["head"])
    report(name, c, cc, F)
    return F


def save(arr, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    Image.fromarray(arr).save(path, "WEBP", quality=92, method=6)


def panel(c, F, *ims):                       # 檢查圖的一列：臉部放大 2 倍
    q = moved(F, c.get("color") or c.get("line") or rect(c["box"]))
    (x0, y0), (x1, y1) = q.min(0).astype(int) - 45, q.max(0).astype(int) + 45
    row = [cv2.resize(i[y0:y1, x0:x1].clip(0, 255).astype(np.uint8), (440, 520), interpolation=cv2.INTER_CUBIC) for i in ims]
    return np.hstack(row)


def one(b, src, FE, c, F, k, out):
    s = warp(src, FE @ np.linalg.inv(F))
    r, M = compose(b, s, c, F, k)
    assert (r[..., 3] == b[..., 3]).all()    # 透明輪廓一定不變
    save(r, out)
    rgb = flat(r.astype(np.float32))
    return panel(c, F, flat(b), s, rgb, np.dstack([rgb[..., 0] * (1 - M * 0.6) + 255 * M * 0.6, rgb[..., 1] * (1 - M * 0.6), rgb[..., 2] * (1 - M * 0.6)]))


def cmd_face(name, k, src, out, only=None):
    c = config(name)
    who, ref = base_of(name, c)
    n, s = load(sprite(who, ref, "normal")), load(src)
    FE = expression_map(n, s, c, k)
    todo = only.split(",") if only else outfits_of(name)
    def work(o):
        b = load(sprite(name, o, "normal"))
        F = I3 if (name, o) == (who, ref) else outfit_map(n, b, c, o or "normal")
        return one(b, flat(s), FE, c, F, k, os.path.join(out, "chara", name, o, k + ".webp"))
    with ThreadPoolExecutor(3) as ex: rows = list(ex.map(work, todo))
    p = os.path.join(out, f"check_{name}_{k}.png")
    Image.fromarray(np.vstack(rows)).save(p)
    print(f"✓ {name} {k}：{len(todo)} 套（{'、'.join(x or '無服裝' for x in todo)}）\n  檢查圖 {p}")


def cmd_outfit(name, o, src, out):
    c = config(name)
    who, ref = base_of(name, c)
    load(src)                                # 先確認尺寸
    if Image.open(src).convert("RGBA").getchannel("A").getextrema()[0] == 255:
        sys.exit("✗ 新服裝的 normal 要先去背（透明 PNG）：請 Lawch 用 Grok 去背")
    os.makedirs(out, exist_ok=True)
    with tempfile.TemporaryDirectory() as t:
        tmp = os.path.join(t, "n.webp")
        sheet = os.path.join(out, f"check_{name}_{o}_alpha.png")
        _, changed = fix(src, tmp, sheet)
        b = np.array(Image.open(src).convert("RGBA")).astype(np.float32)
        b[..., 3] = np.array(Image.open(tmp).getchannel("A"))
    print(f"  修透底 {changed} px，檢查圖 {sheet}")
    n = load(sprite(who, ref, "normal"))
    F = outfit_map(n, b, c, o)
    d = os.path.dirname(sprite(who, ref, "normal"))
    ks = sorted((x[:-5] for x in os.listdir(d) if x.endswith(".webp")), key=lambda x: (x != "normal", x))
    if c.get("keep_normal"):
        save(b.round().astype(np.uint8), os.path.join(out, "chara", name, o, "normal.webp"))
        ks.remove("normal")
    print(f"  normal：{'保留自己的臉，只修透底' if c.get('keep_normal') else '換成基準服裝的臉，讓每套服裝是同一張臉'}")
    work = lambda k: one(b, flat(load(sprite(who, ref, k))), I3, c, F, k, os.path.join(out, "chara", name, o, k + ".webp"))
    with ThreadPoolExecutor(3) as ex: rows = list(ex.map(work, ks))
    p = os.path.join(out, f"check_{name}_{o}.png")
    Image.fromarray(np.vstack(rows)).save(p)
    print(f"✓ {name} 新服裝 {o}：合成 {len(ks)} 個表情（{'、'.join(ks)}）\n  檢查圖 {p}")


def cmd_grid(name, out, src=None):
    with open(FACES, encoding="utf-8") as f: c = config(name) if name in json.load(f) else None
    im = flat(load(src or sprite(*base_of(name, c or {"ref": outfits_of(name)[0]}), "normal")))
    pts = np.array((c or {}).get("color") or (c or {}).get("line") or (rect(c["box"]) if c else [(400, 230), (640, 560)]))
    (x0, y0), (x1, y1) = ((pts.min(0) - 50) // 20 * 20).tolist(), ((pts.max(0) + 70) // 20 * 20).tolist()
    z = 4
    g = Image.fromarray(im.clip(0, 255).astype(np.uint8)).crop((x0, y0, x1, y1)).resize(((x1 - x0) * z, (y1 - y0) * z), Image.LANCZOS)
    d = ImageDraw.Draw(g)
    for x in range(x0, x1, 20):
        d.line([((x - x0) * z, 0), ((x - x0) * z, g.height)], fill=(0, 0, 255) if x % 100 == 0 else (120, 160, 220))
        d.text(((x - x0) * z + 2, 2), str(x), fill=(255, 255, 0))
    for y in range(y0, y1, 20):
        d.line([(0, (y - y0) * z), (g.width, (y - y0) * z)], fill=(0, 0, 255) if y % 100 == 0 else (120, 160, 220))
        d.text((2, (y - y0) * z + 2), str(y), fill=(255, 255, 0))
    if c:
        draw = lambda p, col: d.line([((x - x0) * z, (y - y0) * z) for x, y in list(p) + [p[0]]], fill=col, width=3)
        for key, col in (("color", (255, 150, 0)), ("line", (255, 0, 80))):
            if key in c: draw(c[key], col)
        if "box" in c: draw(rect(c["box"]), (255, 0, 80))
        for L in c.get("patch", {}).values():
            for p in L: draw(p, (0, 200, 80))
    g.save(out)
    print(f"✓ {out}（紅＝連線條換的範圍，橘＝只帶顏色，綠＝個別表情另外補的地方）")


if __name__ == "__main__":
    cmds = {"grid": (cmd_grid, 2, 3), "face": (cmd_face, 4, 5), "outfit": (cmd_outfit, 4, 4)}
    a = sys.argv[1:]
    if not a or a[0] not in cmds or not cmds[a[0]][1] <= len(a) - 1 <= cmds[a[0]][2]:
        sys.exit("用法見檔案開頭：grid｜face｜outfit")
    cmds[a[0]][0](*a[1:])
