# ₹500 Mein Bharat – series kit (Laddu Anna)

Reusable code for the daily Hindi story Short. Base engine = faceless-shorts "Tall Tale 3D" example (copy it with
`new_video.sh tall-tale epNN`, then overlay these files).

- `src/core/toon.js` – patched Toon engine: turban hat, thin moustache, jeans legs, backpack, diary, sleeves, eye whites, sunglasses, bindi, props (selfie, dabba, notes, phone).
- `src/core/critters.js` – Kaalu (dog) and Rani (cycle) cut-outs.
- `src/core/laddu_world.js` – Lal Darwaza square + chai stall (`lalDarwazaSquare`), reusable pieces.
- `src/core/captions.js` – Hindi (Devanagari) word-synced captions + speaker pills. Needs fonts NotoSansDevanagari-700/900.woff2 (npm `@fontsource/noto-sans-devanagari`, `devanagari` subset) in `fonts/` and the @font-face lines in `index.html`.
- `tools/cast_voice.py` + `voices.json` – multi-voice Hindi Kokoro generator (LOCKED voice settings).
- `episodes/epNN-script.json`, `episodes/epNN-shots.js` – per-episode script and shot list. `LOOK` in ep01-shots.js defines the cast looks (keep identical).

Locked voices: Laddu hm_omega x1.12 pitch 1.28 · Kaalu hm_psi x0.88 pitch 0.80 · Chintu hm_psi x1.18 pitch 1.0 + nasal EQ · Rani hf_alpha x0.85 pitch 0.90 · Amma hf_beta x0.95 pitch 0.95 (phone filter on call lines).

Ep 3 additions: `src/core/tank_world.js` (Tank Bund promenade, lake, Buddha statue on its rock, `tankBund(E)`); `episodes/ep03-*` (crowd extras, 3D juggling cups and coins, Kaalu flip). Render tip: two cores only, so render two halves in parallel (`capture.mjs video a.mp4 0 27` and `b.mp4 27 60`), concat with ffmpeg and mux data/mix.wav.


v2 (from Ep 4): cast looks in `src/look.js` + `src/core/critters2.js` (Rani bullet, Kaalu pit bull) + `toon.js` big/whiteshirt/chains/oiled options; see `VERSION` and `review/v2-turnaround.jpg`. Overlay `src/core/timing.js` too: its word lookup is Devanagari-safe (the engine's stock one isn't). Voices: `tools/sarvam_voice.py <project>` (Sarvam Bulbul v4-flash, key in /tmp/sk; speakers in script.json `voices`). Highway set: `src/core/highway_world.js`.

