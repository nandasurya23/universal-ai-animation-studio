# UAAS Production Workflow Guide

This document details the two operating modes and the complete 13-stage animation pipeline shared by both **Antigravity Edition** and **Gemini Edition**.

---

## 1. Two-Mode Execution Model

### Mode 1: Creative Chat Mode (Stages 1–3)
- **Goal:** Explore and lock the creative vision collaboratively.
- **Interaction Style:** Conversational, one question at a time, offering creative choices when helpful.
- **Exit Gate:** User explicitly approves `production-brief.md`.

### Mode 2: Production Execution Mode (Stages 4–12)
- **Goal:** Execute pre-production, asset creation, animation, audio, editing, quality control, and verified delivery autonomously.
- **Interaction Style:** Continuous execution without unnecessary intermediate approval pauses. Pauses only for missing user assets, unresolvable conflicts, or capability blockers.
- **Exit Gate:** Verified `final-delivery-report.md` backed by `quality-control-report.md`.

---

## 2. Stage-by-Stage Pipeline

| Stage | Name | Key Activities | Artifacts Produced |
| :--- | :--- | :--- | :--- |
| **1** | **Creative Discovery** | Clarify genre, theme, story, audience, language, tone, visual style, technique, duration, aspect ratio, platform (1 question at a time) | Discovery notes |
| **2** | **Story Development** | Develop concept, characters, world premise, synopsis, script, dialogue, narration | `script.md` |
| **3** | **Creative Approval** | Review creative alignment and confirm readiness for Production Brief | Creative sign-off |
| **4** | **Production Brief** | Compile all relevant fields (up to 26); run Tool Capability Detection; obtain explicit user approval | `production-brief.md` |
| **5** | **Character & World Design** | Lock 10 character attributes + recurring locations, lighting, props, soundscapes, and Canonical Visual Anchor Prompts | `character-bible.md`, `world-bible.md` |
| **6** | **Asset Production** | Inventory and generate (or prompt-pack) character sheets, backgrounds, props, graphics, optional thumbnails | `asset-list.md` + visual assets |
| **7** | **Storyboard** | Break script into timed scenes and numbered shots; add 9:16 Teaser Recomposing Plan if Main Video is `16:9` | `scene-breakdown.md`, `storyboard.md` |
| **8** | **Animation Production** | Produce animated clips or motion sequences using approved technique & available tools | Animated shots / motion specs |
| **9** | **Audio Production** | Produce/plan narration, dialogue, voice acting, BGM, SFX, ambience, and time-coded subtitles | `audio-plan.md`, audio stems, `.srt`/`.vtt` |
| **10** | **Video Editing** | Assemble Main Video MP4 (Priority 1) + recomposed `9:16` teaser if `16:9` main (no teaser if `9:16` main) | Main Video MP4 (+ optional 9:16 Teaser) |
| **11** | **Quality Control** | Audit Story, Visual, Audio, Technical pillars; run auto-fix loop on fixable defects | `quality-control-report.md` |
| **12** | **Final Delivery** | Verify real file existence and deliver prioritized outputs with truthful status report | `final-delivery-report.md` |
| **13** | **Optional Publishing** | Only if requested: generate platform-specific metadata, copy, thumbnail notes, and upload checklist | Publishing kit (optional) |

---

## 3. Aspect Ratio Rules Summary

- **Main Video = `16:9`:** Produce Main Video MP4 (`16:9`) **+** 1 actively recomposed `9:16` Teaser MP4 (no naive center-crop).
- **Main Video = `9:16`:** Produce Main Video MP4 (`9:16`) **only**. Do **not** generate an extra teaser.
- **Main Video = `1:1` or Custom:** Produce Main Video MP4 in the exact requested ratio. Extra promo cuts are optional.

---

## 4. Adaptive Workflow Tiers (27-Step Granularity — Spec 81)

Not every video needs full feature-film overhead. In Stage 4, UAAS automatically selects one of three tiers from [81-adaptive-27-step-production-workflow-engine.md](../shared/production-specification/81-adaptive-27-step-production-workflow-engine.md) tailored to the project's duration, platform, and verified tool capabilities:

| Tier | Best For | Workflow Behavior |
| :--- | :--- | :--- |
| **Tier A — Fast / Lean** | `15–90s` Instagram Reels, TikTok, YouTube Shorts, simple Explainers | Merges Style Bible & skips standalone Animatic; runs fast Audio-First Master Clock → Assets → Motion → 2-Stage QC → Verified MP4. |
| **Tier B — Standard** | `1–5 min` YouTube, 2D Edu, Video Edukasi, Explainer, Documentary | Runs structured Screenplay, Fact-Check (if factual), Style Frame, Shot List, Audio-First Master Clock, 4-Layer Mix, 2-Stage QC, and `9:16` teaser (if `16:9`). |
| **Tier C — Full Cinema / Anime / 3D** | `3–60m+` Cinematic Short Film, Japanese Anime, 3D Storytelling, Mini-Series | Activates the complete 27-step pipeline (including Style Bible/Color Script, Audio-First Animatic preview, Cinematography Planning, 10-Point Continuity Review, and Multi-Reel Mastering). |
