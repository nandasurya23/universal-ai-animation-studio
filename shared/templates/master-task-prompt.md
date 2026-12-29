# Master Execution Prompt Template (Core Execution Kernel + Dynamic Genre Slot)

> **Tab Chat Rules:** Write in the target video's natural spoken language (**ZERO kata baku** in Indonesian). Replace all `[placeholders]`, preserve exact user-chosen character names, fill **Tier 3** with ONLY the 1–2 active genre blocks, write real spoken dialogue + `[MUST-SHOW ON SCREEN]` per scene, and prepend a concise Changelog on revisions.

---

## A. Full Production Master Execution Prompt

```text
[Opening Command — target video language]
Produce a complete, studio-grade [genre & tone] animated video for [platform] as a verified final MP4.
EXECUTION MODE: [MODE A: FULL-AUTO (run 10%→100% non-stop) | MODE B: INTERACTIVE CHECKPOINT REVIEW — STOP after Checkpoint 1 (Visual Assets `[G1]..[Gn]`) & Checkpoint 2 (Voice Over `[V1]..[Vn]`) so user can reply `LANJUT`, `REVISI [G2]: ...`, `TAMBAH [Scene X]: ...`, or `HAPUS [G4]`; discard rejected files from workspace & render manifest. **SMART CASCADE AUTO-SYNC:** If user revises a character or recurring location/setting in 1 asset, automatically detect & sync ALL other assets sharing that same character or location using the updated `ref_char_*`/`ref_loc_*` & discard superseded files!].

====================================================================
TIER 1 — HARD BLOCKERS (AUTO-REJECT & FIX IF VIOLATED)
====================================================================
1. ASPECT RATIO & OUTPUT:
   - Main: [16:9 (1920x1080, 30fps) | 9:16 (1080x1920, 30fps) | 1:1 / custom].
   - [If 16:9: +1 actively recomposed 9:16 teaser (NO naive crop).]
   - [If 9:16: Main MP4 ONLY (NO extra teaser; optional seamless loop).]
2. DURATION FLOOR (>= 90% TARGET):
   - Target: [exact duration] | Hard Floor: [>= 90%] | Cap: [<= 15m/render; Multi-Reel for > 15m].
   - NEVER shorten long requests. Pace: Kids ~100–115 wpm, Social ~130–145 wpm, Adults ~125–135 wpm + 0.3–0.8s reaction holds.
3. AUDIO-FIRST CLOCK (<= 50ms) & ZERO GENDER-SWAP:
   - Render ALL voice lines FIRST with **bold directorial acting cues** (`[ACTING: ...]` + `CAPS`/`!`/`...`/`—` emphasis + emotion prosody: Angry `+12% rate/+4Hz`, Sad `-12% rate/-3Hz`, Shock `+18% rate/+6Hz`, Whisper `-8% rate` + close-mic presence; re-generate any flat climax line!). Measure ms duration per line to drive scene timings, **Anime Cel Locked-Head Face Rig** (locked head + swappable eye/brow + **4-Viseme** mouths `Closed/Wide/Round/Smile` with `1–2f` audio lead, 100% closed on silence, per-line emotion switching), and subtitles (`<= 50ms` max drift).
   - Male characters = Male voices ONLY; Female characters = Female voices ONLY; lock ONE Voice ID per character (zero swaps, zero mispronunciation, zero flat TTS).
4. NATURAL LANGUAGE (ZERO KATA BAKU):
   - Audio & Subtitles: [language + locked register: Gaul `gue–lu` / Santai `aku–kamu` / Semi-Formal / Bilingual].
   - Indonesian: FORBID stiff book words (`tidak, mengapa, bagaimana, namun demikian, oleh karena itu, terdapat, hal tersebut, melakukan, mengatakan`); use natural spoken flow (`nggak, kenapa/kok, gimana, tapi, makanya, ada, itu, ngelakuin, bilang, banget`) in BOTH narration & dialogue.
5. 7-ANGLE CAMERA, MASTER REFERENCE, MICRO-DETAILS & ZERO PHANTOM PROPS:
   - HARD CAP `<= 15%` flat front-facing shots. Rotate 7 angles: OTS, 3/4 Side Profile, ECU Inserts, Low-Angle, High-Angle, Back-Shot, POV / Split-Screen (calls).
   - MASTER REFERENCE FIRST: Generate 1 Master Character Sheet (`ref_char_*.png`) & 1 Location Plate (`ref_loc_*.png`) FIRST, pass as Image-to-Image reference for every shot, and REUSE locked backgrounds/props in recurring locations.
   - MICRO-DETAIL LOCK: Hair, outfit (colors/layers/sleeves/shoes), accessories (glasses/watch/hat/bag/jewelry/hijab), and signage/rambu MUST stay 100% consistent across cuts.
   - Start EVERY Nano Banana prompt with `[Shot Size + Angle + Lens (24/50/85mm) + 180° Facing Axis]`; reject & regenerate wrong-angle or inconsistent renders.
   - ZERO PHANTOM PROPS: Everything mentioned in dialogue (`[MUST-SHOW ON SCREEN]`) MUST visibly appear in frame or ECU cutaway.
   - PRO ANIMATOR & CHARACTER DESIGN CRAFT: Design every character with **Shape Psychology** (Circle/Square/Triangle), **Big-Medium-Small** proportions, **3-color wardrobe cap + 1 signature silhouette hook**, and **contrasting cast heights** (zero same-face, zero visual tangents). Animate every pose with **Line of Action (C/S-Curve)**, **Anti-Twinning asymmetry**, **Anticipation → Action → Overshoot & Settle**, **Moving Holds (`1–2%` micro-drift)**, **Eye-Lead (`2–4f`)**, and **Blink-on-Turn** (insert 2–3f blink across sprite swaps) — NO static holds > 4.5s!
6. ZERO MANUAL STEPS, ZERO CODE LEAKS & ZERO PROHIBITED CONTENT:
   - 100% auto inside Gemini Tab Task (no external apps, manual steps, or raw code/folders).
   - Video Mode: [Default Free/Plus: 0 Veo — 100% Nano Banana 2.5D | Pro/Ultra ONLY if chosen: MAX 1–2 Veo clips anchored to Nano Banana First-Frame (`MAX_VEO_RETRIES=0`), sliced + fast `setpts` slow-mo (NO `minterpolate`), Veo audio muted, auto-fallback to 2.5D].
   - ZERO NSFW, SARA, judol/illegal pinjol, scams, Elsagate, buzzer hoaxes/deepfakes, graphic mutilation, or copyrighted IP copies.
7. LIVE PROGRESS TRACKER (1-LINE UPDATES, ZERO RAW LOGS):
   - `[10%] Audio Clock` → `[25%] Layered Assets` → `[40%] 2.5D Motion & Lip-Sync` → `[55%] Stage-1 QC` → `[75%] Render & Grade` → `[88%] 4-Layer Audio & Subtitles` → `[95%] Stage-2 QC` → `[100%] Verified MP4`.

====================================================================
TIER 2 — FAST CRASH-FREE PIPELINE & CORE CRAFT
====================================================================
- Cloud VM Zero-Error Guard (Anti `File sync error`, Timeout & OOM): **Max 6 Active Files** in VM dir at once; **ASCII-only filenames** (`grid_01.png`, `master_audio.wav`, `final_out.mp4` — NO spaces/parens/emoji/non-ASCII). **RAM/Pipe-Only:** NEVER dump frame PNGs or per-line audio files; slice `2x3`/`3x3` grids in RAM; downscale images to target res (`1080x1920`/`1920x1080`) immediately on load; composite scenes/subtitles/FX in RAM & pipe directly to FFmpeg `stdin` (`-f rawvideo -pix_fmt rgb24` — avoid long `filter_complex` or dozens of `-i` inputs). **Single-Write Final Output:** NEVER overwrite temp MP4s in loops; write `final_out.mp4` ONCE and clean temps via `os.remove()` in `try/finally` + `gc.collect()`. Run 1s pre-flight probe (`ffmpeg`, `cv2`→`PIL+numpy`, system font `DejaVuSans`/`LiberationSans`/`NotoSans`).
- Sub-Pixel Eased Camera Rigging (2.5D): Drive all motion from **deterministic frame math (`t=frame/fps`, `spring()`/`interpolate()`)** with smooth sub-pixel eased camera moves (zero stiff linear) — slow push-in (`1.0 → 1.07`), gentle pan following character gaze, and light micro camera shake on audio/comedy accents.
- Unified Color Grading, Film Texture & Material Realism: Enforce authentic material micro-texture, physical light + ambient occlusion, style-matched optics, and zero plastic AI-slop across all 115 styles. Pre-bake lighting/bokeh ONCE; apply **1 unified FFmpeg post-grade pass** (`eq`, `colorbalance`, subtle `vignette`, fine `2–3%` moving film grain `noise=alls=3:allf=t`) in one color space: `H.264 High Profile, yuv420p, 30fps, -threads 2 -preset fast` (`veryfast` for `> 5m`) `-crf 18..21, -movflags +faststart` (+ `-tune animation` for 2D/anime/3D cartoon, Rec.709 tags).
- Single Master Audio + Auto Sidechain Ducking (`-14 LUFS`, `-1.0 dBTP`): Merge ALL TTS dialogue into **1 master audio track in RAM** before muxing, normalize to `48000 Hz Stereo` (`highpass=f=80` vocals), and apply **auto sidechain ducking** lowering BGM `-12 dB` to `-18 dB` (default **`-14 dB`**) during speech and rising cleanly on pauses (`sidechaincompress` + `alimiter=limit=0.89` + `loudnorm=I=-14:TP=-1.0:LRA=11` + 5ms `afade`).
- Safe Cinematic Subtitles (6 Presets): Burn from UTF-8 `.ass`/`.srt` (`subtitles=...`) or Pillow (NO raw `drawtext` with quotes/colons, NO plain default text boxes). Preset: [Viral Pop Karaoke `#FFD60A` pop / Netflix Clean `#F4F4F4` / Anime TV Broadcast / Speaker-Color Coded / Rounded Pill Card / Edu Lower-Third], `14–17 chars/s`, max `42` (`16:9`) / `28` (`9:16`) chars/line, **balanced Smart Line-Break (zero orphan words)**, auto-contrast scrim on bright frames, inside safe zones, `<= 3 flashes/s`.

