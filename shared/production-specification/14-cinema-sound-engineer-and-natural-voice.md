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
