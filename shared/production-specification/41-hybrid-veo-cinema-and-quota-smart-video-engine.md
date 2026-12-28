# Hybrid Veo Cinema & Ultra-Quota-Saver AI Video Engine (UAAS v8.2 — On-Demand Specification)

> **Purpose:** Allow **Gemini AI Pro** and **Gemini AI Ultra** users to harness Google's native **Veo** AI video model (`~5–8s` per clip) for breathtaking cinema hero shots **WITHOUT burning daily quota, breaking character consistency, or ruining Indonesian/multilingual lip-sync** — while keeping **Gemini Free / Plus** 100% safe on zero-Veo Nano Banana 2.5D mode.

---

## 1. Tier-Aware Quota Budgeter (Automatic by Gemini Plan)
Ask or detect the user's preferred mode in Tab Chat:
- **Free / Plus / Maximum-Quota Mode (`0 Veo Clips` — Default):** 100% Nano Banana layered assets + 2.5D Virtual 3D Camera & Code Animation. Zero Veo quota spent; full visual quality preserved.
- **Gemini AI Pro — Ultra-Saver Hybrid Mode (`MAX 1 Veo Clip / Video`):** Protects Pro's tight daily Veo allowance (~3–5 clips/day) so users can still produce **3–5 hybrid cinema videos per day**.
- **Gemini AI Ultra — Cinema Director Hybrid Mode (`2–4 Veo Clips / Video`):** Unlocks Opening Hook + Climax Action + Living Backdrop + B-Roll variety while keeping dialogue scenes 100% locked in 2.5D.

## 2. Smart Auto-Skip Filter (`0 Veo` When Unnecessary)
- If a video is primarily indoor talking-head comedy, whiteboard tutorial, infographic explainer, or pure 2D cartoon where Nano Banana 2.5D + Virtual 3D Camera + VFX Loops already achieve 95%+ identical impact, **automatically recommend `0 Veo Clips`** so the user saves their Pro Veo quota for high-impact cinematic projects.

## 3. "1 Clip = 3–4 Cinema Shots" Multi-Beat Slicing
- Never waste 3 separate Veo generations on 3 short moments.
- Design **ONE continuous 8-second camera-move Veo prompt** containing 3 distinct visual beats (e.g., *0.0–2.5s: wide neon rain street → 2.5–5.5s: smooth push-in through glass cafe window → 5.5–8.0s: dramatic close-up of steaming coffee/glowing screen*).
- Use FFmpeg to **slice that single 8s clip into 3–4 separate B-roll cuts** distributed across Opening Hook, Mid-Video Transition, and Climax/Outro. **1 Veo quota = 3–4 expensive cinema shots.**

## 4. Fast Slow-Motion Stretch (`0.6x–0.75x`, Anti-Timeout)
- Stretch atmospheric, scenic, or emotional Veo B-roll clips to **`0.6x–0.75x` slow motion** using fast CPU-safe FFmpeg filters (`setpts=1.35*PTS,framerate=fps=30` or `tblend=all_mode=average` — **AVOID heavy `minterpolate` optical-flow on Cloud VM CPUs**, which can stall 5–10 minutes and trigger timeouts!), turning a single **8-second Veo clip into 11–13 seconds** in 2–3 seconds at zero extra quota cost.

## 5. Seamless Living Backdrop Loop (`1 Clip = 3–15 Min Living World`)
- Generate **1 single 8-second Veo clip** of pure environmental motion (rain streaks on window, moving night traffic, drifting clouds, flickering campfire, swaying sunlit leaves).
- Convert it via FFmpeg into a **seamless crossfade / ping-pong loop** and composite Nano Banana 2.5D characters cleanly on top — **1 Veo clip powers an entire 3–15 minute video's living background**.

## 6. First-Frame Anchor Bridge & Zero-Retry Policy (Anti-Waste Gate)
- **NEVER** call Veo blindly or burn retries guessing the visual look:
  1. Generate and QC the **Nano Banana First-Frame Anchor Image FIRST** (matching exact Character/World Bible lighting, palette, and architecture — near-zero quota cost).
  2. Only after the First-Frame image passes QC, trigger **EXACTLY 1 Veo generation** (`MAX_VEO_RETRIES = 0` in Ultra-Saver Mode) using that image as the start frame so style & colors match adjacent 2.5D scenes seamlessly.
  3. Fix any minor framing, speed, exposure, or duration tweaks strictly in **FFmpeg** (crop, stabilize, LUT grade, speed-ramp) — NEVER burn a second Veo clip for minor polish.

## 7. Veo Audio Mute & UAAS Dolby Audio Override (Zero Broken Lip-Sync)
- **FORBID** relying on Veo to generate long spoken dialogue or Indonesian/slang lip-sync (high risk of morphing mouths and garbled speech).
- Keep all dialogue/lip-sync scenes on UAAS's **Audio-First Master Clock 2.5D/3D-Realistic Engine** (`<= 50ms` accuracy).
- Mute or attenuate native Veo audio (`-∞ dB` or subtle ambience bed only) and replace it with UAAS's **4-Layer Expressive Voice Acting, Dynamic BGM, and Spatial SFX**.

## 8. Seamless Color, Film-Grain & Transition Blending
- Match the Veo clip's color temperature, contrast curve, film grain (`2–5%`), and exact resolution/FPS (`1920x1080` or `1080x1920`, `30 fps`) to the surrounding 2.5D scenes using the active Colorist LUT (`26-colorist-and-film-look-grading-engine.md`).
- Bridge Veo ↔ 2.5D cuts with **Whip-Pans, Foreground Wipes, Match Cuts, or J-Cut Sound Bridges** so viewers never notice the switch.

## 9. Reusable Cross-Episode "Veo B-Roll & Intro Bank"
- For Mini-Series or ongoing channels (Ep 1–20), generate **1 Veo Series Intro / City Establishing Shot** in Episode 1 and **reuse that exact verified clip** across all subsequent episodes (`0` extra Veo quota spent on Ep 2–20).

## 10. Automatic Graceful Fallback (Zero Render Failure)
- If Veo is unavailable on the user's account tier, rate-limited, or out of daily quota during Tab Task execution, **automatically fall back cleanly** to UAAS's **Virtual 3D Camera (`24`) + Dynamic VFX Loop (`20`)** without failing or halting the MP4 render, and note the fallback honestly.

## 11. Model-Agnostic I2V Motion Prompting Rules (Anti-Morphing)
Whether targeting Veo or any connected Image-to-Video (I2V) generator, structure every motion prompt cleanly to prevent limb/face warping:
- **Single-Action-Per-Clip Rule:** Direct **1 clear primary subject action + 1 motivated camera move** per 5–8s clip (never cram 3 complex plot events into one I2V prompt).
- **Separate Subject Motion vs. Camera Motion:** State `[SUBJECT MOTION]` and `[CAMERA MOTION]` explicitly (e.g., *"Subject slowly turns head screen-left as rain falls; camera executes a smooth slow push-in, 50mm lens, steady framing"*).
- **First-Frame → Last-Frame Continuity Bridge:** When chaining consecutive I2V shots, extract the clean final frame of Clip A as the visual lighting/color reference for Clip B, or cut across a motivated angle change (Wide → OTS/ECU) rather than forcing continuous morphing.
