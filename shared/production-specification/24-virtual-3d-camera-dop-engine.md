# UAAS Virtual 3D Camera & Master Cinematography Engine (Executable Recipes)

**Token Rule:** Load on-demand when directing advanced camera choreography. Every move MUST use **smooth ease-in-out curves (`3t² - 2t³` or cosine ease)** — FORBID stiff linear robotic pans or abrupt stops.

---

1. **Virtual 3D Camera Space (`X, Y, Z, Pitch, Yaw, Roll`):** Compute per-layer screen transform from depth `z` (`parallax_factor = 1.0 / z`) using a single camera state `(cam_x, cam_y, cam_zoom, cam_roll)` applied via vectorized **`cv2.warpAffine` (borderMode=`cv2.BORDER_REFLECT_101`)** or FFmpeg `zoompan`.
2. **Simulated Dolly-Zoom (Vertigo Effect):** On peak shock or plot-twist beats (`0.8–1.5s`), scale the **BG layer up `1.0x → 1.35x`** while subtly scaling the **Hero layer `1.0x → 0.94x`** simultaneously — instant unmistakable Vertigo dread in 2.5D.
3. **Simulated Anamorphic Cinema Optics:** Pre-bake subtle oval bokeh on night BG lights, optional 1-pass horizontal bloom streak (`cv2.GaussianBlur` wide X / tight Y) on bright headlights/lamps, and a `5–12%` edge vignette.
4. **Camera-Rig Archetype Presets (Concrete Pixel Drift):**
   - **Tripod Lock (Edu/Doc):** `0px` drift, clean cuts + smooth `1.0x → 1.06x` slow push-ins.
   - **Steadicam Glide (Drama):** Smooth Perlin/dual-sine breathing drift (`±2–4px` X/Y, `±0.15°` roll, period `4–6s`).
   - **Handheld Urgent (Action/Horror):** Higher-frequency damped shake (`±5–9px`, `±0.4°` roll) + `0.25s` decaying impact shake (`exp(-8t)`) on hits.
   - **Whip-Comic Rig (Comedy):** Crisp `0.2s` ease-out snap-zoom (`1.0x → 1.18x`) on punchlines + `0.3s` deadpan freeze hold.
5. **Rack-Focus Auto-Tracker:** Pre-bake 1 blurred copy of BG and 1 blurred copy of FG (`cv2.GaussianBlur`), then crossfade `sharp ↔ blurred` over `0.4s` whenever speaking focus shifts between foreground and background (zero per-frame blur cost!).
6. **Whip-Pan Motion-Matched Cuts:** End Scene A with a `0.15s` fast pan + horizontal directional blur, and start Scene B with matching incoming velocity + decelerating ease-out for seamless *one-take* energy.
7. **Micro-Reaction Camera Anticipation:** Lead camera pan `3–4 frames` (`~100–130ms`) toward a door, phone, or incoming character right before the hero turns.
8. **Multi-Camera Virtual Coverage (`A-Cam / B-Cam / C-Cam`):** Cover dialogue across 3 distinct angles (*Master Wide*, *Speaker 3/4 or OTS*, *Listener Reaction Close-Up*) — never lock one static shot > 4.5s.
9. **Beat-Locked Micro-Pulse Camera (Ads & Montages):** Apply subtle `±1.5%` zoom pulse synced to audio beat peaks on high-energy cuts.
10. **Dynamic Safe-Zone Auto-Reframe (`16:9` → `9:16` Teaser):** Track active speaker center `(face_x)` with ease-in-out horizontal pan (`crop_w = 608px` scaled to `1080x1920`, or split-screen stacked framing for 2 speakers) — NEVER use a static naive center-crop.
11. **Practical Lens Optics & Perspective Compression Reference:** Specify focal length explicitly in every Nano Banana image prompt:
    - **`18–24mm` Wide:** Expands spatial depth, exaggerates foreground size (establishing shots, claustrophobic horror, absurd comedy).
    - **`35–50mm` Natural Cinema:** Human-eye perspective with minimal distortion (primary OTS & dialogue workhorse).
    - **`85–135mm` Telephoto / Portrait:** Compresses background with creamy shallow DoF (`f/1.8–f/2.8`) for emotional close-ups.
12. **180-Degree Shutter Rule for Motion Blur:** Match simulated shutter blur to `1 / (2 × fps)` (`1/60s` at `30 fps`) on fast motion; keep crisp staccato shutter only for frantic action or horror panic.
