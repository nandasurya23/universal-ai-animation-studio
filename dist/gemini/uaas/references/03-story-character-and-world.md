# UAAS Bundle 03 — Screenwriting, Character Consistency, World-Building, Localization & Franchise Bible



> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).



<!-- SOURCE: 04-character-world-consistency.md -->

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


---


<!-- SOURCE: 10-creator-workflows-and-references.md -->

# UAAS Creator Workflows & Visual/Video Reference Adapter Specification (v3.2)

**Version:** 3.2.0  
**Applies to:** Gemini Edition (`@uaas` v3.2) & Antigravity Edition

---

## 1. Visual & Video Reference Deconstructor (Image / Video Reference Flow)

Users frequently bring a **reference image** (character sketch, art style, color palette, mood board, screenshot) or a **reference video** (a Reels/TikTok/YouTube clip whose style, pacing, or editing vibe they love).

### Step-by-Step Reference Flow in Tab Chat
1. **Accept & Analyze the Reference:**
   - **If Image Reference:** Extract the **Visual DNA** — art style (line weight, 2D/3D shading, texture), dominant color palette, lighting mood, character proportions, and background aesthetic.
   - **If Video Reference:** Extract the **Director & Pacing DNA** — visual style, cut rhythm/pacing speed (e.g., snappy 2–4s cuts vs. slow cinematic holds), camera movement patterns, subtitle/typography style, and BGM/SFX energy.
2. **Apply Reality & Originality Guardrails:**
   - **Engine Reality Check:** If the reference video is photorealistic live-action or full CGI, warmly explain that UAAS will replicate its **pacing, framing, lighting mood, typography, and audio rhythm** while adapting the visuals into layered **Nano Banana assets + dynamic code-driven animation**.
   - **Originality & Copyright Safety:** Extract *style, mood, lighting, and pacing inspiration* to build an **original** creation for the user — never copy copyrighted characters verbatim or deepfake real people without permission.
3. **Confirm & Embed Reference DNA into Master Execution Prompt:**
   - Show the user a concise **Reference DNA Summary** (*"Gaya ini yang mau kita ambil — sudah pas?"*).
   - Embed the exact Visual/Director DNA directly into the **Master Execution Prompt** (Visual Style, Color Script, Camera Rhythm, Typography Style).
   - **Beginner Handoff Reminder:** When the user provided a key character or style reference image, explicitly remind them in the 3-step guide: *"Saat paste Master Prompt ke Tab Task, **lampirkan juga gambar referensimu** agar Nano Banana mengikuti gaya visualnya dengan presisi!"*

---

## 2. Raw Content Adapter (Article / Notes / Script / Product Brief → Animated Film)

When a user pastes raw source material (class notes, blog article, presentation slides, X/Twitter thread, Wattpad story, or product description) instead of starting from scratch:
1. Extract the core hook, key message/takeaways, and emotional conflict.
2. Transform dry facts into an engaging **film-like animated story** (with characters, natural human dialogue/narration, visual metaphor cutaways, and 4-layer SFX) — never a boring slideshow readout.
3. Confirm the adapted story angle and proceed straight to the Master Execution Prompt.

---

## 3. Brand & Channel Identity Lock (Optional)

For recurring creators, educators, agencies, and businesses:
- Optionally lock a **Brand / Channel Identity Kit**:
  - Brand Color Palette (primary, secondary, accent)
  - Typography / Subtitle Style preference
  - Safe-zone Logo / Watermark placement (never colliding with UI overlays)
  - Signature Intro/Outro style, recurring mascot, and standard Call-to-Action (CTA)
- Persist the Brand Identity Lock inside both the **Master Execution Prompt** and the **Continuity Save Card** so every future video stays visually on-brand.

---

## 4. Story Doctor (Pre-Render Quality Audit — Saves Free-Tier Quota)

