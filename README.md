# Universal AI Animation Studio (UAAS)

**Universal AI Animation Studio (UAAS v11.5 — Complete 81-Spec Studio: Adaptive 27-Step Production Workflow, Directorial Decision Intelligence, 71 Core Engines + 8 Modular Professional Film/Anime/AI Craft Knowledge Bases, Anti-Front-Facing 7-Angle Cinema Coverage & Nano Banana Camera Lock, Mature 18+ Prestige Thriller, Cinema/Film/Mini-Series/Showrunner, Master Anime, Infinite Imagination, Blender 2.5D EEVEE & Expressive Gemini TTS)** is an AI-driven animation studio framework that turns any idea — from viral shorts, Sitcoms, Anthologies, Multi-Part Docuseries, Mini-Series, Feature Films, and policy-safe 18+ Prestige Thrillers to hyper-dramatic Shonen/Sports anime and epic fantasy — into a structured, high-continuity animated production across **all genres, audiences, languages (including ZERO-Kata-Baku natural Indonesian `Gue–Lu / Gaul`, English, Bilingual & Global Dubbing), 100+ visual styles (plus 15 dedicated Anime sub-styles), live Tab-Task progress tracking (`10% → 100%`), durations, aspect ratios, and platforms**.

UAAS ships in **three synchronized editions** powered by the exact same **81 shared production specifications** (71 core engines + 8 modular professional Knowledge Base specs + Directorial Decision & Adaptive 27-Step Workflow Engines) and **11 canonical templates**:

1. **Gemini Edition (`dist/gemini/uaas.zip`):** 1 self-contained, script-free Markdown Skill (`@uaas`) for **Gemini Apps** (Tab Chat → Tab Task full-auto MP4 — zero install, beginner & free-tier friendly, plus optional Hybrid Veo Ultra-Quota-Saver mode for Pro/Ultra).
2. **Antigravity Edition (`.agents/skills/`):** 10 modular specialist Skills orchestrated by `studio-orchestrator`.
3. **UAAS MCP Server (`mcp-server/` / `uaas-mcp`):** Zero-dependency Node.js **Model Context Protocol (MCP)** server runnable via **`npx` / `npm`** for **Antigravity**, **Claude Desktop**, **Claude Code**, and **OpenAI Codex CLI**.

---

## Core Capabilities (81 Studio Specifications)

- **Truly Universal:** Supports comedy, horror, drama, thriller, education, UMKM/commercial ads, documentary, history, kids/fairytale, action/Sakuga, sci-fi, musical/jingle/rap, and any other genre in any language.
- **Natural Speech & Indonesian `Gue–Lu / Gaul` Register Lock:** Supports 5 locked Indonesian registers (`Gaul/Gue–Lu`, `Santai Aku–Kamu`, `Semi-Formal`, `Formal/Dokumenter`, and `Campur Natural per Karakter`) plus global cultural transcreation & dubbing.
- **Pro Film Craft Built-In:** Screenwriting & Plot-Twist Architect, Multi-Character Blocking & Signature Mannerisms, 3D Ultra-Realistic CGI & Stylized Mixed-Media (*Spider-Verse / Arcane / Claymation / Paper Collage*), Three-Point Lighting & World-Building, Next-Gen 2.5D Rigging, Virtual 3D Camera/DoP, Colorist Film-Look Grading, Senior Film Editor Pacing, Viral Retention Hooks, Expressive Human Voice Acting & Dolby-Style 4-Layer Audio, and **Audio-First Master Clock (`<= 50ms` lip-sync & subtitles)**.
- **Optional Hybrid Veo Ultra-Quota-Saver (Pro/Ultra):** Defaults to `0 Veo` for Free/Plus; for Pro locks `MAX 1 Veo clip` sliced into 3–4 cinema shots or looped with First-Frame Nano Banana anchor and automatic 2.5D fallback.
- **Strict Aspect Ratio Policy:**
  - `16:9` Main Video → Main Video MP4 (`16:9`) **+ 1 actively recomposed `9:16` Teaser MP4** (never a naive crop).
  - `9:16` Main Video → Main Video MP4 (`9:16`) **only** (no extra teaser).
  - `1:1` or Custom → Main Video MP4 in requested ratio (extra promo optional).
- **8-Department Zero-Defect QC, Mandatory Fact-Checking & Zero-Tolerance Safety Firewall:** Automatically blocks NSFW, SARA, online gambling/judol/illegal pinjol, scams, Elsagate, and disinformation/deepfakes.

---

## Quick Start

