"""Prepare Part 1 media: photos (<=2560 px, natural colour), clips as 24 fps JPEG frames at 1920x1080, index.json (slot -> picture), clips.json."""
import os, sys, json, subprocess, shutil
from PIL import Image
P = sys.argv[1]; A = '/root/lf/cjp/assets/img'; R = '/root/lf/cjp/raw'; M = f'{P}/media'
SLOTS = {'sc_kant': 'sc_kant', 'neet_blr': 'neet_blr', 'dipke': 'dipke', 'jm': 'jm_ritu', 'jm_ritu': 'jm_ritu', 'parl_new2': 'parl_new2', 'parl_ls': 'parl_ls',
         'pradhan': 'pradhan', 'gyanesh': 'gyanesh', 'majumdar': 'majumdar', 'rijiju': 'rijiju', 'shivaji_ground': 'shivaji_ground', 'airport': 'airport'}
idx = {}
for slot, src in SLOTS.items():
    f = f'{A}/{src}.jpg'
    if not os.path.exists(f): print('MISSING', slot); continue
    im = Image.open(f).convert('RGB')
    if slot == 'neet_blr': pass
    im.thumbnail((2560, 2560), Image.LANCZOS); im.save(f'{M}/img/{slot}.jpg', quality=92); idx[slot] = src; print(slot, im.size)
json.dump(idx, open(f'{M}/img/index.json', 'w'))
CL = {'street': ('glp_road2', 0, 13)}
if os.path.exists(f'{R}/roach.ogv'): CL['roach'] = ('roach.ogv', 0, 9)
cj = {}
for name, (src, ss, du) in CL.items():
    d = f'{M}/clips/{name}'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', (f'{R}/{src}' if '.' in src else f'{R}/{src}.mp4'), '-t', str(du), '-vf', ('fps=24' if name == 'roach' else 'fps=24,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,unsharp=5:5:0.35'), '-q:v', '3', f'{d}/%05d.jpg'], check=True)
    cj[name] = len(os.listdir(d)); print('clip', name, cj[name])
json.dump(cj, open(f'{M}/clips.json', 'w'))
