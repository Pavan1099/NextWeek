# Next Week — channel branding rules (apply to EVERY video on the channel)

Colours: black `#000000` / near-black `#0D0C0B` and Next Week purple `#AB6FB5` (light `#D3A6DC`, dark `#7E4D88`).
Logo: `brand/logo.png` (round, transparent corners). Never recolour, stretch or redraw the logo.

## Brand colours ON PURPOSE, in most of the frame (the main rule)
Pavan's "colour grading" means: the logo's colours are used consciously across the design, not just a filter.
- Backgrounds lean black / near-black (`#0C0B0D`) or lavender-white paper (`#EFEBF1`); dark purple (`#4A2F55`) for big objects (folders, panels, shields).
- Accent colour = brand purple (`#9A5AA8` on light backgrounds for contrast, `#AB6FB5` on dark). Marks, circles, arrows, stamps,
  key numbers, highlighted words, stickies (lavender `#D9B8E0`) and chart fills use the purple family.
- Captions: the highlighted (keyword) word is light purple `#D3A6DC`, never yellow.
- Other colours only where they carry meaning that purple can't (a map, an x-ray view, skin, a real flag/document) — and never party colours.
- Long-form Raw Desk already does all of this (its palette IS the brand). Shorts styles: after `new_video.sh`, change the project's
  palette before writing shots: caption highlight colour → `#D3A6DC`; labels/pills/tags/bursts/impact text → brand purple;
  room/backgrounds → black or lavender-white or dark purple where it doesn't break the style's meaning (keep x-ray cyan for x-ray views,
  danger can stay red). Check the contact sheet: purple + black should be the dominant accents in most frames.

## Every video opens with a Next Week title card
- **Long-form (16:9, Raw Desk style):** ~4 s card built into the engine: `K.intro(lt, title)` — logo stamps in on black, purple
  marker ring, short sting, episode title typed with a purple underline. Plays once, at the start of Part 1 (script.json `"lead": 4.4`).
- **Shorts (9:16, any style):** 1.2 s card added after the final render with `python3 brand/brand_short.py in.mp4 out.mp4 "title"`
  (kept short because Shorts lose viewers in the first second).

## Finishing grade (every video, on top of the brand colours)
A light finishing grade is one ffmpeg filter, kept in `brand/grade.txt` (purple-leaning shadows, slightly warm highlights,
+7% contrast, -6% saturation). Apply it exactly once, as the last picture step:
- Shorts: `brand_short.py` applies it.
- Long-form: Step 5 of longform/PLAYBOOK.md applies it in the final encode of the joined video (the parts stay ungraded).

## Everywhere else
- A small logo bug on screen for the whole video: top-right on long-form (main.js), top-left on Shorts (brand_short.py).
- Long-form: chapter cards carry the logo + a purple underline; subtitle highlight words are light purple.
- Purple is used through the content as well (see the main rule above); only meaning-carrying colours (x-ray cyan, danger red) stay.
- QA: graded look present (shadows lean purple, paper/skin still natural); look at the first 2 s and one mid frame of every video before publishing: card present, logo crisp and round, title spelled right.
