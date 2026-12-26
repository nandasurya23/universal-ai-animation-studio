# Universal AI Animation Studio (UAAS)

**Universal AI Animation Studio (UAAS)** is an AI-driven animation studio framework that turns any idea into a structured, high-continuity animated video production — across **all genres, themes, audiences, languages, visual styles, animation techniques, durations, aspect ratios, and publishing platforms**.

UAAS ships in **two synchronized editions** powered by the exact same shared production specification and templates:

1. **Antigravity Edition** (`.agents/skills/`): 10 modular specialist Skills orchestrated by `studio-orchestrator`.
2. **Gemini Edition** (`dist/gemini/uaas/`): 1 self-contained, script-free Markdown Skill designed for direct import into **Gemini Apps** on supported devices.

---

## Core Capabilities

- **Truly Universal:** Supports education, comedy, drama, fantasy, sci-fi, horror, documentary, history, adventure, advertising, storytelling, and any other genre in any language. Zero bias toward YouTube, kids, comedy, or IT.
- **Two Operating Modes:**
  - **Creative Chat Mode:** Asks clarifying questions one at a time, explores creative options, develops characters, world, and script, compiles the **Production Brief**, and waits for explicit user approval.
  - **Production Execution Mode:** Runs Stages 5–12 continuously after approval without unnecessary interruptions, enforcing tool honesty, continuity, and Quality Control.
- **13-Stage Production Pipeline:** Creative Discovery → Story Development → Creative Approval → Production Brief → Character & World Design → Asset Production → Storyboard → Animation Production → Audio Production → Video Editing → Quality Control → Final Delivery → Optional Publishing.
- **Strict Aspect Ratio Policy:**
  - `16:9` Main Video → Main Video MP4 (`16:9`) **+ 1 actively recomposed `9:16` Teaser MP4** (never a naive crop).
  - `9:16` Main Video → Main Video MP4 (`9:16`) **only** (no extra teaser).
  - `1:1` or Custom → Main Video MP4 in requested ratio (extra promo optional).
- **Character & World Continuity Lock:** Character Bible (10 mandatory attributes) + World Bible + Canonical Visual Anchor Prompts.
- **8 Animation Techniques & 7 Audio Layers:** 2D, 3D, Motion Graphics, Stop Motion, Whiteboard, Cutout, AI-Generated Video, Mixed Media; plus Narration, Dialogue, Voice Acting, Music, SFX, Ambient Sound, and Subtitles.
- **Tool Capability Detection & Zero Fabrication:** Classifies tools into 5 tiers before execution and never fabricates media files, links, or verification statuses.
- **4-Pillar Quality Control:** Story, Visual, Audio, and Technical audits with an automatic fix loop.

---

## Repository Structure

```text
UAAS/
├── .agents/
│   └── skills/                           # Antigravity Edition (10 modular Skills)
│       ├── studio-orchestrator/
│       ├── creative-showrunner/
│       ├── production-planner/
│       ├── character-world-designer/
│       ├── asset-production/
│       ├── animation-director/
│       ├── audio-director/
│       ├── video-editor/
│       ├── quality-controller/
│       └── publishing-studio/
├── dist/
│   └── gemini/
│       └── uaas/                         # Gemini Edition (1 standalone Skill, no scripts)
│           ├── SKILL.md
│           ├── references/
│           └── templates/
├── shared/
│   ├── production-specification/         # Single source of truth for studio rules
│   └── templates/                        # 10 canonical production templates
├── docs/                                 # Architecture, setup, workflow, compatibility, limitations
├── validation/                           # Automated repository validator & report
├── README.md
├── LICENSE
├── CONTRIBUTING.md
└── CHANGELOG.md
```

---

## Quick Start

### Option A: Antigravity Edition
1. Open this repository as your workspace in Antigravity (see [docs/antigravity-setup.md](./docs/antigravity-setup.md)).
2. Antigravity automatically discovers all 10 Skills inside `.agents/skills/`.
3. Start a project by describing your animation idea in any language (e.g., *"Use studio-orchestrator to help me brainstorm a 2-minute sci-fi short film"*).
4. Collaborate in **Creative Chat Mode** until you approve the **Production Brief**, then let UAAS execute the pipeline.

### Option B: Gemini Edition (Gemini Apps)
1. Use the standalone Skill folder at `dist/gemini/uaas/`.
2. Import it into Gemini Apps on supported devices (see [docs/gemini-compatibility.md](./docs/gemini-compatibility.md)).
3. Start chatting with your animation idea in any language.

---

## Documentation

- [Architecture Overview](./docs/architecture.md)
- [Production Workflow Guide](./docs/production-workflow.md)
- [Antigravity Setup Guide](./docs/antigravity-setup.md)
- [Gemini Apps Compatibility Guide](./docs/gemini-compatibility.md)
- [Known Limitations & Tool Honesty](./docs/limitations.md)
- [Validation Report](./validation/validation-report.md)
- [Contributing Guidelines](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)

---

## Validation

Run the automated validation suite from the repository root:

```bash
python3 validation/validate_uaas.py
```

---

## License & Copyright

**Copyright (c) 2026 nandasurya23.** Licensed under **CC BY-NC-ND 4.0** — see [LICENSE](./LICENSE).

- **100% FREE to use** (and you may freely publish & monetize the **videos** you create with UAAS).
- **STRICTLY PROHIBITED** to sell, resell, bundle into paid courses/classes/memberships, modify for redistribution, or claim ownership of the UAAS Skill files.
- Official source: https://github.com/nandasurya23/universal-ai-animation-studio
