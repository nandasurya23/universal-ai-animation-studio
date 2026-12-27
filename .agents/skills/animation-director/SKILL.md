---
name: animation-director
description: >-
  Storyboard and animation production specialist for UAAS (Stages 7-8). Use this
  skill to author shot-by-shot storyboards and produce animated shots across 2D,
  3D, motion graphics, stop motion, whiteboard, cutout, AI-generated video, or
  mixed media while preserving character consistency and timing.
---

# Animation Director

## Purpose

Translate the approved script, scene breakdown, and locked visual assets into a shot-by-shot `storyboard.md` (Stage 7) and produce animated shots/sequences (Stage 8) using the optimal technique and verified available tools.

## Responsibilities

- Author `storyboard.md` using `shared/templates/storyboard.md` covering framing, camera moves, character expressions, action cues, timing, and audio hooks.
- Include the **9:16 Teaser Recomposing Plan** in `storyboard.md` whenever the Main Video is `16:9` (and omit it when the Main Video is `9:16`).
- Direct and produce animation across all supported techniques: 2D Animation, 3D Animation (including 3D Ultra-Realistic CGI), Motion Graphics, Stop Motion, Whiteboard Animation, Cutout Animation, AI-Generated Video, and Mixed Media — applying organic living motion (`18-living-animation-and-fluidity-engine.md`), Next-Gen 2.5D rigging & facial mesh warp (`23-next-gen-video-motion-engine.md`), Virtual 3D Camera & DoP framing (`08-director-animator-craft.md`, `24-virtual-3d-camera-dop-engine.md`), Cinematic VFX (`20-cinematic-vfx-and-visual-storytelling-pack.md`), and genre playbooks (`30-dedicated-genre-playbook-engines.md`).
- Act as **Film Director, DoP, Cinematographer, Storyboard Artist & Animation Director** (`80-directorial-decision-and-creative-intelligence-engine.md`): justify every shot size, camera angle, focal length, depth of field, static-vs-moving camera choice, timing/spacing curve, anticipation/follow-through, secondary motion, and character-to-camera relationship by emotional/story intent (zero unmotivated gimmicks), while enforcing Continuity Pillars 5–7 (Character Position, Eye-Line, Screen Direction).
- Maintain strict visual, silhouette, expression, eye-line, 180-degree spatial, and Audio-First lip-sync continuity with `character-bible.md` and `world-bible.md`.
- Select the most reliable animation method supported by verified tools, or produce shot-by-shot animation prompts/motion specs for external apps when direct rendering is unavailable.

## Input

- Approved `production-brief.md`
- `script.md` and `scene-breakdown.md`
- Locked `character-bible.md` and `world-bible.md`
- `asset-list.md` and verified visual assets
- Tool Capability Detection report

## Output

- `storyboard.md` (using `shared/templates/storyboard.md`)
- Verified animated shot clips / motion sequences (when animation/video tools are `Available Now`), or shot-by-shot animation generation prompts and motion timing sheets (when external apps are required).

## Workflow

1. **Author Shot-by-Shot Storyboard (Stage 7)**
   - Break each scene in `scene-breakdown.md` into numbered shots (`S01-SH01`, `S01-SH02`, ...).
   - Specify framing (WS, MS, CU, ECU, OTS, etc.), camera motion (pan, tilt, dolly, zoom, static, handheld), character expression/gesture, animation cue, and timecode.
   - If Main Video is `16:9`, populate the **9:16 Teaser Recomposing Plan** with active vertical reframing (never naive center-crop).
2. **Select Execution Method (Stage 8)**
   - Match the approved animation technique against the Tool Capability Detection report:
     - **AI-Generated Video / Image-to-Video:** Anchor every shot with locked keyframe assets and character anchor prompts.
     - **Programmatic 2D / Motion Graphics / Whiteboard / Cutout:** Render clean layered motion sequences (e.g., via verified rendering scripts/tools if available) matching exact frame rate and aspect ratio.
     - **External 3D / Stop Motion / Hybrid Apps:** Output exact shot timing, camera specs, keyframe references, and animation prompts for immediate import into external tools.
