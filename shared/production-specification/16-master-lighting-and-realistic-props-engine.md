# UAAS Master Lighting, Atmosphere & Realistic Natural Props Engine (v4.8)

**Version:** 4.8.0  
**Applies to:** Gemini Edition (`@uaas` v4.8) & Antigravity Edition

---

## 1. Master Lighting & Atmosphere Engine (Gaffer / Lighting Artist)

Never rely on flat, uniform, shadowless illumination. Light every scene like a feature animated film:

### A. Three-Point Film Lighting, Key-to-Fill Ratios & Negative Fill
1. **Motivated Key Light:** Primary directional light tied to a visible real-world source (sunlight through window, warm desk lamp, overhead fluorescent, streetlight, campfire, monitor glow).
2. **Key-to-Fill Ratio & Negative Fill:** Match contrast ratio to genre — **`1:1`** (High-Key: bright comedy, ads, kids), **`2:1–3:1`** (Natural Narrative: drama, edu, documentary), or **`4:1–8:1+`** (Low-Key: thriller, horror, noir). Apply **Negative Fill** (blocking bounce light on the shadow side) in dramatic/cinema shots so faces have sculpted 3D depth instead of flat illumination, keeping fill shadows rich and tinted (never muddy gray).
3. **Subtle Rim / Back Light & Scene Lighting Lock:** Trace hair/shoulders to separate silhouettes cleanly, and lock ONE lighting tag per recurring location (`[KEY: direction + Kelvin | RATIO: 1:1/3:1/6:1 | NEGATIVE FILL | RIM]`) so light never jumps across cuts.

### B. Color Temperature Contrast (Warm vs. Cool)
- Create cinematic depth by pairing contrasting light temperatures where natural (e.g., warm `3200K` tungsten indoor desk lamp against cool `6500K` twilight/moonlight outside the window, or soft cyan monitor glow against a dim warm bedroom).

### C. Directional Shadow Lock & Atmospheric Volumetrics
- **Single Consistent Light Direction:** Every cast shadow across characters, furniture, and props within the same shot must fall in the **exact same direction** matching the Key Light.
- **Volumetric & Atmospheric Depth:** Use subtle *god rays* (light shafts through windows/fog), gentle distant atmospheric haze (far background slightly lower contrast), and living light dynamics (candle/lamp flicker, passing car headlights, lightning flashes, screen glow reflections).

---

## 2. Production Design & Realistic Natural Props Engine (Property Master)

Make every object and set piece feel physically believable, tactile, and naturally lived-in:

### A. Real-World Scale & Ergonomics Lock
- Strictly maintain realistic human-to-prop scale across all shots: doors taller than standing characters, desk height at elbow/waist level, phones/mugs/pens sized naturally to fit character hands (never oversized cartoon toys unless deliberately stylized).

### B. Material-Accurate Light Response (Tactile Realism)
Render each material according to real physical light behavior:
- **Glass, Water & Liquids:** Semi-transparency, crisp specular glints, subtle condensation on cold drinks, soft rising steam on hot drinks.
- **Metal & Electronics:** Sharper reflective highlights and subtle brushed/matte finishes.
- **Fabric & Clothing:** Soft matte weave texture, realistic gravity folds, zero glossy plastic sheen.
- **Wood, Paper, Plaster & Ceramics:** Organic grain, subtle imperfections (worn desk edge, creased paper, gentle matte ceramic sheen).

### C. Hero Props vs. Storytelling Set Dressing
- **Hero Props** (story-critical items characters hold or interact with: phone, notebook, key, coffee cup, clipboard, weapon/tool) must be generated as clean separate layers with **100% locked shape, color, and scale** across every scene.
- **Natural Set Dressing:** Arrange background props organically (slight natural angles, everyday clutter, character-telling items like sticky notes, chargers, plants, stacked books) — NEVER lined up in sterile, symmetrical showroom rows.
- **Physical Weight & Contact:** Objects resting on tables/floors must cast crisp **grounded contact shadows**; objects held by characters must align properly with hand grip and show believable weight when moved or set down.

---

## 3. Lighting & Props QC Audit (Full-Scope Addition)

Before MP4 export in Tab Task, Full-Scope QC must verify across `0:00 → End`:
- Consistent Key Light & cast-shadow direction across characters, furniture, and props in every shot.
- Natural Three-Point depth (clean Rim Light separation, rich tinted shadows, zero flat lighting).
- Accurate prop scale relative to character hands/bodies, locked Hero Prop consistency, realistic matte/gloss material contrast, and grounded contact shadows with zero floating props.
