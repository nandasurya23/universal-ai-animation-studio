# UAAS Master Living Animation & Fluidity Engine (v5.0)

**Version:** 5.0.0  
**Applies to:** Gemini Edition (`@uaas` v5.0) & Antigravity Edition

---

## 1. Organic Arcs & Spring-Damper Physics (Zero Straight-Line Robot Motion)

Living creatures never move along rigid straight lines (`A → B`) at mechanical speed.
- **Curved Arcs Only:** Every head turn, arm gesture, lean, or body shift must travel along a natural curved **arc**.
- **Spring-Damper Settlement:** Use organic spring-damper easing (gentle launch → fluid peak → tiny natural overshoot → soft cushioned settle) so motion feels elastic, weighty, and handcrafted.

---

## 2. Staggered / Offset Timing ("Breaking Symmetry")

Never start or stop all body parts on the exact same frame (the #1 cause of robotic code animation).
- **2–5 Frame Hierarchical Cascade:**
  1. **Eyes lead first** (frame `0`: glance shifts toward target).
  2. **Head follows** (frame `+3`: head turns along a slight arc).
  3. **Shoulders & torso follow** (frame `+5`: weight shifts).
  4. **Hair, hoodie, clothing & held props settle last** (continuing 3–5 frames *after* the torso stops).

---

## 3. Asymmetric Micro-Life & Non-Looping Randomization (Anti-Metronome)

Eliminate predictable, repetitive metronome loops that make viewers feel a puppet is "on a timer":
- **Randomized Natural Blinks:** Vary blink intervals organically between **2.2 and 5.5 seconds**, with occasional quick **double-blinks** during confusion, realization, or surprise.
- **Emotion-Driven Breathing:** Slow, deep chest/shoulder rise when calm or relieved; shallower, faster cadence when panicked or excited.
- **Subtle Human Micro-Fidgets:** Occasional tiny posture weight shifts, adjusting glasses, tapping fingers, subtle eyebrow twitches, or shrugging lightly during longer dialogues.

---

## 4. Smear Frames & Directional Motion Trails (Buttery Smooth Fast Motion)

Whenever a character turns rapidly, waves enthusiastically, recoils in shock, or an object zips across the frame at `30 fps`:
- Insert **1–2 subtle smear frames or soft directional motion-blur trails** so high-speed movement reads silky-smooth rather than choppy or strobing.

---

## 5. Emotional Posture & Physical Weight Shift

Characters act with their **whole body**, not only swapped facial mouths/eyes:
- **Enthusiastic / Confident:** Upright chest, slight forward lean (`+4° to +6°`), brisk springy tempo.
- **Tired / Defeated / Sad:** Dropped shoulders, subtle downward slump, slower heavy easing.
- **Shocked / Scared:** Sharp backward recoil with brief Hit-Stop before settling into tense stillness.

---

## 6. Ghibli-Style Living World Ambience (Screen Always Feels Alive)

Even during quiet emotional beats or pauses, keep the surrounding world softly breathing:
- Gently swaying window curtains, rustling leaves outside, curling steam rising from hot drinks, softly drifting dust motes in sunbeams, blinking monitor cursors, or slow-moving clouds — keeping viewers effortlessly glued to the screen without distracting from the lead performance.

---

## 7. Master Animator Principles (8 High-Impact 2.5D Craft Rules)

1. **Blink-on-Turn & Eye-Lead (`2–4f`):** Eyes shift to the target `2–4 frames` BEFORE the head/shoulders turn. Insert a **2–3 frame closed-eye blink right across any sprite pose or expression swap** to seamlessly hide 2.5D cut transitions so changes feel hand-drawn.
2. **Anti-Twinning (Zero Mirror Symmetry):** FORBID symmetric mirror poses (level shoulders, identical hand heights, rigid straight spine). Always tilt shoulders `3–7°`, vary hand heights, add a slight head tilt, and keep brows subtly asymmetric.
3. **Line of Action (`C-Curve` / `S-Curve` + Contrapposto):** Every character pose MUST ride a clear curved spine (`C-Curve` or `S-Curve`) with hip/shoulder weight shift — never stiff vertical "telephone pole" posture.
4. **3-Beat Motion Formula (`Anticipation → Action → Overshoot & Settle`):** Every enter-frame, point, jump, or shock beat uses: `2–3f` pullback (*Anticipation*) → fast move (*Action*) → `5–8%` *Overshoot* → damped *Settle* (eliminates PowerPoint slide-in feel).
5. **Moving Holds (Anti-Statue Pauses):** Never freeze a character 100% static between beats. During `0.8–2.0s` holds, keep a subtle `1–2%` micro-drift in the emotion's direction (slow chest swell, `3px` forward lean on tension, `4px` shoulder drop on defeat).
6. **4-Viseme Lip-Sync + `1–2f` Audio Lead:** Upgrade basic open/close RMS to **4 core mouth shapes** (`Closed M/B/P`, `Wide A/E/I`, `Round O/U`, `Teeth/Smile S/F`) leading the spoken audio by **`1–2 frames`** (~33–66ms) so speech reads naturally synchronized.
7. **Weight & Gravity Spacing:** Light objects (leaves, paper, balloons) float with long slow-out curves; heavy objects (falling people, impacts, giants) accelerate (`t²`) with crisp stop, minimal bounce, floor dust puff, and damped shake.
8. **Zero Visual Tangents:** Never let character heads, hands, or props touch/kiss horizon lines, doorframes, or screen edges in ways that confuse the silhouette — every pose must read cleanly in `0.3s`.
