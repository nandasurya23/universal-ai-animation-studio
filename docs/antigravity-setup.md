# Antigravity Setup Guide

This guide covers installing, verifying, and running **UAAS — Antigravity Edition** (`.agents/skills/`).

---

## 1. Automatic Skill Discovery

Antigravity automatically discovers workspace Skills located in `.agents/skills/*/SKILL.md`.

When you open the UAAS repository root as your Antigravity workspace, all 10 modular Skills become available immediately:
1. `studio-orchestrator`
2. `creative-showrunner`
3. `production-planner`
4. `character-world-designer`
5. `asset-production`
6. `animation-director`
7. `audio-director`
8. `video-editor`
9. `quality-controller`
10. `publishing-studio`

No extra JSON registration is required unless you move the skills to a non-standard directory.

---

## 2. Optional Local Media Tools (Recommended for Full Execution)

Antigravity Edition adapts automatically to whatever tools exist in your environment via **Tool Capability Detection**. To unlock end-to-end local video assembly and technical verification, consider having these optional tools available:

- **FFmpeg & FFprobe (`ffmpeg`, `ffprobe`):** Enables `video-editor` to assemble MP4 files, mix audio tracks, burn in subtitles, and recompose `9:16` teasers, and enables `quality-controller` to verify resolution, aspect ratio, duration, and codecs.
- **Image / Video / Audio Generators (Built-in Subagents, MCP Servers, or Plugins):** Enables `asset-production`, `animation-director`, and `audio-director` to generate real media files on disk.

If any tool is absent, UAAS will **not** fail silently or fabricate outputs — it will classify the tool accurately and produce verified documentation, prompts, scripts, and handoff packages.

---

## 3. Starting Your First Project in Antigravity

1. Open the UAAS workspace in Antigravity.
2. Start a conversation describing your animation idea in any language. Example prompts:
   - *"Start a new UAAS project with studio-orchestrator: a 90-second 2D animated mystery thriller in 16:9."*
   - *"Use studio-orchestrator to create a 45-second vertical 9:16 motion graphics explainer in Indonesian for Instagram Reels."*
   - *"Help me develop a 3-minute stop-motion style short film for an offline festival screening."*
3. Answer `creative-showrunner`'s questions one at a time until the **Production Brief** is ready.
4. Reply with explicit approval (e.g., *"Approved, proceed to production"*).
5. `studio-orchestrator` will coordinate Stages 5–12 automatically and present the verified **Final Delivery Report**.

---

## 4. Validating Your Setup

Run the validation script from the repository root:

```bash
python3 validation/validate_uaas.py
```

All checks should report `PASS`.
