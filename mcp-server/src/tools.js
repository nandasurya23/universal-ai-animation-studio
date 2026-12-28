/**
 * UAAS MCP Server — Core Studio Tools Implementation.
 * Zero external npm dependencies; uses Node.js built-ins + local ffprobe/ffmpeg when available.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const REPO_ROOT = path.resolve(__dirname, "..", "..");
export const SPECS_DIR = path.join(REPO_ROOT, "shared", "production-specification");
export const TEMPLATES_DIR = path.join(REPO_ROOT, "shared", "templates");

function runBinary(cmd, args, timeoutMs = 15000) {
  try {
    const stdout = execFileSync(cmd, args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: timeoutMs,
    });
    return { ok: true, stdout: stdout.trim(), stderr: "" };
  } catch (err) {
    return {
      ok: false,
      stdout: err?.stdout ? String(err.stdout).trim() : "",
      stderr: err?.stderr ? String(err.stderr).trim() : String(err?.message || err),
    };
  }
}

function whichBinary(name) {
  const probe = process.platform === "win32" ? "where" : "which";
  const res = runBinary(probe, [name], 3000);
  return res.ok ? res.stdout.split(/\r?\n/)[0] : null;
}

function findBlenderBinary() {
  const fromPath = whichBinary("blender");
  if (fromPath) return fromPath;
  const candidates =
    process.platform === "darwin"
      ? [
          "/Applications/Blender.app/Contents/MacOS/Blender",
          path.join(os.homedir(), "Applications/Blender.app/Contents/MacOS/Blender"),
        ]
      : process.platform === "win32"
        ? ["C:\\Program Files\\Blender Foundation\\Blender 4.3\\blender.exe", "C:\\Program Files\\Blender Foundation\\Blender 4.2\\blender.exe"]
        : ["/usr/bin/blender", "/usr/local/bin/blender", "/snap/bin/blender"];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

// Lightweight in-memory caches for instant repeated MCP lookups (zero disk/subprocess thrash)
let _specFilesCache = null;
let _templateFilesCache = null;
const _specContentCache = new Map();
let _capabilitiesCache = null;
let _capabilitiesCacheAt = 0;
const CAPABILITIES_TTL_MS = 60_000;

export function listSpecFiles() {
  if (_specFilesCache) return _specFilesCache;
  if (!fs.existsSync(SPECS_DIR)) return [];
  _specFilesCache = fs
    .readdirSync(SPECS_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();
  return _specFilesCache;
}

export function listTemplateFiles() {
  if (_templateFilesCache) return _templateFilesCache;
  if (!fs.existsSync(TEMPLATES_DIR)) return [];
  _templateFilesCache = fs
    .readdirSync(TEMPLATES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();
  return _templateFilesCache;
}

function formatSrtTime(seconds) {
  const totalMs = Math.max(0, Math.round(seconds * 1000));
  const hrs = Math.floor(totalMs / 3600000);
  const mins = Math.floor((totalMs % 3600000) / 60000);
  const secs = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
}

export const TOOL_DEFINITIONS = [
  {
    name: "uaas_check_capabilities",
    description:
      "Audit live local tools (FFmpeg, ffprobe, Python, Edge-TTS, Node, CPU/RAM, and optional API keys) and return a truthful 5-tier UAAS Tool Capability Matrix before starting production.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "uaas_select_engines",
    description:
      "Token-efficient on-demand selector: given genre, visual style, format, language, Indonesian speech register, and Gemini/model tier, returns ONLY the exact relevant specs from the 81 UAAS specifications (71 core engines + 8 KB specs + Directorial Decision + Adaptive 27-Step Workflow) plus recommended workflow tier, locked register & quota rules.",
    inputSchema: {
      type: "object",
      properties: {
        genre: {
          type: "string",
          description:
            "e.g., comedy, horror, drama, education, ad, documentary, history, kids, action, sci-fi, musical",
        },
        visual_style: {
          type: "string",
          description:
            "e.g., 3d_ultra_realistic, 3d_cartoon, 2d, anime, spider_verse, arcane, claymation, paper_collage, pixel_art, motion_graphics",
        },
        format: {
          type: "string",
          enum: ["short_form", "medium", "long_form", "mini_series", "multi_episode_course"],
          description: "Target runtime/series format",
        },
        aspect_ratio: {
          type: "string",
          enum: ["16:9", "9:16", "1:1", "custom"],
          description: "Main video aspect ratio",
        },
        language: {
          type: "string",
          description: "e.g., Indonesian, English, Bilingual, Japanese",
        },
        indonesian_register: {
          type: "string",
          enum: ["gaul_gue_lu", "santai_aku_kamu", "semi_formal", "formal_dokumenter", "campur_per_karakter", "n_a"],
          description: "Indonesian natural speech register lock",
        },
        multi_character: {
          type: "boolean",
          description: "True if scene has 3+ interacting characters",
        },
        hybrid_veo_tier: {
          type: "string",
          enum: ["none_free_plus", "pro_ultra_saver_1_clip", "ultra_director_2_4_clips"],
          description: "Optional Hybrid Veo quota mode",
        },
      },
      required: ["genre"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_read_spec",
    description:
      "Read a specific UAAS production specification (01–81, including Knowledge Base specs 72–79, Directorial Decision Engine 80, and Adaptive 27-Step Workflow 81) or canonical template by filename or numeric prefix (e.g., '25', '41', '72', '80', '81', 'master-task-prompt.md').",
    inputSchema: {
      type: "object",
      properties: {
        kind: {
          type: "string",
          enum: ["spec", "template"],
          description: "Whether to read from shared/production-specification or shared/templates",
        },
        name: {
          type: "string",
          description: "Filename or numeric prefix (e.g., '41' or '41-hybrid-veo-cinema-and-quota-smart-video-engine.md')",
        },
      },
      required: ["kind", "name"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_init_project",
    description:
      "Create a structured local UAAS project workspace (assets/, audio/, scenes/, output/, bible/) and initialize persistent project.json and franchise-bible.json.",
    inputSchema: {
      type: "object",
      properties: {
        project_dir: {
          type: "string",
          description: "Absolute path for the new project folder",
        },
        title: {
          type: "string",
          description: "Project or series title",
        },
        genre: { type: "string" },
        aspect_ratio: { type: "string", default: "16:9" },
        language: { type: "string", default: "Indonesian" },
        indonesian_register: { type: "string", default: "gaul_gue_lu" },
        visual_style: { type: "string", default: "3D Cartoon" },
      },
      required: ["project_dir", "title"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_franchise_memory",
    description:
      "Read or update persistent Series/Franchise IP continuity (locked character names, visual/voice anchors, signature mannerisms, relationship matrix, lore ledger, running gags, and episode progress) in franchise-bible.json.",
    inputSchema: {
      type: "object",
      properties: {
        project_dir: {
          type: "string",
          description: "Absolute path to an initialized UAAS project folder",
        },
        action: {
          type: "string",
          enum: ["get", "update"],
        },
        patch: {
          type: "object",
          description: "Fields to merge when action='update' (characters, relationships, lore_ledger, running_gags, completed_episodes, next_episode_plan)",
        },
      },
      required: ["project_dir", "action"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_audio_master_clock",
    description:
      "Audio-First Single Master Clock: inspect one or more audio files via ffprobe/ffmpeg, measure exact millisecond durations, compute per-frame RMS lip-sync states (closed/half/open at 30fps with silence gate), and optionally write a synchronized .srt subtitle file (<= 50ms accuracy).",
    inputSchema: {
      type: "object",
      properties: {
        segments: {
          type: "array",
          description: "Ordered list of spoken audio files and their text lines",
          items: {
            type: "object",
            properties: {
              audio_path: { type: "string" },
              speaker: { type: "string" },
              text: { type: "string" },
              gap_after_ms: { type: "number", default: 250 },
            },
            required: ["audio_path", "text"],
          },
        },
        fps: { type: "number", default: 30 },
        srt_output_path: {
          type: "string",
          description: "Optional absolute path to write synchronized .srt subtitles",
        },
        lipsync_output_path: {
          type: "string",
          description: "Optional absolute path to write full per-frame RMS lip-sync JSON (closed/half/open per frame) for Blender or Python renderers",
        },
      },
      required: ["segments"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_qc_inspect_mp4",
    description:
      "Stage 11 Automated Technical QC Gate: inspect a rendered MP4 via ffprobe and ffmpeg ebur128 to verify resolution, aspect ratio, FPS, duration, H.264/yuv420p codec, AAC 48kHz audio, integrated loudness (-14 LUFS target), and true peak (<= -1.0 dBTP).",
    inputSchema: {
      type: "object",
      properties: {
        mp4_path: {
          type: "string",
          description: "Absolute path to the MP4 file to audit",
        },
        expected_aspect_ratio: {
          type: "string",
          enum: ["16:9", "9:16", "1:1", "any"],
          default: "any",
        },
        target_duration_seconds: {
          type: "number",
          description: "Optional requested target duration in seconds (automatically enforces >= 90% minimum floor to block under-delivery like 5m for a 20m request)",
        },
        min_duration_seconds: {
          type: "number",
          description: "Optional explicit minimum allowed duration in seconds",
        },
        max_duration_seconds: {
          type: "number",
          description: "Optional maximum allowed duration in seconds",
        },
      },
      required: ["mp4_path"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_build_master_prompt",
    description:
      "Compile a compact, studio-grade UAAS Master Execution Prompt embedding locked custom character names, aspect-ratio rules, Indonesian speech register, selected engines, and 8-department QC.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        genre: { type: "string" },
        aspect_ratio: { type: "string", enum: ["16:9", "9:16", "1:1", "custom"] },
        duration: { type: "string" },
        language: { type: "string" },
        indonesian_register: { type: "string" },
        visual_style: { type: "string" },
        characters: {
          type: "array",
          items: { type: "string" },
          description: "Exact user-chosen character names & short visual/voice anchors",
        },
        hybrid_veo_mode: {
          type: "string",
          enum: ["off", "pro_1_clip", "ultra_2_4_clips"],
          default: "off",
        },
        story_outline: { type: "string" },
      },
      required: ["title", "genre", "aspect_ratio", "duration", "language", "visual_style"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_blender_render",
    description:
      "Execute a headless Blender 2.5D/3D EEVEE Python script (`blender --background --python <script>`) on the local machine to animate Nano Banana layered assets with real 3D camera optics, bokeh, volumetric lighting, and 3D particles. Supports dry_run to preview the command or inspect the bundled starter template.",
    inputSchema: {
      type: "object",
      properties: {
        script_path: {
          type: "string",
          description: "Absolute path to the Blender Python (.py) scene script to execute",
        },
        blend_file: {
          type: "string",
          description: "Optional existing .blend stage file to open before running script_path",
        },
        output_path: {
          type: "string",
          description: "Optional output MP4 path passed after `-- --output <output_path>`",
        },
        timeout_seconds: {
          type: "number",
          default: 600,
          description: "Max render time in seconds (default 600s for chunked 60-90s scenes)",
        },
        dry_run: {
          type: "boolean",
          default: false,
          description: "If true, validate Blender binary & return exact CLI command + starter template path without rendering",
        },
      },
      required: ["script_path"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_gemini_tts",
    description:
      "Generate expressive, natural human voice acting (crying, laughing, angry, whispering, Indonesian Gaul Gue-Lu, Seiyuu shouts, or 2-speaker multi-speaker dialogue) via Gemini TTS API using GEMINI_API_KEY, and save directly as a broadcast-ready .wav file for Audio-First Master Clock lip-sync.",
    inputSchema: {
      type: "object",
      properties: {
        text: {
          type: "string",
          description: "Spoken script line(s). For 2-speaker dialogue, prefix lines with 'Speaker1: ...\\nSpeaker2: ...'.",
        },
        acting_direction: {
          type: "string",
          description: "Natural-language voice acting instruction (e.g., 'Speak in relaxed Jakarta Indonesian slang, slightly panicked with a nervous chuckle and natural breath pause').",
        },
        output_wav_path: {
          type: "string",
          description: "Absolute path to save the generated .wav file",
        },
        voice_name: {
          type: "string",
          default: "Puck",
          description: "Single-speaker Gemini prebuilt voice (MALE: Puck, Charon, Fenrir, Orus, Alnilam, Algieba, Enceladus, Iapetus, Umbriel; FEMALE: Kore, Aoede, Zephyr, Leda, Callirrhoe, Autonoe, Despina, Erinome)",
        },
        character_gender: {
          type: "string",
          enum: ["male", "female", "neutral"],
          description: "Optional strict gender lock — rejects if a male character is assigned a female voice or vice versa (ZERO gender-swap guard)",
        },
        speakers: {
          type: "array",
          description: "Optional 2-speaker multi-speaker config (overrides single voice_name)",
          items: {
            type: "object",
            properties: {
              speaker: { type: "string" },
              voice_name: { type: "string" },
              gender: {
                type: "string",
                enum: ["male", "female", "neutral"],
                description: "Optional strict gender lock for this speaker",
              },
            },
            required: ["speaker", "voice_name"],
          },
        },
        model: {
          type: "string",
          default: "gemini-2.5-flash-preview-tts",
          description: "Gemini TTS model ID (e.g., gemini-2.5-flash-preview-tts or gemini-3.8-flash-tts)",
        },
        dry_run: {
          type: "boolean",
          default: false,
          description: "If true, build and return the exact request payload summary without calling the network API",
        },
      },
      required: ["text", "output_wav_path"],
      additionalProperties: false,
    },
  },
  {
    name: "uaas_creator_profile",
    description:
      "Persistent Creator Taste & Habit Memory (~/.uaas/creator-profile.json): reads or records the user's favorite genres, storytelling themes, Indonesian speech register, visual styles, recurring characters, and past topics so UAAS greets them with fresh tailored ideas and never repeats old topics.",
    inputSchema: {
      type: "object",
      properties: {
        action: {
          type: "string",
          enum: ["get", "record_project", "reset"],
          description: "get = read saved creator habits; record_project = learn from a finished/locked project; reset = clear saved habits",
        },
        profile_path: {
          type: "string",
          description: "Optional custom path to creator-profile.json (defaults to ~/.uaas/creator-profile.json)",
        },
        project: {
          type: "object",
          description: "Project summary to learn from when action='record_project'",
          properties: {
            genre: { type: "string" },
            visual_style: { type: "string" },
            aspect_ratio: { type: "string" },
            duration: { type: "string" },
            language_register: { type: "string" },
            topic_summary: { type: "string" },
            characters: { type: "array", items: { type: "string" } },
          },
        },
      },
      required: ["action"],
      additionalProperties: false,
    },
  },
];

export async function handleToolCall(name, args = {}) {
  switch (name) {
    case "uaas_check_capabilities":
      return checkCapabilities();
    case "uaas_select_engines":
      return selectEngines(args);
    case "uaas_read_spec":
      return readSpec(args);
    case "uaas_init_project":
      return initProject(args);
    case "uaas_franchise_memory":
      return franchiseMemory(args);
    case "uaas_audio_master_clock":
      return audioMasterClock(args);
    case "uaas_qc_inspect_mp4":
      return qcInspectMp4(args);
    case "uaas_build_master_prompt":
      return buildMasterPrompt(args);
    case "uaas_blender_render":
      return blenderRender(args);
    case "uaas_gemini_tts":
      return await geminiTts(args);
    case "uaas_creator_profile":
      return creatorProfile(args);
    default:
      return {
        isError: true,
        data: { error: `Unknown UAAS tool: ${name}` },
      };
  }
}

function checkCapabilities() {
  const now = Date.now();
  if (_capabilitiesCache && now - _capabilitiesCacheAt < CAPABILITIES_TTL_MS) {
    return _capabilitiesCache;
  }

  const ffmpegPath = whichBinary("ffmpeg");
  const ffprobePath = whichBinary("ffprobe");
  const pythonPath = whichBinary("python3") || whichBinary("python");
  const edgeTtsPath = whichBinary("edge-tts");
  const blenderPath = findBlenderBinary();

  const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);
  const hasOpenAiKey = Boolean(process.env.OPENAI_API_KEY);
  const hasElevenLabsKey = Boolean(process.env.ELEVENLABS_API_KEY);

  const result = {
    data: {
      uaas_version: "12.0.0",
      license: "CC BY-NC-ND 4.0 — Copyright (c) 2026 nandasurya23 (100% Free, Not For Sale)",
      specs_bundled: listSpecFiles().length,
      templates_bundled: listTemplateFiles().length,
      system: {
        platform: process.platform,
        arch: process.arch,
        node_version: process.version,
        cpu_cores: os.cpus().length,
        total_ram_gb: Number((os.totalmem() / 1024 ** 3).toFixed(1)),
      },
      capability_matrix: {
        video_assembly_ffmpeg: {
          status: ffmpegPath ? "Available Now" : "Requires External Application",
          path: ffmpegPath,
        },
        media_qc_ffprobe: {
          status: ffprobePath ? "Available Now" : "Requires External Application",
          path: ffprobePath,
        },
        python_animation_runtime: {
          status: pythonPath ? "Available Now" : "Requires External Application",
          path: pythonPath,
        },
        blender_3d_eevee: {
          status: blenderPath ? "Available Now" : "Requires External Application",
          path: blenderPath,
          starter_template: path.join(REPO_ROOT, "mcp-server", "src", "blender-stage-template.py"),
          install_hint: blenderPath ? null : "Download free Blender (Apple Silicon/Windows/Linux) from https://www.blender.org/download/",
        },
        free_tts_edge_tts: {
          status: edgeTtsPath ? "Available Now" : "Requires External Application",
          path: edgeTtsPath,
          install_hint: edgeTtsPath ? null : "pip install edge-tts",
        },
        image_generation_api: {
          status: hasGeminiKey || hasOpenAiKey ? "Available Now" : "Requires Connected Tools",
          detected_keys: {
            GEMINI_API_KEY: hasGeminiKey,
            OPENAI_API_KEY: hasOpenAiKey,
          },
        },
        premium_voice_api: {
          status: hasElevenLabsKey || hasGeminiKey ? "Available Now" : "Requires Connected Tools",
          detected_keys: {
            ELEVENLABS_API_KEY: hasElevenLabsKey,
            GEMINI_API_KEY: hasGeminiKey,
          },
        },
      },
    },
  };
  _capabilitiesCache = result;
  _capabilitiesCacheAt = now;
  return result;
}

function selectEngines(args) {
  const genre = String(args.genre || "").toLowerCase();
  const style = String(args.visual_style || "").toLowerCase();
  const format = String(args.format || "medium").toLowerCase();
  const ratio = args.aspect_ratio || "16:9";
  const register = args.indonesian_register || "n_a";
  const veoTier = args.hybrid_veo_tier || "none_free_plus";

  // Lean core baseline (13 essential specs); load specialized engines strictly on demand
  const selected = new Set([
    "02-aspect-ratio-rules.md",
    "09-scope-and-reality-guardrails.md",
    "12-senior-art-director-and-visual-references.md",
    "13-cinema-compositing-and-video-mastering.md",
    "14-cinema-sound-engineer-and-natural-voice.md",
    "15-master-screenwriting-and-story-engine.md",
    "16-master-lighting-and-realistic-props-engine.md",
    "17-master-qc-and-zero-defect-gate.md",
    "19-zero-compromise-performance-and-token-efficiency.md",
    "28-senior-film-editor-and-pacing-rhythm-engine.md",
    "71-cinematic-shot-coverage-and-living-still-engine.md",
    "80-directorial-decision-and-creative-intelligence-engine.md",
    "81-adaptive-27-step-production-workflow-engine.md",
  ]);

  if (["short_form", "medium"].includes(format) || ratio === "9:16") {
    selected.add("27-typography-motion-graphics-and-thumbnail-engine.md");
    selected.add("33-viral-retention-psychology-and-hook-engine.md");
    selected.add("40-accessibility-silent-scroll-and-clarity-engine.md");
  }
  if (/drama|horror|thriller|romance|comedy|komedi|anime|film|movie|cinema|action|fantasy/.test(genre)) {
    selected.add("18-living-animation-and-fluidity-engine.md");
    selected.add("25-expressive-voice-acting-and-dolby-audio-engine.md");
    selected.add("26-colorist-and-film-look-grading-engine.md");
    selected.add("32-character-acting-micro-expression-and-mannerism-engine.md");
  }
  if (/3d|2\.5d|cinema|anime|action|sci-fi|fantasy|horror/.test(style) || /action|sci-fi|fantasy|horror|film|cinema/.test(genre)) {
    selected.add("23-next-gen-video-motion-engine.md");
    selected.add("24-virtual-3d-camera-dop-engine.md");
    selected.add("29-environment-concept-artist-and-world-building-engine.md");
  }
  if (!style || /browse|list|custom|catalog/.test(style)) {
    selected.add("42-100-visual-styles-and-live-progress-tracker.md");
  }

  if (/ad|umkm|promo|edu|learn|course|tutorial|kuliah|sekolah/.test(genre)) {
    selected.add("21-commercial-ad-and-education-engine.md");
  }
  if (/horror|thriller|mystery|comedy|komedi|sketch|doc|history|sejarah|bio|kids|anak|fairytale/.test(genre)) {
    selected.add("30-dedicated-genre-playbook-engines.md");
  }
  if (/history|sejarah|doc|science|sains|bio|edu|civic|politik/.test(genre)) {
    selected.add("11-v4-audience-localization-and-fact-check.md");
  }
  if (/mystery|thriller|drama|sci-fi|comedy|komedi/.test(genre)) {
    selected.add("35-plot-twist-foreshadowing-and-mystery-engine.md");
  }
  if (/action|aksi|fight|sport|superhero|sci-fi|anime/.test(genre)) {
    selected.add("36-action-choreography-combat-and-sakuga-engine.md");
  }
  if (/music|jingle|rap|song|lagu/.test(genre)) {
    selected.add("39-original-musicality-jingle-rap-and-rhythm-engine.md");
  }
  if (/spider|arcane|clay|paper|collage|pixel|watercolor|mixed/.test(style)) {
    selected.add("37-stylized-art-movement-and-mixed-media-engine.md");
  }
  if (["short_form", "long_form", "mini_series"].includes(format)) {
    selected.add("22-short-form-mini-series-and-long-form-engine.md");
  }
  if (["mini_series", "multi_episode_course"].includes(format)) {
    selected.add("38-series-bible-ip-universe-and-franchise-engine.md");
  }
  if (args.multi_character) {
    selected.add("31-multi-character-blocking-and-interaction-engine.md");
  }
  if (args.language && /bilingual|dub|global|english|japanese|arabic|spanish/i.test(args.language)) {
    selected.add("34-global-dubbing-and-cultural-transcreation-engine.md");
  }
  if (veoTier !== "none_free_plus") {
    selected.add("41-hybrid-veo-cinema-and-quota-smart-video-engine.md");
    selected.add("76-kb-ai-video-generation-and-motion-control.md");
  }
  if (/fantasy|fantasi|magic|sihir|dragon|naga|monster|mecha|robot|myth|mitologi|epic|epik/.test(genre)) {
    selected.add("43-non-human-creature-mecha-and-fantasy-anatomy-engine.md");
    selected.add("44-magic-system-elemental-vfx-and-supernatural-engine.md");
    selected.add("45-colossal-scale-and-megastructure-cinematography-engine.md");
    selected.add("47-mythology-lore-and-fantasy-universe-architect.md");
    selected.add("48-wild-idea-impossible-to-possible-illusion-director.md");
  }
  if (/dream|mimpi|surreal|multiverse|time|waktu/.test(genre)) {
    selected.add("46-dreamlogic-surrealism-and-reality-bending-engine.md");
    selected.add("48-wild-idea-impossible-to-possible-illusion-director.md");
  }
  if (/trailer|teaser|hype|opening|anime op/.test(genre)) {
    selected.add("49-epic-trailer-teaser-and-hype-cut-engine.md");
  }
  if (/sci-fi|scifi|cyber|space|luar angkasa|mecha|futuristic|tech/.test(genre)) {
    selected.add("50-sci-fi-hud-tech-and-cyber-interface-engine.md");
    selected.add("51-epic-vehicle-flight-and-space-physics-engine.md");
  }
  if (/philosoph|filosofi|poetic|puisi|allegory|emotional|sedih|drama/.test(genre)) {
    selected.add("52-philosophical-symbolic-and-emotional-allegory-engine.md");
  }
  if (/anime|shonen|naruto|jutsu|ninja|samurai|isekai|sakuga|seinen|shojo/.test(genre) || /anime|manga|shonen|ghibli|ufotable|mappa|trigger|animesia/.test(style)) {
    selected.add("53-shonen-battle-and-signature-technique-engine.md");
    selected.add("55-sakuga-camera-yutapon-debris-and-anime-timing-engine.md");
    selected.add("56-anime-visual-comedy-and-chibi-snap-engine.md");
    selected.add("57-anime-narrative-flashback-and-tv-episode-engine.md");
    selected.add("58-15-dedicated-anime-sub-styles-library.md");
    selected.add("59-seiyuu-voice-acting-and-iconic-anime-sfx-engine.md");
    selected.add("60-anime-originality-and-monetization-safe-guard.md");
    selected.add("74-kb-anime-2d-and-3d-cgi-production-craft.md");
  }
  if (/sport|bola|football|soccer|tsubasa|blue lock|haikyuu|voli|basket|olahraga/.test(genre)) {
    selected.add("54-hyper-dramatic-sports-anime-engine.md");
    selected.add("55-sakuga-camera-yutapon-debris-and-anime-timing-engine.md");
    selected.add("58-15-dedicated-anime-sub-styles-library.md");
    selected.add("59-seiyuu-voice-acting-and-iconic-anime-sfx-engine.md");
    selected.add("60-anime-originality-and-monetization-safe-guard.md");
    selected.add("74-kb-anime-2d-and-3d-cgi-production-craft.md");
  }
  if (/film|movie|cinema|short film|bioskop/.test(genre) || format === "long_form") {
    selected.add("61-feature-film-and-short-film-cinema-engine.md");
    selected.add("66-multi-reel-continuity-and-post-production-mastering-engine.md");
    selected.add("67-casting-character-depth-and-ensemble-arc-engine.md");
    selected.add("68-film-scoring-leitmotif-and-emotional-soundtrack-engine.md");
  }
  if (format === "mini_series" || /series|serial|season|episode/.test(genre)) {
    selected.add("62-showrunner-mini-series-and-season-arc-engine.md");
    selected.add("66-multi-reel-continuity-and-post-production-mastering-engine.md");
    selected.add("67-casting-character-depth-and-ensemble-arc-engine.md");
    selected.add("68-film-scoring-leitmotif-and-emotional-soundtrack-engine.md");
  }
  if (/anthology|antologi|universe|crossover/.test(genre)) {
    selected.add("63-anthology-and-cinematic-universe-engine.md");
  }
  if (/sitcom|komedi kantor|mockumentary|sketsa/.test(genre)) {
    selected.add("64-sitcom-and-episodic-comedy-show-engine.md");
  }
  if (/documentary|docuseries|investigative|dokumenter/.test(genre)) {
    selected.add("65-multi-part-docuseries-and-investigative-film-engine.md");
  }
  if (/blender|3d|diorama|eevee|cinema/.test(style) || /blender/.test(genre)) {
    selected.add("69-blender-25d-cinema-stage-engine.md");
    selected.add("72-kb-cinematography-camera-and-lens-optics.md");
    selected.add("73-kb-cinematic-lighting-and-color-science.md");
  }
  if (/18\+|21\+|thriller|seinen|noir|crime|kriminal|dark|gelap|psikologis|psychological|gore|survival|horror/.test(genre)) {
    selected.add("70-mature-thriller-dark-seinen-and-psychological-cinema-engine.md");
  }

  const aspectRule =
    ratio === "16:9"
      ? "Main Video MP4 (16:9, 1920x1080) + 1 actively recomposed 9:16 Teaser MP4 (1080x1920, NO naive crop)."
      : ratio === "9:16"
        ? "Main Video MP4 (9:16, 1080x1920) ONLY — NO extra teaser."
        : `Main Video MP4 (${ratio}) — extra promo optional.`;

  const registerNotes = {
    gaul_gue_lu:
      "LOCKED Indonesian Gaul/Tongkrongan (gue/gua - lu/lo, natural particles sih/deh/dong/tuh/kan/woi, clean slang like gaskeun/buset/parah/ngakak/santuy/relate banget; ZERO stiff aku/kamu/Anda slip-back; ZERO vulgar profanity/SARA).",
    santai_aku_kamu: "LOCKED Indonesian Santai Akrab (aku-kamu natural conversational).",
    semi_formal: "LOCKED Indonesian Semi-Formal (saya-kamu/kita, warm & authoritative).",
    formal_dokumenter: "LOCKED Indonesian Formal/Dokumenter (saya-Anda, clean dignified).",
    campur_per_karakter:
      "LOCKED Dynamic Indonesian Register per Character (peers/Gen-Z use gue-lu + slang; bosses/elders use Mbak/Mas/Pak/Bu/Saya).",
    n_a: "Match target language natural native cadence.",
  };

  const workflowTier =
    format === "long_form" ||
    format === "mini_series" ||
    /film|movie|cinema|anime|shonen|seinen|3d_ultra_realistic|blender/.test(`${genre} ${style}`)
      ? "tier_c_full_cinema_anime (26 core steps: Style Bible, Animatic check, Cinematography Planning, 10-Point Continuity Review, Final Mastering)"
      : format === "short_form" || ratio === "9:16"
        ? "tier_a_fast_lean (streamlined 15–90s Reels/TikTok/Shorts/Explainer flow: Audio-First Clock -> Key Assets -> Motion -> 2-Stage QC -> Verified MP4)"
        : "tier_b_standard (structured 1–5m YouTube/Edu/Explainer/Documentary flow: Screenplay, Style Frame, Shot List, Audio-First Clock, 2-Stage QC)";

  return {
    data: {
      selected_specs_count: selected.size,
      total_specs_available: listSpecFiles().length,
      recommended_workflow_tier: workflowTier,
      selected_specs: Array.from(selected).sort(),
      aspect_ratio_rule: aspectRule,
      speech_register_lock: registerNotes[register] || registerNotes.n_a,
      hybrid_veo_budget:
        veoTier === "pro_ultra_saver_1_clip"
          ? "MAX 1 Veo clip (8s) sliced into 3–4 beats or looped; MAX_VEO_RETRIES=0; First-Frame Nano Banana anchor required; auto-fallback to 2.5D."
          : veoTier === "ultra_director_2_4_clips"
            ? "2–4 Veo clips max for Hero Shots/Living Backdrops; dialogue stays 100% 2.5D Audio-First."
            : "0 Veo clips (100% Nano Banana + 2.5D Virtual 3D Camera).",
    },
  };
}

function readSpec(args) {
  const dir = args.kind === "template" ? TEMPLATES_DIR : SPECS_DIR;
  const files = args.kind === "template" ? listTemplateFiles() : listSpecFiles();
  const query = String(args.name || "").trim();

  let match = files.find((f) => f === query);
  if (!match) {
    match = files.find((f) => f.startsWith(`${query}-`) || f.startsWith(query));
  }
  if (!match) {
    return {
      isError: true,
      data: {
        error: `Could not find ${args.kind} matching '${query}'`,
        available: files,
      },
    };
  }

  const fullPath = path.join(dir, match);
  let content = _specContentCache.get(fullPath);
  if (content === undefined) {
    content = fs.readFileSync(fullPath, "utf8");
    _specContentCache.set(fullPath, content);
  }
  return {
    data: {
      kind: args.kind,
      filename: match,
      bytes: Buffer.byteLength(content, "utf8"),
      content,
    },
  };
}

function initProject(args) {
  const projectDir = path.resolve(args.project_dir);
  const subdirs = ["assets", "audio", "scenes", "output", "bible"];
  fs.mkdirSync(projectDir, { recursive: true });
  for (const sub of subdirs) {
    fs.mkdirSync(path.join(projectDir, sub), { recursive: true });
  }

  const projectMeta = {
    uaas_version: "12.0.0",
    title: args.title,
    genre: args.genre || "General",
    aspect_ratio: args.aspect_ratio || "16:9",
    language: args.language || "Indonesian",
    indonesian_register: args.indonesian_register || "gaul_gue_lu",
    visual_style: args.visual_style || "3D Cartoon",
    created_at: new Date().toISOString(),
  };

  const biblePath = path.join(projectDir, "bible", "franchise-bible.json");
  const projectPath = path.join(projectDir, "project.json");

  fs.writeFileSync(projectPath, JSON.stringify(projectMeta, null, 2), "utf8");
  if (!fs.existsSync(biblePath)) {
    const initialBible = {
      series_title: args.title,
      completed_episodes: 0,
      characters: [],
      relationships: [],
      lore_ledger: [],
      running_gags: [],
      location_blueprints: [],
      next_episode_plan: "",
      updated_at: new Date().toISOString(),
    };
    fs.writeFileSync(biblePath, JSON.stringify(initialBible, null, 2), "utf8");
  }

  return {
    data: {
      status: "INITIALIZED",
      project_dir: projectDir,
      project_json: projectPath,
      franchise_bible_json: biblePath,
      directories: subdirs.map((s) => path.join(projectDir, s)),
    },
  };
}

function franchiseMemory(args) {
  const projectDir = path.resolve(args.project_dir);
  const biblePath = path.join(projectDir, "bible", "franchise-bible.json");
  if (!fs.existsSync(biblePath)) {
    return {
      isError: true,
      data: {
        error: `franchise-bible.json not found at ${biblePath}. Run uaas_init_project first.`,
      },
    };
  }

  const current = JSON.parse(fs.readFileSync(biblePath, "utf8"));
  if (args.action === "get") {
    return { data: { bible_path: biblePath, franchise_bible: current } };
  }

  const updated = {
    ...current,
    ...(args.patch || {}),
    updated_at: new Date().toISOString(),
  };
  fs.writeFileSync(biblePath, JSON.stringify(updated, null, 2), "utf8");
  return {
    data: {
      status: "UPDATED",
      bible_path: biblePath,
      franchise_bible: updated,
    },
  };
}

function audioMasterClock(args) {
  const ffprobePath = whichBinary("ffprobe");
  const ffmpegPath = whichBinary("ffmpeg");
  if (!ffprobePath) {
    return {
      isError: true,
      data: { error: "ffprobe is not installed. Install FFmpeg to use uaas_audio_master_clock." },
    };
  }

  const fps = Number(args.fps || 30);
  const segments = Array.isArray(args.segments) ? args.segments : [];
  if (segments.length === 0) {
    return { isError: true, data: { error: "segments array must contain at least 1 audio item." } };
  }

  let cursorSec = 0;
  const timeline = [];
  const fullLipSyncExport = [];
  const srtBlocks = [];

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const absPath = path.resolve(seg.audio_path);
    if (!fs.existsSync(absPath)) {
      return { isError: true, data: { error: `Audio file not found: ${absPath}` } };
    }

    const probe = runBinary(ffprobePath, [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      absPath,
    ]);
    if (!probe.ok || !probe.stdout) {
      return { isError: true, data: { error: `ffprobe failed on ${absPath}: ${probe.stderr}` } };
    }

    const durationSec = Number.parseFloat(probe.stdout);
    const startSec = cursorSec;
    const endSec = startSec + durationSec;

    // Extract lightweight RMS lip-sync envelope via ffmpeg PCM s16le if ffmpeg is available
    let lipSyncSummary = null;
    if (ffmpegPath) {
      try {
        const sampleRate = 8000;
        const pcmBuf = execFileSync(
          ffmpegPath,
          ["-v", "error", "-i", absPath, "-ac", "1", "-ar", String(sampleRate), "-f", "s16le", "pipe:1"],
          { maxBuffer: 50 * 1024 * 1024, timeout: 15000 }
        );
        const samplesPerFrame = Math.max(1, Math.floor(sampleRate / fps));
        const totalSamples = Math.floor(pcmBuf.length / 2);
        const states = [];
        let closedCount = 0;
        let halfCount = 0;
        let openCount = 0;

        for (let offset = 0; offset < totalSamples; offset += samplesPerFrame) {
          const end = Math.min(totalSamples, offset + samplesPerFrame);
          let sumSq = 0;
          for (let s = offset; s < end; s++) {
            const v = pcmBuf.readInt16LE(s * 2) / 32768;
            sumSq += v * v;
          }
          const rms = Math.sqrt(sumSq / Math.max(1, end - offset));
          let state = "closed";
          if (rms >= 0.08) {
            state = "open";
            openCount++;
          } else if (rms >= 0.025) {
            state = "half";
            halfCount++;
          } else {
            closedCount++;
          }
          states.push(state);
        }
        lipSyncSummary = {
          fps,
          total_frames: states.length,
          distribution: { closed: closedCount, half: halfCount, open: openCount },
          sample_first_15_frames: states.slice(0, 15),
        };
        fullLipSyncExport.push({
          index: i + 1,
          speaker: seg.speaker || "NARRATOR",
          start_ms: Math.round(startSec * 1000),
          end_ms: Math.round(endSec * 1000),
          frames: states,
        });
      } catch {
        lipSyncSummary = { note: "PCM RMS extraction skipped" };
      }
    }

    timeline.push({
      index: i + 1,
      speaker: seg.speaker || "NARRATOR",
      audio_path: absPath,
      start_ms: Math.round(startSec * 1000),
      end_ms: Math.round(endSec * 1000),
      duration_ms: Math.round(durationSec * 1000),
      text: seg.text,
      lip_sync: lipSyncSummary,
    });

    srtBlocks.push(
      `${i + 1}\n${formatSrtTime(startSec)} --> ${formatSrtTime(endSec)}\n${seg.text}\n`
    );

    const gapMs = Number(seg.gap_after_ms ?? 250);
    cursorSec = endSec + Math.max(0, gapMs) / 1000;
  }

  let srtWritten = null;
  if (args.srt_output_path) {
    const outPath = path.resolve(args.srt_output_path);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, srtBlocks.join("\n"), "utf8");
    srtWritten = outPath;
  }

  let lipsyncWritten = null;
  if (args.lipsync_output_path) {
    const lsPath = path.resolve(args.lipsync_output_path);
    fs.mkdirSync(path.dirname(lsPath), { recursive: true });
    fs.writeFileSync(
      lsPath,
      JSON.stringify(
        {
          fps,
          total_duration_ms: Math.round(cursorSec * 1000),
          segments: fullLipSyncExport,
        },
        null,
        2
      ),
      "utf8"
    );
    lipsyncWritten = lsPath;
  }

  return {
    data: {
      master_clock_fps: fps,
      sync_tolerance_ms: "<= 50ms (Audio-First Single Master Clock)",
      total_duration_ms: Math.round(cursorSec * 1000),
      segment_count: timeline.length,
      srt_output_path: srtWritten,
      lipsync_output_path: lipsyncWritten,
      timeline,
    },
  };
}

function qcInspectMp4(args) {
  const ffprobePath = whichBinary("ffprobe");
  const ffmpegPath = whichBinary("ffmpeg");
  if (!ffprobePath) {
    return {
      isError: true,
      data: { error: "ffprobe is not installed. Install FFmpeg to run uaas_qc_inspect_mp4." },
    };
  }

  const mp4Path = path.resolve(args.mp4_path);
  if (!fs.existsSync(mp4Path)) {
    return {
      data: {
        verdict: "FAIL_NEEDS_FIX",
        mp4_path: mp4Path,
        failures: ["File does not exist on disk."],
      },
    };
  }

  const stat = fs.statSync(mp4Path);
  const probe = runBinary(ffprobePath, [
    "-v",
    "error",
    "-print_format",
    "json",
    "-show_format",
    "-show_streams",
    mp4Path,
  ]);
  if (!probe.ok) {
    return {
      data: {
        verdict: "FAIL_NEEDS_FIX",
        mp4_path: mp4Path,
        failures: [`ffprobe error: ${probe.stderr}`],
      },
    };
  }

  const meta = JSON.parse(probe.stdout);
  const vStream = (meta.streams || []).find((s) => s.codec_type === "video");
  const aStream = (meta.streams || []).find((s) => s.codec_type === "audio");
  const durationSec = Number.parseFloat(meta.format?.duration || "0");

  const failures = [];
  const warnings = [];

  if (stat.size === 0) failures.push("File size is 0 bytes.");
  if (!vStream) failures.push("Missing video stream.");
  if (!aStream) warnings.push("No audio stream detected.");

  let actualRatio = "unknown";
  if (vStream?.width && vStream?.height) {
    const r = vStream.width / vStream.height;
    if (Math.abs(r - 16 / 9) < 0.05) actualRatio = "16:9";
    else if (Math.abs(r - 9 / 16) < 0.05) actualRatio = "9:16";
    else if (Math.abs(r - 1) < 0.05) actualRatio = "1:1";
    else actualRatio = `${vStream.width}:${vStream.height}`;

    if (args.expected_aspect_ratio && args.expected_aspect_ratio !== "any" && actualRatio !== args.expected_aspect_ratio) {
      failures.push(`Aspect ratio mismatch: expected ${args.expected_aspect_ratio}, got ${actualRatio} (${vStream.width}x${vStream.height}).`);
    }
    if (vStream.codec_name !== "h264") {
      warnings.push(`Video codec is ${vStream.codec_name} (recommended: h264).`);
    }
    if (vStream.pix_fmt !== "yuv420p") {
      warnings.push(`Pixel format is ${vStream.pix_fmt} (recommended: yuv420p for universal playback).`);
    }
  }

  const effectiveMinDuration =
    args.min_duration_seconds ??
    (args.target_duration_seconds ? Number((args.target_duration_seconds * 0.9).toFixed(2)) : null);
  if (effectiveMinDuration && durationSec < effectiveMinDuration) {
    failures.push(
      `FATAL DURATION UNDER-DELIVERY: Actual duration ${durationSec.toFixed(2)}s is below required minimum ${effectiveMinDuration}s (90% floor). Expand scenes/reels before delivering.`
    );
  }
  if (args.max_duration_seconds && durationSec > args.max_duration_seconds) {
    failures.push(`Duration ${durationSec.toFixed(2)}s exceeds max cap ${args.max_duration_seconds}s.`);
  }

  let loudness = null;
  let blackFramesDetected = 0;
  let longSilencesDetected = 0;
  if (ffmpegPath && aStream) {
    const loudRes = runBinary(
      ffmpegPath,
      ["-i", mp4Path, "-af", "ebur128=peak=true", "-f", "null", "-"],
      30000
    );
    const combined = `${loudRes.stdout}\n${loudRes.stderr}`;
    const iMatch = combined.match(/I:\s*(-?\d+(?:\.\d+)?)\s*LUFS/);
    const truePeakMatch =
      combined.match(/True peak:\s*[\r\n]+\s*Peak:\s*(-?\d+(?:\.\d+)?)\s*dBFS/i) ||
      combined.match(/Peak:\s*(-?\d+(?:\.\d+)?)\s*dBFS/i);
    if (iMatch) {
      const lufs = Number.parseFloat(iMatch[1]);
      const truePeak = truePeakMatch ? Number.parseFloat(truePeakMatch[1]) : null;
      loudness = {
        integrated_lufs: lufs,
        true_peak_dbfs: truePeak,
        target_lufs: -14,
      };
      if (lufs < -24 || lufs > -9) {
        warnings.push(`Integrated loudness ${lufs} LUFS deviates significantly from -14 LUFS target.`);
      }
      if (truePeak !== null && truePeak > -1.0) {
        warnings.push(`Audio true peak ${truePeak} dBFS exceeds -1.0 dBTP ceiling (clipping risk).`);
      }
    }
  }
  if (ffmpegPath && durationSec >= 3.0) {
    if (vStream) {
      const blkRes = runBinary(
        ffmpegPath,
        ["-i", mp4Path, "-vf", "blackdetect=d=0.5:pix_th=0.10", "-an", "-f", "null", "-"],
        30000
      );
      const blkMatches = `${blkRes.stdout}\n${blkRes.stderr}`.match(/black_start:/g);
      blackFramesDetected = blkMatches ? blkMatches.length : 0;
      if (blackFramesDetected > 0) {
        warnings.push(`Detected ${blackFramesDetected} black-frame segment(s) >= 0.5s (verify intentional fade/cut).`);
      }
    }
    if (aStream) {
      const silRes = runBinary(
        ffmpegPath,
        ["-i", mp4Path, "-af", "silencedetect=noise=-45dB:d=2.5", "-vn", "-f", "null", "-"],
        30000
      );
      const silMatches = `${silRes.stdout}\n${silRes.stderr}`.match(/silence_start:/g);
      longSilencesDetected = silMatches ? silMatches.length : 0;
      if (longSilencesDetected > 0) {
        warnings.push(`Detected ${longSilencesDetected} dead-air silence segment(s) >= 2.5s (verify intentional dramatic silence).`);
      }
    }
  }

  return {
    data: {
      verdict: failures.length === 0 ? "PASS" : "FAIL_NEEDS_FIX",
      mp4_path: mp4Path,
      file_size_bytes: stat.size,
      duration_seconds: Number(durationSec.toFixed(2)),
      video: vStream
        ? {
            codec: vStream.codec_name,
            width: vStream.width,
            height: vStream.height,
            aspect_ratio: actualRatio,
            pix_fmt: vStream.pix_fmt,
            avg_frame_rate: vStream.avg_frame_rate,
            color_space: vStream.color_space || "unspecified",
            color_transfer: vStream.color_transfer || "unspecified",
            color_primaries: vStream.color_primaries || "unspecified",
          }
        : null,
      audio: aStream
        ? {
            codec: aStream.codec_name,
            sample_rate: aStream.sample_rate,
            channels: aStream.channels,
          }
        : null,
      loudness,
      defect_scan: {
        black_segments_ge_0_5s: blackFramesDetected,
        silence_segments_ge_2_5s: longSilencesDetected,
      },
      failures,
      warnings,
    },
  };
}

function buildMasterPrompt(args) {
  const ratioRule =
    args.aspect_ratio === "16:9"
      ? "16:9 (1920x1080, 30fps) + 1 actively recomposed 9:16 vertical teaser (1080x1920, NO naive crop)"
      : args.aspect_ratio === "9:16"
        ? "9:16 (1080x1920, 30fps) ONLY — DO NOT generate an extra teaser"
        : `${args.aspect_ratio} exact ratio`;

  const veoRule =
    args.hybrid_veo_mode === "pro_1_clip"
      ? "Hybrid Veo Pro Ultra-Saver: MAX 1 Veo clip (8s) anchored to QC-passed Nano Banana First-Frame (MAX_VEO_RETRIES=0), sliced/looped via FFmpeg, Veo audio muted & overridden with UAAS Dolby Audio, auto-fallback to 2.5D."
      : args.hybrid_veo_mode === "ultra_2_4_clips"
        ? "Hybrid Veo Ultra Cinema: 2–4 Veo clips max for Hero Shots/Living Backdrops; dialogue scenes remain 100% 2.5D Audio-First."
        : "0 Veo clips: 100% Nano Banana layered assets + code-driven 2.5D Virtual 3D Camera animation.";

  const charList =
    Array.isArray(args.characters) && args.characters.length > 0
      ? args.characters.map((c, idx) => `  ${idx + 1}. ${c}`).join("\n")
      : "  (Define exact user-chosen character names & visual/voice anchors before rendering)";

  const prompt = [
    `Create a studio-grade ${args.genre} animated video titled "${args.title}".`,
    "",
    "TECHNICAL SPECIFICATIONS & LOCKED RULES:",
    `- Aspect Ratio & Deliverables: ${ratioRule}`,
    `- Target Duration: ${args.duration}`,
    `- Language & Speech Register Lock: ${args.language}${args.indonesian_register ? ` (${args.indonesian_register} — ZERO stiff textbook slip-back)` : ""}`,
    `- Visual Style: ${args.visual_style} (Anti-AI-Slop tactile craft, Three-Point lighting, Colorist LUT + Skin-Tone Protection, 1/2/3-point perspective)`,
    `- Video Method: ${veoRule}`,
    "- Audio & Lip-Sync: Audio-First Single Master Clock (generate voice first, derive scene timing, subtitles & RMS lip-sync <= 50ms), Expressive Human Voice Acting (zero flat TTS, zero mispronunciation), 4-Layer Dolby-Style Mix normalized to -14 LUFS (-1.0 dBTP).",
    "- Safety & Accessibility: ZERO NSFW/SARA/Judol/Scams/Deepfakes; 100% mute-proof subtitles inside platform safe zones; WCAG flash guard <= 3 flashes/sec.",
    "- Live Progress Tracker (MANDATORY): Display 1-line human-readable progress updates ([10%] Audio Clock -> [25%] Visual Assets -> [40%] 2.5D/3D Camera & Lip-Sync -> [55%] Stage-1 QC -> [75%] Parallel Render & Color Grade -> [88%] 4-Layer Audio & Subtitles -> [95%] Stage-2 QC -> [100%] Final MP4) with ZERO raw code leaks.",
    "",
    "LOCKED CHARACTER ROSTER (EXACT SPELLINGS):",
    charList,
    "",
    "STORY OUTLINE / BEATS:",
    args.story_outline || "(Expand into full scene-by-scene film screenplay with natural dialogue, acting beats, [CAM], [LIGHT], [BGM], [AMB], and [SFX] cues.)",
    "",
    "MANDATORY 8-DEPARTMENT QC GATE:",
    "Audit Art/Continuity, Lighting/Props, Camera/Living Motion & Lip-Sync (<= 50ms), Compositing/Color Grade, 4-Layer Audio/Pronunciation, Subtitles/Safe Margins, Story/Safety/Facts, and Technical MP4 (-14 LUFS, H.264 yuv420p) before delivering the verified MP4.",
  ].join("\n");

  return { data: { master_execution_prompt: prompt } };
}

function blenderRender(args) {
  const blenderPath = findBlenderBinary();
  const scriptPath = path.resolve(args.script_path);
  const starterTemplate = path.join(REPO_ROOT, "mcp-server", "src", "blender-stage-template.py");

  const cliArgs = ["--background"];
  if (args.blend_file) {
    cliArgs.push(path.resolve(args.blend_file));
  }
  cliArgs.push("--python", scriptPath);
  if (args.output_path) {
    cliArgs.push("--", "--output", path.resolve(args.output_path));
  }

  if (args.dry_run) {
    return {
      data: {
        status: "DRY_RUN",
        blender_detected: Boolean(blenderPath),
        blender_path: blenderPath,
        starter_template: starterTemplate,
        command: [blenderPath || "blender", ...cliArgs],
      },
    };
  }

  if (!blenderPath) {
    return {
      isError: true,
      data: {
        error: "Blender is not installed yet. Download Blender (Apple Silicon/Windows/Linux) from https://www.blender.org/download/ and install it to /Applications/Blender.app (macOS) or PATH.",
        starter_template: starterTemplate,
      },
    };
  }

  if (!fs.existsSync(scriptPath)) {
    return {
      isError: true,
      data: {
        error: `Blender script not found: ${scriptPath}`,
        starter_template: starterTemplate,
      },
    };
  }

  const timeoutMs = Math.max(10000, Number(args.timeout_seconds || 600) * 1000);
  const res = runBinary(blenderPath, cliArgs, timeoutMs);
  const outExists = args.output_path ? fs.existsSync(path.resolve(args.output_path)) : null;

  return {
    isError: !res.ok,
    data: {
      status: res.ok ? "RENDER_COMPLETE" : "RENDER_FAILED",
      blender_path: blenderPath,
      script_path: scriptPath,
      output_path: args.output_path ? path.resolve(args.output_path) : null,
      output_verified_on_disk: outExists,
      stdout_tail: res.stdout.slice(-1200),
      stderr_tail: res.stderr.slice(-1200),
    },
  };
}

function wrapPcmAsWav(pcmBuffer, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

const GEMINI_MALE_VOICES = new Set([
  "puck", "charon", "fenrir", "orus", "alnilam", "algieba", "enceladus", "iapetus", "umbriel", "rasalgethi", "algenib", "achird", "zubenelgenubi", "sadachbia", "sadaltager", "schedar",
]);
const GEMINI_FEMALE_VOICES = new Set([
  "kore", "aoede", "zephyr", "leda", "callirrhoe", "autonoe", "despina", "erinome", "laomedeia", "achernar", "gacrux", "pulcherrima", "vindemiatrix", "sulafat",
]);

async function geminiTts(args) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  const outPath = path.resolve(args.output_wav_path);
  const model = args.model || "gemini-2.5-flash-preview-tts";
  const voiceName = args.voice_name || "Puck";
  const voiceLower = voiceName.toLowerCase();

  // Strict Gender-to-Voice Guard (ZERO gender-swap — single-speaker AND multi-speaker!)
  const isMultiSpeaker = Array.isArray(args.speakers) && args.speakers.length === 2;
  if (isMultiSpeaker) {
    for (const sp of args.speakers) {
      const spVoice = String(sp.voice_name || "").toLowerCase();
      if (sp.gender === "male" && GEMINI_FEMALE_VOICES.has(spVoice)) {
        return {
          isError: true,
          data: {
            status: "GENDER_VOICE_MISMATCH",
            error: `BLOCKED: Male speaker '${sp.speaker}' was assigned female voice '${sp.voice_name}'. Use a MALE voice instead (e.g., Puck, Charon, Fenrir, Orus, Alnilam).`,
          },
        };
      }
      if (sp.gender === "female" && GEMINI_MALE_VOICES.has(spVoice)) {
        return {
          isError: true,
          data: {
            status: "GENDER_VOICE_MISMATCH",
            error: `BLOCKED: Female speaker '${sp.speaker}' was assigned male voice '${sp.voice_name}'. Use a FEMALE voice instead (e.g., Kore, Aoede, Zephyr, Leda, Callirrhoe).`,
          },
        };
      }
    }
  } else {
    if (args.character_gender === "male" && GEMINI_FEMALE_VOICES.has(voiceLower)) {
      return {
        isError: true,
        data: {
          status: "GENDER_VOICE_MISMATCH",
          error: `BLOCKED: Male character was assigned female voice '${voiceName}'. Use a MALE voice instead (e.g., Puck, Charon, Fenrir, Orus, Alnilam).`,
        },
      };
    }
    if (args.character_gender === "female" && GEMINI_MALE_VOICES.has(voiceLower)) {
      return {
        isError: true,
        data: {
          status: "GENDER_VOICE_MISMATCH",
          error: `BLOCKED: Female character was assigned male voice '${voiceName}'. Use a FEMALE voice instead (e.g., Kore, Aoede, Zephyr, Leda, Callirrhoe).`,
        },
      };
    }
  }

  const promptText = args.acting_direction
    ? `${args.acting_direction}:\n${args.text}`
    : args.text;

  const speechConfig = isMultiSpeaker
    ? {
        multiSpeakerVoiceConfig: {
          speakerVoiceConfigs: args.speakers.map((s) => ({
            speaker: s.speaker,
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: s.voice_name },
            },
          })),
        },
      }
    : {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      };

  const payload = {
    contents: [{ role: "user", parts: [{ text: promptText }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig,
    },
  };

  if (args.dry_run) {
    return {
      data: {
        status: "DRY_RUN",
        model,
        mode: isMultiSpeaker ? "multi_speaker" : "single_speaker",
        api_key_detected: Boolean(apiKey),
        output_wav_path: outPath,
        payload,
      },
    };
  }

  if (!apiKey) {
    return {
      isError: true,
      data: {
        error: "GEMINI_API_KEY is not set in MCP env. Add GEMINI_API_KEY to ~/.gemini/config/mcp_config.json or claude_desktop_config.json.",
      },
    };
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  try {
    const resp = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(payload),
    });

    const json = await resp.json();
    if (!resp.ok) {
      return {
        isError: true,
        data: {
          status: "API_ERROR",
          http_status: resp.status,
          model,
          error: json?.error?.message || JSON.stringify(json),
        },
      };
    }

    const parts = json?.candidates?.[0]?.content?.parts || [];
    const audioPart = parts.find((p) => p?.inlineData?.data);
    if (!audioPart) {
      return {
        isError: true,
        data: { status: "NO_AUDIO_RETURNED", model, response_preview: JSON.stringify(json).slice(0, 600) },
      };
    }

    const mime = String(audioPart.inlineData.mimeType || "audio/L16;codec=pcm;rate=24000");
    const rawBuf = Buffer.from(audioPart.inlineData.data, "base64");
    let finalBuf = rawBuf;

    if (/pcm|L16/i.test(mime)) {
      const rateMatch = mime.match(/rate=(\d+)/i);
      const sampleRate = rateMatch ? Number.parseInt(rateMatch[1], 10) : 24000;
      finalBuf = wrapPcmAsWav(rawBuf, sampleRate, 1, 16);
    }

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalBuf);

    return {
      data: {
        status: "AUDIO_GENERATED",
        model,
        mode: isMultiSpeaker ? "multi_speaker" : "single_speaker",
        mime_type: mime,
        output_wav_path: outPath,
        file_size_bytes: finalBuf.length,
      },
    };
  } catch (err) {
    return {
      isError: true,
      data: { status: "NETWORK_ERROR", model, error: String(err?.message || err) },
    };
  }
}

function creatorProfile(args) {
  const profilePath = args.profile_path
    ? path.resolve(args.profile_path)
    : path.join(os.homedir(), ".uaas", "creator-profile.json");

  const emptyProfile = {
    uaas_version: "12.0.0",
    total_projects: 0,
    favorite_genres: {},
    favorite_visual_styles: {},
    favorite_aspect_ratios: {},
    preferred_language_register: null,
    favorite_characters: [],
    past_topics: [],
    updated_at: null,
  };

  if (args.action === "reset") {
    if (fs.existsSync(profilePath)) fs.unlinkSync(profilePath);
    return { data: { status: "RESET", profile_path: profilePath, profile: emptyProfile } };
  }

  let current = { ...emptyProfile };
  if (fs.existsSync(profilePath)) {
    try {
      current = { ...emptyProfile, ...JSON.parse(fs.readFileSync(profilePath, "utf8")) };
    } catch {
      current = { ...emptyProfile };
    }
  }

  if (args.action === "get") {
    const topGenre = Object.entries(current.favorite_genres).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
    const topStyle = Object.entries(current.favorite_visual_styles).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
    const topRatio = Object.entries(current.favorite_aspect_ratios).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
    return {
      data: {
        profile_path: profilePath,
        has_history: current.total_projects > 0,
        summary: {
          top_genre: topGenre,
          top_visual_style: topStyle,
          top_aspect_ratio: topRatio,
          preferred_language_register: current.preferred_language_register,
          recent_topics: current.past_topics.slice(-10),
        },
        profile: current,
      },
    };
  }

  const proj = args.project || {};
  current.total_projects += 1;
  if (proj.genre) {
    current.favorite_genres[proj.genre] = (current.favorite_genres[proj.genre] || 0) + 1;
  }
  if (proj.visual_style) {
    current.favorite_visual_styles[proj.visual_style] = (current.favorite_visual_styles[proj.visual_style] || 0) + 1;
  }
  if (proj.aspect_ratio) {
    current.favorite_aspect_ratios[proj.aspect_ratio] = (current.favorite_aspect_ratios[proj.aspect_ratio] || 0) + 1;
  }
  if (proj.language_register) {
    current.preferred_language_register = proj.language_register;
  }
  if (Array.isArray(proj.characters)) {
    const mergedChars = new Set([...current.favorite_characters, ...proj.characters]);
    current.favorite_characters = Array.from(mergedChars).slice(-20);
  }
  if (proj.topic_summary) {
    current.past_topics.push({
      topic: proj.topic_summary,
      genre: proj.genre || null,
      date: new Date().toISOString().slice(0, 10),
    });
    current.past_topics = current.past_topics.slice(-50);
  }
  current.updated_at = new Date().toISOString();

  fs.mkdirSync(path.dirname(profilePath), { recursive: true });
  fs.writeFileSync(profilePath, JSON.stringify(current, null, 2), "utf8");

  return {
    data: {
      status: "RECORDED",
      profile_path: profilePath,
      profile: current,
    },
  };
}
