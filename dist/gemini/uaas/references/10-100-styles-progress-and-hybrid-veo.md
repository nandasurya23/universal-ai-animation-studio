# UAAS Bundle 10 — 100 Visual Styles Library, Live Progress Tracker & Hybrid Veo Quota-Smart Engine



> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).



<!-- SOURCE: 41-hybrid-veo-cinema-and-quota-smart-video-engine.md -->

# Hybrid Veo Cinema & Ultra-Quota-Saver AI Video Engine (UAAS v8.2 — On-Demand Specification)

> **Purpose:** Allow **Gemini AI Pro** and **Gemini AI Ultra** users to harness Google's native **Veo** AI video model (`~5–8s` per clip) for breathtaking cinema hero shots **WITHOUT burning daily quota, breaking character consistency, or ruining Indonesian/multilingual lip-sync** — while keeping **Gemini Free / Plus** 100% safe on zero-Veo Nano Banana 2.5D mode.

---

## 1. Tier-Aware Quota Budgeter (Automatic by Gemini Plan)
Ask or detect the user's preferred mode in Tab Chat:
- **Free / Plus / Maximum-Quota Mode (`0 Veo Clips` — Default):** 100% Nano Banana layered assets + 2.5D Virtual 3D Camera & Code Animation. Zero Veo quota spent; full visual quality preserved.
- **Gemini AI Pro — Ultra-Saver Hybrid Mode (`MAX 1 Veo Clip / Video`):** Protects Pro's tight daily Veo allowance (~3–5 clips/day) so users can still produce **3–5 hybrid cinema videos per day**.
- **Gemini AI Ultra — Cinema Director Hybrid Mode (`2–4 Veo Clips / Video`):** Unlocks Opening Hook + Climax Action + Living Backdrop + B-Roll variety while keeping dialogue scenes 100% locked in 2.5D.

## 2. Smart Auto-Skip Filter (`0 Veo` When Unnecessary)
- If a video is primarily indoor talking-head comedy, whiteboard tutorial, infographic explainer, or pure 2D cartoon where Nano Banana 2.5D + Virtual 3D Camera + VFX Loops already achieve 95%+ identical impact, **automatically recommend `0 Veo Clips`** so the user saves their Pro Veo quota for high-impact cinematic projects.

## 3. "1 Clip = 3–4 Cinema Shots" Multi-Beat Slicing
- Never waste 3 separate Veo generations on 3 short moments.
- Design **ONE continuous 8-second camera-move Veo prompt** containing 3 distinct visual beats (e.g., *0.0–2.5s: wide neon rain street → 2.5–5.5s: smooth push-in through glass cafe window → 5.5–8.0s: dramatic close-up of steaming coffee/glowing screen*).
- Use FFmpeg to **slice that single 8s clip into 3–4 separate B-roll cuts** distributed across Opening Hook, Mid-Video Transition, and Climax/Outro. **1 Veo quota = 3–4 expensive cinema shots.**

## 4. Fast Slow-Motion Stretch (`0.6x–0.75x`, Anti-Timeout)
- Stretch atmospheric, scenic, or emotional Veo B-roll clips to **`0.6x–0.75x` slow motion** using fast CPU-safe FFmpeg filters (`setpts=1.35*PTS,framerate=fps=30` or `tblend=all_mode=average` — **AVOID heavy `minterpolate` optical-flow on Cloud VM CPUs**, which can stall 5–10 minutes and trigger timeouts!), turning a single **8-second Veo clip into 11–13 seconds** in 2–3 seconds at zero extra quota cost.

## 5. Seamless Living Backdrop Loop (`1 Clip = 3–15 Min Living World`)
- Generate **1 single 8-second Veo clip** of pure environmental motion (rain streaks on window, moving night traffic, drifting clouds, flickering campfire, swaying sunlit leaves).
- Convert it via FFmpeg into a **seamless crossfade / ping-pong loop** and composite Nano Banana 2.5D characters cleanly on top — **1 Veo clip powers an entire 3–15 minute video's living background**.