### Option A: Gemini Edition (Gemini Apps — Zero Install)
1. Download or use [dist/gemini/uaas.zip](./dist/gemini/uaas.zip) (or the folder `dist/gemini/uaas/`).
2. Import it into **Gemini Apps → Keterampilan / Skills** (see [docs/gemini-compatibility.md](./docs/gemini-compatibility.md)).
3. Invoke `@uaas` in **Tab Chat**, answer 1 quick question at a time, then copy-paste the generated Master Execution Prompt into **Tab Task** for full-auto MP4 creation.

### Option B: UAAS MCP Server (Antigravity, Claude Desktop, Claude Code & Codex via `npx` / `npm`)

Run directly via **`npx`** (Node.js `>= 18`, zero dependencies) or install globally via **`npm`**:

```bash
# Quick test via npx (works immediately from GitHub):
npx -y github:nandasurya23/universal-ai-animation-studio --help

# Or install globally via npm:
npm install -g github:nandasurya23/universal-ai-animation-studio
```

- **Antigravity (`mcp_config.json`) & Claude Desktop (`claude_desktop_config.json`):**
  ```json
  {
    "mcpServers": {
      "uaas": {
        "command": "npx",
        "args": ["-y", "github:nandasurya23/universal-ai-animation-studio"]
      }
    }
  }
  ```
- **Claude Code CLI:**
  ```bash
  claude mcp add uaas -- npx -y github:nandasurya23/universal-ai-animation-studio
  ```
- **OpenAI Codex CLI:**
  ```bash
  codex mcp add uaas -- npx -y github:nandasurya23/universal-ai-animation-studio
  ```

See the full step-by-step guide (including Windows/macOS config paths, `config.toml`, all 10 MCP tools, and FFmpeg/Edge-TTS tips) in **[docs/mcp-setup.md](./docs/mcp-setup.md)**.

### Option C: Antigravity Skills Edition (`.agents/skills/`)
1. Open this repository as your workspace in Antigravity (see [docs/antigravity-setup.md](./docs/antigravity-setup.md)).
2. Antigravity automatically discovers all 10 modular Skills inside `.agents/skills/`.
3. Describe your animation idea in any language (e.g., *"Use studio-orchestrator to help me make a 2-minute comedy animation"*).

---

## Repository Structure

```text
UAAS/
├── .agents/skills/                       # Antigravity Edition (10 modular Skills)
├── dist/gemini/
│   ├── uaas/                             # Gemini Edition (1 standalone Skill, script-free)
│   └── uaas.zip                          # Ready-to-upload Gemini Apps Skill package
├── mcp-server/                           # UAAS MCP Server (Antigravity, Claude, Codex)
│   ├── bin/uaas-mcp.js                   # npx / npm CLI entry point (stdio JSON-RPC 2.0)
│   ├── src/                              # MCP server + 10 studio tools
│   └── test/smoke.test.mjs               # Automated end-to-end MCP smoke test
├── shared/
│   ├── production-specification/         # 81 studio specifications (71 engines + 8 KB + Decision & Workflow)
│   └── templates/                        # 11 canonical production templates
├── docs/                                 # Architecture, MCP setup, Antigravity & Gemini guides
├── validation/                           # Automated repository validator & report
├── package.json                          # npm / npx package manifest (uaas-mcp)
├── README.md
├── LICENSE
├── CONTRIBUTING.md
└── CHANGELOG.md
```

---

## Documentation

- [MCP Server Setup Guide (Antigravity, Claude & Codex)](./docs/mcp-setup.md)
- [Gemini Apps Compatibility Guide](./docs/gemini-compatibility.md)
- [Antigravity Setup Guide](./docs/antigravity-setup.md)
- [Architecture Overview](./docs/architecture.md)
- [Production Workflow Guide](./docs/production-workflow.md)
- [Known Limitations & Tool Honesty](./docs/limitations.md)
- [Validation Report](./validation/validation-report.md)
- [Contributing Guidelines](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)

---

## Validation & Tests

Run both the repository validator and the live MCP end-to-end smoke test:

```bash
python3 validation/validate_uaas.py
npm run test:mcp
```

---

## License & Copyright

**Copyright (c) 2026 nandasurya23.** Licensed under **CC BY-NC-ND 4.0** — see [LICENSE](./LICENSE).

- **100% FREE to use** (and you may freely publish & monetize the **videos** you create with UAAS).
- **STRICTLY PROHIBITED** to sell, resell, bundle into paid courses/classes/memberships, modify for redistribution, or claim ownership of the UAAS Skill or MCP files.
- Official source: https://github.com/nandasurya23/universal-ai-animation-studio
