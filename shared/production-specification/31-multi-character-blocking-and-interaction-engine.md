# Multi-Character Blocking & Interaction Engine (UAAS v8.0 — On-Demand Specification)

> **Purpose:** Solve complex group scenes (3–8 characters) in layered 2.5D/3D animation — eliminating stiff "paper-doll lineups", broken Z-layer overlap, floating prop hand-offs, and misdirected eye-lines.

---

## 1. Depth-Triangle & Tiered Group Staging
- Never arrange 3+ characters in a flat, evenly spaced horizontal row facing the camera.
- Stage groups in **Depth Triangles** across Foreground (FG), Midground (MG), and Background (BG):
  - Example (5-person meeting): Speaker at MG-Center-Left, key reactor at FG-Right-Shoulder (soft foreground framing), 2–3 supporting teammates staggered at MG-Right & BG-Left with natural scale/depth perspective.

## 2. Dynamic Z-Index & Limb-Layer Sorting
- Maintain explicit per-frame Z-depth ordering (`BG Environment → BG Characters → Midground Desk/Table → MG Characters → Active Interactive Props → FG Character/Hands → Lighting/VFX`).
- Prevent arms, clipboards, mugs, or chairs from clipping awkwardly through another character's torso or face.

## 3. Clean Hand-Off Prop Transfer Choreography
- When Character A passes a prop (coffee cup, laptop, phone, document, key) to Character B, execute a 3-beat physical transfer:
  1. **Reach & Offer:** Char A's arm extends toward Char B while prop stays locked to Char A's hand pivot.
  2. **Shared Contact (`4–6 frames`):** Both hands meet the prop cleanly at the hand-off coordinate (or prop sets down onto table with contact shadow + soft thud SFX).
  3. **Receive & Retract:** Prop parent switches cleanly to Char B's hand pivot as Char A retracts. Zero teleporting props.

## 4. Domino Group Reactions (Staggered Cascade)
- When a shock, punchline, or dramatic reveal hits a group, **FORBID** triggering identical reactions on the exact same frame.
- Cascade reactions naturally with **2–4 frame stagger** starting from the character closest to the trigger and rippling outward, with **each character reacting uniquely** per their personality (e.g., leader sighs, perfectionist facepalms, joker suppresses a laugh, rookie panics).

## 5. Smart Group Eye-Line Matrix
- Track the active focal target (speaking character, monitor, doorway, or Hero Prop) in every frame.
- Orient every non-speaking character's head tilt and iris gaze accurately toward that exact screen/world coordinate so the group visibly shares the same physical room.

## 6. Conversational Spotlight & Depth Focus Shift
- In crowded scenes, subtly elevate the active speaker using a combined **3% scale presence + rim-light lift + slight foreground clarity**, while non-speaking background teammates stay 10–15% calmer and softer so the viewer never gets confused about who is talking.

## 7. Physical Contact & Group Gesture Safety
- For high-fives, shoulder pats, fist bumps, or group huddles, align contact points precisely with a brief `2-frame` impact cushion + crisp tactile SFX (`slap/pat/clap`) and subtle recoil so contact feels weighted rather than ghostly.

## 8. Group Entrances, Exits & Crossing Paths
- When a new character enters a crowded room, have seated/standing characters shift posture or glance toward the door `0.2–0.4s` before the newcomer speaks (natural anticipation), and keep walking trajectories cleanly behind or in front of foreground desks.

## 9. Ensemble Framing Rotation (No Talking-Head Stagnation)
- Rotate cleanly across **Wide Group Master**, **Tight Two-Shot (Sub-Pair)**, **Over-the-Shoulder (OTS)**, and **Cutaway Reaction Trio** so every character in an ensemble feels present without crowding one static wide frame for 60 seconds.

## 10. Multi-Character Overlap & Readability QC
- Before rendering, verify every group frame passes the **0.5-Second Silhouette Test**: zero hidden faces behind another character's head (unless intentional OTS), zero tangled limbs, and clean headroom for tallest and shortest cast members.
