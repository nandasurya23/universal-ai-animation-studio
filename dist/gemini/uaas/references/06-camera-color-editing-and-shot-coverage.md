# UAAS Bundle 06 — 7-Angle Cinema Coverage, Virtual 3D Camera, Compositing, Colorist, Typography & Editing



> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).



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


<!-- SOURCE: 24-virtual-3d-camera-dop-engine.md -->

# UAAS Virtual 3D Camera & Master Cinematography Engine (Executable Recipes)

**Token Rule:** Load on-demand when directing advanced camera choreography. Every move MUST use **smooth ease-in-out curves (`3t² - 2t³` or cosine ease)** — FORBID stiff linear robotic pans or abrupt stops.

---

1. **Virtual 3D Camera Space (`X, Y, Z, Pitch, Yaw, Roll`):** Compute per-layer screen transform from depth `z` (`parallax_factor = 1.0 / z`) using a single camera state `(cam_x, cam_y, cam_zoom, cam_roll)` applied via vectorized **`cv2.warpAffine` (borderMode=`cv2.BORDER_REFLECT_101`)** or FFmpeg `zoompan`.
2. **Simulated Dolly-Zoom (Vertigo Effect):** On peak shock or plot-twist beats (`0.8–1.5s`), scale the **BG layer up `1.0x → 1.35x`** while subtly scaling the **Hero layer `1.0x → 0.94x`** simultaneously — instant unmistakable Vertigo dread in 2.5D.
3. **Simulated Anamorphic Cinema Optics:** Pre-bake subtle oval bokeh on night BG lights, optional 1-pass horizontal bloom streak (`cv2.GaussianBlur` wide X / tight Y) on bright headlights/lamps, and a `5–12%` edge vignette.
4. **Camera-Rig Archetype Presets (Concrete Pixel Drift):**
   - **Tripod Lock (Edu/Doc):** `0px` drift, clean cuts + smooth `1.0x → 1.06x` slow push-ins.
   - **Steadicam Glide (Drama):** Smooth Perlin/dual-sine breathing drift (`±2–4px` X/Y, `±0.15°` roll, period `4–6s`).
   - **Handheld Urgent (Action/Horror):** Higher-frequency damped shake (`±5–9px`, `±0.4°` roll) + `0.25s` decaying impact shake (`exp(-8t)`) on hits.
   - **Whip-Comic Rig (Comedy):** Crisp `0.2s` ease-out snap-zoom (`1.0x → 1.18x`) on punchlines + `0.3s` deadpan freeze hold.
5. **Rack-Focus Auto-Tracker:** Pre-bake 1 blurred copy of BG and 1 blurred copy of FG (`cv2.GaussianBlur`), then crossfade `sharp ↔ blurred` over `0.4s` whenever speaking focus shifts between foreground and background (zero per-frame blur cost!).
6. **Whip-Pan Motion-Matched Cuts:** End Scene A with a `0.15s` fast pan + horizontal directional blur, and start Scene B with matching incoming velocity + decelerating ease-out for seamless *one-take* energy.
7. **Micro-Reaction Camera Anticipation:** Lead camera pan `3–4 frames` (`~100–130ms`) toward a door, phone, or incoming character right before the hero turns.
8. **Multi-Camera Virtual Coverage (`A-Cam / B-Cam / C-Cam`):** Cover dialogue across 3 distinct angles (*Master Wide*, *Speaker 3/4 or OTS*, *Listener Reaction Close-Up*) — never lock one static shot > 4.5s.
9. **Beat-Locked Micro-Pulse Camera (Ads & Montages):** Apply subtle `±1.5%` zoom pulse synced to audio beat peaks on high-energy cuts.
10. **Dynamic Safe-Zone Auto-Reframe (`16:9` → `9:16` Teaser):** Track active speaker center `(face_x)` with ease-in-out horizontal pan (`crop_w = 608px` scaled to `1080x1920`, or split-screen stacked framing for 2 speakers) — NEVER use a static naive center-crop.
11. **Practical Lens Optics & Perspective Compression Reference:** Specify focal length explicitly in every Nano Banana image prompt:
    - **`18–24mm` Wide:** Expands spatial depth, exaggerates foreground size (establishing shots, claustrophobic horror, absurd comedy).
    - **`35–50mm` Natural Cinema:** Human-eye perspective with minimal distortion (primary OTS & dialogue workhorse).
    - **`85–135mm` Telephoto / Portrait:** Compresses background with creamy shallow DoF (`f/1.8–f/2.8`) for emotional close-ups.
12. **180-Degree Shutter Rule for Motion Blur:** Match simulated shutter blur to `1 / (2 × fps)` (`1/60s` at `30 fps`) on fast motion; keep crisp staccato shutter only for frantic action or horror panic.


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
