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
