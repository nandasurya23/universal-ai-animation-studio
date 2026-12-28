# UAAS Bundle 04 — Senior Art Direction, Three-Point Lighting, Realistic Props & Director Craft



> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).



<!-- SOURCE: 05-animation-and-audio-standards.md -->

# UAAS Animation and Audio Methods Specification

**Version:** 1.0.0

---

## 1. Supported Animation Techniques

Select the animation technique that best fits the project's creative vision, budget/time constraints, and verified tool capabilities:

| Technique | Best Suited For | Key Production Characteristics |
| :--- | :--- | :--- |
| **2D Animation** | Character stories, anime, cartoons, explainers, drama, comedy | Keyframes, in-betweens, cel/vector shading, expressive line art |
| **3D Animation** | Stylized features, sci-fi, product demos, architectural/world showcases | 3D models, rigging, camera choreography, PBR or stylized shaders |
| **Motion Graphics** | Brand videos, documentaries, data storytelling, ads, presentations | Typography, vector shapes, kinetic transitions, clean timing curves |
| **Stop Motion** | Tactile/handcrafted tales, claymation, paper/felt aesthetics | Stepped frame rate (12 fps feel), physical texture cues, miniature lighting |
| **Whiteboard Animation** | Educational breakdowns, process storytelling, concept pitches | Progressive stroke reveal, hand-drawn markers, clean high-contrast canvas |
| **Cutout Animation** | Satire, paper-craft aesthetics, fast-turnaround episodic series | Layered rigid/pivoted parts, collage textures, snappy pose-to-pose motion |
| **AI-Generated Video** | Rapid cinematic concepts, surreal visuals, atmospheric storytelling | Image-to-video / text-to-video shots anchored to locked reference frames |
| **Mixed Media** | Experimental films, documentaries, music videos, hybrid ads | Intentional blend of 2D, 3D, live-action/photos, typography, and collage |

---

## 2. Supported Audio Elements

Every project selects only the audio layers required by its Production Brief:

1. **Narration:** Voiceover guiding story, documentary, or informational flow.
2. **Dialogue:** Character-to-character spoken exchanges with distinct voice profiles.
3. **Voice Acting:** Emotional performance direction (pacing, pauses, breath, intensity, subtext).
4. **Music (BGM):** Original or licensed score supporting pacing, mood shifts, and emotional peaks.
5. **Sound Effects (SFX):** Spot effects tied to on-screen action, transitions, impacts, and UI cues.
6. **Ambient Sound:** Continuous environmental beds (room tone, wind, city hum, forest, sci-fi hull) maintaining spatial continuity.
7. **Subtitles / Captions:** Time-coded SRT/VTT files (and optional burned-in stylized captions) synchronized to speech in the target language(s).

---

## 3. Method Selection Protocol

1. Match the visual style and animation technique from the approved Production Brief.
2. Cross-check against the **Tool Capability Detection** report.
3. Choose the simplest, highest-reliability pipeline that achieves the target aesthetic:
   - If direct video/animation generation tools are available, anchor every shot with locked keyframe assets.
   - If programmatic motion graphics or slideshow-plus-motion assembly (e.g., FFmpeg + high-res keyframes + Ken Burns/transitions + layered audio) is the verified local capability, state the method transparently.
   - If high-end external rendering (e.g., Blender, After Effects, external AI video platforms) is required, produce shot-by-shot prompts, timing sheets, and audio/subtitle stems ready for immediate import.
4. Keep audio mixing balanced: speech clearly intelligible above music and ambience, smooth ducking during dialogue/narration, and consistent loudness across scenes.


---


<!-- SOURCE: 08-director-animator-craft.md -->

# UAAS Director & Animator Professional Craft Specification (v2.0)

**Version:** 2.0.0  
**Applies to:** Both Antigravity Edition and Gemini Edition (`@uaas`)

---

## 1. Genre-Adaptive Physics, Lighting & Audio Presets

Never force one comedy/cartoon template onto every genre. Automatically select the matching craft preset based on the user's chosen genre and tone:

