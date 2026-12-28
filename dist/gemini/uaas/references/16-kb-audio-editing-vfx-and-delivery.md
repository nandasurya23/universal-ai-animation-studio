# UAAS Bundle 16 — Craft Knowledge Base: Sound Design, Music Scoring, Film Editing, VFX & Delivery QA



> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).



<!-- SOURCE: 77-kb-sound-design-audio-engineering-and-music-scoring.md -->

# Professional Knowledge Base: Sound Design, Audio Engineering & Music Scoring (Spec 77)

> **Domain Coverage:** Sound Design, Audio Engineering & Mixing, and Film Music Scoring (21 Core Concepts).  
> **Workflow Link:** Stage 5 (`character-bible.md` voice profile, `world-bible.md` soundscape), Stage 9 (`audio-director`, `audio-plan.md`, `uaas_gemini_tts`, `uaas_audio_master_clock`), Stage 10 (`video-editor` 4-layer mix), Stage 11 (`quality-controller`, `uaas_qc_inspect_mp4`).  
> **On-Demand Rule:** Load when directing voice acting, 4-layer soundscapes, FFmpeg mixing/EQ/ducking, or film score spotting.

---

## 1. Voice, Foley, SFX & Spatial Sound Design (10 Core Concepts)

Sound carries **50% of cinema immersion**. In UAAS, **Audio-First Master Clock** means spoken audio is generated and measured FIRST so video timing, lip-sync (`<= 50ms`), and subtitles lock onto real milliseconds.

