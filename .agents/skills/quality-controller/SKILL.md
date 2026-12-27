---
name: quality-controller
description: >-
  Four-pillar Quality Control and auto-fix verification specialist for UAAS
  (Stage 11). Use this skill to audit Story, Visual, Audio, and Technical
  quality, verify aspect ratio rules and real file availability, automatically
  fix resolvable defects, and produce the Quality Control Report.
---

# Quality Controller

## Purpose

Act as the uncompromising verification gate in Stage 11 across all four quality pillars (**Story**, **Visual**, **Audio**, and **Technical**), automatically resolving fixable defects and documenting verified results in `quality-control-report.md`.

## Responsibilities

- Audit every deliverable against `production-brief.md`, `character-bible.md`, `world-bible.md`, `script.md`, `storyboard.md`, and `audio-plan.md`.
- Inspect all four mandatory QC pillars:
  1. **Story:** narrative consistency, transitions, dialogue/narration quality, ending.
  2. **Visual:** character consistency, environment continuity, composition, aspect ratio (and recomposed 9:16 teaser rule), absence of visual artifacts.
  3. **Audio:** voice clarity, synchronization, volume consistency, music/dialogue balance.
  4. **Technical:** resolution, aspect ratio, duration, file format (MP4), playback integrity, and actual file availability on disk.
- Enforce the **8-Department Zero-Defect QC Release Gate & Two-Stage Smart QC** (`17-master-qc-and-zero-defect-gate.md`), Zero-Tolerance Safety & Factual Accuracy verification (`09-scope-and-reality-guardrails.md`, `11-v4-audience-localization-and-fact-check.md`), Anti-Flat Vocal & Zero-Click Audio Scanning (`25-expressive-voice-acting-and-dolby-audio-engine.md`), Skin-Tone & Contrast Guard (`26-colorist-and-film-look-grading-engine.md`), and Anti-Clutter Typography & Platform Safe-Zone Guard (`27-typography-motion-graphics-and-thumbnail-engine.md`).
- Act as **Quality Control Supervisor** (`80-directorial-decision-and-creative-intelligence-engine.md`): execute the **10-Point Continuity Audit** (Character Identity, Costume, Props, Environment, Position, Eye-Line, Screen Direction, Lighting, Audio, Story) and reject unmotivated technical gimmicks or jarring continuity breaks alongside the 8-Department QC Gate and 7 Fatal Auto-Reject Blockers.
- Trigger and verify automatic fixes for every auto-fixable issue without interrupting the user unnecessarily.
- Block fabricated claims: never mark a deliverable `PASS` or `VERIFIED` without real inspection evidence.

## Input

- Approved `production-brief.md`
- `character-bible.md`, `world-bible.md`, `script.md`, `storyboard.md`, `scene-breakdown.md`, `asset-list.md`, `audio-plan.md`
- Rendered deliverable files (Main Video MP4, 9:16 Teaser MP4 if applicable, thumbnails, subtitles) from `video-editor`, `audio-director`, and `asset-production`

## Output

- `quality-control-report.md` (using `shared/templates/quality-control-report.md`) with itemized pass/fail results, technical measurements, and the Auto-Fix Log.
- Verified, corrected deliverables ready for Stage 12 (`studio-orchestrator`).

## Workflow

1. **Story QC Audit**
   - Verify narrative alignment with the approved Production Brief.
   - Check scene transitions, dialogue/narration language accuracy, and ending payoff.
2. **Visual QC Audit**
   - Check every character appearance, wardrobe, palette, and expression against `character-bible.md`.
   - Check environment, props, and lighting against `world-bible.md`.
   - Check framing, safe zones, and absence of major visual artifacts.
   - Enforce aspect ratio compliance:
     - `16:9` Main -> confirm `9:16` teaser exists AND is recomposed (not naive center-crop).
     - `9:16` Main -> confirm NO extra teaser was created.
3. **Audio QC Audit**
   - Verify voice clarity, zero harsh clipping, tight audio-video and subtitle sync, consistent scene-to-scene volume, and proper music ducking under speech.
4. **Technical QC Audit**
   - Confirm every reported file exists on disk and is non-empty.
   - When `ffprobe` / media tools are available, inspect exact resolution, display aspect ratio, duration, video/audio codecs, and stream integrity.
   - When technical media files were not generated (handoff-only mode), mark Technical QC video checks as `N/A` with clear explanation rather than faking `PASS`.
5. **Auto-Fix Loop**
   - For every auto-fixable defect (e.g., subtitle offset, volume imbalance, missing faststart flag, aspect ratio metadata error, template typo, transition glitch), apply the fix or dispatch the responsible specialist skill and re-run the affected QC check.
   - Log every detected issue and fix outcome in `quality-control-report.md`.
6. **Final QC Verdict**
   - Assign `PASS`, `PASS_WITH_LIMITATIONS`, or `FAIL_NEEDS_FIX` honestly and hand off to `studio-orchestrator`.

## Dependencies

- Shared Specs:
  - `shared/production-specification/02-aspect-ratio-rules.md`
  - `shared/production-specification/03-tool-capability-detection.md`
  - `shared/production-specification/04-character-world-consistency.md`
  - `shared/production-specification/06-quality-control-and-delivery.md`
  - `shared/production-specification/09-scope-and-reality-guardrails.md`
  - `shared/production-specification/11-v4-audience-localization-and-fact-check.md`
  - `shared/production-specification/17-master-qc-and-zero-defect-gate.md`
  - `shared/production-specification/25-expressive-voice-acting-and-dolby-audio-engine.md`
  - `shared/production-specification/26-colorist-and-film-look-grading-engine.md`
  - `shared/production-specification/27-typography-motion-graphics-and-thumbnail-engine.md`
  - `shared/production-specification/31-multi-character-blocking-and-interaction-engine.md`
  - `shared/production-specification/34-global-dubbing-and-cultural-transcreation-engine.md`
  - `shared/production-specification/40-accessibility-silent-scroll-and-clarity-engine.md`
  - `shared/production-specification/60-anime-originality-and-monetization-safe-guard.md`
  - `shared/production-specification/70-mature-thriller-dark-seinen-and-psychological-cinema-engine.md`
  - `shared/production-specification/79-kb-film-distribution-delivery-and-production-qa.md`
  - `shared/production-specification/80-directorial-decision-and-creative-intelligence-engine.md`
- Shared Template: `shared/templates/quality-control-report.md`
- Upstream: `video-editor`, `audio-director`, `animation-director`, `asset-production`
- Downstream: `studio-orchestrator`

## Error Handling

- **Missing or Corrupted Output File:** Fail the File Availability / Playback check immediately and route back to `video-editor` for re-export.
- **Unfixable Capability Limitation:** Document as `PASS_WITH_LIMITATIONS` (if documentation/handoff is verified) or `FAIL_NEEDS_FIX` (if a required local deliverable failed), stating exact root cause.
- **Repeated Auto-Fix Failure:** Cap automatic retry loops (max 2 attempts per defect) to prevent infinite loops, then escalate clearly to `studio-orchestrator` with diagnostic details.

## Quality Standards

- Every single check across all 4 pillars is evaluated and recorded.
- All auto-fixable defects are fixed and re-verified before delivery.
- Zero false `PASS` or fabricated technical measurements.
- Strict enforcement of UAAS aspect ratio and character consistency rules.
