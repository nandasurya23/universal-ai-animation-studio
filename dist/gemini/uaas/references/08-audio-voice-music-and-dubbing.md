# UAAS Bundle 08 — Natural Voice Acting, Dolby 4-Layer Audio, Global Dubbing, Musicality & Accessibility



> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).



<!-- SOURCE: 14-cinema-sound-engineer-and-natural-voice.md -->

# UAAS Cinema Sound Engineer, Natural Human Voice & Open-Source Audio Specification (v4.5)

**Version:** 4.5.0  
**Applies to:** Gemini Edition (`@uaas` v4.5) & Antigravity Edition

---

## 1. Natural Human Voice, Breath & Zero-Mispronunciation Protocol (CRITICAL)

Voiceovers and character dialogue must sound **indistinguishable from real human actors speaking naturally** — NEVER stiff, robotic, or mispronounced:

1. **Human Breathing, Non-Verbal Acting & Bold Emotional Projection:**
   - Include natural micro-breaths before long phrases, expressive sighs (`[hela napas]`), soft chuckles (`[ketawa kecil]`), throat clears, hesitations (`"eh..."`, `"hmm..."`), and **unmistakably bold emotional delivery** (NEVER polite/flat TTS during anger, panic, grief, or anime hype).
   - Write **explicit directorial acting cues per line** (e.g., `[ACTING: Suara tegas penuh amarah, tarik napas tajam, tempo cepat, tekan keras di kata "CUKUP!"]`) and use expressive punctuation (`CAPS` on stressed words, `!` for firm attack, `...` for breath/hesitation, `—` for sharp cutoffs).
   - Never run sentences back-to-back with zero breathing space like a machine.
2. **Zero-Mispronunciation & Crystal-Clear Articulation (ID & EN):**
   - Explicitly guide pronunciation for abbreviations, acronyms, foreign loanwords, brand names, and numbers in the screenplay (e.g., write phonetic/spoken cues when needed so words are never garbled or misread).
   - Use natural punctuation (`...`, `—`, commas) intentionally to control conversational rhythm, pauses, and word emphasis.

### 1A. Mandatory Gender-to-Voice Casting Lock (ZERO Gender-Swap / ZERO Drift — v11.3 CRITICAL)
- **Explicit Voice Casting Lock Table:** Before generating ANY audio, lock EVERY character in a strict table:
  `Character Name | Gender (MALE / FEMALE) | Age Tier | Locked Voice ID | Speaking Vibe`
- **Absolute Gender Match Rule:**
  - Every **`MALE`** character MUST be assigned a verified **MALE Voice ID** (e.g., Gemini TTS: `Puck`, `Charon`, `Fenrir`, `Orus`, `Alnilam`, `Algieba`, `Enceladus`, `Iapetus`, `Umbriel`; Edge-TTS: `id-ID-ArdiNeural`).
  - Every **`FEMALE`** character MUST be assigned a verified **FEMALE Voice ID** (e.g., Gemini TTS: `Kore`, `Aoede`, `Zephyr`, `Leda`, `Callirrhoe`, `Autonoe`, `Despina`, `Erinome`; Edge-TTS: `id-ID-GadisNeural`).
  - **STRICTLY FORBIDDEN:** Assigning a female voice to a male character or a male voice to a female character (unless explicitly requested by the user for a specific gag), or switching a character's Voice ID mid-video!
- **Pre-Render Voice Verification:** Verify every generated dialogue clip's speaker tag against the Voice Casting Lock Table; if any single line has the wrong gender or mismatched voice, **reject and regenerate that line immediately** before video assembly.

---

## 2. Story-Driven & Direction-Matched SFX + Open-Source Audio Sources

Every sound effect must directly mirror **what is happening on screen and which direction it moves**:
- **Spatial Stereo Panning & Distance Depth:** Gently pan character dialogue to match left/right screen staging (±15%), pan moving SFX across stereo space (e.g., vehicle passing left→right, horror whisper in left/right ear, footsteps approaching from distant reverb to close dry).
- **Subtle World Foley:** Layer grounded micro-foley (chair creaks, cup set on table, footsteps, paper rustle, keyboard taps, fabric shift) synced tightly to character actions.
- **Open-Source / Royalty-Free Audio Research:** Where available, search and reference authentic **CC0 / open-source / royalty-free audio libraries** (such as **Freesound CC0, Pixabay Audio, Mixkit, OpenGameArt Audio, Wikimedia Commons Audio**) to ground SFX and ambience authentically and keep videos 100% copyright-safe for monetization.

---

## 3. Acoustic Space & Voice Filter Matching

