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

## 3. Native Capabilities vs. External Workflow in Gemini Apps

UAAS Gemini Edition explicitly separates **studio workflow instructions** from **actual media generation capabilities** in your Gemini session:

| Production Area | In Gemini Apps | UAAS Behavior |
| :--- | :--- | :--- |
| Creative Discovery, Story, Script, Bibles, Storyboard, Scene Breakdown, Audio Plan, QC & Delivery Reports | **Available Now** | Produced and verified directly in chat |
| Subtitles (`.srt` / `.vtt` time-coded text) | **Available Now** | Authored and timing-checked directly in chat |
| Still Images (Character sheets, backgrounds, storyboard frames, thumbnails) | **Session-Dependent** | Generated directly if image generation is active in your Gemini plan; otherwise delivers locked visual prompts |
| Short AI Video Clips | **Session-Dependent** | Generated directly if native video generation is active in your Gemini plan; otherwise delivers shot-by-shot motion prompts |
| Multi-Track Voice Acting, Music/SFX Mixing, Final MP4 Assembly & `ffprobe` Checks | **Requires External Application** | Delivers complete voice scripts, music/SFX cues, Edit Decision List (EDL), and step-by-step assembly instructions; never fakes an MP4 file or download link |

---

## 4. Keeping Gemini Edition in Sync

Whenever `shared/production-specification/` or `shared/templates/` is updated, re-sync them into `dist/gemini/uaas/` and run `python3 validation/validate_uaas.py` to confirm 100% parity and script-free compliance.