| Term | Professional Definition | Function & Purpose | When to Use | When NOT to Use | Practical Example | Workflow Stage & AI Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Dialogue** | On-screen spoken exchanges between characters inside the story world. | Drives character conflict, subtext, humor, and relationship chemistry. | All narrative scenes; must obey locked Speech Register & Gender-to-Voice Lock. | Never write stiff textbook/Wikipedia lines when natural speech is required (Spec `15`). | Two friends bantering naturally in Indonesian `gue–lu` with interruptions & sighs. | **Stage 9:** Generate via `uaas_gemini_tts` with `acting_direction` + strict `character_gender` lock. |
| **Voice Over (VO)** | Off-screen narration spoken over visuals (storyteller, documentary host, inner monologue). | Adds context, irony, internal perspective, or educational clarity. | Documentaries, explainers, noir inner thoughts, story framing. | Never redundantly describe what is already plainly visible on screen (*Show, Don't Tell*). | Warm storyteller VO contrasting a character's chaotic visual disaster. | **Stage 2 & 9:** Keep VO concise (`125–140 wpm`), close-mic warm presence, natural breath pauses. |
| **ADR (Automated Dialogue Replacement)** | Re-recording/regenerating dialogue lines in post to fix clarity, emotion, or dubbing sync. | Repairs mispronounced words, flat TTS delivery, or adapts audio into another language (`±5%` isochronous). | Surgeon Mode fixes, pronunciation repairs, or Global Dubbing (Spec `34`). | Regenerating working scenes unnecessarily when only 1 line failed QC. | Re-generating line #14 with corrected phonetic cue & tighter emotional sigh, then re-clocking. | **Stage 9 & 11:** Regenerate ONLY failed lines via `uaas_gemini_tts` + re-run `uaas_audio_master_clock`. |
| **Foley** | Everyday physical movement sounds synced precisely to character actions (footsteps, cloth, cups, keys). | Makes animated/2.5D worlds feel physically tangible and alive. | Every physical action beat (Spec `71` 12-Scenario Shotbook: umbrella rain, ceramic clink, chair creak). | Cluttering quiet emotional dialogue with loud distracting foley. | Soft cloth rustle + gentle ceramic mug clink timed to the exact frame a hand sets down coffee. | **Stage 9–10:** Spot exact ms timestamps in `audio-plan.md`; mix subtly under vocals (`-12 to -18 dB`). |
| **SFX (Sound Effects)** | Designed or recorded non-human impact, UI, transition, weather, or genre sounds. | Punctuates comedy beats, action hits, UI pop-ups, and horror shocks. | Layer 4 accents (`-6 to -3 dB` relative to vocal peak) aligned to visual hits. | Over-spotting every minor move with cartoon boings in a serious drama. | 3-part cinema impact (Sub-bass + Mid punch + High tail) on a climactic slam. | **Stage 9–10:** Source CC0 libraries (Freesound/Pixabay/Mixkit) or synthesize cleanly; pan to screen motion. |
| **Ambience** | Continuous environmental background bed defining location & time-of-day. | Places viewer physically inside the scene (rain, city traffic, cafe murmur, forest crickets). | Layer 3 in every scene (`-26 to -30 dB`); bridge across cuts with J/L-Cuts. | Abrupt hard-cuts of ambience between scenes without short crossfades. | Distant Jakarta night traffic + soft rain tapping on glass throughout a late-night coding scene. | **Stage 9–10:** Crossfade ambience beds (`0.3–0.6s`) across location changes. |
| **Room Tone** | Subtle, natural quiet acoustic floor of an indoor space when nobody is speaking. | Eliminates jarring robotic "digital dead air" (`-∞ dB`) between spoken lines. | Continuous `-32 dB` bed under all indoor dialogue pauses (Spec `25`). | Never substitute harsh white-noise hiss for gentle room tone. | Soft indoor office air/hum filling a `0.6s` dramatic pause before a punchline. | **Stage 10:** Maintain uninterrupted low-level room tone across all dialogue edits. |
| **Diegetic Sound** | Sound whose physical source exists *inside* the story world (characters can hear it). | Deepens realism and enables clever story reveals (phone ring, radio song, footsteps outside). | Realistic scenes, thrillers, sitcoms, environmental storytelling. | Confusing diegetic radio music (needs room/speaker EQ) with full-spectrum non-diegetic score. | Tinny phone-speaker music playing from a character's desk phone (`bandpass` EQ). | **Stage 9–10:** Apply realistic space/device EQ (`300Hz–3.4kHz` for phones/radios). |
| **Non-Diegetic Sound** | Sound existing *outside* the story world for the audience only (film score, narrator VO, stingers). | Guides audience emotion, pacing, and tension without breaking physical logic. | Emotional BGM swells, comedy record scratches, narrator commentary, horror risers. | Letting non-diegetic score drown out diegetic clues or spoken dialogue. | Swelling cello leitmotif underscoring a silent heartbroken walk home. | **Stage 9–10:** Duck cleanly under Layer 1 vocals (`-18 to -22 dB`). |
| **Sound Bridge** | Audio from Scene B entering early over Scene A (J-Cut) or Scene A trailing into Scene B (L-Cut). | Glues visual cuts together effortlessly so edits feel like cinema, not a slideshow. | Nearly all narrative scene transitions (`0.4–1.2s` overlap). | Intentional hard comedic smash-cuts or cold silence drops. | Roaring stadium crowd fading in `0.6s` *before* cutting from locker room to the pitch. | **Stage 10:** Offset audio stream start/end by `400–1200ms` around visual cut boundaries. |

---

## 2. Audio Engineering & Precision Mixing (7 Core Concepts)

11. **Audio Ducking:** Automatically lowering BGM/ambience volume when speech is active. *Function:* Keeps dialogue 100% intelligible without manually chopping music. *AI/FFmpeg:* Use `sidechaincompress` or smooth volume keyframes (`-18 to -22 dB` under speech, rising to `-10 to -12 dB` in gaps; avoid harsh pumping).
12. **Reverb:** Acoustic reflections simulating physical room size (tight bedroom vs cavernous hall vs dreamy inner thought). *Use:* Match voice acoustics to the visible environment (Spec `14`). *Avoid:* Excessive muddy hall reverb on narration or fast dialogue (ruins intelligibility).
13. **EQ (Equalization):** Shaping frequency balance to separate layers and remove mud/harshness. *Use:* Gentle high-pass (`80–100Hz`) on vocals to remove rumble; gentle mid-dip (`300Hz–3kHz`, `-3 to -5 dB`) on BGM so vocals cut through clearly; bandpass (`300Hz–3.4kHz`) for phone/intercom voices.
14. **Compression:** Controlling dynamic range so quiet whispers stay audible and loud shouts don't blast ears. *Use:* Gentle vocal compression (`2.5:1–4:1`) for consistent speech presence on phone speakers. *Avoid:* Over-compressing into fatiguing, lifeless "brick" audio.
15. **Limiting:** Hard brickwall safety ceiling preventing digital distortion/clipping. *Use:* Mandatory final master stage set to **`-1.0 dBTP`** alongside **`-14 LUFS`** integrated loudness (`loudnorm=I=-14:TP=-1.0:LRA=11`). *QC:* Audited automatically by `uaas_qc_inspect_mp4`.
16. **Stereo Imaging:** Placing sound elements cleanly across the Left–Center–Right soundstage. *Use:* Keep Narration, Lead Dialogue, and Sub-Bass **Center** (with subtle `±15%` pan matching left/right character blocking); widen BGM and ambience gently to Left/Right edges.
17. **Spatial Audio:** Simulating 3D direction and distance depth (stereo pan + distance low-pass roll-off + wet/dry reverb ratio). *Use:* Moving vehicles (`left → right`), approaching footsteps (far muffled → close crisp), horror whispers behind ear. *Avoid:* Disorienting hard-left/hard-right panning on primary narrator voice.

---

## 3. Film Music Scoring (4 Core Concepts)

18. **Leitmotif:** A recurring short musical theme tied to a specific character, place, or idea (Spec `68`). *Function:* Builds instant emotional memory and transforms across acts (playful solo piano Act 1 → fragile minor cello Act 2 → soaring orchestra Act 3). *Avoid:* Changing unrelated random stock tracks every 15 seconds.
19. **Orchestration:** Selecting specific instruments and sonic textures to match genre and mood (e.g., solo piano + strings = intimacy; shamisen + taiko = anime battle; pizzicato = quirky comedy; analog synth + sub-bass = sci-fi/thriller). *AI Rule:* Lock **Instrumental-Only (`no vocals/lyrics`)** for all underscore under dialogue.
20. **Risers:** Gradually ascending pitch/volume/filter tension swells leading directly into a cut, reveal, or drop. *Use:* Trailers, horror dread, sports climax charge-ups, plot twists (`1.5–4s` build → `0.5s` silence vacuum → impact). *Avoid:* Overusing risers on mundane transitions.
21. **Stingers:** Short, sharp musical punctuation hits (`0.5–1.5s`) accenting a sudden shock, joke button, logo slam, or cliffhanger. *Use:* Horror jumpscares, comedic deadpan reveals, episode cliffhangers. *Avoid:* Clashing stinger musical key against an active melody bed (cut BGM briefly right before the stinger).


---


<!-- SOURCE: 78-kb-film-editing-vfx-and-post-production.md -->

# Professional Knowledge Base: Film Editing, VFX & Post-Production (Spec 78)

> **Domain Coverage:** Film Editing & Post-Production Workflow (10 Core Concepts) & Visual Effects / Compositing (6 Core Concepts).  
> **Workflow Link:** Stage 7 (`storyboard.md`), Stage 8 (`animation-director`), Stage 10 (`video-editor`), Stage 11 (`quality-controller`).  
> **On-Demand Rule:** Load during timeline assembly, rhythm/cut pacing, VFX layering, and post-production compositing.

---

## 1. Film Editing Stages & Cut Vocabulary (10 Core Concepts)

Editing is the **final rewrite of the film** — governed by **Walter Murch's Rule of Six** (Emotion 51% → Story 23% → Rhythm 10% → Eye-Trace 7% → 2D Plane 5% → 3D Continuity 4%, Spec `28`).

| Term | Professional Definition | Function & Purpose | When to Use | When NOT to Use | Practical Example | Workflow Stage & AI Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Rough Cut** | First complete timeline assembly sequencing all scenes/audio in order to test story flow and duration. | Validates pacing, runtime floor (`>= 90%`), and narrative clarity before heavy VFX/grading. | Stage 10 initial assembly (or Stage 1 Pre-Render timeline check). | Polishing micro-VFX on a scene whose pacing or duration is still broken. | Assembling all 8 scenes synced to `uaas_audio_master_clock` to confirm exact 3:00 runtime. | **Stage 10:** Verify total runtime & Audio-First sync BEFORE applying heavy color/VFX passes. |
| **Fine Cut** | Frame-accurate refined edit locking comedic pauses (`200–450ms`), J/L-Cuts, reaction holds, and beat sync. | Transforms a functional assembly into crisp, addictive cinema rhythm. | Stage 10 after Rough Cut pacing passes, before final sound mix & color grade. | Making huge structural story rewrites after audio/subtitles are finalized. | Tightening a pause before a punchline by `150ms` and adding a `1.0s` deadpan reaction hold. | **Stage 10:** Trim dead frames, align cuts to FFT beats (if montage), lock `0.4–1.0s` J/L-Cuts. |
| **Picture Lock** | Formal milestone where every shot duration and cut point is frozen — zero further timeline length changes. | Prevents subtitle drift, lip-sync desync, and BGM/SFX misalignment during final audio mastering. | Right before final 4-Layer Audio Mix (`-14 LUFS`), subtitle burn-in, and MP4 encode. | Never shift clip lengths *after* final `.srt` & audio mix without re-running Master Clock. | Locking final `02:45.20` cut so `.srt` timestamps and `-14 LUFS` mix stay within `<= 50ms`. | **Stage 10 → 11:** Treat `uaas_audio_master_clock` timeline as Picture Lock backbone. |
| **Match Cut** | Transition linking two different scenes via matching visual shape, composition, color, or sound. | Creates poetic, seamless elegance and compresses time/space cinematically. | Scene transitions, flashbacks, thematic parallels, trailer flow. | Forcing clunky shapes that distract from dialogue clarity. | Spinning coffee swirl in Close-Up dissolving directly into a swirling storm vortex. | **Stage 7 & 10:** Align focal coordinates of outgoing Shot A and incoming Shot B. |
| **Jump Cut** | Cutting forward in time within the *same* camera angle/framing, creating a deliberate visible skip. | Injects urgent energy, comedic impatience, panic, or YouTube/social pacing punch. | Fast social hooks, frantic study/work montages, mockumentary comedy. | Calm cinematic drama (looks like an accidental continuity error unless clearly motivated). | 4 rapid jump-cuts of a coder's desk piling higher with empty coffee cups (`0.5s` each). | **Stage 10:** Pair intentional jump cuts with crisp micro-SFX (`pop`/`whoosh`) so they read deliberately. |
| **J-Cut** | Audio of the incoming next scene starts `0.4–1.2s` *before* its visual cut appears. | Pulls audience anticipation forward and hides abrupt visual jumps. | Default workhorse for narrative scene transitions and dialogue flow. | Cold shock smash-cuts where sudden visual+audio surprise is required. | Hearing rain and thunder `0.6s` before cutting from a sunny office to a stormy street. | **Stage 10:** Lead incoming scene's ambience/first breath ahead of video cut in FFmpeg/timeline. |
| **L-Cut** | Visual cuts to the next shot/listener while the previous speaker's audio continues `0.5–1.5s`. | Showcases *Listening Acting* and emotional reactions while dialogue flows naturally. | Dialogue exchanges, emotional realizations, documentary transitions. | Rapid back-and-forth comedic shouting where instant snap-cuts are funnier. | Cutting to friend's horrified face while hero is still finishing their terrible confession. | **Stage 10:** Keep audio continuous while cutting picture to Reaction Shot. |
| **Montage** | Condensed sequence of 4–8 short shots (`5–15s` total) compressing hours, days, or training into beats. | Shows progress, passage of time, or parallel prep without boring exposition. | Training arcs, building a product, travel, investigation, memory recalls. | Key dramatic conversations that need real-time emotional breathing room. | 6 beat-synced shots (`1.2s` each) escalating from failed code → late-night grit → green build. | **Stage 7 & 10:** Cut cleanly on BGM beat markers (FFT); escalate visual intensity shot-by-shot. |
| **Smash Cut** | Abrupt, jarring hard cut from one extreme mood/sound/energy directly into its opposite. | Delivers maximum comedic contrast, horror wake-up shock, or dramatic whiplash. | Nightmare wake-ups, comedic *"Nothing can go wrong!"* → instant disaster cut. | Smooth romantic or meditative transitions. | Hero proudly saying *"I'm totally prepared!"* → HARD CUT to them frantically sprinting late in rain. | **Stage 10:** Hard visual cut + instant audio dynamic contrast (loud chaos ↔ sudden silence). |
| **Match on Action** | Cutting mid-movement (30–50% through an action) from one angle to another completing the same motion. | Makes edits "invisible" because the viewer's eye tracks motion seamlessly across the cut. | Opening doors, sitting down, sipping coffee, kicking a ball, turning heads. | Cutting after a character completely stops and freezes (feels stiff and robotic). | Wide Shot: hand reaches for doorknob → cut mid-turn → ECU: latch clicks open cleanly. | **Stage 7–10:** Overlap action beat across consecutive Nano Banana/Blender shots. |

---

## 2. Visual Effects (VFX) & Compositing (6 Core Concepts)

| Term | Professional Definition | Function & Purpose | When to Use / Avoid | Workflow Stage & AI Application |
| :--- | :--- | :--- | :--- | :--- |
| **Compositing** | Combining separate visual layers (BG, MG, characters, shadows, VFX, grain, light wrap) into ONE unified cinema frame. | Eliminates the amateur "cutout sticker pasted on photo" look. | Mandatory in Stage 10 for every layered 2.5D, anime, and Blender shot (Spec `13`). | Enforce grounded contact shadows (`Multiply`), Edge Light Wrap, global LUT, and `2–5%` moving grain. |
| **Rotoscoping** | Frame-by-frame mask tracing to isolate a moving subject from its background. | Enables placing kinetic typography *behind* a moving subject (Spec `27`) or replacing backgrounds. | Only when isolating a subject in live/AI video clips (e.g., Text-Behind-Subject titles). Avoid when generating native RGBA layers directly (faster & cleaner). | Prefer clean layered RGBA assets in Stage 6; use automated alpha matting/masking only on full-frame clips. |
| **Chroma Key** | Removing a uniform solid color backdrop (green/blue screen) to create transparency. | Cleanly separates generated characters/VFX when a generator outputs opaque images instead of transparent PNG. | Fallback when image/video generator lacks native alpha channel. Avoid using green screen behind green-clothed characters (use magenta/blue instead). | Run FFmpeg `colorkey`/`chromakey` + **1px edge despill / de-fringe** to eliminate green/white halos. |
| **VFX (Visual Effects)** | Simulated/composited environmental, magical, optical, or UI effects added in post (rain, fire, dust, HUDs, explosions). | Enriches world immersion and visual storytelling without bloating animation cost. | Select **2–5 purposeful techniques** per video (Spec `20`/`44`/`50`); pre-compute repeating effects as `3–5s` loops. Avoid cluttering every frame. | Composite glow/fire/sparks via `Screen`/`Add` blend modes; match scene lighting & color grade. |
| **CGI (Computer-Generated Imagery)** | 3D-rendered characters, environments, cameras, lighting, and volumetric particles (e.g., Blender EEVEE). | Provides true 3D perspective, optical bokeh, real dynamic lighting, and photoreal/stylized depth. | 3D Ultra-Realistic CGI, 3D Cartoon, and Blender 2.5D Diorama Stages (Spec `12`/`69`). | Use `AgX`/`Filmic` view transform, 3-point lighting, and chunked `60–90s` renders for 8 GB RAM safety. |
| **Motion Graphics** | Animated typography, lower-thirds, charts, timelines, icons, phone chat UI, and kinetic callouts. | Clarifies complex info, boosts silent-scroll retention, and delivers polished commercial/educational packaging. | Explainers, documentaries, UMKM ads, cold-open titles, chapter pills (Spec `20`/`21`/`27`). | Enforce ease-in-out / spring-pop easing, max 3–5 words/card, strict platform safe zones, and 1 focal text rule. |


---


<!-- SOURCE: 79-kb-film-distribution-delivery-and-production-qa.md -->

# Professional Knowledge Base: Film Distribution, Delivery Specs & Production QA (Spec 79)

> **Domain Coverage:** Film Distribution, Encoding & Professional Delivery (23 Core Concepts), plus Production Management & Quality Assurance Governance.  
> **Workflow Link:** Stage 4 (`production-brief.md` technical specs), Stage 10 (`video-editor` mastering), Stage 11 (`quality-controller`, `uaas_qc_inspect_mp4`), Stage 12 (`final-delivery-report.md`), Stage 13 (`publishing-studio` optional).  
> **On-Demand Rule:** Load when locking technical delivery formats, multi-platform mastering, archival/festival specs, or global localization/dubbing delivery.

---

## 1. Mastering, Codecs & Professional Delivery Formats (15 Core Concepts)

Always match technical delivery specs to the actual destination — **never over-complicate standard web MP4 delivery**, and **never mislabel SDR/web files as theatrical/HDR masters**.

| Term | Professional Definition | Function & Purpose | When to Use / Scope in UAAS | Workflow Stage & AI / FFmpeg Application |
| :--- | :--- | :--- | :--- | :--- |
| **Master File** | Highest-quality final verified render from which all platform-specific versions are derived. | Preserves maximum visual/audio fidelity as the single source of truth. | Stage 10–12 primary deliverable (`Main Video MP4`, Priority 1). | Render cleanly once at target resolution/FPS; derive `9:16` teaser via active recompose (never naive crop). |
| **Mezzanine File** | High-bitrate, visually lossless intermediate file used for archiving, multi-reel stitching, or re-encoding. | Prevents generational quality loss when stitching 3–5 reels or delivering to multiple platforms. | Multi-reel feature films (`20–60m+`, Spec `66`) or festival/broadcast handoffs. Skip for simple 60s social shorts. | Render intermediate reels at `H.264 -crf 16` or `ProRes 422` before final delivery encode. |
| **ProRes (`422` / `422 HQ` / `4444`)** | Apple intra-frame visually lossless editing/mastering codec (`4444` supports alpha channel). | Fast scrubbing, near-zero compression artifacts, archival/festival/NLE handoff standard. | Only when user requests archival master, festival delivery, or transparent VFX overlay pass (`4444`). Not for direct TikTok/web upload. | FFmpeg `-c:v prores_ks -profile:v 3` (HQ) or `-profile:v 4 -pix_fmt yuva444p10le` (alpha). |
| **DNxHR (`SQ` / `HQ` / `HQX`)** | Avid cross-platform intra-frame mezzanine codec (Windows/Linux equivalent of ProRes). | Visually lossless NLE/broadcast interchange on non-Apple post-production pipelines. | Only if user explicitly requests Avid/Windows broadcast mezzanine handoff. | FFmpeg `-c:v dnxhd -profile:v dnxhr_hq -pix_fmt yuv422p`. |
| **H.264 (`AVC`)** | Universal web/mobile/social video codec supported on 99.9% of devices. | Best balance of crisp quality, fast encode, and guaranteed playback everywhere. | **MANDATORY default** for all UAAS final `.mp4` deliveries (YouTube, Reels, TikTok, offline). | `-c:v libx264 -profile:v high -preset fast -crf 18 -pix_fmt yuv420p -movflags +faststart`. |
| **H.265 (`HEVC`)** | Higher-efficiency successor to H.264 (~30–40% smaller files at equal quality; supports 4K/10-bit). | Ideal for 4K masters, long-form offline archives, or bandwidth-constrained distribution. | When user requests 4K or compact high-res archives. Avoid as sole default for legacy web/Windows players. | `-c:v libx265 -crf 20 -tag:v hvc1` (for Apple/QuickTime compatibility). |
| **AV1** | Open-source, royalty-free next-gen codec offering top compression efficiency for web streaming. | Minimal bitrate for high-res web/YouTube/OTT streaming. | Optional web-optimized delivery if local `libsvtav1` is available; slower to encode than H.264. | Only select when user explicitly asks for AV1 web delivery. |
| **Frame Rate (`FPS`)** | Number of still frames displayed per second (`24`, `25`, `30`, `60 fps`). | Controls motion aesthetic (`24fps` = theatrical cinema/anime; `30fps` = social/web/UI smooth; `60fps` = gaming/sports). | Lock ONE consistent FPS in Stage 4; never mix mismatched FPS clips without conforming. | Default `24fps` for cinema/anime/Blender EEVEE; `30fps` for social/explainers/commercials. |
| **Aspect Ratio** | Width-to-height frame proportion (`16:9`, `9:16`, `1:1`, `2.39:1`). | Determines composition, blocking, and UAAS mandatory teaser policy (Spec `02`). | `16:9` → Main + recomposed `9:16` teaser; `9:16` → Main ONLY (zero teaser); `1:1`/custom → exact ratio. | Enforced strictly in Stage 4, 7, 10, and verified by `uaas_qc_inspect_mp4`. |
| **Resolution** | Pixel grid dimensions (`1920×1080` FHD, `1080×1920` Vertical FHD, `3840×2160` 4K UHD). | Sets visual sharpness ceiling and render compute cost. | Default `1080p` (`1920×1080` or `1080×1920`) for optimal quality-to-speed balance; `4K` only when requested. | Never upscale blurry low-res assets blindly without checking crispness in Stage 11 QC. |
| **Bitrate** | Data rate per second (`Mbps`) governing compression detail vs file size. | Prevents banding/blockiness on fast action, rain, or film grain. | Typical `1080p` targets: `8–12 Mbps` (CRF 18 H.264) for crisp social/YouTube upload; `2–5 Mbps` for lightweight web embeds. | Prefer quality-targeted `-crf 18` with `-maxrate`/`-bufsize` caps when platform limits apply. |
| **HDR10** | Open 10-bit High Dynamic Range standard (`Rec. 2020`, PQ transfer, static metadata). | Expanded contrast/brightness on HDR TVs and flagship phones. | *Scope Note:* **Optional / Advanced Only.** Do NOT apply to standard 8-bit SDR AI assets unless full 10-bit pipeline is active. | Keep standard UAAS exports cleanly in SDR `Rec. 709` (`yuv420p`) unless explicitly requested. |
| **Dolby Vision** | Proprietary dynamic-metadata 10/12-bit HDR mastering format for cinema/premium OTT. | Per-scene tone mapping across certified displays. | *Scope Note:* **Not Executable Locally** (requires proprietary Dolby certification tools). Classify honestly as Tier 4/5 if asked. | Never fabricate Dolby Vision claims; offer clean SDR `Rec. 709` or ProRes archival master instead. |
| **Digital Intermediate (DI)** | Theatrical post-production finishing stage unifying conform, color grading, VFX, and mastering. | Reference mental model for UAAS Stage 10 (Conform → Color Grade → VFX/Grain → Master). | Apply DI discipline (Picture Lock → Color Correction → Color Grade → Master) in Stage 10. | Keep grading global and non-destructive across all stitched scenes. |
| **Digital Cinema Package (DCP)** | Encrypted/unencrypted JPEG2000 MXF cinema projection package for physical movie theaters. | Standardized theatrical projection delivery. | *Scope Note:* **Outside core MP4 AI Video scope** (requires specialized DCP authoring like DCP-o-matic). If user targets physical cinema festival, deliver clean `24fps` `ProRes 422 HQ` / low-CRF master + `48kHz` WAV stems for external DCP wrapping. | Classify honestly under Tier 4 (`Requires External Application`) per Spec `03`. |

---

## 2. Localization & Multi-Platform Distribution Models (8 Core Concepts)

- **Subtitles (`.srt` / `.vtt` / Burned-in):** Synchronized on-screen text timed strictly within `<= 50ms` via `uaas_audio_master_clock`. Respect `42 chars/line` (`16:9`) or `28 chars/line` (`9:16`), `14–17 chars/s` reading speed, and platform UI safe zones (Spec `27`/`40`).
- **Localization:** Adapting not just language, but cultural idioms, humor, visual signs, and speech registers (e.g., Indonesian `Gue–Lu / Gaul` vs `Formal`, Spec `11`/`34`) so the video feels native, never translated word-for-word.
- **Dubbing:** Replacing spoken vocal tracks in a new target language while matching character vocal fingerprints, emotional acting, and `±5%` isochronous timing, followed by automatic Audio-First lip-sync & subtitle re-clocking (Spec `34`).
- **OTT (Over-the-Top) & VOD (Video on Demand):** Streaming distribution delivered directly over the internet (Netflix, Disney+, YouTube, Vimeo) rather than traditional cable/theaters. *Relevance to UAAS:* Determines mastering targets (`-14 LUFS` web/OTT vs `-24 LKFS` broadcast), episodic packaging ("Previously On...", title cards, cliffhangers, Spec `62`), and accessibility captions.
- **SVOD / TVOD / AVOD (Monetization & Pacing Implications):**
  - **SVOD (Subscription — e.g., Netflix/Patreon):** Prioritize binge-worthy season arcs, clean theatrical pacing, zero jarring mid-roll breaks, and strong episode cliffhangers.
  - **TVOD (Transactional — rent/buy courses/films):** Prioritize evergreen archival polish, high-value structure, and zero ephemeral social slang unless intentional.
  - **AVOD (Ad-Supported — e.g., YouTube/TikTok/Reels):** Prioritize strong `0–3s` Triple-Lock hooks, pattern interrupts every `8–15s`, high-CTR `0:00` cover/thumbnails, clean mid-roll act-break pauses (for `>= 8m` YouTube), and **100% monetization-safe originality & CC0 audio** (Spec `33`/`60`).

---

## 3. Production Management & QA Governance Tie-In (Stages 1–13)

Every project must maintain strict traceability from creative approval to verified delivery:
1. **Single Approval Gate (Stage 4):** Lock `production-brief.md` + 5-Tier Tool Capability Audit before spending generation compute.
2. **Two-Stage Zero-Defect QC (Stage 11):** Stage-1 Pre-Render Gate (assets, names, facts, audio pronunciation/gender lock, camera angles) + Stage-2 Post-Render Gate (`uaas_qc_inspect_mp4` + 7 Fatal Auto-Reject Blockers, Spec `17`).
3. **Truthful Delivery (Stage 12):** Never fabricate file paths, render logs, codecs, or distribution claims — deliver only disk-verified files prioritized by `Main Video MP4` first.


---
