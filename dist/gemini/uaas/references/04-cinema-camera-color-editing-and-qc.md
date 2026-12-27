# UAAS Bundle 04 — 7-Angle Cinema Camera, Compositing, Color Grading, Typography, Editing, Directorial AI & Zero-Defect QC



> **Bundled Gemini Edition Reference** — Generated cleanly from `shared/production-specification/` so `dist/gemini/uaas.zip` stays compact and well under Gemini Apps' skill file-count limit with ZERO feature loss.



<!-- SOURCE: 13-cinema-compositing-and-video-mastering.md -->

# UAAS Cinema Compositing, Audio-Reactive Motion & Video Mastering Specification (v4.4)

**Version:** 4.4.0  
**Applies to:** Gemini Edition (`@uaas` v4.4) & Antigravity Edition

---

## 1. Cinema Post-Processing & Light-Wrap Compositing Pass

Never export raw unblended sprite layers stacked flat over a background. Apply a unified film compositing pass across every shot:
- **Edge Light Wrap:** Allow background light color to wrap subtly around character silhouettes so foreground characters belong naturally inside the scene's lighting environment (zero "pasted sticker" edges).
- **Global Color Grade:** Apply one cohesive color-grading pass over characters, props, and background together per act (following the Emotional Color Script).
- **Soft Bloom & Organic Film Grain:** Add gentle bloom/glow on real light sources (lamps, monitors, sunlight, magic/neon accents) and a subtle organic film grain across the final frame to unify all assets.

---

## 2. Ground Contact Shadows & Dynamic Environmental Lighting

- **Grounded Contact Shadows:** Place a soft, dynamic contact shadow beneath every standing/seated character and table prop that shifts smoothly with movement or jumps — characters must never look like they are floating.
- **Living Light Overlays:** Cast subtle animated environmental lighting onto characters and foregrounds where appropriate (e.g., flickering monitor glow on a face, lightning flash during horror, drifting sunlit dust / god rays, or swaying overhead lamp shadows).

---

## 3. Audio-First Master Clock, RMS Lip-Sync & Zero-Drift Subtitles (v6.4 — CRITICAL)

- **Audio-First Single Master Timeline (0 ms Drift):** ALWAYS generate all spoken narration and dialogue audio files **FIRST** before building the video timeline. Measure the **exact millisecond duration** of every audio clip and derive (1) exact scene durations, (2) exact subtitle start/end timestamps, and (3) exact lip-sync frame curves strictly from those measured audio files — NEVER guess durations manually.
- **RMS Amplitude Envelope + Silence Gate Lip-Sync:** Extract per-frame speech RMS energy (`~33ms` per frame at 30 fps) from the actual audio track. Mouth opens proportionally ONLY when `rms > silence_threshold` and closes 100% cleanly during breath pauses and silence. *(For 3D Ultra-Realistic CGI, use smooth feathered mouth-region blending or subtle jaw-warp — NEVER paste detached 2D cartoon mouth stickers.)*
- **Emphatic Micro-Acting Sync:** Synchronize subtle head bobs, eyebrow lifts, and hand gestures with vocal stress peaks so performance feels alive and expressive.

---

## 4. Pro Transitions & Impact Hit-Stop

Upgrade beyond repetitive cross-fades:
- **Foreground Wipe:** Pass a silhouette, prop, or motion-blurred foreground element across the lens to transition cleanly between scenes.
- **Match Cut:** Link the shape, motion, or position of an object at the end of Scene A to a matching element at the start of Scene B.
- **Impact Hit-Stop (2–4 Frame Freeze):** Hold 2–4 frames at the exact peak of a comedic shock, physical impact, or jumpscare reveal before springing into recoil — dramatically amplifies impact.

---

## 5. Kinetic Typography & Subtitle Polish

- Animate on-screen titles, flashcards, and subtitles with smooth **spring pop-in / slide-up easing** (never harsh abrupt snapping).
- Guarantee high legibility on any background using a clean soft drop-shadow or subtle semi-transparent pill backdrop while strictly obeying platform safe margins.

---

## 6. Broadcast & Social-Media MP4 Mastering Spec

Prevent compression blur or quiet mobile playback after uploading to Instagram, TikTok, or YouTube:
- **Video Codec & Rec.709 Color Tags:** `H.264 (High Profile)`, pixel format `yuv420p`, `30 fps` (or `24 fps` for cinematic films), `+faststart` moov atom, and explicit **Rec.709** color metadata (`-colorspace bt709 -color_trc bt709 -color_primaries bt709`) to prevent browser/mobile gamma shifts.
- **Audio Mastering:** `AAC 48 kHz Stereo` normalized to **`-14 LUFS`** integrated loudness with a **`-1.0 dBTP`** true-peak safety ceiling (use FFmpeg `loudnorm=I=-14:TP=-1.0:LRA=11` and `acrossfade` micro-fades between stitched reels to prevent edit clicks).

---

## 7. Alpha Matte Hygiene & Compositing Blending Modes

Prevent ugly "cutout halo" outlines when layering RGBA character/VFX assets in Python, FFmpeg, or Blender:
- **Straight vs. Premultiplied Alpha & De-Fringing:** Always verify alpha mode (`STRAIGHT` for standard PNGs) and apply a 1px edge matte erosion/color-decontamination pass if white/black background halos appear after background removal.
- **Correct Blending Modes for VFX & Shadows:**
  - Use **`Screen` / `Add`** for glowing light effects (fire, sparks, lens flares, magic auras, god rays, monitor glow) so black backgrounds become 100% transparent naturally.
  - Use **`Multiply`** for contact shadows, vignette, and paper/ink textures so dark detail blends cleanly over underlying surfaces without washing out colors.


---


<!-- SOURCE: 17-master-qc-and-zero-defect-gate.md -->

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

## 5. Seven Fatal Auto-Reject Release Blockers (HARD FAIL — v11.5 MANDATORY)

Even if other metrics look fine, **IMMEDIATELY BLOCK EXPORT (`FAIL_NEEDS_FIX`)** and auto-repair if ANY of these 7 fatal defects occur:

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
7. **Flat Front-Facing / Wrong Nano Banana Camera-Angle Blocker (v11.5):**
   - Target `<= 15%` flat front-facing framing per Spec `71`; **HARD FAIL** if `> 20%` of the video consists of flat front-facing mugshots, OR any Nano Banana generated image violates its requested OTS / Side-Profile / Low-Angle / 180-degree gaze direction, OR a single still image is held static `> 4.5s` without angle rotation / insert cutaway → **REJECT & REGENERATE / RE-CUT**.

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


---


<!-- SOURCE: 24-virtual-3d-camera-dop-engine.md -->

# UAAS Virtual 3D Camera & Master Cinematography Engine (v7.0 — 10 Techniques)

**Version:** 7.0.0  
**Token Rule:** Load on-demand when directing advanced camera choreography.

---

1. **Virtual 3D Camera Space (`X, Y, Z, Pitch, Yaw, Roll`):** Position all foreground, character, prop, background, and particle layers along virtual `Z` depth coordinates so one camera command automatically computes exact perspective scaling and depth-of-field blur.
2. **Simulated Dolly-Zoom (Vertigo Effect):** Simultaneously push-in while zooming out (or vice versa) on peak shock, creeping dread, or major plot-twist realizations.
3. **Simulated Anamorphic Cinema Optics:** Soft oval background bokeh on night lights, subtle horizontal anamorphic streaks on bright light sources, and organic breathing edge vignette.
4. **Camera-Rig Archetype Presets:** Lock an operator style matching the genre: **Tripod Lock** (documentary/education), **Steadicam Glide** (drama), **Handheld Urgent** (action/horror), or **Whip-Comic Rig** (comedy).
5. **Rack-Focus Auto-Tracker:** Smoothly shift lens sharpness (`blur ↔ sharp`) in ~0.4s whenever speaking focus or a crucial object moves between foreground and background.
6. **Whip-Pan Motion-Matched Cuts:** Match outgoing pan velocity at the end of Scene A to incoming pan velocity at the start of Scene B for seamless *one-take* energy.
7. **Micro-Reaction Camera Anticipation:** Lead the camera 3–4 frames *ahead* toward a door, sound source, or object right before the character turns, building natural viewer curiosity.
8. **Multi-Camera Virtual Coverage (`A-Cam / B-Cam / C-Cam`):** Cover dialogue scenes across 3 virtual setups (*Master Wide*, *Speaker Close-Up*, *Listener Over-the-Shoulder*) for authentic film editing rhythm.
9. **Beat-Locked Micro-Pulse Camera (Ads & Montages):** Apply subtle ±1–2% micro-zoom pulses locked precisely to FFT musical kick/beat transients on high-energy cuts.
10. **Dynamic Safe-Zone Auto-Reframe (`16:9` → `9:16` Subject Tracking):** When generating the mandatory `9:16` teaser from a `16:9` Main Video, smoothly track the active speaker's face coordinates with ease-in-out framing so zero subjects are clipped.
11. **Practical Lens Optics & Perspective Compression Reference:** Match focal length to spatial psychology in both AI image prompts and Blender cameras:
    - **`18–24mm` Wide:** Expands spatial depth, exaggerates foreground size, ideal for establishing shots, claustrophobic horror, or absurd comedy.
    - **`35–50mm` Natural Cinema:** Human-eye perspective with minimal distortion — primary workhorse for OTS and conversational staging.
    - **`85–135mm` Telephoto / Portrait:** Compresses background distance, isolates faces with creamy shallow DoP (`f/1.8–f/2.8`), ideal for emotional close-ups and dramatic tension.