| Genre | Motion & Physics Style | Lighting & Color Script | Audio & SFX Signature |
| :--- | :--- | :--- | :--- |
| **Comedy / Sketch** | Snappy squash & stretch, exaggerated anticipation & overshoot, freeze-frame + spotlight | Bright, crisp key light; high-contrast comic accent flashes | Record scratch, boing/pop, crickets, anime gasp, sudden BGM drop before punchlines |
| **Drama / Storytelling** | Smooth, weighted motion, slow dolly zooms, subtle breathing & posture shifts | Warm opening → cool/muted low-point → golden/soft resolution | Piano/strings swell, natural room tone, expressive silence holds |
| **Horror / Mystery** | Slow creeping pan, micro-tremor, deliberate shadow reveals, Dutch angles | Low-key lighting, deep vignette, cold blue/emerald or harsh rim light | Distant ambience, heartbeat pulse, floorboards/wind, sudden sting |
| **Education / Explainer / Ad** | Clean ease-in-out kinetic typography, animated icons/charts, crisp callout pops | High-contrast clean palette, clear figure-ground separation | Clean upbeat lo-fi/corporate bed, subtle whoosh, crisp UI pop/ding |
| **Action / Sci-Fi / Fantasy** | Dynamic arcs, speed lines, impact frames, micro camera-shake, energy trails | High-contrast rim lighting, neon/magical glow accents, dramatic shadows | Synth/orchestral build-up, whooshes, impact booms, energy hums |
| **Documentary / History** | Multi-layer Ken Burns parallax on painterly/archival art, animated maps & timelines | Warm archival/cinematic grading, subtle dust/film atmosphere | Authoritative narration, subtle orchestral/ambient bed, period ambience |

---

## 2. Director's Camera Language & Visual Storytelling

### Shot Vocabulary
Direct every act with purposeful shot variety:
- **Wide Establishing Shot:** Introduces location, spatial layout, and atmosphere.
- **Medium / Two-Shot:** Anchors character interaction and body language.
- **Dramatic Close-Up:** Captures peak emotion, realization, or comedic shock.
- **Split-Screen:** Ideal for arguments, phone calls, parallel actions, or comparisons.
- **Dutch Angle:** Tilted framing for tension, confusion, horror, or chaos.
- **Freeze-Frame + Spotlight:** Optional narrator breakdown moment.

### "Show, Don't Tell" & Visual Metaphor Cutaways
- Express emotions and concepts visually first (slumped shoulders, stacked empty coffee cups, dimmed lighting, trembling hands, visual metaphors) rather than having a narrator over-explain what is already visible.
- Insert brief **Visual Metaphor Cutaways** or animated diagrams whenever an abstract concept, punchline, or explanation benefits from breaking out of a static talking scene.

### Emotional Color Script & Depth of Field
- Plan a deliberate color/lighting arc across acts (Setup → Conflict Shift → Climax → Resolution).
- Use **Rule of Thirds** and subtle **foreground/background depth** (softly dimmed/blurred background or foreground framing) so the viewer's eye locks immediately onto the primary subject.

---

## 3. Professional Animator Principles (12 Principles Applied)

1. **Anticipation → Action → Follow-Through (Secondary Motion):** Hair, clothing hems, glasses, ties, props, or steam trail slightly behind primary body motion.
2. **Eye-Line Match:** Characters speaking to each other look cleanly toward each other's screen position (left character looks right; right character looks left).
3. **Listening Acting:** Characters who are NOT currently speaking remain alive with subtle non-verbal reactions (nodding, raising eyebrows, glancing, sighing, fidgeting).
4. **Staging & Silhouette Readability:** Every shot's focal point and character silhouette must be readable within 0.5 seconds with zero visual clutter.

---

## 4. Spatial Continuity & Director's Rhythm

- **180-Degree Rule & Spatial Lock:** Lock left-right character placement and recurring room landmarks (doors, windows, desks, props) consistently across shots within the same scene to prevent disorienting jump-cuts.
- **Emotional Beat Sheet & Reaction Hold:** Structure every act as `Setup → Build-up → Peak/Turn → Release`, including a natural **0.3–0.8 second reaction hold** after major comedic, emotional, or plot-twist beats so the audience has room to feel the moment.

---

## 5. Studio-Grade Audio Direction

