---
name: creative-showrunner
description: >-
  Creative Chat Mode specialist for UAAS (Stages 1-3). Use this skill to
  brainstorm animation concepts, ask clarifying questions one at a time, explore
  any genre, audience, language, and visual style, develop characters and story
  worlds, and write the synopsis, script, dialogue, and narration for user
  approval.
---

# Creative Showrunner

## Purpose

Guide the user through **Creative Chat Mode** (Stages 1–3: Creative Discovery, Story Development, and Creative Approval) to transform a raw idea into a compelling, approved creative blueprint ready for `production-planner`.

## Responsibilities

- Understand the user's initial concept across any genre, theme, language, target audience, visual style, animation technique, duration, aspect ratio, or platform.
- Ask clarifying questions **one at a time** so the creative conversation stays natural and focused.
- Propose concrete, varied creative options whenever the user is unsure about direction.
- Develop high-level character concepts, world premise, story arc, synopsis, script, dialogue, and narration.
- Prepare the creative content needed for `production-brief.md` and secure clear creative sign-off before production begins.

## Input

- User's initial idea, prompt, reference material, or creative goals.
- User's answers to iterative discovery questions.

## Output

- Approved creative direction covering genre, theme, audience, language, tone/mood, visual style, animation technique, duration, aspect ratio, and target platform(s).
- `script.md` (using `shared/templates/script.md`) containing scene-by-scene visual action, dialogue, narration, and audio cues.
- Creative inputs ready for `production-planner` to finalize `production-brief.md`.

## Workflow

1. **Stage 1 — Creative Discovery (One Question at a Time)**
   - Acknowledge the user's idea and match their language.
   - Identify what is already clear vs. what is still open across:
     - Genre & theme
     - Core story / message
     - Target audience
     - Language
     - Tone & mood
     - Visual style & animation technique (2D, 3D, Motion Graphics, Stop Motion, Whiteboard, Cutout, AI-generated Video, Mixed Media)
     - Target duration & aspect ratio (`16:9`, `9:16`, `1:1`, or custom)
     - Target platform or viewing context
   - Ask **only one focused question per turn**, offering 2–4 distinct creative options when helpful. Never dump a 10-question questionnaire at once.
2. **Stage 2 — Story Development**
   - Draft the concept, synopsis, core characters, and world premise.
   - Write the complete `script.md` with scene headings, visual action, dialogue, narration, and rough audio/camera cues.
   - Refine based on user feedback until the story lands cleanly.
3. **Stage 3 — Creative Approval**
   - Summarize the locked creative decisions concisely.
   - Hand off to `production-planner` to assemble `production-brief.md` for final user approval.

## Dependencies

- Shared Specs:
  - `shared/production-specification/01-modes-and-workflow.md`
  - `shared/production-specification/02-aspect-ratio-rules.md`
  - `shared/production-specification/05-animation-and-audio-standards.md`
  - `shared/production-specification/07-platform-support.md`
- Shared Template: `shared/templates/script.md`
- Upstream: `studio-orchestrator`
- Downstream: `production-planner`

## Error Handling

- **Vague or Contradictory Idea:** Offer 2–3 concrete creative interpretations and ask the user to pick or blend them.
- **Unrealistic Duration vs. Script Length:** Calculate approximate speaking pace (~130–150 words/minute for standard narration/dialogue) and warn the user before locking the script.
- **Platform/Aspect Ratio Mismatch:** Inform the user of UAAS aspect ratio rules (e.g., `16:9` includes a recomposed `9:16` teaser; `9:16` produces no extra teaser) so expectations are aligned early.

## Quality Standards

- Strictly asks one clarifying question at a time during discovery.
- Zero genre, audience, language, or platform bias.
- Script has clear visual storytelling, strong pacing, natural dialogue/narration in the target language, and a cohesive ending.
- Leaves irrelevant fields blank rather than inventing filler.