## 6. First-Frame Anchor Bridge & Zero-Retry Policy (Anti-Waste Gate)
- **NEVER** call Veo blindly or burn retries guessing the visual look:
  1. Generate and QC the **Nano Banana First-Frame Anchor Image FIRST** (matching exact Character/World Bible lighting, palette, and architecture — near-zero quota cost).
  2. Only after the First-Frame image passes QC, trigger **EXACTLY 1 Veo generation** (`MAX_VEO_RETRIES = 0` in Ultra-Saver Mode) using that image as the start frame so style & colors match adjacent 2.5D scenes seamlessly.
  3. Fix any minor framing, speed, exposure, or duration tweaks strictly in **FFmpeg** (crop, stabilize, LUT grade, speed-ramp) — NEVER burn a second Veo clip for minor polish.

## 7. Veo Audio Mute & UAAS Dolby Audio Override (Zero Broken Lip-Sync)
- **FORBID** relying on Veo to generate long spoken dialogue or Indonesian/slang lip-sync (high risk of morphing mouths and garbled speech).
- Keep all dialogue/lip-sync scenes on UAAS's **Audio-First Master Clock 2.5D/3D-Realistic Engine** (`<= 50ms` accuracy).
- Mute or attenuate native Veo audio (`-∞ dB` or subtle ambience bed only) and replace it with UAAS's **4-Layer Expressive Voice Acting, Dynamic BGM, and Spatial SFX**.

## 8. Seamless Color, Film-Grain & Transition Blending
- Match the Veo clip's color temperature, contrast curve, film grain (`2–5%`), and exact resolution/FPS (`1920x1080` or `1080x1920`, `30 fps`) to the surrounding 2.5D scenes using the active Colorist LUT (`26-colorist-and-film-look-grading-engine.md`).
- Bridge Veo ↔ 2.5D cuts with **Whip-Pans, Foreground Wipes, Match Cuts, or J-Cut Sound Bridges** so viewers never notice the switch.

## 9. Reusable Cross-Episode "Veo B-Roll & Intro Bank"
- For Mini-Series or ongoing channels (Ep 1–20), generate **1 Veo Series Intro / City Establishing Shot** in Episode 1 and **reuse that exact verified clip** across all subsequent episodes (`0` extra Veo quota spent on Ep 2–20).

## 10. Automatic Graceful Fallback (Zero Render Failure)
- If Veo is unavailable on the user's account tier, rate-limited, or out of daily quota during Tab Task execution, **automatically fall back cleanly** to UAAS's **Virtual 3D Camera (`24`) + Dynamic VFX Loop (`20`)** without failing or halting the MP4 render, and note the fallback honestly.

## 11. Model-Agnostic I2V Motion Prompting Rules (Anti-Morphing)
Whether targeting Veo or any connected Image-to-Video (I2V) generator, structure every motion prompt cleanly to prevent limb/face warping:
- **Single-Action-Per-Clip Rule:** Direct **1 clear primary subject action + 1 motivated camera move** per 5–8s clip (never cram 3 complex plot events into one I2V prompt).
- **Separate Subject Motion vs. Camera Motion:** State `[SUBJECT MOTION]` and `[CAMERA MOTION]` explicitly (e.g., *"Subject slowly turns head screen-left as rain falls; camera executes a smooth slow push-in, 50mm lens, steady framing"*).
- **First-Frame → Last-Frame Continuity Bridge:** When chaining consecutive I2V shots, extract the clean final frame of Clip A as the visual lighting/color reference for Clip B, or cut across a motivated angle change (Wide → OTS/ECU) rather than forcing continuous morphing.


---


<!-- SOURCE: 42-100-visual-styles-and-live-progress-tracker.md -->

# 100 Visual Styles Library & Live Progress Tracker (UAAS v8.4 — On-Demand Specification)