- **Emotion & Pause Tags:** Annotate key dialogue/narration lines with vocal direction (e.g., `[enthusiastic]`, `[whispering tensely]`, `[fast panicked]`, `[deadpan]`, `[0.8s pause before punchline]`).
- **Silence-as-a-Weapon:** Cut or drop BGM 0.5–1.0 seconds immediately before a major punchline or reveal to amplify impact.
- **J-Cut & L-Cut Transitions:** Let incoming audio/music lead a visual cut by ~0.5s (J-cut) or let outgoing ambience/music trail smoothly across the cut (L-cut) for cinematic flow.

---

## 6. Platform-Aware Retention Pacing

- **Pattern Interrupt (Social Media — YouTube / TikTok / Reels / Shorts):** Introduce a purposeful visual shift every **8–15 seconds** (camera angle change, new expression, visual cutaway, kinetic keyword pop-up, or micro-SFX) to keep attention high.
- **Loopable Ending (Optional for `9:16` Shorts / Reels / TikTok):** Design the final visual and spoken line to transition seamlessly back into the `0:00` opening hook when requested.

---

## 7. Professional 4-Layer Sound Design & Genre SFX Library (v2.1)

Never leave a video with a single flat looping BGM track. Every production must design **4 distinct, synchronized audio layers**:
1. **Layer 1 — Vocal / Performance:** Narration and distinct character dialogue with inline emotion/pause acting direction.
2. **Layer 2 — Dynamic Genre Backsound (Score):** Evolves with story tension (calm → rising tension → peak/climax → resolution), ducking cleanly under vocals.
3. **Layer 3 — Continuous Environmental Ambience:** Grounds the viewer inside the physical world (room tone, night crickets, howling wind, city traffic, rain, spaceship hum, crowded cafe).
4. **Layer 4 — Precision Spot SFX & Micro-SFX:** Exact sound cues timed to on-screen action, emotion, and transitions.

### Genre SFX & Backsound Reference Matrix
- **Horror / Thriller / Mystery:**
  - *Backsound:* Dark low-frequency drone, eerie bowed strings, dissonant slow piano, sub-bass tension riser.
  - *Jumpscare & Shock SFX:* Sudden loud orchestral/metallic sting, sharp screech, slamming heavy door, sudden demonic/eerie whisper, glass shatter.
  - *Atmosphere & Tension SFX:* Slow accelerating heartbeat, creaking floorboards, howling wind, flickering fluorescent buzz, heavy panicked breathing, distant echoing footsteps.
- **Comedy / Sketch:**
  - *Backsound:* Upbeat quirky lo-fi/pizzicato, bouncy comedic groove, sudden BGM freeze before punchlines.
  - *Comedic SFX:* Record scratch, crickets, sad trombone, cartoon boing/pop, anime gasp, rimshot, comic slip/bonk, sparkle/ting.
- **Drama / Emotional / Romance:**
  - *Backsound:* Warm expressive piano/cello/strings swell, intimate acoustic chords, intentional poignant silence.
  - *Emotional SFX:* Rain tapping on glass, soft clock ticking, deep sigh, distant wind chimes, gentle footsteps, cup set down softly.
- **Action / Sci-Fi / Fantasy:**
  - *Backsound:* Epic hybrid orchestral/synth build-up, pulsing bassline, triumphant climax theme.
  - *Action SFX:* Cinematic braaam, tension riser, fast whoosh, heavy impact boom, energy charge/laser, metallic clash, magical shimmer.
- **Education / Documentary / Commercial:**
  - *Backsound:* Clean modern upbeat/inspiring bed, authoritative subtle documentary score.
  - *Precision SFX:* Crisp UI pop/click, smooth transition whoosh, page turn, marker/chalk scribble, highlight chime.

---

## 8. Cinematic Screenwriting, Mini-Series Plotting & Anti-Robotic Storytelling (v2.1)

Every video — whether a 45-second short or a 10-episode Mini-Series — must feel like **watching a real film or crafted story**, NEVER like a robotic AI reading bullet points.

### Anti-Robotic Storytelling Rules
1. **Natural Human Dialogue:** Write how real people actually speak in the target language — include interruptions, contractions, spontaneous reactions, subtext, varied sentence lengths, and distinct character speech habits. **FORBID** stiff, essay-like, or repetitive AI phrasing.
2. **Creative Spark:** Actively weave in visual gags, clever callbacks, subtle foreshadowing, memorable lines, and unexpected micro-twists that reward attentive viewers.
3. **Full Scripted Scenes (Not Vague Summaries):** Inside every Master Execution Prompt, write the actual **scene-by-scene plot, concrete character dialogue lines, narration lines, acting beats, and exact inline `[SFX]` / `[BGM]` cues** so Tab Task performs a real screenplay rather than improvising generic filler.

