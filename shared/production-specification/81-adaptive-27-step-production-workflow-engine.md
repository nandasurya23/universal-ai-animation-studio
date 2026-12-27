# Adaptive 27-Step Professional Production Workflow Engine (Spec 81)

> **Purpose:** Map the complete **27-step professional audiovisual production pipeline** cleanly onto UAAS's existing **13 Macro-Stages** (`01-modes-and-workflow.md`) with **3 Adaptive Workflow Tiers** and **11 Production-Type Profiles** — so every project follows studio-grade structure **without forcing feature-film overhead onto a 30-second vertical video**, and **without ever claiming capabilities unsupported by active tools**.

---

## 1. Complete 27-Step Pipeline Mapped to UAAS 13 Macro-Stages

> **Critical UAAS Execution Rule (Audio-First Master Clock):** In logical studio planning, Voice/Dialogue is Step 17; during **automated execution**, UAAS runs **Step 17 (Dialogue & Voice Production)** *before* **Step 11 (Animatic)** and **Steps 15–16 (Video/Character Animation)** so exact millisecond durations drive scene timing, lip-sync (`<= 50ms`), and subtitles with zero drift.

| Step | Professional Stage | UAAS Macro-Stage & Owner | Input | Output | User Approval? | Quality Checkpoint |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Creative Brief** | Stage 1 (`creative-showrunner`) | User's raw idea / reference | Initial creative goals & constraints | No (1 Q/turn) | Scope & Safety check (`09`) |
| **2** | **Genre & Target Audience** | Stage 1 (`creative-showrunner`) | Step 1 goals | Locked genre, audience age tier, language & speech register | No | Register & Age-Tier check (`11`) |
| **3** | **Story Development** | Stage 2 (`creative-showrunner`) | Steps 1–2 + verified facts (if factual) | Premise, emotional arc, synopsis, character wants/flaws | No | Fact-check gate (`11`) & Story Doctor (`10`) |
| **4** | **Screenplay** | Stage 2–4 (`creative-showrunner` / `production-planner`) | Step 3 synopsis | `script.md` + `production-brief.md` + 5-Tier Capability Matrix | **YES (SINGLE APPROVAL GATE)** | Word-count floor (`>= 85%` of `135 wpm`) & Natural Speech check |
| **5** | **Scene Breakdown** | Stage 7 (`production-planner`) | Approved `production-brief.md` & `script.md` | `scene-breakdown.md` (runtime budget, locations, cast, teaser flags) | No | Runtime sum matches approved duration |
| **6** | **Visual Direction** | Stage 5 (`character-world-designer`) | Approved brief + open-source visual refs | Art direction lock, 60-30-10 palette, lighting philosophy | No | Anti-AI-Slop & reference alignment (`12`) |
| **7** | **Character Design** | Stage 5 (`character-world-designer`) | `script.md` + Step 6 direction | `character-bible.md` (10 attributes, silhouettes, exact names, anchors) | No | Exact custom name lock & anti-same-face check |
| **8** | **Environment Design** | Stage 5 (`character-world-designer`) | `script.md` + Step 6 direction | `world-bible.md` (Master Location Blueprints, Hero Props, lighting) | No | Perspective & spatial landmark lock (`29`) |
| **9** | **Style Bible** | Stage 5–6 (`character-world-designer` / `asset-production`) | Steps 6–8 | 1 verified **Style Frame** + Color Script + Franchise Bible JSON (if series) | No | Style Frame Pre-Production check (`75`) |
| **10** | **Storyboard** | Stage 7 (`animation-director`) | Steps 5, 7, 8, 9 | `storyboard.md` (beat framing + `9:16` teaser plan if `16:9` main) | No | Eye-Trace, 180° axis & `<= 15%` front-facing check (`71`) |
| **11** | **Animatic** | Stage 7–8 (`animation-director`) | Step 10 + Step 17 Audio Master Clock | Timed rough visual-audio timing preview *(Tier C / Long-Form only)* | No | Pacing & rhythm check before heavy render |
| **12** | **Shot List** | Stage 7 (`animation-director`) | `storyboard.md` | Ordered shot table (`S01-SH01..`) with exact durations & asset IDs | No | Every shot maps to verified asset IDs |
| **13** | **Cinematography Planning** | Stage 7 (`animation-director`) | Steps 10 & 12 | Per-shot `[IMAGE ANGLE] + Lens + 180° Gaze + [CAMERA PLAY]` lock | No | Anti-jargon justification check (`80`) |
| **14** | **Image Generation** | Stage 6 (`asset-production`) | Steps 7, 8, 9, 13 | `asset-list.md` + RGBA character sheets (2x3 grids), BGs, props, inserts | No | **Stage-1 Pre-Render QC:** Reject wrong-angle/drifted renders (`17`/`71`) |
| **15** | **Video Generation** | Stage 8 (`animation-director`) | Step 14 First-Frame anchors (if I2V/Veo active) | Verified I2V/Veo hero clips or living backdrops *(Optional; 0 clips on Free)* | No | Temporal/spatial consistency & quota check (`41`/`76`) |
| **16** | **Character Animation** | Stage 8 (`animation-director`) | Steps 14, 15 + Step 17 lip-sync JSON | Animated 2.5D/2D/Blender EEVEE scenes with RMS lip-sync (`<= 50ms`) | No | Zero static holds `> 4.5s`; organic easing (`18`/`69`) |
| **17** | **Dialogue & Voice Production** | Stage 9 (`audio-director`) *(Executes FIRST in Mode 2)* | Approved `script.md` + `character-bible.md` | `audio-plan.md` + WAV voice stems + `uaas_audio_master_clock` ms & `.srt` | No | **Gender-to-Voice Lock** & Zero-Mispronunciation check (`14`) |
| **18** | **Sound Effects & Foley** | Stage 9 (`audio-director`) | Step 12 Shot List + Step 16 timing | Grounded micro-foley + genre SFX cues & CC0 stems | No | Action-to-SFX alignment & stereo direction check (`77`) |
| **19** | **Music Scoring** | Stage 9 (`audio-director`) | Emotional arc + spotting sheet | Instrumental-only BGM stems / leitmotif cues (no competing vocals) | No | Mood transformation & silence-space check (`68`) |
| **20** | **Editing** | Stage 10 (`video-editor`) | Steps 15, 16, 17, 18, 19 | Rough Cut → Fine Cut → **Picture Lock** (Rule of Six, J/L-Cuts, Match Cuts) | No | Pacing, comedic/dramatic holds, sync integrity (`28`/`78`) |
| **21** | **Compositing & VFX** | Stage 10 (`video-editor`) | Step 20 Picture Lock + VFX loops | Layered composite (contact shadows `Multiply`, VFX `Screen`/`Add`, light wrap) | No | Zero white halo/alpha glitches; WCAG `<= 3 flashes/s` (`13`/`20`) |
| **22** | **Color Grading** | Stage 10 (`video-editor`) | Step 21 composite | Shot-to-shot color correction + global LUT + skin-tone protection + 2–5% grain | No | Skin-tone & mobile contrast guard (`26`/`73`) |
| **23** | **Continuity Review** | Stage 11 (`quality-controller`) | Step 22 graded timeline | **10-Point Continuity Audit** (Identity, Costume, Props, Env, Pos, Eye-Line, Dir, Light, Audio, Story) | No | Zero continuity breaks (`80`) |
| **24** | **Quality Control** | Stage 11 (`quality-controller`) | Graded & mixed MP4 | `quality-control-report.md` (8-Department Gate + 7 Fatal Blockers + `uaas_qc_inspect_mp4`) | No | **Stage-2 Post-Render QC** + Silent Auto-Fix loop (max 3 passes) |
| **25** | **Final Mastering** | Stage 10–12 (`video-editor` / `studio-orchestrator`) | QC-passed timeline | Verified **Main Video MP4** (`H.264 High`, `yuv420p`, `Rec.709`, `+faststart`, `-14 LUFS`, `-1.0 dBTP`) | No | Disk existence + playback & loudness verification |
| **26** | **Platform-Specific Export** | Stage 10 & 12 (`video-editor`) | Step 25 Master | Mandatory recomposed **`9:16` Teaser MP4** (ONLY if Main is `16:9`; omitted if Main is `9:16`) + `.srt` | No | Aspect ratio policy compliance (`02`) |
| **27** | **Distribution Preparation** | Stage 13 (`publishing-studio`) *(Optional)* | Verified `final-delivery-report.md` | Platform-tailored metadata, captions, chapters, thumbnail concept *(only if requested)* | Only if requested | Zero YouTube bias; references verified files only (`07`) |

