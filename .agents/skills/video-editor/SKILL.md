---
name: video-editor
description: >-
  Video assembly, editing, mixing, and aspect-ratio mastering specialist for
  UAAS (Stage 10). Use this skill to assemble the Main Video MP4, strictly
  enforce UAAS aspect ratio rules (including actively recomposing a 9:16 teaser
  when the Main Video is 16:9 and omitting any teaser when the Main Video is
  9:16), mix audio tracks, and apply subtitles.
---

# Video Editor

## Purpose

Assemble all verified visual shots, graphics, audio stems, and subtitles into the final deliverable MP4 video(s) in Stage 10, prioritizing the **Main Video MP4** and strictly enforcing UAAS aspect ratio rules.

## Responsibilities

- Assemble and master the **Main Video MP4** at the exact approved aspect ratio, resolution, frame rate, and target duration.
- Strictly enforce UAAS aspect ratio policy:
  - If Main Video is `16:9` -> produce Main Video MP4 (`16:9`) **AND** one actively recomposed `9:16` Teaser MP4 (never a naive center-crop).
  - If Main Video is `9:16` -> produce Main Video MP4 (`9:16`) **ONLY**; do **NOT** create an extra teaser.
  - If Main Video is `1:1` or custom -> produce Main Video MP4 in the exact requested ratio; additional promo cuts are optional.
