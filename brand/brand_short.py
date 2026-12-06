"""Next Week channel branding for vertical Shorts (any style, applied after the final render).

  python3 brand/brand_short.py in.mp4 out.mp4 "Video title"

Adds (1) a 1.2 s title card in the channel colours (black + purple #AB6FB5): the logo pops in, a purple ring
draws round it, the title appears with a purple underline; (2) a small logo bug top-left for the whole Short; and
(3) the Next Week colour grade (brand/grade.txt: purple-leaning shadows, a touch more contrast) over the whole video.
Kept to 1.2 s on purpose: Shorts lose viewers in the first second, so the card must be quick.
Needs Pillow + numpy + ffmpeg. Files next to this script: logo.png, Inter-Black.otf.
"""
import math, subprocess, sys, textwrap
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
src, out, title = sys.argv[1], sys.argv[2], sys.argv[3]
W, H, FPS, DUR = 1080, 1920, 30, 1.2
PURPLE = (171, 111, 181)
probe = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', src], capture_output=True, text=True, check=True).stdout.strip().split(',')
W, H = int(probe[0]), int(probe[1]); num, den = map(int, probe[2].split('/')); FPS = round(num / den)
logo = Image.open(HERE / 'logo.png').convert('RGBA')
font = ImageFont.truetype(str(HERE / 'Inter-Black.otf'), int(W * 0.068))
lines = textwrap.wrap(title.replace(' #shorts', '').upper(), 18)[:3]

def eob(t):
    c1 = 1.70158; c3 = c1 + 1; return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2
def frame(t):
    im = Image.new('RGB', (W, H), (8, 7, 8)); d = ImageDraw.Draw(im)
    cx, cy, r = W // 2, int(H * 0.36), int(W * 0.27)
    p = min(1, t / 0.35); s = max(0.01, eob(p)) if t > 0 else 0.01
    sz = max(2, int(2 * r * s)); lg = logo.resize((sz, sz), Image.LANCZOS)
    im.paste(lg, (cx - sz // 2, cy - sz // 2), lg)
    q = min(1, max(0, (t - 0.3) / 0.45))                                        # purple ring draws round
    if q > 0: d.arc((cx - r - 30, cy - r - 30, cx + r + 30, cy + r + 30), -120, -120 + 370 * q, fill=PURPLE, width=int(W * 0.011))
    a = min(1, max(0, (t - 0.45) / 0.3))                                         # title fades/slides in
    y = int(H * 0.60 + (1 - a) * 40)
    for ln in lines:
        w = d.textlength(ln, font=font); col = tuple(int(c * a + 8 * (1 - a)) for c in (255, 255, 255))
        d.text((cx - w / 2, y), ln, font=font, fill=col); y += int(font.size * 1.15)
    u = min(1, max(0, (t - 0.75) / 0.3))
    if u > 0: wmax = max(d.textlength(l, font=font) for l in lines); d.line((cx - wmax / 2, y + 14, cx - wmax / 2 + wmax * u, y + 14), fill=PURPLE, width=int(W * 0.009))
    return im

tmp = Path(out).with_suffix('.intro.mp4')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', str(DUR), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
                       '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', str(tmp)], stdin=subprocess.PIPE)
for i in range(int(DUR * FPS)): ff.stdin.write(np.asarray(frame(i / FPS)).tobytes())
ff.stdin.close(); ff.wait()
# a sting under the card: soft purple-ish chord swell made with ffmpeg sine sources, then join + logo bug on the Short
bug = int(W * 0.11)
GRADE = (HERE / 'grade.txt').read_text().strip()
fc = (f"[0:v]setsar=1[iv];[1:v]setsar=1[sv];[2:v]scale={bug}:{bug},format=rgba,colorchannelmixer=aa=0.82[lg];"
      f"[sv][lg]overlay=x={int(W*0.05)}:y={int(H*0.075)}[svb];"
      f"[0:a]aresample=48000,aformat=channel_layouts=stereo[ia];[1:a]aresample=48000,aformat=channel_layouts=stereo[sa];"
      f"[iv][ia][svb][sa]concat=n=2:v=1:a=1[vc][a0];[vc]{GRADE}[v];"
      f"sine=f=110:d=1.2,volume=0.25[s1];sine=f=164.8:d=1.2,volume=0.12[s2];sine=f=261.6:d=1.2,volume=0.08[s3];"
      f"[s1][s2][s3]amix=inputs=3,afade=t=in:d=0.04,afade=t=out:st=0.3:d=0.9,aresample=48000,aformat=channel_layouts=stereo[st];"
      f"[a0][st]amix=inputs=2:duration=first:normalize=0[a]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-i', src, '-i', str(HERE / 'logo.png'), '-filter_complex', fc,
                '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
tmp.unlink(missing_ok=True)
print(out)
