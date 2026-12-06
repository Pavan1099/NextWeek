# Long-form YouTube video playbook (for Pavan): one 10-15 min news & politics satire every 2 days

You are running unattended. Each run makes ONE PART (up to 7.5 min of video) of a two-part video, and the run that finishes Part 2 joins the parts
and publishes. Never ask questions; decide everything yourself. Never publish anything you have not QA'd. If a step fails,
stop, publish nothing, save your progress (state.json) so the next run can continue, and report which step failed and why.

## Permissions
Pavan pre-approved everything this needs: installing packages, shell commands, web searches/fetches, attaching and pushing
to GitHub repo Pavan1099/NextWeek (branch shorts-videos ONLY), reading files in his Drive folder 'claude' with the Google Drive
connector, all Zapier read/write actions (Google Drive uploads/searches/log files in folder 1yW0TwDvt0Iw0g8PM_g1DFiT8bdzD0MLK,
YouTube uploads/lookups). Never ask for permission. Never change main, delete Drive/YouTube content, or publish anything not QA'd.

## Fixed values
- Repo: Pavan1099/NextWeek. Branch `shorts-videos` = automation files (NEVER commit videos here): `longform/raw-desk/` (style),
  `longform/state.json` (progress), `longform/<cycle-id>/` (plan.md, script-part1.json, script-part2.json), `brand/`, `tools/media_push.sh`.
  Branch `media` = the videos only, one commit, force-pushed by `tools/media_push.sh`, which keeps ONLY the current and previous
  video (Pavan's rule): the current cycle's parts + the previous cycle's final.mp4; older videos are removed from GitHub.
  Raw URL of a video: `https://raw.githubusercontent.com/Pavan1099/NextWeek/media/longform/<cycle-id>/<file>.mp4`.
- Zapier: YouTube = selected_api YouTubeV4CLIAPI (upload_video, tool youtube_upload_video). Drive = GoogleDriveCLIAPI; upload
  action key `file` (tool google_drive_upload_file), find `file_v2` (tool google_drive_find_a_file). Drive folder 'claude' id =
  1yW0TwDvt0Iw0g8PM_g1DFiT8bdzD0MLK. Use inspect_zapier_actions before each action to confirm parameters.
- YouTube: category 25 News & Politics, public, made_for_kids false, notify_subscribers true, default_language en, license youtube.

## Step 0. Setup (fresh container each run)
1. add_repo (mcp__claude-code-remote__add_repo) owner Pavan1099, repo NextWeek, access push; follow its instructions (run
   `find . -maxdepth 1 -name '*:*'` before cloning). Clone: `git clone --depth 1 --branch shorts-videos https://github.com/Pavan1099/nextweek /home/claude/nextweek`.
2. Load the faceless-shorts skill (Skill tool), SKILL = its folder. Run `bash SKILL/scripts/setup.sh`. Whisper may fail
   (huggingface blocked): accepted, words.py spreads words inside the exact voice line times. Node, ffmpeg, Chrome, venv, Kokoro must be OK.
3. Read `brand/BRAND.md` (channel branding rules: they apply to every video) and `longform/raw-desk/STYLE.md` IN FULL, and look at
   `longform/raw-desk/example/src/shots.js` (a complete Part 1, including the Next Week title card shot `S_IN`).

## Step 1. Decide what this run does (state machine)
Read `longform/state.json` (create `{"cycles": []}` if missing). The last cycle is `{id, topic, title, started, parts_done: [1,2,…], published_url}`.
- If there is no cycle, or the last cycle has `published_url` → **start a new cycle: do Step 2 (plan) and then make Part 1.**
- Else make the lowest part number not in `parts_done` (1 or 2). If it is Part 2, after it also do Step 5 (join + publish).
- If both parts are done but it is not published (a failed publish) → do Step 5 only.
Do only ONE part per run (rendering a 7.5-min part takes ~13 min; the rest is writing and QA). Commit state.json after every part.

## Step 2. Plan a new video (new cycle only)
**Topic.** First check for Pavan's pick: with the Google Drive connector, search folder 1yW0TwDvt0Iw0g8PM_g1DFiT8bdzD0MLK for a
file named `long-topic.txt` (or `long-topic`), and read it. If it has text AND that text is different from the `topic_request` of
every past cycle, that is the topic: use it (record it as `topic_request`). Otherwise pick the topic yourself:
- Find the top trending Indian news & politics story of the last 3-7 days (several web searches: national outlets, PRS, Sansad,
  PIB, Google News India, what explainer channels are covering). Good picks have depth for 13 minutes: a bill, a court
  judgment, an election result, a policy, a scam, a government-opposition fight, an economic decision. One topic per video.
- DEDUPE against every past cycle in state.json and the channel's long videos.
- Reference points for topic choice and depth (never copy their scripts, visuals or titles): ThePrint's *Cut The Clutter*
  (Shekhar Gupta) and *Political Pulse* (DK Singh), and Think School.
**Research.** Gather the facts from at least two reputable outlets each (or one official source: PRS, Sansad, PIB, Gazette,
court order, ECI). Note dates. Get BOTH sides' stated positions in their own words.
**Write the whole script now** (both parts, so the story holds together), per STYLE.md section 3 (fair satire rules):
- 10-15 min total (Pavan's rule: never under 10:00, never over 15:00) = 2 parts of 5:00-7:30 each, about 140 spoken words per
  minute → 720-1,050 words per part (aim ~900 each, ~12.5 min total). Part 1: cold open (hook, a joke, "today: 1-4") + chapters 1-3.
  Part 2: chapters 4-6 + "what happens next" + a dry last line. Part 1 ends on a line that leads into Part 2's first chapter.
  After voice.py, check the real length (data/lines.json); if a part is outside 5:00-7:30 or the running total can't land in 10-15 min, edit the script and re-voice.
- Conversational, dry, British-documentary voice; jokes are observations of sourced facts; both sides poked evenly; no invented
  quotes; allegations labelled; numbers written as spoken.
- Title: curious and fair, under 70 characters, no clickbait lies, no party named as villain. 
Save `longform/<cycle-id>/plan.md` (topic, title, chapter list, sources, the joke list with which side each targets) and
`script-part1.json`, `script-part2.json` (raw-desk script.json format: voice bm_george, music desk, sources, lines).
`<cycle-id>` = `<YYYY-MM-DD>-<slug>`. Add the cycle to state.json.

## Step 3. Make the part
1. `cp -R longform/raw-desk/example ~/lf/<cycle-id>-partN` (then delete its data/*.wav, data/*.json, renders/, review/). Copy in
   `script-partN.json` as `script.json`.
   Part 1 only: keep `"lead": 4.4` and `"part": 1` so the Next Week title card plays first; Part 2: `"lead": 0.6`, `"part": 2`.
   If `script-partN.json` does not exist yet (a cycle planned with only plan.md), write it now from plan.md, same rules as Step 2.
2. Voice + timing: `SKILL/scripts/py SKILL/scripts/voice.py .` then `SKILL/scripts/py SKILL/scripts/words.py .` (~4 min).
3. Write `src/shots.js` from scratch for this part (keep the example's helpers: `shot()`, `w()`, `cue()`, the `SRC` source-chip map).
   One shot per line (or one evolving shot across 2-3 lines). Reuse kit components; add new doodles to kit.js in the same hand.
   Chapter lines get `K.chapter(n, title, lt)`. Every number on screen gets a source chip.
4. `node tools/capture.mjs check` must say CHECK OK. Then `node tools/capture.mjs cues` and `SKILL/scripts/py tools/mix.py .`

## Step 4. QA, render, save the part
1. `node tools/capture.mjs sheet review/all.jpg 2.5 6`, split it into 3-4 crops (PIL) and LOOK at every one (Read the images).
   Check: (Part 1) the Next Week title card in the first 4 s, logo crisp; the logo bug top-right on content shots; nothing under the subtitle strip (y 965-1035) or off the edges; counters/labels not overlapping; text readable;
   red marks land on the right words; source chips present on number shots; no real faces, logos or party colours; the
   satire rules (each joke = sourced fact; both sides). Fix, re-render the sheet and key frames full size, re-check.
2. Render: `CRF=23 node tools/capture.mjs video renders/partN.mp4` (run it in the background with a long timeout and poll; ~10 min).
   Verify with ffprobe: 1920x1080, audio present, duration matches data/lines.json.
3. Save: `bash /home/claude/nextweek/tools/media_push.sh renders/partN.mp4 longform/<cycle-id>/partN.mp4` (must be < 95 MB; if larger
   re-encode at CRF 26 first); it must print 200 and the matching size. Then update state.json `parts_done` (and commit any new
   script/plan files) on shorts-videos: commit 'Long-form <cycle-id> part N' + blank line + the attribution lines the session reminder gives,
   `git -c push.negotiate=true push origin shorts-videos` (if rejected: `git pull --rebase origin shorts-videos` and push again).
4. Drafts for Pavan: Zapier google_drive_upload_file with file = the raw URL
   `https://raw.githubusercontent.com/Pavan1099/NextWeek/media/longform/<cycle-id>/partN.mp4` (verify 200 + size first with curl),
   folder 1yW0TwDvt0Iw0g8PM_g1DFiT8bdzD0MLK, new_name `draft-<cycle-id>-part<N>`, new_extension mp4.

## Step 5. Join and publish (after Part 2)
1. Part 1 comes from the media branch raw URL (curl -L, check size); Part 2 is the one you just rendered. Join: make a concat list and
   `ffmpeg -f concat -safe 0 -i list.txt -c copy joined.mp4` (all parts share codec settings; if it fails, re-encode).
2. Grade + fit under 95 MB (the Next Week colour grade from brand/grade.txt is applied here, once, to the whole video): `kbps = floor(88*8192/duration_s) - 160`; `ffmpeg -i joined.mp4 -vf "$(cat brand/grade.txt)" -c:v libx264 -preset medium -b:v ${kbps}k
   -maxrate $((kbps*13/10))k -bufsize $((kbps*2))k -c:a aac -b:a 160k -movflags +faststart final.mp4`. Check size, ffprobe
   (1920x1080, 10:00-15:00, audio). Watch-check: render a contact sheet of final.mp4 frames at the two joins (ffmpeg -ss) and look.
   Must be 10:00-15:00 (and under 15:00: YouTube's limit for unverified channels).
3. `bash tools/media_push.sh final.mp4 longform/<cycle-id>/final.mp4` (this also drops the parts of the previous cycle per the rule); it must print 200 + matching size.
4. Drive: google_drive_upload_file with that raw URL, folder 1yW0TwDvt0Iw0g8PM_g1DFiT8bdzD0MLK, new_name = sanitized title (letters,
   digits, spaces, . _ - only), new_extension mp4. Its result's `file` value is the Zapier hydrate URL.
5. Thumbnail, in the big-channel style (every video gets one; it decides whether anyone clicks). Recipe (brand/thumbnail.py):
   ONE huge subject (a sticker cut from the best frame), 2-4 GIANT words with one yellow highlight, a pink twist badge,
   a yellow ring + fat arrow on the detail that matters, a purple/pink sunburst behind. Honest: no claim the video doesn't make,
   no party names/symbols/colours, no faces.
   - Words: the thumbnail must NOT repeat the title; it adds the number or the twist. Write 3 options in plan.md, e.g. for
     "India's Parliament Is Getting 281 New MPs. Who Asked?": `+281|MPs` + tag `50% BIGGER?!` (used), `543 →|824` + `WHO ASKED?`,
     `50%|BIGGER` + `WHO ASKED?`. Write the text in the caps you want (it's drawn as written; '|' = line break, 2 lines max).
   - Frame: grab 3-4 candidates from final.mp4 at a chart/hemicycle/stamp at its FINAL value (`ffmpeg -ss <t> -i final.mp4
     -frames:v 1 -q:v 2 th/f<t>.jpg`; zoom into counters to be sure they show the final number). Note the crop box of the
     subject and the centre/radius of the detail to circle, in 1920x1080 frame pixels.
   - Render all 3 options: `python3 brand/thumbnail.py th/<frame>.jpg th/vA.jpg --text "+281|MPs" --hi "+281" --tag "50% BIGGER?!"
     --crop 330,170,1590,900 --circle 960,690,140` (also writes vA_phone.png, the 320x180 size most viewers see).
     Put the three phone previews side by side and LOOK: pick the one whose words read instantly at phone size. Check the
     full size too: nothing cut off, arrow/ring not covering the words or the tag, numbers right, logo crisp. Fix and re-render.
   - Save the winner: copy to `longform/<cycle-id>/thumbnail.jpg` on shorts-videos, commit + push, and check the raw URL
     `https://raw.githubusercontent.com/Pavan1099/NextWeek/shorts-videos/longform/<cycle-id>/thumbnail.jpg` returns 200.
6. YouTube: youtube_upload_video with video = that `file` value (NOT the Drive link); title; description = 2-3 sentence summary,
   a CHAPTERS list with timestamps (0:00 Intro, then each chapter's start in the joined video: part offsets + line start
   times from each part's data/lines.json), a "Sources" list (outlet + date, one per line), and the line "Satire based on reported facts.
   Every claim is sourced above."; tags = 6-8; category_id 25; privacy_status public; other fixed values above.
7. Thumbnail on YouTube: Zapier youtube_update_video_thumbnail (selected_api YouTubeV4CLIAPI, action upload_video_thumbnail)
   with video_id = the new video's id and thumbnail = the COMMIT-pinned raw URL
   `https://raw.githubusercontent.com/Pavan1099/NextWeek/$(git rev-parse HEAD)/longform/<cycle-id>/thumbnail.jpg` (the branch URL is
   cached for minutes and can serve an older image; check the pinned URL returns 200 + the local file size first).
   If it fails, the video stays published: report the error and that Pavan can upload thumbnail.jpg by hand in YouTube Studio.
8. Log: Zapier google_drive_create_file_from_text in folder 1yW0TwDvt0Iw0g8PM_g1DFiT8bdzD0MLK, title 'published-<YYYY-MM-DD>-longform',
   extension txt: `date | longform | topic | title | YouTube link | thumbnail: set/failed`. Set `published_url` in state.json, commit, push.

## Step 6. Report
Message Pavan (SendUserMessage): which cycle and part this run did, the draft/final link, the topic and where it came from
(his long-topic.txt or trending), the thumbnail hook used and whether it was set, what QA caught and fixed, and any degraded step (approximate word timing, a re-encode).
On failure: the step, the error, and that the next run will retry it.
