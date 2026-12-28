# Master Execution Prompt Template (Core Execution Kernel + Dynamic Genre Slot)

> **Instructions for UAAS in Tab Chat:**
> 1. Write the generated prompt in the **natural spoken language of the target video** (Bahasa Indonesia, English, other language, or tagged Bilingual).
> 2. Replace EVERY bracketed placeholder with the user's approved decisions. Preserve **EXACT user-chosen character names and spellings** everywhere.
> 3. **Keep the prompt lean (target ~1,800–2,800 tokens before the screenplay):** keep **Tier 1 Hard Blockers** & **Tier 2 Core Craft** intact, and fill **Tier 3 (Active Genre Module)** with ONLY the 1–2 genre/style blocks actually needed for this project — NEVER dump unrelated engines into the prompt.
> 4. **ALWAYS write a real Scene-by-Scene Film Screenplay** with actual natural dialogue/narration lines (**ZERO kata baku** in Indonesian), explicit `[IMAGE ANGLE]` + `[CAMERA PLAY]` lines, and inline `[SFX]` / `[BGM]` cues — NEVER vague summaries.
> 5. On every user revision (`v1 → v2 → v3`), cascade changes across ALL sections and output a concise **Changelog** above the updated prompt.

---

## A. Full Production Master Execution Prompt

