# 回憶版背景：把「回憶」透明圖層（貼地薄霧＋舊照片褪色感）疊在現有背景上
# 用法：python3 tools/make_memory_bg.py <原名>
#   例：python3 tools/make_memory_bg.py entrance_hall_night
#   讀 assets/bg/<原名>.webp，疊上 tools/layers/memory_layer.png，輸出 assets/bg/<原名>_memory.webp（1408×1408，品質 90）
# 只做普通透明疊加（normal alpha）：不調色、不縮放、不改圖層濃度。
# 底圖不存在、尺寸不是 1408×1408 時直接停下，不用別張代替、不縮放。底圖換了新版要重跑一次。
import os, re, sys
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
BG = os.path.join(ROOT, "assets", "bg")
LAYER = os.path.join(ROOT, "tools", "layers", "memory_layer.png")
SIZE = (1408, 1408)

def main():
    if len(sys.argv) != 2: sys.exit("用法：python3 tools/make_memory_bg.py <原名>（例：entrance_hall_night）")
    name = sys.argv[1]
    if not re.fullmatch(r"[a-z0-9_]+", name): sys.exit("原名只能是背景代號（英文小寫、數字、底線），不含路徑和副檔名")
    if name.endswith("_memory"): sys.exit(f"請給原名，不含 _memory：{name[:-len('_memory')]}")
    src = os.path.join(BG, name + ".webp")
    if not os.path.isfile(src): sys.exit(f"底圖不存在：assets/bg/{name}.webp（不用別張代替，請回報）")
    base, layer = Image.open(src).convert("RGBA"), Image.open(LAYER).convert("RGBA")
    for what, im in (("底圖", base), ("圖層", layer)):
        if im.size != SIZE: sys.exit(f"{what}尺寸是 {im.width}×{im.height}，不是 1408×1408（不縮放，請回報）")
    Image.alpha_composite(base, layer).convert("RGB").save(os.path.join(BG, name + "_memory.webp"), "WEBP", quality=90, method=6)
    print(f"ok assets/bg/{name}_memory.webp")

if __name__ == "__main__": main()
