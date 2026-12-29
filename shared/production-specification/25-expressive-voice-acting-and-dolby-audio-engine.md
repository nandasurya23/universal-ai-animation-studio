# UAAS Expressive Human Voice Acting & Dolby-Style Audio Engine (v7.0 — 20 Techniques)

**Version:** 7.0.0  
**Token Rule:** Load on-demand to direct lifelike emotional vocal acting and broadcast-grade spatial mixing.

---

## Part A: Expressive Human Voice Acting Engine (#1–#10 — Anti-Flat TTS)

1. **Crying, Sobbing & Voice-Break Engine:** Authentic vocal tremor, choked breath/sniffle (`[isak/tarik napas]`) mid-sentence, slower fragile cadence, and slight voice crack on heartbreaking words — never a flat voice saying *"I am sad"*.
2. **3-Level Anger Scaling:**
   - *Level 1 (Cold Annoyance/Sarcasm):* Low volume, slow razor-sharp diction.
   - *Level 2 (Tense/Snapping):* Hard consonant attack, faster cadence.
   - *Level 3 (Explosive Shout):* Strong vocal projection + realistic room echo without harsh clipping.
3. **4-Type Natural Laughter & "Smiling Voice":** Distinguish soft amused *chuckles*, full *belly laughs* at comedy peaks, awkward *nervous giggles*, and audible *smiling warmth* in happy dialogue.
4. **Fear, Panic, Airy Whispers & Sharp Gasps:** Crisp startled gasps, hurried panting during chases/panic, close-mic airy whispers when hiding, and trembling fear cadence.
5. **Fatigue, Deep Sighs & Relief Cadence:** Heavy exhales before speaking, slightly dragged tempo when exhausted/sleepy, and authentic relieved exhales (*"huuuh... finally!"*).
6. **Human Speech Imperfections & Natural Interruptions:** Selective realistic hesitations (*"eh... wait..."*, *"umm..."*), spontaneous self-corrections, and natural overlapping interruptions during heated arguments.
7. **Physical-Action Vocal Effort:** Reflect physical activity in vocal texture (breathless while running, strained effort when lifting, slight shiver in cold weather, sipping mid-chat).
8. **Age & Character Vocal Fingerprint Lock:** Distinct locked vocal timbre per character (innocent child, fast energetic teen, warm authoritative adult, slightly raspy elder) maintained 100% consistently across episodes.
9. **Mid-Sentence Emotional Shift:** Allow realistic emotional pivots *inside a single sentence* (e.g., `[confident] "Relax, it's totally fine..." → [sudden panic] "...wait, why did the lights go out?!"`).
10. **Anti-Flat Vocal Acting QC Gate & Concrete Emotion Prosody Table:** Never rely on a vague 1-word tag like `(marah)`. Pair explicit `[ACTING: ...]` direction + `CAPS`/`!`/`...`/`—` emphasis with concrete TTS prosody & FFmpeg acoustic shaping so **even standard TTS sounds boldly emotional**:
    - **Angry / Firm / Anime Shout:** `rate +10% to +15%`, `pitch +3 to +5Hz`, punchy stress on key words + warm vocal compression & subtle room reflection.
    - **Sad / Defeated / Tired:** `rate -10% to -15%`, `pitch -2 to -4Hz`, longer breath pauses (`0.5–0.8s`).
    - **Shocked / Panicked:** `rate +15% to +20%`, `pitch +5 to +7Hz`, preceded by a sharp inhale/gasp.
    - **Whisper / Tense / Horror:** `rate -8%`, `pitch -2Hz`, boost close-mic presence (`3–6 kHz`).
    - **Anime Inner Monologue:** Subtle airy reverb separating internal thoughts from spoken dialogue.
    - **Stage-1 QC Hard Rule:** If any climax line (anger/shock/grief) still sounds flat or polite, **reject & regenerate that line at +1 intensity level** before video assembly.

---

## Part B: Dolby-Style Sound Design & Precision Mixing Engine (#11–#20)

11. **Dynamic Multi-Band Vocal Sidechain:** Duck primarily the vocal clarity band (`300Hz–3kHz`) in BGM during speech so bass warmth and musical sparkle remain rich while dialogue stays crystal clear.
12. **Binaural / 3D Stereo Depth Automation:** Automate smooth left→right stereo panning combined with distance cues (subtle low-pass roll-off + wet reverb tail when far → crisp dry when close).
13. **Emotional Adaptive Score Stem Swapping:** Transition BGM organically across emotional beats (e.g., drop drums to solo piano on sadness, swell strings/synth back on triumph) without abrupt music cuts.
14. **Phoneme & Punctuation Micro-Pacing:** Enforce natural conversational pause timing (`comma ≈ 0.2s`, `period ≈ 0.45s`, `ellipsis ≈ 0.7s`, rising inflection on questions) synced strictly to the Audio-First Master Clock.
15. **Contextual Room-Tone Continuity Bed:** Maintain a subtle location-matched room tone (`-32 dB`) across dialogue gaps to eliminate jarring amateur "dead air" silence.
16. **3-Part Cinema Impact & Riser Design:** Build every jumpscare, collision, or dramatic reveal from 3 synchronized SFX layers: *Sub-Bass Drop* + *Mid Impact Punch* + *High Shimmer/Reverb Tail*.
17. **Voice-Acting Micro-Texture Layer:** Match mic proximity to acting (intimate close-mic for whispers/secrets vs. slightly distant room-reflected voice when shouting across a room).
18. **FFT Beat & Transient Auto-Sync Marker:** Extract exact millisecond beat/drop timestamps from BGM so Engine Video & Camera lock cuts and micro-pulses right onto musical beats.
19. **Warm Analog Vocal Saturation & True-Peak Limiter:** Subtle warm vocal saturation + brickwall true-peak limiter at `-1.0 dBTP` (`-14 LUFS` master) for rich, distortion-free playback on any phone speaker.
20. **Automated Audio Defect Scanner & Single-Pass FFmpeg Audio Graph (3–5s Mix, Mobile-Speaker Ready):** Execute the entire 4-layer mix inside **ONE native FFmpeg `filter_complex` graph** (`highpass=f=80` on vocals, `highpass=f=110` on secondary foley, `aresample=48000,aformat=channel_layouts=stereo` → `sidechaincompress` vocal ducking → `equalizer` presence/mobile harmonics `1–5 kHz` → `alimiter=limit=0.89` → `loudnorm=I=-14:TP=-1.0:LRA=11`) with 5ms `afade` micro-fades and mono-safe center-locked dialogue. Stage 1 QC scans for DC offset, clipping, clicks, and dialogue collisions.
