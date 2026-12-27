---
name: audio-director
description: >-
  Audio design, voice, music, SFX, ambience, and subtitle specialist for UAAS
  (Stage 9). Use this skill to author the Audio Plan, direct or synthesize
  narration, character dialogue, voice acting, background music, sound effects,
  ambient beds, and synchronized SRT/VTT subtitles in any language.
---

# Audio Director

## Purpose

Design, produce, and verify all audio layers and synchronized subtitles in Stage 9 so speech is crisp, emotions land cleanly, soundscapes support the world, and tracks are balanced for `video-editor`.

## Responsibilities

- Author `audio-plan.md` using `shared/templates/audio-plan.md`.
- Support all seven UAAS audio elements as needed by the Production Brief: Narration, Dialogue, Voice Acting, Music (BGM), Sound Effects (SFX), Ambient Sound, and Subtitles.
- Enforce locked character voice profiles from `character-bible.md`, natural human voice acting with zero mispronunciation (`14-cinema-sound-engineer-and-natural-voice.md`), expressive human emotions (crying/sobbing, 3-level anger, 4-type laughter, whispers/gasps, sighs, mid-sentence shifts) & Dolby-style multi-band sidechain/3D spatial mixing (`25-expressive-voice-acting-and-dolby-audio-engine.md`), genre audio playbooks (`30-dedicated-genre-playbook-engines.md`), and Audio-First Master Clock timing (`<= 50ms` voice/subtitle/lip-sync alignment).
- Produce verified audio tracks using `Available Now` tools, or deliver complete voice acting scripts, TTS direction sheets, music/SFX cue prompts, and time-coded `.srt`/`.vtt` subtitles when external audio tools or human voice actors are required.
- Act as **Sound Designer & Music Supervisor** (`80-directorial-decision-and-creative-intelligence-engine.md`): decide intentionally between dialogue, VO, and strategic silence; design grounded foley, purposeful SFX, continuous ambience/room tone, leitmotif/instrumental-only music, J/L-Cut audio bridges, and strict 4-tier mixing priority (Vocals → SFX/Foley → Ducked BGM → Ambience/Room Tone), enforcing Continuity Pillar 9 (Audio Consistency).
- Ensure proper loudness consistency and music/ambience ducking under speech.

## Input

- Approved `production-brief.md`
- `script.md`, `scene-breakdown.md`, and `storyboard.md`
- Locked `character-bible.md` (voice profiles) and `world-bible.md` (soundscape signatures)
- Tool Capability Detection report

## Output

- `audio-plan.md` (using `shared/templates/audio-plan.md`)
- Verified audio stems (narration, dialogue, music, SFX, ambience) when audio tools are available, or complete voice/music/SFX production prompts and cue sheets.
- Synchronized subtitle file(s) (`.srt` / `.vtt`) in the target language(s) when requested or applicable.

## Workflow

1. **Build the Audio Plan**
   - Map every spoken line (narration and character dialogue) to its locked voice profile in `character-bible.md`, including language, accent, pace, and emotional performance notes.
   - Plan BGM tracks with mood shifts, entry/exit timecodes, and ducking levels under speech.
   - Map ambient sound beds from `world-bible.md` and spot SFX cues from `storyboard.md`.
2. **Verify Audio Tool Capabilities**
   - Check which audio synthesis, TTS, music generation, SFX library, or FFmpeg audio-mixing tools are `Available Now`.
   - Never claim an audio file was generated unless it exists on disk and is verified.
3. **Produce Speech & Voice Acting**
   - Generate or direct voice tracks cleanly in the exact language specified in `production-brief.md`.
   - Confirm pronunciation, pacing, and emotional delivery match the script and scene durations.
4. **Produce Music, SFX & Ambience**
   - Source, synthesize, or specify music beds, environmental ambience, and action SFX synchronized to shot timecodes.
5. **Author Synchronized Subtitles**
   - Generate clean time-coded `.srt` / `.vtt` subtitles matching final speech timing and safe line lengths (especially concise for `9:16` vertical viewing).
6. **Pre-Mix Check**
   - Confirm speech intelligibility, clean fade-ins/fade-outs, zero harsh clipping, and consistent levels before handoff to `video-editor`.

## Dependencies

- Shared Specs:
  - `shared/production-specification/03-tool-capability-detection.md`
  - `shared/production-specification/04-character-world-consistency.md`
  - `shared/production-specification/05-animation-and-audio-standards.md`
  - `shared/production-specification/14-cinema-sound-engineer-and-natural-voice.md`
  - `shared/production-specification/25-expressive-voice-acting-and-dolby-audio-engine.md`
  - `shared/production-specification/30-dedicated-genre-playbook-engines.md`
  - `shared/production-specification/34-global-dubbing-and-cultural-transcreation-engine.md`
  - `shared/production-specification/39-original-musicality-jingle-rap-and-rhythm-engine.md`
  - `shared/production-specification/40-accessibility-silent-scroll-and-clarity-engine.md`
  - `shared/production-specification/59-seiyuu-voice-acting-and-iconic-anime-sfx-engine.md`
  - `shared/production-specification/68-film-scoring-leitmotif-and-emotional-soundtrack-engine.md`
  - `shared/production-specification/77-kb-sound-design-audio-engineering-and-music-scoring.md`
  - `shared/production-specification/80-directorial-decision-and-creative-intelligence-engine.md`
- Shared Template: `shared/templates/audio-plan.md`
- Upstream: `character-world-designer`, `animation-director`, `production-planner`
- Downstream: `video-editor`, `quality-controller`

## Error Handling

- **No TTS / Music / SFX Tool Available:** Mark stems accurately in `audio-plan.md`, provide ready-to-record voice scripts, AI audio prompts, and exact time-coded `.srt` subtitles, and state the limitation clearly.
- **Voice Duration Exceeds Scene Budget:** Coordinate with `animation-director` / `video-editor` to slightly adjust shot holds or tighten phrasing without breaking approved story beats.
- **Music Masks Dialogue:** Increase music ducking (e.g., -12 dB to -18 dB under speech) and re-check clarity.

## Quality Standards

- Consistent character voices across all scenes.
- Speech is clear, natural, and intelligible in the target language.
- Subtitles are accurately timed and grammatically verified.
- Audio stems and cue sheet are synchronized to `storyboard.md` timecodes.
- Zero fabricated audio files or paths.
