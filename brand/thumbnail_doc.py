"""Next Week long-form thumbnail v3: the documentary-opinion look (1280x720 JPEG), modelled on ThePrint's
Cut The Clutter / National Interest layout and adapted for a channel with no on-screen host.

  python3 brand/thumbnail_doc.py out.jpg --bg story.jpg --bg-crop 0,90,1920,990 \
      --subject face.jpg --subject-crop 290,120,610,560 \
      --headline "SIGN IT.|SHOW US FIRST." --hi "SHOW US" [--tag "NEXT WEEK · OPINION"] [--split 0.58]

Layout (fixed for every video, so viewers recognise the channel before they read):
  - BACKGROUND  --bg: the story picture (place, event, document), full bleed, natural colour, a soft dark
                gradient bottom-left so the headline reads. --bg-crop x0,y0,x1,y1 in source pixels.
  - SUBJECT     --subject: the main person of the story, LARGE, in a right-hand panel with a diagonal edge and a
                thin purple rule (the panel takes the place of ThePrint's host). Neutral, honest expression from
                licensed footage; never mocking. --subject-crop x0,y0,x1,y1 (aim for head + shoulders).
                A transparent PNG cut-out also works (it is laid over the background instead of panelled).
  - HEADLINE    --headline: 3-5 words that STATE OUR VERDICT ('|' = new line, max 2 lines), Oswald Bold caps on
                deep-purple bars, lower-left; --hi words turn sunshine yellow. Never repeats the title word for word.
  - SERIES TAG  --tag: small hot-pink strip under the headline (default "NEXT WEEK · OPINION").
  - LOGO        top-left. The bottom-right corner stays clear: YouTube puts the video length there.
No sunburst, rings or arrows (those stay for Shorts). No party names, symbols or colours. Needs Pillow.
Also writes <out>_phone.png (320x180), the size most viewers see: check it reads.
"""
import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance

HERE = Path(__file__).parent
W, H = 1280, 720
BAR, PURPLE, PINK, YELLOW, WHITE = (22, 10, 34), (142, 63, 214), (255, 62, 165), (255, 214, 10), (255, 255, 255)


