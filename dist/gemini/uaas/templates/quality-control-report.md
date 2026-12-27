# Quality Control Report

---

## Metadata

- **Project Title:** 
- **QC Reviewer:** `quality-controller`
- **Review Date:** 
- **Overall QC Status:** `PASS` / `PASS_WITH_LIMITATIONS` / `FAIL_NEEDS_FIX`

---

## 1. Story Quality Control

| Check | Status (`PASS` / `FAIL` / `N/A`) | Notes |
| :--- | :--- | :--- |
| Narrative consistency with approved Production Brief | | |
| Smooth scene-to-scene transitions | | |
| Dialogue & narration clarity and language accuracy | | |
| Satisfying ending / resolution | | |

## 2. Visual Quality Control

| Check | Status (`PASS` / `FAIL` / `N/A`) | Notes |
| :--- | :--- | :--- |
| Character consistency with Character Bible | | |
| Environment & lighting continuity with World Bible | | |
| Composition & safe zones | | |
| Aspect ratio compliance (and recomposed 9:16 teaser if 16:9 main; no teaser if 9:16 main) | | |
| Absence of major visual artifacts (14-Point AI Defect Scan: morphing, drift, flicker, texture crawling, anatomy, warping, ghosting, jitter, halos) | | |

## 3. Audio Quality Control

| Check | Status (`PASS` / `FAIL` / `N/A`) | Notes |
| :--- | :--- | :--- |
| Voice clarity & intelligibility | | |
| Audio-visual & subtitle synchronization | | |
| Volume consistency across scenes | | |
| Music, ambience, and dialogue balance | | |

## 4. Technical Quality Control

| Check | Status (`PASS` / `FAIL` / `N/A`) | Verified Measurement / Notes |
| :--- | :--- | :--- |
| Resolution | | |
| Aspect ratio | | |
| Duration | | |
| File format & codec (MP4) | | |
| Playback verification | | |
| File availability at reported path | | |

---

## 5. Seven Fatal Auto-Reject Blockers (Spec 17 Hard Gate)

| # | Fatal Blocker | Status (`PASS` / `FAIL` / `N/A`) | Notes |
| :--- | :--- | :--- | :--- |
| 1 | Duration floor `>= 90%` of target (no silent under-delivery) | | |
| 2 | Strict Gender-to-Voice Lock (zero gender-swap or mid-video drift) | | |
| 3 | Character / visual reference likeness lock (zero face/outfit drift) | | |
| 4 | Audio-First lip-sync & subtitle sync `<= 50ms` (mouth closed on silence) | | |
| 5 | Zero unintended black/freeze frames or text overlapping faces | | |
| 6 | Loudness within `-14 LUFS (±2 LU)` & true peak `<= -1.0 dBTP` | | |
| 7 | Flat front-facing `<= 20%` (target `<= 15%`), accurate camera angles, no static hold `> 4.5s` | | |

---

## 6. Issues Detected & Auto-Fix Log

| Issue ID | Pillar | Severity | Description | Auto-Fixed? (`YES` / `NO`) | Resolution / Remaining Risk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `QC-01` | | | | | |
