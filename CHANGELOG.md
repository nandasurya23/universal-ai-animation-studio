# Changelog

All notable changes to **Universal AI Animation Studio (UAAS)** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

## [12.0.0] - 2026-12-27

### Added (UAAS v12.0 — People's AI Studio, Personalized Habit Memory, Free AI Mentor & Ethical Monetization: Complete 91-Spec Studio + 11 MCP Tools)
- **10 New People-First & Monetization Engines (`82`–`91`):**
  - `82-zero-overthinking-calm-guided-mode.md`: Auto persona adapter (beginner/homemaker/student/UMKM/pro) + 5 zero-jargon starter packs.
  - `83-learn-as-you-create-ai-mentor-engine.md`: Optional 2-sentence `💡 Kenapa Kita Lakukan Ini?` hands-on lessons replacing overpriced paid AI courses.
  - `84-guided-revision-coach-and-fix-like-a-pro-engine.md`: Honest iterative philosophy + Numbered 1-Click Revision Menu (`[1]–[6]`) routing straight into Surgeon Mode.
  - `85-real-ethical-monetization-and-creator-income-blueprint.md`: 5 grounded, halal income paths (monetized channels, local UMKM ads, affiliate storytelling, edu/invitation services, global dubbing) with zero fake hype.
  - `86-niche-finder-and-30-day-content-calendar-engine.md`: Life-to-niche matcher & burnout-free 7–30 day content calendar.
  - `87-umkm-and-freelance-client-brief-to-video-engine.md`: Turns raw WhatsApp client chats into structured briefs, ads, 2-round revisions & polite delivery messages.
  - `88-zero-burnout-batch-production-and-channel-kit-engine.md`: Reusable Channel Kit to produce 4–5 shorts in one weekend session.
  - `89-anti-demonetization-and-original-value-guard.md`: Protects creators from "Reused/Repetitive AI Content" flags via original human scripts, 7-angle cinema variety, and copyright-safe assets.
  - `90-open-ai-learning-hub-and-anti-paid-course-shield.md`: Free Level 1 → Level 3 self-learning AI roadmap + strict CC BY-NC-ND 4.0 anti-resale protection.
  - `91-creator-taste-habit-memory-and-personalized-idea-engine.md`: Remembers each creator's favorite genres, slang, visual styles, recurring characters, and past topics via persistent MCP memory + portable 5-line **Creator DNA Card** for Gemini Saved Info.
- **MCP Tool #11 — `uaas_creator_profile` (`mcp-server/src/tools.js`):** Automatically reads/records creator habits (`~/.uaas/creator-profile.json`) so Antigravity, Claude Desktop, Claude Code & Codex know the user's storytelling taste and never suggest duplicate topics.

## [11.5.4] - 2026-12-27

### Added (Auto Ready-to-Post Social Kit at `[100%]` — Zero Double-Work Across All Genres)
- **Automatic Posting Metadata on Video Completion** (`07-platform-support.md`, `master-task-prompt.md`, `SKILL.md`, `.agents/rules/uaas-auto-director.md`):
  - Automatically outputs a copy-paste-ready posting box right below the final verified MP4 for every `9:16` video or companion `9:16` teaser (regardless of genre): natural **IG Reels & TikTok Caption** (**ZERO kata baku**) + **exact 5 FYP-potential hashtags** (`2 niche + 2 genre/style + 1 discovery`) + **YouTube Shorts Title (`<= 65 chars`)**, plus **YouTube `16:9` Title & Short Description** when Main Video is `16:9`.

## [11.5.3] - 2026-12-27

### Added (Transparent Estimated Token & Resource Efficiency Report for Tab Chat & Tab Task)
- **Token & Resource Usage Transparency** (`19-zero-compromise-performance-and-token-efficiency.md`, `SKILL.md`, `master-task-prompt.md`):
  - Adds a compact **Estimasi Pemakaian Token (Tab Chat)** card below every generated Master Execution Prompt (`~tokens`, % of Free `32K` / Plus `128K`, loaded on-demand specs, and `🟢 HEMAT / 🟡 SEDANG / 🔴 BERAT` status).
  - Adds a compact **Estimasi Token & Beban Produksi (Tab Task)** report at `[100%]` alongside the final MP4 (estimated tokens, Nano Banana image count, audio clip count, Veo clips used, QC passes, and `🟢 HEMAT / 🟡 SEDANG / 🔴 BOROS` rating + quota-saving tip if heavy), strictly labeled as honest estimates.

## [11.5.2] - 2026-12-27

### Added (12-Scenario Realistic Everyday Action & Physical Interaction Shotbook)
- **Engine #71 Part D Expanded (`71-cinematic-shot-coverage-and-living-still-engine.md`, `master-task-prompt.md`):**
  - Adds a full **12-Scenario Realistic Everyday Action Shotbook** (2–3 progressive Nano Banana camera beats + foley SFX each): sharing an umbrella in rain, tripping/falling & being helped up, drinking coffee/eating, playing football/sports kicks, phone calls/chat reactions, opening doors, running/catching breath, laptop/work crises, commuting reflections, crying/comforting shoulder pats, handing over objects, and waking up/mirror reflections.

## [11.5.1] - 2026-12-27

### Added (Interactive Cinema Staging: Split-Screen Phone Calls, First-Person POV & Living Gestures)
- **Engine #71 Part D (`71-cinematic-shot-coverage-and-living-still-engine.md`, `master-task-prompt.md`, `SKILL.md`):**
  - Adds mandatory **Split-Screen Phone Call** staging (left/right `16:9` or top/bottom `9:16` with contrasting lighting, opposing gazes across the divider, and remote telephone EQ), **First-Person POV** shots (foreground hands holding phone/umbrella/door), **2–3 beat Living Physical Gestures** (e.g., offering an umbrella in the rain, handing coffee), and explicit `[IMAGE ANGLE] + [CAMERA PLAY]` pairing so Nano Banana renders and camera choreography never conflict.

## [11.5.0] - 2026-12-27

### Added (Engine #71: Cinematic Shot Coverage, Living-Still Film & Nano Banana Camera-Lock — Complete 71-Spec Studio)
- **Cinematic Shot Coverage & Nano Banana Camera-Lock Engine** (`71-cinematic-shot-coverage-and-living-still-engine.md`, synced across Gemini `uaas.zip`, Antigravity Skills, and `uaas-mcp` v11.5.0):
  - **Hard `<= 15%` Front-Facing Cap:** Eliminates monotonous front-facing "mugshot" framing by mandating 7-angle Hollywood coverage (Over-the-Shoulder, 3/4 Side Profile, ECU Emotion/Prop Inserts, Low-Angle, High-Angle/Overhead, Back-Shot/Silhouette, Foreground Peeking).
  - **Nano Banana Camera-Accurate Prompt Blueprint:** Every image prompt leads with explicit `[Shot Size + Camera Elevation/Angle + Lens + 180-Degree Left/Right Gaze Axis]` + matching horizon & room landmarks, with mandatory pre-assembly visual rejection & regeneration if Nano Banana returns the wrong camera angle.
  - **6 Living-Still Cinema Tricks & QC Blocker #7:** 2.5–4.5s multi-angle beat slicing, B-roll visual insert cutaways, 3-plane parallax, moving light/shadows over still art, foreground particles, J/L-cut foley, and Fatal QC Blocker #7 in `17-master-qc-and-zero-defect-gate.md`.

## [11.4.0] - 2026-12-27

### Added (Engine #70: Mature 18+ Prestige Thriller, Dark Seinen & Psychological Cinema — Complete 70-Spec Studio)
- **Mature 18+ Prestige Thriller & Dark Seinen Engine** (`70-mature-thriller-dark-seinen-and-psychological-cinema-engine.md`, synced across Gemini `uaas.zip`, Antigravity Skills, and `uaas-mcp` v11.4.0):
  - Delivers heavy 18+ psychological thrillers, dark crime mysteries, survival dramas, cosmic horror, and dark Seinen tragedies while strictly complying with Gemini & platform safety policies.
  - Uses **Implied Visceral Intensity** (shadow-silhouette impacts, cutaway sound-shocks, symbolic non-graphic crimson accents), morally gray character depth with permanent consequences, A24/Fincher Chiaroscuro low-key lighting, psychological sub-bass/tinnitus soundscapes, optional 2s 18+ advisory slate, and hard blocks against explicit graphic mutilation, NSFW, self-harm, SARA, or harm to minors.

## [11.3.1] - 2026-12-27

