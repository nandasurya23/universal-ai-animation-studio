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

## 4. Cross-Stage Continuity Enforcement

- **Asset Production (Stage 6):** Every character/environment prompt must copy the canonical visual anchor block verbatim from the Character Bible and World Bible.
- **Animation Production (Stage 8):** Motion style and silhouette must match the Character Bible's movement profile.
- **Audio Production (Stage 9):** Voice casting/TTS profile must stay locked per character across all scenes.
- **Quality Control (Stage 11):** Reject and flag any shot exhibiting character drift, wardrobe inconsistency, lighting mismatch, or spatial continuity breaks.
