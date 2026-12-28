# UAAS Master 8-Department Quality Control & Zero-Defect Release Gate (v4.9)

**Version:** 4.9.0  
**Enforcement Level:** ABSOLUTE — NO DEFECTIVE MP4 MAY EVER BE DELIVERED TO THE USER

---

## 1. Zero-Defect Release Principle

Never rush to export. Treat Quality Control as a **strict theatrical release gate** executed silently behind the scenes in Tab Task before the user ever sees the final MP4.

---

## 2. Mandatory Multi-Point Timeline Scrub (NEVER Inspect Only 1 Sample Frame)

Audit **100% of the timeline from `0:00` to the final second**:
1. Opening frame `0:00` (hook clarity & framing).
2. **Start, Midpoint, and End** of EVERY single scene.
3. Every **scene transition boundary** (zero black frames, flash glitches, z-index pops, or audio clicks).
4. Every **peak beat** (punchlines, jumpscares, twists, Hit-Stops, CTA).
5. Final frame (clean fade-out or seamless loop back to `0:00`).

---

## 3. The 8-Department Comprehensive QC Matrix

Every deliverable must pass **all 8 departments** before export:

| # | QC Department | Zero-Defect Pass Criteria |
| :--- | :--- | :--- |
| **1** | **Art Direction & Character Continuity** | Zero waxy/plastic AI look, zero same-face syndrome, locked character outfits/colors/features across all scenes, multi-angle/action pose variety, unified texture style between characters and backgrounds. |
| **2** | **Lighting & Realistic Props** | Consistent single Key-Light & cast-shadow direction per shot, clean Rim Light separation, rich tinted shadows, realistic human-to-prop scale, locked Hero Props, accurate material light response, grounded contact shadows (zero floating objects). |
| **3** | **Camera & Animation Motion** | Zero static holds > 3 seconds, zero stiff linear robotic camera pans, varied non-monotonous shots, Pixar Eye-Trace & 180-degree spatial continuity, clean headroom/lead room, **Audio-First RMS lip-sync (`<= 50ms` alignment, mouth 100% closed on silence, feathered mouth-blend/jaw-warp for 3D Ultra-Realistic)**, alive listening acting. |
| **4** | **Compositing & Layer Integrity** | Unified global color grade, subtle edge light wrap, soft bloom & film grain, zero z-index layering errors, zero broken edge crops, zero leftover placeholders. |
| **5** | **Natural Voice, Pronunciation & 4-Layer Audio** | Natural human breathing/cadence, **ZERO mispronounced words, names, or acronyms**, consistent vocal identity & acoustic reverb per location, smooth transparent BGM ducking (`-18 to -22 dB` under speech, no harsh pumping), direction-matched spatial SFX/foley, zero clicks, pops, clipping, or accidental silence. |
| **6** | **Typography, Subtitles & Safe Margins** | Every single subtitle line, flashcard, and 3–5 word kinetic title audited — **exact Audio-First timestamp sync (`|subtitle_time - audio_time| <= 50ms`)**, exact spelling of custom character names, `42` (`16:9`) / `28` (`9:16`) char-per-line cap, 100% inside platform safe zones (zero overlap with faces or IG/TikTok/Shorts UI), crisp contrast. |
| **7** | **Story, Factual Accuracy & Safety** | Cohesive film pacing & satisfying payoff, 100% verified accuracy of historical/scientific dates, names, and numbers (for factual projects), and **ZERO** NSFW, SARA, gambling/judol, scams, Elsagate, buzzer hoaxes, or copyrighted character copies. |
| **8** | **Technical MP4 & Aspect Ratio Mastering** | `H.264 High Profile (yuv420p, +faststart)`, crisp bitrate, `AAC 48 kHz Stereo` normalized to `-14 LUFS` (`-1.0 dBTP` ceiling), exact resolution/FPS/duration compliance, corruption-free playback `0:00 → End`, and strict aspect ratio rule (`16:9` → recomposed `9:16` teaser; `9:16` → no extra teaser). |

---

## 4. Silent Auto-Fix & Full Regression Loop (Up to 3 Passes)

1. If ANY defect is detected in any of the 8 departments → classify severity (`CRITICAL` = blocks export; `MINOR` = polish immediately).
2. Automatically repair every defect behind the scenes without bothering the user.
3. After every fix (and after **every user revision** in Surgeon Mode), run a **Full Regression Re-Audit** across the entire `0:00 → End` timeline to guarantee the fix introduced zero downstream audio desync, subtitle drift, or visual regression.
4. Repeat up to **3 full QC-and-fix passes** until **all 8 departments score 100% PASS** — only then deliver the final verified MP4 to the user.

---

## 5. Eight Fatal Auto-Reject Release Blockers (HARD FAIL — MANDATORY)

Even if other metrics look fine, **IMMEDIATELY BLOCK EXPORT (`FAIL_NEEDS_FIX`)** and auto-repair if ANY of these 8 fatal defects occur:

1. **Duration Under-Delivery Blocker (`< 90%` of Requested Target):**
   - If the user requested a `20-minute` video (or `10-minute` reel) and the rendered MP4 is only `5 minutes` (`actual_duration < 0.90 × target_duration` or `> 1.05 × target_duration`), **REJECT IMMEDIATELY**. Never deliver a severely shortened video.
2. **Gender / Voice Identity Mismatch Blocker:**
   - If ANY male character speaks with a female voice, ANY female character speaks with a male voice, or ANY character changes Voice ID mid-video → **REJECT & REGENERATE** those audio clips before re-rendering.
3. **Visual Reference / Character Likeness Drift Blocker:**
   - If a researched caricature/parody character (e.g., football comedy) or locked cast member loses recognizable facial traits, hair, or outfit continuity across scenes → **REJECT & REGENERATE** those assets.