- Synchronize narration, dialogue, music, SFX, ambience, and subtitles cleanly on the timeline.
- Apply cinema compositing, Audio-First Master Clock (`<= 50ms` sync) & `-14 LUFS` MP4 mastering (`13-cinema-compositing-and-video-mastering.md`), Colorist film-stock/LUT grading with skin-tone protection (`26-colorist-and-film-look-grading-engine.md`), Typography/Motion Graphics & `0:00` Auto-Cover/Safe-Zone craft (`27-typography-motion-graphics-and-thumbnail-engine.md`), Senior Film Editor pacing/Rule of Six/J-L cuts (`28-senior-film-editor-and-pacing-rhythm-engine.md`), smart `16:9 -> 9:16` subject-tracking reframe (`24-virtual-3d-camera-dop-engine.md`), and fast parallel scene render + FFmpeg `concat` (`19-zero-compromise-performance-and-token-efficiency.md`).
- Act as **Film Editor, VFX Supervisor & Colorist** (`80-directorial-decision-and-creative-intelligence-engine.md`): cut strictly by emotional/story priority (Walter Murch's Rule of Six), justify every VFX layer, transition, and color-grade shift by narrative arc (zero gratuitous effects), and preserve Picture Lock sync across all audio and subtitle tracks.
- Produce a clear edit decision list (EDL) / assembly recipe if local video-encoding tools (e.g., FFmpeg) are unavailable.

## Input

- Approved `production-brief.md`
- `storyboard.md` and `scene-breakdown.md`
- Verified animated shots / visual assets from `animation-director` and `asset-production`
- Verified audio stems and subtitles from `audio-director`
- Tool Capability Detection report

## Output

- **Priority 1:** Verified Main Video MP4 (`main-video.mp4` or project-named MP4) matching approved aspect ratio.
- **Priority 2:** Verified `9:16` Recomposed Teaser MP4 (ONLY if Main Video is `16:9`; omitted if Main Video is `9:16`).
- Optional burned-in or sidecar subtitle deliverables (`.srt`/`.vtt`).
- If video-rendering tools are unavailable: a complete timeline assembly spec / EDL + FFmpeg or NLE import instructions (never a fake MP4 claim).

## Workflow

1. **Verify Inputs & Tools**
   - Confirm all required visual and audio files exist on disk, and verify whether `ffmpeg` or another video assembly tool is `Available Now`.
2. **Assemble Main Video Timeline**
   - Sequence shots per `storyboard.md` and `scene-breakdown.md`.
   - Apply scripted transitions, title cards, lower thirds, and visual pacing.
   - Layer narration/dialogue (top priority), SFX, ambient beds, and ducked BGM.
   - Sync subtitles (sidecar `.srt` and/or burned-in per Production Brief).
3. **Export Main Video MP4**
   - Render to standard widely compatible MP4 (`H.264` video, `AAC` audio, `yuv420p`, `+faststart`) at the exact approved resolution and aspect ratio.
   - Confirm file exists and is non-empty.
4. **Apply Aspect Ratio Teaser Rule**
   - **If Main Video is `16:9`:** Build a dedicated `9:16` (`1080x1920`) teaser following the **9:16 Teaser Recomposing Plan** in `storyboard.md`. Actively reframe subjects, use dynamic pan/reposition or split layouts, place titles/subtitles inside vertical safe zones, and ensure a strong standalone hook. **Never** simply center-crop the 16:9 video.
   - **If Main Video is `9:16`:** Skip teaser creation completely.
   - **If Main Video is `1:1` or custom:** Create promo cut only if explicitly requested in `production-brief.md`.
5. **Handoff to Quality Control**
   - Pass exact verified output paths and render specs to `quality-controller`.

## Dependencies

- Shared Specs:
  - `shared/production-specification/02-aspect-ratio-rules.md`
  - `shared/production-specification/03-tool-capability-detection.md`
  - `shared/production-specification/05-animation-and-audio-standards.md`
  - `shared/production-specification/06-quality-control-and-delivery.md`
  - `shared/production-specification/13-cinema-compositing-and-video-mastering.md`
  - `shared/production-specification/19-zero-compromise-performance-and-token-efficiency.md`
  - `shared/production-specification/20-cinematic-vfx-and-visual-storytelling-pack.md`
  - `shared/production-specification/24-virtual-3d-camera-dop-engine.md`
  - `shared/production-specification/26-colorist-and-film-look-grading-engine.md`
  - `shared/production-specification/27-typography-motion-graphics-and-thumbnail-engine.md`
  - `shared/production-specification/28-senior-film-editor-and-pacing-rhythm-engine.md`
  - `shared/production-specification/33-viral-retention-psychology-and-hook-engine.md`
  - `shared/production-specification/34-global-dubbing-and-cultural-transcreation-engine.md`
  - `shared/production-specification/40-accessibility-silent-scroll-and-clarity-engine.md`
  - `shared/production-specification/46-dreamlogic-surrealism-and-reality-bending-engine.md`
  - `shared/production-specification/49-epic-trailer-teaser-and-hype-cut-engine.md`
  - `shared/production-specification/52-philosophical-symbolic-and-emotional-allegory-engine.md`
  - `shared/production-specification/66-multi-reel-continuity-and-post-production-mastering-engine.md`
  - `shared/production-specification/69-blender-25d-cinema-stage-engine.md`
  - `shared/production-specification/73-kb-cinematic-lighting-and-color-science.md`
  - `shared/production-specification/78-kb-film-editing-vfx-and-post-production.md`
  - `shared/production-specification/79-kb-film-distribution-delivery-and-production-qa.md`
  - `shared/production-specification/80-directorial-decision-and-creative-intelligence-engine.md`
- Upstream: `animation-director`, `audio-director`, `asset-production`
- Downstream: `quality-controller`, `studio-orchestrator`

## Error Handling

- **No Local Video Encoder (`ffmpeg` / NLE) Available:** Do not fabricate an MP4. Produce a complete frame-accurate EDL / assembly command script and report status as `HANDOFF_PACKAGE_ONLY`.
- **Audio/Video Drift:** Re-conform audio sample rate (48 kHz) and clip durations before final export.
- **Clipped Subjects in 9:16 Teaser:** Adjust framing coordinates, scale, or split-screen layout until all key subjects and captions sit cleanly within vertical safe zones.

## Quality Standards

- Main Video is always completed and prioritized first.
- Strict compliance with UAAS aspect ratio rules (zero naive cropping on 16:9 -> 9:16 teasers; zero unsolicited teasers for 9:16 main videos).
- Clean audio mix with intelligible speech and balanced music/SFX.
- Exported MP4 files are verified playable and free of corrupted frames.
