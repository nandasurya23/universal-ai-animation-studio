# UAAS Character and World Consistency Specification

**Version:** 1.0.0  
**Enforcement Level:** MANDATORY

---

## 1. Purpose

Visual and narrative drift ruins animated productions. Every UAAS project with recurring characters or locations must lock a **Character Bible** (`character-bible.md`) and a **World Bible** (`world-bible.md`) before generating scene assets or animation shots.

---

## 2. Character Bible Continuity Lock

Every recurring character must define and preserve all ten continuity attributes:

1. **Character Name** (and aliases/nicknames)
2. **Physical Appearance** (age, height/proportions, silhouette, face structure, hair style/color, skin tone, distinguishing marks)
3. **Clothing & Wardrobe** (default outfit, accessories, textures, variant outfits per scene if applicable)
4. **Color Palette** (primary, secondary, accent hex/color names for outfit, hair, eyes, signature props)
5. **Personality & Core Traits** (temperament, motivations, quirks, flaws)
6. **Voice Profile** (pitch, pace, accent, timbre, speaking style, catchphrases or speech patterns)
7. **Facial Expressions** (baseline expression + key emotional states: happy, angry, sad, surprised, focused, etc.)
8. **Movement & Body Language** (posture, walk cycle style, signature gestures, energy level)
9. **Associated Environment** (home base, signature props, lighting affinity)
10. **Visual References** (canonical turnaround sheet paths, reference image IDs, or canonical visual anchor prompt block)

### Non-Mutation Rule
Once approved in the Production Brief / Character Bible, **do not alter** a character's physical appearance, wardrobe, palette, or voice profile arbitrarily across scenes. Any intentional change (e.g., time skip, costume change, battle damage) must be explicitly logged in the Scene Breakdown and Character Bible variants.

---

## 3. World Bible Continuity Lock

Every recurring environment must define and preserve:
- **Setting & Era:** Geographic, historical, fantastical, or abstract context.
- **Locations:** Key recurring sets with spatial layout and landmarks.
- **Visual Rules & Lighting:** Color grading, time-of-day palette, atmospheric effects (fog, rain, neon glow, sunlit dust).
- **Architecture & Props:** Design language, recurring objects, scale relationships.
- **World Physics & Rules:** Natural laws, magic/sci-fi rules, or stylized cartoon physics.
- **Soundscape Signature:** Baseline ambient bed for each location.

---

## 4. Cross-Stage Continuity Enforcement & Micro-Detail Asset Lock

- **Master Reference Image Conditioning FIRST + Anti-Over-Prompting Rule (Stage 6 / Tab Task `[25%]`):** Never rely on text prompts alone across scenes. Generate **1 Master Character Reference Sheet** (`ref_char_<name>.png`) per main character and **1 Master Location Plate** (`ref_loc_<place>.png`) per recurring set FIRST, then pass them as **visual reference conditioning (Image-to-Image)** for EVERY subsequent shot/pose. **Anti-Over-Prompting Rule (*Lock-Then-Animate*):** Once `ref_char_*.png` is attached, **let the image carry facial identity** — do NOT re-describe facial features at length in text (which causes image-vs-text conflict and identity drift!); let the text specify ONLY the new pose, expression, camera angle, lighting, and background.
- **Strict Background & Prop Reuse (Zero Redraw):** When multiple scenes share a location (e.g., Scenes 1, 3, and 5), **REUSE** the locked `ref_loc_*.png` plate and hero props (adjusting only crop, angle, depth blur, or lighting grade) — NEVER redraw the same room from scratch across cuts.
- **Micro-Detail Continuity Lock (Hair, Outfit, Accessories & Signage/Rambu):**
  - **Hair:** Exact style, length, bangs/parting, color, and hair ties stay locked across every shot unless an explicit story beat alters them (e.g., rain/wind).
  - **Outfit:** Exact colors, collar, patterns, sleeve length, buttons, jacket/hoodie layers, and shoes stay 100% identical within the same story day/scene.
  - **Accessories:** Glasses, watches, earrings, hats, bags, necklaces, badges, and hijabs MUST NEVER randomly disappear, morph, or switch hands/sides between cuts.
  - **Signage, Rambu & Micro-Props:** Street signs (*rambu*), shop boards, jersey numbers, wall clocks, mugs, and tabletop item positions MUST stay consistent in color, wording, and placement (use clean vector/FFmpeg overlays for critical text/signs if AI text drifts).
- **Animation Production (Stage 8):** Motion style and silhouette must match the Character Bible's movement profile.
- **Audio Production (Stage 9):** Voice casting/TTS profile must stay locked per character across all scenes.
- **Quality Control (Stage 11):** Reject and regenerate any shot exhibiting character drift, hair/outfit/accessory/signage inconsistency, lighting mismatch, or spatial continuity breaks.
