"""Animate the 22 still frames into a lively vertical video (1080x1920, 30 fps).

Effects per frame: audio-driven jaw/mouth opening for the speaking character, eye blinks,
breathing, slow camera drift, lamp/candle flicker, falling snow outdoors, fades between shots.
usage: python3 anim.py OUT.mp4 [first last] [--test]
"""
import glob, math, os, subprocess, sys, wave
import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, "img")
TMP = os.path.join(HERE, "tmp"); os.makedirs(TMP, exist_ok=True)
W, H, FPS = 1080, 1920, 30
S = W / 576.0           # source images are 576x1024
GAP, PAD, FADE = 0.35, 0.7, 0.3

# Face rigs in source (576x1024) coordinates. mouth: (x, y, width). eyes: [(x, y, r)].
FACES = {
    "e1":  {"mouth": (380, 415, 55), "eyes": [(347, 350, 14), (392, 360, 14)]},
    "y2":  {"mouth": (300, 458, 30), "eyes": []},
    "y3":  {"mouth": (295, 470, 60), "eyes": [(245, 415, 12), (300, 405, 14)]},
    "e4":  {"mouth": (300, 487, 40), "eyes": [(252, 395, 22), (320, 400, 22)]},
    "e10": {"mouth": (348, 545, 70), "eyes": [(328, 470, 12), (378, 478, 14)]},
    "y11": {"mouth": (283, 428, 26), "eyes": []},
    "e14": {"mouth": (306, 414, 32), "eyes": [(290, 358, 15), (338, 358, 15)]},
    "y15": {"mouth": (290, 420, 30), "eyes": [(245, 352, 10), (295, 345, 12)]},
    "e18": {"mouth": (322, 465, 45), "eyes": [(268, 355, 18), (335, 362, 22)]},
    "y21": {"mouth": (205, 505, 25), "eyes": []},
    "e21": {"mouth": (405, 525, 25), "eyes": [(418, 492, 9)]},
    "y22": {"mouth": (322, 455, 40), "eyes": [(282, 388, 8), (345, 380, 10)]},
}
# which rig talks for each voice line (by speaker) in each shot
RIG = {1: {"emelya": "e1"}, 2: {"yaga": "y2"}, 3: {"yaga": "y3"}, 4: {"emelya": "e4"}, 10: {"emelya": "e10"},
       11: {"yaga": "y11"}, 14: {"emelya": "e14"}, 15: {"yaga": "y15"}, 18: {"emelya": "e18"},
       21: {"yaga": "y21", "emelya": "e21"}, 22: {"yaga": "y22"}}
OUTDOOR = {5, 6, 7, 8, 9}
NO_FLICKER = {5, 16}


YS = np.mgrid[0:H, 0:W][0].astype(np.float32)


def sh(*a):
    subprocess.run(a, check=True)


def load_img(n):
    for ext in ("png", "webp"):
        p = f"{IMG}/{n:02d}.{ext}"
        if os.path.exists(p):
            im = cv2.imread(p, cv2.IMREAD_COLOR)
            if im is None:  # webp fallback via ffmpeg
                q = f"{TMP}/src{n:02d}.png"; sh("ffmpeg", "-y", "-v", "error", "-i", p, q); im = cv2.imread(q)
            return im
    raise SystemExit(f"no image {n}")


def wav_samples(path):
    with wave.open(path) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
        return a.reshape(-1, w.getnchannels()).mean(1) / 32768.0, w.getframerate()


