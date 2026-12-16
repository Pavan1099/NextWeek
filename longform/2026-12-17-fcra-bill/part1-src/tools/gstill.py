"""Render stills at GLOBAL times across sections: python3 gstill.py <part dir> <outdir> t1 t2 ...  (or --every step)"""
import json, sys, subprocess, os
P, out = sys.argv[1], sys.argv[2]; args = sys.argv[3:]
TL = json.load(open(f'{P}/timeline.json'))
if args[0] == '--every':
    st = float(args[1]); ts = [round(x * st, 2) for x in range(int(TL['dur'] / st) + 1)]
else: ts = [float(a) for a in args]
os.makedirs(out, exist_ok=True)
for s in TL['sections']:
    loc = [t - s['t0'] for t in ts if s['t0'] <= t < s['t1']]
    if not loc: continue
    r = subprocess.run(['node', 'core/render/still.mjs', f"{P}/sec/{s['id']}", *[f'{x:.2f}' for x in loc], '--out', out, '--prefix', s['id'] + '_'], cwd='/root/lemo-opuscar', capture_output=True, text=True)
    if r.returncode: print(s['id'], 'FAILED', r.stderr[-1500:]); continue
    for x in loc:
        g = x + s['t0']; os.replace(f"{out}/{s['id']}_{x:.2f}.jpg", f"{out}/g{g:07.2f}.jpg")
    print(s['id'], len(loc), 'ok')