### Mini-Series & Episodic Plotting Mode
When a user wants a **Mini-Series** (e.g., 3–10 episodes):
1. Build a **Mini-Series Bible & Episode Roadmap** (overall season arc, recurring mystery/goal, and 1-sentence plot per episode).
2. Plot each episode with a complete mini-arc (`Cold Open / Hook → Setup → Rising Conflict → Climax → Episode Resolution + Cliffhanger Bridge to Next Episode`).
3. Output the full scripted **Master Execution Prompt** for the current episode + an updated **Continuity Save Card** carrying character states, unresolved threads, and cliffhanger setup straight into the next episode.

---

## 9. Professional Cameraman / Director of Photography (DoP) Engine (v3.1)

Never allow robotic, stiff, linear, or static-monotonous camerawork. Direct every shot like a seasoned human cinematographer operating a real film lens:

### A. Organic Camera Physics (Anti-Robotic Motion)
- **Micro-Handheld / Steadicam Breathing:** Even during calm dialogue, apply a barely perceptible organic floating drift (±2–4px slow sine-wave) so the camera feels held by a human operator rather than frozen on a dead tripod.
- **Cinematic Easing Only (Zero Linear Motion):** Every pan, tilt, push-in, and pull-out must use smooth ease-in-out / cubic-bezier curves (soft start → fluid glide → gentle settle). **FORBID** constant-speed robotic pans or abrupt stops.
- **Damped Impact Shake:** On jumpscares, slams, explosions, or comedic shock, trigger a crisp impact shake that decays organically within 0.25–0.5s.

### B. Motivated Camera Moves (Every Move Serves Story & Emotion)
- **Slow Push-In:** Gradually tighten toward a character's face as tension rises, emotion deepens, or a revelation approaches.
- **Slow Pull-Out (Reveal):** Pull back smoothly to reveal hidden context around the character (e.g., a looming shadow behind them or an empty room).
- **Snap-Zoom / Crash-Zoom:** Fast 0.15–0.25s zoom straight onto a shocked/deadpan face for sharp comedic or surprise timing.
- **Conversational Tracking Pan & Reaction Cuts:** Track speakers smoothly and cut briefly to the listener's reaction right before a punchline or twist.
- **Whip-Pan + Subtle Motion Blur:** Energetic horizontal sweep for crisp location or time transitions.

### C. Multi-Plane Parallax & Simulated Rack Focus
- Separate depth into **3–4 parallax planes** (Foreground softly blurred/fastest → Midground sharp characters → Background slower → Horizon slowest) for genuine cinematic depth on every move.
- **Simulated Rack Focus:** Shift focus depth intentionally (e.g., soften foreground while sharpening a threatening figure or crucial clue in the background — ideal for horror, mystery, and drama).

### D. Anti-Monotonous Shot Rhythm & Compositional Hygiene
- **No Repeated Identical Framing:** Never hold the exact same shot size and camera angle across consecutive beats; vary naturally (`Wide Establishing → Medium Two-Shot → Close-Up → Over-the-Shoulder → Detail Cutaway`).
- **Headroom & Lead Room:** Maintain balanced headroom (character heads neither cramped against the top edge nor sunk too low) and proper lead/looking room in the direction characters face or look — in both `16:9` and `9:16`.
- **Viewer Comfort:** Keep camera motion purposeful and eye-friendly (zero nauseating random shaking or jitter).

### E. Master Cinematographer / DoP Upgrades (v4.6)
- **Lens Psychology & Subtle Optical Feel:** Match simulated focal length to emotion — *Wide 24mm feel* for scale, absurd comedy, or claustrophobic horror vs. *Portrait 50–85mm feel* (creamy shallow-depth bokeh) for intimate drama and dialogue, plus subtle natural lens flare on bright light sources.
- **Emotional Vertical Camera Angles:** Use **Low Angle** (authority, grandeur, threat), **High Angle** (vulnerability, panic, isolation), **Eye-Level** (equal empathy), and **Overhead / Top-Down** (desk layouts, maps, clever reveals).
- **Format-Aware Camera Blocking (`16:9` vs. `9:16`):**
  - `16:9` Widescreen: prioritize horizontal tracking pans and side-by-side two-shots.
  - `9:16` Vertical (Reels/TikTok/Shorts): prioritize **Vertical Tilt (up↔down)**, **Stacked Depth Framing** (Character A foreground-lower, Character B/prop midground-upper), and **Dynamic Speaker Cuts** so subjects are never clipped at mobile screen edges.
