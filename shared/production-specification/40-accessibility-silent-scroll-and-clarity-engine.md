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
