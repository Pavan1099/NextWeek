"""Next Week YouTube thumbnail v2: the "big channel" look (1280x720 JPEG, < 2 MB) for long-form videos.

  python3 brand/thumbnail.py frame.jpg out.jpg --text "543 →|824" --hi 824 --tag "WHO ASKED?" \
      --crop 330,170,1590,900 --circle 960,690,150 [--layout right|left] [--no-arrow]

What makes big-channel thumbnails work, and what this does:
  1. ONE huge subject   --crop cuts the key visual out of a 1920x1080 frame (coords in frame pixels) and blows it up as a
                        "sticker" (thick white border, tilt, hard shadow) filling ~55% of the frame. Never the whole frame.
  2. 2-4 words, giant   --text is the hook ('|' breaks the line) (Inter Black ~190 px, white, thick black outline, hard shadow); --hi words turn
                        yellow. Don't repeat the title: the thumbnail and title should say different things.
  3. A twist badge      --tag: a tilted hot-pink box (1-3 words: "WHO ASKED?", "NOBODY NOTICED", "IT'S BACK").
  4. Point at it        --circle cx,cy,r (frame pixels): a glowing yellow ring around the detail that matters, plus a fat
                        yellow arrow from the text to it (--no-arrow to skip).
  5. Pop + depth        saturated purple→pink burst with rays behind the subject, dark vignette edges, small logo.
Rules (BRAND.md): no real faces, no party names/symbols/colours, nothing the video doesn't say. Needs Pillow.
"""
import argparse, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance

HERE = Path(__file__).parent
W, H = 1280, 720
DESK, PURPLE, PINK, YELLOW, INK, WHITE = (22, 10, 34), (142, 63, 214), (255, 62, 165), (255, 214, 10), (8, 6, 10), (255, 255, 255)
FONT = str(HERE / 'Inter-Black.otf')
font = lambda s: ImageFont.truetype(FONT, s)


def background(cx, cy):
    im = Image.new('RGB', (W, H), DESK)
    # radial burst: pink core -> vivid purple -> deep purple
    g = Image.new('L', (W, H), 0); d = ImageDraw.Draw(g)
    for r in range(900, 0, -6):
        d.ellipse((cx - r, cy - r * 0.8, cx + r, cy + r * 0.8), fill=int(255 * (1 - r / 900) ** 0.9))
    g = g.filter(ImageFilter.GaussianBlur(20))
    mid = Image.new('RGB', (W, H), PURPLE); core = Image.new('RGB', (W, H), PINK)
    im = Image.composite(mid, im, g.point(lambda v: min(255, int(v * 1.9))))
    im = Image.composite(core, im, g.point(lambda v: max(0, int((v - 150) * 2.0))))
    # sun rays
    rays = Image.new('RGBA', (W, H), (0, 0, 0, 0)); rd = ImageDraw.Draw(rays)
    for i in range(18):
        a0, a1 = i * math.tau / 18, i * math.tau / 18 + math.tau / 36
        rd.polygon([(cx, cy), (cx + 1600 * math.cos(a0), cy + 1600 * math.sin(a0)), (cx + 1600 * math.cos(a1), cy + 1600 * math.sin(a1))], fill=(255, 255, 255, 26))
    im = im.convert('RGBA'); im.alpha_composite(rays)
    # vignette
    v = Image.new('L', (W, H), 0); vd = ImageDraw.Draw(v); vd.ellipse((-260, -200, W + 260, H + 200), fill=255)
    v = v.filter(ImageFilter.GaussianBlur(120))
    dark = Image.new('RGBA', (W, H), (10, 4, 16, 255)); im = Image.composite(im, dark, v)
    return im


def sticker(img, border=14, radius=26):
    w, h = img.size
    mask = Image.new('L', (w, h), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius, fill=255)
    out = Image.new('RGBA', (w + 2 * border, h + 2 * border), (0, 0, 0, 0))
    ImageDraw.Draw(out).rounded_rectangle((0, 0, out.width - 1, out.height - 1), radius + border, fill=WHITE + (255,))
    out.paste(img, (border, border), mask)
    return out


