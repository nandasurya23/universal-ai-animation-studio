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