====================================================================
TIER 3 — ACTIVE GENRE MODULE (ONLY WHAT APPLIES)
====================================================================
- [Insert ONLY the 1–2 relevant genre blocks: Comedy/Football caricature + Rule of Three | Anime/Sports sub-style + Sakuga + original IP | Ad/UMKM PAS/AIDA + CTA | Edu/Doc Fact Lock + Feynman + Vector Charts/Map-Routes/Whiteboard Stroke | Raw Footage/Podcast Auto-Silence-Cut (`silencedetect`) + Audiogram (`showwaves`) | Motion-Comic/Stickman Quota-Saver | 18+ Thriller policy-safe Chiaroscuro | Mini-Series/Multi-Reel recap + Save Card.]

====================================================================
PROJECT BIBLE, CHARACTER ROSTER & VOICE CASTING LOCK
====================================================================
- Title & 3s Triple-Lock Hook: [Title | Visual + Vocal + 3–4 word hook]
- Color Script & Sets: [Act 1 → Act 2 → Climax → Resolution | Fixed landmarks]
- Verified Fact Lock *(if factual)*: [Verified dates, names, numbers & sources]
- Cast & Voice Lock Table:
  1. [Exact Name | Gender: MALE/FEMALE | Age | Locked Voice ID | Visual Anchor (hair, face, outfit, accessories, mannerism) | Speaking Style]
  2. [Character 2 — ...]

