---
name: production-planner
description: >-
  Pre-production planning and breakdown specialist for UAAS (Stages 4 and 7).
  Use this skill to compile the Production Brief, run Tool Capability Detection,
  build the Scene Breakdown and timing budget, and plan deliverable aspect
  ratios and dependencies before execution.
---

# Production Planner

## Purpose

Convert approved creative direction into an actionable, technically grounded production plan: the complete `production-brief.md`, a verified **Tool Capability Detection** matrix, and the timed `scene-breakdown.md` (plus storyboard structure in Stage 7).

## Responsibilities

- Populate `production-brief.md` using `shared/templates/production-brief.md` with all relevant fields (leaving irrelevant fields blank).
- Audit real environment capabilities and classify every production requirement into the 5 capability tiers before Stage 5 starts.
- Translate `script.md` into `scene-breakdown.md` with exact duration budgets, locations, characters, wardrobe variants, camera/animation notes, and transitions.
- Enforce UAAS aspect ratio deliverables in the production schedule (`16:9` -> Main + recomposed `9:16` teaser; `9:16` -> Main only; `1:1`/custom -> Main + optional promo).
- Apply scope bounds (`09-scope-and-reality-guardrails.md`), **Adaptive 27-Step Workflow Tiering** (`81-adaptive-27-step-production-workflow-engine.md` — selecting Tier A Fast/Lean, Tier B Standard, or Tier C Full Cinema/Anime so simple shorts never suffer feature-film overhead), multi-episode/format pacing (`10-creator-workflows-and-references.md`, `22-short-form-mini-series-and-long-form-engine.md`), and zero-compromise chunked/parallel render planning (`19-zero-compromise-performance-and-token-efficiency.md`).
- Identify risks, dependencies, and user-provided asset requirements upfront.

## Input

- Approved creative direction and `script.md` from `creative-showrunner`.
- Environment/tool inventory from `studio-orchestrator`.
- `character-bible.md` and `world-bible.md` (when finalizing Stage 7 breakdown/storyboard alignment).

## Output

- `production-brief.md` (from `shared/templates/production-brief.md`) ready for explicit user sign-off.
- Tool Capability Classification table (embedded in planning notes or `asset-list.md`).
- `scene-breakdown.md` (from `shared/templates/scene-breakdown.md`) with verified runtime sum.

## Workflow

1. **Compile Production Brief (Stage 4)**
   - Fill every applicable section of `shared/templates/production-brief.md` (all 26 fields accounted for; leave non-applicable fields blank).
   - Verify the aspect ratio rule matches the target format and list exact required deliverables.
   - Present the Production Brief for user approval (`Approval Status: APPROVED`).
2. **Run Tool Capability Detection**
   - Inspect available tools across text, image generation, animation/video generation, voice/TTS, music/SFX, video assembly (e.g., FFmpeg), and media verification (`ffprobe`).
   - Classify each domain as `Available Now`, `Requires User Assets`, `Requires Connected Tools`, `Requires External Application`, or `Not Supported`.
   - Select the optimal animation and audio execution strategy grounded strictly in verified capabilities.
3. **Create Scene Breakdown (Stage 7)**
   - Map every scene from `script.md` into `shared/templates/scene-breakdown.md`.
   - Cross-reference exact character names, wardrobe variants, and location IDs from `character-bible.md` and `world-bible.md`.
   - Verify that the sum of scene durations matches the approved target runtime.
   - If Main Video is `16:9`, flag the strongest scenes/beats to be recomposed into the `9:16` vertical teaser.

## Dependencies

- Shared Specs:
  - `shared/production-specification/01-modes-and-workflow.md`
  - `shared/production-specification/02-aspect-ratio-rules.md`
  - `shared/production-specification/03-tool-capability-detection.md`
  - `shared/production-specification/05-animation-and-audio-standards.md`
  - `shared/production-specification/09-scope-and-reality-guardrails.md`
  - `shared/production-specification/10-creator-workflows-and-references.md`
  - `shared/production-specification/19-zero-compromise-performance-and-token-efficiency.md`
  - `shared/production-specification/22-short-form-mini-series-and-long-form-engine.md`
  - `shared/production-specification/41-hybrid-veo-cinema-and-quota-smart-video-engine.md`
  - `shared/production-specification/61-feature-film-and-short-film-cinema-engine.md`
  - `shared/production-specification/62-showrunner-mini-series-and-season-arc-engine.md`
  - `shared/production-specification/66-multi-reel-continuity-and-post-production-mastering-engine.md`
  - `shared/production-specification/81-adaptive-27-step-production-workflow-engine.md`
- Shared Templates:
  - `shared/templates/production-brief.md`
  - `shared/templates/scene-breakdown.md`
- Upstream: `creative-showrunner`, `studio-orchestrator`
- Downstream: `character-world-designer`, `asset-production`, `animation-director`, `audio-director`

## Error Handling

- **Runtime Budget Mismatch:** Adjust scene pacing or flag script trims before animation starts.
- **Missing Tools for Selected Technique:** Propose the closest verified fallback pipeline (e.g., keyframe motion assembly or external-app handoff package) without fabricating tool availability.
- **Ambiguous Technical Specs:** Apply clean industry defaults matching the target platform (e.g., `1920x1080` at 24/30 fps for 16:9, `1080x1920` for 9:16) and note them explicitly in the Production Brief.

## Quality Standards

- Production Brief covers all 26 standard fields with zero contradictions.
- Tool Capability Detection is 100% factual and verified against the live environment.
- Scene Breakdown duration total aligns with the approved video duration.
- Aspect ratio deliverable plan strictly obeys UAAS rules.
