"""Prepare Part 2 media: photos (<=2560 px, natural colour; archive 1928 prints in a kino print grade) and SD clips as JPEG frames."""
import os, sys, json, subprocess, shutil
from PIL import Image, ImageOps
P = sys.argv[1]; A = '/root/lf/media/img'; R = '/root/lf/media/raw'; M = f'{P}/media'
os.makedirs(f'{M}/img', exist_ok=True); os.makedirs(f'{M}/clips', exist_ok=True)
INK, PAPER = (20, 18, 16), (237, 228, 208)
for f in sorted(os.listdir(A)):
    if not f.endswith('.jpg'): continue
    im = Image.open(f'{A}/{f}').convert('RGB'); im.thumbnail((2560, 2560), Image.LANCZOS)
    if f.startswith('sing_'):   # archive print: luminance stretch -> ink..paper
        g = ImageOps.autocontrast(im.convert('L'), cutoff=(0.8, 0.6)); im = ImageOps.colorize(g, INK, PAPER)
    im.save(f'{M}/img/{f}', quality=92); print(f, im.size)
CL = {'lampwalk': ('p_lamp', 12.6, 7.3), 'lampdark': ('p_lamp', 0, 12), 'board2': ('p_board', 0, 16), 'gear': ('p_cables', 0, 3.2),
      'crew2': ('p_crew', 0, 1.45), 'miner3': ('p_miner', 0, 8), 'resgrp': ('p_resgroup', 1.1, 3.8), 'resug': ('p_resgroup', 12.1, 3.8), 'insp': ('p_resstr', 0, 3.9), 'ulights': ('p_reslights', 13.2, 1.8)}
cj = {}
for name, (src, ss, du) in CL.items():
    s = f'{R}/{src}.mp4'; d = f'{M}/clips/{name}'
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', s, '-t', str(du), '-vf', 'fps=24' + (',eq=gamma=1.5:brightness=0.03' if name == 'miner3' else ''), '-q:v', '3', f'{d}/%05d.jpg'], check=True)
    cj[name] = len(os.listdir(d)); print('clip', name, cj[name])
json.dump(cj, open(f'{M}/clips.json', 'w'))
json.dump(sorted(f[:-4] for f in os.listdir(f'{M}/img') if f.endswith('.jpg')), open(f'{M}/imgs.json', 'w'))
json.dump({'rivers': [], 'coast': []}, open(f'{M}/map.json', 'w'))
