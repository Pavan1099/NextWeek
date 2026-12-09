"""Multi-character Hindi voice: each line has 'who'; voices.json sets Kokoro voice/speed/pitch (+nasal / phone filter).
Writes data/narration.wav, data/lines.json, data/words.json (words spread inside exact line times)."""
import json, re, subprocess, sys, os
from pathlib import Path
import numpy as np
from scipy.io import wavfile
HOME = Path.home() / '.faceless-shorts' / 'kokoro'
SR = 24000
P = Path(sys.argv[1]); V = json.loads(Path(sys.argv[2]).read_text()); S = json.loads((P / 'script.json').read_text())
only = sys.argv[3] if len(sys.argv) > 3 else None
from kokoro_onnx import Kokoro
k = Kokoro(str(HOME / 'kokoro-v1.0.onnx'), str(HOME / 'voices-v1.0.bin'))
def trim(x, thr=0.008):
    idx = np.where(np.abs(x) > thr)[0]
    return x if not len(idx) else x[max(0, idx[0] - 240): min(len(x), idx[-1] + 700)]
def fx(x, cfg, phone):
    tmp = P / 'data'; tmp.mkdir(exist_ok=True)
    wavfile.write(tmp / '_in.wav', SR, (x * 32767).astype(np.int16))
    f = []
    p = cfg.get('pitch', 1.0)
    if abs(p - 1) > 0.01: f.append(f'asetrate={int(SR*p)},aresample={SR},atempo={1/p:.4f}')   # pitch shift, tempo kept
    if cfg.get('nasal'): f.append('equalizer=f=1200:t=q:w=1.2:g=7,equalizer=f=250:t=q:w=1:g=-5')
    if phone: f.append('highpass=f=350,lowpass=f=3200,acompressor')
    if not f: return x
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp / '_in.wav'), '-af', ','.join(f), '-ar', str(SR), str(tmp / '_out.wav')], check=True)
    sr, y = wavfile.read(tmp / '_out.wav'); return y.astype(np.float64) / 32768
out = [np.zeros(int(S.get('lead', 0.3) * SR))]; t = len(out[0]) / SR; lines = []; words = []
for i, ln in enumerate(S['lines']):
    c = V[ln['who']]
    x = np.asarray(k.create(ln['text'], voice=c['voice'], speed=c['speed'], lang='hi')[0], dtype=np.float64)
    x = trim(x); x = trim(fx(x, c, ln.get('phone')))
    x = x / (np.abs(x).max() + 1e-9) * 0.9
    n = len(x) / SR
    lines.append({'i': i, 'who': ln['who'], 'text': ln['text'], 'start': round(t, 3), 'end': round(t + n, 3)})
    toks = ln['text'].split()
    wts = [len(re.sub(r'[^ऀ-ॿ\w]', '', w)) + 2 + (3 if re.search(r'[,।.?!]$', w) else 0) for w in toks]
    tot = sum(wts); cur = t
    for w, wt in zip(toks, wts):
        d = n * wt / tot; words.append({'w': w, 'line': i, 's': round(cur, 3), 'e': round(cur + d * 0.9, 3)}); cur += d
    gap = np.zeros(int(float(ln.get('gap', S.get('gap', 0.22))) * SR)); out += [x, gap]; t += n + len(gap) / SR
    print(i, ln['who'], f'{n:.2f}s', ln['text'])
out.append(np.zeros(int(S.get('outro', 1.0) * SR)))
y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9
wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
(P / 'data/lines.json').write_text(json.dumps({'duration': round(len(y) / SR, 3), 'lines': lines}, ensure_ascii=False, indent=1))
(P / 'data/words.json').write_text(json.dumps(words, ensure_ascii=False, indent=1))
print('duration', len(y) / SR)
