"""Prepare media for a part: photos (<=2560 px, natural colour) and clip ranges as 24 fps JPEG frames at source size (<=1920 wide)."""
import os, sys, json, subprocess, shutil
from PIL import Image
P = sys.argv[1]; A = '/root/lf/media/img'; R = '/root/lf/media/raw'; M = f'{P}/media'
os.makedirs(f'{M}/img', exist_ok=True); os.makedirs(f'{M}/clips', exist_ok=True)
imgs = []
for f in sorted(os.listdir(A)):
    if not f.endswith('.jpg'): continue
    try: im = Image.open(f'{A}/{f}').convert('RGB')
    except Exception as e: print('BAD', f, e); continue
    im.thumbnail((2560, 2560), Image.LANCZOS); im.save(f'{M}/img/{f}', quality=92); imgs.append(f[:-4]); print(f, im.size)
json.dump(imgs, open(f'{M}/imgs.json', 'w'))
CL = {'mag_st': ('maglev.avi', 4, 14), 'mag_348': ('maglev.avi', 136, 10), 'mag_run': ('maglev.avi', 186, 24), 'mag_hwy': ('maglev.avi', 212, 26),
      'lud_arr': ('ludhiana', 158, 34), 'ml_a': ('mumbai_local', 0, 36), 'ml_b': ('mumbai_local', 38, 50),
      'dumdum': ('dumdum_wag9', 0, 25.4), 'ddj': ('ddj_wap7', 0, 19), 'tvm': ('tvm_icf', 0, 15), 'gwalior': ('gwalior', 0, 58), 'ghum': ('ghum', 0, 12),
      'aurangabad': ('aurangabad', 0, 60), 'suryanagari': ('suryanagari', 0, 40), 'cst': ('cst', 0, 14)}
cj = json.load(open(f'{M}/clips.json')) if os.path.exists(f'{M}/clips.json') else {}
for name, (src, ss, du) in CL.items():
    s = f'{R}/{src}' if '.' in src else f'{R}/{src}.webm'
    if not os.path.exists(s): print('MISSING clip', name); cj.pop(name, None); continue
    d = f'{M}/clips/{name}'
    if name in cj and os.path.isdir(d) and len(os.listdir(d)) == cj[name]: continue
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', s, '-t', str(du), '-an', '-vf', "fps=24,scale='min(1920,iw)':-2:flags=lanczos", '-q:v', '3', f'{d}/%05d.jpg'], check=True)
    cj[name] = len(os.listdir(d)); print('clip', name, cj[name])
json.dump(cj, open(f'{M}/clips.json', 'w'))
