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

**Autonomy & Execution Mode Choice (Full-Auto vs. Interactive Checkpoint Review):**
Always let the user choose between two execution styles before Tab Task runs:
- **Mode A — `Full-Auto` (Default for quick short videos):** Run end-to-end without intermediate pauses; only pause if a critical capability or unrecoverable error blocks continuation.
- **Mode B — `Interactive Checkpoint Review` (Recommended for creators who prefer reviewing assets before render — saves tokens & prevents wasted full re-renders):**
  1. **Checkpoint 1 — Visual Asset Review (`[G1]..[Gn]` → STOP & WAIT):** Generate numbered visual assets/sheets (`[G1] Character Sheet`, `[G2] Location`, `[G3] Scene 1`, etc.), display them, and **STOP** with a director menu:
     - `LANJUT` → Lock all approved visuals & proceed to Checkpoint 2 (Voice Over).
     - `REVISI [G2]: <detail>` → Regenerate `G2` with requested changes, **delete/discard the rejected old `G2` file from the workspace & render manifest**, and re-show for approval.
     - **Smart Cascade Propagation (Character & Location Auto-Sync):** Whenever the user revises a character's look (hair, outfit, accessories, face) OR a recurring location/setting (lighting, weather, decor) in **even 1 asset** (e.g., `REVISI [G1]`), **automatically scan ALL other assets (`[G1]..[Gn]`) sharing that same character or location**, update the Master Reference (`ref_char_*` / `ref_loc_*`) FIRST, cascade-regenerate every affected asset automatically, discard all superseded files from the workspace, and report which asset IDs were auto-synced (zero manual hunting by the user!).
     - `TAMBAH [Scene X]: <detail>` → Generate an additional shot/asset where scenes feel missing.
     - `HAPUS [G4]` → Permanently remove `G4` from the workspace & render manifest so it is never rendered.
  2. **Checkpoint 2 — Voice Over Review (`[V1]..[Vn]` → STOP & WAIT):** Generate numbered voice tracks (`[V1]..[Vn]`), display for review, and **STOP** (`LANJUT` / `REVISI [V2]: <emotion/line>` — discarding rejected audio files from workspace).
  3. **Checkpoint 3 — Final MP4 Assembly & QC (`[100%]`):** Render ONLY the user-approved assets & audio into the final verified MP4. *(Honest note: deleting rejected files clears them from the VM workspace & render manifest; earlier chat history bubbles in Gemini UI cannot be erased by the AI.)*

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

---

## 4. Adaptive 27-Step Production Granularity & Workflow Tiers (Spec 81)

Inside the 13 Macro-Stages above, `production-planner` and `studio-orchestrator` apply [81-adaptive-27-step-production-workflow-engine.md](./81-adaptive-27-step-production-workflow-engine.md) to right-size execution across **3 Adaptive Workflow Tiers** and **11 Production Types** (Cinematic Short Film, Japanese Anime, 2D Edu, 3D Storytelling, Documentary, Educational Video, Explainer, YouTube, Instagram Reels, TikTok, YouTube Shorts):
- **Tier A — Fast / Lean (`15–90s` Reels/TikTok/Shorts/Simple Explainers):** Collapses heavy cinema steps (no standalone Animatic or Style Bible doc) while preserving Audio-First Master Clock and 2-Stage QC.
- **Tier B — Standard (`1–5 min` YouTube, 2D Edu, Explainer, Documentary):** Runs full structured pre-production, Style Frame, Shot List, Audio-First timing, and 2-Stage QC.
- **Tier C — Full Cinema / Anime / 3D (`3–60m+` Short Film, Anime, 3D Storytelling, Mini-Series):** Activates all 26 core steps (including Style Bible, Audio-First Animatic timing check, Cinematography Planning, dedicated 10-Point Continuity Review, and Multi-Reel Mastering) + optional Step 27 Distribution Prep.
