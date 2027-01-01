"""One continuous mix for a whole part: voice (from timeline.json), one score family (116 BPM, D minor) re-coloured per section style,
foley at wipes/chapters/hooks, ducking. Writes <part>/out/mix.wav (48 kHz stereo). Usage: python mix.py <part dir>"""
import json, sys, os
import numpy as np, soundfile as sf
sys.path.insert(0, '/root/lemo-opuscar/core/audio')
from sfx import SR, t_, env_exp, lp, hp, bp, noise, norm, whoosh, thump, click, clack, compress, limit, add
import soxr
P = sys.argv[1]; TL = json.load(open(f'{P}/timeline.json')); D = TL['dur']; N = int(D * SR) + SR
V = np.zeros(N); M = np.zeros((N, 2)); F = np.zeros((N, 2))
rng = np.random.default_rng(3)

# ---------- voice ----------
for L in TL['lines']:
    x, sr = sf.read(f"{P}/voice/{L['wav']}.wav"); x = x if x.ndim == 1 else x.mean(1)
    x = soxr.resample(x, sr, SR); a = int(L['off'] * SR); b = a + int(L['dur'] * SR); seg = x[a:b]
    fade = min(len(seg), int(.012 * SR)); seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
    i = int(L['t0'] * SR); V[i:i + len(seg)] += seg[:N - i]
V = hp(V, 85); V = compress(V, thr=.22, ratio=3.0)
V *= 0.18 / (np.sqrt(np.mean(V[V != 0] ** 2)) + 1e-9)

# ---------- score ----------
BPM = 96; beat = 60 / BPM; bar = 4 * beat
roots = [50, 46, 43, 45]   # D, Bb, G, A (MIDI, low)
chords = {50: [62, 65, 69, 72], 46: [58, 62, 65, 69], 43: [55, 58, 62, 65], 45: [57, 61, 64, 69]}
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pluck(f, d=.45, v=1.0, bright=.5):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for k in range(n):
        out[k] = buf[k % p]; buf[k % p] = (1 - bright * .5) * .996 * .5 * (buf[k % p] + buf[(k + 1) % p]) + bright * .5 * .996 * buf[k % p]
    return out * v * np.exp(-np.arange(n) / (SR * d * .45))
PL = {}
def pl(m, br):
    k = (m, br)
    if k not in PL: PL[k] = pluck(hz(m), .5, 1, br)
    return PL[k]
def kick(v=1):
    d = .32; tt = t_(d); f = 48 + 90 * np.exp(-tt / .03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .09) * v
def hat(v=1): d = .05; return hp(noise(d), 7000) * env_exp(d, .01) * v
def bass(m, d, v=1):
    tt = t_(d); f = hz(m); x = np.sin(2 * np.pi * f * tt) + .35 * np.sin(4 * np.pi * f * tt) + .15 * np.sin(6 * np.pi * f * tt)
    e = np.minimum(1, tt / .01) * np.exp(-tt / (d * .7)); return lp(x * e, 900) * v
def pad(ms, d, v=1):
    tt = t_(d); x = sum(np.sin(2 * np.pi * hz(m) * tt + i) + .3 * np.sin(2 * np.pi * hz(m) * 1.003 * tt) for i, m in enumerate(ms))
    e = np.minimum(1, tt / .6) * np.minimum(1, (d - tt) / .6); return lp(x * e, 1800) * v / len(ms)
def tick(v=1): d = .03; return bp(noise(d), 2500, 6000) * env_exp(d, .004) * v
def st(x, at, g=1, pan=0):
    i = int(at * SR); n = min(len(x), N - i)
    if i < 0 or n <= 0: return
    M[i:i + n, 0] += x[:n] * g * (1 - pan) ; M[i:i + n, 1] += x[:n] * g * (1 + pan)
secs = TL['sections']
def style_at(t):
    for s in secs:
        if s['t0'] <= t < s['t1']: return s['style']
    return secs[-1]['style']
SIL = set(os.environ.get('SIL', 'p1_05,p1_61').split(','))
silences = [(TL['title'][0], TL['title'][0] + .01)] if TL['title'] else []
for L in TL['lines']:
    if L['id'] in SIL: silences.append((L['t0'] - .7, L['t0'] + .15))
