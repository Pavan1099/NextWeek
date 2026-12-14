#!/usr/bin/env python3
"""Score + foley + narration + ambience -> out/mix.wav, for Next Week Part 2 (Constructivist Montage).
    LIB=~/lemo-opuscar $LIB/.venv/bin/python mix.py
Original machine score in D minor at 120 BPM (sampled VSCO 2 CE / VCSL, CC0), procedural foley (core/audio/sfx.py),
Kokoro narration. Every time comes from events.json (exported from the page)."""
import sys, os, json, subprocess
from pathlib import Path
import numpy as np, soundfile as sf

HERE = Path(__file__).resolve().parent
LIB = Path(os.environ.get('LIB', str(Path.home() / 'lemo-opuscar'))).resolve()
sys.path.insert(0, str(LIB))
from core.audio import sampler as S
from core.audio import sfx as X
from core.audio.sfx import SR, add

S.seed(2026)
EVJ = json.load(open(HERE / "events.json"))
DUR, EV = EVJ["dur"], EVJ["ev"]
N = int((DUR + .5) * SR)
B = .5
evt = lambda ty: [e for e in EV if e["type"] == ty]
SILT = evt("silence")[0]["t"]; SIL = (SILT, SILT + 1.0)
CHS = [e["t"] for e in evt("chapter")]
OUT = evt("outro")[0]["t"]
VO = {e["id"]: e["t"] for e in evt("vo")}

def gate(buf, a, b, f=.008):
    i0, i1, n = int(a * SR), int(b * SR), int(f * SR)
    buf[i0 - n:i0] *= np.linspace(1, 0, n)[:, None]; buf[i0:i1] = 0

# ============================================================ score
ev = []
def E(*a): ev.append(a)
m = S.midi
CELL = ['D3', 'D3', 'F3', 'D3', 'A2', 'D3', 'E3', 'F3']
def ostinato(t0, t1, tr=0, vel=.5, bassoon=True):
    n = int(round((t1 - t0) / .25))
    for i in range(n):
        p = m(CELL[i % 8]) + tr
        E(t0 + i * .25, 'cellos_spic', p, .22, vel + .08 * (i % 4 == 0), -.2)
        if bassoon and i % 2 == 0: E(t0 + i * .25, 'bassoon_stac', p + 12, .2, vel * .75, .25)
def beats(t0, t1, tr=0, vel=.55):
    for k in range(int(round((t1 - t0) / B))):
        E(t0 + k * B, 'tuba_stac' if k % 2 == 0 else 'trombone_stac', m('D2') + tr + (-5 if k % 4 == 2 else 0), .3, vel, .1)
def snare(t0, t1, vel=.28):
    for i in range(int(round((t1 - t0) / .125))): E(t0 + i * .125, 'snare2', 'taps' if i % 4 else 'on', None, vel + .15 * (i % 8 == 4), .25)
MOTIF = [('D5', .25), ('D5', .25), ('F5', .5), ('E5', .25), ('D5', .25), ('A4', .5)]
def motif(t0, tr=0, inst='trumpet_stac', vel=.6):
    t = t0
    for p, d in MOTIF: E(t, inst, m(p) + tr, d * .8, vel, .3); t += d
def stab(t, ps, vel=.8, inst='horn_stac', d=.3):
    for p in ps: E(t, inst, p, d, vel, -.15)