def oswald(size, weight=700):
    f = ImageFont.truetype(str(HERE / 'Oswald.ttf'), size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:
        pass
    return f


def cover(img, w, h):
    """Scale + centre-crop img to exactly w x h."""
    s = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    x, y = (img.width - w) // 2, (img.height - h) // 2
    return img.crop((x, y, x + w, y + h))


def load(path, crop):
    im = Image.open(path)
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') and path.lower().endswith('.png') else 'RGB')
    if crop:
        im = im.crop(tuple(int(v) for v in crop.split(',')))
    return im


def build(a):
    # background: story picture, natural colour, gentle lift
    bg = cover(load(a.bg, a.bg_crop).convert('RGB'), W, H)
    bg = ImageEnhance.Contrast(bg).enhance(1.05)
    im = bg.convert('RGBA')
    # dark gradient bottom-left for the headline
    g = Image.new('L', (W, H), 0); gd = ImageDraw.Draw(g)
    for y in range(H):
        gd.line([(0, y), (W, y)], fill=int(200 * max(0, (y - H * 0.35) / (H * 0.65)) ** 1.4))
    im = Image.composite(Image.new('RGBA', (W, H), (10, 4, 16, 255)), im, g)

    # subject panel with a diagonal left edge
    sx_top, sx_bot = int(W * a.split) + 60, int(W * a.split) - 40
    sub = load(a.subject, a.subject_crop)
    if sub.mode == 'RGBA':  # cut-out: lay it over, right-aligned, bottom-anchored
        s = (H * 0.98) / sub.height
        sub = sub.resize((round(sub.width * s), round(sub.height * s)), Image.LANCZOS)
        sh = Image.new('RGBA', sub.size, (0, 0, 0, 0)); sh.putalpha(sub.getchannel('A').filter(ImageFilter.GaussianBlur(14)).point(lambda v: v * 0.6))
        im.alpha_composite(sh, (W - sub.width + 10, H - sub.height + 14)); im.alpha_composite(sub, (W - sub.width + 20, H - sub.height))
    else:
        pw = W - sx_bot
        panel = cover(sub.convert('RGB'), pw, H)
        panel = ImageEnhance.Contrast(panel).enhance(1.04)
        mask = Image.new('L', (pw, H), 0)
        ImageDraw.Draw(mask).polygon([(sx_top - sx_bot, 0), (pw, 0), (pw, H), (0, H)], fill=255)
        # soft shadow along the edge
        shadow = Image.new('L', (W, H), 0); ImageDraw.Draw(shadow).polygon([(sx_top - 18, 0), (W, 0), (W, H), (sx_bot - 18, H)], fill=150)
        im = Image.composite(Image.new('RGBA', (W, H), (0, 0, 0, 255)), im, shadow.filter(ImageFilter.GaussianBlur(16)))
        im.paste(panel, (sx_bot, 0), mask)
        d = ImageDraw.Draw(im)
        d.line([(sx_top, -4), (sx_bot, H + 4)], fill=PURPLE, width=10)

    d = ImageDraw.Draw(im)
    # headline bars, lower-left
    lines = [l.strip() for l in a.headline.split('|')][:2]
    hi = {w.upper() for w in (a.hi or '').split()}
    size = a.size
    f = oswald(size, 700)
    maxw = int(W * a.split) + 40  # bars may run a little into the panel, like ThePrint
    while max(d.textlength(l, font=f) for l in lines) + 56 > maxw and size > 60:
        size -= 4; f = oswald(size, 700)
    pad_x, lh = 26, int(size * 1.18)
    tag_h = 58
    y0 = H - 64 - tag_h - 10 - lh * len(lines)
    x0 = 38
    for i, line in enumerate(lines):
        y = y0 + i * lh
        tw = d.textlength(line, font=f)
        d.rectangle([x0, y, x0 + tw + 2 * pad_x, y + lh - 8], fill=BAR + (235,))
        x = x0 + pad_x
        for word in line.split(' '):
            col = YELLOW if word.upper().strip('.,!?:') in hi or word.upper() in hi else WHITE
            d.text((x, y + (lh - 8) / 2), word, font=f, fill=col, anchor='lm')
            x += d.textlength(word + ' ', font=f)
    # series tag
    if a.tag:
        ft = oswald(36, 600)
        ty = y0 + lh * len(lines) + 4
        tw = d.textlength(a.tag, font=ft)
        d.rectangle([x0, ty, x0 + tw + 36, ty + tag_h - 8], fill=PINK)
        d.text((x0 + 18, ty + (tag_h - 8) / 2), a.tag, font=ft, fill=WHITE, anchor='lm')
    # logo top-left
    logo = Image.open(HERE / 'logo.png').convert('RGBA').resize((118, 118), Image.LANCZOS)
    ring = Image.new('RGBA', (130, 130), (0, 0, 0, 0)); ImageDraw.Draw(ring).ellipse((0, 0, 129, 129), fill=(255, 255, 255, 235))
    im.alpha_composite(ring, (26, 24)); im.alpha_composite(logo, (32, 30))

    out = im.convert('RGB')
    out.save(a.out, quality=92)
    out.resize((320, 180), Image.LANCZOS).save(str(Path(a.out).with_suffix('')) + '_phone.png')


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('out')
    p.add_argument('--bg', required=True); p.add_argument('--bg-crop')
    p.add_argument('--subject', required=True); p.add_argument('--subject-crop')
    p.add_argument('--headline', required=True); p.add_argument('--hi', default='')
    p.add_argument('--tag', default='NEXT WEEK · OPINION')
    p.add_argument('--split', type=float, default=0.58, help='where the subject panel starts (fraction of width)')
    p.add_argument('--size', type=int, default=104)
    build(p.parse_args())
