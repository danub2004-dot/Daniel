"""Озвучка диалога через ElevenLabs v3: у каждого героя свой голос."""
import json, base64, os, urllib.request

VOICES = {
    "N": "ogi2DyUAKJb7CEdqqvlU",  # Stanislav: тёплый рассказчик
    "P": "kwajW3Xh5svCeKU5ky2S",  # Dmitry: молодой, бодрый (Петя)
    "I": "pM78bgjPVk0JXtaEnFoj",  # Nester Surovy: низкий, густой (Иван)
}
os.makedirs("audio", exist_ok=True)
script = json.load(open("script.json"))
for i, sc in enumerate(script):
    out = f"audio/{i:02d}.json"
    if os.path.exists(out):
        continue
    body = json.dumps({"text": sc["text"], "model_id": "eleven_v3",
                       "voice_settings": {"stability": 0.5}}).encode()
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{VOICES[sc['who']]}/with-timestamps?output_format=mp3_44100_128",
        data=body, headers={"xi-api-key": "x", "Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(req, timeout=180))
    open(f"audio/{i:02d}.mp3", "wb").write(base64.b64decode(d["audio_base64"]))
    json.dump(d["alignment"], open(out, "w"), ensure_ascii=False)
    print(i, sc["who"], "ok", flush=True)
