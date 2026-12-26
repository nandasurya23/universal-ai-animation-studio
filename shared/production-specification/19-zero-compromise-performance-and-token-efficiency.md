# UAAS Zero-Compromise Performance & Token-Efficiency Architecture (v5.1)

**Version:** 5.1.0  
**Goal:** 3x–6x faster rendering and 30–50% lower token usage (for both Free-Tier and Paid Gemini users) with **ZERO feature cuts and ZERO quality loss**.

---

## 1. Zero-Compromise Render Speed Engineering (Tab Task)

1. **Pre-Baked Asset Effects (Compute Once, Not Per Frame):**
   - Bake static visual polish (matte tactile textures, background bokeh, soft light bloom, base color grade, subtle rim-light) **once** onto background and character assets before timeline assembly. During frame rendering, apply only fast affine transforms (`translate/scale/rotate`) and lightweight overlays.
2. **Expression & Pose Grid Sheets (1 Generation = 4–6 Variants):**
   - Generate character expression/pose variants as clean **2x3 grid sheets** in a single Nano Banana call and auto-slice into separate movable layers — cuts image generation wait by 60–75% while improving facial consistency.
3. **Multi-Core Parallel Scene Rendering + Instant FFmpeg `concat`:**
   - Render scenes concurrently across available CPU cores (`multiprocessing`) and stitch instantaneously via `ffmpeg -f concat -c copy` without redundant re-encoding.
4. **Vectorized Native Pipeline Only (FORBID Python Pixel Loops):**
   - Strictly forbid slow per-pixel Python loops. Use C/C++-accelerated operations (**NumPy vectorized ops**, **OpenCV `cv2.warpAffine`**, **FFmpeg `filter_complex`**) and fast high-clarity encoding (`H.264 High Profile, -preset fast -crf 18, yuv420p, +faststart`).
5. **Pre-Computed Seamless Overlay Loops (3–5s):**
   - Pre-render film grain, floating sunlit dust, rain, or rising steam once as a **3–5 second seamless loop** and composite lightly across scenes instead of regenerating noise per frame.
6. **Two-Stage Smart QC (All 8 Departments Intact, Zero Wasted Full Re-Renders):**
   - **Stage 1 (Pre-Render Gate — Before Full MP4 Encode):** Audit all generated assets, poses, custom name spelling, factual accuracy, subtitle safe margins, audio pronunciation/levels, and 1–2 keyframe renders per scene. Fix any defect immediately in seconds before running full encode.
   - **Stage 2 (Post-Render Gate — After 1x Final Encode):** Verify `0:00 → End` playback integrity, A/V sync, and `-14 LUFS` loudness.

---

## 2. Token-Efficiency Protocol (Free-Tier & Paid Friendly)

1. **Strict On-Demand Reference Loading:**
   - Never load all 19 reference files on every turn. Load only the exact reference file(s) needed for the user's current request (e.g., load `11-v4...` only for factual/history/localization projects; load `10-creator...` only for image/video references or multi-episode curricula).
2. **Concise Tab Chat Responses:**
   - Keep discovery turns short, warm, and focused: **1 clear question + compact A/B/C/D options**, zero unnecessary filler paragraphs.
3. **High-Density Master Execution Prompt:**
   - Keep the generated Master Execution Prompt crisp, structured, and non-redundant — include 100% of required art, lighting, camera, living-animation, audio, screenplay, and QC directives without repeating the same rules in multiple sections.
4. **Compact Revision Diffs:**
   - On revisions (`v1 → v2 → v3`), output a 2–4 bullet **Changelog** followed immediately by the synchronized Master Prompt (no long conversational recap).
