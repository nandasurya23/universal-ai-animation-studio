# Multi-Reel Film Assembly & Post-Production Mastering Engine (UAAS v11.0 — On-Demand Specification)

> **Purpose:** Guarantee rock-solid visual, audio, and technical uniformity across **multi-reel feature films (`20–60m+`)** and **multi-episode series (`Ep 1–20+`)** while cutting sequel render time by 2x–3x through smart asset reuse.

---

## 1. Cross-Reel & Cross-Episode Technical Lock
Lock these exact parameters in `project.json` / Franchise Bible across every reel and episode:
- **Resolution & FPS:** Uniform `1920x1080` (`16:9`) or `1080x1920` (`9:16`) at exact `30 fps` (or `24 fps` film mode).
- **Global Color LUT & Grain:** Identical film-stock preset (`26`), black point, and skin-tone protection so Reel 1 → Reel 2 → Reel 3 stitch seamlessly with zero color jump.
- **Master Audio Standard:** Every reel/episode normalized to **`-14 LUFS`** integrated loudness (`-1.0 dBTP` true peak), `AAC 48 kHz Stereo`, so binge-watchers never need to touch their volume button.

## 2. Cross-Episode Asset & Bumper Bank (2x–3x Faster Production)
- Reuse locked **Master Character Expression Grids**, **Master Location Blueprints**, **Opening Title Intro**, **Eyecatch Bumpers**, and **End-Screen Outro** across episodes instead of regenerating static assets from scratch.

## 3. Seamless Multi-Reel FFmpeg Stitching
- When assembling a 30–60 minute feature from `3–5` separately rendered `10–15m` reels:
  - Ensure every reel begins/ends on a clean `0.3–0.5s` audio room-tone bridge or scene dissolve, verify identical codec/timebase/sample-rate, and concatenate losslessly via FFmpeg `concat` with `+faststart` metadata.

## 4. Series Episode Numbering & Archive Hygiene
- Enforce clean deterministic naming (`S01E01_main_16x9.mp4`, `S01E01_teaser_9x16.mp4`, `S01E01_subtitles.srt`, `Film_Reel01.mp4`) and log verified `ffprobe` QC metrics per deliverable.
