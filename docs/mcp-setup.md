# UAAS MCP Server Setup Guide (Antigravity, Claude Desktop, Claude Code & Codex)

**`uaas-mcp`** is the official, zero-dependency **Model Context Protocol (MCP)** server for **Universal AI Animation Studio (UAAS v11.5)** — giving **Antigravity**, **Claude Desktop**, **Claude Code**, and **OpenAI Codex CLI** direct access to all **81 studio specifications** (71 core engines + 8 modular Knowledge Base specs + Directorial Decision & Adaptive 27-Step Workflow Engines), **11 templates**, **Franchise IP Memory**, **Expressive Gemini TTS**, **Blender 2.5D EEVEE**, **Audio-First RMS Lip-Sync Master Clock**, and **FFmpeg/ffprobe MP4 Quality Control**.

---

## Prerequisites

- **Node.js `>= 18`** (includes `npm` and `npx`)
- **Optional (recommended for local audio sync & MP4 QC):** [FFmpeg](https://ffmpeg.org/) (`ffmpeg` & `ffprobe` on PATH)
  - macOS: `brew install ffmpeg`
  - Windows: `winget install Gyan.FFmpeg`
  - Linux: `sudo apt install ffmpeg`

---

## Quick Install / Run via `npx` or `npm`

### Option 1: Instant Run via `npx` directly from GitHub (Works Immediately — No Clone Needed)
```bash
npx -y github:nandasurya23/universal-ai-animation-studio --version
```

### Option 2: Global Install via `npm`
```bash
# Install globally from GitHub right now:
npm install -g github:nandasurya23/universal-ai-animation-studio

# Or once published to the npm registry:
npm install -g uaas-mcp
```

Then verify:
```bash
uaas-mcp --help
```

*(Note: Once `uaas-mcp` is published on npmjs.com, you can also replace `"github:nandasurya23/universal-ai-animation-studio"` with `"uaas-mcp"` in any config below.)*

---

## 1. Connect to Antigravity

Add `uaas` to your Antigravity global MCP configuration file (`~/.gemini/config/mcp_config.json`):

```json
{
  "mcpServers": {
    "uaas": {
      "command": "npx",
      "args": [
        "-y",
        "github:nandasurya23/universal-ai-animation-studio"
      ]
    }
  }
}
```

Restart or reload MCP servers in Antigravity. You can now call `uaas_check_capabilities`, `uaas_select_engines`, `uaas_init_project`, `uaas_audio_master_clock`, and `uaas_qc_inspect_mp4` directly alongside the 10 `.agents/skills/` Skills.

---

## 2. Connect to Claude Desktop (macOS & Windows)

1. Open your Claude Desktop config file:
   - **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
   - **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`
2. Add the `uaas` server under `mcpServers`:

```json
{
  "mcpServers": {
    "uaas": {
      "command": "npx",
      "args": [
        "-y",
        "github:nandasurya23/universal-ai-animation-studio"
      ]
    }
  }
}
```

3. Completely quit and reopen **Claude Desktop**. Click the **MCP / Tools icon** in the chat bar and confirm `uaas` (10 tools) is connected.

> **Tip for Claude Users:** Claude excels at screenwriting, natural Indonesian slang (`gue–lu`), comedy timing, and directing, while `uaas-mcp` handles local project memory, Audio-First RMS lip-sync, and FFmpeg/ffprobe QC. For local voice synthesis you can optionally install free `edge-tts` (`pip install edge-tts`), and for image generation connect your preferred image API key (`GEMINI_API_KEY` or `OPENAI_API_KEY`) via `"env"` in the config above.

---

## 3. Connect to Claude Code (CLI)

Run one command in your terminal:

```bash
claude mcp add uaas -- npx -y github:nandasurya23/universal-ai-animation-studio
```

Verify connection:
```bash
claude mcp list
```

---

## 4. Connect to OpenAI Codex CLI

### Option A: One-Line CLI Command
```bash
codex mcp add uaas -- npx -y github:nandasurya23/universal-ai-animation-studio
```

### Option B: Manual Config (`~/.codex/config.toml`)
```toml
[mcp_servers.uaas]
command = "npx"
args = ["-y", "github:nandasurya23/universal-ai-animation-studio"]
```

Verify connection:
```bash
codex mcp list
```

---

## Available MCP Tools, Resources & Prompts

### 11 Studio Tools
| Tool | Purpose |
| :--- | :--- |
| `uaas_check_capabilities` | Live-probes `ffmpeg`, `ffprobe`, `python3`, `blender`, `edge-tts`, CPU/RAM, and API keys to return a truthful 5-tier Tool Capability Matrix. |
| `uaas_select_engines` | Token-efficient on-demand selector returning ONLY the relevant subset of the 81 studio specs, recommended Adaptive Workflow Tier (`Tier A/B/C`), locked Indonesian register (`gue–lu` / `aku–kamu` / etc.), aspect-ratio rule, and Veo quota budget. |
| `uaas_read_spec` | Reads any of the 81 specifications (`01`–`81`, including Knowledge Base modules `72`–`79`, Directorial Decision Engine `80`, and Adaptive 27-Step Workflow `81`) or 11 templates on demand. |
| `uaas_init_project` | Creates a local project workspace (`assets/`, `audio/`, `scenes/`, `output/`, `bible/`) with `project.json` and `franchise-bible.json`. |
| `uaas_franchise_memory` | Reads or updates persistent Character Anchors, Relationship Matrix, Lore Ledger, and Running Gags across episodes. |
| `uaas_audio_master_clock` | Audio-First Master Clock: measures exact ms audio durations via `ffprobe`, extracts 30fps RMS lip-sync curves (`closed`/`half`/`open`) via `ffmpeg`, optionally saves full per-frame lip-sync JSON, and writes synchronized `.srt` subtitles (`<= 50ms`). |
| `uaas_qc_inspect_mp4` | Stage 11 Technical QC Gate: audits any MP4 via `ffprobe` + `ffmpeg ebur128` + `blackdetect`/`silencedetect` (resolution, aspect ratio, H.264/yuv420p, Rec.709 color tags, AAC 48kHz, `-14 LUFS` loudness, true peak, duration floor). |
| `uaas_build_master_prompt` | Compiles a compact, studio-grade UAAS Master Execution Prompt with locked character names, speech register, and 8-department QC. |
| `uaas_blender_render` | Executes headless **Blender 2.5D/3D EEVEE** Python scripts (`blender --background --python ...`) to animate Nano Banana layered assets with real 3D cameras, optical bokeh, volumetric lighting, and 3D particles (auto-detects `/Applications/Blender.app` on macOS). |
| `uaas_gemini_tts` | Calls the **Gemini Expressive TTS API** (single-speaker or 2-speaker multi-speaker with natural-language acting directions and strict gender-to-voice lock) using `GEMINI_API_KEY` and saves a broadcast-ready `.wav` file directly for `uaas_audio_master_clock`. |
| `uaas_creator_profile` | Persistent Creator Taste & Habit Memory (`~/.uaas/creator-profile.json`): remembers favorite genres, slang register, visual styles, recurring characters, and past topics so UAAS always pitches fresh personalized ideas. |

### 102 MCP Resources & 3 Prompts
- **Resources:** All 91 specifications (`uaas://specs/<file>`) and 11 templates (`uaas://templates/<file>`).
- **Prompts:** `uaas_start_project`, `uaas_dub_global`, `uaas_surgeon_fix`.

---

## Local Development & Smoke Test

If you cloned the repository locally:
```bash
npm run test:mcp
python3 validation/validate_uaas.py
```
