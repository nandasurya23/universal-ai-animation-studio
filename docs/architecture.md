# UAAS Architecture

## 1. Design Philosophy

Universal AI Animation Studio (UAAS) separates **studio production logic** from **runtime packaging**. Both editions — **Antigravity Edition** and **Gemini Edition** — consume the exact same production specifications and templates so that creative quality, continuity rules, aspect ratio enforcement, and tool honesty are identical regardless of where UAAS runs.

```text
                ┌──────────────────────────────────────────┐
                │   shared/ (Single Source of Truth)       │
                │   - production-specification/ (81 specs) │
                │   - templates/ (11 canonical templates)  │
                └──────────────────┬───────────────────────┘
                                   │
            ┌──────────────────────┴──────────────────────┐
            ▼                                             ▼
┌───────────────────────────────┐     ┌──────────────────────────────────────┐
│  Antigravity Edition & MCP    │     │  Gemini Edition                      │
│  .agents/skills/ (10 Skills)  │     │  dist/gemini/uaas/                   │
│  mcp-server/ (10 MCP Tools)   │     │  - 1 self-contained Markdown Skill   │
│  - Modular specialist agents  │     │  - Synchronized references/ (82)     │
│  - Orchestrated by            │     │  - Synchronized templates/ (11)      │
│    studio-orchestrator        │     │  - Zero executable scripts           │
│  - Local FFmpeg/Blender/TTS   │     │                                      │
└───────────────────────────────┘     └──────────────────────────────────────┘
```

---

## 2. Antigravity Edition Architecture (10 Modular Skills)

| # | Skill Name | Stage(s) | Core Responsibility |
| :--- | :--- | :--- | :--- |
| 1 | `studio-orchestrator` | All (1–13) | Mode switching, approval gate, capability audit, orchestration, Final Delivery |
| 2 | `creative-showrunner` | 1–3 | Creative Chat Mode discovery (one question at a time), story & script development |
| 3 | `production-planner` | 4, 7 | Production Brief compilation, Tool Capability Detection, Scene Breakdown & timing |
| 4 | `character-world-designer` | 5 | Character Bible (10 attributes), World Bible, Canonical Visual Anchor Prompts |
| 5 | `asset-production` | 6 | Asset List, reference sheets, backgrounds, props, graphics, optional thumbnails |
| 6 | `animation-director` | 7–8 | Shot-by-shot Storyboard (incl. 9:16 teaser plan) & animation production |
| 7 | `audio-director` | 9 | Audio Plan, narration, dialogue, voice acting, music, SFX, ambience, subtitles |
| 8 | `video-editor` | 10 | Main Video MP4 assembly, 9:16 recomposed teaser (if 16:9), audio mix, subtitles |
| 9 | `quality-controller` | 11 | 4-pillar QC (Story, Visual, Audio, Technical), auto-fix loop, QC Report |
| 10 | `publishing-studio` | 13 | Optional platform-tailored publishing kit (zero YouTube default bias) |

---

## 3. Gemini Edition Architecture (Single Standalone Skill)

`dist/gemini/uaas/` collapses the 10-role studio into a single portable Markdown Skill package:
- `SKILL.md`: Unified studio instructions, operating modes, mandatory rules, and stage router.
- `references/`: Complete synchronized copy of all 81 shared specifications (71 core engines + 8 modular Knowledge Base specs + Directorial Decision & Adaptive 27-Step Workflow Engines) plus `gemini-capability-guide.md`.
- `templates/`: Complete synchronized copy of all 11 shared templates.
- **Zero executable scripts** and **zero Antigravity runtime dependencies**.

---

## 4. Invariant System Rules

1. **Single Approval Gate:** Interactive brainstorming in Mode 1 → explicit Production Brief approval → continuous execution in Mode 2.
2. **Aspect Ratio Enforcement:** `16:9` always yields Main Video + recomposed `9:16` teaser; `9:16` yields Main Video only (no teaser); `1:1`/custom yields Main Video + optional promo.
3. **Continuity Lock:** Character Bible and World Bible anchor every visual and audio decision.
4. **Tool Honesty:** 5-tier capability detection before execution; zero fabricated media or paths.
5. **Main Video Priority:** Main Video MP4 always takes precedence over secondary or optional deliverables.
