"""Prepare Part 1 media: photos (<=2560 px, natural colour) and SD clips (already 960x720 24 fps in ~/lf/media/raw) as JPEG frames."""
import os, sys, json, subprocess, shutil
from PIL import Image
P = sys.argv[1]; A = '/root/lf/media/img'; R = '/root/lf/media/raw'; M = f'{P}/media'
os.makedirs(f'{M}/img', exist_ok=True); os.makedirs(f'{M}/clips', exist_ok=True)
for f in sorted(os.listdir(A)):
    if not f.endswith('.jpg'): continue
    im = Image.open(f'{A}/{f}').convert('RGB'); im.thumbnail((2560, 2560), Image.LANCZOS); im.save(f'{M}/img/{f}', quality=92); print(f, im.size)
CL = {'lamp_dark': ('lamp_dark', 0, 30), 'fan': ('det', 0, 13), 'lamproom': ('det', 15.5, 10), 'det': ('det2', 0, 20), 'hoist': ('head_walk', 0, 13), 'head_walk': ('head_walk', 15, 25),
      'board': ('board', 16, 18), 'cables': ('cables', 0, 14), 'miner2': ('miner2', 8, 22), 'helmet': ('helmet', 27, 5), 'crew_lamps': ('crew_lamps', 8, 7),
      'res_mask': ('res_mask', 3, 15), 'res_dark': ('res_dark', 9, 9), 'res_team': ('res_team', 9, 8), 'res_walk': ('res_walk', 6, 5)}
cj = json.load(open(f'{M}/clips.json')) if os.path.exists(f'{M}/clips.json') else {}
for name, (src, ss, du) in CL.items():
    s = f'{R}/{src}.mp4'
    if not os.path.exists(s): print('MISSING clip', name); continue
    d = f'{M}/clips/{name}'
    if name in cj and os.path.isdir(d) and len(os.listdir(d)) == cj[name]: continue
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', s, '-t', str(du), '-vf', 'fps=24', '-q:v', '3', f'{d}/%05d.jpg'], check=True)
    cj[name] = len(os.listdir(d)); print('clip', name, cj[name])
json.dump(cj, open(f'{M}/clips.json', 'w'))
shutil.copy('/root/lf/media/map/map.json', f'{M}/map.json')
