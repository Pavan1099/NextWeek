# Shorts 2, 3 and 4: real footage (Pavan's decision, 2026-12-16)

Applies to the 11 am Trending, 3 pm Midday news and 7 pm Today's news Shorts. It replaces the Paper-cut Lightbox
requirement, the faceless-shorts skill, and every "no photos / no real faces / build everything in code" rule, in the
playbook and elsewhere. The Short is a small documentary, like the long-form: REAL footage first, graphics where they
explain better. Everything in PLAYBOOK.md about topics, dedupe, facts, news neutrality, branding, upload and logging still applies.

## Gate (do this first)
Test with curl: commons.wikimedia.org API, a file download from upload.wikimedia.org, archive.org, images-api.nasa.gov.
If neither Commons nor archive.org works, do not try to get around the restriction: make a graphics-led Short instead,
so the slot is not lost, and say which hosts failed in the report and the log notes.

## Library and tools
Clone and set up the Lemo-Opuscar library:
`git clone --depth 1 --filter=blob:none --sparse --branch main https://github.com/lemomo-ai/lemo-opuscar.git ~/lemo-opuscar && cd ~/lemo-opuscar && git sparse-checkout set --no-cone '/*' '!/styleboard/' '!/docs/readme/' && LIB=$(pwd)`
Start `sh plugin/skills/lemo-opuscar/scripts/setup.sh deps` then `... deps voice` in the background. Read AGENTS.md,
DIRECTOR.md, TECHNIQUE.md, styles/kino-montage/STYLE.md (section 9, footage and licences) and the STYLE.md of the style you pick.
Pick the style from the "Edit & Documentary" family that suits the story (caption-news, news-package, visual-investigation,
kino-montage, city-symphony, countdown, telestrator); maps, data or explainer styles only for what footage cannot show.
One style per Short, two at most. No toy, cartoon or game styles.

## Footage
- Get it with `styles/kino-montage/demo/tools/footage.py` (copy it into the project folder): `search commons "<1-3 words>" --type video -n 50`,
  also `search archive` and `search nasa`. Try at least 10 queries: the people, places, institutions, objects, past episodes.
  Space requests out; Commons rate-limits.
- Licences: public domain, CC0, CC BY, GODL-India or another clearly stated licence allowing commercial reuse. No unknown
  licence, no CC BY-SA, NC or ND, no TV, agency or YouTuber clips, however short. Record everything in SOURCES.jsonl / SOURCES.md.
- LOOK at frames of every clip and photo, and confirm who, where and when from its file page. On-screen tag on each:
  what, place, date. Older or generic material says so ("FILE · Delhi, 2021") and never passes for today's event.
- No AI-generated images or video. Never alter footage to suggest something a person did not do or say. Real faces of
  public figures are fine; never name or target private individuals. No music from inside a clip.
- With the sound off it should look like a documentary, not a slideshow or presentation. No silhouettes, stick figures or
  generic icons standing in for real people and places. If a topic has too little real material, choose another topic.

## Vertical framing and clarity
1080x1920, 30 fps, 20-58 s. Full-bleed only when the crop needs no more than 1.5x upscaling; otherwise show the clip in a
large window (full width) with title and graphics above and below. Never blow small material up soft. Natural colour,
lightly corrected. Stills get a slow push or pan.

## Structure and look
Hook in the first 2 s on the most striking real shot with 2-4 big words; one line of context; 2-3 points in order, one idea
per shot; the answer or twist; a last line that loops to the hook. Change the picture every 1.5-2.5 s. Captions word-synced,
large and bold, keyword in #FFD60A, inside the safe area; Next Week purple for tags and graphics. Source chip when a claim appears.

## Voice, render, branding
Voice: THE NEXT WEEK VOICE for every slot (brand/BRAND.md 'The Next Week voice'): library Kokoro af_heart, lang en-us, speed 1.05 on every line, ~0.3 s between lines; no other voice. Score and foley under the voice,
-14 LUFS (if mux.sh refuses ffmpeg 6, do a two-pass loudnorm with ffmpeg). Review with still.mjs contact sheets and LOOK.
Render with `node core/render/video.mjs <project> --fps 30 --size 1080x1920`. Then playbook step 4b: fetch brand_short.py,
logo.png, Inter-Black.otf, BRAND.md AND grade.txt, and run
`sed -i "s/'-preset', 'veryfast', '-crf', '20'/'-preset', 'slow', '-crf', '16'/" brand_short.py` first.
QA at least 4 full-size frames of the branded file and ffprobe it (1080x1920, 30 fps, H.264, audio, under 95 MB).

## Credits and report
CC BY and GODL-India require credit: the YouTube description and Instagram caption end with a short "Footage:" list
(creator, licence, source). The report says the style used, how many real assets and their licences, and anything that fell short.

## Time budget
The run starts about one hour before publish time. Stop searching for footage 35 minutes before it. If you miss the publish
time, upload public as soon as QA passes. Never publish anything not QA'd.