- **"Eye-Trace" Cut Continuity:** Position the focal point of Shot B close to where the viewer's eyes rested at the end of Shot A so cuts feel effortless and never cause eye fatigue.
- **Genre-Specific Camera Tempo Profile:** *Creeping Slow + subtle fear tremor* (Horror), *Silky Slow Dolly* (Drama), *Snappy Whip & Elastic Snap-Zoom* (Comedy), *Crisp Controlled Slide* (Education/Commercial).


---


<!-- SOURCE: 12-senior-art-director-and-visual-references.md -->

# UAAS Senior Art Director, Anti-AI-Slop & Open-Source Visual Reference Specification (v4.3)

**Version:** 4.3.0  
**Applies to:** Gemini Edition (`@uaas` v4.3) & Antigravity Edition

---

## 1. Pre-Generation Open-Source Visual Reference Research (Tab Chat Gate)

Before locking visual descriptions for environments, local culture (e.g., Indonesian street stalls, boarding rooms, traditional attire), historical eras, architecture, vehicles, or specific artistic movements:

1. **Search Open-Source & Public-Domain Visual Sources FIRST:** Use web search in Tab Chat to research authentic visual references from open-source / royalty-free / public-domain repositories such as **Wikimedia Commons, Unsplash, Pexels, Smithsonian Open Access, Google Arts & Culture, and OpenGameArt**.
2. **Extract Authentic Visual Grounding:** Pull concrete real-world details — exact architectural shapes, authentic fabric textures, local signage aesthetics, realistic props, era-accurate silhouettes, and natural lighting conditions — instead of relying on generic Western/AI default stereotypes.
3. **Embed Grounded Art Direction into the Master Prompt:** Translate those researched real-world details into concrete, specific visual instructions for Nano Banana (and optionally provide verified open-source reference links if the user wants to attach an image in Tab Task — never fabricate URLs).

### 1A. Mandatory Google Visual Reference Research for Football Comedy & Stylized Caricatures (v11.3)
Whenever the user requests **football/sports comedy, biographical parodies, or caricatures inspired by recognizable public athletes, coaches, or historical figures**:
1. **Search Google / Wikimedia Commons FIRST:** Research authentic visual traits BEFORE generating a single character image — specifically locking **face shape, hairline/hairstyle, eyebrows, facial hair, build/posture, jersey silhouette/colors, and iconic celebration gestures**.
2. **Stylized Cartoon / 3D Caricature Translation (Zero Uncanny Deepfakes):** Translate those researched traits into unmistakably stylized **3D Cartoon / 2D Comic / Caricature** art so viewers instantly recognize who is being referenced with comedic charm, while remaining 100% safe (zero deceptive photorealistic deepfakes, zero body-shaming, zero defamation).
3. **Lock Reference Consistency Across Every Shot:** Freeze that researched caricature anchor across all expressions, poses, and scenes so the face never drifts mid-video.

---

## 2. Anti-AI-Slop & Natural Tactile Texture Rules (MANDATORY)

Actively eliminate every hallmark of cheap, generic "AI-looking" imagery:

### Strictly Forbidden ("AI Slop")
- Overly smooth, shiny, waxy, or plastic-looking skin and surfaces.
- Generic over-saturated cyan-magenta/purple neon lighting unless explicitly scripted for cyberpunk/sci-fi.
- Sterile, unnaturally spotless rooms with rigid mirror symmetry.
- "Same-face syndrome" where every character shares the exact same generic AI face with swapped hair.
- Mismatched "sticker-on-photo" composites where characters and backgrounds have incompatible rendering styles or lighting.