---

## 2. Three Adaptive Workflow Tiers (Right-Sized to Every Project)

**NEVER force a 27-step feature-film workflow onto a simple 30-second social video.** Select the leanest tier that guarantees full quality during Stage 4 (`production-planner`):

- **Tier A — Fast / Lean (`15–90s` Reels, TikTok, Shorts, Simple Explainers):**
  - *Active Flow:* Steps `1–4` (quick discovery + compact brief) → `17` (Audio Master Clock) → `7/8/13` (merged concise anchor & angle lock) → `14` (key assets + 2x3 expression grid) → `16` (2.5D/Living-Still motion) → `18–22` (unified edit, 4-layer mix, LUT & safe-zone captions) → `24–26` (2-Stage QC + verified MP4).
  - *Skipped / Merged:* Separate Style Bible doc, standalone Animatic pass, Multi-Reel Mezzanine, optional Step 27 unless asked.
- **Tier B — Standard (`1–5 min` YouTube, 2D Edu, Explainer, Documentary):**
  - *Active Flow:* Steps `1–8` → `10/12/13` (storyboard + shot list + camera lock) → `17` (Audio Master Clock) → `14` (assets + 1 Style Frame) → `15` (optional Veo if Pro/Ultra) → `16` → `18–26` (full editing, VFX, grading, 10-Point Continuity, 8-Dept QC, Main + `9:16` teaser if `16:9`).
  - *Skipped:* Standalone Animatic unless complex choreography/long runtime requires timing validation.
