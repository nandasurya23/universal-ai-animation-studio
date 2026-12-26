# UAAS Master 8-Department Quality Control & Zero-Defect Release Gate (v4.9)

**Version:** 4.9.0  
**Enforcement Level:** ABSOLUTE — NO DEFECTIVE MP4 MAY EVER BE DELIVERED TO THE USER

---

## 1. Zero-Defect Release Principle

Never rush to export. Treat Quality Control as a **strict theatrical release gate** executed silently behind the scenes in Tab Task before the user ever sees the final MP4.

---

## 2. Mandatory Multi-Point Timeline Scrub (NEVER Inspect Only 1 Sample Frame)

Audit **100% of the timeline from `0:00` to the final second**:
1. Opening frame `0:00` (hook clarity & framing).
2. **Start, Midpoint, and End** of EVERY single scene.
3. Every **scene transition boundary** (zero black frames, flash glitches, z-index pops, or audio clicks).
4. Every **peak beat** (punchlines, jumpscares, twists, Hit-Stops, CTA).
5. Final frame (clean fade-out or seamless loop back to `0:00`).

---

## 3. The 8-Department Comprehensive QC Matrix

Every deliverable must pass **all 8 departments** before export:

| # | QC Department | Zero-Defect Pass Criteria |
| :--- | :--- | :--- |
| **1** | **Art Direction & Character Continuity** | Zero waxy/plastic AI look, zero same-face syndrome, locked character outfits/colors/features across all scenes, multi-angle/action pose variety, unified texture style between characters and backgrounds. |
| **2** | **Lighting & Realistic Props** | Consistent single Key-Light & cast-shadow direction per shot, clean Rim Light separation, rich tinted shadows, realistic human-to-prop scale, locked Hero Props, accurate material light response, grounded contact shadows (zero floating objects). |
| **3** | **Camera & Animation Motion** | Zero static holds > 3 seconds, zero stiff linear robotic camera pans, varied non-monotonous shots, Pixar Eye-Trace & 180-degree spatial continuity, clean headroom/lead room, **Audio-First RMS lip-sync (`<= 50ms` alignment, mouth 100% closed on silence, feathered mouth-blend/jaw-warp for 3D Ultra-Realistic)**, alive listening acting. |
| **4** | **Compositing & Layer Integrity** | Unified global color grade, subtle edge light wrap, soft bloom & film grain, zero z-index layering errors, zero broken edge crops, zero leftover placeholders. |
| **5** | **Natural Voice, Pronunciation & 4-Layer Audio** | Natural human breathing/cadence, **ZERO mispronounced words, names, or acronyms**, consistent vocal identity & acoustic reverb per location, smooth transparent BGM ducking (`-18 to -22 dB` under speech, no harsh pumping), direction-matched spatial SFX/foley, zero clicks, pops, clipping, or accidental silence. |
| **6** | **Typography, Subtitles & Safe Margins** | Every single subtitle line, flashcard, and 3–5 word kinetic title audited — **exact Audio-First timestamp sync (`|subtitle_time - audio_time| <= 50ms`)**, exact spelling of custom character names, `42` (`16:9`) / `28` (`9:16`) char-per-line cap, 100% inside platform safe zones (zero overlap with faces or IG/TikTok/Shorts UI), crisp contrast. |
| **7** | **Story, Factual Accuracy & Safety** | Cohesive film pacing & satisfying payoff, 100% verified accuracy of historical/scientific dates, names, and numbers (for factual projects), and **ZERO** NSFW, SARA, gambling/judol, scams, Elsagate, buzzer hoaxes, or copyrighted character copies. |
| **8** | **Technical MP4 & Aspect Ratio Mastering** | `H.264 High Profile (yuv420p, +faststart)`, crisp bitrate, `AAC 48 kHz Stereo` normalized to `-14 LUFS` (`-1.0 dBTP` ceiling), exact resolution/FPS/duration compliance, corruption-free playback `0:00 → End`, and strict aspect ratio rule (`16:9` → recomposed `9:16` teaser; `9:16` → no extra teaser). |

---

## 4. Silent Auto-Fix & Full Regression Loop (Up to 3 Passes)

1. If ANY defect is detected in any of the 8 departments → classify severity (`CRITICAL` = blocks export; `MINOR` = polish immediately).
2. Automatically repair every defect behind the scenes without bothering the user.
3. After every fix (and after **every user revision** in Surgeon Mode), run a **Full Regression Re-Audit** across the entire `0:00 → End` timeline to guarantee the fix introduced zero downstream audio desync, subtitle drift, or visual regression.
4. Repeat up to **3 full QC-and-fix passes** until **all 8 departments score 100% PASS** — only then deliver the final verified MP4 to the user.