### Fixed (ZERO Kata Baku — Natural Spoken Narration & Story Scripts)
- **Anti-Kata-Baku Narration & Dialogue Firewall** (`15-master-screenwriting-and-story-engine.md`, `11-v4-audience-localization-and-fact-check.md`, `master-task-prompt.md`, `SKILL.md`):
  - Explicitly forbids stiff textbook/newspaper Indonesian (*kata baku* such as *tidak, mengapa, bagaimana, namun demikian, oleh karena itu, terdapat, hal tersebut, melakukan, mengatakan, ia pun*) in **both narration/voice-over and character dialogue**, enforcing natural spoken Indonesian (*nggak, kenapa/kok, gimana, tapi, makanya, ada, itu, ngelakuin, bilang, banget*) so scripts are genuinely pleasant to hear and read.

## [11.3.0] - 2026-12-27

### Fixed & Hardened (Google Likeness Reference for Football Comedy, Strict Gender-to-Voice Lock & Zero Short-Delivery QC)
- **Google Visual Reference for Football Comedy & Stylized Caricatures** (`12-senior-art-director-and-visual-references.md`, `09-scope-and-reality-guardrails.md`, `SKILL.md`): Mandates Google/Wikimedia visual trait research (face shape, hair, posture, iconic celebrations) translated into unmistakably stylized 2D/3D cartoon caricatures (zero deceptive photorealistic deepfakes, zero body-shaming).
- **Strict Gender-to-Voice Casting Lock (`ZERO` Gender-Swap)** (`14-cinema-sound-engineer-and-natural-voice.md`, `master-task-prompt.md`, `mcp-server/src/tools.js`): Requires an explicit `Character | Gender (MALE/FEMALE) | Age | Locked Voice ID` table; adds automated `character_gender` guard to `uaas_gemini_tts` that hard-blocks assigning a female voice to a male character or vice versa.
- **Zero Short-Delivery Duration Floor (`>= 90%`) & 6 Fatal Auto-Reject QC Blockers** (`09`, `15`, `17`, `master-task-prompt.md`, `uaas_qc_inspect_mp4`):
  - Enforces pre-render `target_minutes × 135` word-count floor (`>= 85%`) and automatic Multi-Reel splitting for `> 15m` videos (e.g., `20m = 2 × 10m` reels — NEVER silently cutting 20m down to 5m).
  - Adds `target_duration_seconds` (`>= 90%` floor) and `min_duration_seconds` hard-fail checks to `uaas_qc_inspect_mp4`, plus 6 Fatal Auto-Reject Release Blockers in Stage 11 QC.

## [11.2.0] - 2026-12-27

### Added (MCP Tool #10: `uaas_gemini_tts` — Expressive Gemini Human Voice Acting & Multi-Speaker TTS)
- **Zero-Dependency Gemini Expressive TTS Tool (`uaas_gemini_tts` in `mcp-server/src/tools.js`):**
  - Eliminates robotic/stiff `edge-tts` delivery by calling the Gemini TTS REST API directly using `GEMINI_API_KEY` from MCP `env`.
  - Supports natural-language **acting directions** (crying, laughing, whispering, shouting, Indonesian `gue–lu` slang), both **single-speaker** (`Puck`, `Kore`, `Charon`, `Fenrir`, `Aoede`, `Zephyr`, etc.) and **2-speaker multi-speaker dialogue**, automatic raw 24kHz PCM → `.wav` RIFF header wrapping, and `dry_run` test mode.

## [11.1.0] - 2026-12-27

### Added (Engine #69: Blender 2.5D EEVEE Cinema Stage + `uaas_blender_render` MCP Tool)
- **Blender 2.5D Cinema Stage Engine** (`69-blender-25d-cinema-stage-engine.md`): Defines the headless Nano Banana → Blender EEVEE pipeline for local Antigravity/Claude/Codex execution (multi-plane 3D depth diorama, true optical bokeh DoF, 2.5D mesh/bone rigging, real EEVEE 3D lighting & volumetric god rays, 3D particle systems, 8 GB RAM chunked 60–90s scene rendering at 24fps, and cross-episode `.blend` stage reuse).
- **MCP Tool #9 — `uaas_blender_render`** (`mcp-server/src/tools.js`, `mcp-server/src/blender-stage-template.py`, `docs/mcp-setup.md`):
  - Auto-detects Blender on macOS (`/Applications/Blender.app/Contents/MacOS/Blender`), Windows, and Linux in `uaas_check_capabilities`.
  - Executes headless Blender Python scripts (`blender --background --python ...`), includes a Blender 3.6/4.x `BLENDER_EEVEE_NEXT`/`BLENDER_EEVEE` compatible starter template, and supports `dry_run` verification.

## [11.0.0] - 2026-12-27

### Added (UAAS v11.0 — Master Cinema, Feature Film, Mini-Series & Showrunner Edition: 8 Mega-Engines, Complete 68-Spec Studio)
- **Feature Film & Festival Short-Film Cinema Engine** (`61-feature-film-and-short-film-cinema-engine.md`): 8-Sequence feature arc, `20–60m+` Multi-Reel splitting (`3–5` seamless 10–15m reels), festival short precision, optional `2.39:1` CinemaScope letterbox, and theatrical opening/end-roll credits.
- **Showrunner Mini-Series & Multi-Season TV Architect** (`62-showrunner-mini-series-and-season-arc-engine.md`): 3–12 episode Season Master Grid, A/B/C-Plot interweaving, 5–10s "Previously On..." recaps, bottleneck/spotlight episodes, and binge cliffhanger handoffs.
- **Anthology Series & Shared Cinematic Universe Engine** (`63-anthology-and-cinematic-universe-engine.md`): Fresh standalone episodes/styles united by thematic host/stamp, hidden cross-episode Easter Eggs, and Crossover Special blueprint.
- **Sitcom & Episodic Comedy Showrunner Engine** (`64-sitcom-and-episodic-comedy-show-engine.md`): Cold-open gags, colliding A/B comedy subplots, optional *The Office*-style Mockumentary Confessional Cam & deadpan look-to-camera glances, and reusable hero sitcom sets.
- **Multi-Part Docuseries & Investigative Film Engine** (`65-multi-part-docuseries-and-investigative-film-engine.md`): 3–6 episode prestige docuseries arc, verified evidence boards, clear dramatized-reenactment labeling, and balanced journalism guard.
- **Multi-Reel Film Assembly & Post-Production Mastering Engine** (`66-multi-reel-continuity-and-post-production-mastering-engine.md`): Cross-reel LUT/`-14 LUFS`/FPS lock, 2x–3x faster Cross-Episode Asset & Bumper Bank reuse, and seamless FFmpeg `concat` stitching.
- **Film Casting, Character Depth & Ensemble Arc Engine** (`67-casting-character-depth-and-ensemble-arc-engine.md`): 4-layer character psychology (Ghost → Lie → Want/Need → Truth), Protagonist–Antagonist mirror foil, and multi-episode evolution checkpoints.
- **Film Scoring, Character Leitmotif & Emotional Soundtrack Engine** (`68-film-scoring-leitmotif-and-emotional-soundtrack-engine.md`): Recurring character/world leitmotifs, Act 1→2→3 emotional motif transformations, frame-accurate spotting sheets, and strategic silence.
- **Full Sync Across All 3 Editions:** Synchronized across Gemini Edition (`dist/gemini/uaas.zip`), Antigravity Skills (`.agents/skills/`), and `uaas-mcp` v11.0.0.

## [10.0.0] - 2026-12-27