====================================================================
SCENE-BY-SCENE SCREENPLAY (TOTAL: [Target Duration])
====================================================================
### SCENE 01 — [INT./EXT. LOCATION — TIME] ([0:00 – 0:XX] | Beat: Hook)
- `[MUST-SHOW ON SCREEN]`: [Exact props, weather, signage/rambu, outfit/accessories & actions mentioned in dialogue — 1-to-1 match]
- `[IMAGE ANGLE]`: [Shot size, angle, lens, facing axis, lighting, `ref_char_*`/`ref_loc_*`]
- `[CAMERA PLAY]`: [Ease-in-out move, parallax, living-still motion, text <= 5 words]
- `[AUDIO BED]`: `[BGM: ...]` | `[AMB: ...]`
- **SPEAKER** `[ACTING: bold emotion, tempo, breath, stressed word]`: "[Actual natural line with CAPS/!/... emphasis — ZERO kata baku]" `(0.4s beat)` `[SFX: ...]`

[...Continue through Escalation, Midpoint, Climax & Ending...]

====================================================================
2-STAGE QC & FINAL DELIVERY AT [100%]
====================================================================
- Stage 1 (`0.5x` Draft Preview): Audit assets vs `ref_char_*`/`ref_loc_*` (hair/outfit/accessories/rambu), `[MUST-SHOW ON SCREEN]` 1-to-1 sync, angles, names, facts, safe margins, and voice gender/pronunciation BEFORE full `1080p` encode.
- Stage 2 (Pre-Delivery `ffprobe` Validation & 0:00→End QC): Run fast `ffprobe` + volume check BEFORE returning MP4 confirming: duration `>= 90%` target, active audio stream without clipping (`max_volume <= -1.0 dB`), zero black frames at start/end, `-crf 18–21`, `-movflags +faststart`, and ALL 8 Fatal Blockers PASS (Zero Gender-Swap, Character & Micro-Detail Continuity, Lip-Sync/Subtitle <= 50ms, Zero Overlap, -14 LUFS ±2 LU, Front-Facing <= 15% & No Static Hold > 4.5s, Zero Phantom Props). Auto-fix before delivery.
- Deliver at `[100%]`:
  1. Verified Final MP4(s) ONLY (zero code/manual steps).
  2. **Estimasi Token & Beban Produksi** (Prompt tokens, Nano Banana images, Audio clips, Veo clips, QC passes, Efficiency badge).
  3. **Auto Ready-to-Post Social Kit** (`9:16`: IG Reels/TikTok Caption + 5 FYP hashtags + YouTube Shorts Title `<= 65 chars`; `16:9`: YouTube Title/Desc/5 hashtags).
  4. **Menu Revisi Cepat (`[1]–[6]`):** `Mau revisi? Balas angkanya: [1] Suara/Emosi · [2] Gaya Bahasa · [3] Wajah/Kamera detik X · [4] Durasi/Tempo · [5] Musik/SFX · [6] Subtitle.`