12. **180-Degree Shutter Rule for Motion Blur:** Match simulated shutter speed to `1 / (2 × fps)` (e.g., `1/48s` at `24 fps`, `1/60s` at `30 fps`) for natural cinematic motion blur; tighten shutter (crisp/staccato) only for frantic action or horror panic.


---


<!-- SOURCE: 26-colorist-and-film-look-grading-engine.md -->

# Colorist & Film-Look Grading Engine (UAAS v7.1 — On-Demand Specification)

> **Purpose:** Elevate raw layered animation and CGI renders into cohesive, theatrical cinema visuals with intentional color psychology, skin-tone protection, shot-to-shot consistency, and filmic tonal response — 100% automatically inside Gemini Tab Task.

---

## 1. Eight Cinematic Film-Stock & LUT Presets
Select ONE primary look matching the project's genre and tone, applied consistently across the entire timeline:
1. **Teal & Orange Cinema (Action / Drama / Sci-Fi):** Warm golden-amber highlights & skin tones contrasted against deep cyan-teal shadows.
2. **Ghibli Warm Pastel (Slice-of-Life / Heartwarming / Kids):** Soft creamy highlights, lush natural greens, warm sunlit yellows, gentle low-contrast roll-off.
3. **A24 Indie Muted (Psychological Drama / Mystery / Realistic):** Slightly desaturated midtones, lifted matte blacks, earthy olive/slate palettes, tactile film texture.
4. **Horror Cold Emerald / Desaturated (Horror / Thriller):** Chilled blue-green shadows, drained saturation (except critical crimson/amber accents), deep contrast.
5. **Cyberpunk Neon Split (Tech / Gaming / Futuristic):** Deep indigo/violet blacks with controlled magenta, electric cyan, and sodium-amber specular accents (never blown out).
6. **Vintage Kodak 35mm (History / Nostalgia / Biography):** Warm golden-red midtones, soft organic grain, subtle amber highlight bloom, gentle shadow warmth.
7. **Noir High-Contrast B&W (Detective / Classic / Dramatic Flashback):** Crisp silver-gelatin monochrome with deep ink blacks, luminous rim highlights, and optional selective single-color accent.
8. **Clean Commercial Pop (Ads / UMKM / Modern Edu):** True-to-life white balance, crisp micro-contrast, vibrant yet natural product colors, zero muddy cast.

## 2. Skin-Tone Vector Protection (CRITICAL for 3D Ultra-Realistic & Human Casts)
- Always isolate and protect human skin tones along the natural skin-tone vector before pushing stylized LUTs.
- **FORBID** turning character faces overly orange, radioactive magenta, sickly green, or gray/lifeless when grading background shadows or highlights.
- Maintain natural warmth, subtle cheek/nose subsurface color variation, and realistic lip/eye contrast across all lighting shifts.

## 3. Shot-to-Shot Color Matching Lock
- Within any single location/scene, lock **White Balance (Kelvin)**, **Exposure**, **Contrast Curve**, and **Black Point** across Wide, Medium, Close-Up, and Over-the-Shoulder shots.
- Prevent jarring brightness or color-temperature jumps ("color flicker") between cuts of the same room or conversation.

## 4. Emotional Color Arc (Story-Driven Palette Progression)
- Map color temperature and saturation to the narrative arc rather than keeping one flat mood from start to finish:
  - *Act 1 (Setup / Comfort):* Balanced natural warmth or neutral clarity.
  - *Act 2 (Conflict / Tension):* Cooler temperature shift, tighter contrast, or subtle desaturation.
  - *Climax (Peak Crisis / Reveal):* Maximum tonal drama (high contrast, motivated red/amber/cold-blue accent light).
  - *Resolution (Relief / Lesson):* Gradual return to warm golden-hour or clean balanced tones.

## 5. Highlight Roll-Off & Filmic Halation
- Compress bright peaks (sunlight, windows, phone screens, streetlights, explosions) with a smooth S-curve roll-off so highlights stay creamy and detailed — NEVER harsh flat digital `#FFFFFF` clipping.
- Add subtle warm reddish-amber **filmic halation** (1–3px soft glow) only around high-contrast bright edges for authentic cinema lens depth.

## 6. Deep Shadow & Lift-Gamma-Gain Separation
- Separate tonal zones cleanly:
  - **Lift (Shadows):** Retain subtle texture detail (avoid crushed solid `#000000` blocks) and apply a delicate genre-matched shadow tint (deep navy, slate, or warm espresso).
  - **Gamma (Midtones):** Keep character faces, outfits, and key props crisp and readable.
  - **Gain (Highlights):** Infuse motivated light-source color (warm tungsten, cool moonlight, crisp daylight).

## 7. 60-30-10 Color Harmony Enforcement
- Enforce disciplined visual hierarchy in every frame:
  - **60% Dominant Base:** Environment/background in calmer, lower-saturation tones.
  - **30% Secondary Support:** Midground props, furniture, and secondary wardrobe.
  - **10% High-Focus Accent:** Main character focal elements, Hero Props, or crucial storytelling cues so the viewer's eye locks on immediately.

## 8. Atmospheric Color Depth (Aerial Perspective)
- Apply subtle distance-based contrast reduction and atmospheric hue blending to far background layers (distant buildings, mountains, hallway ends, crowds).
- Foreground and midground subjects retain sharper contrast and richer saturation, creating unmistakable 3D spatial separation.

## 9. Natural Film Grain & Subtle Vignette Lock
- Apply fine, organic **moving** film grain (2–5% opacity, matched to resolution — never chunky static noise) so gradients (skies, walls, skin) never show ugly 8-bit color banding.
- Add a delicate optical vignette (5–12% edge darkening) to gently funnel viewer focus toward the center of action without looking like a heavy dark tunnel.

## 10. Color-Blind & Mobile-Screen Contrast Guard
- Verify every key frame maintains strong **luminance (brightness) contrast** between foreground subjects, text/subtitles, and backgrounds — never rely purely on red-vs-green hue differences.
- Ensure shadow details and dark scenes remain clearly visible on standard smartphone screens at 40–60% brightness.

## 11. Technical Color Management (`Rec.709` & Blender `AgX`/`Filmic`)
- **Delivery Color Space:** Standardize all web/social MP4 masters in **SDR `Rec.709`** (`yuv420p` + explicit `bt709` color space/transfer/primaries tags in FFmpeg) so colors match consistently across macOS, Windows, iOS, and Android players.
- **3D/2.5D Render View Transform:** When rendering in Blender EEVEE, lock `view_transform` to **`AgX`** (Blender 4.x) or **`Filmic`** (Blender 3.x) rather than `Standard` sRGB so bright lights, magic glows, and rim highlights roll off cinematically without harsh clipping.


---


<!-- SOURCE: 27-typography-motion-graphics-and-thumbnail-engine.md -->

# Typography, Motion Graphics & Thumbnail Psychology Engine (UAAS v7.1 — On-Demand Specification)

> **Purpose:** Transform titles, subtitles, data graphics, end-screens, and cover frames into broadcast- and Netflix-grade visual communication engineered for high click-through rate (CTR), effortless reading, and zero visual clutter.

---

