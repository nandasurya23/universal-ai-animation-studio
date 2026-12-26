# Blender 2.5D Cinema Stage & EEVEE Auto-Render Engine (UAAS v11.1 — Local Antigravity / MCP Specification)

> **Purpose:** Combine the stunning art quality of **Nano Banana layered assets** (Pixar 3D, 3D Ultra-Realistic CGI, Anime Ufotable, Ghibli, Spider-Verse) with a **real 3D Blender EEVEE stage** running headlessly (`blender --background --python ...`) on the user's machine — delivering genuine 3D camera optics, true optical bokeh, real volumetric lighting/god rays, 2.5D mesh/bone rigging, and 3D particle physics with zero manual Blender clicking.
>
> **Platform Scope:** Applies to **Local Execution Environments** (**Antigravity**, **Claude Desktop**, **Claude Code**, **OpenAI Codex CLI** via `uaas-mcp`). *(For **Gemini Apps Web/Mobile**, remain 100% native inside Gemini Tab Task with zero third-party apps.)*

---

## 1. Nano Banana → Blender 2.5D Multi-Plane Diorama Pipeline
1. **Audio-First Master Clock:** Generate all dialogue/narration audio first (`edge-tts` / voice API) and run `uaas_audio_master_clock` to lock exact millisecond durations, 24/30fps RMS lip-sync states (`closed`/`half`/`open`), and `.srt` subtitles.
2. **Layered Asset Generation (Nano Banana):** Generate clean RGBA transparent layers (Far Background Sky/City, Midground Room/Set, Hero Props, Character Pose/Expression/Mouth layers, Near Foreground framing).
3. **Headless 3D Stage Construction (`bpy`):**
   - Place each RGBA layer as a shadeless-or-lit textured plane at true 3D depth coordinates (`Y = 0m` Foreground → `Y = 2.5m` Hero Character → `Y = 5.0m` Midground Set → `Y = 12–20m` Far Background).
   - Enable `Alpha Blend` / `Alpha Clip` cleanly with zero white halo artifacts.

## 2. True 3D Camera Optics & Optical Depth-of-Field (Bokeh)
- Use real Blender physical camera lenses (`24mm` Wide Establishing, `50mm` Natural Cinema, `85mm` Portrait Close-Up).
- Enable **real optical Depth-of-Field (`dof.use_dof = True`)** with `focus_object` locked to the active speaker (automatically shifting focus in `0.4s` on speaker changes!).
- Keep camera orbit/pan within **±25°–35°** for 2.5D layered planes so parallax feels deeply 3D without exposing flat plane edges.

## 3. 2.5D Mesh Subdivision & Armature/Lattice Rigging
- Subdivide character planes cleanly (`16x16` grid) and drive organic living motion via Blender **Lattice / Armature bones / Wave modifiers**:
  - Breathing chest expansion, weighted head/shoulder nods, gentle hair/cloak wind ripple, and squash-and-stretch anticipation.
  - Drive lip-sync cleanly by swapping character mouth-state texture frames (or blending lower-face material alpha for 3D Ultra-Realistic) directly from the JSON envelope produced by `uaas_audio_master_clock` (`<= 50ms` sync).

## 4. Real EEVEE 3D Lighting, Rim Light & Volumetric Atmosphere
- Light the 2.5D stage with genuine 3D lights computed on GPU (Apple Silicon Metal / CUDA / Vulkan):
  - Motivated **Area Key Light**, tinted **Fill Light**, crisp **Back Rim Spot** catching character silhouettes, **Volumetric World Scatter** (subtle god rays & atmospheric haze), and **Emission Bloom/Glare** on magic, screens, or neon signs.

## 5. True 3D Particle Systems (In Front Of & Behind Camera)
- Spawn real 3D particles passing seamlessly across depth planes: falling rain streaks, drifting cherry-blossom petals, rising fire embers, dust motes in sunbeams, or angular **Yutapon debris cubes** on anime/action impacts.

## 6. 8 GB RAM & Apple Silicon Optimization (Chunked 60–90s Scene Renders)
- **Engine Auto-Selection:** Automatically select `BLENDER_EEVEE_NEXT` (Blender 4.2+) or `BLENDER_EEVEE` (Blender 3.x–4.1) with **16–32 render samples** and **24 fps** (cinema/anime standard — 20% faster than 30 fps) or **30 fps**.
- **Mandatory Chunked Rendering for Long / 10-Min Episodes:** Split 5–15 minute episodes into **60–90 second scene scripts** (`scene_01.py`, `scene_02.py`, ...), render each scene in a fresh `blender --background` process (freeing RAM cleanly between scenes), and stitch losslessly via **FFmpeg `concat`** + 4-Layer Dolby Audio (`-14 LUFS`) + subtitles.
- **Hybrid Speed Option:** Render calm dialogue beats via fast Python/FFmpeg and render Opening Hooks, Establishing Shots, Magic/Action Peaks, and Climaxes in **Blender EEVEE** — achieving feature-film richness in half the render time!

## 7. Cross-Episode `.blend` Stage & Asset Bank Reuse
- Save master recurring locations (`office_stage.blend`, `dojo_stage.blend`, `stadium_stage.blend`) inside the project's `bible/` or `scenes/` folder so Episode 2–50 reuse the exact same lighting, camera rigs, and 3D room layout at 2x–3x speed.
