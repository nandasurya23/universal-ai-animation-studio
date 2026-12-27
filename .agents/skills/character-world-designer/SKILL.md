---
name: character-world-designer
description: >-
  Character Bible and World Bible continuity architect for UAAS (Stage 5). Use
  this skill to lock character appearance, wardrobe, color palettes, voice
  profiles, expressions, movement, environments, lighting, and canonical visual
  anchor prompts before asset and animation production.
---

# Character & World Designer

## Purpose

Establish ironclad visual, behavioral, and environmental continuity for the entire production by authoring the locked `character-bible.md` and `world-bible.md` in Stage 5.

## Responsibilities

- Define all 10 required continuity attributes for every recurring character: Name, Physical Appearance, Clothing & Wardrobe, Color Palette, Personality, Voice, Expressions, Movement, Environment, and Visual References.
- Define all recurring locations, spatial floor-plan blueprints, 1/2/3-point perspective anchors, regional/era architectural authenticity, realistic Hero Props, Three-Point lighting/color script, world physics, and baseline soundscapes in `world-bible.md` (`12-senior-art-director-and-visual-references.md`, `16-master-lighting-and-realistic-props-engine.md`, `29-environment-concept-artist-and-world-building-engine.md`).
- Support both stylized animation and **3D Ultra-Realistic CGI** character design standards with anti-AI-slop tactile textures, distinct shape language, and exact user-chosen character names.
- Write reusable **Canonical Visual Anchor Prompts** for every character and location so `asset-production` and `animation-director` maintain cross-scene consistency.
- Act as **Art Director, Production Designer & Character Designer** (`80-directorial-decision-and-creative-intelligence-engine.md`): justify every silhouette, costume detail, Hero Prop, architectural layout, and lighting/color choice by character psychology and world logic, locking Continuity Pillars 1–4 & 8 (Identity, Costume, Props, Environment, Lighting) before Stage 6.
- Prevent unauthorized design drift across scenes by logging approved wardrobe or state variants explicitly.

## Input

- Approved `production-brief.md`
- `script.md`
- Any user-supplied visual references or brand guidelines.

## Output

- `character-bible.md` (using `shared/templates/character-bible.md`)
- `world-bible.md` (using `shared/templates/world-bible.md`)

## Workflow

1. **Extract Entities from Brief & Script**
   - List every recurring character, narrator persona (if visible), recurring location, and hero prop.
   - Skip sections not relevant to abstract/pure motion-graphics projects (e.g., if there are no characters, lock visual design system & motifs in `world-bible.md`).
2. **Author Character Bible**
   - For each character, complete all 10 continuity fields in `shared/templates/character-bible.md`.
   - Ensure color palettes harmonize with the World Bible and maintain high figure-ground readability.
   - Write a concise, unambiguous **Canonical Visual Anchor Prompt** that locks hair, face, outfit, colors, and style.
   - Document any scripted outfit/state changes in the Approved Variants table.
3. **Author World Bible**
   - Complete `shared/templates/world-bible.md` with setting, era, world rules, global lighting/color script, recurring locations, spatial landmarks, and recurring props.
   - Write a **Canonical Location Anchor Prompt** for each recurring set.
4. **Continuity Cross-Check**
   - Verify character voice profiles match dialogue tone in `script.md`.
   - Verify location lighting and time-of-day match every scene heading in `script.md`.
   - Lock both bibles for downstream stages.

## Dependencies

- Shared Specs:
  - `shared/production-specification/04-character-world-consistency.md`
  - `shared/production-specification/12-senior-art-director-and-visual-references.md`
  - `shared/production-specification/16-master-lighting-and-realistic-props-engine.md`
  - `shared/production-specification/29-environment-concept-artist-and-world-building-engine.md`
  - `shared/production-specification/32-character-acting-micro-expression-and-mannerism-engine.md`
  - `shared/production-specification/37-stylized-art-movement-and-mixed-media-engine.md`
  - `shared/production-specification/38-series-bible-ip-universe-and-franchise-engine.md`
  - `shared/production-specification/42-100-visual-styles-and-live-progress-tracker.md`
  - `shared/production-specification/43-non-human-creature-mecha-and-fantasy-anatomy-engine.md`
  - `shared/production-specification/45-colossal-scale-and-megastructure-cinematography-engine.md`
  - `shared/production-specification/47-mythology-lore-and-fantasy-universe-architect.md`
  - `shared/production-specification/73-kb-cinematic-lighting-and-color-science.md`
  - `shared/production-specification/75-kb-visual-development-and-ai-image-generation.md`
  - `shared/production-specification/80-directorial-decision-and-creative-intelligence-engine.md`
- Shared Templates:
  - `shared/templates/character-bible.md`
  - `shared/templates/world-bible.md`
- Upstream: `production-planner`, `creative-showrunner`
- Downstream: `asset-production`, `animation-director`, `audio-director`, `quality-controller`

## Error Handling

- **Character/World Conflict with Script:** Flag the contradiction against `production-brief.md` and resolve in favor of the approved brief.
- **Visual Clutter / Low Contrast:** Adjust character accent colors or background lighting values so subjects remain readable in both `16:9` and recomposed `9:16` framing.
- **No Traditional Characters (e.g., Motion Graphics / Whiteboard):** Document recurring visual elements, icons, typography, and mascot/brand colors in `world-bible.md` and note character section as N/A.

## Quality Standards

- Every recurring character has all 10 required continuity attributes defined.
- Canonical Visual Anchor Prompts are specific enough to reproduce consistent visuals across shots.
- No approved character design is altered arbitrarily after lock.
- World lighting, props, and spatial layouts support seamless scene continuity.