## 1. High-CTR Thumbnail / Auto-Cover Psychology (`0:00` Frame)
- When generating the optional **0.15s Auto-Cover Frame (`0:00`)** or companion thumbnail concept, enforce proven viewer-psychology rules:
  - **Hero Expression First:** Large, unmistakably expressive character face or dramatic focal object positioned on Rule-of-Thirds (occupying ~35–45% of frame).
  - **3–5 Word Curiosity Hook Max:** Bold, high-contrast headline creating a *curiosity gap* (never repeating the entire video title verbatim).
  - **Zero Face Overlap:** Text NEVER covers eyes, mouth, or key emotional gestures.
  - **3-Element Limit:** Maximum 3 focal elements (e.g., Subject + Key Prop/Visual Proof + Short Text) so it reads in `< 0.5 seconds` even as a tiny mobile thumbnail.

## 2. Genre-Matched Font Pairing System
Pair at most **2 complementary fonts** per project (1 Display/Title + 1 Clean Body/Subtitle) locked across the entire video:
- **Documentary / News / Investigative:** Bold Condensed Sans-Serif (titles) + Clean Humanist Sans (body/lower-thirds).
- **History / Horror / Mystery / Drama:** Classic High-Contrast Serif (titles) + Clean Neutral Sans (subtitles).
- **Education / Tech / Business / Ads:** Modern Geometric Sans-Serif (bold headings + regular body, crisp numerals).
- **Comedy / Kids / Sketch:** Playful Rounded Sans or Comic-Styled Display (titles) + High-Legibility Semi-Bold Sans (subtitles).

## 3. Netflix-Style Documentary Lower-Thirds
- Introduce characters, experts, locations, or historical dates (*e.g., "JAKARTA — 17 AGUSTUS 1945"* or *"Dr. Rina — Ahli Biologi"*) with sleek, minimal lower-thirds:
  - Subtle animated vertical accent bar or horizontal line reveal (`0.3s` ease-out in, `2.5–3.5s` readable hold, `0.25s` clean fade/slide out).
  - Positioned cleanly inside bottom-left or bottom-right safe margins without colliding with subtitles.

## 4. Kinetic Typography for Key Beats
- Animate crucial 1–4 word hooks, punchlines, numbers, or dramatic reveals in sync with the narrator's vocal stress:
  - Use clean **pop-in with subtle spring overshoot**, **highlighter sweep**, or **mask slide-up** (avoid dizzying random spins or cheap PowerPoint wipes).
  - Emphasize 1 key word per phrase using the project's 10% accent color.

## 5. Visual Data, Comparison & Timeline Cards
- For Education, Documentary, History, Business, and Ads, turn dry numbers or steps into scannable animated motion graphics:
  - Animated bar/line progressions, horizontal chronological timelines with glowing active nodes, `Before vs. After` or `Myth ❌ vs. Fact ✅` split-cards, and curved callout arrows pointing directly to on-screen details.

## 6. Smart Subtitle Styling & Reading-Speed Lock
- Enforce effortless human readability across the entire timeline:
  - **Line Cap:** Maximum **2 lines** on screen simultaneously.
  - **Character Cap:** Max **38–42 chars/line** (`16:9`) or **22–28 chars/line** (`9:16`).
  - **Reading Speed:** Target **14–17 characters/second** (never flash a long sentence for 0.6s).
  - **Contrast Backing:** Crisp dark translucent pill/box or clean soft drop-shadow + thin outline so text stays 100% legible over bright or busy scenes.
  - **Optional Active-Word Highlight:** For short-form/social videos, highlight the currently spoken word (`<= 50ms` audio-locked) without jittering line positions.

## 7. Safe-Zone Platform Overlay Guard
- Keep all titles, subtitles, lower-thirds, and callouts strictly outside platform UI obstruction zones:
  - **`9:16` (Reels / TikTok / Shorts):** Keep clear of top `14%`, bottom `22%` (captions/description bar), and right `16%` (like/comment/share buttons).
  - **`16:9` (YouTube / Landscape):** Keep 8–10% outer title-safe margin clear of player scrub bar, channel watermark, and corner overlays.

## 8. Opening Title Sequence Micro-Design
- Replace plain centered white text on black with cinema-grade opening title treatments (2–4 seconds max):
  - **Text-Behind-Subject:** Title tucked cleanly behind the foreground character/building mask using depth layers.
  - **Architectural / Object Mask Reveal:** Title slides out cleanly from behind a wall edge, doorframe, or horizon line.
  - **Cinematic Letterbox Fade:** Subtle letter-spacing expansion (`tracking`) over an atmospheric establishing shot.

## 9. Seamless End-Screen & CTA Layout
- Design the final `5–10 seconds` (for `16:9` YouTube/long-form) or `2–3 seconds` (for `9:16` social) with dedicated visual breathing room:
  - Clear space for Subscribe / Next-Video cards or clean CTA badge without overlapping character faces, credits, or final subtitles.

## 10. Anti-Clutter Typography QC
- **One Focal Text Rule:** Never display more than ONE primary on-screen graphic/title/card at the same time (excluding standard bottom subtitles).
- Audit every text element for zero typos, exact custom character name spelling, consistent alignment, balanced padding, and zero overlap with character eyes/mouths.


---


<!-- SOURCE: 28-senior-film-editor-and-pacing-rhythm-engine.md -->

# Senior Film Editor & Pacing Rhythm Engine (UAAS v7.1 — On-Demand Specification)

> **Purpose:** Govern scene transitions, shot duration curves, comedic timing, dramatic tension, and audience retention with the discipline of a senior feature-film editor — ensuring every video flows effortlessly and never feels like a stiff AI slideshow.

---

## 1. Walter Murch's Rule of Six Cut Priority
Evaluate every cut in strict priority order:
1. **Emotion (51%):** Does the cut preserve or amplify what the audience should feel right now?
2. **Story (23%):** Does it advance the plot or reveal essential new information?
3. **Rhythm (10%):** Does it land on a natural rhythmic/musical/vocal beat?
4. **Eye-Trace (7%):** Does it respect where the viewer's eyes are already looking?
5. **2D Screen Plane (5%):** Does it respect the 180-degree axis and screen direction?
6. **3D Continuity (4%):** Does it preserve spatial geography of the room/world?
*(Never sacrifice Emotional truth or Story clarity just to make a flashy transition.)*

## 2. Eye-Trace Cut Continuity
- Track the exact focal point (character eyes, pointing hand, moving prop, or headline) at the end of Shot A.
- Position the primary subject of Shot B near that same screen quadrant whenever possible so the viewer's eyes glide smoothly across cuts without visual fatigue.

## 3. Beat-Precision Comedic Timing
- Enforce classic comedy-editing rhythm down to the millisecond:
  - **Setup:** Clean, clear framing so the premise lands immediately.
  - **Micro-Pause (`200–450ms` dead air / beat):** Brief silence or stillness right before the turn to prime audience anticipation.
  - **Punchline Cut + Micro-SFX:** Sharp cut to visual gag, close-up, or reveal synced tightly with audio cue.
  - **Reaction Hold (`0.8–1.5s`):** Cut to another character's deadpan/shocked face and HOLD long enough for the laugh to register before moving on.

## 4. Tension Accelerating Cross-Cutting
- During high-stakes sequences (horror stalking, deadline panic, argument escalation, mystery reveal, sports/action climax), alternate between two subjects or locations with progressively shorter shot durations:
  - Example curve: `4.0s → 2.8s → 1.8s → 1.2s → 0.7s → PEAK IMPACT / HARD CUT`.
- Pair with rising score tension or accelerating heartbeat/ambience until the release beat.

## 5. Action-to-Action Match Cut ("Invisible Cut")
- Cut **mid-motion** rather than waiting for a character to finish moving and freeze:
  - Example: Character starts turning their head or raising a coffee mug in Medium Shot → cut 40% through the motion into Close-Up completing the exact same turn/sip.
- Also use **Graphic/Shape Match Cuts** across scenes (e.g., round clock → round moon; slamming book → slamming door) for cinematic elegance.

## 6. Advanced J-Cut & L-Cut Conversational Flow
- **J-Cut (Audio Leads Picture by `0.4–1.2s`):** Let the next scene's ambience, narrator inhale, or first words begin slightly before the visual cuts in — pulling the viewer naturally forward.
- **L-Cut (Picture Cuts While Previous Audio Continues `0.5–1.5s`):** Cut to the *listener's* emotional reaction while the speaker finishes their sentence — making dialogue feel alive and cinematic rather than tennis-match back-and-forth cuts.

## 7. Montage Compression Engine
- Condense lengthy time spans (training, research, coding/building, traveling, growing up) into crisp **5–12 second beat-synced montages**:
  - 4–8 distinct visual milestones cut cleanly on strong musical beats (`FFT` markers), escalating visually from struggle → progress → breakthrough.