> **Purpose:** Give creators **100 distinct, production-ready visual styles** across 10 intuitive categories (with zero bloat in Tab Chat via on-demand loading) AND enforce a **Live Progress Milestone Tracker (`10% → 100%`)** during Gemini Tab Task execution so users always know what is running and how far along the render is — without leaking raw code.

---

## PART A: 100 Distinct Visual Styles Catalog (10 Categories × 10 Styles)

> **Tab Chat UX Rule:** Never dump all 100 styles at once in Q5. Present the **top 4–5 categories or popular picks** first, and if the user wants more options or names any category/vibe, open this catalog and offer exact matches!
>
> **Universal Physical-Material Realism Rule (MANDATORY ACROSS ALL 100 STYLES):** Regardless of which style is selected, EVERY Nano Banana prompt MUST enforce: (1) **Authentic Surface Micro-Texture** (polymer clay fingerprints, cold-press watercolor paper grain, woven fabric/skin pores for 3D, analog cel ink bleed for 90s anime, torn fiber edges for papercraft), (2) **Physical Light Interaction** (matte diffuse cloth/paper, wet specular eye/glass catchlights, grounded ambient occlusion under feet & folds — zero floating stickers), (3) **Style-Matched Lens Optics** (macro tilt-shift `f/2.0` for Clay/Diorama, `35–85mm` shallow bokeh for 3D/Cinema/Anime, crisp nearest-neighbor zero-blur for Pixel Art), and (4) **Explicit Anti-AI-Slop Negative Guard** (forbid plastic doll skin, generic cyan-magenta glow, airbrushed smudge, sterile symmetry, or clipart flatness).

### Category 1 — 3D Animation & Feature CGI (01–10)
1. **3D Cartoon Modern (Pixar / DreamWorks Style):** Bright expressive forms, smooth subsurface textures, cinematic studio lighting.
2. **3D Ultra-Realistic / Photorealistic CGI (Unreal / Cinema CGI):** Natural skin pores, subsurface scattering, wet corneal catchlights, stray hair strands, grounded realistic micro-acting (zero cartoon squash-stretch).
3. **3D Arcane Painterly:** Sculpted 3D character/world volumes wrapped in visible hand-painted gouache/oil brushstrokes.
4. **3D Claymation / Stop-Motion:** Soft polymer-clay matte sheen, subtle handcrafted imperfections, miniature tilt-shift depth, stepped 12fps motion.
5. **3D Low-Poly Geometric:** Faceted polygonal surfaces, crisp directional flat-shaded planes, clean modern color blocks.
6. **3D Stylized Isometric:** Elevated 30° isometric diorama perspective, cute rounded proportions, ideal for tech, business & explainers.
7. **3D Miniature Diorama / Toy-World:** Ultra-detailed tabletop miniature sets with strong macro bokeh and warm practical spotlights.
8. **3D Vinyl Designer Toy (Pop-Mart Style):** Smooth satin/glossy collectible vinyl finish, stylized cute proportions, vibrant studio rim light.
9. **3D Porcelain & Ceramic Sculpture:** Delicate glazed ceramic sheen, subtle fine-art elegance, soft diffused gallery lighting.
10. **3D Felt & Wool Plush Stop-Motion:** Fuzzy needle-felted wool fibers, stitched fabric seams, cozy tactile handmade charm.