# sections: [start, end, transposition, texture]
bounds = [0.0] + CHS + [SIL[0], SIL[1], OUT, DUR]
TR = [0, 0, 5, -2, 0, 0, 0, 0]
for k in range(len(bounds) - 1):
    a, b = bounds[k], bounds[k + 1]
    if a == SIL[0]: continue                                  # the silence
    tr = TR[min(k, len(TR) - 1)]
    if k < len(CHS) + 1 and a in CHS:                         # chapter card: strike + motif
        E(a, 'gran_cassa', None, None, .85, 0); E(a, 'timpani', 'D2', 1.0, .85, 0)
        stab(a + .125, [m('D4') + tr, m('F4') + tr, m('A4') + tr], .85)
        motif(a + .5, tr, vel=.55)
        a2 = a + 2.0
    else: a2 = a
    # machine: 8 bars light (cellos), 8 bars full (bassoon + brass beat), alternating
    t = a2
    while t < b - .25:
        bar = int((t - a2) / 2.0)
        tb = min(b, t + 16.0)
        full = (bar // 8) % 2 == 1
        ostinato(t, tb, tr, vel=.42 if not full else .48, bassoon=full)
        if full: beats(t, tb, tr, .42)
        for j in range(int((tb - t) / 8)): E(t + j * 8, 'contrabass_pizz', m('D1') + tr, .5, .5, 0)
        t = tb
# the protest: snare acceleration
p22 = VO['p22']; snare(p22, VO['p23'], .3)
for i in range(16): E(VO['p23'] - 1.0 + i * .0625, 'snare', 'on', None, .12 + .03 * i, .2)
# counts: one rising xylophone note per lit cell / seat batch / year tick
SCALE = ['D5', 'E5', 'F5', 'G5', 'A5', 'Bb5', 'C6', 'D6', 'E6', 'F6', 'G6', 'A6', 'Bb6', 'C7', 'D7']
for ty in ('cell', 'seat', 'tick'):
    for e in evt(ty): E(e['t'], 'xylophone', SCALE[e.get('k', 0) % len(SCALE)], .2, .45, .4)
for e in evt('seatr'): E(e['t'], 'glockenspiel' if False else 'xylophone', SCALE[min(e['k'] + 3, 14)], .2, .55, -.3)
for e in evt('verdict'): stab(e['t'], [m('D3'), m('A3'), m('D4')], .8, 'trombone_stac'); E(e['t'], 'timpani', 'D2', .6, .8, 0)
# the result: heaviest hit after the silence
F = SIL[1]
E(F, 'gran_cassa', None, None, 1.0, 0); E(F, 'gong', None, None, .7, 0); E(F, 'timpani', 'D2', 3.0, 1.0, 0)
for inst, ps, v in (('horn', ('D3', 'A3', 'D4', 'F#4'), .65), ('trombone', ('D2', 'A2', 'D3'), .62), ('tuba', ('D1',), .62)):
    for p in ps: E(F, inst, p, 3.4, v, 0)
# outro
E(OUT, 'gran_cassa', None, None, .8, 0); motif(OUT + .5, 0, vel=.7); motif(OUT + 2.0, -2, 'horn_stac', .65)
E(DUR - 2.2, 'tuba', 'D1', 2.0, .45, 0); E(DUR - 2.2, 'tubular_bells', 'D5', 2.0, .4, .2)

music = S.render(ev, dur=DUR + .5)
music = S.room(music, size=.3, mix=.12)
gate(music, *SIL)

# ============================================================ foley
fx = np.zeros((N, 2), np.float32)
def metal(v=1.0, f=1.0, d=.5):
    tt = X.t_(d)
    x = sum(a * np.sin(2 * np.pi * fr * f * tt) * X.env_exp(d, tau) for fr, a, tau in [(523, .7, .18), (1187, .5, .1), (2210, .35, .06), (3330, .2, .04)])
    return X.norm(x + X.hp(X.noise(d), 2000) * X.env_exp(d, .004)) * v
def paper(v=1.0):
    d = .28; return X.norm(X.bp(X.noise(d), 900, 5000) * X.env_exp(d, .05) * (1 + .5 * np.sin(np.linspace(0, 9, int(d * SR))))) * v
def marker(d, v=1.0):
    n = X.noise(d); env = np.minimum(1, np.linspace(0, 6, len(n))) * np.minimum(1, np.linspace(6, 0, len(n)))
    return X.norm(X.bp(n, 1800, 6500) * env * (.6 + .4 * np.sin(np.linspace(0, 40 * d, len(n))))) * v
ri = 0
for e in EV:
    t, ty, g = e["t"], e["type"], e.get("g", 1.0)
    if SIL[0] <= t < SIL[1]: continue
    if ty == "slam": add(fx, X.thump(1, 52), t, .8 * g); add(fx, metal(1, .8), t, .28 * g, -.2)
    elif ty == "stamp": add(fx, X.thump(.8, 85), t, .6 * g); add(fx, X.clack(.8), t, .35 * g, .1)
    elif ty == "type": add(fx, X.thump(.6, 90), t, .35 * g); add(fx, X.clack(.9), t, .25 * g, .1)
    elif ty == "cut": add(fx, X.click(.8), t, .35); add(fx, X.thump(.5, 70), t, .3)
    elif ty == "wipe": add(fx, X.whoosh(.25), t, .5)
    elif ty == "whoosh": add(fx, X.whoosh(.35), t, .4)
    elif ty == "paper": add(fx, paper(), t, .45, -.1)
    elif ty == "marker": add(fx, marker(e.get("d", .4)), t, .35, .2)
    elif ty == "iris": add(fx, X.whoosh(.45), t, .5); add(fx, X.thump(.6, 60), t + .45, .4)
    elif ty == "girder": add(fx, metal(1, .7, .8), t, .5, -.1); add(fx, X.thump(1, 48), t, .65)
    elif ty in ("cell", "seat", "seatr", "tick"): add(fx, metal(.5, 1 + .05 * (e.get("k", 0) % 8), .3), t, .35, (-.4, 0, .4)[e.get("k", 0) % 3])
    elif ty == "flip": add(fx, X.click(.7), t, .4); add(fx, paper(.6), t, .25)
    elif ty == "rivet": add(fx, X.thump(1, 60), t, .8 * g); add(fx, metal(.9, .9, .4), t, .4, (-.3, .3)[ri % 2]); ri += 1
    elif ty == "stand": add(fx, X.thump(.7, 120), t, .45); add(fx, paper(.6), t, .3)
    elif ty == "verdict": add(fx, X.thump(1, 50), t, .7); add(fx, metal(1, .75), t, .35)
    elif ty == "land": add(fx, X.thump(.7, 70), t, .5)
    elif ty == "chapter": add(fx, X.whoosh(.2), t - .15, .35)
    elif ty == "final": add(fx, X.thump(1, 42), t, 1.0); add(fx, metal(1, .65, 1.2), t, .5)
    elif ty == "outro": add(fx, X.thump(1, 50), t, .7)
gate(fx, *SIL)

# ambience: a low room tone with a distant crowd-like swell under the protest, out for the silence
tt = np.arange(N) / SR
bed = (X.lp(X.brown(DUR + .5), 700) * .25)[:N].astype(np.float32)
crowd = (X.bp(X.noise(DUR + .5), 300, 1800) * .12)[:N].astype(np.float32)
cenv = np.interp(tt, [p22 - .5, p22, VO['p23'] + 2, VO['p23'] + 3], [0, 1, 1, 0]) * (tt > p22 - .5) * (tt < VO['p23'] + 3)
amb1 = bed * np.clip(tt / .5, 0, 1) + crowd * cenv
amb = np.stack([amb1, np.roll(amb1, 3100)], 1) * .35
gate(amb, *SIL)

# narration: compressed, levelled; music and foley ducked under it
vo = np.zeros((N, 2), np.float32); duck = np.zeros(N, np.float32)
import soxr
for e in evt("vo"):
    x, sr = sf.read(HERE / "vo" / f"{e['id']}.wav", dtype="float32")
    if x.ndim > 1: x = x.mean(1)
    x = soxr.resample(x, sr, SR)
    x = X.compress(x / (np.abs(x).max() + 1e-9) * .9, thr=.3, ratio=3.0)
    x = x / (np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)) + 1e-9) * .16
    add(vo, x, e["t"], 1.0, 0)
    i0 = int(e["t"] * SR); duck[max(0, i0 - int(.12 * SR)):i0 + len(x) + int(.2 * SR)] = 1