- **Tier C — Full Cinema / Anime / 3D (`3–60m+` Cinematic Short Film, Japanese Anime, 3D Storytelling, Mini-Series):**
  - *Active Flow:* **All 26 core steps** (including dedicated Style Bible/Color Script, Audio-First Animatic timing check, Cinematography Planning, Continuity Review Step 23, chunked 60–90s Blender/parallel renders, and Multi-Reel Mastering if `> 15m`) + optional Step 27.

---

## 3. Eleven Production-Type Adaptive Workflow Profiles

| # | Production Type | Default Tier | Key Emphasized Steps | Skipped / Simplified Steps | Aspect Ratio & Teaser Policy | Primary QC & Capability Focus |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Film Pendek Sinematik** | Tier C | `3–4` (3-Act/subtext), `9` (Color Script), `10–13` (7-angle DoP), `19` (Leitmotif), `22` (Film LUT), `23` (10-Pt Continuity) | Skip viral retention gimmicks/karaoke captions | `16:9` (+ recomposed `9:16` teaser) or `2.39:1` | Emotional pacing, lighting/color lock, `-14 LUFS`, 0% robotic cuts |
| **2** | **Anime Jepang** | Tier C | `7` (Anime sub-style & originality guard `60`), `10–13` (Layout/Sakuga angles), `16` (on-twos vs on-ones + Yutapon), `17–19` (Seiyuu + Anime SFX), `21` (Satsuei glow) | Skip photoreal SSS/skin pores | `16:9` (+ `9:16` teaser) or `9:16` (no teaser) | Originality/monetization safety, WCAG flash `<= 3/s`, expressive Seiyuu |
| **3** | **Animasi Edukasi 2D** | Tier B | `3` (Mandatory Fact-Check + Feynman analogy `21`), `7` (friendly host/mascot), `14` (clean 2D/charts/flashcards), `17` (clear `115–135 wpm` VO), `21` (Motion Graphics) | Skip heavy 3D Blender/Chiaroscuro/Animatic | `16:9` (+ `9:16` teaser) or `9:16` (no teaser) | 100% factual accuracy, readable typography, zero clutter |
| **4** | **Animasi Storytelling 3D** | Tier C | `7–9` (3D PBR/SSS or Pixar Model Sheet + Style Frame), `13` (optical lens/DoF), `16` (Blender EEVEE 2.5D/3D + feathered mouth-blend if photoreal), `22` (`AgX` + Skin-Tone Guard) | Disable cartoon squash-stretch if 3D Ultra-Realistic | `16:9` (+ `9:16` teaser) or `9:16` | Zero waxy AI skin, zero 2D sticker mouths on 3D CGI, chunked RAM safety |
| **5** | **Dokumenter** | Tier B / C | `3` (Mandatory Web Fact-Check & verified sources `11`/`65`), `8` (era-authentic refs), `14` (archival 2.5D Ken Burns + timelines/maps), `17` (authoritative VO), `21` (evidence boards & reenactment labels) | Skip fictional character turnarounds if archival-only | `16:9` (+ `9:16` teaser) | Zero fabricated facts/URLs, clear dramatization labels, balanced perspective |
| **6** | **Video Edukasi** | Tier B | `3` (Scaffolding PAUD/SMP/Pro + Worked Examples `21`), `17` (clear pronunciation), `21` (step-by-step flowcharts, 3s quiz, cheat-sheet card), `24` (clarity QC) | Skip complex multi-character drama blocking | `16:9` (+ `9:16` teaser) or `9:16` | Audio clarity, zero mispronounced terms, high-contrast mobile readability |
| **7** | **Explainer Video** | Tier A / B | `1–4` (Problem→Solution/PAS hook), `6` (Brand Lock), `14` (clean icons/UI/product hero shots), `20–21` (crisp Motion Graphics + UI pop SFX), `25` (clean Commercial Pop grade) | Skip complex character lore/Animatic | `16:9` (+ `9:16` teaser) or `1:1`/`9:16` | Concise 3–5 word callouts, 1 focal text per frame, clear CTA |
| **8** | **Konten YouTube** | Tier B | `1` (A/B/C Hook + `0:00–0:30` promise), `5` (chapter pacing + 8–15s pattern interrupts), `14–22` (full 4-layer mix + dynamic coverage), `26` (Mandatory recomposed `9:16` teaser), `27` (chapters & thumbnail concept if asked) | Skip theatrical DCP/ProRes unless requested | **`16:9` Main + Mandatory Recomposed `9:16` Teaser** | Retention pacing, `-14 LUFS`, `>= 90%` duration floor, recomposed teaser |
| **9** | **Instagram Reels** | Tier A | `1` (1.5s Triple-Lock Hook), `10/13` (Stacked Vertical `9:16` framing), `17` (fast `135–145 wpm`), `20–21` (2–4s cuts + mute-proof captions inside IG safe zone + optional `0:00` 0.15s Auto-Cover + loop ending) | **FORBID extra teaser**; skip Animatic & heavy multi-reel | **`9:16` Main ONLY (NO extra teaser)** | Strict IG bottom/right UI safe zones, 100% mute-proof readability |
| **10** | **TikTok** | Tier A | `1` (Immediate *In Medias Res* hook), `2` (natural register e.g. `Gue–Lu`), `17` (expressive punchy voice), `20–21` (fast cuts, comment-bait/twist payoff, Viral Karaoke captions inside TikTok safe zone) | **FORBID extra teaser**; skip Animatic & long intros | **`9:16` Main ONLY (NO extra teaser)** | Zero TikTok UI overlap, `<= 28 chars/line`, high mobile contrast |
| **11** | **YouTube Shorts** | Tier A | `1` (0–3s visual+vocal hook), `10/13` (Vertical Tilt & close MCU/CU coverage), `20–22` (crisp `15–60s` tight arc + loopable ending option + clean safe-zone captions) | **FORBID extra teaser**; skip Animatic & slow build-ups | **`9:16` Main ONLY (NO extra teaser)** | Strict Shorts safe zone, `<= 60–180s` cap, zero static holds `> 3s` |

---

## 4. Capability-Honest Workflow Adaptation (Zero Fabricated Claims)

Before executing Steps `14–26`, map each step honestly to the **5-Tier Tool Capability Audit (`03`)**:
- **If Image/Video/TTS/FFmpeg/Blender tools are `Available Now`:** Execute automatically end-to-end and verify real files on disk.
- **If AI Video (`Step 15`) is unavailable or Free Tier (`0 Veo`):** Skip Step 15 cleanly and execute 100% via **Step 14 (Nano Banana) + Step 16 (2.5D/Blender EEVEE)** — zero error, zero fake claims.
- **If Local Encoder (`FFmpeg`) or Media Generator is unavailable (Antigravity/MCP handoff mode):** Complete Steps `1–13` and `17–19` documentation/scripts/prompts/EDL cleanly, mark media steps honestly as `PROMPT_READY` / `HANDOFF_PACKAGE_ONLY`, and **never** claim an MP4 was rendered.
