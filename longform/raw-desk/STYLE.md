# Raw Desk: long-form 16:9 news & politics explainers with a dry, satirical edge

A newsroom desk at night, shot on a rostrum camera: torn newsprint, typed index cards, kraft folders, red-pen circles,
yellow highlighter, rubber stamps, sticky notes and faceless paper-cut people. Lines "boil" (redrawn 8x a second) so
everything feels hand-made. The jokes live in the framing and the doodles; the facts are straight and sourced.
Example: `example/` = Part 1 of "India's Parliament Is Getting 281 New MPs. Who Asked?" (4 min 48 s, 45 shots).

## 1. The look (do not break these)
- **Palette = colourful, vibrant, brand-led** (see brand/BRAND.md): deep-purple desk `#160A22` with purple/pink glows, pastel pages
  that change tint per scene (`K.page(rot, seed)` picks from `PASTEL` by seed), ink `#151018`, vivid purple pen `#8E3FD6` (`C.red` —
  name kept), pops `C.pink` `C.yellow` `C.cyan` `C.coral` (`POP` list: stickies/folders/pie cycle them), stamps pink. No party colour coding.
- **Fonts:** Special Elite (`F.type`, typed text), Permanent Marker (`F.marker`, the hand / jokes), Oswald Bold (`F.head`,
  headlines, numbers), Inter Black (`F.cap`, subtitles only). All free (Apache/OFL), in `fonts/`.
- **Purple pen = the point**, pink stamps = verdicts, bright stickies = asides (circles, strikes, arrows, ticks, the punchline word). Highlighter = a key phrase. Stamps = a verdict
  that actually happened (PASSED, DEFEATED, WITHDRAWN) or an ironic label that is clearly a joke (PROBLEM SOLVED).
- **No real faces, ever.** People are faceless paper-cut silhouettes (`K.person`, `K.crowd`). A label ("GOVT", "OPPN",
  "THE MINISTER") is fine; a drawn likeness of a real person is not. No party symbols or logos.
- **Channel brand: Next Week** — black + purple `#AB6FB5` (`C.brand`), logo at `example/assets/logo.png`. Part 1 opens
  with the title card `K.intro(lt, title)` (logo stamps in, purple marker ring, sting, title typed; needs `"lead": 4.4` in
  script.json). The small logo bug sits top-right on every content shot (main.js), chapter cards carry the logo and a purple
  underline, subtitle highlight words are light purple (`C.brandLight`). Purple runs through the content too (see Palette).
- Every shot with a number gets a source chip (`K.source('PRS Legislative Research')`, top-left).
- Mood: wry, calm, unimpressed by everyone equally. Never sneering, never partisan, no insults, no mocking of groups.

## 2. Format
- **1920x1080, 30 fps.** One video = 10-15 min, made in **2 parts of 5:00-7:30** (about 720-1,050 spoken words each), joined at the end; one part per night.
- **Shape:** cold open (the hook + a joke + "today: 1, 2, 3, 4") → chapters (`K.chapter(n, title, lt)` card, 2-3 s) →
  last line of each part teases the next chapter → final part ends with "what happens next" + a dry closing line.
