"""Assemble animated clips (e.g. from Kling/Hailuo) with the voice track into the final 9:16 film.
Each clip NN.mp4 is matched with audio/NN_*.mp3; if the voice is longer than the clip, the clip
is extended by playing it forward-backward (ping-pong). Missing clips fall back to the still image animation.
usage: python3 assemble_clips.py CLIPDIR OUT.mp4"""
import glob, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
TMP = os.path.join(HERE, "tmp"); os.makedirs(TMP, exist_ok=True)
GAP, PAD = 0.35, 0.5


def sh(*a):
    subprocess.run(a, check=True)


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))


def voice(n):
    lines = sorted(glob.glob(f"{HERE}/audio/{n:02d}_*.mp3"))
    sh("ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-t", str(GAP), f"{TMP}/cgap.wav")
    lst = f"{TMP}/cl{n:02d}.txt"
    with open(lst, "w") as fh:
        for l in lines:
            w = f"{TMP}/c_{os.path.basename(l)}.wav"
            sh("ffmpeg", "-y", "-v", "error", "-i", l, "-ar", "44100", "-ac", "2", w)
            fh.write(f"file '{w}'\nfile '{TMP}/cgap.wav'\n")
    out = f"{TMP}/cv{n:02d}.wav"
    sh("ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-af", f"apad=pad_dur={PAD}", out)
    return out


def main():
    clipdir, out = sys.argv[1], sys.argv[2]
    segs = []
    for n in range(1, 23):
        a = voice(n)
        need = dur(a)
        clip = f"{clipdir}/{n:02d}.mp4"
        seg = f"{TMP}/final{n:02d}.mp4"
        if os.path.exists(clip):
            norm = f"{TMP}/norm{n:02d}.mp4"
            sh("ffmpeg", "-y", "-v", "error", "-i", clip, "-an", "-vf",
               "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p",
               "-c:v", "libx264", "-crf", "18", norm)
            if dur(norm) < need:  # ping-pong extend
                pp = f"{TMP}/pp{n:02d}.mp4"
                sh("ffmpeg", "-y", "-v", "error", "-i", norm, "-filter_complex", "[0]reverse[r];[0][r]concat=n=2:v=1[v]",
                   "-map", "[v]", "-c:v", "libx264", "-crf", "18", pp)
                norm = pp
            sh("ffmpeg", "-y", "-v", "error", "-stream_loop", "-1", "-i", norm, "-i", a, "-map", "0:v", "-map", "1:a",
               "-t", f"{need:.3f}", "-vf", f"fade=in:st=0:d=0.25,fade=out:st={need - 0.25:.3f}:d=0.25",
               "-c:v", "libx264", "-crf", "19", "-c:a", "aac", "-b:a", "192k", seg)
        else:  # fall back to the code-animated shot
            fb = f"{TMP}/v{n:02d}.mp4"
            if not os.path.exists(fb):
                sh("python3", f"{HERE}/anim.py", f"{TMP}/_x.mp4", str(n), str(n))
            seg = fb
        segs.append(seg)
        print("shot", n, "clip" if os.path.exists(clip) else "fallback", flush=True)
    lst = f"{TMP}/finalsegs.txt"
    with open(lst, "w") as fh:
        fh.writelines(f"file '{s}'\n" for s in segs)
    sh("ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c:v", "libx264", "-crf", "19",
       "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out)
    print("OK", out)


if __name__ == "__main__":
    main()
