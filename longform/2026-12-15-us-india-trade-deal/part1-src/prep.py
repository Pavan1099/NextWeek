"""Prepare media for Part 1: clip ranges -> 24 fps JPEG sequences (natural colour, light denoise/sharpen), photos -> JPEG <= 2560 px.
python3 prep.py [names...]   (no names = all missing)"""
import json, os, subprocess, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); RAW = '/root/lf/assets/raw'; IMG = '/root/lf/assets/img'
M = f'{HERE}/media'; os.makedirs(f'{M}/clips', exist_ok=True); os.makedirs(f'{M}/img', exist_ok=True)
# name: (raw file, start s, duration s, crop w:h:x:y in source px or None, out w, out h)
CLIPS = {
  'g_flags':   ('g20wel', 3.9, 2.6, '1920:1080:0:300', 1920, 1080),
  'g_usflag':  ('g20wel', 6.0, 1.6, '1920:1080:0:0', 1920, 1080),
  'g_modi':    ('g20wel', 7.0, 2.8, '1920:1080:0:520', 1920, 1080),
  'g_sign':    ('g20wel', 9.0, 1.8, '1920:1080:0:1150', 1920, 1080),
  'g_family':  ('g20wel', 15.0, 3.0, '1920:1080:0:1250', 1920, 1080),
  'g_logo':    ('g20wel', 18.0, 2.4, '1920:1080:0:1100', 1920, 1080),
  'g_table':   ('g20wel', 20.0, 2.6, '1920:1080:0:1500', 1920, 1080),
  'g_trump':   ('g20wel', 23.4, 2.4, '1920:1080:0:600', 1920, 1080),
  'g_room':    ('g20wel', 35.2, 2.4, '1920:1080:0:1300', 1920, 1080),
  'voa_wide':  ('voa17', 0.5, 5.0, '1660:934:20:10', 1920, 1080),
  'voa_hug':   ('voa17', 8.5, 4.0, '1660:934:20:10', 1920, 1080),
  'evian':     ('bilA_420', 0.0, 8.0, '1600:900:160:0', 1920, 1080),
}
PHOTOS = ['tm02', 'tm03', 'oval_hand', 'jnpt_dock', 'textile_workers', 'dairy_woman', 'goyal_tehan', 'ramesh', 'greer',
          'pranpur12', 'pranpur00', 'pranpur05', 'pranpur08', 'pranpur03', 'lungi', 'scotus']
extra = json.load(open(f'{HERE}/clips_extra.json')) if os.path.exists(f'{HERE}/clips_extra.json') else {}
CLIPS.update({k: tuple(v) for k, v in extra.items()})
want = sys.argv[1:]
counts = json.load(open(f'{M}/clips.json')) if os.path.exists(f'{M}/clips.json') else {}
for n, (src, ss, du, crop, w, h) in CLIPS.items():
    d = f'{M}/clips/{n}'
    if want and n not in want: continue
    if not want and os.path.isdir(d) and n in counts: continue
    if not os.path.exists(f'{RAW}/{src}.mp4'): print('skip (no raw)', n); continue
    os.makedirs(d, exist_ok=True); [os.remove(f'{d}/{f}') for f in os.listdir(d)]
    vf = (f'crop={crop},' if crop else '') + f'hqdn3d=1.5:1.5:3:3,scale={w}:{h}:flags=lanczos,unsharp=5:5:0.35,fps=24'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-i', f'{RAW}/{src}.mp4', '-t', str(du), '-vf', vf, '-q:v', '3', f'{d}/%05d.jpg'], check=True)
    counts[n] = len(os.listdir(d)); print(n, counts[n])
for p in PHOTOS:
    s = f'{IMG}/{p}.jpg'; o = f'{M}/img/{p}.jpg'
    if os.path.exists(s) and (not os.path.exists(o) or p in want):
        im = Image.open(s).convert('RGB'); im.thumbnail((2560, 2560), Image.LANCZOS); im.save(o, quality=90); print('img', p, im.size)
json.dump(counts, open(f'{M}/clips.json', 'w'), indent=0)