Match vocal acoustics to the physical scene rather than leaving every line in one dry studio booth:
- **Narrator:** Clean, warm close-mic presence.
- **Indoor Room / Office / Bedroom:** Subtle tight natural room ambience.
- **Hallway / Cave / Horror Setting:** Eerie spatial decay/reverb matching space size.
- **Phone Call / Walkie-Talkie / Intercom:** Bandpass EQ filter (`300Hz–3.4kHz`) + faint static.
- **Internal Thought / Monologue:** Soft subtle echo/reverb distinguishing inner thought from spoken dialogue.

---

## 4. Precision Mixing Hierarchy & Frequency Separation

Maintain strict broadcast-grade balance across all 4 audio layers:
1. **Layer 1 — Lead Vocals (Narration & Dialogue):** Primary focus, **center-locked mono-safe** (stereo pan max `±15%`, no heavy stereo wideners that thin out on phone speakers), apply **`highpass=f=80`** rumble cleanup before compression/mixing, normalized toward **`-14 LUFS`** master (`-1.0 dBTP` ceiling) with gentle de-essing.
2. **Layer 4 — Key Spot SFX & Mobile-Speaker Psychoacoustics:** Crisp accents around **`-6 to -3 dB`** relative to vocal peak. Apply **`highpass=f=100..120`** on secondary foley, and layer **upper-mid harmonics (`1–3 kHz`)** on impacts/explosions + **`2–5 kHz` presence texture** on foley (footsteps, paper, clicks) so heavy SFX still punch clearly on small phone speakers that cannot reproduce `<200Hz` sub-bass.
3. **Layer 2 — Dynamic BGM (Score):** Smoothly ducked to **`-18 to -22 dB`** under speech (with subtle mid-frequency carve around `300Hz–3kHz` so music never masks vocals), rising gracefully to **`-10 to -12 dB`** during music-only transitions.
4. **Layer 3 — Continuous Environmental Ambience:** Gentle spatial bed at **`-26 to -30 dB`** with smooth crossfades across cuts (J-Cut/L-Cut).

---

## 5. Sound Engineer QC Audit (Full-Scope Addition)

Before MP4 export in Tab Task, Full-Scope QC must verify across `0:00 → End`:
- Zero mispronounced words, garbled acronyms, or robotic flat delivery; natural human breathing and emotional cadence throughout.
- Smooth, transparent BGM ducking (zero harsh volume pumping) and zero clicks/pops at audio edit points.
- Consistent acoustic space/reverb per location and balanced stereo spatial panning.


---


<!-- SOURCE: 25-expressive-voice-acting-and-dolby-audio-engine.md -->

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


---


<!-- SOURCE: 34-global-dubbing-and-cultural-transcreation-engine.md -->

# Global Multi-Language Dubbing & Cultural Transcreation Engine (UAAS v8.0 — On-Demand Specification)

> **Purpose:** Enable creators to adapt any UAAS animation into global languages (e.g., Indonesian ↔ English, Japanese, Spanish, Arabic, Korean, French, etc.) without losing humor, emotional resonance, or frame-accurate lip-sync — turning one production into a multi-market channel.

---

## 1. Cultural Transcreation (Never Literal Word-for-Word Translation)
- Adapt idioms, slang, jokes, honorifics, and cultural metaphors into **native-feeling equivalents** in the target language rather than stiff literal translations:
  - Example: Indonesian *"tepok jidat / anak baru sok jago"* → natural English *"facepalm / overconfident rookie"* or natural Japanese/Spanish cultural equivalents that land the exact same comedic/emotional punch.

## 2. Isochronous Dubbing Timing Lock (`±5%` Syllable Match)
- Craft translated dialogue/narration lines so their natural spoken duration stays within **±5%** of the original scene/shot duration — allowing existing visual animation and camera choreography to be reused cleanly without rebuilding every scene from scratch.

## 3. Automatic Audio-First Re-Clocking & Lip-Sync Re-Sync
- When producing a dubbed language variant:
  1. Generate the new target-language voice tracks FIRST.
  2. Measure exact millisecond durations and per-frame RMS waveforms (`~33ms`).
  3. Automatically re-drive mouth lip-sync states (cartoon frames or 3D Ultra-Realistic feathered mouth-blend/jaw-warp) and subtitle timestamps strictly from the NEW audio (`<= 50ms` tolerance).

## 4. Vocal Identity & Emotional Casting Parity
- Preserve each character's exact **vocal archetype** across languages (age, pitch range, energy, comedic/serious delivery, crying/anger/laughter intensity) so Character X sounds unmistakably like the same person in Indonesian, English, and Japanese.

