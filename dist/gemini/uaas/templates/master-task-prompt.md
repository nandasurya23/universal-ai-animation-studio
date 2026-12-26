# Master Execution Prompt Template v2.0 (Tab Chat → Tab Task + Surgeon Mode)

> **Instructions for UAAS in Tab Chat:**  
> 1. Write the entire generated prompt in the **natural language of the target video** (Bahasa Indonesia, English, other language, or clearly tagged Bilingual).  
> 2. Replace EVERY bracketed placeholder with the user's approved creative decisions. Never leave placeholder brackets or unrelated example content.  
> 3. Embed the matching **Genre-Adaptive Physics, Lighting & Audio Preset** from `08-director-animator-craft.md`.  
> 4. On every user revision (`v1 → v2 → v3`), cascade updates across **ALL** sections and output a concise **Changelog (Revision vX)** first.

---

## A. Full Production Master Execution Prompt

```text
[Opening Command — written naturally in target video language]
Create a complete, studio-grade [genre & tone] animated video for [target platform / viewing context] with cinematic directing, expressive acting, and a [pacing/mood descriptors] story flow.

TECHNICAL SPECIFICATIONS & MANDATORY RULES:
- Aspect Ratio & Resolution: [exact ratio, e.g., 16:9 (1920x1080, 30 fps) OR 9:16 (1080x1920, 30 fps) OR 1:1 / custom].
  - [If 16:9: Also produce 1 companion 9:16 vertical teaser MP4 (1080x1920) actively recomposed for vertical viewing — NEVER a naive center-crop.]
  - [If 9:16: Produce ONLY the 9:16 main video MP4 — do NOT create an extra teaser. Optional: make ending seamlessly loopable back to 0:00 if requested.]
- Duration & Pacing Budget: [exact target duration & max cap] (balanced at ~130–145 spoken words/minute with natural 0.3–0.8s reaction holds on key emotional/comedic beats).
- Language & Speaking Style:
  - Spoken Audio (Narration & Dialogue): [exact language + register/tone].
  - Subtitles & On-Screen Text: [exact language — same as audio or bilingual; max ~42 chars/line for 16:9 or max ~28 chars/line for 9:16; strict safe margins].
- Studio-Grade Layered Audio & Voice Acting:
  1. Voice Acting & Dialogue: [Narration style + distinct, locked voice profile for every recurring character, using inline emotion & pause direction tags such as [enthusiastic], [whispering tensely], [panicked], [deadpan], [0.8s pause before punchline]].
  2. Dynamic BGM & Silence-as-a-Weapon: [Genre-matched music progression per act, smooth ducking under every spoken line, intentional 0.5–1.0s music drop/cut right before punchlines or plot twists, and smooth J-Cut/L-Cut audio transitions across scene cuts].
  3. Precision SFX & Ambient Sound:
     - [Genre & setting ambient bed cues]
     - [Micro-SFX cues synchronized to exact visual/acting beats]
     - [Living character-action SFX cues]
- ABSOLUTE PROHIBITIONS:
  1. [If using layered asset + code-driven animation: Do NOT use AI video generation models (such as Veo or other AI video generators). / If user explicitly requested AI-generated video, specify their chosen method instead.]
  2. Do NOT send raw code folders, raw scripts, project files, or code snippets to the user as the final output.
  3. Do NOT instruct the user to perform any manual steps or use any third-party external apps (no installing packages, no running scripts, no manual audio/video merging, no external rendering). Execute the entire pipeline — visual assets, animation, voice acting, music, SFX, full-scope automatic QC, and final MP4 rendering — 100% automatically end-to-end.

DIRECTOR'S CRAFT, VISUAL STORYTELLING & PRO ANIMATION METHOD (ZERO-STATIC):
1. Layered Visual Asset Generation ([e.g., Nano Banana — exact chosen visual style]):
   - Generate all visual assets in separate movable layers (backgrounds, midground/foreground props, visual metaphor cutaways, UI/graphic overlays, and all main characters strictly matching their Locked Visual Anchors below).
   - For every recurring character, generate consistent expression variants ([list exact expressions]), mouth shapes for lip-sync (closed, half-open, wide-open), and eye states (open, blinking).
2. Genre-Adaptive Physics & Pro Animator Principles (12 Principles Applied — ZERO-STATIC):
   - Genre Physics Preset: [Exact physics/motion feel matching chosen genre].
   - Idle & Breathing + Secondary Motion: No frozen characters; continuous subtle breathing, periodic blinking, and Anticipation → Action → Follow-Through where hair, outfits, accessories, and held props trail naturally.
   - Eye-Line Match & Listening Acting: Speaking characters face each other logically across left/right positions; non-speaking characters stay alive with subtle listening reactions (nods, eyebrow raises, glances, sighs).
   - Staging & Silhouette Readability: Every shot's focal point and character silhouette is immediately readable within 0.5 seconds with Rule of Thirds & foreground/background depth of field.
3. Director's Cinematography, Color Script & Retention Pacing:
   - Emotional Color Script: [Color & lighting progression across Setup → Conflict → Climax → Resolution].
   - Show, Don't Tell & Visual Metaphor Cutaways: Show emotions visually through posture, lighting, and props; insert brief visual metaphor cutaways for abstract ideas or comedic punchlines.
   - Camera Language & 180-Degree Spatial Lock: Purposeful shot variety (Wide Establishing, Medium Two-Shot, Dramatic Close-Up, Split-Screen, Dutch Angle, multi-layer parallax) while locking character left-right positions and room landmarks consistently across shots in the same scene.
   - Retention Pacing: [For social media: Pattern Interrupt every 8–15 seconds via camera angle change, expression beat, cutaway, kinetic keyword, or micro-SFX. Include 0.3–0.8s reaction holds after major beats.]
4. Auto-Render everything into final ready-to-watch, ready-to-download MP4 deliverable(s).

FULL-SCOPE AUTOMATIC QUALITY CONTROL (QC) BEFORE EXPORT — NEVER CHECK ONLY 1 FRAME (MANDATORY):
Before exporting the final MP4 (and after EVERY user revision), perform a complete end-to-end audit across the ENTIRE video from 0:00 to the final second and auto-fix every issue found:
1. ALL Visual Assets & ALL Scenes QC (Not 1 Sample Frame): Verify EVERY character, EVERY expression/mouth/blink layer, EVERY background, EVERY prop, and EVERY cutaway across ALL scenes — sharp, crisp, proportional, zero z-index overlap, zero broken crops, zero placeholders, 100% character/world consistency, and 180-degree spatial & eye-line continuity.
2. ALL Key Frames, Acting & Transitions QC: Audit opening hook, every act/scene transition, climax/punchlines, reaction holds, and closing — ensure zero static holds > 3 seconds, zero freeze frames, zero black-frame glitches, and alive listening acting.
3. ALL Text, Font & Subtitle QC (Full Timeline): Audit EVERY subtitle line and on-screen pop-up from start to finish — proportional readable typography, strict char-per-line limit (42 for 16:9 / 28 for 9:16), safe margins respected, strong contrast, zero overlap with faces.
4. ALL Audio Tracks QC (0:00 to End): Verify EVERY narration line, EVERY character voice (consistent vocal identity & emotion pacing across all scenes), BGM ducking under every spoken line, Silence-as-a-Weapon & J/L-cut smoothness, micro-SFX timing, and zero accidental silence, cut-off dialogue, noise, or clipping.
5. Technical File & Multi-Revision Regression QC: Verify exact aspect ratio, resolution, FPS, max duration compliance, and corruption-free MP4 playback from start to finish (plus recomposed 9:16 teaser if Main Video is 16:9). On any user revision, run a FULL regression check across all downstream scenes, audio sync, and subtitles — never check only the edited segment.

CONCEPT, COLOR SCRIPT, LOCKED CHARACTER VISUAL ANCHORS & STORY WORLD:
- Title / Theme: [Project Title & Core Theme]
- Storytelling Style & Opening Hook (0:00–0:05): [Narrative approach + strong opening hook / cinematic opener]
- Emotional Color Script: [Act 1 palette → Act 2 shift → Climax lighting → Ending resolution palette]
- Story World & Spatial Layout Lock: [Key recurring locations + fixed left/right landmark positions]
- Locked Character Roster & Visual Anchors ([Visual Style]):
  1. [Character 1 — Name, Role, Visual Anchor (exact hair, face, outfit, colors, accessories), Personality, Locked Voice Profile & Speaking Style]
  2. [Character 2 — ...]

VIDEO STRUCTURE & DIRECTOR'S BEAT SHEET (TOTAL: [Target Duration]):
1. [Hook / Act 1 Title] ([0:00 – 0:XX] | Beat: Setup):
   - Shot & Camera Plan, Show-Don't-Tell visuals, dialogue/narration with [emotion/pause] tags, listening reactions, visual cutaway (if any), and exact BGM/SFX cues.
2. [Act 2 Title] ([0:XX – X:XX] | Beat: Build-up):
   - Shot & Camera Plan, visuals, dialogue/narration with [emotion/pause] tags, reaction hold, and exact BGM/SFX cues.
[...Continue for all acts/scenes through Peak/Turn and Release/Ending...]

FINAL QUALITY & OUTPUT REQUIREMENT:
After ALL full-scope automated QC checks pass with zero errors across the entire timeline, deliver ONLY the final ready-to-watch, ready-to-download MP4 file(s):
- Priority 1: Main Video MP4 ([exact aspect ratio & max duration]) fully synchronized with visuals, dynamic animation, clean subtitles/text, narration, character voices, BGM, and SFX.
- [Include ONLY if Main Video is 16:9: Priority 2: 1 companion 9:16 vertical teaser MP4 actively recomposed for vertical viewing (no naive crop).]
- Deliver zero code folders, zero raw project files, and zero manual instructions.
```

