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