def outlined(im, xy, txt, f, fill, stroke, shadow=10, anchor='la'):
    d = ImageDraw.Draw(im)
    d.text((xy[0] + shadow, xy[1] + shadow), txt, font=f, fill=INK, stroke_width=stroke, stroke_fill=INK, anchor=anchor)
    d.text(xy, txt, font=f, fill=fill, stroke_width=stroke, stroke_fill=INK, anchor=anchor)


def fat_arrow(im, p0, p1, bend=0.25, w=34):
    """a chunky curved yellow arrow with black outline, p0 -> p1"""
    (x0, y0), (x1, y1) = p0, p1
    mx, my = (x0 + x1) / 2 - (y1 - y0) * bend, (y0 + y1) / 2 + (x1 - x0) * bend
    pts = [((1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1) for t in [i / 30 for i in range(31)]]
    end = pts[-5]; a = math.atan2(y1 - end[1], x1 - end[0]); L = w * 2.2
    head = [(x1 + math.cos(a) * w * 0.4, y1 + math.sin(a) * w * 0.4), (x1 - math.cos(a - 0.6) * L, y1 - math.sin(a - 0.6) * L), (x1 - math.cos(a + 0.6) * L, y1 - math.sin(a + 0.6) * L)]
    shaft = pts[:-3]
    d = ImageDraw.Draw(im)
    for col, ww, off in ((INK, w + 16, 8), (INK, w + 16, 0), (YELLOW, w, 0)):
        sp = [(x + off, y + off) for x, y in shaft]; hp = [(x + off, y + off) for x, y in head]
        d.line(sp, fill=col, width=ww, joint='curve')
        for x, y in (sp[0],): d.ellipse((x - ww / 2, y - ww / 2, x + ww / 2, y + ww / 2), fill=col)
        if col == YELLOW: d.polygon(hp, fill=YELLOW, outline=INK, width=6)
        else: d.polygon(hp, fill=INK, outline=INK, width=16)


def make(a):
    fr = Image.open(a.frame).convert('RGB')
    fr = ImageEnhance.Color(fr).enhance(1.25); fr = ImageEnhance.Contrast(fr).enhance(1.08)
    x0, y0, x1, y1 = map(int, a.crop.split(','))
    hero = fr.crop((x0, y0, x1, y1))
    right = a.layout == 'right'
    target_h = 560; s = target_h / hero.height
    if hero.width * s > a.hero_w: s = a.hero_w / hero.width
    hero = hero.resize((round(hero.width * s), round(hero.height * s)), Image.LANCZOS)
    hcx = W - hero.width // 2 - 20 if right else hero.width // 2 + 20
    hcy = H // 2 + 30
    im = background(hcx, hcy)
    st = sticker(hero); rot = -3 if right else 3
    shadow = Image.new('RGBA', st.size, (0, 0, 0, 0)); ImageDraw.Draw(shadow).rounded_rectangle((0, 0, st.width - 1, st.height - 1), 40, fill=(0, 0, 0, 170))
    shadow = shadow.rotate(rot, expand=True, resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(14))
    stR = st.rotate(rot, expand=True, resample=Image.BICUBIC)
    sx, sy = hcx - stR.width // 2, hcy - stR.height // 2
    im.alpha_composite(shadow, (sx + 16, sy + 22)); im.alpha_composite(stR, (sx, sy))
    # map a frame point -> thumbnail point (through crop, scale, border, rotation about sticker centre)
    def mp(px, py):
        u, v = (px - x0) * s + 14 - st.width / 2, (py - y0) * s + 14 - st.height / 2
        r = math.radians(-rot)
        return hcx + u * math.cos(r) - v * math.sin(r), hcy + u * math.sin(r) + v * math.cos(r)
    target = None
    if a.circle:
        cx, cy, cr = map(float, a.circle.split(',')); (tx, ty), rr = mp(cx, cy), cr * s
        ring = Image.new('RGBA', (W, H), (0, 0, 0, 0)); rd = ImageDraw.Draw(ring)
        rd.ellipse((tx - rr * 1.25, ty - rr, tx + rr * 1.25, ty + rr), outline=YELLOW + (255,), width=26)
        im.alpha_composite(ring.filter(ImageFilter.GaussianBlur(10)))
        d = ImageDraw.Draw(im)
        d.ellipse((tx - rr * 1.25 - 6, ty - rr - 6, tx + rr * 1.25 + 6, ty + rr + 6), outline=INK, width=8)
        d.ellipse((tx - rr * 1.25, ty - rr, tx + rr * 1.25, ty + rr), outline=YELLOW, width=12)
        target = (tx - rr * 1.3 if right else tx + rr * 1.3, ty)
    # text block on the free side
    hi = set(w.upper() for w in (a.hi or '').split())   # text is drawn exactly as written: write it in CAPS yourself ("+281 MPs")
    lines = [l.strip() for l in a.text.split('|')]   # '|' = line break (2 lines max reads best)
    free = W - (st.width - 40) - 40
    size = 240
    while size > 80 and max(font(size).getlength(l) for l in lines) > free - 40: size -= 6
    f = font(size); lh = int(size * 1.02)
    lh_est = lambda ls, tag: lh * len(ls) + (130 if tag else 0)
    tx0 = 40 if right else W - 40
    top = max(40, (H - lh_est(lines, a.tag)) // 2 - 40)
    y = top
    for ln in lines:
        x = tx0 if right else tx0 - f.getlength(ln)
        for wd in ln.split():
            col = YELLOW if wd.upper().strip('?!.,') in hi else WHITE
            outlined(im, (x, y), wd, f, col, stroke=max(8, size // 15), shadow=max(6, size // 20))
            x += f.getlength(wd + ' ')
        y += lh
    text_bottom = y
    if a.tag:
        tf = font(76)
        while tf.size > 40 and tf.getlength(a.tag.upper()) > free - 90: tf = font(tf.size - 4)
        tw, th = int(tf.getlength(a.tag.upper())) + 56, tf.size + 40
        box = Image.new('RGBA', (tw + 12, th + 12), (0, 0, 0, 0)); bd = ImageDraw.Draw(box)
        bd.rectangle((10, 10, tw + 10, th + 10), fill=INK); bd.rectangle((0, 0, tw, th), fill=PINK, outline=INK, width=6)
        bd.text((tw / 2, th / 2 + 2), a.tag.upper(), font=tf, fill=WHITE, anchor='mm', stroke_width=3, stroke_fill=INK)
        box = box.rotate(4 if right else -4, expand=True, resample=Image.BICUBIC)
        bx = 50 if right else W - 50 - box.width
        im.alpha_composite(box, (int(bx), int(text_bottom + 20)))
        text_bottom += 20 + box.height
    if target and not a.no_arrow:
        # a short punchy arrow that stays on the subject (never crosses the text or the tag)
        tx_, ty_ = target; dx = -1 if right else 1
        start = (tx_ + dx * 230, min(H - 50, ty_ + 120)) if ty_ < H - 220 else (tx_ + dx * 190, ty_ - 170)
        fat_arrow(im, start, target, bend=-0.35 * dx, w=30)
    lg = Image.open(HERE / 'logo.png').convert('RGBA').resize((92, 92), Image.LANCZOS)
    # logo in the bottom corner on the subject side, so it never collides with a low twist badge under big text
    im.alpha_composite(lg, (W - 116, H - 116) if right else (24, H - 116))
    out = im.convert('RGB'); q = 92
    while True:
        out.save(a.out, 'JPEG', quality=q, optimize=True, progressive=True)
        if Path(a.out).stat().st_size < 1_900_000 or q <= 60: break
        q -= 8
    # phone-size preview next to it (how most viewers first see it)
    out.resize((320, 180), Image.LANCZOS).save(str(Path(a.out).with_suffix('')) + '_phone.png')
    print(f'{a.out}: {W}x{H}, {Path(a.out).stat().st_size // 1024} KB (+ _phone.png preview)')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('frame'); p.add_argument('out')
    p.add_argument('--text', required=True); p.add_argument('--hi', default='')
    p.add_argument('--tag', default=''); p.add_argument('--crop', required=True)
    p.add_argument('--circle', default=''); p.add_argument('--layout', default='right', choices=['right', 'left'])
    p.add_argument('--no-arrow', action='store_true')
    p.add_argument('--hero-w', type=int, default=700, help='max width of the subject sticker (px)')
    make(p.parse_args())