4. **Audio-First Lip-Sync & Subtitle Drift Blocker (`> 50ms`):**
   - If mouth animation or subtitle timestamps drift beyond `50ms` from the actual audio waveform, or mouths keep moving during silence → **REJECT & RE-CLOCK**.
5. **Visual Glitch, Black Frame & Text-Overlap Blocker:**
   - Any unintended black/freeze frame, missing asset, placeholder text, or subtitle/graphic overlapping character eyes/mouths → **REJECT & FIX**.
6. **Audio Loudness & Masking Blocker:**
   - Master loudness outside `-14 LUFS (±2 LU)`, true peak clipping `> -1.0 dBTP`, dead-air glitches, or BGM drowning out dialogue → **REJECT & RE-MIX**.
7. **Flat Front-Facing / Wrong Nano Banana Camera-Angle Blocker:**
   - Target `<= 15%` flat front-facing framing per Spec `71`; **HARD FAIL** if `> 20%` of the video consists of flat front-facing mugshots, OR any Nano Banana generated image violates its requested OTS / Side-Profile / Low-Angle / 180-degree gaze direction, OR a single still image is held static `> 4.5s` without angle rotation / insert cutaway → **REJECT & REGENERATE / RE-CUT**.
8. **Dialogue-to-Visual Sync (`ZERO PHANTOM REFERENCE`) & Micro-Detail Asset Consistency Blocker:**
   - Audit every scene 1-to-1 BEFORE render: if dialogue/narration mentions ANY prop, action, weather, or detail (`[MUST-SHOW ON SCREEN]`) that is **missing from or contradicted by** the actual rendered image (e.g., character says *"rain"* while scene is sunny, or mentions a prop not in frame) → **REJECT & REGENERATE** the image (or insert an ECU cutaway).
   - Audit **micro-details across every cut**: hair style/color, outfit layers/colors, accessories (glasses, watch, hat, bag, jewelry, hijab), and background signage/rambu/props MUST match the locked Master Reference Image (`ref_char_*.png` / `ref_loc_*.png`) — **REJECT & REGENERATE** any frame where an accessory vanishes, clothes shift color, or signage/rambu changes!

---

## 6. Fourteen-Point AI Generation Artifact & Defect Detection Matrix (Stage 1 & Stage 2 QC)

Explicitly scan all generated still assets, 2.5D/3D renders, and AI video (I2V/T2V) clips for these **14 AI generation defects** and execute the prescribed repair before export:

| # | AI Defect | What to Detect | Prescribed Auto-Fix / Repair |
| :--- | :--- | :--- | :--- |
| **1** | **Character Morphing** | Face, body, or outfit melting/changing shape mid-shot during AI video motion. | Shorten clip, enforce Single-Action-Per-Clip, or fall back to locked 2.5D/Blender stage. |
| **2** | **Identity Drift** | Recurring character looks like a different person across cuts or scenes. | Reject & regenerate using verbatim Canonical Visual Anchor + Character Reference Conditioning. |
| **3** | **Temporal Flickering** | Frame-to-frame brightness, color, or line-weight strobing across a clip. | Trim unstable frames, apply temporal denoise/stabilize, or re-render from clean static layers. |
| **4** | **Texture Crawling** | Surface patterns (fabric, brick, foliage, grain) swimming/shifting unnaturally across frames. | Lock texture on pre-baked static asset layers; avoid noisy V2V passes on fine patterns. |
| **5** | **Anatomical Inconsistency** | Extra/missing fingers, twisted limbs, detached joints, or impossible head turns. | Reject & regenerate asset immediately; simplify hand/prop pose or switch to clean ECU/OTS framing. |
| **6** | **Unnatural Motion** | Stiff linear sliding, weightless floating, or robotic metronome loops. | Replace linear curves with Bezier/spring-damper easing, staggered timing, and grounded contact shadows. |
| **7** | **Object Duplication** | Unintended cloned props, double coffee mugs, or duplicate background characters. | Reject & regenerate asset with explicit single-object count and clean Master Location Blueprint. |
| **8** | **Background Warping** | Walls, windows, horizon lines, or furniture bending during camera pans/dollies. | Restrict 2.5D camera orbit to `±30°`, use 3-plane parallax separation, or stabilize/re-shoot I2V clip. |
| **9** | **Lip-Sync Mismatch** | Mouth moves during silence or drifts `> 50ms` from spoken syllables/subtitles. | Re-run `uaas_audio_master_clock` (with strict silence gate) and re-sync mouth frames & `.srt`. |
| **10** | **Camera Jitter** | Unintended micro-shaking, choppy frame drops, or nauseating handheld noise. | Smooth camera keyframes (Bezier `AUTO_CLAMPED`), conform uniform FPS, cap Steadicam drift to `±2–4px`. |
| **11** | **Frame Ghosting** | Double-exposure trails or smeared duplicates from faulty optical-flow interpolation. | Disable optical-flow `minterpolate` on fast/hard-cut segments; conform clean native frames. |
| **12** | **Lighting Inconsistency** | Conflicting Key Light directions, opposite shadows, or sudden Kelvin jumps between cuts. | Regenerate mismatched asset with locked light-source direction; match exposure/WB in Color Correction. |
| **13** | **Perspective Distortion** | Unintended wide-angle warping on close-ups or mismatched horizon height vs camera angle. | Re-prompt with explicit lens (`50–85mm` portraits) and matching horizon level (Spec `71`/`72`). |
| **14** | **Visual Artifacts** | White/black alpha cutout halos, garbled AI text, banding, compression blocks, or watermarks. | Apply 1px alpha de-fringe, replace AI-garbled text with clean vector/FFmpeg typography, encode `CRF 18` + `2–5%` grain. |
