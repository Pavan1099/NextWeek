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

## Thumbnails (long-form) — documentary-opinion template (since 2026-12-16)
Every long-form video gets a custom 1280x720 thumbnail from `brand/thumbnail_doc.py`, one FIXED layout (modelled on ThePrint's
Cut The Clutter / National Interest, adapted for a channel with no host), so viewers recognise Next Week before they read:
- **Background:** the story's strongest real picture (place, event, document), full bleed, natural colour, soft dark gradient lower-left.
- **Subject:** the main person of the story, LARGE (head and shoulders, ~45% of the frame), in a right-hand panel with a diagonal
  edge and a purple rule. Real faces are allowed here: licensed footage/photo only, eyes open, neutral or honest expression,
  never mocking or misleading. Take it from the SOURCE clip or photo (no subtitles, tags or logo bug in it), not the final render.
- **Headline:** 3-5 words that STATE OUR VERDICT (not a question, not the title repeated), Oswald Bold caps on deep-purple bars,
  2 lines max, lower-left, the key words in sunshine yellow `#FFD60A`.
- **Series tag:** "NEXT WEEK · OPINION" on a hot-pink strip under the headline. **Logo** top-left. **Bottom-right stays clear**
  (YouTube's length badge sits there).
- No sunburst, rings, arrows or emoji on long-form (those stay for Shorts). No party names, symbols or colours.
- Must read at phone size: check `<out>_phone.png` (320x180) next to the channel's last thumbnail. Set it on YouTube after upload.
`brand/thumbnail.py` (sunburst/sticker style) is retired for long-form.

## The Next Week voice (EVERY Next Week video: Shorts and long-form; Pavan's rule, 2026-12-16)
One narrator, one flow, one speed, everywhere. Reference: the Short "A New Mammal Was Hiding In Colorado"
(youtube.com/shorts/SlAm_s49JGE); its first 14 s are in `brand/voice-reference.m4a`. Listen-compare against it is not
possible here, so match it by these settings, measured from that video:
- **Engine/voice:** Lemo-Opuscar library Kokoro (`core/tts/tts.py`), voice **`af_heart`**, `"lang": "en-us"`, **`"speed": 1.05`**
  on every line. No other voice, no per-video casting, no pitch or tempo changes in ffmpeg (no atempo/asetrate/rubberband).
- **Flow:** short spoken lines (one sentence or clause each, about 6-12 words), laid back to back with **about 0.3 s** between
  lines; at most 0.6 s before/after a line that must land, and only a few per video. That gives roughly 190-200 words per
  minute while speaking (about 170-180 wpm overall). Plan script length on that pace (Shorts ~35-45 s ≈ 100-130 words;
  long-form 5-7 min part ≈ 900-1,200 words).
- **Delivery in the writing:** conversational, curious, a question hook first; contractions; numbers spelled out for TTS
  (digits in captions). Rewrite a line rather than slowing it down.
- **Sound:** voice compressed, music and foley well under it, master -14 LUFS.
- Not for the Laddu Anna series (separate channel, its own Sarvam voices).

## Everywhere else
- A small logo bug on screen for the whole video: top-right on long-form (main.js), top-left on Shorts (brand_short.py).
- Long-form: chapter cards are purple gradients with the logo, a yellow CHAPTER label and a pink underline.
- Purple is used through the content as well (see the main rule above); only meaning-carrying colours (x-ray cyan, danger red) stay.
- QA: colourful and vibrant, purple leading, nothing dull or grey; look at the first 2 s and one mid frame of every video before publishing: card present, logo crisp and round, title spelled right.