def build_audio(n):
    """Concatenate this shot's lines; return wav path, duration, and per-video-frame (speaker, level)."""
    lines = sorted(glob.glob(f"{HERE}/audio/{n:02d}_*.mp3"))
    parts, timeline = [], []
    gap = f"{TMP}/gap.wav"
    sh("ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(GAP), gap)
    t = 0.0
    for l in lines:
        w = f"{TMP}/{os.path.basename(l)}.mono.wav"
        sh("ffmpeg", "-y", "-v", "error", "-i", l, "-ar", "44100", "-ac", "1", w)
        x, sr = wav_samples(w)
        who = os.path.basename(l).split("_")[2].split(".")[0]
        timeline.append((t, x, sr, who))
        t += len(x) / sr + GAP
        parts += [w, gap]
    lst = f"{TMP}/l{n:02d}.txt"
    with open(lst, "w") as fh:
        fh.writelines(f"file '{p}'\n" for p in parts)
    out = f"{TMP}/a{n:02d}.wav"
    sh("ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-af", f"apad=pad_dur={PAD}",
       "-ar", "44100", "-ac", "2", out)
    dur = t + PAD
    nf = int(round(dur * FPS))
    level = np.zeros(nf); speaker = [None] * nf
    for t0, x, sr, who in timeline:
        for f in range(nf):
            tt = f / FPS - t0
            if 0 <= tt < len(x) / sr:
                i0, i1 = int(tt * sr), int((tt + 1 / FPS) * sr)
                level[f] = float(np.sqrt(np.mean(x[i0:i1] ** 2) + 1e-12)); speaker[f] = who
    if level.max() > 0:
        level = np.clip(level / (np.percentile(level[level > 0], 90) + 1e-6), 0, 1.2)
    # smooth attack/release so the jaw doesn't jitter
    sm = np.zeros_like(level); v = 0.0
    for i, l in enumerate(level):
        v = v + (0.65 if l > v else 0.35) * (l - v); sm[i] = v
    return out, dur, nf, sm, speaker


def jaw_maps(rig, open_px):
    """Displacement maps opening the jaw by open_px (output pixels) below the mouth line."""
    mx, my, mw = [v * S for v in rig["mouth"]]
    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
    fx = np.exp(-((xs - mx) / (0.75 * mw)) ** 2)
    below = ys - my
    # full shift from mouth line down to ~1.4 mouth-widths, then fading to 0 by 2.8 widths (neck absorbs it)
    fy = np.where(below < 0, 0.0, np.where(below < 1.4 * mw, 1.0, np.clip(1 - (below - 1.4 * mw) / (1.4 * mw), 0, 1)))
    # small ramp right at the line so the lips stretch instead of tearing
    fy = fy * np.clip(below / (0.12 * mw + 1), 0, 1)
    dy = open_px * fx * fy
    return xs, (ys - dy).astype(np.float32), (mx, my, mw)


def draw_mouth_inside(img, mx, my, mw, open_px):
    if open_px < 1.5:
        return
    ov = img.copy()
    cv2.ellipse(ov, (int(mx), int(my + open_px * 0.45)), (int(mw * 0.36), int(open_px * 0.5)), 0, 0, 360, (30, 20, 70), -1, cv2.LINE_AA)
    cv2.ellipse(ov, (int(mx), int(my + open_px * 0.75)), (int(mw * 0.2), int(open_px * 0.22)), 0, 0, 360, (70, 60, 170), -1, cv2.LINE_AA)
    a = min(0.85, open_px / (0.18 * mw) * 0.85)
    cv2.addWeighted(ov, a, img, 1 - a, 0, img)


def blink(img, eyes, amount):
    for e in eyes:
        _blink(img, e[:3], amount, e[3])


def _blink(img, eye, amount, from_below):
    """amount 0..1: upper lid comes down over each eye using skin colour sampled above the eye."""
    if amount <= 0.02:
        return
    for ex, ey, r in [eye]:
        ex, ey, r = ex * S, ey * S, r * S * 1.15
        sy = int(ey + r * 1.5) if from_below else int(max(0, ey - r * 1.9)); sample = img[sy:sy + 4, int(ex - 3):int(ex + 3)].reshape(-1, 3).mean(0)
        lid = np.zeros(img.shape[:2], np.uint8)
        cv2.ellipse(lid, (int(ex), int(ey)), (int(r * 1.15), int(r)), 0, 0, 360, 255, -1, cv2.LINE_AA)
        cut = int(ey - r + 2 * r * amount)
        lid[cut:, :] = 0
        m = cv2.GaussianBlur(lid, (5, 5), 0).astype(np.float32)[..., None] / 255
        img[:] = (img * (1 - m) + sample * m).astype(np.uint8)
        if amount > 0.15:
            cv2.ellipse(img, (int(ex), int(cut - r * 0.15)), (int(r * 1.1), int(r * 0.25)), 0, 10, 170, (40, 30, 30), max(2, int(r * 0.12)), cv2.LINE_AA)


def snow_reader(nframes):
    """Yield RGBA snow frames from the pre-rendered 8 s loop."""
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-stream_loop", "-1", "-i", f"{HERE}/fx/snow.mov", "-frames:v", str(nframes),
                          "-f", "rawvideo", "-pix_fmt", "bgra", "-"], stdout=subprocess.PIPE)
    for _ in range(nframes):
        buf = p.stdout.read(W * H * 4)
        if len(buf) < W * H * 4:
            break
        yield np.frombuffer(buf, np.uint8).reshape(H, W, 4)
    p.stdout.close(); p.wait()


