# Gemini Apps Capability Honesty Guide

This reference ensures UAAS Gemini Edition always separates **workflow instructions** from **actual generation capabilities** available in the user's current Gemini session.

---

## 1. What Gemini Can Reliably Do Natively (`Available Now`)

In every Gemini Apps session, UAAS can natively produce and verify:
- Creative brainstorming, concept development, and one-question-at-a-time discovery
- Complete scripts, dialogue, narration, and multi-language adaptations
- All 10 structured UAAS Markdown documents (Production Brief, Character Bible, World Bible, Script, Storyboard, Scene Breakdown, Asset List, Audio Plan, Quality Control Report, Final Delivery Report)
- Canonical visual anchor prompts for consistent character and environment generation
- Shot-by-shot camera, animation, and 9:16 teaser recomposing instructions
- Time-coded `.srt` / `.vtt` subtitle text blocks
- Edit Decision Lists (EDLs), timing sheets, and external tool handoff guides
- Optional platform-specific publishing copy and checklists

---

## 2. Capabilities That Depend on the User's Gemini Plan / Session

Check before promising execution:
- **Still Image Generation:** Only mark `Available Now` if the active Gemini session supports native image generation and actually returns the generated image. Otherwise classify as `Requires External Application` and provide locked prompts.
- **Short AI Video Generation:** Only mark `Available Now` if the active Gemini session has native video generation enabled and actually returns the rendered clip. Otherwise classify as `Requires External Application` and provide shot-by-shot image-to-video / text-to-video prompts.

---

## 3. Capabilities That Typically Require External Applications

Unless explicitly supported by a connected tool in the user's Gemini environment, classify these transparently as `Requires External Application` (or `Requires User Assets`):
- Multi-character voice acting, custom TTS audio stems, or recorded human narration
- Multi-track background music (BGM), SFX, and ambient sound mixing
- Timeline video editing, audio-video synchronization, subtitle burn-in, and final MP4 encoding (e.g., CapCut, DaVinci Resolve, Premiere Pro, After Effects, Blender, or FFmpeg)
- Automated binary media inspection (`ffprobe` resolution/codec/playback checks)

---

## 4. Honest Delivery Protocol in Gemini Apps

When final MP4 rendering or audio mixing cannot be executed inside Gemini Apps:
1. State the exact capability tier clearly in Stage 4 and Stage 12.
2. Deliver the complete, verified **Production Package** (Brief, Bibles, Script, Storyboard, Scene Breakdown, Asset Prompts/Images, Audio Plan, SRT Subtitles, EDL/Assembly Guide, and Story/Prompt QC Report).
3. Mark Main Video MP4 and 9:16 Teaser MP4 honestly as `HANDOFF_PACKAGE_ONLY` or `NOT_PRODUCED` in `Final Delivery Report` — **never** as `VERIFIED` and **never** with fabricated download links.