## 5. On-Screen Text & Diegetic Sign Localization
- Identify and localize ALL visible on-screen text (titles, lower-thirds, kinetic callouts, phone chat bubbles, UI labels, whiteboard notes, and optional `0:00` Auto-Cover text) into the target language so zero untranslated text leaks into the global version.

## 6. Global Script & Typography Layout Guard (Latin / CJK / RTL Arabic)
- Automatically adapt subtitle and motion-graphic layout to the target script:
  - **Latin (EN/ID/ES/FR):** Max 38–42 chars/line (`16:9`) or 22–28 chars/line (`9:16`), `14–17 chars/s`.
  - **CJK (JA/KO/ZH):** Max 16–20 chars/line (`16:9`) or 11–14 chars/line (`9:16`), clean line breaks without splitting words awkwardly.
  - **RTL (Arabic/Urdu):** Proper right-to-left text alignment, mirrored progress/arrow direction where appropriate, connected ligature rendering, and safe-zone protection.

## 7. Cultural Sensitivity & Taboo Check Across Markets
- Review gestures, symbols, humor, and idioms against the target audience's cultural norms so nothing accidentally becomes offensive or confusing in the localized market.

## 8. Localized Humor & Pun Rescue Protocol
- When a source-language pun cannot translate directly, replace it with an **equally funny target-language pun or visual-anchored joke** that fits the exact same on-screen visual action.

## 9. Multi-Language Publishing Metadata Parity
- When optional Publishing Kit is requested, generate culturally localized Titles, Descriptions/Captions, Hashtags, and High-CTR Thumbnail text tailored to each target market's search habits.

## 10. Native-Ear Dubbing QC Check
- Audit every dubbed line for zero foreign-accent mispronunciation of native words, natural conversational cadence (never robotic translationese), and clean `M&E` (Music & Effects) stem preservation at `-14 LUFS`.


---


<!-- SOURCE: 39-original-musicality-jingle-rap-and-rhythm-engine.md -->

# Original Musicality, Jingle, Rap & Rhythmic Storytelling Engine (UAAS v8.0 — On-Demand Specification)

> **Purpose:** Enable tight, catchy, beat-accurate musical storytelling for UMKM/brand jingles, kids' educational songs, comedic rap battles, musical intros, and rhythmic poetry — eliminating off-beat, syllable-bloated AI lyrics.

---