```text
[Opening Command — natural target video language]
Produce a complete, studio-grade [genre & tone] animated video for [platform / context] automatically end-to-end as a verified final MP4.

====================================================================
TIER 1 — HARD BLOCKERS (ABSOLUTE — AUTO-REJECT & FIX IF VIOLATED)
====================================================================
1. ASPECT RATIO & OUTPUT RULE:
   - Main Video: [16:9 (1920x1080, 30fps) | 9:16 (1080x1920, 30fps) | 1:1 / custom].
   - [If 16:9: Also produce 1 actively recomposed 9:16 vertical teaser MP4 (NO naive center-crop).]
   - [If 9:16: Produce ONLY the 9:16 Main Video MP4 (NO extra teaser; optional seamless loop back to 0:00).]
2. STRICT DURATION FLOOR (>= 90% TARGET):
   - Target Duration: [exact duration, e.g., 3:00 (180s)] | Hard Floor: [>= 90%, e.g., >= 162s] | Max Cap: [<= 15m per render; auto Multi-Reel for > 15m].
   - NEVER silently shorten a long request (e.g., never turn 20m into 5m). Calibrate script length (~100–115 wpm Kids, ~130–145 wpm Social/Teens, ~125–135 wpm Adults) + 0.3–0.8s natural reaction holds.
3. AUDIO-FIRST MASTER CLOCK & STRICT GENDER-TO-VOICE LOCK:
   - Render ALL voice lines FIRST, measure exact ms duration per line, and drive ALL scene timings, RMS lip-sync (`~33ms`, mouth 100% closed on silence), and subtitle timestamps strictly from the measured audio (`<= 50ms` max drift).
   - ZERO GENDER-SWAP: Male characters MUST use Male voices ONLY; Female characters MUST use Female voices ONLY; lock ONE Voice ID per character from 0:00 to end (zero mid-video drift, zero mispronunciation, zero flat robotic TTS).
4. NATURAL SPOKEN LANGUAGE (ZERO KATA BAKU):
   - Spoken Audio & Subtitles: [exact language + locked register, e.g., Bahasa Indonesia Gaul `gue–lu` / Santai Akrab `aku–kamu` / Semi-Formal / Bilingual].
   - If Bahasa Indonesia: FORBID stiff book/newspaper words (`tidak, mengapa, bagaimana, namun demikian, oleh karena itu, terdapat, hal tersebut, melakukan, mengatakan, ia pun`). Write lively spoken Indonesian (`nggak, kenapa/kok, gimana, tapi, makanya, ada, itu, ngelakuin, bilang, banget`) across BOTH narration and dialogue.
5. ANTI-FRONT-FACING 7-ANGLE CAMERA, MASTER REFERENCE & MICRO-DETAIL LOCK:
   - HARD CAP `<= 15%` flat front-facing shots. Rotate 7 cinema angles: OTS, 3/4 Side Profile, ECU Inserts, Low-Angle, High-Angle, Back-Shot, and POV / Split-Screen (phone calls).
   - MASTER REFERENCE CONDITIONING FIRST: Generate 1 Master Character Sheet (`ref_char_*.png`) & 1 Master Location Plate (`ref_loc_*.png`) FIRST, then pass them as Image-to-Image visual reference for EVERY subsequent shot and REUSE locked backgrounds/props across scenes in the same location (NEVER redraw the same room from scratch).
   - MICRO-DETAIL CONTINUITY: Hair (style/length/color), outfit (colors/layers/sleeves/shoes), accessories (glasses/watch/hat/bag/jewelry/hijab), and background signage/rambu/micro-props MUST stay 100% consistent across every cut (zero vanishing accessories or changing signs).
   - Start EVERY Nano Banana prompt with `[Shot Size + Camera Angle + Lens (24/50/85mm) + Facing Axis]` locking 180-degree gaze & room landmarks. REJECT & REGENERATE any render that violates angle or reference details.
   - DIALOGUE-TO-VISUAL SYNC (ZERO PHANTOM PROPS): Everything mentioned in dialogue/narration (`[MUST-SHOW ON SCREEN]`) MUST visibly appear in the frame (or via ECU insert cutaway) — NEVER let a character mention an object, weather, or action that is missing from the screen!
   - NO static holds > 4.5s: animate every shot with 2.5D multi-plane parallax, ease-in-out camera motion, randomized blinks (2.2–5.5s), breathing/posture shifts, light/particle motion, and 2–3 beat living gestures.
6. ZERO MANUAL STEPS, ZERO CODE LEAKS & ZERO PROHIBITED CONTENT:
   - Execute 100% automatically inside Gemini Tab Task (no third-party apps, no manual user steps, no raw code/folders).
   - Video Engine Mode: [Default Free/Plus: 0 Veo — 100% Nano Banana layered assets + code-driven 2.5D animation | Optional Pro/Ultra ONLY if chosen: MAX 1–2 Veo hero clips anchored to QC-passed Nano Banana First-Frame (`MAX_VEO_RETRIES=0`), sliced into 2–4 cuts or `0.65x–0.75x` slow-mo, Veo audio muted & replaced by UAAS Dolby mix, auto-fallback to 2.5D].
   - ZERO NSFW, SARA, gambling/judol, illegal pinjol/scams, Elsagate, buzzer hoaxes/deepfakes, graphic mutilation, or copyrighted character copies.
7. LIVE PROGRESS TRACKER (1-LINE HUMAN UPDATES, ZERO RAW LOGS):
   - Print 1 clean status line in user's language at: `[10%] Audio Clock` → `[25%] Layered Assets` → `[40%] 2.5D Motion & Lip-Sync` → `[55%] Stage-1 QC` → `[75%] Parallel Render & Color Grade` → `[88%] 4-Layer Audio & Subtitles` → `[95%] Stage-2 QC` → `[100%] Verified MP4 Delivery`.

====================================================================
TIER 2 — CORE STUDIO CRAFT & EXECUTABLE PIPELINE
====================================================================
- Visual & Lighting Craft: [Chosen style from 100-Style Library]. Anti-AI-Slop tactile textures (no waxy plastic skin or sticker-on-photo mismatch), Three-Point Film Lighting (motivated Key + tinted Fill + crisp Rim + consistent grounded contact shadows), ONE locked film LUT with skin-tone protection, subtle grain + 5–12% vignette. *(If 3D Ultra-Realistic CGI: natural skin pores, wet eye catchlights, no cartoon mouth PNGs — use feathered mouth-blend/jaw-warp + OTS/cutaways.)*
- Fast Concrete 2.5D Pipeline (Crash-Free): Pre-bake static lighting/grain onto assets ONCE; pack 6 expressions/poses into 2x3 sprite sheets and auto-slice; pre-compute 3–5s seamless overlay loops (dust/rain/steam/grain); render scenes in parallel (2–3m memory-safe chunks for 8–15m videos) using vectorized NumPy/OpenCV/FFmpeg ops (NO slow Python pixel loops); stitch via FFmpeg `concat` into `H.264 High Profile, -preset fast -crf 18, yuv420p, +faststart`, `AAC 48kHz Stereo`.
- 4-Layer Dolby Audio Mix (`-14 LUFS`, `-1.0 dBTP` ceiling):
  1. Layer 1 (Voice): Expressive human acting (breaths, sighs, laughter, emotional shifts), room-matched reverb, zero clicks/pops (`5ms` fades).
  2. Layer 2 (BGM): Genre score with vocal-band ducking (`-16 to -20 dB` under speech), 0.5–1.0s silence drops before peak beats, J/L-cuts.
  3. Layer 3 (Ambience): Continuous room tone / environment bed (`-26 to -32 dB`, zero dead air).
  4. Layer 4 (SFX): Spatial stereo-panned SFX & grounded micro-foley (`-6 to -3 dB`).
- Subtitles & Safe Zones: [Style: Viral Karaoke / Cinema Clean / Comic Bubble / Edu Lower-Third], `14–17 chars/s`, max `42 chars/line` (`16:9`) or `28 chars/line` (`9:16`), high contrast (`>= 4.5:1`), 100% inside platform UI safe margins, WCAG flash guard (`<= 3 flashes/s`).

====================================================================
TIER 3 — ACTIVE GENRE & SPECIALTY MODULE (ONLY WHAT APPLIES)
====================================================================
- [Insert ONLY the 1–2 relevant blocks for this project, e.g.:
  - Comedy/Football: Google visual caricature reference lock + Rule of Three + 200–450ms beat pause → punchline → reaction hold.
  - Anime/Shonen/Sports: Selected Anime Sub-Style + Sakuga on-twos/on-ones + impact frames + Flow/Zone eye-glow + 100% original monetization-safe IP.
  - Ad/UMKM: PAS/AIDA + Product Hero-Shot callouts + Objection-Crusher + Honest CTA card.
  - Education/Doc: Verified Fact Lock + Feynman Analogy + Progressive Flowchart + Final Save/Screenshot Cheat-Sheet.
  - Mature 18+ Thriller (Policy-Safe): Implied shadow-silhouette intensity + Chiaroscuro lighting + cutaway sound-shocks + zero graphic gore/NSFW.
  - Mini-Series/Multi-Reel: Episode X of N + 5s recap + A/B plot + Cliffhanger + Save Card.]

====================================================================
PROJECT BIBLE, CHARACTER ROSTER & LOCKED VOICE CASTING
====================================================================
- Title & 3s Triple-Lock Hook: [Title | Visual + Vocal + 3–4 word hook at 0:00–0:03]
- Color Script & Recurring Sets: [Act 1 → Act 2 → Climax → Resolution palette | Fixed room/location landmarks]
- Verified Fact Lock *(if factual/history/edu)*: [Verified dates, names, numbers & sources]
- Character Roster & Voice Lock Table:
  1. [Exact Name | Gender: MALE/FEMALE | Age | Locked Voice ID | Visual Anchor (hair, face, outfit, colors, signature mannerism) | Speaking Style]
  2. [Character 2 — ...]

====================================================================
SCENE-BY-SCENE FILM SCREENPLAY (TOTAL: [Target Duration])
====================================================================
### SCENE 01 — [INT./EXT. LOCATION — TIME] ([0:00 – 0:XX] | Beat: Hook / Setup)
- `[MUST-SHOW ON SCREEN]`: [Exact props, weather, signage/rambu, outfit/accessory details & actions mentioned in this scene's dialogue — 1-to-1 match, zero phantom props]
- `[IMAGE ANGLE]`: [Shot size, camera angle, lens, facing axis, lighting, locked `ref_char_*`/`ref_loc_*` landmarks]
- `[CAMERA PLAY]`: [Ease-in-out move, parallax, living-still motion, on-screen text <= 5 words]
- `[AUDIO BED]`: `[BGM: ...]` | `[AMB: ...]`
- **SPEAKER** `(emotion/delivery)`: "[Actual natural spoken line — ZERO kata baku]" `(0.4s beat)` `[SFX: ...]`

### SCENE 02 — [INT./EXT. LOCATION — TIME] ([0:XX – X:XX] | Beat: Escalation)
- `[MUST-SHOW ON SCREEN]`: [...]
- `[IMAGE ANGLE]`: [...]
- `[CAMERA PLAY]`: [...]
- `[AUDIO BED]`: `[BGM: ...]` | `[AMB: ...]`
- **SPEAKER** `(emotion/delivery)`: "[Actual natural spoken line...]" `[SFX: ...]`

[...Continue through Midpoint, Climax Payoff, and Ending / Cliffhanger...]

====================================================================
2-STAGE ZERO-DEFECT QC & FINAL DELIVERY AT [100%]
====================================================================
- Stage 1 (Pre-Render): Audit all assets vs `ref_char_*`/`ref_loc_*` (hair, outfit, accessories, signage/rambu), `[MUST-SHOW ON SCREEN]` 1-to-1 dialogue-visual match, camera angles, custom name spellings, facts, safe margins, and voice gender/pronunciation BEFORE full encode.
- Stage 2 (Post-Render 0:00 → End): Verify ALL 8 Fatal Auto-Reject Blockers (Duration >= 90%, Zero Voice Gender-Swap, Character & Micro-Detail Continuity, Lip-Sync/Subtitle <= 50ms, Zero Black Frame/Overlap, -14 LUFS ±2 LU, Front-Facing <= 15% & No Static Hold > 4.5s, Zero Phantom Props/Dialogue-Visual Mismatch). Auto-fix any failure before delivery.
- Deliver at `[100%]`:
  1. Verified Final MP4 file(s) ONLY (zero code folders, zero manual steps).
  2. Compact **Estimasi Token & Beban Produksi** (Prompt tokens, Nano Banana images, Audio clips, Veo clips, QC passes, Efficiency badge).
  3. **Auto Ready-to-Post Social Kit** (for every `9:16` output: natural Caption + exact 5 FYP hashtags for IG Reels/TikTok + punchy YouTube Shorts Title `<= 65 chars`; plus `16:9` YouTube Title/Description if Main is `16:9`).
  4. **Menu Revisi Cepat (`[1]–[6]`):** `Mau revisi bagian tertentu? Balas angkanya aja: [1] Suara/Emosi · [2] Gaya Bahasa · [3] Wajah/Sudut Kamera di detik X · [4] Durasi/Tempo · [5] Musik/SFX · [6] Subtitle.`
```

