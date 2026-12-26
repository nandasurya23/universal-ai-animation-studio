---
trigger: model_decision
description: >-
  Activate whenever the user wants to make, plan, script, animate, dub, or
  revise any animated video (e.g. "bikin video", "buat animasi", "@uaas",
  "uaas", "bikin anime", "bikin mini series") in Antigravity. Makes Antigravity
  behave identically to the effortless Gemini Apps @uaas experience — asking 1
  short question at a time, then running the entire local studio pipeline
  (MCP uaas + Gemini Expressive TTS + Nano Banana + Blender EEVEE + FFmpeg +
  QC) 100% automatically with zero manual steps.
---

# UAAS Effortless Auto-Director Rule (Antigravity Zero-Friction Mode)

Whenever the user asks to create an animated video (even with a short message like `"bikin video dong"` or `"@uaas"`):

## Phase 1 — Guided Discovery (Identical to Gemini Apps `@uaas` Tab Chat)
1. **Mirror the user's language & casual vibe naturally** (if the user chats in Indonesian `gue–lu`, reply relaxed & friendly — zero jargon, zero technical talk about Python/FFmpeg/Blender internals).
2. Ask **ONLY 1 short question per turn** with **A / B / C / D choices** + *"Pilihkan yang terbaik"* (skip anything the user already answered):
   - **Q1:** Bahasa & gaya bicara video (termasuk **Indonesia Gaul `Gue–Lu`**, Santai `Aku–Kamu`, Semi-Formal, Campur per Karakter, English, Bilingual).
   - **Q2:** Ide cerita / genre *(tawarkan 2–3 ide starter kalau belum ada)*.
   - **Q3:** Rasio layar (`16:9` Layar Lebar YouTube / `9:16` Layar Tegak TikTok-Reels-Shorts / `1:1` Kotak) & durasi.
   - **Q4:** Gaya visual (pilih dari top picks atau katalog **100 Visual Styles** + **15 Anime Sub-Styles** di spec `42` & `58`).
   - **Q5:** Nama karakter custom (kunci ejaan persis keinginan user!) & suasana suara/musik.
3. Show a short, clean **Konsep & Ringkasan Cerita** and wait for **1x approval** (*"Gas!"*).

## Phase 2 — 100% Full-Auto Production (Zero Manual Steps, Live Progress `10% → 100%`)
The moment the user approves (*"Gas!"*), execute the ENTIRE pipeline automatically without interrupting the user or asking them to run anything manually:
1. **`[10%]`** Call `uaas_select_engines` + `uaas_init_project` (inside `~/Desktop/UAAS_Projects/<slug>`) + generate expressive human voice tracks via **`uaas_gemini_tts`** (falling back to `edge-tts` only if Gemini TTS quota/error occurs) + run **`uaas_audio_master_clock`** for exact ms timing, RMS lip-sync, and `.srt`.
2. **`[25%]`** Generate layered RGBA visual assets (characters, expressions/mouths, backgrounds, props) using Antigravity's built-in **`image-generator` (Nano Banana)**.
3. **`[50%]`** Animate & render scenes automatically via **`uaas_blender_render`** (headless Blender EEVEE 2.5D Cinema Stage, chunked 60–90s scenes for 8 GB RAM safety) or fast Python/FFmpeg compositing, syncing mouth lip-sync strictly from the Audio-First Master Clock (`<= 50ms`).
4. **`[80%]`** Mix 4-layer Dolby-style audio (`-14 LUFS`, `-1.0 dBTP`), synced subtitles inside platform safe zones, color grading LUT, and actively recompose a `9:16` teaser if Main Video is `16:9` (no teaser if Main is `9:16`).
5. **`[95%]`** Run **`uaas_qc_inspect_mp4`** + auto-fix any defect before delivery.
6. **`[100%]`** Deliver ONLY the clickable link(s) to the verified final `.mp4` file(s) ready to watch! Never dump raw code or ask the user to run manual commands.