### Category 2 — Anime, Manga & East Asian Illustration (11–20)
11. **Anime Modern Cinematic (Makoto Shinkai / Ufotable Style):** Luminous skies, rich lens flares, detailed expressive eyes, crisp modern shading.
12. **Anime Classic 1990s Cel-Animated:** Soft analog cel glow, subtle film grain, nostalgic 90s color palette, hand-inked line weight.
13. **Ghibli Warm Hand-Drawn Gouache:** Lush painterly nature backgrounds, warm sunlit pastel palette, gentle organic character lines.
14. **Seinen Gritty Dark Anime:** Realistic anime proportions, heavy shadow crosshatching, muted desaturated atmospheric tones.
15. **Chibi / Cute Kawaii 2D:** Oversized expressive heads, tiny bouncy bodies, bold cute reactions for light comedy & kids.
16. **Shonen High-Energy Action Lineart:** Sharp dynamic angles, bold variable-width ink strokes, intense speed-lines and impact contrast.
17. **Monochrome Manga Ink & Screentone:** Crisp black-and-white Japanese ink art, dotted screentone shading, optional single crimson/gold accent.
18. **Webtoon / Manhwa Full-Color Digital:** Clean sharp lineart, dramatic soft-airbrush & cel-hybrid lighting, vibrant modern fashion detail.
19. **Ukiyo-e Japanese Woodblock Print:** Flat bold outlines, mineral pigments, textured rice paper, classic wave/cloud motifs.
20. **Sumi-e Ink Wash Painting:** Expressive black calligraphy brush washes, soft pigment bleeds, poetic negative space on parchment.

### Category 3 — 2D Cartoon, Comic & Pop Art (21–30)
21. **Spider-Verse Graphic Comic / Halftone:** Bold comic ink contours, Ben-Day halftone shadow dots, CMYK highlight offset, stylized on-twos motion.
22. **2D Classic Cel-Shaded Cartoon:** Clean bold outlines, crisp two-tone shading, lively squash-and-stretch comedy acting.
23. **Kurzgesagt Modern Flat Vector:** Precision geometric vector art, vibrant harmonious gradients, glowing accents — gold standard for science & edu.
24. **Indonesian Pop Comic / Indie Doodle:** Expressive relaxed hand-drawn lines, bright relatable street/office colors — ideal for `gue–lu` comedy.
25. **1930s Rubber-Hose Vintage Cartoon:** Classic pie-cut eyes, bouncy rubber limbs, warm vintage sepia/muted grain, playful retro swing.
26. **1990s Saturday Morning TV Cartoon:** Energetic bold outlines, punchy saturated colors, classic broadcast cartoon charm.
27. **Western Ink-Heavy Superhero Comic:** Dramatic deep-black ink shadows, heroic anatomy, bold comic color grading.
28. **Franco-Belgian Ligne Claire (Tintin Style):** Uniform crisp ink outlines, clean flat daylight colors, rich architectural detail.
29. **Pop-Art Bold Halftone (Lichtenstein / Warhol):** Primary-color blocks, oversized comic dots, punchy graphic contrast.
30. **Editorial Newspaper Caricature:** Expressive exaggerated facial features, witty ink-and-wash satire texture (strictly respectful, zero body-shaming).

### Category 4 — Painterly, Fine Art & Storybook (31–40)
31. **Soft Watercolor Storybook:** Translucent pigment washes, visible cold-press paper tooth, warm bedtime-story gentleness.
32. **Thick Oil Painting Impasto:** Rich visible palette-knife oil textures, deep gallery lighting, museum-grade drama.
33. **Textured Gouache Picture Book:** Matte opaque brush textures, charming flat-depth storybook compositions.
34. **Impressionist Sunlit Brushstrokes (Monet Style):** Shimmering dappled light, soft broken color strokes, poetic outdoor glow.
35. **Pastel Chalk & Charcoal Sketch:** Soft powdery pastel hues over grainy tinted paper, delicate charcoal contour shading.
36. **Stained-Glass Cathedral Mosaic:** Luminous jewel-toned glass segments framed by dark lead lines with backlit glow.
37. **Illuminated Medieval Manuscript:** Gold-leaf accents, ornate parchment borders, classic historical chronicle aesthetic.
38. **Art Nouveau Floral Elegance (Mucha Style):** Flowing organic whiplash lines, muted gold/sage palettes, graceful decorative framing.
39. **Art Deco 1920s Gold & Geometric:** Symmetrical sunburst geometry, obsidian black, champagne gold, and emerald luxury.
40. **Renaissance Chiaroscuro Fine Art:** Dramatic single-source spotlighting emerging from deep velvety shadows, timeless classical weight.

