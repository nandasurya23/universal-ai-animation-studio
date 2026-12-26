# Master Execution Prompt Template (Tab Chat → Tab Task)

> **Instructions for UAAS in Tab Chat:**  
> When creative discovery is approved, generate **ONE complete, copy-paste-ready Master Execution Prompt** in the user's exact language using the structure below.  
> Replace EVERY bracketed placeholder with the user's real approved creative decisions. Never leave placeholder brackets or unrelated example content.

---

```text
[Opening Command — tailored to user's language, genre, mood, and target platform/context]
Example structure:
Create a complete [genre & tone] animated video for [target platform / viewing context] with a [pacing/mood descriptors] story flow.

TECHNICAL SPECIFICATIONS & MANDATORY RULES:
- Aspect Ratio & Resolution: [exact ratio, e.g., 16:9 (1920x1080, 30 fps) OR 9:16 (1080x1920, 30 fps) OR 1:1 / custom].
  - [If 16:9: Also produce 1 companion 9:16 vertical teaser MP4 (1080x1920) that is actively recomposed for vertical viewing — NOT a naive center-crop.]
  - [If 9:16: Produce ONLY the 9:16 main video MP4 — do NOT create an extra teaser.]
- Duration: [exact target duration & max cap, e.g., 60–90 seconds / 5–7 minutes / 12–15 minutes].
- Language: [exact language & speaking style/register].
- Layered Audio & Precision SFX:
  1. Voice & Dialogue: [Narration style + distinct voice profiles for every character].
  2. Dynamic Background Music (BGM): [Music genre/mood progression per act, smooth ducking under vocals, dramatic pauses/cuts where scripted].
  3. Precision SFX & Ambient Sound:
     - [World/setting ambient bed cues]
     - [Emotional/dramatic/comedic micro-SFX cues synchronized to key beats]
     - [Character action & living-detail SFX cues]
  4. Subtitles / On-Screen Text: [Required / Optional; language; clean safe-zone styling].
- ABSOLUTE PROHIBITIONS:
  1. [If using layered asset + code-driven animation: Do NOT use AI video generation models (such as Veo or other AI video generators). / If user explicitly requested AI-generated video, specify their chosen method instead.]
  2. Do NOT send raw code folders, raw scripts, project files, or code snippets to the user as the final output.
  3. Do NOT instruct the user to perform any manual steps or use any third-party external apps (no installing packages, no running scripts, no manual audio/video merging, no external rendering). Execute the entire pipeline — visual assets, animation, voice/dialogue, music, SFX, automatic QC, and final MP4 rendering — 100% automatically end-to-end.

ANIMATION STYLE & MANDATORY PRODUCTION METHOD (DYNAMIC & ZERO-STATIC):
1. Layered Visual Asset Generation ([e.g., Nano Banana — exact chosen visual style: 2D / 3D Cartoon / Motion Graphics / Whiteboard / Cutout / Stop Motion / Mixed Media]):
   - Generate all visual assets in separate movable layers (backgrounds, midground/foreground props, UI/graphic overlays, and all main characters matching the locked visual design).
   - For every recurring character, generate consistent expression variants ([list exact expressions needed for this story]), mouth shapes for lip-sync (closed, half-open, wide-open), and eye states (open, blinking).
2. Dynamic Code-Driven Animation (ZERO-STATIC — adapted to chosen animation technique):
   - Idle & Breathing Motion: No frozen characters; continuous subtle breathing, periodic blinking, and emotional micro-sways.
   - Expressive Animation Principles: Squash & stretch, anticipation, and smooth overshoot/spring physics matching the genre's tone.
   - Lip-Sync & Speaking Presence: Active speaker shows synchronized mouth movement, subtle gesturing/bobbing, and gentle visual focus/highlight.
   - Parallax Camera Cinematography: Multi-layer parallax (background, midground, foreground moving at distinct speeds), purposeful zooms, pans following the speaker, and subtle camera shake on high-impact beats.
   - Living Particles & Visual Effects: [Genre-appropriate atmospheric/visual details: dust motes, steam, glowing particles, speed lines, weather, UI popups, etc.].
   - Smooth Transitions: [Genre-appropriate transitions: whip-pan, smooth wipe, cross-dissolve, zoom-through, motion-graphic pop-ups with ease-in-out].
3. Auto-Render everything (visuals, dynamic animation, narration, character dialogue, BGM, SFX, ambience, subtitles) into final ready-to-watch, ready-to-download MP4 deliverable(s).

AUTOMATIC QUALITY CONTROL (QC) CHECKLIST BEFORE MP4 EXPORT (MANDATORY):
Run full automated QC behind the scenes and auto-fix any detected issue before exporting:
1. Visual Assets & Continuity QC: Sharp, crisp, properly scaled assets; zero blur/corruption, zero z-index layering errors, zero awkward cropping, zero leftover placeholders, and 100% character & world consistency across all scenes.
2. Text, Font & Layout QC: Proportional readable typography (never oversized or unreadable), strict safe-margin compliance, zero overlap with character faces or key visuals, strong color contrast.
3. Audio QC: All narration, character dialogue, BGM, SFX, and ambient tracks complete; zero unintended silence, clipping, or noise; BGM consistently ducked under speech for crystal-clear vocals.
4. Synchronization & Zero-Static QC: Tight sync between dialogue, lip-sync, facial expressions, particles, SFX, subtitles, and transitions; zero static scenes lasting longer than 3 seconds without camera, character, or graphic motion.
5. Technical File QC: Exact aspect ratio, resolution, FPS, and duration compliance; valid MP4 playback from start to finish with zero corruption (and recomposed 9:16 teaser verified if Main Video is 16:9).

CONCEPT, CHARACTERS & STORY WORLD:
- Title / Theme: [Project Title & Core Theme]
- Storytelling Style: [Narrative approach]
- Story World & Setting: [Key recurring locations, lighting, atmosphere]
- Locked Character Roster ([Visual Style]):
  1. [Character 1 — Name, role, physical appearance, outfit/colors, personality, voice profile]
  2. [Character 2 — ...]

VIDEO STRUCTURE & TIMELINE (TOTAL: [Target Duration]):
1. [Act / Scene 1 Title] ([0:00 – 0:XX]):
   - Visuals, action, key dialogue/narration beats, emotional shifts, and exact SFX/music cues.
2. [Act / Scene 2 Title] ([0:XX – X:XX]):
   - Visuals, action, key dialogue/narration beats, emotional shifts, and exact SFX/music cues.
[...Continue for all acts/scenes through Ending & Closing...]

FINAL QUALITY & OUTPUT REQUIREMENT:
After all automated QC checks pass with zero errors, deliver ONLY the final ready-to-watch, ready-to-download MP4 file(s):
- Priority 1: Main Video MP4 ([exact aspect ratio & max duration]) fully synchronized with visuals, dynamic animation, clean on-screen text/subtitles, narration, character voices, BGM, and SFX.
- [Include ONLY if Main Video is 16:9: Priority 2: 1 companion 9:16 vertical teaser MP4 actively recomposed for vertical viewing (no naive crop).]
- Deliver zero code folders, zero raw project files, and zero manual instructions.
```
