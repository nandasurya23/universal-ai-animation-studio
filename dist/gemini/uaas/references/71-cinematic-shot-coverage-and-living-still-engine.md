# Cinematic Shot Coverage, Living-Still Film & Nano Banana Camera-Lock Engine (UAAS v11.5 — On-Demand Specification)

> **Purpose:** Eliminate boring flat front-facing "puppet-theater" visuals so even still or minimally animated layered images feel **100% like watching a gripping feature film** — by enforcing true 7-angle Hollywood shot coverage, 6 living-still cinema tricks, and **strict camera-accurate Nano Banana image generation prompts** so camera direction never breaks or flips.

---

## PART A: Anti-Front-Facing Rules & 7 Mandatory Film Camera Angles

### 1. Hard Cap on Front-Facing "Mugshot" Framing (`<= 15%`)
- **FORBID** staging more than `15%` of a video with characters staring straight into the camera lens (except intentional 2s opening hooks or mockumentary camera glances).
- **Zero Back-to-Back Repeat Framing:** Never place two consecutive shots with the exact same camera angle and shot size. Rotate across **at least 4–5 distinct angles per 30 seconds**.

### 2. Seven Mandatory Cinematic Camera Angles
1. **Over-the-Shoulder (OTS):** Blurred foreground shoulder/back-of-head of Listener A on screen-edge looking across at Speaker B — instantly sells real 3D room depth.
2. **Three-Quarter & Side Profile (`45°–75°`):** Characters angled naturally toward each other, props, windows, or the field — far more cinematic than flat front-facing.
3. **Extreme Close-Up (ECU) Emotion & Prop Inserts:** Tight macro cuts to narrowing eyes, clenched fists, trembling hands on a mug, cleats on grass, scoreboard digits, or phone alerts.
4. **Low-Angle Hero / Threat Shot:** Camera placed low looking upward (`24mm–35mm`) to convey power, authority, awe, or intimidation.
5. **High-Angle / Overhead Top-Down:** Elevated or bird's-eye angle over a desk, room, alley, or stadium pitch to break eye-level monotony.
6. **Back-Shot / Silhouette:** Character seen from behind facing a glowing skyline, stadium tunnel, rain-streaked window, or looming rival.
7. **Foreground Framing ("Peeking" Depth Shot):** Camera framed through a doorway edge, past a blurred laptop monitor, coffee cup, or fence bars in the immediate foreground so viewers feel physically inside the scene.

---

## PART B: Nano Banana Camera-Accurate Image Prompt Blueprint (ANTI-NGACO CAMERA LOCK)

A film camera move ONLY works if the **generated Nano Banana image itself** has the exact right angle, lens perspective, and facing direction! Every Nano Banana shot prompt MUST obey these 4 strict rules:

1. **Lead Every Prompt With Explicit Camera Framing:**
   Always start the image generation prompt with **`[Shot Size] + [Camera Elevation/Angle] + [Lens Feel] + [Exact Facing Direction]`**:
   - *OTS Example:* `"Over-the-shoulder medium shot from behind Character A's soft-blurred left shoulder in the left foreground, focusing sharply on Character B on the right third facing screen-left (3/4 profile), 50mm cinema lens, shallow depth of field..."`
   - *Low-Angle Example:* `"Dramatic low-angle wide shot from knee height looking upward (24mm lens), Character A positioned slightly left-of-center looking down-right, low horizon line, stadium floodlights glowing behind..."`
   - *ECU Insert Example:* `"Extreme close-up 85mm macro shot of Character B's clenched hand gripping a steaming ceramic mug on a dark wooden desk, warm side window rim light, blurred office background..."`
2. **Strict 180-Degree Left/Right Gaze Lock:**
   - Within any conversation or standoff, lock **Character A ALWAYS facing Screen-Right (`→`)** and **Character B ALWAYS facing Screen-Left (`←`)** in every single Nano Banana prompt so shot-reverse-shot cuts align naturally — NEVER generate both characters facing the same direction or staring awkwardly straight at the lens!
3. **Horizon & Room Landmark Continuity:**
   - Match horizon height strictly to camera elevation (*low horizon* = Low-Angle; *high horizon* = High-Angle; *eye-level horizon* = Medium/OTS) and keep locked **Master Location Blueprint** landmarks consistent (e.g., window stays on left wall, door stays on back-right wall) so rooms never magically spin between cuts.
4. **Pre-Assembly Camera-Angle QC (Reject Wrong-Angle Generations!):**
   - Inspect EVERY generated Nano Banana image BEFORE animating: if a prompt requested *OTS*, *Side Profile*, *Low-Angle*, or *ECU Insert* and the generator returned a flat centered front-facing portrait → **REJECT & REGENERATE** immediately with stricter angle wording!

---

## PART C: Six "Living-Still" Tricks That Make Still Art Feel Like a Real Movie

Even when characters in a shot have minimal body movement, combine these 6 cinema techniques so the audience stays completely hooked:

1. **Dynamic Multi-Shot Beat Slicing (Cut Every `2.5–4.5s`):** Never hold a single still image for 10–15 seconds during a long line! Split a 12-second speech across **3–4 distinct shots** (*Wide 3s → OTS 3s → ECU Hands/Eyes 2s → Listener Reaction 4s*).
2. **Visual Insert Cutaways (B-Roll Storytelling):** Whenever narration or dialogue mentions an object, time, or consequence (*"Menit 89, skor masih 0-0..."*), cut immediately to a vivid **Insert Shot** (scoreboard `89:59`, sweat drop, trembling boots, crowd holding breath) instead of showing a talking head continuously.
3. **3-Plane Depth Parallax + Motivated Camera Drift:** Separate Foreground (soft blur) + Subject + Far Background and apply slow purposeful motion (*slow push-in* on tension, *gentle pan* on reveal, *subtle Steadicam breathing*).
4. **Moving Light & Shadows Across Still Art:** Animate living light over the frame — passing car headlights sweeping across a wall, flickering monitor glow on a face, shifting sunbeams, or lightning silhouettes.
5. **Foreground Atmospheric Particles:** Floating dust motes in light beams, rising coffee steam, rain streaks on glass, or drifting leaves/sparks passing in front of the lens.
6. **J-Cut / L-Cut & Rich Foley Immersion:** Bring the next scene's audio/ambience in `0.4–0.8s` early (J-Cut) paired with footsteps, cloth rustle, breath, and room tone so the world feels 100% alive.