### Category 5 — Paper, Craft & Tactile Stop-Motion (41–50)
41. **Paper Cutout / Collage Documentary:** Layered torn-paper edges, soft drop shadows over kraft/cork backdrop, viral explainer aesthetic.
42. **Layered 3D Papercraft Shadowbox:** Multi-tier laser-cut paper depth frames illuminated by warm internal backlighting.
43. **Origami Folded Geometry:** Crisp creased paper facets, delicate shadow folds, clean sculptural minimalism.
44. **Torn Magazine Punk Zine Collage:** High-energy cut-and-paste newsprint, tape strips, halftone cutouts, rebellious indie rhythm.
45. **Felt & Fabric Patchwork Puppet:** Stitched cloth characters, button/fabric textures, cozy Sesame-style tactile warmth.
46. **Carved Wooden Marionette / Timber Craft:** Visible wood grain, warm varnished oak/pine carving, handcrafted fairy-tale charm.
47. **Embroidery & Cross-Stitch Textile:** Woven thread stitches on linen canvas, rhythmic handcrafted needlework aesthetic.
48. **Cardboard DIY Miniature Craft:** Corrugated kraft cardboard sets, marker doodles, tape details, playful creative indie vibe.
49. **Sand-Art Animated Silhouette:** Warm backlit golden sand table morphing smoothly from scene to scene.
50. **Modern Shadow-Puppet / Wayang Silhouette:** Crisp dramatic dark silhouettes dancing against luminous warm amber/crimson backlit screens.

### Category 6 — Whiteboard, Sketch & Infographic (51–60)
51. **Classic Whiteboard Marker Explainer:** Crisp black/blue/red dry-erase drawings animating cleanly on bright matte white board.
52. **Chalkboard / Blackboard Classroom:** Textured slate blackboard with dusty white & pastel chalk illustrations.
53. **Architectural Blueprint Technical Drawing:** Crisp white precision linework and grid measurements on deep Prussian blueprint blue.
54. **Graphite Pencil Sketchbook:** Authentic pencil shading, crosshatching, and subtle sketchbook paper grain.
55. **Ballpoint Pen Notebook Doodle:** Blue/black ink pen sketches over lined school/office notebook paper.
56. **Clean Modern SaaS Motion Graphics:** Ultra-sleek UI cards, smooth bezier shapes, crisp typography for tech & product launches.
57. **Editorial Data-Journalism (Vox Style):** Crisp map callouts, highlighter sweeps, archival photo overlays, smart timeline graphics.
58. **Neon Wireframe Hologram UI:** Glowing translucent cyan/amber HUD grids and 3D wireframe models over dark obsidian.
59. **Detective Corkboard & Red-String Wall:** Pinned polaroids, newspaper clippings, sticky notes, and connecting red yarn threads.
60. **Isometric Technical Cutaway Diagram:** Precision cross-section illustrations revealing how machines, bodies, or systems work inside.

### Category 7 — Retro, Pixel & Gaming Aesthetics (61–70)
61. **8-Bit Classic NES Pixel Art:** Chunky iconic nearest-neighbor pixels, authentic limited retro palette.
62. **16-Bit SNES Rich Pixel Art:** Detailed multi-layer parallax pixel worlds, lush shading, classic RPG charm.
63. **32-Bit PS1 Low-Poly Retro 3D:** Nostalgic crisp low-res textures, charming early-3D vertex aesthetic.
64. **Game Boy 4-Shade Monochrome Green:** Classic handheld olive-green dot-matrix pixel screen aesthetic.
65. **CRT Arcade Neon Scanlines:** Glowing arcade phosphor colors, subtle scanlines, slight curved-glass bezel feel.
66. **Vaporwave 1980s Pastel Grid:** Pink/cyan sunset horizons, marble statues, retro neon perspective grids.
67. **Synthwave Outrun Sunset Chrome:** Metallic chrome typography, magenta-orange striped sun, midnight highway glow.
68. **Isometric Tactical RPG Sprite:** Crisp angled pixel/illustrated characters on modular fantasy/sci-fi game tiles.
69. **1990s VHS Camcorder Analog:** Authentic timestamp overlay, gentle chromatic tracking, nostalgic home-video warmth.
70. **Polaroid Instant-Film Scrapbook:** White-bordered instant photos sliding and pinning onto warm wooden/album backdrops.

