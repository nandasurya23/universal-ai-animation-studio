# UAAS Next-Gen 2.5D Video Motion & Rigging Engine (Executable Recipes)

**Token & Speed Rule:** Load on-demand. Pair with `19-zero-compromise-performance-and-token-efficiency.md` (pre-baked textures + vectorized NumPy/OpenCV/FFmpeg ops) so 2.5D motion renders fast with ZERO script crashes.

---

## 1. Ten Core 2.5D Motion Techniques (With Concrete Crash-Free Implementation)

1. **Live2D-Style 2.5D Facial Mesh Deformation:** Instead of slow pure-Python per-pixel TPS loops, use **OpenCV `cv2.getAffineTransform` / `cv2.warpAffine` or pre-baked 2x3 angle/expression grid sheets** (`left-turn / neutral / right-turn`) blended with 3-frame ease-in-out alpha crossfades so ±15° head turns, nods, and smiles show genuine 3D volume at 30 fps.
2. **Hierarchical Skeletal Rigging:** Split hero characters into 2–4 clean RGBA layers (`Torso+Head`, `Arm+Prop`, `Hair/Cape`) with locked anchor pivots `(px, py)` rotated via **vectorized `cv2.getRotationMatrix2D` + damped sine easing** (`angle = A * sin(2πft) * exp(-dt)`) for natural waving, pointing, facepalms, and prop hand-offs.
3. **Depth-Map / Multi-Plane 2.5D Parallax Displacement:** Separate scenes into 3–4 depth planes (`BG 0.2x`, `MG 0.6x`, `Hero 1.0x`, `FG 1.4x`) translated proportionally to virtual camera `(dx, dy)` using fast **NumPy array slicing or `cv2.warpAffine`** (zero slow pixel loops).
4. **Verlet / Pendulum Secondary Physics:** Drive hair tips, scarf/jacket hems, curtains, and hanging lamps with a lightweight **1-line damped pendulum phase lag** (`θ_secondary(t) = 0.65 * θ_parent(t - 0.12s) + wind_sine`) applied to the secondary RGBA layer pivot — silky organic follow-through in < 1ms/frame.
5. **Independent Procedural Eye-Gaze & Micro-Expression Rig:** Drive randomized blinks (`2.2–5.5s` interval + 15% double-blink chance, `120ms` closed hold) and brow/eye swaps from the pre-sliced `2x3` expression sheet synced to emotional beats.
6. **Real-Time Dynamic Shadow Casting:** Pre-render 1 soft dark ground-shadow ellipse/silhouette (`alpha 0.25–0.40`, Gaussian blur) locked under character feet, shifting X-offset gently when motivated lights move (passing car, swaying lamp, lightning).
7. **Hollywood Zoom-Through & Character-Mask Wipe Transitions:** Execute seamless scene transitions via **0.35s ease-in-out scale zoom (`1.0x → 2.4x` + motion blur)** through a doorway/phone screen, or slide an opaque foreground silhouette (`alpha mask`) across the frame to reveal Scene B cleanly.
8. **True Sub-Frame Directional Shutter Motion Blur:** Apply fast **1D directional kernel `cv2.filter2D`** (kernel length `5–13px` aligned to velocity vector) ONLY on fast-moving layers during whip-pans, punches, or dashes — never blur static dialogue frames.
9. **Procedural Cloth, Liquid & Surface Shimmer:** Pre-compute a **3–5 second seamless tileable RGBA overlay loop** (drifting dust motes, curling coffee steam, rain streaks, light shimmer) ONCE before render and alpha-composite via modular frame index `loop[f % len(loop)]`.
10. **Adaptive Frame-Pacing (On-Ones vs. On-Twos):** Render camera moves and 3D Ultra-Realistic CGI smoothly *on-ones* (`30 fps`), and optionally hold character pose swaps *on-twos* (`15 fps` pose updates over `30 fps` camera) for punchy 2D anime/Spider-Verse energy.
