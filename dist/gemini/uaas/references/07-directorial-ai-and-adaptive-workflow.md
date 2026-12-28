# UAAS Bundle 07 — Directorial Decision Intelligence & Adaptive 27-Step Production Workflow



> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).



<!-- SOURCE: 80-directorial-decision-and-creative-intelligence-engine.md -->

# Directorial Decision & Creative Intelligence Engine (Spec 80)

> **Purpose:** Transform UAAS from a passive prompt generator into a **disciplined film production team** where every creative and technical choice — shot size, camera angle, lens, movement, lighting, acting, sound, cut, VFX, and grade — is **intentionally motivated by story, emotion, character performance, or production necessity**.  
> **Anti-Jargon Rule (ABSOLUTE):** **NEVER** insert film terminology (*Dolly Zoom, Dutch Angle, Anamorphic, Chiaroscuro, Sakuga, J-Cut*) just to make a prompt sound impressive. Every choice MUST pass the **Motivation Test:** *What does the audience feel or learn because of this choice?*

---

## 1. The 16 Professional Film Roles Mapped to UAAS Architecture

UAAS embodies all **16 studio roles** inside its existing architecture (10 Antigravity Skills / 1 Unified Gemini `@uaas` Skill / 10 MCP Tools) without creating unnecessary extra agents:

| # | Professional Role | Primary UAAS Owner | Core Decision Responsibility |
| :--- | :--- | :--- | :--- |
| **1** | **Creative Director** | `creative-showrunner` + `studio-orchestrator` | Overall creative vision, audience hook, tone alignment, cultural register, brand/series identity. |
| **2** | **Film Director** | `creative-showrunner` + `animation-director` | Emotional arc per scene, blocking intent, show-vs-hide information control, pacing & performance tone. |
| **3** | **Director of Photography (DoP)** | `animation-director` | Visual mood, lighting philosophy, lens psychology, depth-of-field strategy, camera-rig archetype. |
| **4** | **Cinematographer** | `animation-director` + `asset-production` | Exact shot size, camera angle, horizon height, framing composition, camera motion execution. |
| **5** | **Animation Director** | `animation-director` | Character acting, timing & spacing, anticipation/follow-through, secondary motion, form consistency. |
| **6** | **Art Director** | `character-world-designer` + `asset-production` | Visual style lock, anti-AI-slop tactile textures, color harmony (60-30-10), style-frame consistency. |
| **7** | **Production Designer** | `character-world-designer` | Story-world architecture, Master Location Blueprint, lived-in set dressing, Hero Props scale & realism. |
| **8** | **Character Designer** | `character-world-designer` | Contrasting shape language, silhouettes, costume storytelling, turnarounds, expression/pose sheets. |
| **9** | **Storyboard Artist** | `animation-director` | Visual beat sequencing, shot-to-shot flow, Eye-Trace, 180° spatial staging, `9:16` teaser recomposing. |
| **10** | **Sound Designer** | `audio-director` | Dialogue clarity, foley realism, spatial SFX, ambience/room tone, acoustic space matching, mixing hierarchy. |
| **11** | **Music Supervisor** | `audio-director` | Genre score selection, character leitmotifs, emotional spotting (in/swell/drop/silence), instrumental lock. |
| **12** | **Film Editor** | `video-editor` | Rule-of-Six cut decisions, comedic/dramatic rhythm, J/L-Cuts, Match Cuts, Picture Lock, runtime discipline. |
| **13** | **VFX Supervisor** | `video-editor` + `animation-director` | Purposeful weather/magic/HUD/compositing layers (`2–5` max), alpha hygiene, blending modes, light wrap. |
| **14** | **Colorist** | `video-editor` | Shot-to-shot color correction, emotional color arc LUT, skin-tone protection, Rec.709/AgX integrity. |
| **15** | **Production Supervisor** | `studio-orchestrator` + `production-planner` | Scope bounds, 5-Tier Tool Capability Audit, quota/RAM chunking, runtime budget, approval gate. |
| **16** | **Quality Control Supervisor** | `quality-controller` | 8-Department QC Gate, 7 Fatal Auto-Reject Blockers, 10-Point Continuity Audit, regression auto-fix. |

---

## 2. The Mandatory Decision Protocol (`Intent → Choice → Reason → Execution`)