### Added (UAAS v10.0 — Master Anime, Shonen & Sports Studio Edition: 8 Mega Anime Engines, Complete 60-Spec Studio)
- **Shonen Battle & Signature Technique / Jutsu Engine** (`53-shonen-battle-and-signature-technique-engine.md`): Eye-bar cut-ins, charge-up debris levitation, calligraphy brush technique callouts, chakra/ki trails, rival clashes, and crater shockwaves.
- **Hyper-Dramatic Sports Anime Engine** (`54-hyper-dramatic-sports-anime-engine.md`): 5–8s elastic time dilation, deforming ball + spirit-animal shot auras, "Flow/Zone" predator eye-glow, tactical court diagrams, and stadium crowd roars.
- **Sakuga Camera, Yutapon Debris & Anime Timing Mastery** (`55-sakuga-camera-yutapon-debris-and-anime-timing-engine.md`): Authentic on-twos/on-threes dialogue vs. on-ones climax bursts, Yutapon earth cubes, extreme fish-eye/Dutch angles, and wind-whipped scarves/hair.
- **Anime Visual Comedy & Instant Chibi-Snap Engine** (`56-anime-visual-comedy-and-chibi-snap-engine.md`): 1–2.5s Chibi-snap shifts, sweatdrop/anger-vein/gloom-line symbols, Tsukkomi-Boke rhythm, and wholesome platform-safe visual gags.
- **Anime Narrative, Flashback & TV-Episode Structure Engine** (`57-anime-narrative-flashback-and-tv-episode-engine.md`): Mid-battle white-flash flashbacks, Second-Wind Main Theme Drop, inner monologue reverb, Episode Title Cards, Eyecatch bumpers, and "To Be Continued" cliffhangers.
- **15 Dedicated Anime Sub-Styles Library** (`58-15-dedicated-anime-sub-styles-library.md`): 15 locked anime presets including 90s Shonen/Sports Cel, Ufotable Luminous Blade, MAPPA Gritty Action, Trigger Hyper-Neon, Blue Lock Dark Ego, Haikyuu Sports, Shinkai Sky, Ghibli Gouache, Isekai, 80s/90s Mecha, Shojo Sparkle, Seinen Cyberpunk, Ink-Wash Samurai, and **Animesia (Indonesian Nusantara Anime)**.
- **Seiyuu-Style Voice Acting & Iconic Anime SFX Engine** (`59-seiyuu-voice-acting-and-iconic-anime-sfx-engine.md`): Passionate Seiyuu vocal archetypes (ID/Gaul/JP/EN), technique shouts/panting, and iconic anime SFX (*Shing! / Zwoosh! / Aura Hum / Shamisen-Taiko*).
- **Anime Originality & Monetization-Safe Guard** (`60-anime-originality-and-monetization-safe-guard.md`): Delivers full legendary anime craft & energy while guaranteeing 100% original characters, uniforms, emblems, and technique names for zero copyright strikes.
- **Full Sync Across All 3 Editions:** Synchronized across Gemini Edition (`dist/gemini/uaas.zip`), Antigravity Skills (`.agents/skills/`), and `uaas-mcp` v10.0.0.

## [9.0.0] - 2026-12-27

### Added (UAAS v9.0 — Infinite Imagination & Fantasy Edition: 10 Mega-Engines, Complete 52-Spec Studio)
- **Non-Human Creature, Monster, Mecha & Fantasy Anatomy Engine** (`43-non-human-creature-mecha-and-fantasy-anatomy-engine.md`): Rigging for quadrupeds/dragons, winged beings, mecha/robots, ethereal spirits, and talking mascots + non-human Audio-First RMS lip-sync (LED visor glow, hinged jaw/beak, aura pulse).
- **Magic System, Elemental VFX & Supernatural Physics Engine** (`44-magic-system-elemental-vfx-and-supernatural-engine.md`): 3D-perspective magic circles/rune rings, 6 elemental VFX modules (fire, lightning, ice, water, wind, void), dimensional portals, levitation, transformation silhouettes, and interactive light-spill.
- **Colossal Scale & Megastructure Cinematography Engine** (`45-colossal-scale-and-megastructure-cinematography-engine.md`): Scale anchors, heavy slow inertia physics, 4–5 plane atmospheric haze, worm's-eye tilt-ups, and floating/cosmic megastructures.
- **Dreamlogic, Surrealism & Reality-Bending Engine** (`46-dreamlogic-surrealism-and-reality-bending-engine.md`): Time-freeze/time-rewind, gravity flips, infinite fractal zoom-throughs, multiverse cross-style portal jumps, and surreal metaphor mindscapes.
- **Mythology, Lore & Original Fantasy Universe Architect** (`47-mythology-lore-and-fantasy-universe-architect.md`): 5-pillar universe blueprint, magic cost/law rules, iceberg world-building, visual culture coding, and respectful Nusantara & global mythology adaptation.
- **Wild-Idea "Impossible-to-Possible" Illusion Director** (`48-wild-idea-impossible-to-possible-illusion-director.md`): Never kills wild/epic ideas — stages 10,000-armies, exploding planets, orbital dives, and morphing monsters via smart layered parallax illusions, VFX, and Dolby soundscapes.
- **Epic Movie Trailer, Anime OP/ED & Hype-Cut Engine** (`49-epic-trailer-teaser-and-hype-cut-engine.md`): 3-Act Hollywood trailer arc (braaam, risers, silence drops, title slam, post-title stinger) and Anime OP/ED choreography.
- **Sci-Fi HUD, Futuristic Tech & Cyber-Interface Engine** (`50-sci-fi-hud-tech-and-cyber-interface-engine.md`): Pilot helmet HUDs, 3D holographic workspaces, target locks, story-readable cyber terminals, and alert state shifts.
- **Epic Vehicle, Aerial Dogfight & Space-Combat Physics Engine** (`51-epic-vehicle-flight-and-space-physics-engine.md`): Banking aerodynamics, ion thrusters/contrails, hyperspace warp jumps, cockpit G-force POV, and Doppler-shift flyby SFX.
- **Philosophical, Symbolic & Emotional Allegory Engine** (`52-philosophical-symbolic-and-emotional-allegory-engine.md`): Evolving core visual metaphors, shadow-self reflections, poetic silence holds, symbolic light arcs, and bookend mirror endings.
- **Full Sync Across All 3 Editions:** Synchronized to Gemini Edition (`dist/gemini/uaas.zip`), Antigravity Skills (`.agents/skills/`), and `uaas-mcp` v9.0.0.

## [8.4.0] - 2026-12-27

### Added (100 Distinct Visual Styles Library + Live Tab-Task Progress Tracker `10% → 100%`)
- **100 Visual Styles Library & Live Progress Tracker** (`42-100-visual-styles-and-live-progress-tracker.md`, synced across Gemini Edition `uaas.zip`, Antigravity Skills, and `uaas-mcp` v8.4.0):
  - **100 Distinct Visual Styles** organized cleanly into **10 intuitive categories × 10 styles** (3D/CGI, Anime/Manga, 2D/Comic/Pop Art, Painterly/Fine Art, Paper/Craft/Stop-Motion, Whiteboard/Infographic, Retro/Pixel/Gaming, Noir/Horror/Dark Cinema, Sci-Fi/Abstract, and Cultural/Nusantara/Hybrid Mixed-Media) — loaded on-demand to keep Tab Chat token-efficient.
  - **Mandatory Live Progress Milestone Tracker (`10% → 100%`):** Embeds an 8-milestone single-line human-readable progress tracker (`[10%]` Audio Clock → `[25%]` Layered Assets → `[40%]` 2.5D/3D Motion & Lip-Sync → `[55%]` Stage-1 QC → `[75%]` Parallel Render & Color Grade → `[88%]` 4-Layer Dolby Audio & Subtitles → `[95%]` Stage-2 QC → `[100%]` Final MP4) inside every Master Execution Prompt while strictly preventing raw code or log leaks.

## [8.3.0] - 2026-12-26

### Added (UAAS MCP Server for Antigravity, Claude Desktop, Claude Code & OpenAI Codex CLI)
- **Zero-Dependency Node.js MCP Server (`mcp-server/` + root `package.json` `uaas-mcp`):**
  - Runnable instantly via `npx -y github:nandasurya23/universal-ai-animation-studio` or global `npm install -g` (and ready for `npx -y uaas-mcp` once published to npm).
  - Implements standards-compliant MCP JSON-RPC 2.0 over `stdio` exposing **8 studio tools** (`uaas_check_capabilities`, `uaas_select_engines`, `uaas_read_spec`, `uaas_init_project`, `uaas_franchise_memory`, `uaas_audio_master_clock`, `uaas_qc_inspect_mp4`, `uaas_build_master_prompt`), **52 MCP resources** (41 specs + 11 templates), and **3 prompts** (`uaas_start_project`, `uaas_dub_global`, `uaas_surgeon_fix`).
  - Added automated end-to-end stdio smoke test (`mcp-server/test/smoke.test.mjs`) verifying protocol handshake, tools, resources, prompts, live FFmpeg RMS lip-sync clock, and live FFmpeg/ffprobe MP4 QC inspection.
- **Documentation Updated (`docs/mcp-setup.md` & `README.md`):**
  - Added copy-paste connection guides for **Antigravity**, **Claude Desktop** (macOS/Windows), **Claude Code**, and **OpenAI Codex CLI**, plus `npx`/`npm` install instructions.

## [8.2.0] - 2026-12-26