---

## PART D: Interactive Cinema Staging — Split-Screen Calls, First-Person POV & Living Gestures (v11.5.1)

Bring scenes vividly to life by actively scripting, generating, and framing **interactive cinematic storytelling moments** instead of passive talking heads:

1. **Cinema Split-Screen for Phone Calls & Dual-Location Tension (`Split Kamera Telepon`):**
   - Whenever 2 characters talk on the phone, video call, or race simultaneously in 2 separate locations → **stage a crisp Split-Screen** (left/right `50/50` split for `16:9`; top/bottom `50/50` split for `9:16` with a clean `4px` border).
   - **Nano Banana Prompt Alignment:** Generate Panel A (e.g., Character A in warm indoor lighting facing screen-right `→` holding phone to ear) and Panel B (Character B in cool rainy street lighting facing screen-left `←` holding phone to ear) so their eye-lines meet across the divider!
   - Pair with realistic telephone bandpass EQ (`300Hz–3.4kHz`) on the remote speaker.
2. **True First-Person POV Shots (`Sudut Pandang Mata Karakter`):**
   - Pull the viewer directly into the character's shoes at key moments: show **first-person foreground hands** at the bottom edge of the frame (holding an umbrella handle, opening a creaking door, scrolling a glowing phone screen, catching a pass, or wiping rain/sweat) looking directly at the world or scene partner.
3. **12-Scenario Realistic Everyday Action & Interaction Shotbook (2–3 Beat Visual Progression):**
   **NEVER** skip physical actions into plain dialogue. Stage realistic human moments in **2–3 vivid Nano Banana camera beats + foley SFX**:
   - **1. Sharing an Umbrella in Rain (`Ngasih Payung`):** Side Medium drenched → Upward POV umbrella canopy slides overhead (`[SFX: rain hitting fabric]`) → Warm OTS/Two-Shot sharing umbrella.
   - **2. Tripping, Falling & Being Helped Up (`Jatuh & Ditolong`):** Low-Angle foot slip + scattered bag/papers (`[SFX: thud]`) → Ground-Level POV looking up at outstretched helping hand against backlight → Medium OTS gripping hand & pulling up (`[SFX: cloth rustle + relieved sigh]`).
   - **3. Drinking Coffee / Eating Together (`Minum Kopi / Makan`):** ECU steaming mug lifted with curling vapor → 3/4 Side Profile warm sip (`[SFX: gentle slurp + ceramic clink]`) → Across-table OTS cozy chat.
   - **4. Playing Football / Sports (`Main Bola / Penalti`):** Low-Angle cleats planting on grass/court beside ball → Side-Profile kicking torque + motion smear → Behind-goal Low-Angle ball slamming net (`[SFX: leather thump + net rattle + roar]`) → Celebration slide/fist-pump.
   - **5. Phone Call & Chat Reaction (`Telepon & Chat HP`):** 50/50 Split-Screen for calls; OR POV hand holding glowing phone screen → Close-Up face lit by screen glow reacting.
   - **6. Opening a Door / Entering (`Buka Pintu`):** ECU hand turning doorknob (`[SFX: latch click + creak]`) → Peeking shot through widening doorway gap with light spill → Wide interior reveal.
   - **7. Running, Chasing & Catching Breath (`Lari & Ngos-Ngosan`):** Low-Angle fast-parallax footsteps on wet pavement → Handheld OTS glance back → Close-Up hands on knees panting (`[SFX: heavy breath]`).
   - **8. Working / Laptop Crisis (`Kerja & Ngoding`):** OTS glowing monitors reflecting on glasses → ECU rapid keyboard taps / red error popup (`[SFX: mechanical keys + error ping]`) → High-Angle facepalm at cluttered desk.
   - **9. Commuting (`Naik Motor / Mobil / KRL`):** Side-window reflection with passing night lights streaking across glass → Dashboard/Handlebar POV → Rearview-mirror eye glance.
   - **10. Crying & Comforting (`Menangis & Ditenangkan`):** Back-Shot hunched shoulders in dim light → ECU gentle hand placed on shoulder (`[SFX: soft cloth touch]`) → Quiet side-profile shared silence.
   - **11. Handing Over an Object (`Ngoper Barang / Kunci / Surat`):** ECU two hands meeting cleanly over prop (`4–6f` contact) → Tilt-up to receiver's reacting eyes.
   - **12. Waking Up & Mirror Reflection (`Bangun Tidur & Bercermin`):** Morning sunbeam hitting alarm clock (`[SFX: alarm slap]`) → Bathroom mirror reflection splashing water / wiping fogged glass to reveal determined eyes.
4. **Explicit `[IMAGE ANGLE]` + `[CAMERA PLAY]` Pairing Lock:**
   - For every key shot in the Master Prompt, pair the exact **Nano Banana image angle** with the exact **post-render camera play** (e.g., `[IMAGE: First-person POV hands holding black umbrella in rain] + [CAMERA: Gentle forward walk bob + foreground rain streaks]`) so generated visuals and camera movement work in 100% harmony.
