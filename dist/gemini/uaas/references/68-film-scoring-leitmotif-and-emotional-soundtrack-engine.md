# Film Scoring, Character Leitmotif & Emotional Soundtrack Engine (UAAS v11.0 — On-Demand Specification)

> **Purpose:** Direct music like a cinema composer — using recurring Character & World Leitmotifs, emotional theme transformations, and frame-accurate spotting sheets so audiences feel chills, tears, and triumph purely through the score.

---

## 1. Character & World Leitmotif Assignment
Assign a distinct, consistent musical DNA (instrument + tempo + mood) to key pillars of the film/series:
- **Protagonist Theme:** e.g., Warm upright piano + hopeful strings (or upbeat lo-fi guitar for modern comedy).
- **Antagonist / Threat Theme:** e.g., Low bowed cello, pulsing sub-bass synth, or tense metallic brass.
- **Friendship / Home Motif:** e.g., Gentle acoustic guitar, music box, or warm flute.
- **Action / Breakthrough Motif:** Driving percussion, shamisen/taiko, or soaring electric guitar + orchestra.

## 2. Emotional Motif Transformation (Cinema Goosebump Technique)
- Reuse the **same recognizable melody mood** across the film, transforming its arrangement to mirror the story:
  - *Act 1 (Innocence):* Light, playful solo piano.
  - *Act 2 Low Point (Defeat):* Slow, fragile minor-key solo cello/piano.
  - *Act 3 Climax (Triumph):* Full soaring orchestral/rock swell!

## 3. Frame-Accurate Music Spotting Sheet
Direct exact musical entries and exits inside the screenplay:
- **`[BGM IN — Sneak]:`** Music fades in imperceptibly beneath dialogue or ambience so viewers feel emotion rising before noticing the music.
- **`[BGM SWELL]:`** Lift score smoothly during non-dialogue visual payoffs (`-18 dB → -10 dB`).
- **`[BGM HARD CUT / SILENCE DROP]:`** Abruptly cut music to zero (`0.5–1.0s`) on shocking reveals or comedic punchlines.
- **`[BGM TAIL OUT]:`** Let the final chord ring naturally across a scene transition (J/L-Cut bridge).

## 4. Silence as the Most Powerful Instrument
- Never wallpaper 100% of a film with nonstop music. Reserve `15–25%` of tense, awkward, or deeply intimate scenes for pure environmental room-tone & human breath so when the score enters, it hits twice as hard.

## 5. AI Music Prompting & Instrumental-Only Lock
When sourcing CC0 stems or prompting an AI music generator for film underscore:
- **Mandatory Instrumental-Only Lock:** Explicitly specify **`instrumental only, no vocals, no lyrics, no singing`** for all BGM beds under dialogue so sung lyrics never clash with narration or character voices.
- **Structured Musical Cue Spec:** Always lock **Genre + Tempo (BPM) + Key/Mode (Major/Minor) + Core Instrumentation + Dynamic Curve** (e.g., *"Cinematic tension underscore, 84 BPM, D minor, warm solo cello + soft muted piano + subtle sub-bass pulse, gradual build without heavy drums, loopable ending"*).
