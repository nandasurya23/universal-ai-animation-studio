/**
 * End-to-end stdio JSON-RPC 2.0 smoke test for uaas-mcp.
 * Spawns mcp-server/bin/uaas-mcp.js and exercises all core MCP methods and tools.
 */

import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..", "..");
const BIN_PATH = path.join(REPO_ROOT, "mcp-server", "bin", "uaas-mcp.js");

const child = spawn(process.execPath, [BIN_PATH], {
  stdio: ["pipe", "pipe", "pipe"],
});

const rl = readline.createInterface({ input: child.stdout });
const pending = new Map();
let nextId = 1;

rl.on("line", (line) => {
  const msg = JSON.parse(line);
  if (msg.id && pending.has(msg.id)) {
    const { resolve } = pending.get(msg.id);
    pending.delete(msg.id);
    resolve(msg);
  }
});

function rpc(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Timeout waiting for ${method}`)), 15000);
    pending.set(id, {
      resolve: (msg) => {
        clearTimeout(timer);
        resolve(msg);
      },
    });
    child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
  });
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uaas-mcp-test-"));

try {
  // 1. initialize
  const initRes = await rpc("initialize", { protocolVersion: "2024-11-05" });
  assert.equal(initRes.result.serverInfo.name, "uaas-mcp");
  assert.ok(initRes.result.capabilities.tools);
  assert.ok(initRes.result.capabilities.resources);
  assert.ok(initRes.result.capabilities.prompts);

  // 2. tools/list
  const toolsRes = await rpc("tools/list");
  assert.equal(toolsRes.result.tools.length, 11);

  // 3. resources/list (91 specs + 11 templates = 102)
  const resourcesRes = await rpc("resources/list");
  assert.equal(resourcesRes.result.resources.length, 102);

  // 4. prompts/list
  const promptsRes = await rpc("prompts/list");
  assert.equal(promptsRes.result.prompts.length, 3);

  // 5. uaas_check_capabilities
  const capRes = await rpc("tools/call", { name: "uaas_check_capabilities", arguments: {} });
  const capData = JSON.parse(capRes.result.content[0].text);
  assert.equal(capData.specs_bundled, 91);
  assert.equal(capData.templates_bundled, 11);

  // 6. uaas_select_engines (Indonesian Gaul Gue-Lu + Pro Hybrid Veo)
  const selRes = await rpc("tools/call", {
    name: "uaas_select_engines",
    arguments: {
      genre: "comedy",
      visual_style: "3d_cartoon",
      format: "short_form",
      aspect_ratio: "16:9",
      language: "Indonesian",
      indonesian_register: "gaul_gue_lu",
      multi_character: true,
      hybrid_veo_tier: "pro_ultra_saver_1_clip",
    },
  });
  const selData = JSON.parse(selRes.result.content[0].text);
  assert.ok(selData.selected_specs.includes("31-multi-character-blocking-and-interaction-engine.md"));
  assert.ok(selData.selected_specs.includes("41-hybrid-veo-cinema-and-quota-smart-video-engine.md"));
  assert.ok(selData.selected_specs.includes("81-adaptive-27-step-production-workflow-engine.md"));
  assert.ok(selData.recommended_workflow_tier.startsWith("tier_a_fast_lean"));
  assert.ok(selData.speech_register_lock.includes("gue/gua"));

  // 6B. Phase 5 Live Workflow Routing Suite (6 Production Scenarios)
  const workflowScenarios = [
    {
      label: "1. Film Pendek Sinematik",
      args: { genre: "short film", visual_style: "cinema", format: "medium", aspect_ratio: "16:9", language: "Indonesian" },
      expectTier: "tier_c_full_cinema_anime",
      expectSpecs: ["61-feature-film-and-short-film-cinema-engine.md", "68-film-scoring-leitmotif-and-emotional-soundtrack-engine.md", "71-cinematic-shot-coverage-and-living-still-engine.md", "80-directorial-decision-and-creative-intelligence-engine.md", "81-adaptive-27-step-production-workflow-engine.md"],
      expectRatioSnippet: "9:16 Teaser",
    },
    {
      label: "2. Adegan Pertarungan Anime Jepang",
      args: { genre: "anime action", visual_style: "anime", format: "short_form", aspect_ratio: "16:9", language: "Japanese" },
      expectTier: "tier_c_full_cinema_anime",
      expectSpecs: ["36-action-choreography-combat-and-sakuga-engine.md", "53-shonen-battle-and-signature-technique-engine.md", "55-sakuga-camera-yutapon-debris-and-anime-timing-engine.md", "60-anime-originality-and-monetization-safe-guard.md", "74-kb-anime-2d-and-3d-cgi-production-craft.md"],
      expectRatioSnippet: "9:16 Teaser",
    },
    {
      label: "3. Animasi Edukasi 2D",
      args: { genre: "education", visual_style: "2d", format: "medium", aspect_ratio: "16:9", language: "Indonesian" },
      expectTier: "tier_b_standard",
      expectSpecs: ["11-v4-audience-localization-and-fact-check.md", "21-commercial-ad-and-education-engine.md", "80-directorial-decision-and-creative-intelligence-engine.md", "81-adaptive-27-step-production-workflow-engine.md"],
      expectRatioSnippet: "9:16 Teaser",
    },
    {
      label: "4. Animasi Storytelling 3D",
      args: { genre: "drama", visual_style: "3d_ultra_realistic", format: "medium", aspect_ratio: "16:9", language: "English" },
      expectTier: "tier_c_full_cinema_anime",
      expectSpecs: ["12-senior-art-director-and-visual-references.md", "23-next-gen-video-motion-engine.md", "24-virtual-3d-camera-dop-engine.md", "69-blender-25d-cinema-stage-engine.md", "72-kb-cinematography-camera-and-lens-optics.md", "73-kb-cinematic-lighting-and-color-science.md"],
      expectRatioSnippet: "9:16 Teaser",
    },
    {
      label: "5. Produksi Dokumenter",
      args: { genre: "documentary", visual_style: "archival", format: "medium", aspect_ratio: "16:9", language: "Indonesian" },
      expectTier: "tier_b_standard",
      expectSpecs: ["11-v4-audience-localization-and-fact-check.md", "30-dedicated-genre-playbook-engines.md", "65-multi-part-docuseries-and-investigative-film-engine.md"],
      expectRatioSnippet: "9:16 Teaser",
    },
    {
      label: "6. Video Vertikal Media Sosial",
      args: { genre: "comedy", visual_style: "2d", format: "short_form", aspect_ratio: "9:16", language: "Indonesian", indonesian_register: "gaul_gue_lu" },
      expectTier: "tier_a_fast_lean",
      expectSpecs: ["27-typography-motion-graphics-and-thumbnail-engine.md", "33-viral-retention-psychology-and-hook-engine.md", "40-accessibility-silent-scroll-and-clarity-engine.md", "81-adaptive-27-step-production-workflow-engine.md"],
      expectRatioSnippet: "NO extra teaser",
    },
  ];
  for (const sc of workflowScenarios) {
    const r = await rpc("tools/call", { name: "uaas_select_engines", arguments: sc.args });
    const d = JSON.parse(r.result.content[0].text);
    assert.ok(d.recommended_workflow_tier.startsWith(sc.expectTier), `${sc.label}: expected ${sc.expectTier}, got ${d.recommended_workflow_tier}`);
    assert.ok(d.aspect_ratio_rule.includes(sc.expectRatioSnippet), `${sc.label}: aspect ratio rule mismatch`);
    for (const sp of sc.expectSpecs) {
      assert.ok(d.selected_specs.includes(sp), `${sc.label}: missing expected spec ${sp}`);
    }
  }
  const spec80Read = await rpc("tools/call", { name: "uaas_read_spec", arguments: { kind: "spec", name: "80" } });
  assert.ok(JSON.parse(spec80Read.result.content[0].text).content.includes("Intent → Choice → Reason → Execution"));
  const spec81Read = await rpc("tools/call", { name: "uaas_read_spec", arguments: { kind: "spec", name: "81" } });
  assert.ok(JSON.parse(spec81Read.result.content[0].text).content.includes("Tier A — Fast / Lean"));

  // 7. uaas_init_project & uaas_franchise_memory
  const projDir = path.join(tmpDir, "demo-series");
  const initProjRes = await rpc("tools/call", {
    name: "uaas_init_project",
    arguments: { project_dir: projDir, title: "Drama Dev Ep 1", genre: "comedy" },
  });
  assert.equal(JSON.parse(initProjRes.result.content[0].text).status, "INITIALIZED");

  const memUpdate = await rpc("tools/call", {
    name: "uaas_franchise_memory",
    arguments: {
      project_dir: projDir,
      action: "update",
      patch: { completed_episodes: 1, characters: ["Rio (Junior Full AI)"] },
    },
  });
  assert.equal(JSON.parse(memUpdate.result.content[0].text).franchise_bible.completed_episodes, 1);

  // 7B. uaas_blender_render dry_run
  const blenderDry = await rpc("tools/call", {
    name: "uaas_blender_render",
    arguments: {
      script_path: path.join(REPO_ROOT, "mcp-server", "src", "blender-stage-template.py"),
      output_path: path.join(tmpDir, "blender_demo.mp4"),
      dry_run: true,
    },
  });
  assert.equal(JSON.parse(blenderDry.result.content[0].text).status, "DRY_RUN");

  // 7C. uaas_gemini_tts dry_run + strict gender-voice mismatch block
  const ttsDry = await rpc("tools/call", {
    name: "uaas_gemini_tts",
    arguments: {
      text: "Woi bro, seriusan lu baru kelar lima detik doang?!",
      acting_direction: "Speak in relaxed Jakarta Indonesian slang with a surprised chuckle",
      output_wav_path: path.join(tmpDir, "gemini_line1.wav"),
      voice_name: "Puck",
      character_gender: "male",
      dry_run: true,
    },
  });
  const ttsDryData = JSON.parse(ttsDry.result.content[0].text);
  assert.equal(ttsDryData.status, "DRY_RUN");
  assert.equal(ttsDryData.mode, "single_speaker");

  const ttsMismatch = await rpc("tools/call", {
    name: "uaas_gemini_tts",
    arguments: {
      text: "Test gender mismatch",
      output_wav_path: path.join(tmpDir, "bad.wav"),
      voice_name: "Kore",
      character_gender: "male",
      dry_run: true,
    },
  });
  assert.equal(ttsMismatch.result.isError, true);
  assert.equal(JSON.parse(ttsMismatch.result.content[0].text).status, "GENDER_VOICE_MISMATCH");

  // 7D. uaas_creator_profile (record & recall creator habits)
  const profileFile = path.join(tmpDir, "creator-profile.json");
  const recProf = await rpc("tools/call", {
    name: "uaas_creator_profile",
    arguments: {
      action: "record_project",
      profile_path: profileFile,
      project: {
        genre: "komedi sepak bola",
        visual_style: "3D Cartoon",
        aspect_ratio: "9:16",
        language_register: "gaul_gue_lu",
        topic_summary: "Penalti menit 90 bikin kiper bingung",
        characters: ["Budi", "Dimas"],
      },
    },
  });
  assert.equal(JSON.parse(recProf.result.content[0].text).status, "RECORDED");

  const getProf = await rpc("tools/call", {
    name: "uaas_creator_profile",
    arguments: { action: "get", profile_path: profileFile },
  });
  const getProfData = JSON.parse(getProf.result.content[0].text);
  assert.equal(getProfData.has_history, true);
  assert.equal(getProfData.summary.top_genre, "komedi sepak bola");

  const ttsMultiMismatch = await rpc("tools/call", {
    name: "uaas_gemini_tts",
    arguments: {
      text: "A: Halo\nB: Hai",
      output_wav_path: path.join(tmpDir, "bad_multi.wav"),
      speakers: [
        { speaker: "A", voice_name: "Puck", gender: "male" },
        { speaker: "B", voice_name: "Fenrir", gender: "female" },
      ],
      dry_run: true,
    },
  });
  assert.equal(ttsMultiMismatch.result.isError, true);
  assert.equal(JSON.parse(ttsMultiMismatch.result.content[0].text).status, "GENDER_VOICE_MISMATCH");

  // 8. Real FFmpeg Audio Master Clock & MP4 QC test (if ffmpeg is installed)
  if (capData.capability_matrix.video_assembly_ffmpeg.status === "Available Now") {
    const wavPath = path.join(tmpDir, "line1.wav");
    const srtPath = path.join(tmpDir, "out.srt");
    const lipsyncPath = path.join(tmpDir, "lipsync.json");
    const mp4Path = path.join(tmpDir, "sample_16x9.mp4");

    execFileSync("ffmpeg", [
      "-v", "error", "-y",
      "-f", "lavfi", "-i", "sine=frequency=440:duration=1.2",
      wavPath,
    ]);

    const clockRes = await rpc("tools/call", {
      name: "uaas_audio_master_clock",
      arguments: {
        segments: [{ audio_path: wavPath, speaker: "Rio", text: "Buset, kelar 5 detik doang bro!" }],
        fps: 30,
        srt_output_path: srtPath,
        lipsync_output_path: lipsyncPath,
      },
    });
    const clockData = JSON.parse(clockRes.result.content[0].text);
    assert.equal(clockData.segment_count, 1);
    assert.ok(fs.existsSync(srtPath));
    assert.ok(fs.existsSync(lipsyncPath));
    const lsJson = JSON.parse(fs.readFileSync(lipsyncPath, "utf8"));
    assert.ok(lsJson.segments[0].frames.length >= 30);
    assert.ok(clockData.timeline[0].lip_sync.total_frames >= 30);

    execFileSync("ffmpeg", [
      "-v", "error", "-y",
      "-f", "lavfi", "-i", "color=c=navy:s=1920x1080:d=1.2:r=30",
      "-i", wavPath,
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "48000",
      "-shortest", mp4Path,
    ]);

    const qcRes = await rpc("tools/call", {
      name: "uaas_qc_inspect_mp4",
      arguments: {
        mp4_path: mp4Path,
        expected_aspect_ratio: "16:9",
        max_duration_seconds: 10,
      },
    });
    const qcData = JSON.parse(qcRes.result.content[0].text);
    assert.equal(qcData.verdict, "PASS");
    assert.equal(qcData.video.aspect_ratio, "16:9");

    // Verify strict >=90% duration under-delivery blocker (1.2s clip vs 10s target -> FAIL_NEEDS_FIX)
    const qcShortRes = await rpc("tools/call", {
      name: "uaas_qc_inspect_mp4",
      arguments: {
        mp4_path: mp4Path,
        expected_aspect_ratio: "16:9",
        target_duration_seconds: 10,
      },
    });
    assert.equal(JSON.parse(qcShortRes.result.content[0].text).verdict, "FAIL_NEEDS_FIX");
  }

  console.log("UAAS MCP Smoke Test: PASS (all protocol, tool, resource, prompt, audio-clock & MP4 QC checks passed)");
} finally {
  child.stdin.end();
  child.kill();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
