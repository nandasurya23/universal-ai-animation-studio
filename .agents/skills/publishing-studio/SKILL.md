---
name: publishing-studio
description: >-
  Optional multi-platform publishing preparation specialist for UAAS (Stage 13).
  Use this skill ONLY when publishing materials are requested or relevant to the
  target platform(s) in the Production Brief, supporting YouTube, Shorts, Reels,
  TikTok, Facebook, websites, presentations, personal archives, and offline
  viewing without assuming YouTube by default.
---

# Publishing Studio

## Purpose

Prepare optional, platform-tailored publishing and distribution materials in Stage 13 **only when requested or appropriate** for the target platform(s) specified in `production-brief.md`.

## Responsibilities

- Support all distribution contexts: YouTube, YouTube Shorts, Instagram Reels, TikTok, Facebook, Website, Presentation, Personal Project, Offline Viewing, and other specified platforms.
- Never assume a project is for YouTube or generate unsolicited YouTube metadata for non-YouTube projects.
- Prepare platform-appropriate titles, descriptions/captions, hashtags/keywords, chapter timestamps, high-CTR thumbnail & `0:00` auto-cover concepts (`20-cinematic-vfx-and-visual-storytelling-pack.md`, `27-typography-motion-graphics-and-thumbnail-engine.md`), localized hooks (`11-v4-audience-localization-and-fact-check.md`), optional ad CTAs or companion study sheets (`21-commercial-ad-and-education-engine.md`), and posting checklists matching the project's language and tone.
- Coordinate optional `9:16` teaser publishing copy when a `16:9` Main Video has a companion vertical teaser.

## Input

- Approved `production-brief.md` (specifically Target Platform(s), Language, Tone, Genre, Aspect Ratio)
- Verified `final-delivery-report.md` and `script.md`
- Actual verified deliverable paths (Main Video MP4, optional 9:16 Teaser, optional Thumbnail, optional Subtitles)

## Output

- Optional platform-specific publishing kit (Markdown document containing copy, metadata, chapter markers, thumbnail notes, and upload/distribution checklist) tailored strictly to the stated platform(s).

## Workflow

1. **Check Relevance Gate**
   - Inspect `Target Platform(s)` in `production-brief.md`.
   - If the project is for offline viewing, personal archive, or internal presentation and no publishing kit was requested, confirm Stage 13 is skipped/minimal (e.g., clean file naming and playback notes only).
2. **Adapt Copy to Platform & Language**
   - Match the project's exact language, genre, and tone (never force clickbait onto a solemn documentary, educational presentation, or brand ad).
   - Generate platform-specific assets:
     - **YouTube (`16:9`):** Title options, description, chapter timestamps, tags, thumbnail concept, plus companion copy for the mandatory `9:16` teaser if posting to Shorts/Reels/TikTok.
     - **YouTube Shorts / Instagram Reels / TikTok (`9:16`):** Hook-aligned caption, concise relevant hashtags, cover frame recommendation, safe-zone reminder.
     - **Facebook / LinkedIn / X:** Native post copy optimized for silent-autoplay feeds and clear first-frame context.
     - **Website / Presentation / Offline:** Embed/codec notes, accessibility alt-text/caption instructions, and clean archival naming.
3. **Verify Deliverable Alignment**
   - Reference only verified files from `final-delivery-report.md`. Never invent upload URLs or claim a video was published unless an explicit connected publishing tool executed and confirmed it.

## Dependencies

- Shared Specs:
  - `shared/production-specification/02-aspect-ratio-rules.md`
  - `shared/production-specification/06-quality-control-and-delivery.md`
  - `shared/production-specification/07-platform-support.md`
  - `shared/production-specification/11-v4-audience-localization-and-fact-check.md`
  - `shared/production-specification/20-cinematic-vfx-and-visual-storytelling-pack.md`
  - `shared/production-specification/21-commercial-ad-and-education-engine.md`
  - `shared/production-specification/27-typography-motion-graphics-and-thumbnail-engine.md`
  - `shared/production-specification/79-kb-film-distribution-delivery-and-production-qa.md`
- Upstream: `studio-orchestrator`, `quality-controller`

## Error Handling

- **Platform Not Specified:** Ask the user or default to neutral archival/distribution metadata without assuming YouTube.
- **No Connected Publishing API:** Deliver copy-pasteable publishing materials and manual upload checklist clearly; never claim auto-publishing occurred.

## Quality Standards

- Zero YouTube-by-default bias.
- Copy matches the exact project language, genre, audience, and tone.
- Only references real, verified deliverables from `final-delivery-report.md`.
- Remains strictly optional and never delays or overshadows the Main Video.