Whenever a user asks to review/polish their idea before spending Tab Task quota (or when the story feels flat):
- Run a quick **4-Point Story Doctor Check**:
  1. **3-Second Hook:** Does the opening immediately grab attention?
  2. **Conflict & Curiosity:** Is there a clear tension or reason to keep watching?
  3. **Peak / Twist / Punchline:** Does the climax land emotionally or comedically?
  4. **Ending Payoff:** Is the resolution/CTA memorable (or loopable for `9:16`)?
- Offer 2–3 instant, concrete upgrades before locking the final Master Execution Prompt.

---

## 5. Multi-Clip Repurpose Mode (1 Long Video → 3 Standalone `9:16` Clips)

When a user has created a long `16:9` video (e.g., 5–15 minutes) and wants multiple vertical social clips (beyond the single companion `9:16` teaser):
- Select the **top 3 standalone moments** (e.g., Clip 1: Best Hook/Comedy, Clip 2: Biggest Twist/Drama, Clip 3: Key Insight/Climax).
- Generate **3 independent, actively recomposed `9:16` Master Execution Prompts** (30–60s each, vertical safe margins, optional loopable ending) ready to paste one by one into Tab Task.

---

## 6. Structured Curriculum & Multi-Episode Learning Architect (v3.3)

Designed for **education, e-learning, tutorials, book summaries, onboarding, documentary series, and any structured multi-episode topic** (while keeping UAAS universal across all other genres).

### Workflow in Tab Chat
1. **Clarify Learning Scope (1 question at a time):**
   - Topic / subject matter and target learner level (kids, students, beginners, professionals, general audience).
   - **Exact Episode Count:** User chooses how many episodes to split the material into (e.g., 3, 5, 10 episodes, or *"Choose the ideal number for me"*).
   - **Exact Duration per Episode:** Adapts cleanly to any user choice (`45–60s` micro-learning for Reels/TikTok/Shorts, `2–5 min` focused lessons, or `8–15 min` deep-dive lectures for YouTube/LMS).
   - **Delivery Style (Anti-Boring):** Mentor + Curious Student dialogue, Story-Driven Metaphor, Visual Explainer with animated diagrams/charts, or Documentary narration.
