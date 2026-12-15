# score (synth marimba/kalimba pulse, Reich-like), foley from events.json, voice; ducked under dialogue; out/mix.wav
import json, numpy as np, sys
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, lfilter
P = Path(__file__).parent; SR = 48000
ev = json.loads((P/'events.json').read_text()); DUR = ev['dur']; N = int(DUR*SR)+SR
L = json.loads((P/'data/lines.json').read_text())['lines']
sr, v = wavfile.read(P/'data/narration.wav'); v = v.astype(np.float64)/32768
v = np.interp(np.arange(int(len(v)*SR/sr))/SR, np.arange(len(v))/sr, v)
voice = np.zeros(N); voice[:len(v)] = v[:N]
rng = np.random.default_rng(9)
def note(f, d, amp, kind='marimba'):
    t = np.arange(int(d*SR))/SR
    if kind == 'marimba': y = np.sin(2*np.pi*f*t)*np.exp(-t*7) + 0.35*np.sin(2*np.pi*f*4*t)*np.exp(-t*22)
    elif kind == 'glock': y = np.sin(2*np.pi*f*t)*np.exp(-t*3) + 0.3*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6)
    else: y = (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*2*t))*np.exp(-t*4)
    return y*amp*np.minimum(1, t*400)
def add(buf, x, at, g=1.0):
    i = int(at*SR); j = min(len(buf), i+len(x));
    if i < len(buf) and j > i: buf[i:j] += x[:j-i]*g
RT = []
for a,b in [(L[5]['start']-0.5, L[5]['end']+0.3), (L[8]['start'], L[9]['end']), (L[10]['start'], L[11]['end'])]: RT.append((a,b))
inRT = lambda t: any(a <= t <= b for a,b in RT)
mus = np.zeros(N); bpm = 112; beat = 60/bpm; step = beat/2
scale = [0,2,4,7,9]; root = 62  # D major pentatonic
mf = lambda m: 440*2**((m-69)/12)
pat = [0,2,4,2,3,1,4,2]; pat2 = [4,3,2,4,1,2,0,3]
i = 0; t = 0.0
while t < DUR-0.8:
    if not inRT(t):
        deg = pat[i % 8]; add(mus, note(mf(root+scale[deg]+12*(deg>3)), 0.6, 0.22), t)
        if i >= 16: add(mus, note(mf(root+12+scale[pat2[(i+1) % 8]]), 0.6, 0.12), t+0.012)   # phased second voice
        if i % 4 == 0: add(mus, note(mf(root-12+[0,0,5,7][(i//16)%4]), 1.2, 0.28, 'bass'), t)
        if i % 8 == 0 and i >= 8: add(mus, note(mf(root+24+scale[(i//8)%5]), 1.5, 0.07, 'glock'), t)
        if i % 2 == 1: add(mus, (rng.standard_normal(int(0.03*SR))*np.exp(-np.arange(int(0.03*SR))/SR*150))*0.05, t)  # woodblock-ish tick
    i += 1; t += step
# ambience: sped-up hiss in time-lapse, real world (river, birds, crowd murmur) in real time
amb = np.zeros(N); noise = rng.standard_normal(N)
b,a = butter(2, [300/(SR/2), 3000/(SR/2)], 'band'); murmur = lfilter(b,a,noise)
b,a = butter(2, 6000/(SR/2), 'high'); hiss = lfilter(b,a,rng.standard_normal(N))
tt = np.arange(N)/SR; rt = np.array([inRT(x) for x in tt[::480]]).repeat(480)[:N].astype(float)
from scipy.ndimage import uniform_filter1d
rt = uniform_filter1d(rt, int(0.15*SR))
amb += murmur*0.03*rt + hiss*0.008*(1-rt)
for k in range(30):
    bt = rng.uniform(0, DUR); 
    if inRT(bt): add(amb, np.sin(2*np.pi*(2800+800*np.sin(np.arange(int(0.12*SR))/SR*60))*np.arange(int(0.12*SR))/SR)*np.hanning(int(0.12*SR))*0.04, bt)
# foley
fx = np.zeros(N)
def whoosh():
    n = int(0.25*SR); x = rng.standard_normal(n); b,a = butter(2, 1500/(SR/2)); return lfilter(b,a,x)*np.hanning(n)*0.12
def clink():
    t = np.arange(int(0.5*SR))/SR; return (np.sin(2*np.pi*2400*t)+np.sin(2*np.pi*3700*t)*0.6+np.sin(2*np.pi*5300*t)*0.3)*np.exp(-t*9)*0.25
def coin():
    t = np.arange(int(0.4*SR))/SR; return (np.sin(2*np.pi*1975*t)*(t<0.08) + np.sin(2*np.pi*2637*t)*(t>=0.08))*np.exp(-t*6)*0.18
for e in ev['ev']:
    if e['type']=='cut' and e['t']>0.1: add(fx, whoosh(), e['t']-0.08, 0.6)
    if e['type']=='clink': add(fx, clink(), e['t']+0.35)
    if e['type']=='coin': add(fx, coin(), e['t'])
# bike thump at the start (engine idle)
th = np.arange(int(2.4*SR))/SR; add(fx, np.sin(2*np.pi*48*th)*(0.5+0.5*np.sign(np.sin(2*np.pi*6*th)))*np.exp(-th*0.6)*0.25, 0.0)
# river bell-tone on the place-detail line
bt = np.arange(int(2.5*SR))/SR; add(fx, (np.sin(2*np.pi*880*bt)+0.5*np.sin(2*np.pi*1320*bt)+0.3*np.sin(2*np.pi*2210*bt))*np.exp(-bt*1.8)*0.12, L[6]['start']-0.1)
# phone ring before Amma
rg = np.arange(int(0.5*SR))/SR; add(fx, np.sin(2*np.pi*950*rg)*(np.sin(2*np.pi*20*rg)>0)*0.08, L[10]['start']-0.55)
# voice-note ding before Laxmi
add(fx, note(1568, 0.5, 0.15, 'glock'), L[4]['start']-0.4); add(fx, note(2093, 0.5, 0.12, 'glock'), L[4]['start']-0.25)
# bus horn before the bus
hn = np.arange(int(0.45*SR))/SR; add(fx, (np.sign(np.sin(2*np.pi*330*hn))+np.sign(np.sin(2*np.pi*415*hn)))*0.035*np.minimum(1,(0.45-hn)*20), L[5]['start']-0.6)
# ducking music under voice (~8 dB)
env = uniform_filter1d((np.abs(voice) > 0.01).astype(float), int(0.25*SR)); duck = 1 - 0.6*np.clip(env*3, 0, 1)
mix = voice*1.0 + mus*duck*0.9 + amb + fx*duck**0.5
fade = np.clip((DUR - tt)/0.5, 0, 1); mix *= fade
mix = mix/ (np.abs(mix).max()+1e-9)*0.89
(P/'out').mkdir(exist_ok=True); wavfile.write(P/'out/mix.wav', SR, (mix*32767).astype(np.int16)); print('ok', DUR)
