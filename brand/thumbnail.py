"""Next Week YouTube thumbnail (1280x720 JPEG, < 2 MB) for long-form videos.

  python3 brand/thumbnail.py frame.jpg out.jpg "BIG HOOK" "small line"

frame.jpg  a 1920x1080 frame from the finished video (the subtitle strip is cropped off automatically) (pick the strongest visual: a chart, a hemicycle, a stamp).
BIG HOOK   2-12 characters, the number or word that sells the video ("+281 MPs", "₹2 LAKH CR", "DEFEATED").
small line 1-4 words, the question or twist ("WHO ASKED?"). Never a party name, never a claim the video doesn't make.

Layout (brand rules, BRAND.md): deep-purple desk with purple/pink glows; the frame pinned on the right like a photo
(white border, slight tilt, shadow); the hook in sunshine yellow with a thick ink outline on the left, the small line
in white with a hot-pink marker underline; the round logo top-left. No faces, no party colours.
Needs Pillow; fonts and logo sit next to this script.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).parent
W, H = 1280, 720
DESK, PURPLE, PINK, YELLOW, INK = (22, 10, 34), (142, 63, 214), (255, 62, 165), (255, 214, 10), (13, 12, 11)
FONT = str(HERE / 'Inter-Black.otf')


def glow(im, cx, cy, r, color, alpha):
    g = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(g)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=color + (alpha,))
    im.alpha_composite(g.filter(ImageFilter.GaussianBlur(r * 0.45)))


def fit_font(text, max_w, start, stroke_frac=0.0):
    size = start
    while size > 30:
        f = ImageFont.truetype(FONT, size)
        if f.getlength(text) + 2 * int(size * stroke_frac) <= max_w: return f
        size -= 4
    return ImageFont.truetype(FONT, size)


def make(frame_path, out_path, big, small):
    im = Image.new('RGBA', (W, H), DESK + (255,))
    glow(im, 180, 120, 420, PURPLE, 170); glow(im, 1150, 680, 380, PINK, 110); glow(im, 820, 300, 300, PURPLE, 90)
    # the frame, pinned like a photo on the right
    fr = Image.open(frame_path).convert('RGB')
    if fr.size == (1920, 1080): fr = fr.crop((125, 0, 1795, 940))   # drop the subtitle strip (y 965+), keep 16:9
    fw = 720; fh = round(fw * fr.height / fr.width)
    fr = fr.resize((fw, fh), Image.LANCZOS)
    card = Image.new('RGBA', (fw + 24, fh + 24), (255, 255, 255, 255)); card.paste(fr, (12, 12))
    shadow = Image.new('RGBA', card.size, (0, 0, 0, 150)).rotate(-4, expand=True, resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(10))
    card = card.rotate(-4, expand=True, resample=Image.BICUBIC)
    x, y = W - card.width + 80, (H - card.height) // 2 + 20
    im.alpha_composite(shadow, (x + 14, y + 18)); im.alpha_composite(card, (x, y))
    # pink tape on the photo
    tape = Image.new('RGBA', (170, 44), PINK + (190,)).rotate(-12, expand=True, resample=Image.BICUBIC)
    im.alpha_composite(tape, (x + card.width // 2 - 85, y - 20))
    # left text panel: a soft dark band so text stays readable over anything
    band = Image.new('RGBA', (W, H), (0, 0, 0, 0)); bd = ImageDraw.Draw(band)
    bd.rectangle((0, 0, 540, H), fill=DESK + (200,)); im.alpha_composite(band.filter(ImageFilter.GaussianBlur(30)))
    d = ImageDraw.Draw(im)
    # hook: yellow, thick ink outline
    fb = fit_font(big, 640, 190, 0.07); sw = max(6, int(fb.size * 0.07))
    bb = d.textbbox((0, 0), big, font=fb, stroke_width=sw)
    by = 330 - (bb[3] - bb[1]) // 2 - bb[1]
    d.text((48 + 6, by + 10), big, font=fb, fill=(0, 0, 0), stroke_width=sw, stroke_fill=(0, 0, 0))
    d.text((48, by), big, font=fb, fill=YELLOW, stroke_width=sw, stroke_fill=INK)
    # small line + pink marker underline
    fs = fit_font(small, 620, 104)
    sb = d.textbbox((0, 0), small, font=fs)
    sy = by + bb[3] + 26
    d.text((54, sy), small, font=fs, fill=(255, 255, 255), stroke_width=4, stroke_fill=INK)
    uy = sy + sb[3] + 16; uw = min(620, sb[2] + 10)
    d.line([(54, uy), (54 + uw * 0.5, uy + 6), (54 + uw, uy - 4)], fill=PINK, width=16, joint='curve')
    # logo with a yellow ring, top-left
    lg = Image.open(HERE / 'logo.png').convert('RGBA').resize((118, 118), Image.LANCZOS)
    im.alpha_composite(lg, (44, 40)); d.arc((36, 32, 170, 166), -110, 230, fill=YELLOW, width=6)
    out = im.convert('RGB')
    q = 92
    while True:
        out.save(out_path, 'JPEG', quality=q, optimize=True, progressive=True)
        if Path(out_path).stat().st_size < 1_900_000 or q <= 60: break
        q -= 8
    print(f'{out_path}: {W}x{H}, {Path(out_path).stat().st_size // 1024} KB')


if __name__ == '__main__':
    if len(sys.argv) != 5: sys.exit(__doc__)
    make(*sys.argv[1:])
