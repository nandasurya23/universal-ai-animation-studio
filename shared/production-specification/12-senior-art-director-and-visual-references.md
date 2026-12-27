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