### Mandatory Natural & Tactile Craft
- **Tactile Surface Textures:** Subtle film grain, woven fabric grain on clothing, matte natural wood/plaster/paper textures, organic brush/ink line variation (for 2D/illustration), or soft matte subsurface shading (for 3D cartoon).
- **Lived-In Environmental Clutter:** Authentic everyday imperfections — slightly angled books, tangled desk cables, half-empty coffee mugs, subtle wear on walls, natural fabric folds, and believable shadows.

---

## 3. Pro Character Designer: Shape Language & Color Harmony

1. **Contrasting Shape Language (Anti Same-Face):** Design every recurring character in the same project with distinct silhouettes, head shapes, eye/nose proportions, heights, and builds (e.g., warm rounded shapes vs. sharp angular lines vs. tall slender vs. compact energetic) so characters are recognizable even as black silhouettes.
2. **60-30-10 Color Harmony Rule:** Balance every scene with 60% dominant environment tone, 30% supporting midtones, and 10% character/prop accent colors so characters pop naturally without garish clash.

---

## 4. Multi-Angle & Action Pose Pack (Anti-Monotonous Front-Facing Puppets)

Never limit characters to a single stiff front-facing pose. For every main character, specify:
- **3/4 View** (primary conversational angle — far more natural than flat front-facing).
- **Side Profile / Over-the-Shoulder Angle** (for looking at props, screens, horizons, or scene partners).
- **2–3 Dynamic Action / Gesture Poses** tailored to the story (pointing, holding props, leaning forward, slumping tiredly, recoiling in shock).
- Plus locked expression variants, 3 lip-sync mouth frames, and open/blink eye states.

---

## 5. Motivated Natural Real-World Lighting Blueprint

Replace flat, shadowless AI lighting with a **clear, motivated real-world light source** per scene:
- Examples: soft diffused morning window light, warm tungsten desk lamp pool at night, golden-hour late-afternoon backlight, slightly flickering dim hallway fluorescent, or cool overcast daylight.
- Pair with **atmospheric depth** (slightly softer/darker foreground framing props and gently desaturated distant background) so the viewer's eye locks effortlessly onto the characters.

---

## 6. Art Direction Integration Check (Full-Scope QC Addition)

Before MP4 export in Tab Task, Full-Scope QC must verify:
- Characters, props, and backgrounds share **100% unified texture, color grading, and light-source direction** (zero "cutout sticker" feel).
- Zero plastic/waxy AI artifacts, zero same-face drift, and genuine pose/angle variety across all scenes.

---

## 7. 3D Ultra-Realistic / Photorealistic CGI Mode (v5.2 — Unreal Engine / Cinema CGI Grade)

UAAS fully supports **3D Ultra-Realistic / Photorealistic CGI characters** (for original fictional characters — never unauthorized deepfakes of real people) alongside 3D Cartoon, 2D, and Anime:

1. **Photorealistic Skin & Facial Micro-Detail (Anti-Uncanny / Anti-Wax):**
   - Visible natural skin pores, subtle natural imperfections/creases, soft subsurface scattering (SSS) on ears, nose, and cheeks, balanced natural matte-to-skin-sheen — **STRICTLY FORBID** airbrushed plastic doll skin or uncanny dead eyes.
2. **Lifelike Eyes & Individual Hair Strands:**
   - Wet corneal catchlights reflecting the scene's actual Key Light, crisp detailed irises, realistic eyelashes/brows, and natural individual flyaway hair strands (never solid plastic helmet hair).
3. **Cinema Fabric, Lens & Lighting Realism:**
   - Micro-woven fabric grain, realistic stitching, gravity folds, `50–85mm f/1.8` shallow depth-of-field bokeh, subtle film grain, and motivated Three-Point film lighting.
4. **Subtle Realistic Motion Calibration & Photorealistic Lip-Sync (v6.4 — CRITICAL):**
   - When **3D Ultra-Realistic** is chosen, **DISABLE exaggerated cartoon squash & stretch** and **FORBID pasting separate 2D cartoon mouth PNG stickers** onto photorealistic faces (which causes misalignment and color seams).
   - Instead, use **feathered lower-face / mouth-region smooth alpha-blend** (or subtle anatomically grounded jaw-warp) across 2–3 identically-lit, head-locked face states driven directly by the **audio RMS energy envelope per frame** (`rms > silence_threshold` → smooth proportional opening; `rms <= silence_threshold` → 100% cleanly closed).
   - **Smart CGI Shot Blocking:** Pair tightly RMS-synced Close-Ups on key punchy lines with Over-the-Shoulder shots, listener Reaction Shots, and Visual Cutaways on long explanatory lines to maintain 100% cinema realism with zero uncanny valley.