### Category 8 — Noir, Horror & Dark Cinema (71–80)
71. **Film Noir High-Contrast B&W + Red Accent:** Venetian-blind shadows, silver-gelatin monochrome, selective crimson or gold pop.
72. **Gothic Whimsical Dark (Tim Burton Style):** Elongated quirky silhouettes, spiral hills, moonlight blues, spooky-charming atmosphere.
73. **Crosshatched Psychological Horror Manga:** Dense obsessive ink lines, stark shadows, eerie unsettling stillness.
74. **Liminal Space Eerie Minimalism:** Quiet empty fluorescent hallways, subtle film grain, uncanny atmospheric solitude.
75. **Analog Horror CCTV / Surveillance:** Green/monochrome night-vision grain, camera timestamps, tense found-footage realism.
76. **Eldritch Charcoal & Fog Mist:** Swirling charcoal shadows, towering obscured silhouettes, deep cosmic dread.
77. **German Expressionist Sharp Angles:** Jagged geometric shadows, tilted architecture, high-drama theatrical lighting.
78. **Vintage Sepia Daguerreotype:** Aged 1800s photographic tint, antique vignette, ghostly historical atmosphere.
79. **1920s Silent-Film Grain & Intertitles:** Flickering vintage celluloid, ornate dialogue title cards, classic slapstick or eerie drama.
80. **Nordic Cold-Emerald Thriller:** Chilled rain-washed blues and desaturated greens, crisp moody realism.

### Category 9 — Sci-Fi, Futuristic & Abstract (81–90)
81. **Cyberpunk Rain-Slicked Neon:** Towering futuristic megacities, glossy wet asphalt reflections, controlled neon accents.
82. **Solarpunk Lush Eco-Futurism:** Sunlit glass-and-timber architecture draped in waterfalls, wind turbines, and greenery.
83. **Steampunk Brass & Clockwork:** Polished copper gears, Victorian leather/goggles, warm steam plumes, amber gaslight.
84. **Dieselpunk Industrial 1940s:** Riveted steel airships, smoky art-deco factories, warm sepia-oil industrial tones.
85. **Biopunk Organic Bioluminescence:** Glowing living flora, translucent crystalline membranes, deep midnight teal palettes.
86. **Retro-Futurism 1960s Space-Age:** Mid-century atomic curves, pastel rocket ships, optimistic vintage sci-fi poster charm.
87. **Minimalist Bauhaus Geometric Abstract:** Primary shapes, bold asymmetrical grids, clean modernist rhythm.
88. **Liquid Chrome & Glassmorphism 3D:** Frosted translucent glass panels, iridescent liquid metal reflections, ultra-modern tech sleekness.
89. **Glitch-Art Cyber Datamosh:** Controlled RGB channel splits, digital scan-tears, edgy modern tech/music aesthetic.
90. **Cosmic Nebula Astral Illustration:** Deep velvety starfields, glowing stardust silhouettes, awe-inspiring space documentaries.