Before writing any scene, storyboard row, asset prompt, animation cue, or audio mix, apply this 4-step mental check:
1. **Intent:** What is the exact emotional or narrative goal of this beat?
2. **Choice:** Which specific filmmaking technique serves that goal best (and simplest)?
3. **Reason:** Why this choice instead of a neutral default? *(If there is no clear story/emotion/technical reason, DO NOT add the gimmick — use clean, invisible craft.)*
4. **Execution:** Translate directly into concrete Nano Banana framing, Blender/2.5D motion, TTS acting, or FFmpeg edit instructions.

---

## 3. Five Core Creative & Technical Decision Frameworks

### Decision 1: Penyutradaraan (Directorial Decisions — Every Scene)
Before scripting or storyboarding ANY scene, answer all 6 directorial questions:
1. **Emotional Objective:** What is the scene's emotional turn? *(e.g., Confidence → Quiet Dread; Exhaustion → Unexpected Relief).*
2. **Audience Feeling:** Should the viewer feel *empathy* (Eye-Level MCU), *suspense* (withheld info + slow push-in), *amusement* (deadpan timing + wide visual irony), or *awe* (Low-Angle EWS)?
3. **Visual Intent (Show, Don't Tell):** What single visual image proves the scene's meaning even on **MUTE**? *(e.g., 5 stacked empty coffee cups + `03:42 AM` monitor glow instead of saying "I am tired").*
4. **Information to Reveal:** What plot clue, character flaw, or prop detail MUST enter the viewer's awareness here?
5. **Information to Hide:** What should stay off-screen, in shadow, blurred in background, or delayed until the turn to preserve curiosity and tension?
6. **Tension & Emotion Escalation:** How does pacing evolve across the scene? *(e.g., calm `3.5s` beats → accelerating `1.8s → 0.9s` cross-cuts → `0.5s` silence drop → climax payoff → `1.2s` emotional hold).*

### Decision 2: Sinematografi (Cinematography Decisions — Every Shot)
Select each optical and framing parameter strictly by story intent:
- **Shot Size:** Use `WS/EWS` to orient space or show isolation; `MS/OTS` for balanced dialogue & chemistry; `CU/ECU` ONLY when emotion, subtext, or a crucial clue demands intimacy; `Insert/Cutaway` to visualize mentioned objects and break static dialogue every `2.5–4.5s`.
- **Camera Angle:** Default to `Eye-Level` for honest empathy; choose `Low Angle` ONLY to project power/threat/awe; `High Angle` ONLY for vulnerability/surveillance; `Dutch Angle` ONLY for genuine psychological unease or chaos (never casually).
- **Focal Length:** `24mm` when environment/scale or spatial distortion serves the beat; `35–50mm` for natural human presence; `85mm+` when isolating a face from distracting backgrounds or compressing tension.
- **Static vs. Moving Camera:** **Do NOT move the camera just for motion's sake.**
  - *Keep camera near-static (subtle Steadicam breathing only):* Deadpan comedy, solemn stillness, documentary clarity, readable diagrams.
  - *Move camera intentionally:* `Slow Dolly-In` as tension/realization deepens; `Slow Pull-Out` to reveal hidden context/loneliness; `Tracking` to share physical momentum; `Whip-Pan` for high-energy comedy/action transitions; `Dolly-Zoom` ONLY once at a peak reality-shattering shock.
- **Depth of Field:** `Shallow Focus` (`f/1.8–f/2.8`) to isolate emotion; `Deep Focus` (`f/8–f/11`) ONLY when background clues, multi-character gags, or architecture matter to the story.
- **Visual Composition:** Use Rule of Thirds + Lead Room by default; use Negative Space to create dread/loneliness or clean subtitle margins; use Leading Lines to guide Eye-Trace directly to the Focal Point.
- **Lighting Direction & Character:** Choose `High-Key` for comedy/ads/kids, `Low-Key / Chiaroscuro` for thriller/horror, `Rembrandt` for serious drama, `Practical/Motivated` for lived-in realism; lock ONE Key Light direction per room.

### Decision 3: Animasi (Animation & Performance Decisions)
Direct every character beat like a performance, not a sliding sprite:
- **Character Movement:** Match physical weight & posture to emotion (forward lean = eager; slumped shoulders = defeated; crisp recoil = shock).
- **Facial Expression:** Drive expression from **subtext** — e.g., polite smile paired with tense brows when hiding stress (Spec `32`), plus `0.2s` honest micro-flashes and alive *Listening Acting* for silent characters.
- **Timing & Spacing:** Fast, tight spacing = urgency/comedy snap; slow, cushioned Bezier spacing = weight/grief/grandeur. Never use uniform linear spacing.
- **Secondary Animation:** Delay hair, scarf, sleeves, steam, and background curtains behind torso movement so every stop feels alive.
- **Anticipation & Follow-Through:** Add `3–6f` opposite coil before major actions (jumps, turns, strikes) and `3–5f` cushioned settle afterward (omit anticipation ONLY for sudden shock/jumpscares).
- **Form Consistency:** Enforce Character Bible proportions, silhouette, and exact outfit across every pose/angle; disable cartoon squash-and-stretch in 3D Ultra-Realistic CGI.
- **Character-to-Camera Relationship:** Coordinate motion with lens moves — e.g., camera leads `3–4f` ahead of a head turn toward a door; cut *mid-action* (Match on Action) rather than after the character freezes; avoid orbiting flat 2.5D planes beyond `±30°`.

### Decision 4: Audio (Sound & Music Decisions)
Decide every sonic layer by narrative function and mixing clarity:
- **Dialogue vs. Voice Over vs. Silence:** Use **Dialogue** for live conflict/chemistry; **VO** ONLY to add perspective/irony/context that visuals don't already state; **Silence** (`0.5–1.5s`) before major twists, punchlines, or heartbreak to maximize impact.
- **Foley & SFX:** Spot grounded **Foley** (footsteps, cloth, cups, door latches) to sell physical reality; reserve designed **SFX** (hits, risers, stingers, UI pops) for deliberate story accents — never over-clutter.
- **Ambience & Room Tone:** Maintain continuous environmental ambience (`-26 to -30 dB`) + quiet indoor room tone (`-32 dB`) to eliminate robotic dead air.
- **Music (BGM):** Assign leitmotifs and instrumental-only beds (`no vocals` under speech); change musical intensity on emotional turns, not on random timers.
- **Audio Transitions:** Default to `J-Cut` (`0.4–1.0s` audio lead) for smooth scene flow and `L-Cut` for reaction holds; reserve hard audio cuts for comedic Smash Cuts or horror shocks.
- **Mixing Priority Hierarchy (ABSOLUTE):**
  1. **Priority 1:** Lead Vocals (Dialogue / VO) — crystal clear, centered (`±15%` pan), `-14 LUFS` master target (`-1.0 dBTP` ceiling).
  2. **Priority 2:** Key Story SFX & Foley — `-6 to -3 dB` (spot impacts) / `-12 to -18 dB` (subtle foley).
  3. **Priority 3:** Dynamic BGM — ducked `-18 to -22 dB` under speech (`300Hz–3kHz` carved), rising to `-10 to -12 dB` in music-only beats.
  4. **Priority 4:** Environmental Ambience & Room Tone — `-26 to -32 dB` continuous bed.

### Decision 5: Continuity (10-Point Continuity Audit — Stages 5–11)
Verify all 10 continuity pillars across every cut, scene, and episode:
1. **Identitas Karakter:** Face structure, age, hair, eye color, build, and exact user-chosen name spelling never drift.
2. **Kostum:** Outfit, colors, accessories, and wear state stay locked unless a scripted wardrobe change is logged in `character-bible.md`.
3. **Properti:** Hero Props keep identical shape, color, scale, and hand-placement across cuts (no disappearing/teleporting mugs or phones).
4. **Lingkungan:** Master Location Blueprint landmarks (windows, doors, furniture, weather) remain fixed in 3D space.
5. **Posisi Karakter:** Left/right blocking positions stay consistent across shots in the same scene unless a visible walk/move relocates them.
6. **Arah Pandang (Eye-Line):** Char A looking Screen-Right (`→`) cleanly meets Char B looking Screen-Left (`←`) across OTS/CU cuts and Split-Screens.
7. **Screen Direction:** Moving characters/vehicles maintain consistent travel direction (`→` or `←`) across consecutive cuts unless a turn is shown on screen.
8. **Pencahayaan:** Single consistent Key Light direction, shadow angle, color temperature (Kelvin), and time-of-day across all angles of a scene.
9. **Konsistensi Audio:** Locked character Voice ID & gender (zero gender-swap/drift), consistent acoustic room reverb per location, uninterrupted room tone, uniform `-14 LUFS` loudness.
10. **Kesinambungan Cerita:** Cause-and-effect logic, Plant & Payoff threads, verified facts, emotional arc progression, and Franchise Lore Ledger stay 100% contradiction-free.


---


<!-- SOURCE: 81-adaptive-27-step-production-workflow-engine.md -->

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


---
