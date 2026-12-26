# UAAS Cinema Compositing, Audio-Reactive Motion & Video Mastering Specification (v4.4)

**Version:** 4.4.0  
**Applies to:** Gemini Edition (`@uaas` v4.4) & Antigravity Edition

---

## 1. Cinema Post-Processing & Light-Wrap Compositing Pass

Never export raw unblended sprite layers stacked flat over a background. Apply a unified film compositing pass across every shot:
- **Edge Light Wrap:** Allow background light color to wrap subtly around character silhouettes so foreground characters belong naturally inside the scene's lighting environment (zero "pasted sticker" edges).
- **Global Color Grade:** Apply one cohesive color-grading pass over characters, props, and background together per act (following the Emotional Color Script).
- **Soft Bloom & Organic Film Grain:** Add gentle bloom/glow on real light sources (lamps, monitors, sunlight, magic/neon accents) and a subtle organic film grain across the final frame to unify all assets.

---

## 2. Ground Contact Shadows & Dynamic Environmental Lighting

- **Grounded Contact Shadows:** Place a soft, dynamic contact shadow beneath every standing/seated character and table prop that shifts smoothly with movement or jumps — characters must never look like they are floating.
- **Living Light Overlays:** Cast subtle animated environmental lighting onto characters and foregrounds where appropriate (e.g., flickering monitor glow on a face, lightning flash during horror, drifting sunlit dust / god rays, or swaying overhead lamp shadows).

---

## 3. Audio-First Master Clock, RMS Lip-Sync & Zero-Drift Subtitles (v6.4 — CRITICAL)

- **Audio-First Single Master Timeline (0 ms Drift):** ALWAYS generate all spoken narration and dialogue audio files **FIRST** before building the video timeline. Measure the **exact millisecond duration** of every audio clip and derive (1) exact scene durations, (2) exact subtitle start/end timestamps, and (3) exact lip-sync frame curves strictly from those measured audio files — NEVER guess durations manually.
- **RMS Amplitude Envelope + Silence Gate Lip-Sync:** Extract per-frame speech RMS energy (`~33ms` per frame at 30 fps) from the actual audio track. Mouth opens proportionally ONLY when `rms > silence_threshold` and closes 100% cleanly during breath pauses and silence. *(For 3D Ultra-Realistic CGI, use smooth feathered mouth-region blending or subtle jaw-warp — NEVER paste detached 2D cartoon mouth stickers.)*
- **Emphatic Micro-Acting Sync:** Synchronize subtle head bobs, eyebrow lifts, and hand gestures with vocal stress peaks so performance feels alive and expressive.

---

## 4. Pro Transitions & Impact Hit-Stop

Upgrade beyond repetitive cross-fades:
- **Foreground Wipe:** Pass a silhouette, prop, or motion-blurred foreground element across the lens to transition cleanly between scenes.
- **Match Cut:** Link the shape, motion, or position of an object at the end of Scene A to a matching element at the start of Scene B.
- **Impact Hit-Stop (2–4 Frame Freeze):** Hold 2–4 frames at the exact peak of a comedic shock, physical impact, or jumpscare reveal before springing into recoil — dramatically amplifies impact.

---

## 5. Kinetic Typography & Subtitle Polish

- Animate on-screen titles, flashcards, and subtitles with smooth **spring pop-in / slide-up easing** (never harsh abrupt snapping).
- Guarantee high legibility on any background using a clean soft drop-shadow or subtle semi-transparent pill backdrop while strictly obeying platform safe margins.

---

## 6. Broadcast & Social-Media MP4 Mastering Spec

Prevent compression blur or quiet mobile playback after uploading to Instagram, TikTok, or YouTube:
- **Video Codec:** `H.264 (High Profile)`, pixel format `yuv420p`, `30 fps` (or `24 fps` for cinematic films), `+faststart` moov atom for instant streaming playback, and high-clarity target bitrate suitable for crisp 1080p edges.
- **Audio Mastering:** `AAC 48 kHz Stereo` normalized to **`-14 LUFS`** integrated loudness with a **`-1.0 dBTP`** true-peak safety ceiling so speech and SFX sound full, punchy, and distortion-free on phone speakers and headphones alike.
