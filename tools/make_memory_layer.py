# 產生「回憶」透明圖層（薄霧＋舊照片褪色感）：python3 tools/make_memory_layer.py → tools/layers/memory_layer.png（1408×1408 透明 PNG）
# 圖層只供 make_memory_bg.py 合成，遊戲不會讀取。重做圖層後，現有的 *_memory.webp 都要重新合成。
# 霧的高度依兩種畫面看得到的範圍設定（方圖由上往下算，再往下會被對話框擋住）：橫向 22%～62%、直向 0%～71%，
# 所以霧從約 35% 升起、56% 前變濃，兩種畫面都看得到。
import os
import numpy as np
from PIL import Image
N, M = 1408, 288                                                                   # 圖層邊長、四周多做的邊（霧扭曲時取得到，邊緣才不會拉出條紋），最後裁掉
W = N + M * 2
SEED = 7                                                                           # 霧的形狀
rng = np.random.default_rng(SEED)
yy, xx = np.mgrid[0:W, 0:W].astype(np.float32)
Y, X = (yy - M) / N, (xx - M) / N
def smooth(a, b, v): t = np.clip((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def noise(fx, fy):
    g = rng.random((fy + 3, fx + 3)).astype(np.float32)
    return np.asarray(Image.fromarray(g).resize((int(W * (fx + 3) / fx), int(W * (fy + 3) / fy)), Image.BICUBIC))[:W, :W]
def fbm(fx, fy, octv, gain=0.5):
    s = np.zeros((W, W), np.float32); w, t = 1.0, 0.0
    for i in range(octv): s += w * noise(fx * 2 ** i, fy * 2 ** i); t += w; w *= gain
    s /= t; return (s - s.min()) / (s.max() - s.min())
def sample(img, x, y):
    x = np.clip(x, 0, W - 1.001); y = np.clip(y, 0, W - 1.001); x0 = x.astype(int); y0 = y.astype(int); dx = x - x0; dy = y - y0
    return (img[y0, x0] * (1 - dx) + img[y0, x0 + 1] * dx) * (1 - dy) + (img[y0 + 1, x0] * (1 - dx) + img[y0 + 1, x0 + 1] * dx) * dy
def warp(img, amt): return sample(img, xx + (fbm(3, 4, 3) - 0.5) * amt * 2, yy + (fbm(3, 5, 3) - 0.5) * amt)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "layers", "memory_layer.png")
P = dict(fade=0.31,              # 褪色濃度
         fog=0.60, floor=0.17,   # 霧最濃、最淡處的濃度
         gap=0.22,               # 霧隙暗部的濃度
         top=0.35, full=0.56,    # 霧從哪個高度升起、到哪個高度變濃（0＝最上、1＝最下）
         wisp=0.20,              # 半空中薄霧的濃度
         vig=0.50)               # 四邊壓暗的濃度

rgb = np.zeros((W, W, 3), np.float32); al = np.zeros((W, W), np.float32)          # 預乘透明度，逐層往上疊
def over(color, a):
    global rgb, al
    a = np.clip(a, 0, 1).astype(np.float32); rgb = np.asarray(color, np.float32) * a[..., None] + rgb * (1 - a[..., None]); al = a + al * (1 - a)
over((150, 124, 90), np.full((W, W), P['fade']))                                  # 褪色：暖褐色薄膜，壓低對比和飽和度、黑色變淺
bank = warp(fbm(4, 11, 5, 0.58), 170); fine = warp(fbm(6, 20, 4, 0.55), 120)        # 霧：橫向拉長的雲霧，扭曲後像飄動
mix = 0.6 * bank + 0.4 * fine
local = np.asarray(Image.fromarray(mix).resize((6, 5), Image.BOX).resize((W, W), Image.BICUBIC))
mix = mix - 0.75 * (local - mix.mean())                                              # 左右分布拉平，霧不會只集中在一邊
tex = smooth(0.29, 0.74, mix)
edge = (fbm(3, 3, 3) - 0.5) * 0.14                                                 # 霧頂高低起伏，不是一條直線
rise = smooth(P['top'], P['full'], Y + edge)
over((118, 100, 80), rise * P['gap'] * (1 - tex))                                   # 霧隙的暗部：底圖很亮（雪地、病房）時霧才有層次
over((214, 206, 192), rise * (P['floor'] + (P['fog'] - P['floor']) * tex))
w = smooth(0.42, 1.0, warp(fbm(3, 12, 5, 0.6), 200)) * smooth(0.08, 0.34, Y) * (1 - smooth(0.50, 0.66, Y))   # 半空中幾縷薄霧
over((210, 200, 184), P['wisp'] * w)
r = np.sqrt((X - 0.5) ** 2 + (Y - 0.48) ** 2) / 0.5                               # 四邊壓暗：橫向看得到左右、直向看得到上下
over((52, 38, 24), P['vig'] * smooth(0.62, 1.42, r))
al8 = np.clip(np.round(al * 255 + rng.random((W, W)) - 0.5), 1, 255)                # 加微量抖動，避免漸層出現色階
col = np.clip(np.round(rgb / np.maximum(al, 1e-4)[..., None]), 0, 255)
Image.fromarray(np.dstack([col, al8]).astype(np.uint8)[M:M + N, M:M + N], 'RGBA').save(OUT, optimize=True)
print('ok tools/layers/memory_layer.png')