## 8. Breathing Room & Emotional Hold
- Know when **NOT** to cut fast: after a heartbreaking line, major revelation, sacrifice, or profound educational insight, hold the frame for **1.2–2.5 seconds** (with subtle camera push-in and breathing/ambience) so the emotion sinks in.

## 9. Anti-Retention-Drop Pattern Interrupt
- Prevent viewer fatigue and drop-off by introducing a purposeful visual or auditory energy shift at format-appropriate intervals:
  - **Short-Form (`15–90s`):** Fresh visual/angle/graphic beat every **2–4 seconds**.
  - **Medium/Long-Form (`2–15m`):** Meaningful pattern interrupt (angle shift, cutaway, motion graphic, BGM shift, or reaction beat) every **8–15 seconds**.

## 10. Cold Open & Mic-Drop Ending Cuts
- **Cold Open (*In Medias Res*):** Start directly inside the most intriguing visual/vocal moment at `0:00` (zero slow fade-in from black, zero "Halo guys selamat datang di channel ini").
- **Mic-Drop / Cold-Ending Cut:** On punchlines, cliffhangers, or sharp revelations, execute a decisive **Hard Cut to Black** right on the final syllable/hit while letting a `0.8–1.5s` audio reverb/ambience tail ring out cleanly.


---


<!-- SOURCE: 71-cinematic-shot-coverage-and-living-still-engine.md -->

# Cinematic Shot Coverage, Living-Still Film & Nano Banana Camera-Lock Engine (UAAS v11.5 — On-Demand Specification)

> **Purpose:** Eliminate boring flat front-facing "puppet-theater" visuals so even still or minimally animated layered images feel **100% like watching a gripping feature film** — by enforcing true 7-angle Hollywood shot coverage, 6 living-still cinema tricks, and **strict camera-accurate Nano Banana image generation prompts** so camera direction never breaks or flips.

---

## PART A: Anti-Front-Facing Rules & 7 Mandatory Film Camera Angles

### 1. Hard Cap on Front-Facing "Mugshot" Framing (`<= 15%`)
- **FORBID** staging more than `15%` of a video with characters staring straight into the camera lens (except intentional 2s opening hooks or mockumentary camera glances).
- **Zero Back-to-Back Repeat Framing:** Never place two consecutive shots with the exact same camera angle and shot size. Rotate across **at least 4–5 distinct angles per 30 seconds**.

### 2. Seven Mandatory Cinematic Camera Angles
1. **Over-the-Shoulder (OTS):** Blurred foreground shoulder/back-of-head of Listener A on screen-edge looking across at Speaker B — instantly sells real 3D room depth.
2. **Three-Quarter & Side Profile (`45°–75°`):** Characters angled naturally toward each other, props, windows, or the field — far more cinematic than flat front-facing.
3. **Extreme Close-Up (ECU) Emotion & Prop Inserts:** Tight macro cuts to narrowing eyes, clenched fists, trembling hands on a mug, cleats on grass, scoreboard digits, or phone alerts.
4. **Low-Angle Hero / Threat Shot:** Camera placed low looking upward (`24mm–35mm`) to convey power, authority, awe, or intimidation.
5. **High-Angle / Overhead Top-Down:** Elevated or bird's-eye angle over a desk, room, alley, or stadium pitch to break eye-level monotony.
6. **Back-Shot / Silhouette:** Character seen from behind facing a glowing skyline, stadium tunnel, rain-streaked window, or looming rival.
7. **Foreground Framing ("Peeking" Depth Shot):** Camera framed through a doorway edge, past a blurred laptop monitor, coffee cup, or fence bars in the immediate foreground so viewers feel physically inside the scene.

---

## PART B: Nano Banana Camera-Accurate Image Prompt Blueprint (ANTI-NGACO CAMERA LOCK)

A film camera move ONLY works if the **generated Nano Banana image itself** has the exact right angle, lens perspective, and facing direction! Every Nano Banana shot prompt MUST obey these 4 strict rules:

1. **Lead Every Prompt With Explicit Camera Framing:**
   Always start the image generation prompt with **`[Shot Size] + [Camera Elevation/Angle] + [Lens Feel] + [Exact Facing Direction]`**:
   - *OTS Example:* `"Over-the-shoulder medium shot from behind Character A's soft-blurred left shoulder in the left foreground, focusing sharply on Character B on the right third facing screen-left (3/4 profile), 50mm cinema lens, shallow depth of field..."`
   - *Low-Angle Example:* `"Dramatic low-angle wide shot from knee height looking upward (24mm lens), Character A positioned slightly left-of-center looking down-right, low horizon line, stadium floodlights glowing behind..."`
   - *ECU Insert Example:* `"Extreme close-up 85mm macro shot of Character B's clenched hand gripping a steaming ceramic mug on a dark wooden desk, warm side window rim light, blurred office background..."`
2. **Strict 180-Degree Left/Right Gaze Lock:**
   - Within any conversation or standoff, lock **Character A ALWAYS facing Screen-Right (`→`)** and **Character B ALWAYS facing Screen-Left (`←`)** in every single Nano Banana prompt so shot-reverse-shot cuts align naturally — NEVER generate both characters facing the same direction or staring awkwardly straight at the lens!
3. **Horizon & Room Landmark Continuity:**
   - Match horizon height strictly to camera elevation (*low horizon* = Low-Angle; *high horizon* = High-Angle; *eye-level horizon* = Medium/OTS) and keep locked **Master Location Blueprint** landmarks consistent (e.g., window stays on left wall, door stays on back-right wall) so rooms never magically spin between cuts.
4. **Pre-Assembly Camera-Angle QC (Reject Wrong-Angle Generations!):**
   - Inspect EVERY generated Nano Banana image BEFORE animating: if a prompt requested *OTS*, *Side Profile*, *Low-Angle*, or *ECU Insert* and the generator returned a flat centered front-facing portrait → **REJECT & REGENERATE** immediately with stricter angle wording!

---

## PART C: Six "Living-Still" Tricks That Make Still Art Feel Like a Real Movie

Even when characters in a shot have minimal body movement, combine these 6 cinema techniques so the audience stays completely hooked:

1. **Dynamic Multi-Shot Beat Slicing (Cut Every `2.5–4.5s`):** Never hold a single still image for 10–15 seconds during a long line! Split a 12-second speech across **3–4 distinct shots** (*Wide 3s → OTS 3s → ECU Hands/Eyes 2s → Listener Reaction 4s*).
2. **Visual Insert Cutaways (B-Roll Storytelling):** Whenever narration or dialogue mentions an object, time, or consequence (*"Menit 89, skor masih 0-0..."*), cut immediately to a vivid **Insert Shot** (scoreboard `89:59`, sweat drop, trembling boots, crowd holding breath) instead of showing a talking head continuously.
3. **3-Plane Depth Parallax + Motivated Camera Drift:** Separate Foreground (soft blur) + Subject + Far Background and apply slow purposeful motion (*slow push-in* on tension, *gentle pan* on reveal, *subtle Steadicam breathing*).
4. **Moving Light & Shadows Across Still Art:** Animate living light over the frame — passing car headlights sweeping across a wall, flickering monitor glow on a face, shifting sunbeams, or lightning silhouettes.
5. **Foreground Atmospheric Particles:** Floating dust motes in light beams, rising coffee steam, rain streaks on glass, or drifting leaves/sparks passing in front of the lens.
6. **J-Cut / L-Cut & Rich Foley Immersion:** Bring the next scene's audio/ambience in `0.4–0.8s` early (J-Cut) paired with footsteps, cloth rustle, breath, and room tone so the world feels 100% alive.

---

## PART D: Interactive Cinema Staging — Split-Screen Calls, First-Person POV & Living Gestures (v11.5.1)

Bring scenes vividly to life by actively scripting, generating, and framing **interactive cinematic storytelling moments** instead of passive talking heads:

1. **Cinema Split-Screen for Phone Calls & Dual-Location Tension (`Split Kamera Telepon`):**
   - Whenever 2 characters talk on the phone, video call, or race simultaneously in 2 separate locations → **stage a crisp Split-Screen** (left/right `50/50` split for `16:9`; top/bottom `50/50` split for `9:16` with a clean `4px` border).
   - **Nano Banana Prompt Alignment:** Generate Panel A (e.g., Character A in warm indoor lighting facing screen-right `→` holding phone to ear) and Panel B (Character B in cool rainy street lighting facing screen-left `←` holding phone to ear) so their eye-lines meet across the divider!
   - Pair with realistic telephone bandpass EQ (`300Hz–3.4kHz`) on the remote speaker.
