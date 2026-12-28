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

## 11. Technical Color Management & Single-Pass FFmpeg Post-Grade
- **Single-Pass FFmpeg Grading (Zero Python Frame-Loop Bottleneck):** Pre-bake static halation/bokeh/textures ONCE onto assets, and run global LUT/contrast (`eq`/`colorbalance`/`curves`), moving film grain (`noise=alls=4:allf=t`), and subtle vignette (`vignette=PI/6`) inside **ONE final FFmpeg encode pass** — 3x–5x faster with zero RAM spikes.
- **Delivery Color Space:** Standardize all web/social MP4 masters in **SDR `Rec.709`** (`yuv420p` + explicit `bt709` color space/transfer/primaries tags in FFmpeg) so colors match consistently across macOS, Windows, iOS, and Android players.
- **3D/2.5D Render View Transform:** When rendering in Blender EEVEE, lock `view_transform` to **`AgX`** (Blender 4.x) or **`Filmic`** (Blender 3.x) rather than `Standard` sRGB so bright lights, magic glows, and rim highlights roll off cinematically without harsh clipping.