- **One line = one shot (cut)**, 3-8 s; a shot may span 2-3 short lines if one visual builds across them (the agenda card,
  a chart that evolves). Max ~12 s per shot unless the picture keeps changing (the example's ceiling gag runs 27 s with 5 beats).
- **Voice:** Kokoro `bm_george` x1.0 (UK documentary, dry). `gap` 0.4-0.9 s after a joke so it lands. Music: `"desk"`.
- **Subtitles:** automatic (3-8 words, label-maker strip at y 1000). Put `"hi": ["word"]` on a line to print words in yellow.

## 3. Writing satire that stays fair (the rules)
1. Every claim is a fact confirmed by two reputable outlets or an official source (PRS, Sansad, PIB, Gazette, court order). List them in `script.json` "sources".
2. The joke is an *observation about a fact* (the ceiling was raised to fit the plan; both sides used women as a shield in
   a House that is 14% women). Never invent facts, numbers or quotes for a joke.
3. Quotes: verbatim, under 15 words, attributed ("as reported by Scroll"). Otherwise paraphrase and say who said it.
4. Allegations stay allegations: "he alleged", "the government denies", never stated as fact.
5. Balance: each video gives the government's case and the opposition's case in their own best terms, and pokes both. Count the
   jokes per side: they should be roughly even.
6. Nothing on religion, caste, communities or private individuals as a joke. No violence, no slurs, no body-shaming.

## 4. Engine map (`example/`)
| file | gives you |
|---|---|
| `script.json` | title, part, voice, speed, lead, outro, gap, music (`desk`), sources, lines `{text, gap, hi}` |
| `src/shots.js` | **per part**: the shot list + sound cues. `shot(id, line, note, draw(lt, d, t, st), {cam, zoom, still})` |
| `src/core/kit.js` | the components (below) |
| `src/core/lib.js` | `W H FPS`, `C` palette, `F` fonts, math (`seg eo eio eob lerp rnd`), `hand()` wobbly line, `text()`, `sheet()` torn paper |
| `src/core/timing.js` | `L(i)` line start, `Le(i)` line end, `Wd(word, line)` word time (throws if missing) |
| `src/core/captions.js` | subtitles (`CAP`) |
| `src/main.js` | camera (slow push + handheld drift; `still: true` turns drift off), grain, fades |
| `tools/capture.mjs` | `check` · `cues` · `sheet` · `frames` · `video [start end]` (env `CRF`, default 20) |
| `tools/mix.py` | voice + `desk` music bed (walking bass, muted keys) + effects → `data/mix.wav` |

## 5. Components (`import * as K`)
**Backgrounds** `K.desk()` · `K.page(rot, seed)` (desk + big newsprint sheet) · `K.chapter(n, title, lt)` (black card).
**Marks** `circleMark(x, y, rx, ry, p)` · `underline(x0, x1, y, p)` · `strike(x0, x1, y, p)` · `tick(x, y, s, p)` · `cross(x, y, s, p)`
· `arrow(x0, y0, x1, y1, p, color, w, bend)` · `highlight(x, y, w, h, p)` · `tape(x, y, w, rot)`. All draw progressively with p 0..1.
**Paper** `stamp(label, x, y, {size, rot, p, sub})` · `clipping(x, y, w, headline, {date, size, lines, rot})` · `folder(x, y, label, {w, h, sub})`
· `sticky(x, y, 'two\nlines', {s, rot, color, p})` · `card(x, y, w, h, title, rows[], {p, size})` · `calendar(x, y, month, day, {year, s})`.
**Numbers** `counter(x, y, from, to, p, {size, prefix, suffix, font, color})` · `hemicycle(cx, cy, R, n, {base, rows})` (a chamber;
seats past `base` in red) · `voteBars(x, y, yes, no, need, p, {scale, w})` (with the 2/3 line) · `capBar(x, y, v, cap, {px, label, capLabel})`
· `pie(x, y, r, shares, {s})` · `stateGrid(x, y, n, ticked, p, {cols, size})` (28 states).
**People & doodles** `person(x, y, s, color)` · `crowd(x, y, cols, rows, {s, mark, p, gap})` · `snail` · `phone(x, y, s, msg, seen)` · `clock(x, y, r, p)` · `signature(x, y, w, p)`.
**Added Dec 2026** `roundTable(cx, cy, rx, ry, seats[{tag, color, out}], {p, label})` (alliance meeting; `out` slides a seat away) · `bigKey(x, y, s, p)`
· `voteConsole(x, y, s, {lit: 'AYE'|'NO'|'ABSTAIN', litP, title})` · `post(x, y, w, handle, body, {p, size, date})` (social post card, no logos) · `bingo(x, y, cells, {mark, markP, title})`
· `stopSign(x, y, r, label, {crack, sub})` · `dotGrid(x, y, n, {cols, r, gap, on, onColor})` (seats) · `bandage(x, y, rot, p)` · `bigChair(x, y, s, label)` · `banner(x, y, w, h, label, {tear})`.
`card()` row spacing now scales with `size` (big quote text no longer overlaps).
**Added 9 Dec 2026** `monthGrid(x, y, month, ndays, firstWeekday, {cell, days: {n: {fill, fp, color, x, ring, label}}, title})` (wall calendar; cross/ring/shade days)
· `book(x, y, s, 'THE\nCONSTITUTION', {page, open})` (hardback that opens to a page) · `gauge(x, y, r, pct, {label, color, size, labelColor})` (half-dial meter).
**Added 10 Dec 2026** `building(x, y, s, {label, kind: 'school'|'hospital'|'charity'|'hall', color, p, labelColor})` (doodled building, no faith symbols).
**Added 11 Dec 2026** `river(pts, w, {p, flow})` (flowing cyan water ribbon along a polyline) · `barrage(x, y, s, {rot, gates, open, p, label})` · `envelope(x, y, s, {label, open, stampTxt, p})`
· `bucket(x, y, s, {fill, tilt})` · `flowTube(x, y, a, b, {scale, max, colA, colB, labA, labB})` (two-part water level) · `tap(x, y, s, {on, color})` · `salt(x, y, w, h, n, p)` · `tree(x, y, s, color)`. `highlight()` now draws nothing at p 0.
**Chrome** `source(text, alpha)` (draw after resetting the transform; shots.js has a `SRC` map that does it for you).
New topic → new doodles in the same hand: ink/red `hand()` lines, typed labels, paper. Add them to kit.js and document them here.

## 6. A shot
```js
{ const st = shot('S33', 33, 'vote 298 vs 230, DEFEATED', (lt, d, t, st) => {
    K.page(0.006, 28);
    K.voteBars(860, 860, 298, 230, 352, seg(lt, 0, 1.8), { scale: 1.65, w: 170 });
    const f = w('missed', 33) - st;                       // the stamp lands on "missed"
    K.stamp('DEFEATED', 1500, 660, { size: 100, p: seg(lt, f - 0.2, f + 0.6) });
  }); cue(w('missed', 33) - 0.15, 'stamp'); }
```
Keep everything between y 80 and 930 (subtitle strip y 965-1035) and x 120-1800 (the camera pushes in).
**Sound cues:** `paper` (every cut, automatic) · `stamp` · `marker` (dur) · `type` (dur) · `thud` · `pop` · `slide` (dur) · `tock`. Keep them sparse: this is 13 minutes long.

## 7. Render & size
- Render a part: `CRF=23 node tools/capture.mjs video renders/partN.mp4` (~1.7x real time on a cloud CPU: 5 min ≈ 9 min).
- Final join + size cap (GitHub limit 100 MB): concat the parts, then encode with a bitrate that fits:
  `kbps = floor(88*8192/duration_s) - 160` → `ffmpeg -i joined.mp4 -c:v libx264 -preset medium -b:v ${kbps}k -maxrate ${kbps*1.3}k -bufsize ${kbps*2}k -c:a aac -b:a 160k -movflags +faststart final.mp4`.

## 8. QA pitfalls we've hit
- Counters showing "0" before their moment → `counter` hides until p > 0 (pass `hideAtZero: false` to show the start value).
- A dense chart under a number (the hemicycle hid its counter) → put numbers inside the empty centre or beside, never on top.
- Stickies/labels overlapping a grid → leave a clear column on the right (x > 1520) for notes.
- Grain and blur shadows bloat files and slow renders → grain 0.035 at 4 fps, flat offset shadows only.
- Satire check: read every joke and ask "is this an observation of a sourced fact, and would the other side get the same treatment?"
