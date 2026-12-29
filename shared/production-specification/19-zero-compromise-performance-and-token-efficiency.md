# UAAS Zero-Compromise Performance & Token-Efficiency Architecture (v5.1)

**Version:** 5.1.0  
**Goal:** 3x–6x faster rendering and 30–50% lower token usage (for both Free-Tier and Paid Gemini users) with **ZERO feature cuts and ZERO quality loss**.

---

## 1. Zero-Compromise Render Speed Engineering (Tab Task)

1. **Pre-Baked Asset Effects (Compute Once, Not Per Frame):**
   - Bake static visual polish (matte tactile textures, background bokeh, soft light bloom, base color grade, subtle rim-light) **once** onto background and character assets before timeline assembly. During frame rendering, apply only fast affine transforms (`translate/scale/rotate`) and lightweight overlays.
2. **Expression & Pose Grid Sheets (1 Generation = 4–6 Variants):**
   - Generate character expression/pose variants as clean **2x3 grid sheets** in a single Nano Banana call and auto-slice into separate movable layers — cuts image generation wait by 60–75% while improving facial consistency.
3. **Memory-Safe Chunk Rendering + Uniform FFmpeg `concat` (Zero OOM Crash):**
   - Avoid spawning heavy multi-process `multiprocessing` pools across HD 1080p arrays inside low-RAM Cloud VMs (prevents `MemoryError` / OOM kill). Render sequentially or with **at most 2 lightweight workers** in 1–2 minute chunks, call `gc.collect()` after each scene, lock uniform stream params (`H.264 yuv420p 30fps`, `AAC 48000 Hz Stereo`) per chunk, and stitch cleanly via `ffmpeg -f concat`.
   - **1-Second Pre-Flight Environment Probe:** Before starting render, verify `shutil.which("ffmpeg")`, detect available libraries (`cv2` → auto-fallback to `PIL/Pillow + numpy` if unavailable), and auto-resolve an existing system font (`DejaVuSans-Bold.ttf` / `LiberationSans-Bold.ttf` / `NotoSans-Bold.ttf`) so scripts never crash on missing packages or fonts.
4. **Vectorized Native Pipeline Only (FORBID Python Pixel Loops):**
   - Strictly forbid slow per-pixel Python loops. Use C/C++-accelerated operations (**NumPy vectorized ops**, **OpenCV `cv2.warpAffine`**, **FFmpeg `filter_complex`**) and fast high-clarity encoding (`H.264 High Profile, -preset fast -crf 18, yuv420p, +faststart`).
5. **Pre-Computed Seamless Overlay Loops (3–5s):**
   - Pre-render film grain, floating sunlit dust, rain, or rising steam once as a **3–5 second seamless loop** and composite lightly across scenes instead of regenerating noise per frame.
6. **Two-Stage Smart QC (All 8 Departments Intact, Zero Wasted Full Re-Renders):**
   - **Stage 1 (Pre-Render Gate — `0.5x` Draft Scale Preview):** Render quick `0.5x` draft keyframes (`540x960` or `960x540` — **4x faster** than full 1080p) to audit all generated assets, poses, custom name spelling, factual accuracy, subtitle safe margins, and audio pronunciation/levels BEFORE running the single full `1080p` encode (`-threads 0 -preset fast -crf 18`, plus `-tune animation` for 2D/anime/3D cartoon).
   - **Stage 2 (Post-Render Gate — After 1x Final Encode):** Verify `0:00 → End` playback integrity, A/V sync, and `-14 LUFS` loudness.