## 1. Strict BPM & Syllable-Meter Lock
- Define exact target **BPM** (e.g., `90–100 BPM` boom-bap rap, `115–128 BPM` upbeat UMKM jingle/pop, `100–115 BPM` cheerful kids' song) and **4/4 bar structure**.
- Lock syllable counts per line (e.g., `8–10 syllables/bar`) with natural stressed-syllable alignment so every word lands squarely on the musical beat — zero rushed tongue-twister cramming.

## 2. Catchy Earworm Hook & Chorus Architecture
- For ads/jingles and kids' songs, craft a short **3–6 word melodic/rhythmic hook** repeated 2–3 times so viewers remember the brand name, product benefit, or educational formula immediately after 1 listen.

## 3. Clean Rhyme-Scheme & Internal-Rhyme Craft
- Select intentional rhyme patterns matching tone:
  - *Kids / Educational Mnemonic:* Clean `AABB` or `ABAB` end-rhymes.
  - *Comedic Rap / Battle / Roast-Free Banter:* Crisp multisyllabic rhymes + internal rhymes with rhythmic punchline drops.
  - *Brand Jingle:* Tight `AABA` hook resolving directly on the brand/product name.

## 4. Musical Structure Blueprint (Short & Full)
- *15–30s Jingle:* `2s Beat Intro → 10s Problem/Verse → 10s Catchy Brand Chorus → 3s Sonic Logo Tag`.
- *60–120s Song / Rap:* `Intro → Verse 1 → Pre-Chorus/Build → Chorus Hook → Verse 2 (Escalation/Twist) → Final Chorus + Mic-Drop Beat Cut`.

## 5. Visual Beat-Drop Choreography
- Sync animation keyframes strictly to musical downbeats (`FFT` kick/snare markers):
  - Character head-bob, shoulder bounce, hand gestures, background light pulses, and kinetic lyric pops hit cleanly on beats 1 & 3 (or 2 & 4 snare snaps).

## 6. Beat-Stop Punchline Drop (Rap & Comedy)
- Cut the instrumental beat completely for `0.5–1.0s` right on a killer comedic rhyme or product reveal (*acappella mic-drop*), then slam the bass/beat back in on the reaction shot.

## 7. Sing-Along Karaoke & Rhythmic Lyric Sync
- Display lyrics with smooth, high-contrast **word-by-word beat highlight** (`<= 50ms` audio-locked) positioned cleanly inside safe zones so audiences and kids can sing along effortlessly.

## 8. Vocal Clarity Over Instrumental Mix
- Apply multi-band vocal sidechain (`300Hz–3kHz`) so sung/rapped lyrics stay 100% intelligible over punchy drums and melody without burying consonants.

## 9. Cultural & Linguistic Cadence Authenticity
- Respect natural stress patterns of the target language (e.g., natural Indonesian phrasing/pantun flow vs. English iambic/trochaic stress) — never force awkward robotic pronunciation just to force a rhyme.

## 10. Rhythmic Table-Read QC
- Audit every lyric line aloud against the target BPM before production; trim or rewrite any bar that feels cramped, off-meter, or unpronounceable.


---


<!-- SOURCE: 40-accessibility-silent-scroll-and-clarity-engine.md -->

# Accessibility, Silent-Scroll & Multi-Device Clarity Engine (UAAS v8.0 — On-Demand Specification)

> **Purpose:** Guarantee every UAAS animation is 100% comprehensible, comfortable, and visually sharp whether watched on mute during a commute, on a small budget smartphone, by deaf/hard-of-hearing audiences, or on a large desktop monitor.

---

## 1. 100% Mute-Proof Visual Storytelling (Silent-Scroll Standard)
- Design every scene so a viewer scrolling **with sound OFF** immediately understands the story, emotion, and payoff via:
  - Expressive silhouettes & facial acting.
  - Clear visual cause-and-effect framing.
  - Clean, high-contrast, audio-synced subtitles/captions from `0:00` to the final second.

## 2. Inclusive Descriptive Captions (Deaf & Hard-of-Hearing Friendly)
- When enabled or for narrative/comedy/horror videos, include concise bracketed audio-context tags for story-critical off-screen sounds and tone shifts:
  - Examples: `[suara pintu berderit pelan]`, `[musik tegang berhenti mendadak]`, `[bisikan pelan]`, `[bunyi error beruntun]`.
  - Keep speaker attribution clear when 2+ characters talk rapidly or off-screen.

## 3. Budget-Smartphone `5.5"` Readability Audit
- Verify that every key visual detail, character expression, chart/diagram, and text line remains effortlessly legible when scaled down to a small `5.5"` mobile screen at `40–50%` brightness:
  - Minimum readable subtitle/callout font scale, bold stroke/backdrop contrast, zero hairline thin fonts.

## 4. Photosensitivity & Seizure-Safe Flash Guard (WCAG / Harding Standard)
- Strictly cap high-contrast screen flashes, lightning strobes, Sakuga impact frames, and rapid red-flash transitions to **<= 3 flashes per second** with smooth luminance damping.
- Never generate harsh rapid black-white strobing loops that cause eye strain or photosensitive risk.

## 5. High-Contrast WCAG AA/AAA Text & UI Ratios
- Enforce a minimum **4.5:1** contrast ratio (target **7:1+** for subtitles and key callouts) between text and its immediate backdrop pill/shadow, regardless of bright skies or chaotic backgrounds.

## 6. Color-Blind Safe Visual Signaling
- Never communicate crucial information (quiz answers, `Myth vs. Fact`, team colors, warnings, charts) using **Red vs. Green color alone** — always pair color with distinct icons/shapes (`❌ vs ✅`, patterns, labels, or luminance difference).

## 7. Motion-Sickness & Vestibular Comfort Guard
- Prevent nausea-inducing excessive camera roll, jittery un-damped handheld shake, or conflicting multi-direction background scrolls. Keep Steadicam breathing subtle (`±2–4px`) and impact shakes brief (`<= 250ms`) with smooth damping.

## 8. Dual-Environment Audio Intelligibility (Phone Speaker + Headphones)
- Master audio (`-14 LUFS`, `-1.0 dBTP`) so dialogue stays crystal clear both on tiny mono smartphone speakers (avoiding muddy low-mid buildup) AND on stereo headphones (clean binaural width without ear-piercing harshness at `4–6kHz`).

## 9. Cognitive Clarity & Anti-Overload Pacing
- Avoid bombarding viewers with simultaneous dense paragraphs, rapid-fire narration, and competing pop-ups. Give the brain clean visual hierarchy (1 focal visual + 1 focal text/subtitle) per beat.

## 10. Multi-Device Final Sanity Check
- Include a dedicated accessibility & mute-readability pass inside Stage 11 QC (`17-master-qc-and-zero-defect-gate.md`) confirming safe flash rate, mute comprehension, and mobile contrast compliance before MP4 export.


---
