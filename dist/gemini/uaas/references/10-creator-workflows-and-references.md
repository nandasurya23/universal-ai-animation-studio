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
