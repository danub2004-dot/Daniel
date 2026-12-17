"""Build the vertical 9:16 video: each frame image + its voice lines, slow zoom, crossfade-free cuts.
usage: python3 build.py IMGDIR OUT.mp4 [first_frame last_frame]"""
import glob, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30
PAD = 0.7  # seconds of silence after each frame's lines

def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))

def find_img(imgdir, n):
    for ext in ("png", "webp", "jpg"):
        p = f"{imgdir}/{n:02d}.{ext}"
        if os.path.exists(p):
            return p

def main():
    imgdir, out = sys.argv[1], sys.argv[2]
    a, b = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (1, 22)
    tmp = os.path.join(HERE, "tmp"); os.makedirs(tmp, exist_ok=True)
    segs = []
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-t", "0.35",
                    f"{tmp}/gap.wav"], check=True)
    for n in range(a, b + 1):
        img = find_img(imgdir, n)
        if not img:
            sys.exit(f"missing image for frame {n}")
        lines = sorted(glob.glob(f"{HERE}/audio/{n:02d}_*.mp3"))
        # join this frame's lines with short gaps
        alist = f"{tmp}/a{n:02d}.txt"
        with open(alist, "w") as fh:
            for l in lines:
                w = f"{tmp}/{os.path.basename(l)}.wav"
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", l, "-ar", "44100", "-ac", "2", w], check=True)
                fh.write(f"file '{w}'\nfile '{tmp}/gap.wav'\n")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", alist,
                        "-ar", "44100", "-ac", "2", f"{tmp}/a{n:02d}.wav"], check=True)
        d = dur(f"{tmp}/a{n:02d}.wav") + PAD
        frames = int(d * FPS)
        zoom_in = n % 2 == 1
        z = "min(1+0.06*on/{F},1.06)".format(F=frames) if zoom_in else "max(1.06-0.06*on/{F},1)".format(F=frames)
        vf = (f"scale=2160:3840:flags=lanczos,zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
              f":d={frames}:s=1080x1920:fps={FPS},format=yuv420p")
        seg = f"{tmp}/s{n:02d}.mp4"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-loop", "1", "-i", img, "-i", f"{tmp}/a{n:02d}.wav",
                        "-vf", vf, "-af", f"apad=pad_dur={PAD}", "-t", f"{d:.3f}", "-c:v", "libx264", "-preset", "medium",
                        "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-r", str(FPS), seg], check=True)
        segs.append(seg)
        print("segment", n, f"{d:.1f}s", flush=True)
    lst = f"{tmp}/segs.txt"
    with open(lst, "w") as fh:
        fh.writelines(f"file '{s}'\n" for s in segs)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy",
                    "-movflags", "+faststart", out], check=True)
    print("OK", out, f"{dur(out):.1f}s")

if __name__ == "__main__":
    main()