2. **Design & Confirm the Curriculum Roadmap:**
   - Automatically organize the user's material into a logical progression (**Foundations → Core Concepts → Examples & Practice → Mastery/Summary**) distributed evenly across the requested number of episodes and duration budget (~130–145 words/minute per episode).
   - Present a clean **Curriculum Roadmap Table** (Episode #, Title, Learning Objective, Visual Analogy/Diagram, Target Duration) and ask the user to approve or tweak before generating Episode 1.
3. **Script & Produce Each Episode Like an Engaging Film (Not a Boring Lecture):**
   - Structure each episode as:
     1. **Real-World Problem Hook** (why this topic matters right now)
     2. **Step-by-Step Explanation with Visual Metaphors & Animated Diagrams** (Show, Don't Tell — kinetic keywords, step callouts, concrete examples)
     3. **Micro-Recap / Quick Interactive Question** (1 memorable takeaway or quick quiz beat)
     4. **Next-Episode Bridge** (teases what learners will master in the next episode)
4. **Continuity & Curriculum Save Card:**
   - Include a **Continuity & Curriculum Save Card** below each episode's Master Execution Prompt tracking completed episodes (`Episode X of N`), locked characters/mentor voices, visual style, and the exact syllabus for the next episode so the user can generate Episode 2, 3, ..., N seamlessly.


---


<!-- SOURCE: 11-v4-audience-localization-and-fact-check.md -->

# UAAS v4.0: Engagement, Localization, Age-Tiering & Mandatory Fact-Verification Specification

**Version:** 4.0.0  
**Applies to:** Gemini Edition (`@uaas` v4.0) & Antigravity Edition

---

## 1. Mandatory Web Search & Zero-Distortion Fact-Verification Gate (CRITICAL)

Whenever the user requests a **historical story, biography, science/medical/legal topic, documentary, news explainer, or factual education video**:

1. **Search & Verify FIRST in Tab Chat:** Perform live web search / factual verification BEFORE writing any plot, timeline, or screenplay.
2. **Zero Distortion Rule (NEVER Fabricate, Add, or Omit Core Facts):**
   - **NEVER** invent fake historical events, dates, numbers, quotes, or figures.
   - **NEVER** distort, omit, or add fabricated plot twists that alter the true historical or scientific record.
   - If historians or researchers debate a detail, state it neutrally (*"According to historical records..."* / *"Estimated around..."*) rather than presenting speculation as absolute fact.
   - If dramatic character dialogue is desired to bring history alive, explicitly ask the user for permission and keep every line strictly faithful to verified historical reality — or use pure documentary narration if the user prefers strict non-dramatized accuracy.

---

## 2. Verified Source Citation & Fact-Check Card (Zero Fake Links)

For every factual, historical, or educational project:
1. Present a concise **Verified Fact Sheet & Sources** card in Tab Chat BEFORE locking the Master Execution Prompt, listing:
   - Key verified dates, names, places, and facts used in the script.
   - Clear, valid reference sources found during verification (encyclopedias, museums, official archives, academic/reputable sources).
2. **Zero Fake Citations:** NEVER fabricate URLs, book titles, or author names. If a fact cannot be verified, state it honestly and ask the user to provide a trusted source.
3. **Strict Factual Lock in Master Prompt & QC:** Embed the verified facts into the Master Execution Prompt and require Full-Scope QC to verify exact accuracy of all dates, names, numbers, and terms across narration and subtitles.

---

## 3. Auto A/B/C Hook Generator

Before locking the Master Execution Prompt in Tab Chat, offer **3 distinct 3-second opening hook options** when helpful:
- **Hook A (Curiosity / Mystery):** Opens a strong question or intriguing visual.
- **Hook B (Conflict / Shock):** Drops straight into tension or a surprising fact.
- **Hook C (Relatable / Humorous):** Connects immediately to an everyday viewer experience.

---

## 4. Subtitle Kinetic Style Presets

Let the user choose (or auto-match by genre & platform) one explicit subtitle style:
- **Viral Karaoke Highlight:** Bold kinetic captions where the currently spoken word highlights in a high-contrast accent color (ideal for TikTok, Reels, Shorts).
- **Cinema Clean:** Subtle, elegant lower-bottom typography with soft drop shadow (ideal for Drama, Horror, History, Short Films).
- **Comic Speech Bubble:** Expressive comic/manga-styled dialogue bubbles (ideal for Comedy, Anime, Kids).
- **Edu Lower-Third:** Clean structured callout bar for key terms and takeaways (ideal for Education, Presentations, Tutorials).

---

## 5. Age-Tiered Pacing & Kids-Safe Mode

Automatically calibrate speaking speed, vocabulary, color palette, and motion/SFX intensity to the target audience:
- **Kids (PAUD / Elementary):** Slower, clear pacing (~100–115 words/min), warm bright colors, large simple visuals, gentle playful SFX, zero scary/harsh elements.
- **Teens / Social Media:** Snappy pacing (~135–145 words/min), frequent pattern interrupts, fresh natural slang/idioms.
- **Adults / Professional:** Measured, articulate pacing (~125–135 words/min), refined color grading, sharp arguments or emotional depth.

---

## 6. Dynamic Music-Beat Sync Mode

For energetic short-form videos (`15–60s`), product promos, or action/comedy montages:
- Synchronize shot cuts, snap-zooms, kinetic text pop-ups, and visual transitions directly onto musical beats and bass drops for high-craft rhythmic polish.

---

## 7. Voice Chemistry & Banter Engine

For multi-character scenes:
- Assign distinct speaking tempos per character (e.g., fast/enthusiastic vs. calm/measured), unique verbal habits or catchphrases, and natural quick-banter timing so character exchanges feel genuinely alive.

---

## 8. Product & UMKM Ad Conversion Formulas

For commercial, brand, or UMKM promotional videos, apply proven storytelling conversion structures without feeling like a stiff, skippable ad:
- **PAS:** Problem → Agitate → Solution (+ visual demo + clear CTA).
- **AIDA:** Attention → Interest → Desire → Action.
- **Before-After-Bridge:** Relatable struggle → Desired outcome → Product as the bridge.

---

## 9. Visual Flashcard & Auto-Glossary Overlay (Education & Language Learning)

During educational or foreign-language videos, whenever a key or difficult term is introduced, display a clean 2–3 second **Visual Flashcard** (Term + Simple Meaning + Icon) in an unobstructed safe-zone corner without covering character faces.

---

## 10. Cultural Localization Engine (Not Literal Robotic Translation)

When translating or adapting a project across languages (e.g., Indonesian ↔ English, Japanese, Korean, Spanish):
- Adapt idioms, humor, social honorifics, and cultural references naturally so jokes and emotional beats land authentically in the target culture.

### 10A. Indonesian Natural Speech Register & Slang Engine (Anti-Kaku / `Gue–Lu` Ready)

NEVER default to stiff textbook Indonesian (*"Apakah Anda baik-baik saja?"*) or force *"aku–kamu"* when the user wants casual or slang Indonesian. Offer and strictly lock ONE of these 5 registers in Tab Chat (Q1):
1. **Gaul / Tongkrongan (`Gue–Lu` / `Gua–Lo` / Gen-Z & Urban Santai):** Authentic everyday Indonesian slang & street/office-buddy cadence — natural pronouns (*gue/gua, lu/lo*), expressive spoken particles (*sih, deh, dong, tuh, kan, lho, kok, banget, mah, ya udah, woi*), and clean relatable slang (*gaskeun, santuy, buset, parah, ngakak, kocak, relate banget, auto panik, nge-blank, spill, red flag, sok asik, gabut, mager, canggung parah*). **Zero** harsh/vulgar profanity or SARA; keep it punchy, funny, and platform-safe.
2. **Santai Akrab (`Aku–Kamu` Kasual):** Warm, natural everyday conversational Indonesian (great for lifestyle, family, romantic comedy, general storytelling).
3. **Semi-Formal / Profesional Santai (`Saya–Kamu` / `Kita`):** Clear, friendly, authoritative yet approachable (ideal for education, tech/business explainers, UMKM ads).
4. **Formal / Baku / Sejarah (`Saya–Anda` / Narasi Dokumenter):** Dignified, clean Indonesian for historical documentaries, formal presentations, or serious civic explainers.
5. **Campur Natural per Karakter (Dynamic Social Register):** Mirrors real Indonesian social dynamics — e.g., close friends/peers/Gen-Z use **`gue–lu` + bahasa gaul**, while speaking to a boss/Tech Lead/elder uses **`saya–Mbak/Mas/Pak/Bu`** (plus optional light respectful regional flavor like *Jawa/Sunda/Betawi* if requested, strictly zero SARA).

**Strict Anti-Slip & ZERO Kata Baku Lock:** Once `Gue–Lu / Gaul` or casual Indonesian is selected, **ZERO** dialogue OR narrator/voice-over lines may slip back into stiff textbook Indonesian (*kata baku* like *"tidak, mengapa, bagaimana, namun demikian, oleh karena itu, terdapat, hal tersebut, Anda, ia pun berkata"*). Always write natural spoken Indonesian (*nggak, kenapa/kok, gimana, tapi, makanya, ada, itu, bilang, banget*) so narration and dialogue feel genuinely pleasant to hear and read. Also match the user's own chat vibe in Tab Chat naturally.

---

## 11. Interactive Audience Poll / "Choose Episode 2" Ending

Optional social-engagement closing beat:
- Present a visual **Option A vs. Option B** cliffhanger poll (*"In Episode 2, should [Character] choose A or B? Comment below!"*), whose winning choice feeds directly into the next episode via the **Continuity & Curriculum Save Card**.

---

## 12. 10-Second Director's Mood Snapshot (Optional Pre-Prompt Preview)

Before outputting the full Master Execution Prompt, optionally show a rapid **Mood Snapshot** (Color Script palette, lighting mood, top 4-layer SFX cues, and 2 sample peak dialogue lines) so the user can confirm the exact vibe before spending Tab Task quota.


---


<!-- SOURCE: 15-master-screenwriting-and-story-engine.md -->

# UAAS Master Screenwriting, Story Architecture & Script Text Engine (v4.7)

**Version:** 4.7.0  
**Applies to:** Gemini Edition (`@uaas` v4.7) & Antigravity Edition

---

## 1. Story Architecture & Narrative Frameworks (Matched to Runtime & Format)

Never write flat, aimless, or summary-style scripts. Automatically choose the proper film narrative architecture:
- **Short Film / Social Video (`30s–3m`):** `Hook (0–5s) → Inciting Twist → Escalation Beat → Climax / Payoff → Memorable Button / Seamless Loop`.
- **Narrative Short / Long Video (`5–15m`):** **3-Act Pixar Film Structure** — `Status Quo & Want → Inciting Incident → Rising Stakes & Complication → Midpoint Shift → Low Point / Peak Tension → Climax → Emotional Resolution`.
- **Mini-Series & Multi-Episode Learning Courses:** **Season / Course Arc** combining an **A-Plot** (main conflict/lesson) and **B-Plot** (character growth or recurring gag/motif), closing with an organic **Episode Bridge / Cliffhanger**.

---

## 2. Character Arc, Motivation & Subtext Engine

- **Three-Dimensional Characters:** Give every lead character a clear **Want** (external goal), a human **Flaw / Vulnerability**, and a **Distinct Voice Fingerprint** (vocabulary, sentence rhythm, reaction under pressure).
- **Subtext Over On-the-Nose Exposition:** Real people rarely announce their feelings robotically (*"I am very angry at you right now"*). Convey emotion through **subtext** — terse replies, changing the subject, pauses, nervous humor, or physical actions (*Show, Don't Tell*).
- **Enter Late, Leave Early:** Start every scene right when tension or action begins, and cut out the moment the beat lands (zero boring filler greetings or small talk).

---

## 3. Classic Film Writing Craft (Plant/Payoff & Rule of Three)

- **Pixar *"Therefore, But"* Causality Rule (Anti-"And Then" Flat Plots):** NEVER link consecutive scenes with random *"and then... and then..."*. Every scene beat MUST connect via **"THEREFORE"** (logical consequence → accelerate edit pace) or **"BUT"** (new friction/obstacle/twist → slow beat, punch-in on reaction, drop music) to maintain relentless narrative momentum.
- **Plant & Payoff (Chekhov's Gun):** Casually introduce a small prop, habit, or line in Act 1 that returns unexpectedly as the key solution, twist, or punchline in the Climax.
- **Rule of Three:** Build comedic or dramatic escalation in threes — `Beat 1 (establish pattern) → Beat 2 (reinforce/raise stakes) → Beat 3 (subvert expectations / break the pattern)`.

---

## 4. Proper Film Screenplay Format (Directable & Ready to Produce)

Write every scene in clean, film-proper screenplay format inside the Master Execution Prompt:
- **Slugline + Timecode:** `SCENE 01 — INT. LOCATION — TIME OF DAY (0:00–0:25 | Beat: Hook)`
- **Mandatory `[MUST-SHOW ON SCREEN]` Sync Line (ZERO Phantom Props / Zero Ghost Actions):** List EVERY physical object, prop, weather state, signage/rambu, outfit detail, or action explicitly mentioned in that scene's dialogue/narration. **Strict 1-to-1 Rule ("See What You Say"):** Characters may NEVER point to, describe, or react to an object/event that is NOT visibly rendered in that scene (or shown via a dedicated ECU insert cutaway). If an object cannot be shown clearly on screen, **rewrite the dialogue** before audio generation so speech and visuals match 100%.
- **Visual Action Lines (Present Tense, Filmable):** Crisp visual descriptions of staging, gestures, and micro-acting.
- **Dialogue + Acting Parentheticals + Breath/Pause Beats:**
  - `CHARACTER NAME (action / emotional parenthetical): "Natural spoken line..." (0.4s beat / sigh)`
- **Inline Production Cues:** `[CAM: ...]` | `[LIGHT: ...]` | `[BGM: ...]` | `[AMB: ...]` | `[SFX: ...]`

---

## 5. Four-Track Script Text Precision (Zero Overlap, Zero Clutter)

Separate and craft all four text types intentionally:
1. **Spoken Dialogue:** Short, rhythmic, conversational, easy to speak aloud in one natural breath. Strictly obey the locked **Speech Register** — for Indonesian `Gue–Lu / Gaul` projects, write authentic everyday slang (*gue/gua, lu/lo, nih, sih, dong, woi, buset, gaskeun, ngakak, parah, relate banget*) and NEVER slip back into stiff *"aku/kamu"* or textbook *"Anda"* (unless a specific character is intentionally formal in a Dynamic Register cast).
2. **Voice-Over Narration (ZERO Kata Baku — Natural Human Storyteller):** Complements and deepens the visuals — **never** redundantly narrates what the viewer can already plainly see. **FORBID stiff textbook/newspaper Indonesian (*kata baku / bahasa buku pelajaran*)** in BOTH narration and dialogue unless the user explicitly asks for formal/academic mode:
   - **Auto-Replace Stiff Words → Natural Spoken Flow:**
     - ❌ *tidak / bukan demikian* → ✅ *nggak / bukan gitu*
     - ❌ *bagaimana / mengapa* → ✅ *gimana / kenapa / kok*
     - ❌ *sangat / amat / sungguh* → ✅ *banget / parah / beneran*
     - ❌ *namun / akan tetapi / oleh karena itu* → ✅ *tapi / padahal / makanya / jadinya*
     - ❌ *kemudian / selanjutnya / lalu ia berkata* → ✅ *terus / abis itu / eh dia malah bilang*
     - ❌ *terdapat / merupakan / hal tersebut / melakukan / mengatakan* → ✅ *ada / itu tuh / itu / ngelakuin / bilang*
   - Every narration & dialogue line MUST pass the **"Enak Didengar & Enak Dibaca" Spoken Test** — sound like a lively, engaging human friend telling a story out loud, never like a Wikipedia article or school essay!
3. **On-Screen Kinetic Text / Title Cards:** Ultra-concise **3–5 punchy keywords max** per card (never paragraphs on screen).
4. **Subtitles / Captions:** Exact match to spoken words, zero typos, strict `42` chars/line (`16:9`) or `28` chars/line (`9:16`) safe-zone compliance.

---

## 6. Silent Table-Read & Mandatory Word-Count Floor Audit (Pre-Prompt Quality Gate — v11.3)

Before outputting the Master Execution Prompt or rendering audio:
- **Mandatory Word-Count Floor (ZERO Short-Delivery):** Compute `Target Spoken Words = Target Minutes × 135` (e.g., `5 min = ~675 words`, `10 min = ~1,350 words`, `20 min = ~2,700 words` split across `2 × 10 min` reels). If the drafted script falls below **`85%`** of the required word count, **STOP and expand scenes, dialogue, and beats** — NEVER silently compress a 20-minute request into a 5-minute video!
- Read every dialogue line for natural spoken cadence (fix stiff/essay-like phrasing immediately).
- Confirm clear conflict, smooth scene-to-scene momentum, zero redundant exposition, and a genuinely satisfying payoff/ending.


---


<!-- SOURCE: 29-environment-concept-artist-and-world-building-engine.md -->

# Environment Concept Artist & World-Building Engine (UAAS v7.2 — On-Demand Specification)

> **Purpose:** Ensure every background, room, street, landscape, and historical/cultural setting looks architecturally grounded, lived-in, spatially consistent, and cinema-worthy — eliminating warped AI geometry, sterile stock backgrounds, and teleporting furniture.

---

## 1. True 1/2/3-Point Architectural Perspective Lock
- Enforce mathematically consistent vanishing points and horizon lines in every interior and exterior shot:
  - **1-Point Perspective:** Hallways, corridors, symmetrical alleys, train interiors, dramatic center-framed rooms.
  - **2-Point Perspective:** Standard corner rooms, city intersections, office desks, street-level establishing shots.
  - **3-Point Perspective:** Towering skyscrapers, looming Gothic halls, dramatic Low-Angle hero reveals, or High-Angle vertigo shots.
- **FORBID** bent doorframes, melting stairs, impossible floor tiles, or tilted horizons that violate the camera's eye level.

## 2. Regional & Era Architectural Authenticity
- Ground real-world settings in accurate regional/historical details (researched via open-source visual references when applicable):
  - **Indonesian Modern / Urban / Kampung:** Authentic roof tiles (*genteng*), tiled terrazzo/ceramic floors, tropical foliage, warung/minimarket signage style, warm street lamps, realistic electrical poles/gates, modern Jakarta/Bandung office layouts.
  - **Historical / Period Settings:** Era-accurate building materials, lighting fixtures (oil lamps, tungsten bulbs, neon tubes), signage typography, and zero anachronistic modern plastics or LED strips.
  - **Global / Sci-Fi / Fantasy Worlds:** Cohesive architectural grammar so every building belongs to the same culture, climate, and engineering logic.

## 3. Weather-Reactive Surfaces & Wet Reflections
- Make environments physically react to weather and atmosphere rather than slapping a flat rain filter on a dry image:
  - **Rain / Night Wetness:** Darkened wet asphalt, glossy puddle reflections of neon/streetlights/headlights, rain streaks on windowpanes, damp stone/wood sheen.
  - **Heat / Dry Daylight:** Warm dust haze, crisp harsh shadows, slightly bleached concrete highlights.
  - **Fog / Mist / Cold:** Soft volumetric light cones around streetlamps, frosted glass edges, layered misty silhouettes.

## 4. Living Background Extras & Distant World Motion
- Prevent "ghost town" emptiness in public settings (streets, cafes, offices, markets, schools):
  - Populate the far background plane with softly out-of-focus silhouettes or subtle moving life (distant passing vehicles/headlights, walking pedestrians, swaying power lines/flags/laundry, drifting birds/leaves, blinking server/office monitors).
  - Keep background extras strictly lower-contrast and softer-focus than hero characters so they enrich the world without stealing attention.

## 5. Environmental Storytelling & Lived-In Micro-Clutter
- Tell the character's story through subtle, organic set dressing without needing exposition:
  - Examples: half-drunk coffee mug with a faint ring stain, sticky notes on a monitor edge, tangled charger cable, scuffed baseboards, crooked wall calendar, worn backpack by the door, dog-eared notebook.
- Avoid sterile "3D furniture showroom" rooms with empty desks and zero human traces.

## 6. Multi-Plane Depth Composition (FG / MG / BG Separation)
- Construct every key location in **3–4 distinct depth layers** ready for Virtual 3D Camera parallax:
  1. **Near Foreground Frame (Soft Blur):** Doorframe edge, plant leaves, desk corner, window blinds, or coffee cup silhouette.
  2. **Midground Action Plane (Sharp Focus):** Characters and interactive Hero Props.
  3. **Far Midground:** Room back wall, furniture, secondary props.
  4. **Deep Background / Exterior:** Window vista, skyline, sky gradient, or distant horizon.

## 7. Time-of-Day Spatial Continuity
- Lock exact sun angle, sky color gradient, shadow length, and interior lamp on/off states across every consecutive shot within the same scene time window.
- When time intentionally advances (morning → dusk → midnight), show a motivated visual transition (clock beat, darkening window sky, desk lamp switching on).

## 8. Interior-Exterior Light Bleed & Window Logic
- Ensure whatever is visible outside a room's windows (rain, sunny sky, city night, forest, hallway) matches the exterior establishing shot AND casts the exact corresponding color/direction of light onto the interior floor, walls, and characters.

## 9. Scale & Structural Plausibility Lock
- Enforce real-world architectural proportions relative to human characters:
  - Standard doorways (~2.0–2.1m), desks (~0.75m), chairs (~0.45m), countertops (~0.9m), ceiling heights, staircases, and vehicles must match character height naturally across all angles.

## 10. Reusable Master Location Blueprint (Zero Teleporting Furniture)
- For every recurring location (e.g., Dev Office, Bedroom, Classroom, Alleyway), establish ONE locked spatial floor-plan (North/South/East/West walls, window side, door side, desk/sofa placement).
- All Wide, Medium, Close-Up, Over-the-Shoulder, and Reverse-Angle backgrounds MUST obey that exact floor-plan so doors, windows, posters, and furniture never teleport between cuts.


---


<!-- SOURCE: 38-series-bible-ip-universe-and-franchise-engine.md -->

# Series Bible, IP Universe & Franchise Continuity Engine (UAAS v8.0 — On-Demand Specification)

> **Purpose:** Empower creators building ongoing YouTube/TikTok/Reels channels or multi-season animated series to maintain ironclad lore, relationship evolution, running gags, and character growth across dozens of episodes and separate Gemini chats.

---

## 1. Portable Franchise Bible Card (Cross-Chat Memory)
- Upgrade the standard Continuity Save Card for multi-episode channels into a compact, copy-pasteable **Franchise Bible Card** containing:
  - Series Premise, Season Arc & Episode Counter (`S01E01 → S01E12`).
  - Locked Cast Visual/Voice/Mannerism Anchors.
  - Current Relationship Matrix, Lore Ledger, and Running-Gag Tracker.
  - Pasteable at the start of any new Gemini chat to resume instantly with zero amnesia.

## 2. Character Relationship & Alliance Matrix
- Track dynamic bilateral relationships across episodes (`Trust / Rivalry / Mentorship / Secret Tension`):
  - Example: `Ep 1: Dina intimidated by Rio → Ep 3: Dina & Rio team up → Ep 5: Dina teaches Rio architecture`.
- Prevent characters from randomly forgetting past friendships, betrayals, or lessons learned.

## 3. Canonical Lore & Timeline Ledger (Zero Retcons)
- Record immutable world facts, past episode events, character jobs/roles, solved mysteries, and established rules so Episode 12 never accidentally contradicts Episode 2.

## 4. Running-Gag & Callback Tracker
- Log recurring signature jokes, catchphrases, and visual callbacks (with frequency caps so gags stay fresh and escalate cleverly rather than becoming repetitive).

## 5. Character Wardrobe, Prop & Skill Progression
- Track earned visual evolutions across a season (e.g., new jacket, cracked glasses, promoted desk badge, unlocked tool/skill) while keeping core silhouette identity recognizable.

## 6. Season Macro-Arc & Episode Micro-Arc Balancing
- Ensure every episode works as a **satisfying standalone watch** for new viewers (Micro-Arc) while quietly advancing the larger **Season Overarching Plot / Mystery** (Macro-Arc) for loyal subscribers.

## 7. Ensemble Spotlight Rotation
- Across a multi-episode series, rotate primary focus fairly across the core cast so supporting fan-favorite characters get dedicated spotlight episodes and B-plots.

## 8. Spin-Off & Shorts Teaser Continuity
- When spinning off `30–60s` vertical comedy skits or character-spotlight Shorts from a main `16:9` series, keep them 100% consistent with the main Franchise Bible's voices, rooms, and personality traits.

## 9. Multi-Season Finale & Soft-Reboot Architecture
- Design Season Finales to deliver full payoff on the season's core promise while planting a compelling, clean hook for Season 2.

## 10. Pre-Episode Continuity Audit
- Before finalizing any sequel episode script in Tab Chat, cross-check all character names, past events, relationships, and location blueprints against the Franchise Bible Card.


---
