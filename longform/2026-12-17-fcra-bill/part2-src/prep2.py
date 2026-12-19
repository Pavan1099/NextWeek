"""Part 2 media prep: stills <= 2560 px natural colour, fallbacks recorded in index.json, clips as 24 fps JPEGs at 1920x1080."""
import os, json, shutil, subprocess
from PIL import Image
A = '/root/lf/assets/img'; P = os.path.dirname(os.path.abspath(__file__)); M = f'{P}/media/img'
MAP = {'northblock': 'propix.27230142490', 'central2010': 'propix.27426830432', 'raisina2008': 'propix.27434611431'}
NAMES = ['moc_house2012', 'moc_house2015', 'moc_house2007', 'nirmal_fac', 'nirmal2005', 'lightlife2006', 'kol_courtyard', 'nirmal2007',
         'ls_chamber2', 'ls_chamber_wide', 'npb_ext', 'sc_building', 'ph_lit2010', 'northblock', 'central2010', 'raisina2008']
FB = {'lightlife2006': ['nirmal2007', 'moc_house2007'], 'kol_courtyard': ['moc_house2015', 'moc_house2007'], 'nirmal2007': ['nirmal2005', 'nirmal_fac'],
      'ls_chamber2': ['central2010'], 'ls_chamber_wide': ['ls_chamber2', 'central2010'], 'npb_ext': ['ph_lit2010', 'raisina2008'], 'sc_building': ['raisina2008'],
      'ph_lit2010': ['raisina2008'], 'moc_house2015': ['moc_house2007', 'moc_house2012'], 'moc_house2012': ['moc_house2007', 'moc_house2015'],
      'nirmal2005': ['nirmal_fac'], 'nirmal_fac': ['nirmal2005'], 'moc_house2007': ['moc_house2012']}
idx = {}
for n in NAMES:
    f = f'{A}/{MAP.get(n, n)}.jpg'
    if os.path.exists(f) and os.path.getsize(f) > 20000:
        im = Image.open(f).convert('RGB'); im.thumbnail((2560, 2560), Image.LANCZOS); im.save(f'{M}/{n}.jpg', quality=90); idx[n] = n; print(n, im.size)
for n in NAMES:
    if n in idx: continue
    for fb in FB.get(n, []):
        if fb in idx and idx[fb] == fb: shutil.copy(f'{M}/{fb}.jpg', f'{M}/{n}.jpg'); idx[n] = fb; print('fallback', n, '->', fb); break
    else: print('MISSING', n)
json.dump(idx, open(f'{M}/index.json', 'w'), indent=0)
clips = {}
for name, src, ss, t in [('barna_village', 'barna_village.mp4', 0, 10), ('barna_houses', 'barna_houses.mp4', 0, 10)]:
    d = f'{P}/media/clips/{name}'; os.makedirs(d, exist_ok=True)
    if not os.listdir(d):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-i', f'/root/lf/raw/vid/{src}', '-t', str(t), '-vf', 'fps=24,scale=1920:1080:flags=lanczos', '-q:v', '3', f'{d}/%05d.jpg'], check=True)
    clips[name] = len(os.listdir(d))
json.dump(clips, open(f'{P}/media/clips.json', 'w')); print(clips)
