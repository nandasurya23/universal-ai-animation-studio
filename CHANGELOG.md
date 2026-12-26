# Changelog

All notable changes to **Universal AI Animation Studio (UAAS)** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

## [2.1.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v2.1 — Pro 4-Layer Sound Design & Cinematic Screenwriting)
- **Professional 4-Layer Sound Design & Genre SFX Library:** Added explicit 4-layer audio architecture (Vocal + Dynamic Genre Backsound + Continuous Ambience + Precision Spot SFX) and full genre SFX matrix including Horror backsound (dark drones, eerie strings, accelerating heartbeat, creaking floorboards) & Jumpscare SFX (sudden stings, screeches, slamming doors), plus Comedy, Drama, Action/Sci-Fi, and Education/Documentary SFX.
- **Full Screenplay, Dialogue & Mini-Series Plotting:** Upgraded `master-task-prompt.md` and `SKILL.md` so every video (short or long) includes a real scene-by-scene screenplay with natural human dialogue, narration, acting beats, and exact inline `[SFX]` / `[BGM]` cues — plus dedicated **Mini-Series Mode** (Series Roadmap, Episode Arcs, Cliffhanger Bridges, and Continuity Save Cards).
- **Anti-Robotic Creative Storytelling Guardrails:** Enforces natural conversational phrasing, distinct character speech habits, subtext, visual gags, and cinematic flow so outputs feel like watching a real movie rather than a robotic AI summary.

## [2.0.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v2.0 — Pro Director & Senior Animator Engine)
- **Director & Animator Craft Specification** (`shared/production-specification/08-director-animator-craft.md` synced to `dist/gemini/uaas/references/`):
  - **Genre-Adaptive Physics, Lighting & Audio Presets** across Comedy, Drama, Horror/Mystery, Education/Explainer/Ad, Action/Sci-Fi/Fantasy, and Documentary/History.
  - **Director's Camera Vocabulary & Visual Metaphor Cutaways** (`Wide Establishing`, `Medium Two-Shot`, `Dramatic Close-Up`, `Split-Screen`, `Dutch Angle`, `Freeze-Frame + Spotlight`).
  - **Studio-Grade Voice Acting & Audio Transitions** (`[emotion]` & `[pause]` tags, **Silence-as-a-Weapon**, smooth **J-Cut / L-Cut** bridges).
  - **Retention & Viral Pacing Engine** (Pattern Interrupt every 8–15s for social platforms + optional **Loopable Ending** for `9:16` Shorts/Reels/TikTok).
  - **Pro Animator Principles:** Secondary Motion (`Anticipation → Action → Follow-Through`), **Eye-Line Match**, **Listening Acting**, and **Staging / Silhouette Readability**.
  - **Visual Storytelling:** `"Show, Don't Tell"`, **Emotional Color Script**, and **Rule of Thirds & Depth of Field**.
  - **Spatial Continuity & Rhythm:** **180-Degree Rule & Spatial Lock** + `Setup → Build-up → Peak/Turn → Release` Beat Sheet with **0.3–0.8s Reaction Holds**.
- **Surgeon Mode (Targeted Repair + Full Regression QC):** Added dedicated Surgeon Mode workflow and prompt template in `master-task-prompt.md` for fixing specific defects in already-rendered MP4s while locking working scenes and running full `0:00 → End` regression QC.
- **Optional Publishing Kit Offer:** Lightweight 1-line opt-in offer after Master Prompt delivery for platform-tailored Titles, Captions/Descriptions, and Thumbnail concepts (zero YouTube bias).

## [1.1.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas`)
- **Dual-Language & Multi-Language Control:** Auto-detects chat language and separates Chat Language vs. Video Language (Bahasa Indonesia, English, other languages, and Bilingual audio+subtitle mode).
- **Beginner-First & Gemini Free-Tier Support:** Jargon-free guidance with A/B/C choices (+ "Choose for me"), Quota-Safe sizing for Gemini Gratisan, and **Continuity Save Cards** for multi-part / episodic series.
- **Pacing & Visual Guardrails:** ~130–145 words/minute duration balancing, Locked Character Visual Anchor Blocks, Auto-Hook Openers, and subtitle safe-margin character limits (`42` chars/line for `16:9`, `28` for `9:16`).
- **Advanced Multi-Revision & Full-Scope Regression QC:** Cascade Prompt Sync across all sections on every Tab Chat revision, and mandatory **Full-Scope QC** in Tab Task auditing ALL scenes, ALL visual assets, ALL audio tracks, ALL subtitles, and ALL transitions from `0:00` to end (never checking only 1 sample frame), including full regression re-checks after every revision.
- **Ready-to-Upload Package:** Built clean `dist/gemini/uaas.zip` with `SKILL.md` at archive root.

## [1.0.0] - 2026-12-26

### Added
- **Shared Production Specification** (`shared/production-specification/`):
  - Two-mode architecture (Creative Chat Mode & Production Execution Mode) and 13-stage workflow.
  - Mandatory aspect ratio policy (`16:9` with recomposed `9:16` teaser, `9:16` with no extra teaser, `1:1`/custom).
  - 5-tier Tool Capability Detection and Zero-Fabrication policy.
  - Character Bible (10 attributes) and World Bible continuity lock standards.
  - 8 animation techniques and 7 audio layer standards.
  - 4-pillar Quality Control framework (Story, Visual, Audio, Technical) with auto-fix loop and delivery priority order.
  - Universal platform-agnostic distribution guide.
- **10 Canonical Production Templates** (`shared/templates/`):
  - `production-brief.md` (all 26 fields), `character-bible.md`, `world-bible.md`, `script.md`, `storyboard.md`, `scene-breakdown.md`, `asset-list.md`, `audio-plan.md`, `quality-control-report.md`, and `final-delivery-report.md`.
- **Antigravity Edition** (`.agents/skills/`):
  - 10 modular Skills: `studio-orchestrator`, `creative-showrunner`, `production-planner`, `character-world-designer`, `asset-production`, `animation-director`, `audio-director`, `video-editor`, `quality-controller`, and `publishing-studio`.
- **Gemini Edition** (`dist/gemini/universal-ai-animation-studio/`):
  - Self-contained, script-free Markdown Skill package ready for import into Gemini Apps, including `SKILL.md`, 8 reference files, and all 10 synchronized templates.
- **Documentation** (`docs/` and root):
  - `README.md`, `LICENSE`, `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/architecture.md`, `docs/gemini-compatibility.md`, `docs/antigravity-setup.md`, `docs/production-workflow.md`, and `docs/limitations.md`.
- **Validation Suite** (`validation/validate_uaas.py` and `validation/validation-report.md`):
  - Automated verification of Antigravity Skills, Gemini Edition compliance, frontmatter, template parity, aspect ratio rules, and documentation integrity.
