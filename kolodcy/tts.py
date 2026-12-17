import json, base64, os, sys, urllib.request
VOICE = sys.argv[1] if len(sys.argv) > 1 else "ouyTiWqmHA5WI5bbX7zj"
os.makedirs("audio", exist_ok=True)
script = json.load(open("script.json"))
for i, sc in enumerate(script):
    out = f"audio/{i:02d}.json"
    if os.path.exists(out): continue
    body = json.dumps({"text": sc["text"], "model_id": "eleven_multilingual_v2",
        "voice_settings": {"stability": 0.45, "similarity_boost": 0.8, "style": 0.35}}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
        data=body, headers={"xi-api-key": "x", "Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(req, timeout=120))
    open(f"audio/{i:02d}.mp3", "wb").write(base64.b64decode(d["audio_base64"]))
    json.dump(d["alignment"], open(out, "w"), ensure_ascii=False)
    print(i, "ok")