def silent(t): return any(a <= t < b for a, b in silences)
t = .45; bi = 0
title0, title1 = TL['title'] if TL['title'] else (-9, -9)
while t < D - .5:
    if title0 - .05 <= t < title1: t = title1; bi = 0; continue
    s = style_at(t); r = roots[(bi // 4) % 4]; b = bi % 4
    if not silent(t):
        if s == 'kino-montage':   # machine ostinato: bass eighths D-D-F-D-A-D-E-F, snare taps on the off-beats, a low thump on 1
            seq = [0, 0, 3, 0, 7, 0, 2, 3]
            for e in range(2):
                st(bass(r - 12 + seq[(b * 2 + e) % 8], beat / 2 * .85, .42), t + e * beat / 2)
                st(tick(.16), t + e * beat / 2 + beat / 4, pan=-.2)
            if b == 0: st(kick(.7), t)
            if b == 2: st(kick(.45), t)
        elif s == 'dataviz':   # soft plonks (pitch follows the chord), low pad, no kit
            if b == 0: st(bass(r - 12, bar * .98, .32), t); st(pad(chords[r][:3], bar, .09), t)
            if b in (0, 2): st(pl(chords[r][(bi // 2) % 4], .25), t, .10, pan=(.25 if b else -.25))
            if b == 3: st(pl(chords[r][3] + 12, .2), t + beat / 2, .05, pan=.4)
        elif s == 'visual-investigation':
            if b == 0: st(bass(r - 12, bar * .98, .55), t); st(pad([r + 12, r + 19], bar, .10), t)
            for k in range(2): st(tick(.18), t + k * beat * 2, pan=.2)
        else:
            if b == 0: st(kick(.40), t)
            if b == 0: st(bass(r - 12, bar * .9, .5), t)
            notes = chords[r]
            for e in range(2):
                m = notes[(b * 2 + e) % 4] + (12 if s == 'caption-news' else 0)
                st(pl(m, .55 if s == 'caption-news' else .35), t + e * beat / 2, .11, pan=(-.3 if e else .3))
                st(hat(.05 if s == 'caption-news' else .03), t + e * beat / 2 + beat / 4, pan=.4)
            if s == 'news-package':
                for k in range(4): st(tick(.10), t + k * beat / 4, pan=-.3)
            if b == 0: st(pad(chords[r][:3], bar, .07), t)
    t += beat; bi += 1

# ---------- foley ----------
def f(x, at, g=1, pan=0):
    i = int(at * SR); n = min(len(x), N - i)
    if i < 0 or n <= 0: return
    F[i:i + n, 0] += x[:n] * g * (1 - pan); F[i:i + n, 1] += x[:n] * g * (1 + pan)
for s in secs[1:]:
    f(whoosh(.6, 1), s['t0'] - .35, .5); f(thump(.8, 60), s['t0'], .5)
for L in TL['lines']:
    if 'chapter' in L: f(whoosh(.4, 1), L['t0'] - .05, .35, -.2); f(thump(.7, 55), L['t0'] + .25, .4)
if TL['title']:
    a = TL['title'][0]; f(thump(1, 50), a + .05, .9); f(clack(.8), a + .08, .5)
    for k in range(12): f(click(1.3, .25), a + .75 + k * .11, .12)
for L in TL['lines']:
    if L['sec'] in ('S2',) and L['kind'] == 'fact':
        for k in range(3): f(clack(1.4, .4), L['t0'] + 1.5 + k * .07, .18)
f(thump(1, 45), .17, .8)
for L in TL['lines']:   # kino-montage slams: a low thump + clack as each line's block lands
    sty = next((x['style'] for x in secs if x['t0'] <= L['t0'] < x['t1']), '')
    if sty == 'kino-montage': f(thump(.9, 52), L['t0'] + .3, .35); f(clack(1.1, .5), L['t0'] + .31, .2)

for L in TL['lines']:   # dataviz: pencil scratch as notes are written
    sty = next((x['style'] for x in secs if x['t0'] <= L['t0'] < x['t1']), '')
    if sty == 'dataviz':
        for k in range(2): f(bp(noise(.35), 1800, 5200) * env_exp(.35, .12), L['t0'] + .6 + k * .5, .06, .3)
# AMB: original location sound under its own shot (Commons clips, CC BY): <part>/amb.json = [[wav, t0, dur, gain], ...]
if os.path.exists(f'{P}/amb.json'):
    for w_, a_, d_, g_ in json.load(open(f'{P}/amb.json')):
        x, sr = sf.read(f'{P}/{w_}'); x = x if x.ndim == 1 else x.mean(1); x = soxr.resample(x, sr, SR)[:int(d_ * SR)]; x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * .1
        fd = int(.25 * SR); x[:fd] *= np.linspace(0, 1, fd); x[-fd:] *= np.linspace(1, 0, fd); f(x, a_, g_)
# ---------- duck + master ----------
env = np.abs(V); w = int(.25 * SR); env = np.convolve(env, np.ones(w) / w, 'same'); env = np.clip(env / (env.max() * .25 + 1e-9), 0, 1)
duck = 1 - .6 * env; M *= duck[:, None] * .30; F *= (1 - .3 * env)[:, None]
out = M + F + V[:, None]
fade = int(.025 * SR); out[:fade] *= np.linspace(0, 1, fade)[:, None]
out = out[:int(D * SR)]
pk = np.abs(out).max(); out = out / pk * .8
os.makedirs(f'{P}/out', exist_ok=True); sf.write(f'{P}/out/mix.wav', out.astype(np.float32), SR)
print('mix', out.shape[0] / SR, 's')