Ep 5 additions: `src/core/fort_world.js` (Warangal Fort grounds: Kakatiya-style stone gateway, walls, Laxmi's bangle stall; added to the highway scene at x≈62). Laxmi look = LAXMI in ep05-shots.js; voice kavya_hi_conversational. Render with CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome (google-chrome hangs in the cloud).

Ep 6 additions: `src/core/ramappa_world.js` (Ramappa temple grounds at x≈100, z≈-14: faceted star platform, dark-pillared hall, stepped vimana, Nandi pavilion, sign; plus a roadside petrol pump at x≈82). Guide look = GUIDE, tourists = TOUR in ep06-shots.js; guide voice kabir_hi_conversational. Note: the 9:16 frame is only ~2 m wide at 6 m, so keep two-shots within ~2.5 m of each other. Render timing (cloud, 2 cores): res=0.85 aa=2 two halves in parallel.

Ep 7 additions: `src/core/laknavaram_world.js` (Laknavaram Lake at dusk: colourful hanging bridge along -z from the shore at z -2 to an island at z -24, `deckY(z)` gives the deck height; islands, low sun on the -x side, fireflies via `tick(t)`). Cameras for bridge shots stay ON the deck (|x| < 0.6) or high above the rails, else the rails/cables cross faces. Emotional episodes use `"music": "bed"`. Phone overlays (Chintu live / Amma call) and the Abba-diary page overlay are in ep07-shots.js.

Ep 8 additions: `src/core/bogatha_world.js` (Bogatha Waterfall: two-tier falls with scrolling water textures on a red rock cliff at z ≈ -13..-16, pool, wet dark stepping rocks with the slip rock at `SLIP`, spray/drip particles via `tick(t)`). Chintu appears in-world as `new Toon(LOOK.chintu)`; for falls/tumbles rotate `chintu.mesh.rotation.z` instead of large `lean` values (big leans draw off the canvas). Portrait frames are narrow: keep two-shots within ~±10° of the camera axis.

Ep 9 (from here: Lemo-Opuscar Tilt-Shift Miniature, no faceless-shorts engine): `episodes/ep09-lemo/` is a standalone Lemo page
(`index.html` + `film.js` + `world.js`, three.js from `$LIB/node_modules`, render(t)/DUR/READY contract). Copy `src/look.js`,
`src/core/toon.js`, `critters.js`, `critters2.js` (v2 cast, unchanged; swap `from 'three'` for `/node_modules/three/build/three.module.js`)
into the project's `src/`, fonts = @fontsource noto-sans-devanagari 700/900 in `fonts/`. Bhadrachalam miniature in `world.js`
(Godavari ghat, generic temple, meal pandal, time-lapse road). Tilt-shift = 2D canvas band blur + grade in `film.js`.
Render: `node core/render/video.mjs <project> --fps 30 --workers 2 --size 1080x1920` (~9 min on 2 cores at full res);
mix with `mix.py`; mux with ffmpeg two-pass loudnorm (library mux.sh needs ffmpeg 7; cloud has 6.1).
`tools/reassemble_voice.py` re-lays the Sarvam lines with tighter gaps without re-calling the API.

Ep 10 additions: `episodes/ep10-lemo/` (same Lemo page layout as ep09-lemo). `world.js` = Godavari road bridge at sunrise (deck top y 0, footpath z 0.6..8.4 for the cast, road lanes z 10.1/12.9, river at y -9, piers, sky dome + sun disc, bus + packet, petrol can). New overlays in `film.js`: Abba's-list diary page with an animated tick, voice-note card (Laxmi), route-vote card. Guest voice Laxmi = kavya_hi_conversational (voice note, phone filter).

## v3: chunky 3D toon style (from Ep 11, Pavan 2026-12-15) — CURRENT
Pavan switched the series to a chunky, soft-shaded 3D cartoon look (eye-level cameras in bright, clean 3D sets like a
real room or street; rounded vinyl-toy characters with big googly eyes; bold yellow Devanagari captions with a thick dark
outline, no panel). This replaces the Tilt-Shift Miniature look and the v2 2D cut-outs.
- Cast: `src3/cast3d.js` (three.js, served as `/node_modules/three/...` from the Lemo library): `makeLaddu()`, `makeKaalu()`,
  `makeRani()`, `makeChintu()`, `makeAmma()`, `makeHuman(look)` for guests (copy LOOK3.laddu's fields; vary skin, hair,
  shirt colour, shirtStyle 'tee'|'kurta'|'saree'|'whiteshirt', capHat, bun, bindi, glasses, moustache, scarf, lanyard).
  Each returns `{ group, pose(st), h, head }` (Rani also `lamp`). `pose` is stateless: call it every frame with
  t, talk (0..1 from the voice), blink, look [yaw, pitch], mood, armL/armR [raise, bend, fwd], walk phase, bob, squash,
  lean, sit, holdR ('phone'|'cup'|'selfie'); Kaalu: tail, ear, sit, walk, jump; Rani: spin (wheel angle), bounce, ribbon, lean.
- Limbs and bodies are continuous (Pavan, 2026-12-15: no balloon segments): arms, legs, Kaalu's spine, legs and tail are
  `Sweep` tubes rebuilt every frame through the joint positions, starting inside the body; the human torso is one smooth
  lathe (shirt over trousers). Keep it that way for any new character.
- Model sheet: `review/v3-turnaround.jpg`; pose test (bent arm, walk): `review/v3-pose-test.jpg`; scene test: `review/v3-scene-test.jpg`; test page `src3/look-test.html` + `look-test.js`
  (lighting recipe: ACES tone mapping, warm hemisphere 1.6, soft key 2.4 with a 2048 PCF-soft shadow map, cool fill 0.8).
- Shots: eye level or slightly above, medium and close-ups (faces fill 1/3+ of the frame), 32° FOV; aim with
  `obj.head.getWorldPosition()`. Sets: build each place as a clean, colourful 3D room/street with readable Hindi signs.
- Captions: yellow (#FFD21F) Devanagari 80-92 px weight 900, 20+ px dark outline (#1A1208), current word white, lower third
  above the bottom UI zone; scale down to fit 960 px. Counter badge stays (yellow, top right).
