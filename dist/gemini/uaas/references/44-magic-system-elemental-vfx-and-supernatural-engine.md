# Magic System, Elemental VFX & Supernatural Physics Engine (UAAS v9.0 — On-Demand Specification)

> **Purpose:** Deliver dazzling, studio-grade fantasy magic, elemental powers, dimensional portals, levitation, and transformation sequences natively inside 2.5D/code-driven animation — with cohesive lighting integration and strict photosensitivity safety.

---

## 1. 3D-Perspective Magic Circles & Rotating Rune Rings
- Render multi-ring geometric **Magic Circles / Arcane Seals** tilted in virtual 3D perspective (`Pitch/Yaw`) beneath casters, around outstretched hands, or floating in the sky.
- Counter-rotate inner and outer rune rings smoothly with soft additive glow (`Screen`/`Add` blend) and rising arcane spark motes.

## 2. Six Elemental VFX Modules (Pre-Baked / Loopable)
1. **Fire & Magma:** Layered flickering flame tongues, rising glowing embers, warm orange rim-light spill onto caster's face/clothes, subtle heat-shimmer distortion.
2. **Lightning & Storm:** Jagged branching electric arcs (2–3 frame flicker — strictly capped `<= 3 flashes/sec`), crisp electric-blue core with cyan bloom, momentary shadow inversion.
3. **Ice & Frost:** Crystalline geometric frost spread across ground/frames, sparkling diamond dust particles, cool glacial specular light.
4. **Water & Tide:** Flowing translucent ribbon waves, mist spray droplets, shimmering caustic light ripples.
5. **Wind & Telekinesis:** Sweeping translucent air ribbons, swirling leaves/dust/pebbles, Verlet hair & cloak whip.
6. **Shadow, Void & Cosmic Energy:** Swirling dark violet/indigo nebula tendrils, inverted-light event horizons, orbiting starlight motes.

## 3. Dimensional Portals & Rift Tears
- Stage portals as multi-layered spinning vortex rims with an **inner masked preview window** showing the destination world (different color palette/lighting peeking through!), pulling nearby dust/sparks inward.

## 4. Levitation & Anti-Gravity Physics
- Give floating characters, enchanted weapons, or shattered debris independent slow sinusoidal vertical bobbing (`offset phase per object`), gentle rotational drift, and soft upward-drifting aura particles.

## 5. Power-Up Aura & Transformation Sequences
- Build epic transformations cleanly in 3 beats:
  1. **Charge-Up:** Rising energy aura, swirling debris, tightening camera push-in, rising harmonic synth/whoosh.
  2. **Flash Silhouette Peak (`0.3–0.5s`):** Clean luminous silhouette morph (swapping base character layer to transformed form cleanly inside blinding aura wrap — zero messy morph artifacts!).
  3. **Shockwave Reveal:** Expanding ring shockwave, hair/cape billowing outward, bass drop + crisp reveal pose.

## 6. Interactive Magical Light-Spill (Anti-Sticker VFX)
- Every spell, glowing sword, or portal MUST cast matching colored light (**Additive Rim Wrap**) onto the caster's face, hands, and nearby walls/ground so magic feels physically present in the room.
