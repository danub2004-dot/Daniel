"""Render a seamless 8-second looping snowfall layer (RGBA) at 1080x1920, 30 fps."""
import random, subprocess, os
from PIL import Image, ImageDraw, ImageFilter
W, H, FPS, SEC = 1080, 1920, 30, 8
N = FPS * SEC
random.seed(7)
flakes = []
for _ in range(260):
    r = random.choice([2, 3, 3, 4, 5, 6])
    loops = 1 if r < 4 else 2          # bigger flakes fall faster (whole loops per clip -> seamless)
    flakes.append((random.uniform(0, W), random.uniform(0, H), r, loops, random.uniform(0, 6.28), random.uniform(10, 30), random.randint(140, 235)))
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fx")
import math
for f in range(N):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    t = f / N
    for x0, y0, r, loops, ph, amp, a in flakes:
        y = (y0 + t * loops * (H + 40)) % (H + 40) - 20
        x = x0 + amp * math.sin(2 * math.pi * t * 2 + ph)
        d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255, a))
    im.filter(ImageFilter.GaussianBlur(1.2)).save(f"{out}/s{f:03d}.png")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS), "-i", f"{out}/s%03d.png", "-c:v", "qtrle", f"{out}/snow.mov"], check=True)
for f in range(N):
    os.remove(f"{out}/s{f:03d}.png")
print("ok")