---


<!-- SOURCE: 16-master-lighting-and-realistic-props-engine.md -->

# UAAS Master Lighting, Atmosphere & Realistic Natural Props Engine (v4.8)

**Version:** 4.8.0  
**Applies to:** Gemini Edition (`@uaas` v4.8) & Antigravity Edition

---

## 1. Master Lighting & Atmosphere Engine (Gaffer / Lighting Artist)

Never rely on flat, uniform, shadowless illumination. Light every scene like a feature animated film:

### A. Three-Point Film Lighting System
1. **Motivated Key Light:** Primary directional light tied to a visible real-world source (sunlight through window, warm desk lamp, overhead fluorescent, streetlight, campfire, monitor glow).
2. **Tinted Bounce / Fill Light:** Soft ambient fill reflected from the environment so shadows stay rich and colored (e.g., cool blue-violet shadows in a warm sunlit room — NEVER muddy dead gray or pitch-black unless scripted for horror).
3. **Subtle Rim / Back Light:** Crisp edge highlight tracing hair, shoulders, and silhouettes to separate characters cleanly from the background.

### B. Color Temperature Contrast (Warm vs. Cool)
- Create cinematic depth by pairing contrasting light temperatures where natural (e.g., warm `3200K` tungsten indoor desk lamp against cool `6500K` twilight/moonlight outside the window, or soft cyan monitor glow against a dim warm bedroom).

### C. Directional Shadow Lock & Atmospheric Volumetrics
- **Single Consistent Light Direction:** Every cast shadow across characters, furniture, and props within the same shot must fall in the **exact same direction** matching the Key Light.
- **Volumetric & Atmospheric Depth:** Use subtle *god rays* (light shafts through windows/fog), gentle distant atmospheric haze (far background slightly lower contrast), and living light dynamics (candle/lamp flicker, passing car headlights, lightning flashes, screen glow reflections).

---

## 2. Production Design & Realistic Natural Props Engine (Property Master)

Make every object and set piece feel physically believable, tactile, and naturally lived-in:

### A. Real-World Scale & Ergonomics Lock
- Strictly maintain realistic human-to-prop scale across all shots: doors taller than standing characters, desk height at elbow/waist level, phones/mugs/pens sized naturally to fit character hands (never oversized cartoon toys unless deliberately stylized).

### B. Material-Accurate Light Response (Tactile Realism)
Render each material according to real physical light behavior:
- **Glass, Water & Liquids:** Semi-transparency, crisp specular glints, subtle condensation on cold drinks, soft rising steam on hot drinks.
- **Metal & Electronics:** Sharper reflective highlights and subtle brushed/matte finishes.
- **Fabric & Clothing:** Soft matte weave texture, realistic gravity folds, zero glossy plastic sheen.
- **Wood, Paper, Plaster & Ceramics:** Organic grain, subtle imperfections (worn desk edge, creased paper, gentle matte ceramic sheen).

### C. Hero Props vs. Storytelling Set Dressing
- **Hero Props** (story-critical items characters hold or interact with: phone, notebook, key, coffee cup, clipboard, weapon/tool) must be generated as clean separate layers with **100% locked shape, color, and scale** across every scene.
- **Natural Set Dressing:** Arrange background props organically (slight natural angles, everyday clutter, character-telling items like sticky notes, chargers, plants, stacked books) — NEVER lined up in sterile, symmetrical showroom rows.
- **Physical Weight & Contact:** Objects resting on tables/floors must cast crisp **grounded contact shadows**; objects held by characters must align properly with hand grip and show believable weight when moved or set down.

---

## 3. Lighting & Props QC Audit (Full-Scope Addition)

Before MP4 export in Tab Task, Full-Scope QC must verify across `0:00 → End`:
- Consistent Key Light & cast-shadow direction across characters, furniture, and props in every shot.
- Natural Three-Point depth (clean Rim Light separation, rich tinted shadows, zero flat lighting).
- Accurate prop scale relative to character hands/bodies, locked Hero Prop consistency, realistic matte/gloss material contrast, and grounded contact shadows with zero floating props.


---
