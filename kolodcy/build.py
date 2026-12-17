"""Собирает видео: 2.5D-анимация картинок + голоса героев + субтитры + музыка.
Запуск: python build.py  (нужны img/, depth/, audio/ и, по желанию, music.wav)"""
import json, subprocess, os, re
import parallax

FPS = 30
W, H = parallax.W, parallax.H
LEAD = 0.12          # пауза перед фразой
PAD = 0.30           # пауза после фразы
EXTRA = {0: 0.2, 6: 0.3, 8: 0.3, 9: 0.5, 12: 0.2, 17: 0.4, 20: 1.5}  # драматические паузы

# цвета субтитров (ASS: &HAABBGGRR): рассказчик белый, Петя жёлтый, Иван оранжевый
COLORS = {"N": "&H00FFFFFF", "P": "&H005CE4FF", "I": "&H006BB3FF"}

script = json.load(open("script.json"))
os.makedirs("build", exist_ok=True)

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
        "format=duration", "-of", "csv=p=0", p]).decode())

def words_from_alignment(al):
    """Слова с таймингами; теги эмоций вида [laughs] выкидываем."""
    words, cur, s0, last_e, depth = [], "", None, 0, 0
    for c, s, e in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if c == "[": depth += 1; continue
        if c == "]": depth -= 1; continue
        if depth: continue
        if c.isspace():
            if cur: words.append([cur, s0, last_e]); cur = ""
            continue
        if not cur: s0 = s
        cur += c; last_e = e
    if cur: words.append([cur, s0, last_e])
    return [w for w in words if re.search(r"\w", w[0])]

def chunks(words):
    out, cur = [], []
    for w in words:
        if cur and len(" ".join(x[0] for x in cur + [w])) > 18:
            out.append(cur); cur = []
        cur.append(w)
        if len(cur) >= 3 or re.search(r"[.,!?:…»]$", w[0]):
            out.append(cur); cur = []
    if cur: out.append(cur)
    return out

def ts(t):
    return f"{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}"

ass = ["[Script Info]", "ScriptType: v4.00+", "WrapStyle: 2", f"PlayResX: {W}", f"PlayResY: {H}", "",
"[V4+ Styles]",
"Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
"Style: Sub,Inter Black,80,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,1,0,1,6,3,2,60,60,520,1",
"", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]

# ---- таймлайн, субтитры, аудио ----
t = 0.0
scenes, audio_parts = [], []
for i, sc in enumerate(script):
    a = f"audio/{i:02d}.mp3"
    ad = dur(a)
    n = int(round((LEAD + ad + PAD + EXTRA.get(i, 0)) * FPS))
    real_len = n / FPS
    ch = chunks(words_from_alignment(json.load(open(f"audio/{i:02d}.json"))))
    col = COLORS[sc["who"]]
    for k, c in enumerate(ch):
        s = t + LEAD + c[0][1]
        e = t + LEAD + (ch[k + 1][0][1] if k + 1 < len(ch) else c[-1][2] + 0.25)
        txt = " ".join(x[0] for x in c).upper().replace("«", "").replace("»", "")
        txt = re.sub(r"[.,:…—-]+$", "", txt).strip()
        ass.append(f"Dialogue: 0,{ts(s)},{ts(e)},Sub,,0,0,0,,{{\\c{col}\\fad(60,40)"
                   f"\\t(0,120,\\fscx106\\fscy106)\\t(120,220,\\fscx100\\fscy100)}}{txt}")
    pa = f"build/a{i:02d}.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-af",
        f"adelay={int(LEAD*1000)}:all=1,apad,atrim=0:{real_len:.3f}", "-ar", "44100", "-ac", "2", pa], check=True)
    audio_parts.append(pa)
    scenes.append((i, sc["img"], sc.get("cam", "in"), n, t))
    t += real_len
    print(f"{i:2d} {sc['who']} {real_len:5.2f}s img {sc['img']} cam {sc.get('cam')}", flush=True)
TOTAL = t

open("build/subs.ass", "w").write("\n".join(ass) + "\n")
open("build/audio.txt", "w").write("".join(f"file '{os.path.basename(p)}'\n" for p in audio_parts))
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "build/audio.txt",
                "-c", "pcm_s16le", "build/voice.wav"], check=True)

# ---- видео: 2.5D-кадры прямо в ffmpeg ----
enc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24",
    "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "17",
    "-pix_fmt", "yuv420p", "build/video.mp4"], stdin=subprocess.PIPE)
import cv2
for i, img_id, cam, n, t0 in scenes:
    last = None
    for f in range(n):
        p = f"anim/{i:02d}/{f // 2:04d}.png"   # лица анимированы с частотой 15 к/с
        if os.path.exists(p) and (f % 2 == 0 or last is None):
            last = cv2.imread(p)
        ov = last if os.path.exists(f"anim/{i:02d}") else None
        enc.stdin.write(parallax.frame(img_id, cam, f / max(n - 1, 1), t0 + f / FPS, ov).tobytes())
enc.stdin.close(); enc.wait()

# ---- финальная сборка: субтитры + голос + музыка (приглушается под речь) ----
music = "music.wav" if os.path.exists("music.wav") else None
fade = f"fade=t=in:st=0:d=0.4,fade=t=out:st={TOTAL-0.6:.2f}:d=0.6"
cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", "build/video.mp4", "-i", "build/voice.wav"]
if music:
    cmd += ["-stream_loop", "-1", "-i", music, "-filter_complex",
        f"[0:v]ass=build/subs.ass,{fade}[v];"
        f"[1:a]asplit=2[vo][sc];"
        f"[2:a]aresample=44100,aformat=channel_layouts=stereo,atrim=0:{TOTAL:.2f},volume=0.55,"
        f"afade=t=in:d=1,afade=t=out:st={TOTAL-2.5:.2f}:d=2.5[m];"
        f"[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md];"
        f"[vo][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]",
        "-map", "[v]", "-map", "[a]"]
else:
    cmd += ["-filter_complex", f"[0:v]ass=build/subs.ass,{fade}[v];[1:a]loudnorm=I=-14:TP=-1.5[a]",
            "-map", "[v]", "-map", "[a]"]
cmd += ["-c:v", "libx264", "-preset", "medium", "-crf", "19", "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart", "kolodcy.mp4"]
subprocess.run(cmd, check=True)
print(f"total {TOTAL:.2f}s -> kolodcy.mp4")