k = int(.15 * SR); duck = np.convolve(duck, np.ones(k) / k, mode="same")
music_d = music[:N] * (1 - .6 * duck)[:, None]
fx_d = fx * (1 - .35 * duck)[:, None]

mix = music_d * 2.5 + fx_d * .85 + amb + vo * 1.0
mix[:int(.025 * SR)] *= np.linspace(0, 1, int(.025 * SR))[:, None] ** 2
out = HERE / "out"; out.mkdir(exist_ok=True)
def lufs(x):
    sf.write(out / "_m.wav", x, SR)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(out / "_m.wav"), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    (out / "_m.wav").unlink(); return float(r.rsplit("I:", 1)[1].split("LUFS")[0])
for _ in range(3):
    mix *= 10 ** ((-14.0 - lufs(mix)) / 20)
    for c in range(2): mix[:, c] = X.limit(mix[:, c], 10 ** (-1.8 / 20), look=.004)
print("mix loudness", round(lufs(mix), 2), "LUFS")
sf.write(out / "mix.wav", mix, SR)
def rms(x, a, b): y = x[int(a * SR):int(b * SR)]; return 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9)
print("mix", round(mix.shape[0] / SR, 2), "s  peak", round(float(np.abs(mix).max()), 3))
print("vo vs music (dB):", round(rms(vo, VO['p07'], VO['p08']) - rms(music_d * 2.5, VO['p07'], VO['p08']), 1))
open(out / "music_credits.txt", "w").write("\n".join(S.credits(sorted({e[1] for e in ev}))))
