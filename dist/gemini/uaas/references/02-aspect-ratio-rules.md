# UAAS Aspect Ratio Rules Specification

**Version:** 1.0.0  
**Enforcement Level:** MANDATORY

---

## 1. Core Priority Rule

The **Main Video** is always the top priority deliverable. Secondary promotional cuts must never compromise the quality, pacing, or completion of the Main Video.

---

## 2. Aspect Ratio Decision Matrix

| Main Video Aspect Ratio | Required Main Deliverable | Secondary Teaser Requirement | Framing & Composition Rule |
| :--- | :--- | :--- | :--- |
| **16:9** (Widescreen) | Main Video MP4 (`16:9`) | **MANDATORY:** 1 Vertical Teaser MP4 (`9:16`) | Teaser MUST be **recomposed** for vertical viewing (reframing, layout adaptation, vertical typography, hook-first edit). **NEVER** use a naive center-crop of the 16:9 frame. |
| **9:16** (Vertical) | Main Video MP4 (`9:16`) | **FORBIDDEN:** Do **NOT** create an extra teaser | The main video is already natively formatted for vertical platforms (Shorts, Reels, TikTok, etc.). |
| **1:1** (Square) | Main Video MP4 (`1:1`) | **OPTIONAL:** Only if explicitly requested | Follow the requested 1:1 composition safe zones. |
| **Custom** (e.g., `4:5`, `21:9`, `4:3`) | Main Video MP4 (exact requested ratio) | **OPTIONAL:** Only if explicitly requested | Honor exact target dimensions and aspect ratio specified in the Production Brief. |

---

## 3. Recomposing a 9:16 Teaser from a 16:9 Main Video

When the Main Video is `16:9`, the mandatory `9:16` teaser must follow these rules:
1. **Narrative Hook:** Select the strongest 15–60 second moment or assemble a tight hook-driven cut that stands on its own.
2. **Active Recomposing:** Reposition characters, subjects, and camera focal points for a vertical 9:16 canvas (e.g., `1080x1920`). Use split-screen, dynamic pan/reframe, or dedicated vertical asset layouts where needed.
3. **Typography & Subtitle Safe Zones:** Keep subtitles, titles, and key visual elements inside vertical safe zones (avoid top status bar and bottom/right UI overlays on vertical platforms).
4. **Audio Continuity:** Ensure clean music cut-in/cut-out and complete dialogue/narration phrases without abrupt clipping.

---

## 4. Verification Gate

During Quality Control (Stage 11), `quality-controller` must explicitly verify:
- Main Video matches the exact approved aspect ratio in the Production Brief.
- If Main Video is `16:9`, a recomposed `9:16` teaser exists and passes vertical composition checks (no clipped subjects or unreadable text).
- If Main Video is `9:16`, no unsolicited teaser was produced.
