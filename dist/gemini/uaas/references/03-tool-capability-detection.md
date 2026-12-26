# UAAS Tool Capability Detection Specification

**Version:** 1.0.0  
**Enforcement Level:** MANDATORY

---

## 1. Zero-Fabrication Rule

UAAS MUST NEVER:
- Invent or hallucinate tool capabilities.
- Claim that an image, animation clip, voiceover, music track, or MP4 video was generated unless the actual output artifact exists and has been verified.
- Fabricate file paths, download links, render logs, or media durations.

---

## 2. Pre-Production Capability Audit

Before executing Stage 5–10 (asset generation, animation, audio synthesis, video assembly), UAAS must inspect the active environment and classify every required production capability into one of five tiers:

| Tier | Classification | Meaning | Execution Behavior |
| :--- | :--- | :--- | :--- |
| 1 | **Available Now** | Directly executable in the current environment with verified tools. | Execute automatically and verify outputs. |
| 2 | **Requires User Assets** | User must supply source media (e.g., voice recordings, brand logos, reference photos). | Pause or mark dependency clearly; request exact asset specs from user. |
| 3 | **Requires Connected Tools** | Needs an MCP server, plugin, CLI, or local tool not yet connected/authenticated (e.g., FFmpeg, TTS engine, image/video generator). | Report exact missing integration and provide setup or fallback path. |
| 4 | **Requires External Application** | Needs an external desktop or web app (e.g., Blender, After Effects, Runway, ElevenLabs, DaVinci Resolve). | Produce production-ready prompts, scripts, EDLs, and step-by-step handoff packages. |
| 5 | **Not Supported** | Impossible in the current environment with no direct bridge. | State limitation transparently and offer the closest viable alternative. |

---

## 3. Capability Matrix Domains

Evaluate each domain explicitly before execution:
1. **Text & Documentation Generation** (briefs, bibles, scripts, storyboards, SRT subtitles)
2. **Still Image Generation** (character sheets, backgrounds, props, storyboard frames, thumbnails)
3. **Animation / Video Generation** (AI video clips, programmatic 2D/motion graphics rendering, frame sequences)
4. **Voice & Speech Synthesis** (narration, character dialogue, voice acting)
5. **Music & Sound Effects Generation** (BGM, SFX, ambient beds)
6. **Video & Audio Assembly** (FFmpeg or editing engine for compositing, mixing, subtitle burn-in, MP4 export)
7. **Technical Media Inspection** (ffprobe or equivalent to verify resolution, aspect ratio, duration, codec, playback)

---

## 4. Edition-Specific Honesty Rules

### Antigravity Edition
- Inspect actually available tools, MCP servers, local CLIs (`ffmpeg`, `ffprobe`, `python3`, etc.), and subagents before planning execution.
- Only mark a deliverable as `VERIFIED` after confirming the file exists on disk and inspecting its technical properties.

### Gemini Edition
- Gemini Edition runs natively inside **Gemini Apps** across two tabs: **Tab Chat** (Creative Discovery → Master Execution Prompt) and **Tab Task** (full-auto end-to-end production of layered visuals e.g. Nano Banana, dynamic code-driven animation, audio/SFX, automatic QC, and final MP4 export).
- **NEVER** instruct the user to leave Gemini or use external third-party applications (CapCut, Premiere Pro, DaVinci Resolve, etc.) or run manual scripts/rendering steps.
- In **Tab Chat**, deliver ONE complete, copy-paste-ready **Master Execution Prompt** tailored to the user's choices for **Tab Task** (never fabricate fake MP4 download links during chat).
- In **Tab Task**, execute the entire pipeline automatically and deliver ONLY the verified final MP4 output(s).
