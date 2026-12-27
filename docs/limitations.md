# Known Limitations & Tool Honesty

Universal AI Animation Studio (UAAS) is designed around strict engineering honesty. Understanding its boundaries ensures predictable, trustworthy results in both **Antigravity Edition** and **Gemini Edition**.

---

## 1. Environment-Dependent Media Generation

UAAS is a studio orchestration and production framework, not a bundled video-rendering engine or TTS model by itself:
- **Final MP4 Rendering** requires a verified video encoder/editor in the active environment (such as `ffmpeg` or a connected video tool). Without one, UAAS produces a verified pre-production and Edit Decision List (EDL) handoff package instead of claiming an MP4 exists.
- **AI Image & Video Generation** depends on what image/video generation tools are active in Antigravity (e.g., subagents, MCP servers, plugins) or enabled in the user's Gemini Apps plan.
- **Voice Acting, Music & SFX** depend on available TTS/audio tools or user-supplied audio assets. When unavailable, UAAS delivers voice direction scripts, music/SFX cue sheets, and synchronized `.srt` subtitles.

---

## 2. Gemini Edition Constraints

Because `dist/gemini/uaas/` is a pure Markdown Skill with **zero executable scripts**:
- It runs natively inside **Gemini Apps** (**Tab Chat** for discovery & Master Execution Prompt generation → **Tab Task** for automated production using Gemini's built-in capabilities).
- It cannot run local host shell commands (`ffmpeg`, `ffprobe`, Blender, or local filesystem scripts) outside Gemini Apps' own runtime environment.
- Technical QC checks that require binary stream inspection depend on what Gemini Tab Task can inspect natively; if a capability is unavailable in the user's Gemini tier, UAAS reports it honestly rather than fabricating results.
- For full local control over FFmpeg, `ffprobe`, Blender EEVEE, and local filesystems, use **Antigravity Edition** (`.agents/skills/`) or the **UAAS MCP Server** (`uaas-mcp`).

---

## 3. Visual Consistency Limits in Generative Models

While UAAS enforces **Character Bibles**, **World Bibles**, and verbatim **Canonical Visual Anchor Prompts**, underlying generative image/video models can still introduce subtle visual drift across long multi-shot sequences.
- **Mitigation:** Always generate canonical turnaround/reference sheets first, condition image-to-video shots on locked keyframes, and review every shot during Stage 11 (`quality-controller`).

---

## 4. Zero-Fabrication Guarantee

Regardless of environment limitations, UAAS will **never**:
- Claim a video, image, or audio file was generated when it was not.
- Fabricate local file paths, cloud URLs, or `VERIFIED` statuses.
- Hide missing capabilities from the user.