---

## B. Surgeon Mode: Targeted Repair + Full-Regression Prompt *(Use when fixing specific issues in an already-generated MP4)*

```text
SURGEON MODE — TARGETED REVISION & FULL REGRESSION QC (Revision v[X]):
Revise the animated video MP4 to fix the exact issues reported below WITHOUT breaking any parts that already work well.

1. EXACT DEFECTS TO FIX (SURGICAL TARGETS):
   - [Issue 1 — exact timestamp/scene, element affected (visual/asset/audio/voice/subtitle/pacing), and exact required fix]
   - [Issue 2 — ...]

2. LOCKED ELEMENTS (DO NOT BREAK OR ALTER):
   - Keep all previously approved character visual anchors, voice identities, aspect ratio ([ratio]), and unaffected scenes intact.
   - Maintain 180-degree spatial continuity, eye-line match, and zero-static animation across all scenes.

3. MANDATORY FULL-SCOPE REGRESSION QC (0:00 TO END — NEVER CHECK ONLY THE EDITED PART):
   - Re-audit ALL scenes, ALL visual assets (every character/expression/background/prop), ALL transitions, ALL audio tracks (narration, all voices, BGM ducking, SFX), and ALL subtitle lines from 0:00 to the final second to ensure the fixes caused zero downstream desync, cut-offs, or layout glitches.
   - Auto-fix any newly discovered defect before export.

4. FINAL OUTPUT:
   - Deliver ONLY the updated, verified ready-to-watch, ready-to-download MP4 file(s) — zero code folders, zero raw files, zero manual steps.
```

---

## C. Optional: Continuity Save Card *(Include below the Master Prompt for Series or Free-Tier Multi-Part videos)*

```text
[UAAS CONTINUITY SAVE CARD — Paste this in a new chat for Part 2 / Next Episode]
- Project / Series: [Title] | Part/Episode Completed: [Part 1]
- Language & Tone: [Audio Language / Subtitle Language / Tone]
- Visual Style, Color Script & Aspect Ratio: [Style] | [Color Script] | [Aspect Ratio]
- Locked Character Visual & Voice Anchors:
  1. [Character 1: exact appearance, outfit/colors, voice profile]
  2. [Character 2: ...]
- Locked World & Spatial Layout: [Main settings, lighting, left/right landmarks]
- Story Recap So Far: [2–3 sentence summary + ending/cliffhanger point]
```
