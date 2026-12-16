import sys, json, urllib.request, os
from PIL import Image, ImageDraw
ident = sys.argv[1]; out = sys.argv[2]
d = json.load(urllib.request.urlopen(f"https://archive.org/metadata/{ident}"))
th = sorted(f['name'] for f in d['files'] if '.thumbs/' in f['name'])
print(len(th))
cols = 10; tw, thh = 192, 108; rows = (len(th) + cols - 1) // cols
S = Image.new('RGB', (cols * tw, rows * (thh + 14)), 'black'); dr = ImageDraw.Draw(S)
for i, n in enumerate(th):
    p = f"/tmp/gl/{os.path.basename(n)}"
    if not os.path.exists(p): urllib.request.urlretrieve(f"https://archive.org/download/{ident}/{urllib.request.quote(n)}", p)
    im = Image.open(p).convert('RGB').resize((tw, thh)); x, y = (i % cols) * tw, (i // cols) * (thh + 14)
    S.paste(im, (x, y + 14)); dr.text((x + 2, y), n.split('_')[-1][:-4], fill=(255, 220, 0))
S.save(out, quality=85)