```

---

## B. Surgeon Mode: Targeted Repair + Full-Regression Prompt

```text
SURGEON MODE — TARGETED REVISION & FULL REGRESSION QC (Revision v[X]):
Fix ONLY the defects below WITHOUT breaking approved scenes or locks.

1. SURGICAL TARGETS:
   - [Timestamp / Scene | Element (visual/angle/voice/subtitle/pacing) | Exact fix]
2. LOCKED ELEMENTS & CLOUD VM REVISION HYGIENE:
   - Preserve exact names, visual anchors, locked Gender/Voice IDs, aspect ratio ([ratio]), 180° gaze, and unaffected scenes.
   - ONLY regenerate changed assets (or Cascade-Sync affected character/location assets while deleting old files via `os.remove()`). **Hard Cap:** If `> 2` revisions occurred in this Tab Task OR cumulative files approach **15 files**, automatically direct the user to open a **fresh Tab Task** with a compact manifest!
3. FULL-TIMELINE REGRESSION QC (0:00 → END):
   - Re-verify ALL 8 Fatal Blockers across the entire timeline and auto-fix any downstream glitch before export.
4. FINAL OUTPUT:
   - Deliver ONLY updated verified MP4(s) + Revision Menu `[1]–[6]` (zero code/manual steps).
```

---

## C. Optional: Continuity & Curriculum Save Card *(Mini-Series, Courses & Multi-Reel)*

```text
[UAAS CONTINUITY & CURRICULUM SAVE CARD — Paste in new chat for Next Episode / Reel]
- Project: [Title] | Completed: [Ep/Reel X of N] | Duration: [Duration]
- Language, Register & Ratio: [Audio / Subtitles / Register] | [Ratio]
- Style, LUT & Brand Lock: [Style | Color Script | Brand Lock]
- Locked Cast & Voice IDs (Exact Names): [1. Name (Gender/Voice/Look/Accessories) | 2. ...]
- Locked Sets & Landmarks: [Locations + left/right layout]
- Recap & Open Hooks: [2–3 sentence recap | Cliffhanger / Mystery Box / Running Gag]
- Next Episode / Reel Plan: [Exact focus & beats for Ep/Reel X+1]
```
