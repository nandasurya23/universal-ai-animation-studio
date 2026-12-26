# Gemini Apps Compatibility Guide

This guide explains how **UAAS — Gemini Edition** (`dist/gemini/uaas/`) is packaged for Gemini Apps, how to import and use it, and how it transparently handles Gemini's native capabilities versus external tools.

---

## 1. Compatibility Requirements Met

`dist/gemini/uaas/` is engineered specifically for Gemini Apps portability:
- **Root `SKILL.md`:** Valid YAML frontmatter (`name: uaas` and clear `description`).
- **Pure Markdown References & Templates:** All 8 reference documents and all 10 production templates are self-contained relative Markdown files (`./references/...`, `./templates/...`).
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

## 3. Beginner & Free-Tier Chat-to-Task Workflow in Gemini Apps

UAAS Gemini Edition (`@uaas`) is designed so **complete beginners** and **Gemini Free Tier (Gratisan)** users (within available quota/limits) can create animated MP4 videos entirely inside Gemini — with **zero third-party apps**, **zero paid external tools**, and **zero manual steps**:

| Gemini Tab | Mode | What UAAS Does |
| :--- | :--- | :--- |
| **Tab Chat** | Friendly Discovery → Master Prompt | Uses simple everyday language, asks 1 easy question at a time with A/B/C choices (+ *"Choose for me"*), supports **Quota-Friendly / Free-Tier** sizing (or Part 1 / Part 2 splitting for long stories), and outputs **ONE copy-paste-ready Master Execution Prompt** (`templates/master-task-prompt.md`) + a 3-step beginner guide |
| **Tab Task** | Full-Auto Production Execution | Takes the Master Execution Prompt and automatically generates layered visual assets (e.g., Nano Banana), dynamic zero-static animation, layered voice/dialogue/music/SFX, runs full automated pre-export QC, and outputs ready-to-watch, ready-to-download MP4 file(s) obeying UAAS aspect ratio rules |

UAAS Gemini Edition will **never** tell the user to export to CapCut, Premiere Pro, DaVinci Resolve, or perform manual installation/rendering steps outside Gemini.

---

## 4. Keeping Gemini Edition in Sync

Whenever `shared/production-specification/` or `shared/templates/` is updated, re-sync them into `dist/gemini/uaas/` and run `python3 validation/validate_uaas.py` to confirm 100% parity and script-free compliance.
