"""Карта глубины для каждой картинки (Depth Anything V2 Small, CPU)."""
import glob, os, sys, numpy as np
from PIL import Image
from transformers import pipeline
pipe = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device="cpu")
for f in sorted(glob.glob("img/*.png")):
    out = "depth/" + os.path.basename(f).replace(".png", ".npy")
    if os.path.exists(out): continue
    im = Image.open(f).convert("RGB")
    d = np.array(pipe(im)["predicted_depth"].squeeze().numpy(), dtype=np.float32)
    d = np.array(Image.fromarray(d).resize(im.size, Image.BICUBIC))
    d = (d - d.min()) / (d.max() - d.min() + 1e-6)   # 1 = близко, 0 = далеко
    np.save(out, d); print(out, flush=True)
