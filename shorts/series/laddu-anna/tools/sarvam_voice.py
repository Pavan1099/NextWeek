"""Sarvam Bulbul multi-voice track. script.json 'voices' maps who -> speaker. Key from /tmp/sk (never printed).
Writes data/narration.wav, data/lines.json, data/words.json, data/voices/NN.wav. No pitch/speed changes; loudness-normalise only."""
import json, re, sys, base64, io, time, subprocess, urllib.request
from pathlib import Path
import numpy as np
from scipy.io import wavfile
P = Path(sys.argv[1]); S = json.loads((P / 'script.json').read_text()); SR = 24000
KEY = open('/tmp/sk').read().strip(); VD = P / 'data/voices'; VD.mkdir(parents=True, exist_ok=True)
def tts(text, sp):
    body = json.dumps({"text": text, "target_language_code": "hi-IN", "model": "bulbul:v4-flash", "speaker": sp, "speech_sample_rate": SR}).encode()
    for a in range(3):
        try:
            req = urllib.request.Request('https://api.sarvam.ai/text-to-speech', data=body, headers={'api-subscription-key': KEY, 'Content-Type': 'application/json'})
            r = json.loads(urllib.request.urlopen(req, timeout=90).read()); out = []
            for b in r['audios']:
                sr, y = wavfile.read(io.BytesIO(base64.b64decode(b))); y = y.astype(np.float64) / (32768 if y.dtype == np.int16 else 1)
                if y.ndim > 1: y = y.mean(1)
                assert sr == SR, sr; out.append(y)
            return np.concatenate(out)
        except Exception as e:
            print('retry', a, type(e).__name__, str(e)[:200]); time.sleep(2)
    raise SystemExit('SARVAM_FAILED')
def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    return x if not len(idx) else x[max(0, idx[0] - 240): min(len(x), idx[-1] + 900)]
def ff(x, af):
    i, o = VD / '_i.wav', VD / '_o.wav'; wavfile.write(i, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(i), '-af', af, '-ar', str(SR), '-ac', '1', str(o)], check=True)
    sr, y = wavfile.read(o); return y.astype(np.float64) / 32768
out = [np.zeros(int(S.get('lead', 0.3) * SR))]; t = len(out[0]) / SR; lines = []; words = []
for i, ln in enumerate(S['lines']):
    sp = S['voices'][ln['who']]; x = trim(tts(ln['text'], sp))
    af = ('highpass=f=300,lowpass=f=3400,' if ln.get('phone') else '') + 'loudnorm=I=-16:TP=-1.5:LRA=7'
    x = trim(ff(np.pad(x, (SR // 4, SR // 4)), af)); wavfile.write(VD / f'{i:02d}.wav', SR, (x * 32767).astype(np.int16))
    n = len(x) / SR
    lines.append({'i': i, 'who': ln['who'], 'text': ln['text'], 'start': round(t, 3), 'end': round(t + n, 3)})
    toks = ln['text'].split(); wts = [len(re.sub(r'[^ऀ-ॿ\w]', '', w)) + 2 + (3 if re.search(r'[,।.?!]$', w) else 0) for w in toks]
    tot = sum(wts); cur = t + 0.04; nn = n - 0.08
    for w, wt in zip(toks, wts):
        d = nn * wt / tot; words.append({'w': w, 'line': i, 's': round(cur, 3), 'e': round(cur + d * 0.9, 3)}); cur += d
    gap = np.zeros(int(float(ln.get('gap', S.get('gap', 0.2))) * SR)); out += [x, gap]; t += n + len(gap) / SR
    print(i, ln['who'], sp, f'{n:.2f}s')
out.append(np.zeros(int(S.get('outro', 1.0) * SR)))
y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9
wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
(P / 'data/lines.json').write_text(json.dumps({'duration': round(len(y) / SR, 3), 'lines': lines}, ensure_ascii=False, indent=1))
(P / 'data/words.json').write_text(json.dumps(words, ensure_ascii=False, indent=1))
print('duration', len(y) / SR)