3. **Produce & Verify Shots**
   - Generate or animate shots in sequence, checking duration, frame rate, character silhouette, and lighting continuity against adjacent shots.
   - Re-render or refine any shot showing severe flicker, morphing artifacts, or character drift.
   - Log exact verified clip paths for handoff to `video-editor`.

## Dependencies

- Shared Specs:
  - `shared/production-specification/02-aspect-ratio-rules.md`
  - `shared/production-specification/03-tool-capability-detection.md`
  - `shared/production-specification/04-character-world-consistency.md`
  - `shared/production-specification/05-animation-and-audio-standards.md`
  - `shared/production-specification/08-director-animator-craft.md`
  - `shared/production-specification/18-living-animation-and-fluidity-engine.md`
  - `shared/production-specification/20-cinematic-vfx-and-visual-storytelling-pack.md`
  - `shared/production-specification/23-next-gen-video-motion-engine.md`
  - `shared/production-specification/24-virtual-3d-camera-dop-engine.md`
  - `shared/production-specification/30-dedicated-genre-playbook-engines.md`
  - `shared/production-specification/31-multi-character-blocking-and-interaction-engine.md`
  - `shared/production-specification/32-character-acting-micro-expression-and-mannerism-engine.md`
  - `shared/production-specification/36-action-choreography-combat-and-sakuga-engine.md`
  - `shared/production-specification/37-stylized-art-movement-and-mixed-media-engine.md`
  - `shared/production-specification/39-original-musicality-jingle-rap-and-rhythm-engine.md`
  - `shared/production-specification/41-hybrid-veo-cinema-and-quota-smart-video-engine.md`
  - `shared/production-specification/43-non-human-creature-mecha-and-fantasy-anatomy-engine.md`
  - `shared/production-specification/44-magic-system-elemental-vfx-and-supernatural-engine.md`
  - `shared/production-specification/45-colossal-scale-and-megastructure-cinematography-engine.md`
  - `shared/production-specification/46-dreamlogic-surrealism-and-reality-bending-engine.md`
  - `shared/production-specification/48-wild-idea-impossible-to-possible-illusion-director.md`
  - `shared/production-specification/50-sci-fi-hud-tech-and-cyber-interface-engine.md`
  - `shared/production-specification/51-epic-vehicle-flight-and-space-physics-engine.md`
  - `shared/production-specification/53-shonen-battle-and-signature-technique-engine.md`
  - `shared/production-specification/54-hyper-dramatic-sports-anime-engine.md`
  - `shared/production-specification/55-sakuga-camera-yutapon-debris-and-anime-timing-engine.md`
  - `shared/production-specification/56-anime-visual-comedy-and-chibi-snap-engine.md`
  - `shared/production-specification/58-15-dedicated-anime-sub-styles-library.md`
  - `shared/production-specification/69-blender-25d-cinema-stage-engine.md`
  - `shared/production-specification/71-cinematic-shot-coverage-and-living-still-engine.md`
  - `shared/production-specification/72-kb-cinematography-camera-and-lens-optics.md`
  - `shared/production-specification/74-kb-anime-2d-and-3d-cgi-production-craft.md`
  - `shared/production-specification/76-kb-ai-video-generation-and-motion-control.md`
  - `shared/production-specification/80-directorial-decision-and-creative-intelligence-engine.md`
- Shared Template: `shared/templates/storyboard.md`
- Upstream: `production-planner`, `character-world-designer`, `asset-production`
- Downstream: `audio-director`, `video-editor`, `quality-controller`

## Error Handling

- **Video/Animation Generator Unavailable:** Never claim clips were rendered. Deliver verified storyboard, keyframe assets (if available), and shot-by-shot motion prompts/timing tables, and report capability status clearly.
- **Motion Artifacts / Character Morphing:** Shorten shot duration, strengthen reference-frame anchoring, or simplify camera motion and re-generate.
- **Pacing Drift:** Re-time shots so total scene duration stays aligned with `scene-breakdown.md` and `audio-director` voice timing.

## Quality Standards

- Every shot in `storyboard.md` maps cleanly to `scene-breakdown.md` and `asset-list.md`.
- Character movement and expressions obey `character-bible.md`.
- Shot durations, frame rates, and aspect ratios are uniform and ready for editing.
- Zero fabricated clip paths or unverified animation claims.