### Added (UAAS v8.2 — Engine #41: Hybrid Veo Cinema & Ultra-Quota-Saver AI Video Engine)
- **Hybrid Veo Cinema & Ultra-Quota-Saver Engine** (`41-hybrid-veo-cinema-and-quota-smart-video-engine.md`, synced to `dist/gemini/uaas/references/` & Antigravity Edition):
  - **Tier-Aware Quota Budgeter:** Keeps Free/Plus at `0 Veo Clips` (100% Nano Banana 2.5D), locks Gemini AI Pro to `MAX 1 Veo Clip/Video` Ultra-Saver Mode (preserving Pro's ~3–5/day limit), and allows `2–4` clips for Ultra.
  - **Ultra-Quota-Saver Multipliers:** Multi-Beat `"1 Clip = 3–4 Cinema Shots"` FFmpeg slicing, `0.6x–0.75x` optical-flow slow-mo stretch (`8s → 11–13s`), seamless crossfade/ping-pong living backdrop loops (`1 clip = 3–15m living background`), reusable cross-episode Veo intro/B-roll bank, and auto-skip Veo when 2.5D suffices.
  - **Zero-Waste & Audio Integrity:** Mandatory Nano Banana First-Frame Anchor QC before firing Veo (`MAX_VEO_RETRIES = 0`), Veo audio muted and overridden with UAAS 4-Layer Dolby Audio & exact lip-sync, seamless LUT/grain/transition matching, and automatic graceful fallback to 2.5D if Veo quota runs out.

## [8.1.0] - 2026-12-26

### Added (UAAS v8.1 — Indonesian Natural Slang & Speech Register Engine: `Gue–Lu` / Gaul Ready)
- **Indonesian Speech Register System** (`11-v4-audience-localization-and-fact-check.md`, `15-master-screenwriting-and-story-engine.md`, `master-task-prompt.md`, `SKILL.md`):
  - Eliminates stiff textbook Indonesian and forced *"aku–kamu"* defaults by introducing 5 locked Indonesian registers in Tab Chat Q1: **Gaul / Tongkrongan (`Gue–Lu` / `Gua–Lo` + natural spoken particles & clean slang)**, **Santai Akrab (`Aku–Kamu`)**, **Semi-Formal**, **Formal/Dokumenter**, and **Campur Natural per Karakter** (e.g., peers use `gue–lu`, boss/elders use `Mbak/Mas/Saya`).
  - Adds a **Strict Anti-Slip Lock** preventing dialogue or narration from reverting to stiff Indonesian, and mirrors the user's natural chat vibe during Tab Chat discovery while keeping slang clean and platform-safe (zero vulgar profanity/SARA).

## [8.0.0] - 2026-12-26

### Added (UAAS v8.0 — 10 Killer Studio Engines, Complete 40-Spec Production Suite)
- **Multi-Character Blocking & Interaction Engine** (`31-multi-character-blocking-and-interaction-engine.md`): Depth-triangle FG/MG/BG group staging, dynamic Z-index sorting, 3-beat prop hand-offs, 2–4f domino group reactions, smart group eye-line matrix, conversational spotlighting, and zero-overlap silhouette QC.
- **Character Acting, Micro-Expression & Signature Mannerism Engine** (`32-character-acting-micro-expression-and-mannerism-engine.md`): Locked character signature mannerisms/tics, dual-channel subtext facial contradiction, 0.2s honest micro-expression flashes, temperament-driven idle loops, interpersonal chemistry posture shifts, and silent acting beats.
- **Viral Retention, Psychology & Audience Hook Engine** (`33-viral-retention-psychology-and-hook-engine.md`): Triple-Lock 3-second hook, Open-Loop curiosity architecture, Boring-Valley pre-render audit, dopamine payoff spacing, relatable share mirrors, screenshot/save-trigger cards, and ethical clickbait-free hooks.
- **Global Multi-Language Dubbing & Cultural Transcreation Engine** (`34-global-dubbing-and-cultural-transcreation-engine.md`): Cultural transcreation (idioms/humor adapted naturally), ±5% isochronous dubbing syllable lock, auto Audio-First lip-sync & subtitle re-clocking (`<= 50ms`), on-screen sign localization, and Latin/CJK/RTL Arabic layout guard.
- **Plot-Twist, Foreshadowing & Mystery Architecture Engine** (`35-plot-twist-foreshadowing-and-mystery-engine.md`): Fair-play hidden clues, smart misdirection/red herrings, rewatchability payoff, 5 twist archetypes, `2–4s` climax clue-recall montage, anti-cliché plot scanner, and optional comment-driven multi-ending vote bridge.
- **Action Choreography, Combat Physics & High-Speed Sakuga Engine** (`36-action-choreography-combat-and-sakuga-engine.md`): 2–4f hit-stop & Sakuga impact frames (`<= 3 flashes/s`), curved strike smear arcs, directional speed-lines, weighted knockback/recoil/dust physics, 180-degree combat geography, fast-slow-fast rhythm, and 3-part combat SFX sync.
- **Stylized Art-Movement & Hybrid Mixed-Media Engine** (`37-stylized-art-movement-and-mixed-media-engine.md`): Authentic procedural presets for *Spider-Verse* halftone comic, *Arcane* painterly 3D, *Paper Cutout/Collage*, *Handmade Claymation/Stop-Motion (12fps)*, *Retro 16-Bit Pixel/CRT*, *Watercolor/Ukiyo-e*, and intentional mixed-media world blending.
- **Series Bible, IP Universe & Franchise Continuity Engine** (`38-series-bible-ip-universe-and-franchise-engine.md`): Portable cross-chat Franchise Bible Card, character Relationship & Alliance Matrix, Canonical Lore Ledger, running-gag/callback tracker, earned wardrobe/skill progression, and Season Macro-Arc vs. Episode Micro-Arc balancing.
- **Original Musicality, Jingle, Rap & Rhythmic Storytelling Engine** (`39-original-musicality-jingle-rap-and-rhythm-engine.md`): Strict BPM & 4/4 syllable-meter lock, catchy earworm jingle/chorus hooks, clean rhyme & multisyllabic rap craft, FFT visual beat-drop choreography, acappella beat-stop punchlines, and `<= 50ms` sing-along karaoke sync.
- **Accessibility, Silent-Scroll & Multi-Device Clarity Engine** (`40-accessibility-silent-scroll-and-clarity-engine.md`): 100% mute-proof visual storytelling, inclusive `[SFX]` descriptive captions, 5.5" budget-phone readability audit, WCAG photosensitivity flash guard (`<= 3 flashes/s`), high-contrast WCAG ratios, color-blind safe icons, and phone-speaker + headphone audio clarity.
- **Full Antigravity Edition v8.0 Sync:** Wired specs `31`–`40` across the corresponding `.agents/skills/` specialist skills.

## [7.2.0] - 2026-12-26

### Added & Synchronized (UAAS v7.2 — Complete 30-Spec Full-Stack Studio + Full Antigravity Edition Sync)
- **Environment Concept Artist & World-Building Engine** (`29-environment-concept-artist-and-world-building-engine.md`): True 1/2/3-point architectural perspective lock, authentic regional/era architecture (Indonesian urban/kampung/office, historical periods, cohesive sci-fi/fantasy), weather-reactive wet surfaces & puddle reflections, soft-focus living background extras, lived-in environmental storytelling, 3–4 plane FG/MG/BG depth separation, time-of-day & window light-bleed continuity, human-to-structure scale lock, and reusable Master Location Blueprint (zero teleporting furniture).
- **Dedicated Genre Playbook Engines** (`30-dedicated-genre-playbook-engines.md`): Four deep on-demand genre playbooks covering **Horror/Thriller/Mystery**, **Comedy/Sketch**, **Documentary/History/Biography**, and **Kids/Family/Fairytale** (complementing Commercial Ads & Education in `21-commercial-ad-and-education-engine.md`).
- **Full Antigravity Edition Synchronization (`.agents/skills/`):** Wired all 10 modular Antigravity skills (`studio-orchestrator`, `creative-showrunner`, `production-planner`, `character-world-designer`, `asset-production`, `animation-director`, `audio-director`, `video-editor`, `quality-controller`, `publishing-studio`) to the complete `01`–`30` production specification suite so Antigravity Edition and Gemini Edition (`@uaas`) share 100% feature parity.

## [7.1.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v7.1 — 30-Feature Colorist Grading, Typography/Thumbnail & Senior Film Editor Suite)
- **Colorist & Film-Look Grading Engine** (`26-colorist-and-film-look-grading-engine.md`): 8 cinema film-stock/LUT presets (Teal & Orange, Ghibli Warm Pastel, A24 Muted, Horror Cold Emerald, Cyberpunk Neon, Kodak 35mm, Noir B&W, Clean Commercial Pop), skin-tone vector protection, shot-to-shot white-balance/exposure lock, emotional color arc, highlight roll-off & filmic halation, deep shadow separation, 60-30-10 color harmony, aerial perspective depth, organic moving film grain/vignette, and color-blind/mobile-screen contrast guard.
- **Typography, Motion Graphics & Thumbnail Psychology Engine** (`27-typography-motion-graphics-and-thumbnail-engine.md`): High-CTR `0:00` auto-cover/thumbnail psychology, genre-matched 2-font pairing, Netflix-style documentary lower-thirds, beat-synced kinetic typography, animated data/timeline/comparison cards, smart `14–17 chars/s` subtitle reading-speed lock, TikTok/Reels/Shorts/YouTube UI safe-zone guard, text-behind-subject/mask opening titles, clean end-screen CTA layout, and anti-clutter one-focal-text QC.
- **Senior Film Editor & Pacing Rhythm Engine** (`28-senior-film-editor-and-pacing-rhythm-engine.md`): Walter Murch's Rule of Six cut priority, eye-trace cut continuity, millisecond comedic beat timing (`200–450ms` pause → punchline → `0.8–1.5s` reaction hold), tension accelerating cross-cutting, action-to-action match cuts, advanced J-Cut/L-Cut conversational flow, beat-synced montage compression, `1.2–2.5s` emotional breathing holds, anti-retention-drop pattern interrupts, and cold-open/mic-drop ending cuts.

## [7.0.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v7.0 — 40-Feature Next-Gen Video, Virtual 3D Camera & Expressive Voice/Dolby Audio Suite)
- **Next-Gen 2.5D Video Motion & Rigging Engine** (`23-next-gen-video-motion-engine.md`): Live2D-style 2.5D facial mesh warp, hierarchical skeletal rigging, depth-map 2.5D parallax, Verlet/pendulum cloth & hair physics, independent eye-gaze/micro-expression rig, real-time dynamic shadow casting, Hollywood zoom-through/mask-reveal transitions, sub-frame directional shutter motion blur, procedural surface shimmer, and adaptive on-ones/on-twos pacing.
- **Virtual 3D Camera & Master Cinematography Engine** (`24-virtual-3d-camera-dop-engine.md`): Virtual `X/Y/Z/Pitch/Yaw/Roll` camera space, simulated Dolly-Zoom (Vertigo), anamorphic optics, camera-rig archetypes, 0.4s rack-focus auto-tracker, motion-matched whip-pans, micro-reaction anticipation, A/B/C-Cam virtual coverage, FFT beat-locked micro-pulse, and dynamic `16:9 → 9:16` speaker-tracking auto-reframe.
- **Expressive Human Voice Acting & Dolby-Style Audio Engine** (`25-expressive-voice-acting-and-dolby-audio-engine.md`): Crying/sobbing/voice-break, 3-level anger scaling, 4-type natural laughter & smiling voice, fear/panic/airy whispers/sharp gasps, fatigue/sighs, human speech imperfections/interruptions, physical-action vocal effort, mid-sentence emotional shifts, anti-flat vocal QC, plus multi-band vocal sidechain (`300Hz–3kHz`), 3D stereo depth automation, adaptive score stem swapping, `-32 dB` room-tone bed, 3-part cinema hits, FFT beat markers, warm analog vocal saturation, and automated zero-click/zero-pop defect scanner.

## [6.4.0] - 2026-12-26

### Fixed & Upgraded (Gemini Edition `@uaas` v6.4 — Audio-First Master Clock & 3D Ultra-Realistic Lip-Sync Fix)
- **Audio-First Single Master Timeline** (`13-cinema-compositing-and-video-mastering.md`, `master-task-prompt.md`, `17-master-qc-and-zero-defect-gate.md`):
  - Mandates generating all spoken audio files FIRST, measuring exact millisecond durations, and deriving scene lengths, subtitle timestamps (`<= 50ms` tolerance), and per-frame RMS lip-sync curves (`~33ms` + strict silence gate) strictly from the actual audio waveforms to eliminate voice/text/mouth drift.
- **Photorealistic 3D Ultra-Realistic Lip-Sync Fix** (`12-senior-art-director-and-visual-references.md`, `SKILL.md`):
  - Prohibits pasting detached 2D cartoon mouth PNG stickers on 3D Ultra-Realistic faces; replaces with smooth feathered lower-face/mouth-region alpha-blending or subtle jaw-warp across identically-lit face states plus smart Over-the-Shoulder/Reaction/Cutaway blocking on long dialogue.

## [6.3.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v6.3 — Master Learning Material Architect)
- **Deep Pedagogical Crafting** (`21-commercial-ad-and-education-engine.md`, `SKILL.md`, `master-task-prompt.md`):
  - Added **Learning-Level Scaffolding** (PAUD/SD vs. SMP/SMA vs. University/Pro), **Worked-Example & Live Problem-Solving Mode**, **Memory Hook & Mnemonic Builder**, **Textbook/Notes/RPP-to-Curriculum Extractor**, **Interactive "Pause & Try" Practice Beat**, and an optional **Companion Study Sheet / 3-Question Quiz** bonus offer in Tab Chat.

## [6.2.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v6.2 — Short-Form, Mini-Series & Long-Form Format Mastery Engine)
- **Format Mastery Specification** (`shared/production-specification/22-short-form-mini-series-and-long-form-engine.md` synced to `dist/gemini/uaas/references/` — loaded on-demand):
  - *Mini-Series:* 5s "Previously On..." recap bridge, Season Mystery Box & Running Gag tracker, Character Relationship & Evolution tracker, 3-Type Pro Cliffhangers (Reveal / Danger Cut-to-Black / Decision), and Season Finale Payoff + Post-Credit teaser.
  - *Short-Form (`15–90s`):* 1.5s *In Medias Res* thumb-stopper, Viral Micro-Twist Escalation formula, 1.5–3.5s fast-cut rhythm, Healthy Debate comment-bait ending, and Seamless Infinite Loop formula.
  - *Long-Form (`5–15m`):* 30s Retention Promise & Flash-Forward Cold Open, Mid-Video Re-Hook (40–60%), Emotional Wave Pacing, 3–4 Location Variation Plan, YouTube Chapter Bumpers & Timestamps, Ensemble Cast Spotlight Balancing, Long-Game Foreshadowing, Deep-Dive Evidence Stack, Built-In `16:9 → 9:16` High-CTR Teaser Marker, and Memory-Safe Chunked Scene Pipeline (`2–3m` chunks + FFmpeg `concat`).

## [6.1.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v6.1 — Commercial Ad & Instructional Education Engine)
- **Commercial Ad & Education Engine Specification** (`shared/production-specification/21-commercial-ad-and-education-engine.md` synced to `dist/gemini/uaas/references/` — loaded on-demand):
  - *Commercial / UMKM / Brand Ads:* Product Hero-Shot & Feature Callout Spotlight, Anti-Skip Story-Ad / UGC Narrative, Clean Honest Price-Anchor/Promo/CTA Cards, Objection-Crusher Beat, and Multi-Hook Ad A/B Testing Pack (3 hook variants).
  - *Instructional / Education:* Feynman Analogy Engine, Progressive Step-by-Step Process & Flowchart Reveal, Active Recall 3-Second Countdown Mini-Quiz, Myth vs. Fact (`❌ vs ✅`) Split-Screen, and final *"Save / Screenshot This!"* Visual Cheat-Sheet Summary Card.

## [6.0.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v6.0 — 20-Feature Cinematic VFX & Visual Storytelling Pack)
- **Cinematic VFX & Visual Storytelling Pack** (`shared/production-specification/20-cinematic-vfx-and-visual-storytelling-pack.md` synced to `dist/gemini/uaas/references/` — loaded on-demand for token efficiency):
  - Atmosphere & Optical: Dynamic Weather VFX Loops, POV/CCTV/VHS Viewfinders, Subtle Cinema Optical Artifacts, Real-Time Time-of-Day Progression, Mirror/Window/Water Reflections.
  - UI & Transitions: Real-Time Phone Chat/Typing UI, Flashback/Dream/Letterbox Shifts, Style-Matched Emotional Micro-FX (Cartoon vs. 3D Ultra-Realistic), Split-Screen/PiP, Stylized Impact/Sakuga Flash Frames, Foreground Framing Obstacles, Animated Comic Panels.
  - Documentary & Engagement: Animated Maps/Timelines/Highlighter Docs, Netflix Cold-Open Title & Next-Episode Cards, Chapter Pill & Subtle Progress Bar, Diegetic/In-World Text, Background Easter Eggs, Silent-Viewing Readability Mode, Selective Color-Pop, and Optional **0.15s Auto-Cover Frame `0:00`** for Buffer/IG/TikTok.

## [5.2.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v5.2 — 3D Ultra-Realistic / Photorealistic CGI Mode)
- **3D Ultra-Realistic CGI Character Mode** (`12-senior-art-director-and-visual-references.md`, `09-scope-and-reality-guardrails.md`, `SKILL.md`, `master-task-prompt.md`):
  - Adds explicit support for original **3D Ultra-Realistic / Photorealistic CGI characters** (Unreal Engine / Cinema CGI grade) with natural skin pores, subsurface scattering, wet corneal catchlights, individual flyaway hair strands, and micro-woven fabrics.
  - Automatically switches off exaggerated cartoon squash & stretch in favor of subtle, grounded realistic micro-acting (weighted head/neck arcs, eye micro-saccades, realistic lip-sync) while keeping unauthorized real-person deepfakes strictly forbidden.

## [5.1.0] - 2026-12-26

### Added & Optimized (Gemini Edition `@uaas` v5.1 — Zero-Compromise Performance & Token-Efficiency Architecture)
- **Zero-Compromise Performance & Token-Efficiency Specification** (`shared/production-specification/19-zero-compromise-performance-and-token-efficiency.md` synced to `dist/gemini/uaas/references/`):
  - **Render Speed Without Quality Loss:** Pre-baked static asset effects, 2x3 expression/pose grid sheets, multi-core parallel scene rendering + instant FFmpeg `concat`, vectorized NumPy/OpenCV/FFmpeg native pipeline (`-preset fast -crf 18`), 3–5s pre-computed seamless overlay loops, and Two-Stage Smart QC (Pre-Render Gate + Post-Render Gate).
  - **Token Savings (Free & Paid Gemini):** Compacted `dist/gemini/uaas/SKILL.md` by eliminating duplicate prose while preserving 100% of all 20 engines, safety rules, and strict on-demand reference loading.

## [5.0.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v5.0 — Master Living Animation & Fluidity Engine)
- **Living Animation & Fluidity Engine Specification** (`shared/production-specification/18-living-animation-and-fluidity-engine.md` synced to `dist/gemini/uaas/references/`):
  - **Organic Arcs & Spring-Damper Physics:** Eliminates rigid straight-line robotic body movement in favor of curved arcs and cushioned spring-damper settles.
  - **Staggered / Offset Timing:** Enforces 2–5 frame hierarchical cascades (eyes lead → head +3f → shoulders +5f → hair/clothing/props settle last).
  - **Asymmetric Micro-Life & Non-Looping Randomization:** Randomized 2.2–5.5s blink intervals (+ occasional double-blinks), emotion-driven breathing cadence, and subtle human micro-fidgets.
  - **Smear Frames, Emotional Posture & Ghibli-Style Living World Ambience:** 1–2 smear/motion-trail frames on fast moves, full-body emotional posture/weight shifts, and subtle living environment motion (swaying curtains, curling steam, drifting dust/leaves).

## [4.9.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v4.9 — Master 8-Department Zero-Defect QC Release Gate)
- **Master 8-Department Zero-Defect QC Gate Specification** (`shared/production-specification/17-master-qc-and-zero-defect-gate.md` synced to `dist/gemini/uaas/references/`):
  - Enforces a strict pre-delivery release gate requiring multi-point timeline scrubbing (`0:00 → End`: opening, start/mid/end of every scene, every transition, every peak beat, final frame).
  - Audits all 8 studio departments: (1) Art & Character Continuity, (2) Lighting & Realistic Props, (3) Camera & Animation Motion, (4) Compositing & Layer Integrity, (5) Natural Voice, Zero Mispronunciation & 4-Layer Audio, (6) Typography, Subtitles & Safe Margins, (7) Story, Factual Accuracy & Safety, and (8) Technical MP4 & Aspect Ratio Mastering.
  - Mandates up to 3 silent auto-fix & full-regression passes before delivering the final MP4 to the user.

## [4.8.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v4.8 — Master Lighting, Atmosphere & Realistic Natural Props Engine)
- **Master Lighting & Realistic Props Specification** (`shared/production-specification/16-master-lighting-and-realistic-props-engine.md` synced to `dist/gemini/uaas/references/`):
  - **Three-Point Film Lighting & Atmosphere:** Motivated Key Light, rich tinted Fill Light (no muddy gray shadows), crisp Rim Light silhouette separation, warm-vs-cool color temperature contrast, single consistent cast-shadow direction, and volumetric atmosphere (*god rays*, distant haze, dynamic flicker).
  - **Production Design & Realistic Natural Props:** Real-world human-to-prop scale & ergonomics, material-accurate light behavior (glass specular/condensation, brushed metal, matte fabric folds, wood/paper/ceramic imperfections), locked separate-layer Hero Props, organic lived-in set dressing, and grounded contact shadows in Full-Scope QC.

## [4.7.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v4.6–v4.7 — Master Camera/DoP & Master Screenwriting Engine)
- **Master Cinematographer / DoP Upgrades (v4.6)** (`08-director-animator-craft.md`, `SKILL.md`, `master-task-prompt.md`):
  - Added **Lens Psychology** (`24mm Wide` vs `50–85mm Portrait Bokeh`), **Emotional Vertical Angles** (`Low Angle`, `High Angle`, `Eye-Level`, `Overhead`), **Format-Aware Blocking** (`16:9` horizontal pan vs `9:16` Vertical Tilt + Stacked Depth Framing + Dynamic Speaker Cut), **Pixar Eye-Trace Cut Continuity**, and **Genre-Specific Camera Tempo Profiles**.
- **Master Screenwriting, Story Architecture & Script Text Engine (v4.7)** (`shared/production-specification/15-master-screenwriting-and-story-engine.md` synced to `dist/gemini/uaas/references/`):
  - Enforces film-proper narrative structures (`Hook-Twist-Payoff`, **3-Act Pixar Story Spine**, and **A-Plot + B-Plot Season Arcs**), 3D character Wants/Flaws, natural **Subtext** (*Enter Late, Leave Early*), **Plant & Payoff (Chekhov's Gun)**, **Rule of Three**, proper `INT./EXT.` film screenplay format, **4-Track Script Text Precision** (Spoken Dialogue, Non-Redundant Narration, 3–5 word Kinetic Cards, Safe-Zone Subtitles), and a pre-prompt **Silent Table-Read Audit**.

## [4.5.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v4.5 — Cinema Sound Engineer, Natural Human Voice & Open-Source Audio Engine)
- **Cinema Sound Engineer & Natural Voice Specification** (`shared/production-specification/14-cinema-sound-engineer-and-natural-voice.md` synced to `dist/gemini/uaas/references/`):
  - **Natural Human Voice & Zero Mispronunciation:** Mandates realistic human breathing, sighs, soft chuckles, hesitations, and explicit pronunciation cues for acronyms/names/loanwords (ID & EN).
  - **Direction-Matched Spatial SFX & Open-Source Audio:** Adds stereo panning & distance depth synced to on-screen motion, micro-foley, acoustic space/reverb matching (room, hallway, phone EQ, inner monologue), and royalty-free/CC0 open-source audio sourcing (Freesound CC0, Pixabay Audio, Mixkit, OpenGameArt, Wikimedia Commons).
  - **Precision Mixing Hierarchy & Sound QC:** Locks mixing hierarchy (`-14 LUFS` lead vocals, `-6 to -3 dB` key SFX, `-18 to -22 dB` ducked BGM with `300Hz–3kHz` vocal carve, `-26 to -30 dB` ambience) and adds full-scope pronunciation, reverb, and stereo balance QC.

## [4.4.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v4.4 — Cinema Compositing & Video Mastering Engine)
- **Cinema Compositing & Video Mastering Specification** (`shared/production-specification/13-cinema-compositing-and-video-mastering.md` synced to `dist/gemini/uaas/references/`):
  - **Film Compositing Pass:** Edge light wrap, global color grade, soft bloom, subtle film grain, grounded contact shadows, and living environmental light overlays.
  - **Audio-Reactive Lip-Sync & Pro Transitions:** Amplitude/syllable-driven lip-sync (clean shut on pauses), Foreground Wipes, Match Cuts, 2–4 frame Impact Hit-Stops, and spring-eased kinetic typography.
  - **Broadcast/Social MP4 Mastering:** `H.264 High Profile (yuv420p, +faststart)` + `AAC 48 kHz Stereo` normalized to `-14 LUFS` (`-1.0 dBTP` ceiling).

## [4.3.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v4.3 — Senior Art Director, Anti-AI-Slop & Open-Source Visual Reference Engine)
- **Senior Art Director & Open-Source Visual References Specification** (`shared/production-specification/12-senior-art-director-and-visual-references.md` synced to `dist/gemini/uaas/references/`):
  - **Pre-Generation Open-Source Visual Research:** Searches open-source/public-domain visual repositories (Wikimedia Commons, Unsplash, Pexels, Smithsonian Open Access, Google Arts & Culture, OpenGameArt) in Tab Chat before locking visual art direction for authentic local, architectural, and historical details.
  - **Anti-AI-Slop & Tactile Natural Craft:** Explicitly forbids waxy/plastic skin, generic over-saturated neon lighting, sterile rigid symmetry, same-face syndrome, and sticker-on-photo mismatches; mandates subtle film grain, matte organic textures, lived-in clutter, and motivated real-world light sources.
  - **Shape Language & Multi-Angle/Action Pose Packs:** Enforces distinct silhouettes, 60-30-10 color harmony, 3/4 views, side/over-the-shoulder angles, and 2–3 dynamic action poses per main character.
  - **Art Direction Integration QC:** Added unified texture/lighting & anti-plastic checks to Full-Scope QC in `master-task-prompt.md`.

## [4.2.1] - 2026-12-26

### Changed (Licensing & Copyright Protection)
- Replaced `MIT` with strict **CC BY-NC-ND 4.0** (`LICENSE` & bundled `dist/gemini/uaas/LICENSE.md`) under `Copyright (c) 2026 nandasurya23`.
- Explicitly prohibits reselling, bundling into paid courses/classes/memberships, modifying for redistribution, or claiming false ownership of UAAS, while clarifying that users retain full rights to publish and monetize videos created with UAAS.
- Embedded official ownership & free-source notice directly inside `dist/gemini/uaas/SKILL.md` and `dist/gemini/uaas.zip`.

## [4.2.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v4.2 — Full Public Safety, Anti-Judol/Scam & Creator Civility Filters)
- **Expanded Zero-Tolerance Hard Blocks** (`09-scope-and-reality-guardrails.md`, `SKILL.md`, `master-task-prompt.md`):
  - Added hard blocks against **Online Gambling (Judol/Slot/Togel) & Illegal Pinjol**, **Financial Scams / Money Games / Fake Testimonials**, and **Elsagate** (harmful content disguised as kids animation) alongside NSFW, SARA, and Buzzer/Disinformation.
- **Creator Civility, Copyright & Ad Honesty Auto-Filters:**
  - Automatically redirects copyrighted character requests to original monetization-safe designs, filters out harsh profanity/body-shaming/bullying in comedy, adapts viral gossip into fictional phenomenon-focused stories, and blocks false medical/financial overclaims in ads.

## [4.1.0] - 2026-12-26

### Added (Gemini Edition `@uaas` v4.1 — Civic Integrity, Anti-Buzzer & Anti-Disinformation Firewall)
- **Zero-Tolerance NSFW & SARA Hard-Block Filter** (`09-scope-and-reality-guardrails.md`, `SKILL.md`, `master-task-prompt.md`):
  - Enforces an absolute, non-bypassable hard block against all NSFW/sexual content and all SARA (ethnicity, religion, race, inter-group) hate, mockery, stereotyping, or conflict provocation across Tab Chat discovery, Master Prompt generation, and Tab Task output.
- **Anti-Buzzer & Anti-Disinformation Firewall** (`09-scope-and-reality-guardrails.md`, `SKILL.md`):
  - Hard-blocks black campaigns, buzzer propaganda, fabricated rumors/fake news, manipulative opinion steering/rage-bait, character assassination, and deepfakes of real public figures.
  - Allows legitimate civic & public-policy commentary strictly under multi-source web verification, calm constructive policy/data critique (no aggressive sarcasm or personal insults), fictional relatable citizen characters, and respectful closing discussions.

## [4.0.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v4.0 — Fact-Verified Flagship Studio)
- **Mandatory Web Search, Zero-Distortion Fact-Check & Valid Citations** (`11-v4-audience-localization-and-fact-check.md`, `SKILL.md`, `master-task-prompt.md`):
  - Requires live web search in Tab Chat before scripting any historical, biographical, scientific, medical, legal, documentary, or factual educational video.
  - Strictly forbids fabricating, distorting, adding, or omitting core historical/scientific facts; requires presenting a **Verified Fact Sheet & Sources** card with real references (zero fake URLs) and locks factual accuracy into Full-Scope QC.
- **10 Creator & Audience Power Features:**
  - Auto A/B/C Hook Generator, Subtitle Kinetic Style Presets (`Viral Karaoke Highlight`, `Cinema Clean`, `Comic Speech Bubble`, `Edu Lower-Third`), Age-Tiered Pacing & Kids-Safe Mode, Dynamic Music-Beat Sync, Voice Chemistry & Banter Engine, Product/UMKM Ad Conversion Formulas (`PAS`, `AIDA`, `Before-After-Bridge`), Visual Flashcard / Auto-Glossary Overlays, Cultural Localization Engine, Interactive Audience Poll / "Choose Episode 2" Ending, and optional 10-Second Director's Mood Snapshot.

## [3.3.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v3.3 — Structured Curriculum & Multi-Episode Learning Architect)
- **Curriculum & Multi-Episode Learning Architect** (`10-creator-workflows-and-references.md`, `SKILL.md`, `master-task-prompt.md`):
  - Organizes any educational, tutorial, book-summary, onboarding, or serialized topic logically from fundamentals to mastery.
  - Splits material cleanly across the **exact episode count and exact duration per episode** requested by the user (`45–60s` micro-learning, `2–5 min` lessons, or `8–15 min` deep dives).
  - Presents a **Curriculum Roadmap Table** for user approval before scripting Episode 1.
  - Structures each episode with a Real-World Hook, Visual Metaphors & Animated Diagrams, Micro-Recap/Interactive Question, and Next-Episode Bridge.
  - Upgraded the save card into **Continuity & Curriculum Save Card** tracking `Episode X of N`, locked characters/brand, covered material, and exact next-episode plan.

## [3.2.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v3.2 — Creator Studio & Visual/Video Reference Adapter)
- **Creator Workflows & Reference Adapter Specification** (`shared/production-specification/10-creator-workflows-and-references.md` synced to `dist/gemini/uaas/references/`):
  - **Visual & Video Reference Deconstructor:** Accepts uploaded reference images or videos in Tab Chat, extracts Reference DNA (art style, color palette, cut rhythm, camera moves, typography, audio energy), applies engine-reality & originality guardrails, embeds Reference DNA into the Master Prompt, and reminds users to attach key reference images in Tab Task.
  - **Raw Content Adapter:** Converts pasted articles, class notes, slides, threads, or product briefs into vivid film-like animated stories.
  - **Brand & Channel Identity Lock:** Optional brand colors, typography feel, safe-zone logo/watermark, mascot, and standard CTA carried into Master Prompts and Continuity Save Cards.
  - **Story Doctor:** Optional 4-point pre-render story audit (3s Hook, Conflict, Peak/Twist, Ending Payoff) to save Free-Tier quota before running Tab Task.
  - **Multi-Clip Repurpose Mode:** Generates 3 standalone recomposed `9:16` Master Prompts from a long `16:9` video's top moments.

## [3.1.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v3.1 — Pro Cameraman / Director of Photography Engine)
- **Pro Cameraman / DoP Craft** (`08-director-animator-craft.md`, `SKILL.md`, `master-task-prompt.md`):
  - **Organic Camera Physics:** Micro-handheld / Steadicam breathing (±2–4px subtle drift), strict cinematic ease-in-out curves (forbids linear robotic pans/stops), and damped impact shake.
  - **Motivated Camera Moves:** Slow Push-In, Slow Pull-Out Reveal, Snap-Zoom / Crash-Zoom, Conversational Tracking Pan + Reaction Cuts, and Whip-Pan with subtle motion blur.
  - **Multi-Plane Parallax (3–4 Depth Layers) & Simulated Rack Focus** for authentic film-lens depth.
  - **Anti-Monotonous Shot Rhythm & Compositional Hygiene:** Prohibits repeating identical framing back-to-back; enforces balanced headroom, lead/looking room, and viewer comfort (zero motion-sickness jitter).
  - **Cameraman QC Audit:** Added explicit camera smoothness, shot variety, and headroom/lead-room checks to the Full-Scope QC checklist.

## [3.0.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v3.0 — Smart Guardrails & Custom Character Name Lock)
- **Scope & Reality Guardrails Specification** (`shared/production-specification/09-scope-and-reality-guardrails.md` synced to `dist/gemini/uaas/references/`):
  - **Honest Capability Notice + Auto-Translate:** Clearly explains in Tab Chat that UAAS uses layered assets (Nano Banana) + code-driven animation (not Veo/Sora live-action or 360° real-world physics) and immediately translates wild requests into achievable, epic stylized motion.
  - **Scope Funnel:** Enforces safe production bounds (`1 Video = 1 Premise`, `1–5` chars short / `≤ 7–8` long, `1–4` locations, `max 15 min` per render or automatic Mini-Series split).
  - **Smart Motion Translator:** Translates impossible live-action/360° requests (car chases, martial arts fights, massive crowds, storms) into proven code-driven animation techniques.
  - **Pre-Flight Feasibility Check (Green / Yellow / Red)** & **Safety/Policy Guardrails** to prevent mid-render blocks.
- **Exact Custom Character Name Lock:** Explicitly asks users during Tab Chat discovery for their own desired character names (plus "choose for me" fallback) and enforces exact spelling across Visual Anchors, Dialogue, Narration, Voice Casting, Subtitles, Full-Scope QC, and Continuity Save Cards.

## [2.1.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v2.1 — Pro 4-Layer Sound Design & Cinematic Screenwriting)
- **Professional 4-Layer Sound Design & Genre SFX Library:** Added explicit 4-layer audio architecture (Vocal + Dynamic Genre Backsound + Continuous Ambience + Precision Spot SFX) and full genre SFX matrix including Horror backsound (dark drones, eerie strings, accelerating heartbeat, creaking floorboards) & Jumpscare SFX (sudden stings, screeches, slamming doors), plus Comedy, Drama, Action/Sci-Fi, and Education/Documentary SFX.
- **Full Screenplay, Dialogue & Mini-Series Plotting:** Upgraded `master-task-prompt.md` and `SKILL.md` so every video (short or long) includes a real scene-by-scene screenplay with natural human dialogue, narration, acting beats, and exact inline `[SFX]` / `[BGM]` cues — plus dedicated **Mini-Series Mode** (Series Roadmap, Episode Arcs, Cliffhanger Bridges, and Continuity Save Cards).
- **Anti-Robotic Creative Storytelling Guardrails:** Enforces natural conversational phrasing, distinct character speech habits, subtext, visual gags, and cinematic flow so outputs feel like watching a real movie rather than a robotic AI summary.

## [2.0.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas` v2.0 — Pro Director & Senior Animator Engine)
- **Director & Animator Craft Specification** (`shared/production-specification/08-director-animator-craft.md` synced to `dist/gemini/uaas/references/`):
  - **Genre-Adaptive Physics, Lighting & Audio Presets** across Comedy, Drama, Horror/Mystery, Education/Explainer/Ad, Action/Sci-Fi/Fantasy, and Documentary/History.
  - **Director's Camera Vocabulary & Visual Metaphor Cutaways** (`Wide Establishing`, `Medium Two-Shot`, `Dramatic Close-Up`, `Split-Screen`, `Dutch Angle`, `Freeze-Frame + Spotlight`).
  - **Studio-Grade Voice Acting & Audio Transitions** (`[emotion]` & `[pause]` tags, **Silence-as-a-Weapon**, smooth **J-Cut / L-Cut** bridges).
  - **Retention & Viral Pacing Engine** (Pattern Interrupt every 8–15s for social platforms + optional **Loopable Ending** for `9:16` Shorts/Reels/TikTok).
  - **Pro Animator Principles:** Secondary Motion (`Anticipation → Action → Follow-Through`), **Eye-Line Match**, **Listening Acting**, and **Staging / Silhouette Readability**.
  - **Visual Storytelling:** `"Show, Don't Tell"`, **Emotional Color Script**, and **Rule of Thirds & Depth of Field**.
  - **Spatial Continuity & Rhythm:** **180-Degree Rule & Spatial Lock** + `Setup → Build-up → Peak/Turn → Release` Beat Sheet with **0.3–0.8s Reaction Holds**.
- **Surgeon Mode (Targeted Repair + Full Regression QC):** Added dedicated Surgeon Mode workflow and prompt template in `master-task-prompt.md` for fixing specific defects in already-rendered MP4s while locking working scenes and running full `0:00 → End` regression QC.
- **Optional Publishing Kit Offer:** Lightweight 1-line opt-in offer after Master Prompt delivery for platform-tailored Titles, Captions/Descriptions, and Thumbnail concepts (zero YouTube bias).

## [1.1.0] - 2026-12-26

### Added & Upgraded (Gemini Edition `@uaas`)
- **Dual-Language & Multi-Language Control:** Auto-detects chat language and separates Chat Language vs. Video Language (Bahasa Indonesia, English, other languages, and Bilingual audio+subtitle mode).
- **Beginner-First & Gemini Free-Tier Support:** Jargon-free guidance with A/B/C choices (+ "Choose for me"), Quota-Safe sizing for Gemini Gratisan, and **Continuity Save Cards** for multi-part / episodic series.
- **Pacing & Visual Guardrails:** ~130–145 words/minute duration balancing, Locked Character Visual Anchor Blocks, Auto-Hook Openers, and subtitle safe-margin character limits (`42` chars/line for `16:9`, `28` for `9:16`).
- **Advanced Multi-Revision & Full-Scope Regression QC:** Cascade Prompt Sync across all sections on every Tab Chat revision, and mandatory **Full-Scope QC** in Tab Task auditing ALL scenes, ALL visual assets, ALL audio tracks, ALL subtitles, and ALL transitions from `0:00` to end (never checking only 1 sample frame), including full regression re-checks after every revision.
- **Ready-to-Upload Package:** Built clean `dist/gemini/uaas.zip` with `SKILL.md` at archive root.

## [1.0.0] - 2026-12-26

### Added
- **Shared Production Specification** (`shared/production-specification/`):
  - Two-mode architecture (Creative Chat Mode & Production Execution Mode) and 13-stage workflow.
  - Mandatory aspect ratio policy (`16:9` with recomposed `9:16` teaser, `9:16` with no extra teaser, `1:1`/custom).
  - 5-tier Tool Capability Detection and Zero-Fabrication policy.
  - Character Bible (10 attributes) and World Bible continuity lock standards.
  - 8 animation techniques and 7 audio layer standards.
  - 4-pillar Quality Control framework (Story, Visual, Audio, Technical) with auto-fix loop and delivery priority order.
  - Universal platform-agnostic distribution guide.
- **10 Canonical Production Templates** (`shared/templates/`):
  - `production-brief.md` (all 26 fields), `character-bible.md`, `world-bible.md`, `script.md`, `storyboard.md`, `scene-breakdown.md`, `asset-list.md`, `audio-plan.md`, `quality-control-report.md`, and `final-delivery-report.md`.
- **Antigravity Edition** (`.agents/skills/`):
  - 10 modular Skills: `studio-orchestrator`, `creative-showrunner`, `production-planner`, `character-world-designer`, `asset-production`, `animation-director`, `audio-director`, `video-editor`, `quality-controller`, and `publishing-studio`.
- **Gemini Edition** (`dist/gemini/universal-ai-animation-studio/`):
  - Self-contained, script-free Markdown Skill package ready for import into Gemini Apps, including `SKILL.md`, 8 reference files, and all 10 synchronized templates.
- **Documentation** (`docs/` and root):
  - `README.md`, `LICENSE`, `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/architecture.md`, `docs/gemini-compatibility.md`, `docs/antigravity-setup.md`, `docs/production-workflow.md`, and `docs/limitations.md`.
- **Validation Suite** (`validation/validate_uaas.py` and `validation/validation-report.md`):
  - Automated verification of Antigravity Skills, Gemini Edition compliance, frontmatter, template parity, aspect ratio rules, and documentation integrity.