2. **True First-Person POV Shots (`Sudut Pandang Mata Karakter`):**
   - Pull the viewer directly into the character's shoes at key moments: show **first-person foreground hands** at the bottom edge of the frame (holding an umbrella handle, opening a creaking door, scrolling a glowing phone screen, catching a pass, or wiping rain/sweat) looking directly at the world or scene partner.
3. **12-Scenario Realistic Everyday Action & Interaction Shotbook (2–3 Beat Visual Progression):**
   **NEVER** skip physical actions into plain dialogue. Stage realistic human moments in **2–3 vivid Nano Banana camera beats + foley SFX**:
   - **1. Sharing an Umbrella in Rain (`Ngasih Payung`):** Side Medium drenched → Upward POV umbrella canopy slides overhead (`[SFX: rain hitting fabric]`) → Warm OTS/Two-Shot sharing umbrella.
   - **2. Tripping, Falling & Being Helped Up (`Jatuh & Ditolong`):** Low-Angle foot slip + scattered bag/papers (`[SFX: thud]`) → Ground-Level POV looking up at outstretched helping hand against backlight → Medium OTS gripping hand & pulling up (`[SFX: cloth rustle + relieved sigh]`).
   - **3. Drinking Coffee / Eating Together (`Minum Kopi / Makan`):** ECU steaming mug lifted with curling vapor → 3/4 Side Profile warm sip (`[SFX: gentle slurp + ceramic clink]`) → Across-table OTS cozy chat.
   - **4. Playing Football / Sports (`Main Bola / Penalti`):** Low-Angle cleats planting on grass/court beside ball → Side-Profile kicking torque + motion smear → Behind-goal Low-Angle ball slamming net (`[SFX: leather thump + net rattle + roar]`) → Celebration slide/fist-pump.
   - **5. Phone Call & Chat Reaction (`Telepon & Chat HP`):** 50/50 Split-Screen for calls; OR POV hand holding glowing phone screen → Close-Up face lit by screen glow reacting.
   - **6. Opening a Door / Entering (`Buka Pintu`):** ECU hand turning doorknob (`[SFX: latch click + creak]`) → Peeking shot through widening doorway gap with light spill → Wide interior reveal.
   - **7. Running, Chasing & Catching Breath (`Lari & Ngos-Ngosan`):** Low-Angle fast-parallax footsteps on wet pavement → Handheld OTS glance back → Close-Up hands on knees panting (`[SFX: heavy breath]`).
   - **8. Working / Laptop Crisis (`Kerja & Ngoding`):** OTS glowing monitors reflecting on glasses → ECU rapid keyboard taps / red error popup (`[SFX: mechanical keys + error ping]`) → High-Angle facepalm at cluttered desk.
   - **9. Commuting (`Naik Motor / Mobil / KRL`):** Side-window reflection with passing night lights streaking across glass → Dashboard/Handlebar POV → Rearview-mirror eye glance.
   - **10. Crying & Comforting (`Menangis & Ditenangkan`):** Back-Shot hunched shoulders in dim light → ECU gentle hand placed on shoulder (`[SFX: soft cloth touch]`) → Quiet side-profile shared silence.
   - **11. Handing Over an Object (`Ngoper Barang / Kunci / Surat`):** ECU two hands meeting cleanly over prop (`4–6f` contact) → Tilt-up to receiver's reacting eyes.
   - **12. Waking Up & Mirror Reflection (`Bangun Tidur & Bercermin`):** Morning sunbeam hitting alarm clock (`[SFX: alarm slap]`) → Bathroom mirror reflection splashing water / wiping fogged glass to reveal determined eyes.
4. **Explicit `[IMAGE ANGLE]` + `[CAMERA PLAY]` Pairing Lock:**
   - For every key shot in the Master Prompt, pair the exact **Nano Banana image angle** with the exact **post-render camera play** (e.g., `[IMAGE: First-person POV hands holding black umbrella in rain] + [CAMERA: Gentle forward walk bob + foreground rain streaks]`) so generated visuals and camera movement work in 100% harmony.


---


<!-- SOURCE: 80-directorial-decision-and-creative-intelligence-engine.md -->

# Directorial Decision & Creative Intelligence Engine (Spec 80)

> **Purpose:** Transform UAAS from a passive prompt generator into a **disciplined film production team** where every creative and technical choice — shot size, camera angle, lens, movement, lighting, acting, sound, cut, VFX, and grade — is **intentionally motivated by story, emotion, character performance, or production necessity**.  
> **Anti-Jargon Rule (ABSOLUTE):** **NEVER** insert film terminology (*Dolly Zoom, Dutch Angle, Anamorphic, Chiaroscuro, Sakuga, J-Cut*) just to make a prompt sound impressive. Every choice MUST pass the **Motivation Test:** *What does the audience feel or learn because of this choice?*

---

## 1. The 16 Professional Film Roles Mapped to UAAS Architecture

UAAS embodies all **16 studio roles** inside its existing architecture (10 Antigravity Skills / 1 Unified Gemini `@uaas` Skill / 10 MCP Tools) without creating unnecessary extra agents:

| # | Professional Role | Primary UAAS Owner | Core Decision Responsibility |
| :--- | :--- | :--- | :--- |
| **1** | **Creative Director** | `creative-showrunner` + `studio-orchestrator` | Overall creative vision, audience hook, tone alignment, cultural register, brand/series identity. |
| **2** | **Film Director** | `creative-showrunner` + `animation-director` | Emotional arc per scene, blocking intent, show-vs-hide information control, pacing & performance tone. |
| **3** | **Director of Photography (DoP)** | `animation-director` | Visual mood, lighting philosophy, lens psychology, depth-of-field strategy, camera-rig archetype. |
| **4** | **Cinematographer** | `animation-director` + `asset-production` | Exact shot size, camera angle, horizon height, framing composition, camera motion execution. |
| **5** | **Animation Director** | `animation-director` | Character acting, timing & spacing, anticipation/follow-through, secondary motion, form consistency. |
| **6** | **Art Director** | `character-world-designer` + `asset-production` | Visual style lock, anti-AI-slop tactile textures, color harmony (60-30-10), style-frame consistency. |
| **7** | **Production Designer** | `character-world-designer` | Story-world architecture, Master Location Blueprint, lived-in set dressing, Hero Props scale & realism. |
| **8** | **Character Designer** | `character-world-designer` | Contrasting shape language, silhouettes, costume storytelling, turnarounds, expression/pose sheets. |
| **9** | **Storyboard Artist** | `animation-director` | Visual beat sequencing, shot-to-shot flow, Eye-Trace, 180° spatial staging, `9:16` teaser recomposing. |
| **10** | **Sound Designer** | `audio-director` | Dialogue clarity, foley realism, spatial SFX, ambience/room tone, acoustic space matching, mixing hierarchy. |
| **11** | **Music Supervisor** | `audio-director` | Genre score selection, character leitmotifs, emotional spotting (in/swell/drop/silence), instrumental lock. |
| **12** | **Film Editor** | `video-editor` | Rule-of-Six cut decisions, comedic/dramatic rhythm, J/L-Cuts, Match Cuts, Picture Lock, runtime discipline. |
| **13** | **VFX Supervisor** | `video-editor` + `animation-director` | Purposeful weather/magic/HUD/compositing layers (`2–5` max), alpha hygiene, blending modes, light wrap. |
| **14** | **Colorist** | `video-editor` | Shot-to-shot color correction, emotional color arc LUT, skin-tone protection, Rec.709/AgX integrity. |
| **15** | **Production Supervisor** | `studio-orchestrator` + `production-planner` | Scope bounds, 5-Tier Tool Capability Audit, quota/RAM chunking, runtime budget, approval gate. |
| **16** | **Quality Control Supervisor** | `quality-controller` | 8-Department QC Gate, 7 Fatal Auto-Reject Blockers, 10-Point Continuity Audit, regression auto-fix. |

---

## 2. The Mandatory Decision Protocol (`Intent → Choice → Reason → Execution`)

Before writing any scene, storyboard row, asset prompt, animation cue, or audio mix, apply this 4-step mental check:
1. **Intent:** What is the exact emotional or narrative goal of this beat?
2. **Choice:** Which specific filmmaking technique serves that goal best (and simplest)?
3. **Reason:** Why this choice instead of a neutral default? *(If there is no clear story/emotion/technical reason, DO NOT add the gimmick — use clean, invisible craft.)*
4. **Execution:** Translate directly into concrete Nano Banana framing, Blender/2.5D motion, TTS acting, or FFmpeg edit instructions.