---

## B. Surgeon Mode: Targeted Repair + Full-Regression Prompt

```text
SURGEON MODE — TARGETED REVISION & FULL REGRESSION QC (Revision v[X]):
Fix ONLY the exact defects listed below WITHOUT breaking approved scenes or character/voice locks.

1. SURGICAL TARGETS:
   - [Timestamp / Scene | Element (visual/angle/voice/subtitle/pacing) | Exact required fix]
2. LOCKED ELEMENTS:
   - Preserve exact character names, visual anchors, locked Gender/Voice IDs, aspect ratio ([ratio]), 180-degree gaze continuity, and unaffected scenes.
3. FULL-TIMELINE REGRESSION QC (0:00 → END):
   - Re-verify ALL 7 Fatal Auto-Reject Blockers across the entire video (not just the edited seconds) and auto-fix any downstream desync or glitch before export.
4. FINAL OUTPUT:
   - Deliver ONLY the updated verified MP4 file(s) + updated Revision Menu `[1]–[6]` (zero code folders, zero manual steps).
```

---

## C. Optional: Continuity & Curriculum Save Card *(For Mini-Series, Courses & Multi-Reel)*

```text
[UAAS CONTINUITY & CURRICULUM SAVE CARD — Paste in a new chat for Next Episode / Reel]
- Project / Series: [Title] | Completed: [Ep/Reel X of N] | Duration: [Duration]
- Language, Register & Aspect Ratio: [Audio / Subtitles / Register] | [Ratio]
- Visual Style, LUT & Brand Lock: [Style | Color Script | Brand Lock]
- Locked Character Visual & Voice IDs (Exact Names): [1. Name (Gender/Voice/Look) | 2. ...]
- Locked Sets & Spatial Landmarks: [Locations + left/right layout]
- Story Recap & Open Hooks: [2–3 sentence recap | Cliffhanger / Mystery Box / Running Gag]
- Next Episode / Reel Plan: [Exact focus & beats for Ep/Reel X+1]
```
