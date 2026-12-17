"""Собирает видео: картинки с медленным зумом + озвучка + субтитры по 2-3 слова."""
import json, subprocess, os, re

FPS = 30
W, H = 1080, 1920
PAD = 0.35          # пауза после каждой фразы, сек
LEAD = 0.15         # пауза перед фразой
EXTRA = {6: 0.4, 9: 0.5, 12: 0.4, 15: 0.3, 16: 0.4, 19: 1.2}  # драматические паузы

script = json.load(open("script.json"))
os.makedirs("build", exist_ok=True)

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
        "format=duration", "-of", "csv=p=0", p]).decode())

def words_from_alignment(al):
    chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    words, cur, s0 = [], "", None
    for c, s, e in zip(chars, st, en):
        if c.isspace():
            if cur: words.append([cur, s0, last_e]); cur = ""
            continue
        if not cur: s0 = s
        cur += c; last_e = e
    if cur: words.append([cur, s0, last_e])
    return words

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
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

ass = [
"[Script Info]", "ScriptType: v4.00+", "WrapStyle: 2", f"PlayResX: {W}", f"PlayResY: {H}", "",
"[V4+ Styles]",
"Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
"Style: Sub,Inter Black,78,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,1,0,1,6,3,2,60,60,520,1",
"", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]

t = 0.0
clips, audio_parts = [], []
for i, sc in enumerate(script):
    a = f"audio/{i:02d}.mp3"
    ad = dur(a)
    length = LEAD + ad + PAD + EXTRA.get(i, 0)
    al = json.load(open(f"audio/{i:02d}.json"))
    ch = chunks(words_from_alignment(al))
    for k, c in enumerate(ch):
        s = t + LEAD + c[0][1]
        e = t + LEAD + (ch[k + 1][0][1] if k + 1 < len(ch) else c[-1][2] + 0.25)
        txt = " ".join(x[0] for x in c).upper().replace("«", "").replace("»", "")
        txt = re.sub(r"[.,:…]+$", "", txt)
        # мягкое появление + лёгкий "pop"
        ass.append(f"Dialogue: 0,{ts(s)},{ts(e)},Sub,,0,0,0,,{{\\fad(60,40)\\t(0,120,\\fscx104\\fscy104)\\t(120,220,\\fscx100\\fscy100)}}{txt}")

    # клип с медленным зумом (чётные: наезд, нечётные: отъезд)
    n = int(round(length * FPS))
    zin = i % 2 == 0
    z = f"1+0.10*on/{n}" if zin else f"1.10-0.10*on/{n}"
    out = f"build/clip{i:02d}.mp4"
    vf = (f"scale={W*2}:{H*2}:flags=lanczos,"
          f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS},"
          f"format=yuv420p")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-i", f"img/{sc['img']}.png",
        "-vf", vf, "-frames:v", str(n), "-c:v", "libx264", "-preset", "medium", "-crf", "18", out], check=True)
    clips.append(out)

    # аудио: тишина LEAD + фраза + хвост до конца клипа
    pa = f"build/a{i:02d}.wav"
    real_len = n / FPS
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-af",
        f"adelay={int(LEAD*1000)}:all=1,apad,atrim=0:{real_len:.3f}", "-ar", "44100", "-ac", "2", pa], check=True)
    audio_parts.append(pa)
    t += real_len
    print(i, f"{real_len:.2f}s", sc["img"])

open("build/subs.ass", "w").write("\n".join(ass) + "\n")
open("build/clips.txt", "w").write("".join(f"file '{os.path.basename(c)}'\n" for c in clips))
open("build/audio.txt", "w").write("".join(f"file '{os.path.basename(p)}'\n" for p in audio_parts))

subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "build/clips.txt", "-c", "copy", "build/video.mp4"], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "build/audio.txt", "-c", "pcm_s16le", "build/voice.wav"], check=True)

music = "music.mp3" if os.path.exists("music.mp3") and os.path.getsize("music.mp3") > 10000 else None
cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", "build/video.mp4", "-i", "build/voice.wav"]
if music:
    cmd += ["-stream_loop", "-1", "-i", music, "-filter_complex",
            "[2:a]volume=0.12[m];[1:a][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]",
            "-map", "0:v", "-map", "[a]"]
else:
    cmd += ["-af", "loudnorm=I=-14:TP=-1.5", "-map", "0:v", "-map", "1:a"]
cmd += ["-vf", "ass=build/subs.ass", "-c:v", "libx264", "-preset", "medium", "-crf", "20",
        "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", "kolodcy.mp4"]
subprocess.run(cmd, check=True)
print("total", round(t, 2), "s -> kolodcy.mp4")