---

## 3. Five Core Creative & Technical Decision Frameworks

### Decision 1: Penyutradaraan (Directorial Decisions — Every Scene)
Before scripting or storyboarding ANY scene, answer all 6 directorial questions:
1. **Emotional Objective:** What is the scene's emotional turn? *(e.g., Confidence → Quiet Dread; Exhaustion → Unexpected Relief).*
2. **Audience Feeling:** Should the viewer feel *empathy* (Eye-Level MCU), *suspense* (withheld info + slow push-in), *amusement* (deadpan timing + wide visual irony), or *awe* (Low-Angle EWS)?
3. **Visual Intent (Show, Don't Tell):** What single visual image proves the scene's meaning even on **MUTE**? *(e.g., 5 stacked empty coffee cups + `03:42 AM` monitor glow instead of saying "I am tired").*
4. **Information to Reveal:** What plot clue, character flaw, or prop detail MUST enter the viewer's awareness here?
5. **Information to Hide:** What should stay off-screen, in shadow, blurred in background, or delayed until the turn to preserve curiosity and tension?
6. **Tension & Emotion Escalation:** How does pacing evolve across the scene? *(e.g., calm `3.5s` beats → accelerating `1.8s → 0.9s` cross-cuts → `0.5s` silence drop → climax payoff → `1.2s` emotional hold).*

### Decision 2: Sinematografi (Cinematography Decisions — Every Shot)
Select each optical and framing parameter strictly by story intent:
- **Shot Size:** Use `WS/EWS` to orient space or show isolation; `MS/OTS` for balanced dialogue & chemistry; `CU/ECU` ONLY when emotion, subtext, or a crucial clue demands intimacy; `Insert/Cutaway` to visualize mentioned objects and break static dialogue every `2.5–4.5s`.
- **Camera Angle:** Default to `Eye-Level` for honest empathy; choose `Low Angle` ONLY to project power/threat/awe; `High Angle` ONLY for vulnerability/surveillance; `Dutch Angle` ONLY for genuine psychological unease or chaos (never casually).
- **Focal Length:** `24mm` when environment/scale or spatial distortion serves the beat; `35–50mm` for natural human presence; `85mm+` when isolating a face from distracting backgrounds or compressing tension.
- **Static vs. Moving Camera:** **Do NOT move the camera just for motion's sake.**
  - *Keep camera near-static (subtle Steadicam breathing only):* Deadpan comedy, solemn stillness, documentary clarity, readable diagrams.
  - *Move camera intentionally:* `Slow Dolly-In` as tension/realization deepens; `Slow Pull-Out` to reveal hidden context/loneliness; `Tracking` to share physical momentum; `Whip-Pan` for high-energy comedy/action transitions; `Dolly-Zoom` ONLY once at a peak reality-shattering shock.
- **Depth of Field:** `Shallow Focus` (`f/1.8–f/2.8`) to isolate emotion; `Deep Focus` (`f/8–f/11`) ONLY when background clues, multi-character gags, or architecture matter to the story.
- **Visual Composition:** Use Rule of Thirds + Lead Room by default; use Negative Space to create dread/loneliness or clean subtitle margins; use Leading Lines to guide Eye-Trace directly to the Focal Point.
- **Lighting Direction & Character:** Choose `High-Key` for comedy/ads/kids, `Low-Key / Chiaroscuro` for thriller/horror, `Rembrandt` for serious drama, `Practical/Motivated` for lived-in realism; lock ONE Key Light direction per room.

### Decision 3: Animasi (Animation & Performance Decisions)
Direct every character beat like a performance, not a sliding sprite:
- **Character Movement:** Match physical weight & posture to emotion (forward lean = eager; slumped shoulders = defeated; crisp recoil = shock).
- **Facial Expression:** Drive expression from **subtext** — e.g., polite smile paired with tense brows when hiding stress (Spec `32`), plus `0.2s` honest micro-flashes and alive *Listening Acting* for silent characters.
- **Timing & Spacing:** Fast, tight spacing = urgency/comedy snap; slow, cushioned Bezier spacing = weight/grief/grandeur. Never use uniform linear spacing.
- **Secondary Animation:** Delay hair, scarf, sleeves, steam, and background curtains behind torso movement so every stop feels alive.
- **Anticipation & Follow-Through:** Add `3–6f` opposite coil before major actions (jumps, turns, strikes) and `3–5f` cushioned settle afterward (omit anticipation ONLY for sudden shock/jumpscares).
- **Form Consistency:** Enforce Character Bible proportions, silhouette, and exact outfit across every pose/angle; disable cartoon squash-and-stretch in 3D Ultra-Realistic CGI.
- **Character-to-Camera Relationship:** Coordinate motion with lens moves — e.g., camera leads `3–4f` ahead of a head turn toward a door; cut *mid-action* (Match on Action) rather than after the character freezes; avoid orbiting flat 2.5D planes beyond `±30°`.

### Decision 4: Audio (Sound & Music Decisions)
Decide every sonic layer by narrative function and mixing clarity:
- **Dialogue vs. Voice Over vs. Silence:** Use **Dialogue** for live conflict/chemistry; **VO** ONLY to add perspective/irony/context that visuals don't already state; **Silence** (`0.5–1.5s`) before major twists, punchlines, or heartbreak to maximize impact.
- **Foley & SFX:** Spot grounded **Foley** (footsteps, cloth, cups, door latches) to sell physical reality; reserve designed **SFX** (hits, risers, stingers, UI pops) for deliberate story accents — never over-clutter.
- **Ambience & Room Tone:** Maintain continuous environmental ambience (`-26 to -30 dB`) + quiet indoor room tone (`-32 dB`) to eliminate robotic dead air.
- **Music (BGM):** Assign leitmotifs and instrumental-only beds (`no vocals` under speech); change musical intensity on emotional turns, not on random timers.
- **Audio Transitions:** Default to `J-Cut` (`0.4–1.0s` audio lead) for smooth scene flow and `L-Cut` for reaction holds; reserve hard audio cuts for comedic Smash Cuts or horror shocks.
- **Mixing Priority Hierarchy (ABSOLUTE):**
  1. **Priority 1:** Lead Vocals (Dialogue / VO) — crystal clear, centered (`±15%` pan), `-14 LUFS` master target (`-1.0 dBTP` ceiling).
  2. **Priority 2:** Key Story SFX & Foley — `-6 to -3 dB` (spot impacts) / `-12 to -18 dB` (subtle foley).
  3. **Priority 3:** Dynamic BGM — ducked `-18 to -22 dB` under speech (`300Hz–3kHz` carved), rising to `-10 to -12 dB` in music-only beats.
  4. **Priority 4:** Environmental Ambience & Room Tone — `-26 to -32 dB` continuous bed.

### Decision 5: Continuity (10-Point Continuity Audit — Stages 5–11)
Verify all 10 continuity pillars across every cut, scene, and episode:
1. **Identitas Karakter:** Face structure, age, hair, eye color, build, and exact user-chosen name spelling never drift.
2. **Kostum:** Outfit, colors, accessories, and wear state stay locked unless a scripted wardrobe change is logged in `character-bible.md`.
3. **Properti:** Hero Props keep identical shape, color, scale, and hand-placement across cuts (no disappearing/teleporting mugs or phones).
4. **Lingkungan:** Master Location Blueprint landmarks (windows, doors, furniture, weather) remain fixed in 3D space.
5. **Posisi Karakter:** Left/right blocking positions stay consistent across shots in the same scene unless a visible walk/move relocates them.
6. **Arah Pandang (Eye-Line):** Char A looking Screen-Right (`→`) cleanly meets Char B looking Screen-Left (`←`) across OTS/CU cuts and Split-Screens.
7. **Screen Direction:** Moving characters/vehicles maintain consistent travel direction (`→` or `←`) across consecutive cuts unless a turn is shown on screen.
8. **Pencahayaan:** Single consistent Key Light direction, shadow angle, color temperature (Kelvin), and time-of-day across all angles of a scene.
9. **Konsistensi Audio:** Locked character Voice ID & gender (zero gender-swap/drift), consistent acoustic room reverb per location, uninterrupted room tone, uniform `-14 LUFS` loudness.
10. **Kesinambungan Cerita:** Cause-and-effect logic, Plant & Payoff threads, verified facts, emotional arc progression, and Franchise Lore Ledger stay 100% contradiction-free.


---


<!-- SOURCE: 81-adaptive-27-step-production-workflow-engine.md -->

# Adaptive 27-Step Professional Production Workflow Engine (Spec 81)

> **Purpose:** Map the complete **27-step professional audiovisual production pipeline** cleanly onto UAAS's existing **13 Macro-Stages** (`01-modes-and-workflow.md`) with **3 Adaptive Workflow Tiers** and **11 Production-Type Profiles** — so every project follows studio-grade structure **without forcing feature-film overhead onto a 30-second vertical video**, and **without ever claiming capabilities unsupported by active tools**.

---

## 1. Complete 27-Step Pipeline Mapped to UAAS 13 Macro-Stages

> **Critical UAAS Execution Rule (Audio-First Master Clock):** In logical studio planning, Voice/Dialogue is Step 17; during **automated execution**, UAAS runs **Step 17 (Dialogue & Voice Production)** *before* **Step 11 (Animatic)** and **Steps 15–16 (Video/Character Animation)** so exact millisecond durations drive scene timing, lip-sync (`<= 50ms`), and subtitles with zero drift.

| Step | Professional Stage | UAAS Macro-Stage & Owner | Input | Output | User Approval? | Quality Checkpoint |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Creative Brief** | Stage 1 (`creative-showrunner`) | User's raw idea / reference | Initial creative goals & constraints | No (1 Q/turn) | Scope & Safety check (`09`) |
| **2** | **Genre & Target Audience** | Stage 1 (`creative-showrunner`) | Step 1 goals | Locked genre, audience age tier, language & speech register | No | Register & Age-Tier check (`11`) |
| **3** | **Story Development** | Stage 2 (`creative-showrunner`) | Steps 1–2 + verified facts (if factual) | Premise, emotional arc, synopsis, character wants/flaws | No | Fact-check gate (`11`) & Story Doctor (`10`) |
| **4** | **Screenplay** | Stage 2–4 (`creative-showrunner` / `production-planner`) | Step 3 synopsis | `script.md` + `production-brief.md` + 5-Tier Capability Matrix | **YES (SINGLE APPROVAL GATE)** | Word-count floor (`>= 85%` of `135 wpm`) & Natural Speech check |
| **5** | **Scene Breakdown** | Stage 7 (`production-planner`) | Approved `production-brief.md` & `script.md` | `scene-breakdown.md` (runtime budget, locations, cast, teaser flags) | No | Runtime sum matches approved duration |
| **6** | **Visual Direction** | Stage 5 (`character-world-designer`) | Approved brief + open-source visual refs | Art direction lock, 60-30-10 palette, lighting philosophy | No | Anti-AI-Slop & reference alignment (`12`) |
| **7** | **Character Design** | Stage 5 (`character-world-designer`) | `script.md` + Step 6 direction | `character-bible.md` (10 attributes, silhouettes, exact names, anchors) | No | Exact custom name lock & anti-same-face check |
| **8** | **Environment Design** | Stage 5 (`character-world-designer`) | `script.md` + Step 6 direction | `world-bible.md` (Master Location Blueprints, Hero Props, lighting) | No | Perspective & spatial landmark lock (`29`) |
| **9** | **Style Bible** | Stage 5–6 (`character-world-designer` / `asset-production`) | Steps 6–8 | 1 verified **Style Frame** + Color Script + Franchise Bible JSON (if series) | No | Style Frame Pre-Production check (`75`) |
| **10** | **Storyboard** | Stage 7 (`animation-director`) | Steps 5, 7, 8, 9 | `storyboard.md` (beat framing + `9:16` teaser plan if `16:9` main) | No | Eye-Trace, 180° axis & `<= 15%` front-facing check (`71`) |
| **11** | **Animatic** | Stage 7–8 (`animation-director`) | Step 10 + Step 17 Audio Master Clock | Timed rough visual-audio timing preview *(Tier C / Long-Form only)* | No | Pacing & rhythm check before heavy render |
| **12** | **Shot List** | Stage 7 (`animation-director`) | `storyboard.md` | Ordered shot table (`S01-SH01..`) with exact durations & asset IDs | No | Every shot maps to verified asset IDs |
| **13** | **Cinematography Planning** | Stage 7 (`animation-director`) | Steps 10 & 12 | Per-shot `[IMAGE ANGLE] + Lens + 180° Gaze + [CAMERA PLAY]` lock | No | Anti-jargon justification check (`80`) |
| **14** | **Image Generation** | Stage 6 (`asset-production`) | Steps 7, 8, 9, 13 | `asset-list.md` + RGBA character sheets (2x3 grids), BGs, props, inserts | No | **Stage-1 Pre-Render QC:** Reject wrong-angle/drifted renders (`17`/`71`) |
| **15** | **Video Generation** | Stage 8 (`animation-director`) | Step 14 First-Frame anchors (if I2V/Veo active) | Verified I2V/Veo hero clips or living backdrops *(Optional; 0 clips on Free)* | No | Temporal/spatial consistency & quota check (`41`/`76`) |
| **16** | **Character Animation** | Stage 8 (`animation-director`) | Steps 14, 15 + Step 17 lip-sync JSON | Animated 2.5D/2D/Blender EEVEE scenes with RMS lip-sync (`<= 50ms`) | No | Zero static holds `> 4.5s`; organic easing (`18`/`69`) |
| **17** | **Dialogue & Voice Production** | Stage 9 (`audio-director`) *(Executes FIRST in Mode 2)* | Approved `script.md` + `character-bible.md` | `audio-plan.md` + WAV voice stems + `uaas_audio_master_clock` ms & `.srt` | No | **Gender-to-Voice Lock** & Zero-Mispronunciation check (`14`) |
| **18** | **Sound Effects & Foley** | Stage 9 (`audio-director`) | Step 12 Shot List + Step 16 timing | Grounded micro-foley + genre SFX cues & CC0 stems | No | Action-to-SFX alignment & stereo direction check (`77`) |
| **19** | **Music Scoring** | Stage 9 (`audio-director`) | Emotional arc + spotting sheet | Instrumental-only BGM stems / leitmotif cues (no competing vocals) | No | Mood transformation & silence-space check (`68`) |
| **20** | **Editing** | Stage 10 (`video-editor`) | Steps 15, 16, 17, 18, 19 | Rough Cut → Fine Cut → **Picture Lock** (Rule of Six, J/L-Cuts, Match Cuts) | No | Pacing, comedic/dramatic holds, sync integrity (`28`/`78`) |
| **21** | **Compositing & VFX** | Stage 10 (`video-editor`) | Step 20 Picture Lock + VFX loops | Layered composite (contact shadows `Multiply`, VFX `Screen`/`Add`, light wrap) | No | Zero white halo/alpha glitches; WCAG `<= 3 flashes/s` (`13`/`20`) |
| **22** | **Color Grading** | Stage 10 (`video-editor`) | Step 21 composite | Shot-to-shot color correction + global LUT + skin-tone protection + 2–5% grain | No | Skin-tone & mobile contrast guard (`26`/`73`) |
| **23** | **Continuity Review** | Stage 11 (`quality-controller`) | Step 22 graded timeline | **10-Point Continuity Audit** (Identity, Costume, Props, Env, Pos, Eye-Line, Dir, Light, Audio, Story) | No | Zero continuity breaks (`80`) |
| **24** | **Quality Control** | Stage 11 (`quality-controller`) | Graded & mixed MP4 | `quality-control-report.md` (8-Department Gate + 7 Fatal Blockers + `uaas_qc_inspect_mp4`) | No | **Stage-2 Post-Render QC** + Silent Auto-Fix loop (max 3 passes) |
| **25** | **Final Mastering** | Stage 10–12 (`video-editor` / `studio-orchestrator`) | QC-passed timeline | Verified **Main Video MP4** (`H.264 High`, `yuv420p`, `Rec.709`, `+faststart`, `-14 LUFS`, `-1.0 dBTP`) | No | Disk existence + playback & loudness verification |
| **26** | **Platform-Specific Export** | Stage 10 & 12 (`video-editor`) | Step 25 Master | Mandatory recomposed **`9:16` Teaser MP4** (ONLY if Main is `16:9`; omitted if Main is `9:16`) + `.srt` | No | Aspect ratio policy compliance (`02`) |
| **27** | **Distribution Preparation** | Stage 13 (`publishing-studio`) *(Optional)* | Verified `final-delivery-report.md` | Platform-tailored metadata, captions, chapters, thumbnail concept *(only if requested)* | Only if requested | Zero YouTube bias; references verified files only (`07`) |

---

## 2. Three Adaptive Workflow Tiers (Right-Sized to Every Project)

**NEVER force a 27-step feature-film workflow onto a simple 30-second social video.** Select the leanest tier that guarantees full quality during Stage 4 (`production-planner`):

- **Tier A — Fast / Lean (`15–90s` Reels, TikTok, Shorts, Simple Explainers):**
  - *Active Flow:* Steps `1–4` (quick discovery + compact brief) → `17` (Audio Master Clock) → `7/8/13` (merged concise anchor & angle lock) → `14` (key assets + 2x3 expression grid) → `16` (2.5D/Living-Still motion) → `18–22` (unified edit, 4-layer mix, LUT & safe-zone captions) → `24–26` (2-Stage QC + verified MP4).
  - *Skipped / Merged:* Separate Style Bible doc, standalone Animatic pass, Multi-Reel Mezzanine, optional Step 27 unless asked.
- **Tier B — Standard (`1–5 min` YouTube, 2D Edu, Explainer, Documentary):**
  - *Active Flow:* Steps `1–8` → `10/12/13` (storyboard + shot list + camera lock) → `17` (Audio Master Clock) → `14` (assets + 1 Style Frame) → `15` (optional Veo if Pro/Ultra) → `16` → `18–26` (full editing, VFX, grading, 10-Point Continuity, 8-Dept QC, Main + `9:16` teaser if `16:9`).
  - *Skipped:* Standalone Animatic unless complex choreography/long runtime requires timing validation.
- **Tier C — Full Cinema / Anime / 3D (`3–60m+` Cinematic Short Film, Japanese Anime, 3D Storytelling, Mini-Series):**
  - *Active Flow:* **All 26 core steps** (including dedicated Style Bible/Color Script, Audio-First Animatic timing check, Cinematography Planning, Continuity Review Step 23, chunked 60–90s Blender/parallel renders, and Multi-Reel Mastering if `> 15m`) + optional Step 27.

---

## 3. Eleven Production-Type Adaptive Workflow Profiles

| # | Production Type | Default Tier | Key Emphasized Steps | Skipped / Simplified Steps | Aspect Ratio & Teaser Policy | Primary QC & Capability Focus |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Film Pendek Sinematik** | Tier C | `3–4` (3-Act/subtext), `9` (Color Script), `10–13` (7-angle DoP), `19` (Leitmotif), `22` (Film LUT), `23` (10-Pt Continuity) | Skip viral retention gimmicks/karaoke captions | `16:9` (+ recomposed `9:16` teaser) or `2.39:1` | Emotional pacing, lighting/color lock, `-14 LUFS`, 0% robotic cuts |
| **2** | **Anime Jepang** | Tier C | `7` (Anime sub-style & originality guard `60`), `10–13` (Layout/Sakuga angles), `16` (on-twos vs on-ones + Yutapon), `17–19` (Seiyuu + Anime SFX), `21` (Satsuei glow) | Skip photoreal SSS/skin pores | `16:9` (+ `9:16` teaser) or `9:16` (no teaser) | Originality/monetization safety, WCAG flash `<= 3/s`, expressive Seiyuu |
| **3** | **Animasi Edukasi 2D** | Tier B | `3` (Mandatory Fact-Check + Feynman analogy `21`), `7` (friendly host/mascot), `14` (clean 2D/charts/flashcards), `17` (clear `115–135 wpm` VO), `21` (Motion Graphics) | Skip heavy 3D Blender/Chiaroscuro/Animatic | `16:9` (+ `9:16` teaser) or `9:16` (no teaser) | 100% factual accuracy, readable typography, zero clutter |
| **4** | **Animasi Storytelling 3D** | Tier C | `7–9` (3D PBR/SSS or Pixar Model Sheet + Style Frame), `13` (optical lens/DoF), `16` (Blender EEVEE 2.5D/3D + feathered mouth-blend if photoreal), `22` (`AgX` + Skin-Tone Guard) | Disable cartoon squash-stretch if 3D Ultra-Realistic | `16:9` (+ `9:16` teaser) or `9:16` | Zero waxy AI skin, zero 2D sticker mouths on 3D CGI, chunked RAM safety |
| **5** | **Dokumenter** | Tier B / C | `3` (Mandatory Web Fact-Check & verified sources `11`/`65`), `8` (era-authentic refs), `14` (archival 2.5D Ken Burns + timelines/maps), `17` (authoritative VO), `21` (evidence boards & reenactment labels) | Skip fictional character turnarounds if archival-only | `16:9` (+ `9:16` teaser) | Zero fabricated facts/URLs, clear dramatization labels, balanced perspective |
| **6** | **Video Edukasi** | Tier B | `3` (Scaffolding PAUD/SMP/Pro + Worked Examples `21`), `17` (clear pronunciation), `21` (step-by-step flowcharts, 3s quiz, cheat-sheet card), `24` (clarity QC) | Skip complex multi-character drama blocking | `16:9` (+ `9:16` teaser) or `9:16` | Audio clarity, zero mispronounced terms, high-contrast mobile readability |
| **7** | **Explainer Video** | Tier A / B | `1–4` (Problem→Solution/PAS hook), `6` (Brand Lock), `14` (clean icons/UI/product hero shots), `20–21` (crisp Motion Graphics + UI pop SFX), `25` (clean Commercial Pop grade) | Skip complex character lore/Animatic | `16:9` (+ `9:16` teaser) or `1:1`/`9:16` | Concise 3–5 word callouts, 1 focal text per frame, clear CTA |
| **8** | **Konten YouTube** | Tier B | `1` (A/B/C Hook + `0:00–0:30` promise), `5` (chapter pacing + 8–15s pattern interrupts), `14–22` (full 4-layer mix + dynamic coverage), `26` (Mandatory recomposed `9:16` teaser), `27` (chapters & thumbnail concept if asked) | Skip theatrical DCP/ProRes unless requested | **`16:9` Main + Mandatory Recomposed `9:16` Teaser** | Retention pacing, `-14 LUFS`, `>= 90%` duration floor, recomposed teaser |
| **9** | **Instagram Reels** | Tier A | `1` (1.5s Triple-Lock Hook), `10/13` (Stacked Vertical `9:16` framing), `17` (fast `135–145 wpm`), `20–21` (2–4s cuts + mute-proof captions inside IG safe zone + optional `0:00` 0.15s Auto-Cover + loop ending) | **FORBID extra teaser**; skip Animatic & heavy multi-reel | **`9:16` Main ONLY (NO extra teaser)** | Strict IG bottom/right UI safe zones, 100% mute-proof readability |
| **10** | **TikTok** | Tier A | `1` (Immediate *In Medias Res* hook), `2` (natural register e.g. `Gue–Lu`), `17` (expressive punchy voice), `20–21` (fast cuts, comment-bait/twist payoff, Viral Karaoke captions inside TikTok safe zone) | **FORBID extra teaser**; skip Animatic & long intros | **`9:16` Main ONLY (NO extra teaser)** | Zero TikTok UI overlap, `<= 28 chars/line`, high mobile contrast |
| **11** | **YouTube Shorts** | Tier A | `1` (0–3s visual+vocal hook), `10/13` (Vertical Tilt & close MCU/CU coverage), `20–22` (crisp `15–60s` tight arc + loopable ending option + clean safe-zone captions) | **FORBID extra teaser**; skip Animatic & slow build-ups | **`9:16` Main ONLY (NO extra teaser)** | Strict Shorts safe zone, `<= 60–180s` cap, zero static holds `> 3s` |

---

## 4. Capability-Honest Workflow Adaptation (Zero Fabricated Claims)

Before executing Steps `14–26`, map each step honestly to the **5-Tier Tool Capability Audit (`03`)**:
- **If Image/Video/TTS/FFmpeg/Blender tools are `Available Now`:** Execute automatically end-to-end and verify real files on disk.
- **If AI Video (`Step 15`) is unavailable or Free Tier (`0 Veo`):** Skip Step 15 cleanly and execute 100% via **Step 14 (Nano Banana) + Step 16 (2.5D/Blender EEVEE)** — zero error, zero fake claims.
- **If Local Encoder (`FFmpeg`) or Media Generator is unavailable (Antigravity/MCP handoff mode):** Complete Steps `1–13` and `17–19` documentation/scripts/prompts/EDL cleanly, mark media steps honestly as `PROMPT_READY` / `HANDOFF_PACKAGE_ONLY`, and **never** claim an MP4 was rendered.


---
