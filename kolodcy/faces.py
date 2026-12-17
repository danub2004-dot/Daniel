"""Рендерит анимацию лиц для каждой сцены в anim/XX/NNNN.png (15 кадров/с).
Говорящий: рот по громкости голоса + кивки + моргание. Слушающий: моргание + лёгкое покачивание.
Можно прерывать и запускать снова: готовые кадры пропускаются."""
import json, os, subprocess, sys, random
import numpy as np, cv2
import lpface

FPS, AFPS = 30, 15            # видео 30 к/с, лица 15 к/с (каждый кадр держим 2 раза)
LEAD, PAD = 0.12, 0.30
EXTRA = {0: 0.2, 6: 0.3, 8: 0.3, 9: 0.5, 12: 0.2, 17: 0.4, 20: 1.5}

# индекс сцены -> список (кто, бокс лица, говорит ли)
FACES = {
    1: [("P", (268, 579, 355, 709), True)],
    2: [("I", (278, 472, 368, 595), True)],
    3: [("P", (439, 315, 534, 438), False)],
    4: [("P", (326, 407, 433, 549), True)],
    6: [("I", (330, 518, 409, 635), True)],
    8: [("P", (392, 406, 492, 540), False)],
    9: [("P", (254, 202, 477, 487), True)],
    10: [("P", (310, 287, 431, 449), False)],
    12: [("I", (493, 592, 557, 681), False)],
    14: [("I", (377, 186, 596, 479), True)],
    15: [("P", (340, 374, 445, 507), False)],
    17: [("P", (179, 486, 283, 622), False), ("I", (428, 407, 529, 536), True)],
}

def region(b, shape, f=2.4):
    cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    s = max(b[2] - b[0], b[3] - b[1]) * f / 2
    H, W = shape[:2]
    return (int(max(0, cx - s)), int(max(0, cy - s)), int(min(W, cx + s)), int(min(H, cy + s)))

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
        "format=duration", "-of", "csv=p=0", p]).decode())

def envelope(mp3, n):
    """Громкость голоса на каждом кадре лица (0..1), с учётом паузы LEAD."""
    raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", mp3, "-ac", "1", "-ar", "16000",
                                   "-f", "s16le", "-"])
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    hop = 16000 // AFPS
    rms = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2) + 1e-9) for i in range(0, len(a), hop)])
    ref = np.percentile(rms, 90) + 1e-6
    env = np.clip(rms / ref, 0, 1.2)
    env = np.convolve(env, [0.25, 0.5, 0.25], mode="same")
    pad = int(round(LEAD * AFPS))
    env = np.concatenate([np.zeros(pad), env, np.zeros(max(0, n - pad - len(env)))])[:n]
    return env

def blinks(n, rnd):
    """Кривая открытости глаз: 1 — открыты, моргание ~раз в 2.5–4.5 с."""
    eye = np.ones(n)
    t = rnd.uniform(0.6, 2.0) * AFPS
    while t < n - 3:
        i = int(t)
        for k, v in enumerate([0.45, 0.0, 0.35, 0.8]):
            if i + k < n: eye[i + k] = v
        t += rnd.uniform(2.5, 4.5) * AFPS
    return eye

def q(x, step):
    return round(x / step) * step

script = json.load(open("script.json"))
only = set(int(x) for x in sys.argv[1:]) if len(sys.argv) > 1 else None
for i, sc in enumerate(script):
    if i not in FACES or (only and i not in only):
        continue
    ad = dur(f"audio/{i:02d}.mp3")
    n_video = int(round((LEAD + ad + PAD + EXTRA.get(i, 0)) * FPS))
    n = (n_video + 1) // 2
    out_dir = f"anim/{i:02d}"
    os.makedirs(out_dir, exist_ok=True)
    if os.path.exists(f"{out_dir}/{n-1:04d}.png"):
        print(i, "уже готово"); continue
    img = cv2.cvtColor(cv2.imread(f"img/{sc['img']}.png"), cv2.COLOR_BGR2RGB)
    rnd = random.Random(i)
    env = envelope(f"audio/{i:02d}.mp3", n)
    faces = []
    for who, box, speaking in FACES[i]:
        r = region(box, img.shape)
        faces.append((lpface.Face(img, r), r, speaking, blinks(n, rnd), rnd.uniform(0, 6)))
    cache = {}
    for f in range(n):
        path = f"{out_dir}/{f:04d}.png"
        if os.path.exists(path): continue
        t = f / AFPS
        frame = img.copy()
        for face, r, speaking, eye, ph in faces:
            if speaking:
                e = env[f]
                lip = q(np.clip((e - 0.12) / 0.75, 0, 1) ** 0.8 * (0.85 + 0.15 * np.sin(f * 1.7 + ph)), 0.1)
                pitch = q(-3.0 * env[max(0, f - 1)] + 1.2 * np.sin(t * 2.1 + ph), 0.5)
                yaw = q(3.0 * np.sin(t * 0.8 + ph), 0.5)
                roll = q(1.5 * np.sin(t * 0.6 + ph + 1), 0.5)
            else:
                lip = 0.0
                pitch = q(1.0 * np.sin(t * 0.7 + ph), 0.5)
                yaw = q(2.0 * np.sin(t * 0.45 + ph), 0.5)
                roll = q(0.8 * np.sin(t * 0.5 + ph), 0.5)
            key = (id(face), lip, round(eye[f], 2), pitch, yaw, roll)
            if key not in cache:
                full = face.render(lip=lip, eye=eye[f], pitch=pitch, yaw=yaw, roll=roll)
                x0, y0, x1, y1 = r
                cache[key] = full[y0:y1, x0:x1].copy()
            x0, y0, x1, y1 = r
            frame[y0:y1, x0:x1] = cache[key]
        cv2.imwrite(path, cv2.cvtColor(frame, cv2.COLOR_RGB2BGR))
        if f % 10 == 0:
            print(f"сцена {i}: кадр {f}/{n}, уникальных {len(cache)}", flush=True)
    print(i, "готово", flush=True)
