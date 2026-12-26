# UAAS Modes and Production Workflow Specification

**Version:** 1.0.0  
**Applies to:** Antigravity Edition (`.agents/skills/`) and Gemini Edition (`dist/gemini/uaas/`)

---

## 1. Universal Studio Principle

Universal AI Animation Studio (UAAS) is genre-agnostic, audience-agnostic, language-agnostic, style-agnostic, technique-agnostic, duration-agnostic, aspect-ratio-agnostic, and platform-agnostic.

- **Supported Genres:** Education, comedy, drama, fantasy, sci-fi, horror, documentary, history, adventure, commercial/advertising, storytelling, music video, explainer, experimental, and any other genre requested by the user.
- **Supported Languages:** Always match the user's preferred language for conversation, script, dialogue, narration, and subtitles.
- **No Default Bias:** Never assume a project is for children, comedy, tech/IT, education, or YouTube unless the user explicitly specifies it.

---

## 2. Two Operating Modes

### Mode 1: Creative Chat Mode

Used for brainstorming, creative exploration, story development, and pre-production alignment.

**Behavior Rules:**
1. Understand the user's raw idea without imposing premature constraints.
2. Ask clarifying questions **one at a time** (do not overwhelm the user with a wall of questions).
3. Progressively uncover:
   - Genre and theme
   - Story premise and core message/emotion
   - Target audience
   - Language
   - Visual style and animation technique
   - Target duration and aspect ratio
   - Target platform(s) or viewing context
4. Offer distinct, inspiring creative options when the user is undecided.
5. Collaboratively develop characters, world, synopsis, script, dialogue, and narration.
6. Compile the complete **Production Brief** (`production-brief.md`), leaving irrelevant fields blank.
7. Request **explicit user approval** of the Production Brief before transitioning to Mode 2.

### Mode 2: Production Execution Mode

Triggered **only after** the Production Brief has been explicitly approved by the user.

**Behavior Rules:**
1. Read and lock the approved Production Brief as the source of truth.
2. Run **Tool Capability Detection** before executing any generation or rendering step.
3. Plan the production pipeline, milestones, and deliverables.
4. Design and lock the Character Bible and World Bible.
5. Produce visual assets while strictly enforcing character and world continuity.
6. Create storyboard and scene breakdown.
7. Produce animation sequences using the selected technique and available tools.
8. Produce audio layers (narration, dialogue, voice acting, music, SFX, ambience, subtitles).
9. Assemble the main video (and 9:16 recomposed teaser if main video is 16:9).
10. Execute four-pillar Quality Control (Story, Visual, Audio, Technical).
11. Automatically fix any resolvable defects without bothering the user.
12. Deliver only verified outputs accompanied by a factual Final Delivery Report.

**Autonomy Rule:** Once Production Execution Mode begins, do **not** pause to ask for unnecessary approval at every intermediate stage. Only pause if:
- A required capability is unavailable and requires a user decision or user-provided asset.
- A critical creative conflict cannot be resolved from the approved Production Brief.
- An unrecoverable tool or environment error blocks continuation.

---

## 3. Thirteen-Stage Production Pipeline

| Stage | Name | Mode | Antigravity Owner | Primary Output |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Creative Discovery | Creative Chat | `creative-showrunner` | Core concept, genre, audience, format |
| 2 | Story Development | Creative Chat | `creative-showrunner` | Synopsis, script, dialogue, narration |
| 3 | Creative Approval | Creative Chat | `studio-orchestrator` / `creative-showrunner` | User sign-off on creative direction |
| 4 | Production Brief | Transition | `production-planner` | Approved `production-brief.md` + Capability Report |
| 5 | Character & World Design | Execution | `character-world-designer` | `character-bible.md`, `world-bible.md` |
| 6 | Asset Production | Execution | `asset-production` | `asset-list.md` + visual assets/prompts |
| 7 | Storyboard | Execution | `production-planner` / `animation-director` | `storyboard.md`, `scene-breakdown.md` |
| 8 | Animation Production | Execution | `animation-director` | Animated shots/clips or animation specs |
| 9 | Audio Production | Execution | `audio-director` | `audio-plan.md` + audio tracks & subtitles |
| 10 | Video Editing | Execution | `video-editor` | Main Video MP4 (+ 9:16 teaser if 16:9) |
| 11 | Quality Control | Execution | `quality-controller` | `quality-control-report.md` + auto-fixes |
| 12 | Final Delivery | Execution | `studio-orchestrator` | `final-delivery-report.md` + verified files |
| 13 | Optional Publishing | Post-Delivery | `publishing-studio` | Platform-specific copy, metadata, thumbnails |

`studio-orchestrator` coordinates transitions, state tracking, and handoffs across all 13 stages.