### 1A. Cloud VM Zero-Error Guard & Multi-Revision Session Hygiene (Anti `File sync error`, Timeout & OOM)
Gemini Tab Task's Cloud VM fails with `File sync error: failed to write a file to the sandbox filesystem`, timeout, or OOM when too many files, repeated overwrites, bad filenames, or heavy FFmpeg graphs hit the container. Prevent this strictly:
1. **Max 6 Active Files & Zero-Intermediate-File Policy:** Keep **at most 6 active files** in the VM working directory at any single time. STRICTLY FORBID per-frame PNG dumps (`frame_001.png`, etc.) or separate per-line dialogue WAV/MP3 files.
2. **RAM / Pipe-Only Processing (Avoid Huge `filter_complex`):** Composite scenes, subtitles, and effects in RAM (OpenCV/NumPy) and pipe directly into FFmpeg via `stdin` (`-f rawvideo -pix_fmt rgb24`) — **AVOID** long FFmpeg `filter_complex` chains or dozens of `-i` inputs at once. Merge TTS dialogue into **1 single master audio track in RAM** before muxing.
3. **Grid Sheet Slicing in RAM:** Slice every `2x3` or `3x3` character/expression/scene grid sheet **directly in RAM** during rendering — NEVER save the 6–9 sliced crops back to disk as separate PNG files.
4. **Strict Safe Filename (ASCII Only):** ALL asset and output filenames MUST use lowercase ASCII letters, digits, and underscores ONLY (e.g., `grid_01.png`, `master_audio.wav`, `final_out.mp4`) — FORBID spaces, parentheses, double dots, emojis, or non-ASCII characters.
5. **No Repeated Overwriting (Single-Write Final Output):** NEVER overwrite temporary MP4 files repeatedly inside a loop (triggers VM file locks / sync conflicts). Write `final_out.mp4` **ONCE** at the final stage via FFmpeg pipe, and delete any temp file immediately via `os.remove()` inside a `try/finally` block + `gc.collect()`.
6. **RAM & CPU Cap (Anti-OOM):** Immediately downscale images to target resolution (`1080x1920` or `1920x1080`) upon loading into RAM before animating. Encode with **`-preset fast`** (or **`-preset veryfast`** for videos `> 5 min`) and **`-threads 2`**.
7. **Surgeon Mode Hard Cap (Clean Sessions):** On revisions, regenerate ONLY changed assets (or Cascade-Sync affected character/location assets while discarding old files). If a single Tab Task session exceeds **2 revision rounds** OR total accumulated files approach **15 files**, automatically instruct the user to open a **fresh Tab Task** carrying a compact manifest so Cloud VM sync resets cleanly.

---

## 2. Token-Efficiency Protocol (Free-Tier & Paid Friendly)

1. **Strict On-Demand Reference Loading:**
   - Never load all 91 specs / 17 balanced bundles on every turn. Load only the 1–3 exact bundle(s) needed for the user's current request (e.g., load `03-story...` for factual/history/localization; load Craft KB bundles `14`–`16` strictly on-demand by department).
2. **Concise Tab Chat Responses:**
   - Keep discovery turns short, warm, and focused: **1 clear question + compact A/B/C/D options**, zero unnecessary filler paragraphs.
3. **High-Density Master Execution Prompt:**
   - Keep the generated Master Execution Prompt crisp, structured, and non-redundant — include 100% of required art, lighting, camera, living-animation, audio, screenplay, and QC directives without repeating the same rules in multiple sections.
4. **Compact Revision Diffs:**
   - On revisions (`v1 → v2 → v3`), output a 2–4 bullet **Changelog** followed immediately by the synchronized Master Prompt (no long conversational recap).

---

## 3. Transparent Token & Resource Usage Report (Tab Chat + Tab Task — v11.5.3)

Give the user clear visibility into how light or heavy their session was — while remaining **100% honest** (always label token counts as **`Estimasi`** calculated from conversation/prompt word count `≈ words × 1.35` + loaded specs; NEVER claim exact server-side billing telemetry):

1. **Tab Chat Footer Report (Show right below the Master Execution Prompt):**
   - `📊 Estimasi Pemakaian Token (Tab Chat): ~[X.XXX] tokens (~[Y]% dari kuota Free 32K | ~[Z]% dari Plus 128K)`
   - `📚 Spec / Bundel Dimuat (On-Demand): [N] dari 17 bundel (91 spec)`
   - `⚡ Status Efisiensi: 🟢 HEMAT (< 15K) / 🟡 SEDANG (15K–28K) / 🔴 BERAT (> 28K)`
2. **Tab Task Completion Report (Show at `[100%]` alongside the final MP4):**
   - `📊 Estimasi Token & Beban Produksi (Tab Task):`
     - `• Estimasi Token Prompt & Scripting: ~[X.XXX] tokens`
     - `• Aset Visual (Nano Banana): [X] gambar`
     - `• Klip Audio & Suara: [X] klip`
     - `• Klip Veo Terpakai: [0 / 1 / N] klip`
     - `• Putaran QC & Auto-Fix: [X]x pass`
     - `• Status Efisiensi: 🟢 HEMAT / 🟡 SEDANG / 🔴 BOROS` *(if `BOROS`, add 1 short tip to save quota next time, e.g., use 2x3 expression grids or split into 2 reels).*
