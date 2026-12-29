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
