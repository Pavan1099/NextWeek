"""Prepare stills for Part 1: natural-colour photos <= 2560 px; archive photos also as a print-graded copy (_p) for the kino section;
document strips cropped from the Lok Sabha record at 220 dpi."""
import os, subprocess, numpy as np
from PIL import Image, ImageFilter
A = '/root/lf/assets/img'; D = '/root/lf/assets/docs'; M = os.path.dirname(os.path.abspath(__file__)) + '/media/img'
MAP = {'ph_lit2010': 'ph_lit2010', 'northblock': 'propix.27230142490', 'central2010': 'propix.27426830432', 'raisina2008': 'propix.27434611431',
       'chid2010': 'propix.27441070055', 'delhi_night': 'delhi_night', 'ls_chamber2': 'ls_chamber2', 'ph1958': 'propix.27407767412',
       'kol_courtyard': 'kol_courtyard', 'sardar2006': 'sardar2006', 'sc_model1954': 'sc_model1954', 'npb_ext': 'npb_ext',
       'ls_chamber_wide': 'ls_chamber_wide', 'nirmal2007': 'nirmal2007', 'school': 'school', 'sc_building': 'sc_building', 'nhome': 'nhome', 'nclinic': 'nclinic'}
INK, PAPER = np.array([20, 18, 16]), np.array([237, 228, 208])
def printgrade(im, lo=.8, hi=99.4, s=.32):
    g = np.asarray(im.convert('L'), dtype=np.float32) / 255
    a, b = np.percentile(g, lo), np.percentile(g, hi); g = np.clip((g - a) / max(b - a, 1e-3), 0, 1)
    g = g + s * (g - .5) * (1 - np.abs(2 * g - 1)) * 2; g = np.clip(g, 0, 1)[..., None]
    return Image.fromarray((INK + (PAPER - INK) * g).astype(np.uint8))
for n, src in MAP.items():
    f = f'{A}/{src}.jpg'
    if not os.path.exists(f): print('missing', n); continue
    im = Image.open(f).convert('RGB')
    if n == 'delhi_night': W0, H0 = im.size; cw = int(H0 * .4218 * 16 / 9); cx = int(W0 * .517); im = im.crop((cx - cw // 2, 0, cx + cw // 2, int(H0 * .4218)))
    if n == 'nirmal2007': im = im.crop((0, 0, im.width, int(im.height * .975)))
    im.thumbnail((2560, 2560), Image.LANCZOS); im.save(f'{M}/{n}.jpg', quality=90)
    if n in ('ph1958', 'northblock', 'sc_model1954'):
        printgrade(im).save(f'{M}/{n}_p.jpg', quality=90)
    print(n, im.size)
# small archive photos for full-frame use: framed copy is drawn by print(); a 'c' copy = natural (B&W) image for still()
Image.open(f'{M}/ph1958.jpg').save(f'{M}/ph1958_c.jpg')
# documents: Lok Sabha debate 27 Aug 2010 page 1 at 220 dpi
pg = f'{D}/deb2010_220-01.png'
if not os.path.exists(pg): subprocess.run(['pdftoppm', '-r', '220', '-f', '1', '-l', '1', '-png', f'{D}/eparlib.nic.in.736529.pdf', f'{D}/deb2010_220'], check=True)
p = Image.open(pg).convert('RGB'); W0, H0 = p.size; print('page', p.size)
s = W0 / 1240   # coordinates measured on the 150-dpi render (1240 px wide)
p.crop((int(60 * s), int(1180 * s), int(1180 * s), int(1293 * s))).save(f'{M}/deb_motion.jpg', quality=92)
p.crop((int(60 * s), int(1352 * s), int(1180 * s), int(1476 * s))).save(f'{M}/deb_dubey.jpg', quality=92)
print('docs ok')
# fallbacks for assets not (yet) downloaded: copy a real stand-in under the slot name and record which picture it really is,
# so every on-screen tag names the actual picture
import json, shutil
FB = {'nhome': 'npb_ext', 'nclinic': 'npb_ext', 'ls_chamber_wide': 'ls_chamber2', 'nirmal2007': 'kol_courtyard', 'school': 'raisina2008', 'sc_building': 'sc_model1954'}
idx = {}
for n in MAP:
    if os.path.exists(f'{A}/{MAP[n]}.jpg'): idx[n] = n
    elif n in FB: shutil.copy(f'{M}/{FB[n]}.jpg', f'{M}/{n}.jpg'); idx[n] = FB[n]; print('fallback', n, '->', FB[n])
for n in ('ph1958_c', 'deb_motion', 'deb_dubey', 'ph1958_p', 'northblock_p', 'sc_model1954_p'): idx[n] = n
json.dump(idx, open(f'{M}/index.json', 'w'), indent=0)
