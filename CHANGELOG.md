# Changelog

All notable changes to **Universal AI Animation Studio (UAAS)** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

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
