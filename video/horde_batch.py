"""Submit frames to AI Horde (anonymous), poll, download. Resumable: skips frames already saved.
usage: python3 horde_batch.py OUTDIR [frame numbers...]"""
import json, os, sys, time, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import prompt

API = "https://aihorde.net/api/v2"
H = ["-H", "apikey: 0000000000", "-H", "Content-Type: application/json", "-H", "Client-Agent: cartoon-frames:1.0:anon"]
MAX_ACTIVE = int(os.environ.get("MAX_ACTIVE", "4"))

def curl(method, url, body=None):
    cmd = ["curl", "-s", "--max-time", "60", "-X", method, url] + H
    if body is not None:
        cmd += ["-d", json.dumps(body)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    try:
        return json.loads(r.stdout)
    except Exception:
        return {"raw": r.stdout[:300]}

def submit(n):
    seed = str(int(os.environ.get("SEED_BASE", "1000")) + n)
    neg = " ### text, letters, watermark, signature, photo, realistic, 3d render, deformed hands, extra fingers"
    if os.environ.get("XL"):
        params = {"width": 768, "height": 1344, "steps": 28, "cfg_scale": 6, "sampler_name": "k_dpmpp_2m", "karras": True}
        models = ["Nova Flat XL", "AlbedoBase XL 3.1", "AlbedoBase XL (SDXL)"]
    else:
        params = {"width": 576, "height": 1024, "steps": 9, "cfg_scale": 1, "sampler_name": "k_euler", "scheduler": "simple"}
        models = ["Z-Image-Turbo"]
    params.update({"seed": seed, "n": 1})
    body = {"prompt": prompt(n) + neg, "params": params, "models": models, "nsfw": False, "censor_nsfw": True}
    return curl("POST", API + "/generate/async", body)

def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    todo = [int(x) for x in sys.argv[2:]] or list(range(1, 23))
    todo = [n for n in todo if not os.path.exists(f"{out}/{n:02d}.webp")]
    active = {}  # n -> id
    while todo or active:
        while todo and len(active) < MAX_ACTIVE:
            n = todo[0]
            r = submit(n)
            if "id" in r:
                active[n] = r["id"]; todo.pop(0); print(time.strftime("%T"), "submitted", n, r["id"], flush=True)
            else:
                print(time.strftime("%T"), "submit fail", n, str(r)[:200], flush=True); break
        time.sleep(30)
        for n, jid in list(active.items()):
            s = curl("GET", f"{API}/generate/check/{jid}")
            if s.get("done"):
                st = curl("GET", f"{API}/generate/status/{jid}")
                gens = st.get("generations") or []
                if gens and not gens[0].get("censored"):
                    subprocess.run(["curl", "-s", "-o", f"{out}/{n:02d}.webp", gens[0]["img"]])
                    print(time.strftime("%T"), "DONE", n, flush=True)
                else:
                    print(time.strftime("%T"), "censored/empty, retry", n, flush=True); todo.append(n)
                del active[n]
            elif s.get("faulted") or ("message" in s and "not found" in str(s.get("message")).lower()):
                print(time.strftime("%T"), "faulted/expired, retry", n, flush=True); del active[n]; todo.append(n)
            else:
                print(time.strftime("%T"), "wait", n, "pos", s.get("queue_position"), "eta", s.get("wait_time"),
                      "workers", s.get("eligible_workers"), flush=True)

if __name__ == "__main__":
    main()