def render_shot(n, test=False):
    src = cv2.resize(load_img(n), (W, H), interpolation=cv2.INTER_LANCZOS4)
    wav, dur, nf, level, speaker = build_audio(n)
    rigs = RIG.get(n, {})
    # precompute jaw maps at unit opening for each rig (linear in open_px)
    unit = {}
    for who, key in rigs.items():
        xs, ys1, geo = jaw_maps(FACES[key], 1.0)
        unit[who] = (xs, ys1, geo, FACES[key])
    all_eyes = [tuple(e) + (k.startswith("y"),) for k in rigs.values() for e in FACES[k]["eyes"]]
    rng = np.random.default_rng(n)
    blink_at = set()
    t = rng.uniform(0.6, 1.5)
    while t < dur:
        f0 = int(t * FPS); blink_at.update({f0: 0.5, f0 + 1: 1.0, f0 + 2: 1.0, f0 + 3: 0.45}.items()); t += rng.uniform(2.2, 4.0)
    blink_d = dict(blink_at)
    snow = snow_reader(nf) if n in OUTDOOR else None
    zoom_in = n % 2 == 1
    seg = f"{TMP}/v{n:02d}.mp4"
    enc = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS),
                            "-i", "-", "-i", wav, "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
                            "-c:a", "aac", "-b:a", "192k", "-shortest", seg], stdin=subprocess.PIPE)
    frames = [nf // 2] if test else range(nf)
    for f in frames:
        tt = f / FPS
        img = src.copy()
        # 1) jaw for the current speaker
        who = speaker[f]
        if test and unit:
            who = next(iter(unit))
        if who in unit:
            xs, ys1, (mx, my, mw), rig = unit[who]
            op = float(1.0 if test else level[f]) * 0.32 * mw
            if op > 0.8:
                ymap = (YS - (YS - ys1) * np.float32(op)).astype(np.float32)
                img = cv2.remap(img, xs, ymap, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
                draw_mouth_inside(img, mx, my, mw, op * 0.9)
        # 2) blinks
        if all_eyes and (f in blink_d or test):
            blink(img, all_eyes, 1.0 if test else blink_d[f])
        # 3) camera: slow push/pull + breathing sway + tiny talk bob
        p = tt / dur
        z = 1.0 + (0.07 * p if zoom_in else 0.07 * (1 - p)) + 0.006 * math.sin(2 * math.pi * tt / 3.2)
        bob = (level[f] * 3.0 if who else 0.0)
        dx = 6 * math.sin(2 * math.pi * tt / 7.0)
        dyc = 4 * math.sin(2 * math.pi * tt / 5.3) + bob
        M = cv2.getRotationMatrix2D((W / 2, H * 0.55), 0.25 * math.sin(2 * math.pi * tt / 6.1), z)
        M[0, 2] += dx; M[1, 2] += dyc
        img = cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        # 4) warm lamp flicker
        if n not in NO_FLICKER:
            fl = 1.0 + 0.025 * math.sin(2 * math.pi * tt * 1.7) + 0.015 * math.sin(2 * math.pi * tt * 4.3 + 1) + 0.01 * rng.standard_normal()
            img = cv2.convertScaleAbs(img, alpha=fl, beta=0)
        # 5) snow
        if snow is not None:
            s = next(snow, None)
            if s is not None:
                a = s[..., 3:4].astype(np.float32) / 255
                img = (img * (1 - a) + s[..., :3] * a).astype(np.uint8)
        # 6) fades
        k = min(1.0, tt / FADE, (dur - tt) / FADE)
        if k < 1:
            img = (img * max(k, 0)).astype(np.uint8)
        if test:
            cv2.imwrite(f"{TMP}/test{n:02d}.png", img); enc.stdin.close(); enc.kill(); return None
        enc.stdin.write(img.tobytes())
    enc.stdin.close(); enc.wait()
    return seg


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    test = "--test" in sys.argv
    out = args[0]
    a, b = (int(args[1]), int(args[2])) if len(args) > 2 else (1, 22)
    segs = []
    for n in range(a, b + 1):
        s = render_shot(n, test)
        print("shot", n, "ok", flush=True)
        if s:
            segs.append(s)
    if test:
        return
    lst = f"{TMP}/vsegs.txt"
    with open(lst, "w") as fh:
        fh.writelines(f"file '{s}'\n" for s in segs)
    sh("ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", out)
    print("OK", out)


if __name__ == "__main__":
    main()
