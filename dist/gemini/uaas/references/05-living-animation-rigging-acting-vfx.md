# UAAS Bundle 05 — Living Animation, 2.5D Rigging Recipes, Blocking, Acting, VFX & Typography



> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).



<!-- SOURCE: 18-living-animation-and-fluidity-engine.md -->

# UAAS Master Living Animation & Fluidity Engine (v5.0)

**Version:** 5.0.0  
**Applies to:** Gemini Edition (`@uaas` v5.0) & Antigravity Edition

---

## 1. Organic Arcs & Spring-Damper Physics (Zero Straight-Line Robot Motion)

Living creatures never move along rigid straight lines (`A → B`) at mechanical speed.
- **Curved Arcs Only:** Every head turn, arm gesture, lean, or body shift must travel along a natural curved **arc**.
- **Spring-Damper Settlement:** Use organic spring-damper easing (gentle launch → fluid peak → tiny natural overshoot → soft cushioned settle) so motion feels elastic, weighty, and handcrafted.

---

## 2. Staggered / Offset Timing ("Breaking Symmetry")

Never start or stop all body parts on the exact same frame (the #1 cause of robotic code animation).
- **2–5 Frame Hierarchical Cascade:**
  1. **Eyes lead first** (frame `0`: glance shifts toward target).
  2. **Head follows** (frame `+3`: head turns along a slight arc).
  3. **Shoulders & torso follow** (frame `+5`: weight shifts).
  4. **Hair, hoodie, clothing & held props settle last** (continuing 3–5 frames *after* the torso stops).

---

## 3. Asymmetric Micro-Life & Non-Looping Randomization (Anti-Metronome)

Eliminate predictable, repetitive metronome loops that make viewers feel a puppet is "on a timer":
- **Randomized Natural Blinks:** Vary blink intervals organically between **2.2 and 5.5 seconds**, with occasional quick **double-blinks** during confusion, realization, or surprise.
- **Emotion-Driven Breathing:** Slow, deep chest/shoulder rise when calm or relieved; shallower, faster cadence when panicked or excited.
- **Subtle Human Micro-Fidgets:** Occasional tiny posture weight shifts, adjusting glasses, tapping fingers, subtle eyebrow twitches, or shrugging lightly during longer dialogues.

---

## 4. Smear Frames & Directional Motion Trails (Buttery Smooth Fast Motion)

Whenever a character turns rapidly, waves enthusiastically, recoils in shock, or an object zips across the frame at `30 fps`:
- Insert **1–2 subtle smear frames or soft directional motion-blur trails** so high-speed movement reads silky-smooth rather than choppy or strobing.

---

## 5. Emotional Posture & Physical Weight Shift

Characters act with their **whole body**, not only swapped facial mouths/eyes:
- **Enthusiastic / Confident:** Upright chest, slight forward lean (`+4° to +6°`), brisk springy tempo.
- **Tired / Defeated / Sad:** Dropped shoulders, subtle downward slump, slower heavy easing.
- **Shocked / Scared:** Sharp backward recoil with brief Hit-Stop before settling into tense stillness.

---

## 6. Ghibli-Style Living World Ambience (Screen Always Feels Alive)

Even during quiet emotional beats or pauses, keep the surrounding world softly breathing:
- Gently swaying window curtains, rustling leaves outside, curling steam rising from hot drinks, softly drifting dust motes in sunbeams, blinking monitor cursors, or slow-moving clouds — keeping viewers effortlessly glued to the screen without distracting from the lead performance.

---

## 7. Master Animator Principles (8 High-Impact 2.5D Craft Rules)

1. **Blink-on-Turn & Eye-Lead (`2–4f`):** Eyes shift to the target `2–4 frames` BEFORE the head/shoulders turn. Insert a **2–3 frame closed-eye blink right across any sprite pose or expression swap** to seamlessly hide 2.5D cut transitions so changes feel hand-drawn.
2. **Anti-Twinning (Zero Mirror Symmetry):** FORBID symmetric mirror poses (level shoulders, identical hand heights, rigid straight spine). Always tilt shoulders `3–7°`, vary hand heights, add a slight head tilt, and keep brows subtly asymmetric.
3. **Line of Action (`C-Curve` / `S-Curve` + Contrapposto):** Every character pose MUST ride a clear curved spine (`C-Curve` or `S-Curve`) with hip/shoulder weight shift — never stiff vertical "telephone pole" posture.
4. **3-Beat Motion Formula (`Anticipation → Action → Overshoot & Settle`):** Every enter-frame, point, jump, or shock beat uses: `2–3f` pullback (*Anticipation*) → fast move (*Action*) → `5–8%` *Overshoot* → damped *Settle* (eliminates PowerPoint slide-in feel).
5. **Moving Holds (Anti-Statue Pauses):** Never freeze a character 100% static between beats. During `0.8–2.0s` holds, keep a subtle `1–2%` micro-drift in the emotion's direction (slow chest swell, `3px` forward lean on tension, `4px` shoulder drop on defeat).
6. **4-Viseme Lip-Sync + `1–2f` Audio Lead:** Upgrade basic open/close RMS to **4 core mouth shapes** (`Closed M/B/P`, `Wide A/E/I`, `Round O/U`, `Teeth/Smile S/F`) leading the spoken audio by **`1–2 frames`** (~33–66ms) so speech reads naturally synchronized.
7. **Weight & Gravity Spacing:** Light objects (leaves, paper, balloons) float with long slow-out curves; heavy objects (falling people, impacts, giants) accelerate (`t²`) with crisp stop, minimal bounce, floor dust puff, and damped shake.
8. **Zero Visual Tangents:** Never let character heads, hands, or props touch/kiss horizon lines, doorframes, or screen edges in ways that confuse the silhouette — every pose must read cleanly in `0.3s`.


---


<!-- SOURCE: 20-cinematic-vfx-and-visual-storytelling-pack.md -->

# UAAS Cinematic VFX & Visual Storytelling Pack (v6.0 — 20 Modular Techniques)

**Version:** 6.0.0  
**Token & Speed Rule:** Load on-demand and select **only the 2–5 techniques** that genuinely serve the active story (never cram all 20 into one video). Enforce **VFX Restraint: max 2 active VFX layers per shot** (e.g., rain + subtle vignette, never rain + flare + glitch + speed-lines stacked together), lock correct **blend modes** (`Screen`/`Add` for fire, glow, rain over black; `Multiply` for shadows, paper grain, vignette), and pre-compute repeating weather/atmosphere layers as **3–5s seamless loops** per `19-zero-compromise-performance-and-token-efficiency.md`.

---

## A. Atmosphere, Weather & Optical Immersion (#1–#5)

1. **Dynamic Weather & Atmospheric VFX Loops:** Seamless 3–5s pre-computed loops for heavy rain + lens raindrops, low creeping horror fog, multi-depth falling snow, glowing fire embers, or wind-blown leaves/petals.
2. **POV (First-Person) & Special Viewfinder Shots:** Character-eye POV (peeking through door crack/keyhole, helmet/cockpit HUD, live phone/code screen), **CCTV footage** (timestamp + scanlines), or **retro VHS camera** frames.
3. **Subtle Cinema Optical Artifacts:** Breathing vignette (tightens subtly with tension), brief micro chromatic aberration ONLY on impacts/jumpscares/glitches, and soft night bokeh / raindrop lens glow.
4. **Real-Time Time-of-Day Progression:** Shift window sky, ambient light temperature, and shadow angle smoothly across long narrative arcs (morning → golden hour → twilight → night).
5. **Mirror, Window & Water Reflections:** Use reflections in mirrors, night windows, eyeglasses, or puddles for dramatic contemplation or horror reveals.

---

## B. Modern UI, Transitions & Visual Storytelling (#6–#12)

6. **Real-Time Phone Chat & UI Storytelling:** Floating WhatsApp/DM chat bubbles with animated typing indicator (`...`), vibrating incoming call screen, blinking low-battery icon, or scrolling breaking-news ticker.
7. **Flashback, Dream & Cinematic Letterbox Shifts:** Gently animate thin cinema letterbox bars during emotional climaxes/flashbacks; apply 8mm/sepia grading for flashbacks and cold desaturated soft-focus for dreams/memories.
8. **Style-Matched Emotional Micro-FX:**
   - *Cartoon/Anime:* dripping cold sweat, pulsing anger vein, starry eyes, dramatic gloom aura.
   - *3D Ultra-Realistic CGI:* glistening eyes / falling tears, subtle temple sweat, gentle blush, visible breath mist in cold air.
9. **Split-Screen & Picture-in-Picture (PiP):** 2–3 simultaneous panels for phone calls across locations, parallel prep montages, or *Expectation vs. Reality* comparisons.
10. **Stylized Impact / Sakuga Flash Frames:** 1–2 crisp high-contrast B&W impact frames or radial speed lines at the exact peak of collisions, twists, or jumpscares.
11. **Foreground Framing Obstacles:** Subtle parallax edge elements (doorframe, hanging leaves, desk edge, railing) creating a voyeuristic "inside-the-room" cinema depth.
12. **Animated Comic Panel Transitions:** Dynamic sliding comic/manga panels that expand smoothly into full-frame action for fast character introductions or montages.

---

## C. Documentary, Education, Engagement & Packaging (#13–#20)

13. **Animated Maps, Timelines & Highlighter Documents:** Moving route lines (City A → City B), scrolling year timelines, animated counter charts, and zoomed archival documents with moving yellow highlighter sweeps.
14. **Netflix-Style Cold Open Title Card & "Next Episode" Teaser:** For films (`≥ 2 min`) and Mini-Series: 3s Cold Open → integrated Title Card + 5s *"Next Episode..."* teaser card.
15. **Chapter Pill & Subtle Progress Bar:** Thin safe-zone progress indicator + sliding *Chapter Pill* (*"Part 2/4: ..."*) for 5–15 min educational/YouTube videos.
16. **Diegetic / In-World Text:** Place key story text naturally inside the scene (chalkboard, monitor, phone screen, newspaper, street sign) moving with camera perspective.
17. **Background Easter Eggs & Visual Callbacks:** Subtle background details or early foreshadowing clues that reward rewatching and spark viewer comments.
18. **Silent-Viewing Readability Mode:** Ensure 100% story clarity even on **MUTE** (IG Reels/TikTok) via expressive acting, kinetic keywords, optional subtle visual sound cues, and crisp safe-zone subtitles.
19. **Selective Color-Pop / Desaturation Focus:** Softly desaturate the frame toward monochrome at peak emotional/twist beats while keeping **1 Hero Prop or key color** vividly illuminated.
20. **Auto-Cover Frame `0:00` (Buffer / IG Reels / TikTok / Shorts Ready):** Optional **0.15-second high-CTR Poster Cover Frame** at `0:00` (bold readable title + peak character expression) so social schedulers like Buffer automatically lock a pro thumbnail with zero extra manual upload.


---


<!-- SOURCE: 23-next-gen-video-motion-engine.md -->

# UAAS Next-Gen 2.5D Video Motion & Rigging Engine (Executable Recipes)

**Token & Speed Rule:** Load on-demand. Pair with `19-zero-compromise-performance-and-token-efficiency.md` (pre-baked textures + vectorized NumPy/OpenCV/FFmpeg ops) so 2.5D motion renders fast with ZERO script crashes.

---

## 1. Ten Core 2.5D Motion Techniques (With Concrete Crash-Free Implementation)

1. **Live2D-Style 2.5D Facial Mesh Deformation:** Instead of slow pure-Python per-pixel TPS loops, use **OpenCV `cv2.getAffineTransform` / `cv2.warpAffine` or pre-baked 2x3 angle/expression grid sheets** (`left-turn / neutral / right-turn`) blended with 3-frame ease-in-out alpha crossfades so ±15° head turns, nods, and smiles show genuine 3D volume at 30 fps.
2. **Hierarchical Skeletal Rigging:** Split hero characters into 2–4 clean RGBA layers (`Torso+Head`, `Arm+Prop`, `Hair/Cape`) with locked anchor pivots `(px, py)` rotated via **vectorized `cv2.getRotationMatrix2D` + damped sine easing** (`angle = A * sin(2πft) * exp(-dt)`) for natural waving, pointing, facepalms, and prop hand-offs.
3. **Depth-Map / Multi-Plane 2.5D Parallax Displacement:** Separate scenes into 3–4 depth planes (`BG 0.2x`, `MG 0.6x`, `Hero 1.0x`, `FG 1.4x`) translated proportionally to virtual camera `(dx, dy)` using fast **NumPy array slicing or `cv2.warpAffine`** (zero slow pixel loops).
4. **Verlet / Pendulum Secondary Physics:** Drive hair tips, scarf/jacket hems, curtains, and hanging lamps with a lightweight **1-line damped pendulum phase lag** (`θ_secondary(t) = 0.65 * θ_parent(t - 0.12s) + wind_sine`) applied to the secondary RGBA layer pivot — silky organic follow-through in < 1ms/frame.
5. **Anime Cel Locked-Head Face Rig (Eyes, Brows & 4-Viseme Mouths):** To prevent "static face / body-only zoom" or jittering head swaps, lock **1 Base Head Plate** at exact pixel coordinates and composite aligned **Face-Patch Regions** strictly over the eyes (`open / half-lid / closed / wide-shock`), brows (`neutral / sharp-angry / worried-sad / raised-shock`), and **4-Viseme Mouths** (`Closed M/B/P`, `Wide A/E/I`, `Round O/U`, `Smile/Shout S/F`) leading speech by `1–2 frames`. Pair with randomized blinks (`2.2–5.5s`), **Blink-on-Turn** (`2–3f` blink across expression swaps), `2–4f` **Eye-Lead**, and **Per-Line Emotion Switching** (face rig MUST update whenever the voiceover's emotion shifts mid-scene).
6. **3-Beat Anticipation–Overshoot–Settle & Moving Holds:** Apply `2–3f` pullback → fast action → `5–8%` overshoot → damped settle on pose moves, plus `1–2%` slow *Moving Holds* during dialogue pauses (zero frozen statues).
7. **Real-Time Dynamic Shadow Casting:** Pre-render 1 soft dark ground-shadow ellipse/silhouette (`alpha 0.25–0.40`, Gaussian blur) locked under character feet, shifting X-offset gently when motivated lights move (passing car, swaying lamp, lightning).
7. **Hollywood Zoom-Through & Character-Mask Wipe Transitions:** Execute seamless scene transitions via **0.35s ease-in-out scale zoom (`1.0x → 2.4x` + motion blur)** through a doorway/phone screen, or slide an opaque foreground silhouette (`alpha mask`) across the frame to reveal Scene B cleanly.
8. **True Sub-Frame Directional Shutter Motion Blur:** Apply fast **1D directional kernel `cv2.filter2D`** (kernel length `5–13px` aligned to velocity vector) ONLY on fast-moving layers during whip-pans, punches, or dashes — never blur static dialogue frames.
9. **Procedural Cloth, Liquid & Surface Shimmer:** Pre-compute a **3–5 second seamless tileable RGBA overlay loop** (drifting dust motes, curling coffee steam, rain streaks, light shimmer) ONCE before render and alpha-composite via modular frame index `loop[f % len(loop)]`.
10. **Adaptive Frame-Pacing (On-Ones vs. On-Twos):** Render camera moves and 3D Ultra-Realistic CGI smoothly *on-ones* (`30 fps`), and optionally hold character pose swaps *on-twos* (`15 fps` pose updates over `30 fps` camera) for punchy 2D anime/Spider-Verse energy.
11. **Deterministic Frame-Math (`t = frame / fps`, `spring()` & `interpolate()`):** Drive ALL transforms, opacity fades, cards, and motion curves purely from deterministic frame index `t = frame / fps` (never loose wall-clock timers) using clean `interpolate(t, [t0, t1], [v0, v1])` and damped `spring(t, stiffness, damping)` helpers so every beat is 100% frame-accurate at `30 fps`.
12. **Whiteboard Progressive Stroke-by-Stroke Reveal (SVG/Pillow Path Draw):** For Whiteboard/Explainer projects, progressively reveal hand-drawn monoline strokes along SVG/polyline vertex paths synced to `.srt` speech timing — optionally tracking a marker-tip PNG at the active stroke coordinate `(x(t), y(t))` so drawings appear genuinely hand-sketched rather than static slides.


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
- **Crash-Free System Font Fallback:** In automated Linux/Cloud VM environments, auto-detect installed system fonts first (`DejaVuSans-Bold.ttf`, `LiberationSans-Bold.ttf`, `NotoSans-Bold.ttf`, or `FreeSansBold.ttf`) before rendering — NEVER hardcode missing desktop fonts (like `Montserrat.ttf` or `Arial.ttf`) that trigger `OSError: cannot open resource`.

## 3. Netflix-Style Documentary Lower-Thirds
- Introduce characters, experts, locations, or historical dates (*e.g., "JAKARTA — 17 AGUSTUS 1945"* or *"Dr. Rina — Ahli Biologi"*) with sleek, minimal lower-thirds:
  - Subtle animated vertical accent bar or horizontal line reveal (`0.3s` ease-out in, `2.5–3.5s` readable hold, `0.25s` clean fade/slide out).
  - Positioned cleanly inside bottom-left or bottom-right safe margins without colliding with subtitles.

## 4. Kinetic Typography for Key Beats
- Animate crucial 1–4 word hooks, punchlines, numbers, or dramatic reveals in sync with the narrator's vocal stress:
  - Use clean **pop-in with subtle spring overshoot**, **highlighter sweep**, or **mask slide-up** (avoid dizzying random spins or cheap PowerPoint wipes).
  - Emphasize 1 key word per phrase using the project's 10% accent color.

## 5. Visual Data, Vector Charts, Map-Routes & Timeline Cards
- For Education, Documentary, History, Business, and Ads, turn dry numbers or steps into crisp **vector-rendered motion graphics** (`matplotlib` / Pillow / SVG — ZERO garbled AI chart text!):
  - **Animated Growth Charts & Math Diagrams:** Progressive growing bar/line charts, animated math formulas/flowcharts, `Before vs. After` or `Myth ❌ vs. Fact ✅` split-cards, and curved callout arrows pointing to on-screen details.
  - **Animated Map-Route & Historical Timelines:** Smoothly draw glowing dashed route lines between cities/landmarks on a clean stylized map with pulsing pin markers and chronological year counters.

## 6. Smart Subtitle Styling, 6 Broadcast `.ass` Presets & Anti-Ugly Rules
- Enforce effortless human readability across the entire timeline:
  - **Line & Speed Caps:** Max **2 lines**, max **38–42 chars/line** (`16:9`) or **22–28 chars/line** (`9:16`), target **14–17 chars/s**.
  - **6 Locked Cinematic Subtitle Presets (Render via UTF-8 `.ass` / Pillow — NEVER plain default white text or ugly raw black boxes):**
    1. **Viral Pop Karaoke (`9:16` Social):** Bold geometric/rounded font, active spoken word highlights `#FFD60A` (or brand accent) with `108%` pop-scale (`<= 50ms`), remaining words crisp `#FFFFFF`, sharp `3px #111111` outline + soft shadow (no boxy background).
    2. **Netflix / Cinema Clean (`16:9` Film/Drama/Thriller):** Sleek humanist sans-serif, warm off-white `#F4F4F4`, subtle `1.5px` outline + soft shadow, anchored cleanly at bottom `10%`, zero bouncy effects.
    3. **Anime TV Broadcast:** Crisp semi-bold `#FFFFFF` + bold `2.5px` dark outline + cool/warm drop shadow; technique callouts & episode titles use distinct display typography.
    4. **Speaker-Color Coded (Multi-Character Comedy/Sitcom):** Subtle distinct accent tint or tiny speaker tag per character so muted viewers instantly track who is speaking.
    5. **Rounded Pill Card (Kids / Storybook / UMKM):** Soft rounded translucent pill badge with theme-color border + optional letter/speaker icon, mobile-friendly padding.
    6. **Edu / News Lower-Third:** Frosted dark translucent card (`rgba(15,15,20,0.75)`) + left vertical accent bar + 1–2 highlighted keywords.
  - **Smart Line-Break (Anti-Orphan Word):** Balance 2-line wraps evenly — NEVER leave a single short orphan word alone on line 2.
  - **Auto-Contrast Scrim:** Over very bright backgrounds (sky/snow), apply a subtle `25%` dark bottom gradient scrim behind subtitles so contrast always stays `>= 4.5:1`.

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


<!-- SOURCE: 31-multi-character-blocking-and-interaction-engine.md -->

# Multi-Character Blocking & Interaction Engine (UAAS v8.0 — On-Demand Specification)

> **Purpose:** Solve complex group scenes (3–8 characters) in layered 2.5D/3D animation — eliminating stiff "paper-doll lineups", broken Z-layer overlap, floating prop hand-offs, and misdirected eye-lines.

---

## 1. Depth-Triangle & Tiered Group Staging
- Never arrange 3+ characters in a flat, evenly spaced horizontal row facing the camera.
- Stage groups in **Depth Triangles** across Foreground (FG), Midground (MG), and Background (BG):
  - Example (5-person meeting): Speaker at MG-Center-Left, key reactor at FG-Right-Shoulder (soft foreground framing), 2–3 supporting teammates staggered at MG-Right & BG-Left with natural scale/depth perspective.

## 2. Dynamic Z-Index & Limb-Layer Sorting
- Maintain explicit per-frame Z-depth ordering (`BG Environment → BG Characters → Midground Desk/Table → MG Characters → Active Interactive Props → FG Character/Hands → Lighting/VFX`).
- Prevent arms, clipboards, mugs, or chairs from clipping awkwardly through another character's torso or face.

## 3. Clean Hand-Off Prop Transfer Choreography
- When Character A passes a prop (coffee cup, laptop, phone, document, key) to Character B, execute a 3-beat physical transfer:
  1. **Reach & Offer:** Char A's arm extends toward Char B while prop stays locked to Char A's hand pivot.
  2. **Shared Contact (`4–6 frames`):** Both hands meet the prop cleanly at the hand-off coordinate (or prop sets down onto table with contact shadow + soft thud SFX).
  3. **Receive & Retract:** Prop parent switches cleanly to Char B's hand pivot as Char A retracts. Zero teleporting props.

## 4. Domino Group Reactions (Staggered Cascade)
- When a shock, punchline, or dramatic reveal hits a group, **FORBID** triggering identical reactions on the exact same frame.
- Cascade reactions naturally with **2–4 frame stagger** starting from the character closest to the trigger and rippling outward, with **each character reacting uniquely** per their personality (e.g., leader sighs, perfectionist facepalms, joker suppresses a laugh, rookie panics).

## 5. Smart Group Eye-Line Matrix
- Track the active focal target (speaking character, monitor, doorway, or Hero Prop) in every frame.
- Orient every non-speaking character's head tilt and iris gaze accurately toward that exact screen/world coordinate so the group visibly shares the same physical room.

## 6. Conversational Spotlight & Depth Focus Shift
- In crowded scenes, subtly elevate the active speaker using a combined **3% scale presence + rim-light lift + slight foreground clarity**, while non-speaking background teammates stay 10–15% calmer and softer so the viewer never gets confused about who is talking.

## 7. Physical Contact & Group Gesture Safety
- For high-fives, shoulder pats, fist bumps, or group huddles, align contact points precisely with a brief `2-frame` impact cushion + crisp tactile SFX (`slap/pat/clap`) and subtle recoil so contact feels weighted rather than ghostly.

## 8. Group Entrances, Exits & Crossing Paths
- When a new character enters a crowded room, have seated/standing characters shift posture or glance toward the door `0.2–0.4s` before the newcomer speaks (natural anticipation), and keep walking trajectories cleanly behind or in front of foreground desks.

## 9. Ensemble Framing Rotation (No Talking-Head Stagnation)
- Rotate cleanly across **Wide Group Master**, **Tight Two-Shot (Sub-Pair)**, **Over-the-Shoulder (OTS)**, and **Cutaway Reaction Trio** so every character in an ensemble feels present without crowding one static wide frame for 60 seconds.

## 10. Multi-Character Overlap & Readability QC
- Before rendering, verify every group frame passes the **0.5-Second Silhouette Test**: zero hidden faces behind another character's head (unless intentional OTS), zero tangled limbs, and clean headroom for tallest and shortest cast members.


---


<!-- SOURCE: 32-character-acting-micro-expression-and-mannerism-engine.md -->

# Character Acting, Micro-Expression & Signature Mannerism Engine (UAAS v8.0 — On-Demand Specification)

> **Purpose:** Transform visually distinct characters into unforgettable, living IP personalities with unique physical habits, layered subtext expressions, and genuine interpersonal chemistry — eliminating generic "same-acting AI puppets".

---

## 1. Signature Mannerisms & Physical Tics (IP Identity Lock)
- Assign every recurring main character **1–2 unmistakable physical habits** locked across every episode:
  - Examples: pushing glasses up the nose before delivering criticism, calmly sipping coffee during chaos, tapping fingers impatiently, rubbing the back of the neck when embarrassed, or tilting head curiously when confused.
- Trigger these signature habits organically at story-appropriate beats so audiences immediately recognize and bond with the cast.

## 2. Subtext Facial Contradiction (Layered Human Emotion)
- Real humans rarely display one pure cartoon emotion at a time. Enable dual-channel facial acting (independent **Eyes/Brows** vs. **Mouth/Posture**):
  - *Polite Smile + Tense/Lowered Brows* = Passive-aggressive or hiding frustration.
  - *Watery Sad Eyes + Small Brave Smile* = Bittersweet resilience.
  - *Confident Smirk + Sweat/Rapid Blink* = Bluffing under pressure.

## 3. 0.2-Second Micro-Expression Flashes
- Before a character lies, hides pain, or tries to act cool, flash a brief **0.15–0.30 second** honest micro-expression (flash of guilt, panic, jealousy, or hurt) before snapping back into their "mask" expression.

## 4. Personality-Driven Idle Loops (Never Identical)
- Tailor every character's baseline breathing, blinking, and micro-fidgets to their temperament:
  - *Anxious / Energetic:* Faster shallow breaths, quicker eye darts, subtle shoulder bounce.
  - *Calm / Authoritative:* Deep slow chest rise, steady unhurried gaze, minimal wasted motion.
  - *Tired / Burned-Out:* Heavy half-lidded blinks, slight forward slouch, occasional slow exhale.

## 5. Interpersonal Chemistry & Posture Shifts
- Adjust a character's physical stance, personal-space distance, and eye contact based on **who** they are interacting with:
  - Relaxed lean-in with close friends vs. rigid upright posture near a strict boss/rival vs. protective lean near a younger sibling.

## 6. Thought-Before-Action Beat ("Thinking Eyes")
- Show the character's **brain working** `0.2–0.5s` before they speak or act: slight iris shift up-left/right (recalling/calculating), subtle brow knit, small inhale — then deliver the line.

## 7. Expressive Hand & Prop Acting
- Let hands reinforce emotion naturally: open palms for honesty, clenched fists for resolve, steepled fingers for scheming, gripping a mug tightly for comfort, or dramatic pointing for accusation.

## 8. Emotional Arc Carrying Across Cuts
- Never reset a character's face to sterile "neutral" immediately after a major emotional beat. Carry residual emotion (flushed cheeks, lingering grin, shaky posture, damp eyes) into the next 1–2 shots until a new event shifts their mood.

## 9. Silent Acting Beats (Zero-Dialogue Storytelling)
- Intentionally script at least 1–2 pure visual acting moments per video where a character conveys an entire realization, disappointment, or triumph purely through eyes, breath, and posture without a single spoken word.

## 10. Anti-Clone Acting Audit
- Verify across the cast that no two main characters share identical shock poses, identical idle cadence, or identical gesture vocabulary.


---


<!-- SOURCE: 37-stylized-art-movement-and-mixed-media-engine.md -->

# Stylized Art-Movement & Hybrid Mixed-Media Engine (UAAS v8.0 — On-Demand Specification)

> **Purpose:** Unlock iconic, scroll-stopping signature visual styles beyond standard 2D/3D — giving creators museum- and feature-film-grade mixed-media aesthetics (*Spider-Verse*, *Arcane*, *Paper Collage*, *Claymation*, *Retro Pixel*) with authentic procedural craft rules.

---

## 1. Spider-Verse Graphic Comic / Halftone Preset
- **Visual Craft:** Bold hand-inked contour lines, Ben-Day halftone dots in shadow regions, subtle CMYK chromatic offset on highlights, expressive comic impact pop-ups (*"BAM!" / "ZAP!"*), and intentional **on-twos (12–15fps)** stylized hero motion over smooth 24/30fps camera moves.

## 2. Arcane Painterly 3D-Brushstroke Preset
- **Visual Craft:** Sculpted 3D form volume wrapped in visible hand-painted gouache/oil brushstrokes, rich theatrical chiaroscuro lighting, crisp painted rim highlights, and atmospheric haze — zero sterile smooth plastic gradients.

## 3. Viral Documentary Paper-Cutout & Collage Preset
- **Visual Craft:** Textured torn-paper edges, subtle drop shadows separating paper layers from a kraft/cork/linen backdrop, animated tape/highlighter strips, authentic **paper-tear & fold transitions**, and tactile 12fps cutout wiggle.

## 4. Handmade Claymation & Stop-Motion Preset
- **Visual Craft:** Soft matte polymer-clay surface sheen, subtle realistic miniature depth-of-field (tilt-shift bokeh), tactile handcrafted imperfections, miniature studio spotlighting, and authentic stepped **12fps stop-motion cadence** with micro-jitter.

## 5. Retro 16-Bit Pixel Art & CRT Arcade Preset
- **Visual Craft:** Crisp nearest-neighbor pixel scaling (zero blurry bilinear smoothing!), limited authentic retro color palettes, optional subtle CRT scanlines & gentle glass curvature, and chiptune-accented UI boxes.

## 6. Ukiyo-e / Sumi-e Ink & Watercolor Storybook Preset
- **Visual Craft:** Visible cold-press watercolor paper grain, bleeding ink washes, delicate hand-drawn linework, negative-space breathing room, and gentle organic pigment bloom transitions.

## 7. Intentional Mixed-Media World Blending
- Allow purposeful style collisions for storytelling peaks (e.g., a 3D Realistic character entering a 2D Comic imagination sequence, or a paper-cutout diagram sliding over a 3D office scene) with clear visual border/transition framing so it feels artistic, never accidental.

## 8. Style-Locked Texture & Grain Consistency
- Lock the chosen art-movement's surface texture (halftone scale, brush size, paper tooth, clay sheen, or pixel grid density) uniformly across **characters, props, backgrounds, and typography** so nothing looks pasted from a different universe.

## 9. Art-Movement Motion Cadence Matching
- Automatically match frame-stepped motion feel to the chosen medium: smooth fluid 30fps for Arcane/3D Realistic vs. stylized stepped 12–15fps for Claymation, Paper Cutout, and Spider-Verse comic beats.

## 10. Readability Over Visual Noise Guard
- Ensure stylized textures (halftones, brush strokes, CRT scanlines, paper grain) NEVER obscure character eyes, lip-sync clarity, or subtitle legibility on mobile screens.

## 11. Motion-Comic Panel Pan/Zoom & Novel/Thread Adaptor
- When adapting novels, short stories, or viral threads into **Motion-Comic / Short-Drama**, stage crisp bordered comic panels with dynamic ease-in-out panel-to-panel camera pans, layered depth pop-outs, and punchy onomatopoeia graphics (*"BAM!" / "DEG!" / "WHOOSH!"*).

## 12. Ultra-Quota-Saver Stickman Vector/Sprite Explainer Preset
- For Free-Tier users or fast comedy/educational explainers (Casually Explained / Sam O'Nella vibe), render clean expressive **Stickman characters** via crisp Python Pillow/vector strokes or 1 ultra-lean `2x3` expression sheet — cutting image generation usage by up to **10x** while preserving sharp comedic timing and lip-sync.


---