### Category 10 — Cultural, Folk & Hybrid Mixed-Media (91–100)
91. **Modern Nusantara & Batik Illustration:** Contemporary characters framed with tasteful Indonesian batik motifs and warm tropical palettes.
92. **Neo-Traditional Wayang Contemporary:** Stylized Nusantara heroic silhouettes fused with bold modern lighting and motion graphics.
93. **Hybrid 3D Character in 2D Comic World:** Smooth 3D hero interacting inside hand-inked 2D backgrounds and comic overlays.
94. **Live-Texture Photo-Collage + 2D Character:** Crisp illustrated 2D characters moving seamlessly across real textured photography backdrops.
95. **Vibrant Folk Festival Art (Dia de los Muertos / Papel Picado):** Intricate festive folk patterns, marigold gold, vibrant cobalt & magenta.
96. **Moroccan Zellige & Islamic Geometric Art:** Rich tilework symmetry, lapis lazuli, terracotta, and warm lantern light (respectful cultural craft).
97. **Scandinavian Flat Folk Print:** Cozy minimal nature motifs, muted pine/ochre/rust tones, clean storybook charm.
98. **Afrofuturism Vibrant Geometric:** Regal futuristic silhouettes fused with rich woven geometric patterns and golden sunlit energy.
99. **Vintage Mid-Century Travel Poster:** Bold screenprinted flat landscapes, crisp sun-bleached retro colors, iconic framing.
100. **Risograph Duotone Indie Print:** Authentic 2–3 ink soy-print grain, charming slight color misregistration, trendy indie zine aesthetic.

---

## PART B: Mandatory Live Progress Milestone Tracker (`10% → 100%`) for Tab Task

To keep the user informed during multi-minute Tab Task renders — **WITHOUT** breaking the Zero-Code-Leak prohibition — instruct Tab Task to emit **ONE concise human-readable status line** at each of the 8 production milestones (matched to the user's language):

| Progress | Milestone (Indonesian Example) | Milestone (English Example) |
| :--- | :--- | :--- |
| **`[10%]`** | `Tahap 1/8 — Membuat Audio-First Master Clock (Narasi, Dialog & Pengukuran Durasi ms)...` | `Stage 1/8 — Building Audio-First Master Clock (Narration, Dialogue & ms Timing)...` |
| **`[25%]`** | `Tahap 2/8 — Meng-generate Aset Visual Berlapis (Karakter, Ekspresi, Latar & Properti)...` | `Stage 2/8 — Generating Layered Visual Assets (Characters, Expressions, Sets & Props)...` |
| **`[40%]`** | `Tahap 3/8 — Menyusun Gerakan 2.5D, Kamera Virtual 3D, Lip-Sync RMS & Partikel...` | `Stage 3/8 — Staging 2.5D Motion, Virtual 3D Camera, RMS Lip-Sync & Particles...` |
| **`[55%]`** | `Tahap 4/8 — Menjalankan QC Tahap 1 (Cek Aset, Nama Karakter, Ejaan & Safe Margin)...` | `Stage 4/8 — Running Stage-1 Pre-Render QC (Assets, Names, Spelling & Safe Margins)...` |
| **`[75%]`** | `Tahap 5/8 — Merender Scene Video Paralel + Color Grading LUT + Efek VFX...` | `Stage 5/8 — Rendering Parallel Video Scenes + Color Grading LUT + VFX...` |
| **`[88%]`** | `Tahap 6/8 — Mixing 4-Layer Dolby Audio (-14 LUFS), BGM, SFX & Subtitle Sinkron...` | `Stage 6/8 — Mixing 4-Layer Dolby Audio (-14 LUFS), BGM, SFX & Synced Subtitles...` |
| **`[95%]`** | `Tahap 7/8 — Menjalankan QC Tahap 2 (Audit 0:00 → Akhir + Perbaikan Otomatis)...` | `Stage 7/8 — Running Stage-2 Post-Render QC (0:00 → End Audit + Auto-Fix)...` |
| **`[100%]`** | `Tahap 8/8 — Selesai! Mengirim File Final MP4 (+ Teaser 9:16 jika 16:9).` | `Stage 8/8 — Done! Delivering Final Verified MP4 (+ 9:16 Teaser if 16:9).` |

**Strict Anti-Leak Rules for Progress Reporting:**
1. Emit ONLY clean 1-line progress updates — **NEVER** dump Python scripts, FFmpeg command logs, stack traces, or raw code blocks to the user.
2. If an auto-fix pass runs during Stage 7 (`[95%]`), simply report `Tahap 7/8 (Auto-Fix) — Memperbaiki temuan QC & memverifikasi ulang...` before moving to `[100%]`.


---
