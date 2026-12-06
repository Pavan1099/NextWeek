# Next Week — channel branding rules (apply to EVERY video on the channel)

Colours: black `#000000` / near-black `#0D0C0B` and Next Week purple `#AB6FB5` (light `#D3A6DC`, dark `#7E4D88`).
Logo: `brand/logo.png` (round, transparent corners). Never recolour, stretch or redraw the logo.

## Colourful, vibrant, brand-led (the main rule)
Every video is colourful and vibrant, with the logo's purple leading and black/deep purple as the base.
- **Lead:** vivid brand purple `#8E3FD6` (and logo purple `#AB6FB5`) for the main marks, key numbers, primary bars/charts.
- **Bright supporting pops:** hot pink `#FF3EA5`, sunshine yellow `#FFD60A`, cyan `#22D3EE`, coral `#FF5A5F`, lilac `#C9A2F2`
  — stamps, second bars, sticky notes, folders, pie slices, highlights, underlines. Several colours on screen at once is good.
- **Base:** deep purple `#160A22` with purple/pink glows (never flat dead black), and pastel "paper" that changes tint per scene
  (lavender `#F3E8FF`, butter `#FFF6D6`, pink `#FFE6F3`, sky `#E2FAFF`, peach `#FFE9E6`, white `#FBF8FF`).
- **Captions:** highlighted keyword in sunshine yellow `#FFD60A` (long-form strip is deep purple; Shorts keep their outline style).
- **Never** use a colour to stand for a political party (don't colour a party's side saffron/green/blue, no party symbols).
- Long-form Raw Desk already does all this (its palette IS the rule). Shorts styles: after `new_video.sh`, recolour the project's
  palette before writing shots: caption highlight → `#FFD60A` (or pink `#FF3EA5`), labels/pills/tags/bursts → brand purple + the pops,
  backgrounds → deep purple with glows or pastel rooms where the style allows (keep x-ray cyan for x-ray views and danger red for danger).
  Check the contact sheet: bright, saturated, purple clearly the lead colour in most frames.

## Every video opens with a Next Week title card
- **Long-form (16:9, Raw Desk style):** ~4 s card built into the engine: `K.intro(lt, title)` — logo stamps in on black, purple
  marker ring, short sting, episode title typed with a purple underline. Plays once, at the start of Part 1 (script.json `"lead": 4.4`).
- **Shorts (9:16, any style):** 1.2 s card added after the final render with `python3 brand/brand_short.py in.mp4 out.mp4 "title"`
  (kept short because Shorts lose viewers in the first second).

## Finishing grade (every video, on top of the brand colours)
A light finishing grade is one ffmpeg filter, kept in `brand/grade.txt` (vibrance +15%, contrast +5%, saturation +6%: makes colours pop). Apply it exactly once, as the last picture step:
- Shorts: `brand_short.py` applies it.
- Long-form: Step 5 of longform/PLAYBOOK.md applies it in the final encode of the joined video (the parts stay ungraded).

## Thumbnails (long-form)
Every long-form video gets a custom 1280x720 thumbnail from `brand/thumbnail.py`, in the big-channel style: one huge subject
(a sticker cut from the video's strongest frame), 2-4 giant words (white, thick black outline, one word in yellow), a tilted
hot-pink twist badge, a glowing yellow ring + fat arrow on the key detail, a purple/pink sunburst background, small logo.
It adds to the title instead of repeating it, and must read at phone size (check the _phone.png preview). Honest to the video;
no party names, faces or party colours. Set it on YouTube after upload (longform/PLAYBOOK.md Step 5).

## Everywhere else
- A small logo bug on screen for the whole video: top-right on long-form (main.js), top-left on Shorts (brand_short.py).
- Long-form: chapter cards are purple gradients with the logo, a yellow CHAPTER label and a pink underline.
- Purple is used through the content as well (see the main rule above); only meaning-carrying colours (x-ray cyan, danger red) stay.
- QA: colourful and vibrant, purple leading, nothing dull or grey; look at the first 2 s and one mid frame of every video before publishing: card present, logo crisp and round, title spelled right.
