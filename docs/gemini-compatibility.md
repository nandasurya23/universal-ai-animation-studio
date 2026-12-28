# Gemini Apps Compatibility Guide

This guide explains how **UAAS — Gemini Edition** (`dist/gemini/uaas/`) is packaged for Gemini Apps, how to import and use it, and how it transparently handles Gemini's native capabilities versus external tools.

---

## 1. Compatibility Requirements Met

`dist/gemini/uaas/` is engineered specifically for Gemini Apps portability:
- **Root `SKILL.md`:** Valid YAML frontmatter (`name: uaas` and clear `description`).
- **Compact Pure-Markdown Package (`20 files` total in `dist/gemini/uaas.zip`):** All 90 Gemini specs + `gemini-capability-guide.md` are compiled into **17 balanced thematic bundles (`<= 36 KB` each)** alongside root `SKILL.md`, `LICENSE.md`, and the lean Core Kernel `templates/master-task-prompt.md` (`<= 14 KB`) — staying well under Gemini Apps' skill file-count limit and safe for Gemini Free `32K` context.
- **Zero Executable Scripts:** Contains no `.py`, `.sh`, `.js`, `.ts`, or compiled binaries.
- **No Unbounded External API Dependencies:** Requires no custom servers, API keys, or local shell execution.
- **Antigravity-Independent:** Works standalone inside Gemini Apps without Antigravity installed.

---

## 2. How to Import into Gemini Apps

1. Locate the standalone package folder:
   ```text
   dist/gemini/uaas/
   ```
2. Package or import this folder into Gemini Apps on a supported device using the Gemini Skills import flow (keeping `SKILL.md` at the root of the Skill package along with `references/` and `templates/`).
3. Activate the **Universal AI Animation Studio** Skill in a new chat.
4. Start with your animation idea in any language (e.g., *"I want to make a 60-second 2D animated historical short about..."*).

---

## 3. Beginner, Bilingual, Pro-Director & Free-Tier Workflow in Gemini Apps

UAAS Gemini Edition (`@uaas` v12.0) brings **studio-grade animation directing** to **complete beginners**, **Indonesian/English/bilingual creators**, and **Gemini Free Tier (Gratisan)** users (within available limits) — entirely inside Gemini with **zero third-party apps**, **zero paid external tools**, and **zero manual steps**:

| Gemini Tab | Mode | What UAAS Does |
| :--- | :--- | :--- |
| **Tab Chat** | Friendly Discovery → Pro Master Prompt, Surgeon Mode & Cascade Revisions | Uses simple everyday language, separates **Chat Language vs. Video Language** (Indonesian, English, other languages, Bilingual), embeds Pixar/Disney-grade craft (**Genre Physics Presets, Emotional Color Script, Show Don't Tell, 180-Degree Spatial Lock, Secondary Motion, Eye-Line & Listening Acting, Studio Voice `[emotion/pause]` tags, Silence-as-a-Weapon, J/L-Cuts, Pattern Interrupts**), supports **Free-Tier Quota-Safe** sizing + **Continuity Save Cards**, offers **Surgeon Mode** for surgical MP4 fixes, cascades every revision across ALL sections, and offers a 1-line Optional Publishing Kit |
| **Tab Task** | Full-Auto Production & Full-Scope Multi-Revision QC | Takes the Master Execution Prompt (or Surgeon Mode Repair Prompt) and automatically generates layered visual assets (e.g., Nano Banana), dynamic zero-static animation, studio-grade voice/dialogue/music/SFX, runs **full-scope automated QC across ALL scenes, assets, audio tracks, and subtitles from 0:00 to end** (never checking only 1 sample frame, with full regression checks on every revision), and outputs ready-to-watch, ready-to-download MP4 file(s) obeying UAAS aspect ratio rules |

UAAS Gemini Edition will **never** tell the user to export to CapCut, Premiere Pro, DaVinci Resolve, or perform manual installation/rendering steps outside Gemini.

---

## 4. Keeping Gemini Edition in Sync

Whenever `shared/production-specification/` or `shared/templates/` is updated, run `python3 validation/build_gemini_bundle.py` to rebuild `dist/gemini/uaas/` and `dist/gemini/uaas.zip`, then run `python3 validation/validate_uaas.py` to confirm 100% parity, size budgets, and script-free compliance.
