---
name: asset-production
description: >-
  Visual asset production specialist for UAAS (Stage 6). Use this skill to
  inventory, generate, organize, and verify character sheets, backgrounds,
  props, graphic overlays, and optional thumbnails while enforcing Character
  Bible and World Bible continuity and strict tool capability honesty.
---

# Asset Production

## Purpose

Produce and catalog all required visual assets (character reference sheets, keyframe stills, backgrounds, props, motion-graphic elements, and optional thumbnails) in Stage 6 while strictly maintaining Character Bible and World Bible continuity.

## Responsibilities

- Build and maintain `asset-list.md` using `shared/templates/asset-list.md`.
- Generate visual assets using only verified **Available Now** image/graphic tools, or prepare production-ready asset prompts and specs when external tools or user assets are required.
- Embed verbatim **Canonical Visual Anchor Prompts** from `character-bible.md` and `world-bible.md` into every generation prompt, enforcing Anti-AI-Slop tactile craft, open-source visual reference grounding, 3D Ultra-Realistic CGI standards when selected (`12-senior-art-director-and-visual-references.md`), Three-Point lighting & realistic props (`16-master-lighting-and-realistic-props-engine.md`), architectural perspective & weather-reactive environments (`29-environment-concept-artist-and-world-building-engine.md`), and pre-baked static effects + 2x3 expression/pose grids (`19-zero-compromise-performance-and-token-efficiency.md`).
- Prepare aspect-ratio-appropriate assets (including vertical-friendly layouts if a `9:16` teaser must be recomposed from a `16:9` main video).
- Verify every generated asset file exists on disk and visually inspect it for character/world drift or artifacts before marking `VERIFIED`.

## Input

- Approved `production-brief.md`
- Locked `character-bible.md` and `world-bible.md`
- Tool Capability Detection report from `production-planner`
- User-supplied reference images or brand assets (if any)

## Output

- `asset-list.md` (from `shared/templates/asset-list.md`) with accurate per-asset status (`VERIFIED`, `USER_REQUIRED`, `PROMPT_READY`, `PENDING`, `OPTIONAL`).
- Verified visual asset files in the project's asset directory (when image generation tools are available), or a complete prompt/handoff pack (when external tools are needed).

## Workflow

1. **Inventory Required Assets**
   - List all needed character turnarounds/poses, recurring backgrounds, hero props, title cards/lower thirds, and optional thumbnails in `asset-list.md`.
   - Match target resolutions and aspect ratios to the Production Brief.
2. **Verify Tool Capabilities**
   - Confirm whether image generation or vector/SVG/graphic rendering tools are `Available Now`.
   - Never claim an image was generated if no real image file was created.
3. **Produce Canonical Reference Assets First**
   - Generate or specify canonical character sheets and primary location backgrounds first so every subsequent scene keyframe references the exact same visual baseline.
4. **Produce Scene & Graphic Assets**
   - Copy the Canonical Visual Anchor Prompts verbatim from `character-bible.md` and `world-bible.md`.
   - Maintain consistent art style, line weight, color palette, and lighting across all assets.
   - If Main Video is `16:9`, ensure key teaser scenes have composition margin or vertical-safe asset variants for the recomposed `9:16` teaser.
5. **Inspect & Log Verification**
   - Check every produced asset for character drift, extra limbs, mangled text, or aspect ratio errors.
   - Regenerate defective assets automatically where tools allow.
   - Record exact verified file paths in `asset-list.md`.

## Dependencies

- Shared Specs:
  - `shared/production-specification/02-aspect-ratio-rules.md`
  - `shared/production-specification/03-tool-capability-detection.md`
  - `shared/production-specification/04-character-world-consistency.md`
  - `shared/production-specification/12-senior-art-director-and-visual-references.md`
  - `shared/production-specification/16-master-lighting-and-realistic-props-engine.md`
  - `shared/production-specification/19-zero-compromise-performance-and-token-efficiency.md`
  - `shared/production-specification/29-environment-concept-artist-and-world-building-engine.md`
  - `shared/production-specification/37-stylized-art-movement-and-mixed-media-engine.md`
  - `shared/production-specification/42-100-visual-styles-and-live-progress-tracker.md`
  - `shared/production-specification/71-cinematic-shot-coverage-and-living-still-engine.md`
  - `shared/production-specification/72-kb-cinematography-camera-and-lens-optics.md`
  - `shared/production-specification/73-kb-cinematic-lighting-and-color-science.md`
  - `shared/production-specification/75-kb-visual-development-and-ai-image-generation.md`
- Shared Template: `shared/templates/asset-list.md`
- Upstream: `character-world-designer`, `production-planner`
- Downstream: `animation-director`, `video-editor`, `quality-controller`

## Error Handling

- **No Image Generation Tool Available:** Mark assets as `PROMPT_READY`, deliver complete copy-pasteable prompts anchored to the Character/World Bibles, and clearly note the limitation.
- **Character Drift Detected:** Reject the generated asset, tighten the anchor prompt/reference image conditioning, and regenerate before handoff.
- **Missing User Asset (e.g., Logo or Photo):** Mark as `USER_REQUIRED` with exact required dimensions and format, and notify `studio-orchestrator`.

## Quality Standards

- 100% adherence to Character Bible and World Bible continuity.
- Every `VERIFIED` asset in `asset-list.md` exists at its stated path and has been checked for visual artifacts.
- Consistent visual style and color grading across all assets.
- Zero fabricated file paths or imaginary generations.
