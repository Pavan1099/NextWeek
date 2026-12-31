import sys, glob, os
from PIL import Image, ImageDraw
fs = sys.argv[2:]; out = sys.argv[1]; cols = 3; w = 640; h = 360
ims = [Image.open(f).convert('RGB').resize((w, h)) for f in fs]
S = Image.new('RGB', (cols * w, ((len(ims) + cols - 1) // cols) * (h + 22)), 'black'); d = ImageDraw.Draw(S)
for i, im in enumerate(ims):
    x, y = (i % cols) * w, (i // cols) * (h + 22); S.paste(im, (x, y + 22)); d.text((x + 6, y + 4), os.path.basename(fs[i]), fill='yellow')
S.save(out, quality=85)
