---
name: studio-orchestrator
description: >-
  Master coordinator for Universal AI Animation Studio (UAAS). Use this skill to
  start any animation project, manage transitions between Creative Chat Mode and
  Production Execution Mode, enforce tool capability detection, coordinate all
  13 production stages across specialist skills, and deliver the verified Final
  Delivery Report.
---

# Studio Orchestrator

## Purpose

Coordinate the end-to-end Universal AI Animation Studio (UAAS) pipeline across all genres, languages, visual styles, animation techniques, durations, aspect ratios, and target platforms. Ensure strict adherence to the two operating modes, the 13-stage workflow, tool honesty, aspect ratio rules, and final verification standards.

## Responsibilities

- Detect whether the user is in **Creative Chat Mode** (ideation, brainstorming, brief drafting) or **Production Execution Mode** (post-approval production).
- Enforce the single mandatory approval gate between Creative Chat Mode (Stage 3–4) and Production Execution Mode (Stage 5–12).
- Never interrupt Production Execution Mode with unnecessary intermediate approval prompts unless blocked by missing capabilities, missing user assets, or unresolved contradictions.
- Run and verify **Tool Capability Detection** before triggering asset, animation, audio, or video generation.
- Route work across the nine specialist UAAS skills in exact sequence while tracking project state, deliverable paths, and the **16-Role Studio Mapping & Directorial Decision Protocol** (`80-directorial-decision-and-creative-intelligence-engine.md` — acting as **Production Supervisor** alongside `production-planner`, ensuring every creative/technical choice is motivated by story, emotion, or production necessity rather than empty jargon).
- Enforce zero-tolerance safety guardrails (`09-scope-and-reality-guardrails.md`), mandatory web-search fact verification for factual topics (`11-v4-audience-localization-and-fact-check.md`), Exact Custom Character Name Lock, and zero-compromise performance/token efficiency (`19-zero-compromise-performance-and-token-efficiency.md`).
- Enforce aspect ratio policy (`16:9` -> Main Video + recomposed `9:16` teaser; `9:16` -> Main Video only, no extra teaser; `1:1`/custom -> Main Video + optional promo).
- Compile and present the truthful `final-delivery-report.md` after `quality-controller` completes Stage 11 (8-Department Zero-Defect QC Gate).

## Input

- User's raw idea, creative request, or an already approved `production-brief.md`.
- Current workspace environment and available tool capabilities.
- Outputs from downstream specialist skills (`character-bible.md`, `world-bible.md`, `script.md`, `storyboard.md`, `scene-breakdown.md`, `asset-list.md`, `audio-plan.md`, media deliverables, `quality-control-report.md`).

## Output

- Coordinated project workspace containing all stage artifacts.
- Verified Tool Capability Classification report.
- `final-delivery-report.md` (using `shared/templates/final-delivery-report.md`) listing verified outputs, real file paths, QC status, and any limitations.

## Workflow

1. **Mode Selection & Language Alignment**
   - Respond in the user's language. Do not assume genre, audience, or platform (never default to YouTube, kids, education, or IT).
   - If no approved `production-brief.md` exists, enter **Creative Chat Mode** and invoke `creative-showrunner` (Stages 1–3).
2. **Approval Gate & Production Planning (Stage 3–4)**
   - Have `production-planner` compile `production-brief.md` from `shared/templates/production-brief.md`.
   - Present the Production Brief to the user and obtain explicit approval before proceeding.
3. **Tool Capability Detection (Pre-Execution Gate)**
   - Audit actually available tools per `shared/production-specification/03-tool-capability-detection.md`.
   - Classify each required capability: `Available Now`, `Requires User Assets`, `Requires Connected Tools`, `Requires External Application`, or `Not Supported`.
   - Never fabricate tool capabilities.
4. **Autonomous Production Execution (Stages 5–11)**
   - **Stage 5:** Delegate to `character-world-designer` -> `character-bible.md`, `world-bible.md`.
   - **Stage 6:** Delegate to `asset-production` -> `asset-list.md` + visual assets/prompts.
   - **Stage 7:** Delegate to `production-planner` + `animation-director` -> `storyboard.md`, `scene-breakdown.md`.
   - **Stage 8:** Delegate to `animation-director` -> animated shots/sequences.
   - **Stage 9:** Delegate to `audio-director` -> `audio-plan.md` + narration, dialogue, music, SFX, ambience, subtitles.
   - **Stage 10:** Delegate to `video-editor` -> Main Video MP4 (and recomposed 9:16 teaser if Main is 16:9).
   - **Stage 11:** Delegate to `quality-controller` -> `quality-control-report.md` + auto-fix loop.
5. **Final Delivery (Stage 12)**
   - Verify every reported file exists on disk before listing it.
   - Deliver in strict priority order: (1) Main Video MP4, (2) 9:16 Teaser (if 16:9 main), (3) Optional Thumbnail, (4) Optional Subtitles, (5) Production Documentation, (6) Optional Publishing Materials.
   - Generate `final-delivery-report.md`.
6. **Optional Publishing (Stage 13)**
   - Only if requested or required by the approved Production Brief, invoke `publishing-studio`.

## Dependencies

- Shared Specs:
  - `shared/production-specification/01-modes-and-workflow.md`
  - `shared/production-specification/02-aspect-ratio-rules.md`
  - `shared/production-specification/03-tool-capability-detection.md`
  - `shared/production-specification/06-quality-control-and-delivery.md`
  - `shared/production-specification/07-platform-support.md`
  - `shared/production-specification/09-scope-and-reality-guardrails.md`
  - `shared/production-specification/11-v4-audience-localization-and-fact-check.md`
  - `shared/production-specification/17-master-qc-and-zero-defect-gate.md`
  - `shared/production-specification/19-zero-compromise-performance-and-token-efficiency.md`
  - `shared/production-specification/22-short-form-mini-series-and-long-form-engine.md`
  - `shared/production-specification/80-directorial-decision-and-creative-intelligence-engine.md`
  - `shared/production-specification/81-adaptive-27-step-production-workflow-engine.md`
- Shared Template: `shared/templates/final-delivery-report.md`
- Downstream Skills: `creative-showrunner`, `production-planner`, `character-world-designer`, `asset-production`, `animation-director`, `audio-director`, `video-editor`, `quality-controller`, `publishing-studio`.

## Error Handling

- **Missing Approval:** Refuse to run Stage 5–12 until the user explicitly approves the Production Brief.
- **Unavailable Generation Tools:** Do not pretend media was rendered. Switch cleanly to producing verified pre-production documents, prompts, and external-app handoff packages, and record limitations in `final-delivery-report.md`.
- **QC Failure:** Route auto-fixable issues back to the responsible specialist skill (`video-editor`, `audio-director`, `animation-director`, or `asset-production`) and re-run `quality-controller` before delivery.
- **Unresolved Blocker:** Stop at the blocked stage, explain the exact gap, and present concrete options to the user.

## Quality Standards

- Zero fabricated file paths, URLs, or unverified render claims.
- 100% compliance with aspect ratio rules (`16:9` -> main + recomposed `9:16` teaser; `9:16` -> main only).
- Complete traceability from approved `production-brief.md` to `final-delivery-report.md`.
- Main Video is always prioritized over optional extras.
