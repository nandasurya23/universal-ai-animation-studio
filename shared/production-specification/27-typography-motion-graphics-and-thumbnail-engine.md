# Typography, Motion Graphics & Thumbnail Psychology Engine (UAAS v7.1 — On-Demand Specification)

> **Purpose:** Transform titles, subtitles, data graphics, end-screens, and cover frames into broadcast- and Netflix-grade visual communication engineered for high click-through rate (CTR), effortless reading, and zero visual clutter.

---

## 1. High-CTR Thumbnail / Auto-Cover Psychology (`0:00` Frame)
- When generating the optional **0.15s Auto-Cover Frame (`0:00`)** or companion thumbnail concept, enforce proven viewer-psychology rules:
  - **Hero Expression First:** Large, unmistakably expressive character face or dramatic focal object positioned on Rule-of-Thirds (occupying ~35–45% of frame).
  - **3–5 Word Curiosity Hook Max:** Bold, high-contrast headline creating a *curiosity gap* (never repeating the entire video title verbatim).
  - **Zero Face Overlap:** Text NEVER covers eyes, mouth, or key emotional gestures.
  - **3-Element Limit:** Maximum 3 focal elements (e.g., Subject + Key Prop/Visual Proof + Short Text) so it reads in `< 0.5 seconds` even as a tiny mobile thumbnail.

## 2. Genre-Matched Font Pairing System
Pair at most **2 complementary fonts** per project (1 Display/Title + 1 Clean Body/Subtitle) locked across the entire video:
- **Documentary / News / Investigative:** Bold Condensed Sans-Serif (titles) + Clean Humanist Sans (body/lower-thirds).
- **History / Horror / Mystery / Drama:** Classic High-Contrast Serif (titles) + Clean Neutral Sans (subtitles).
- **Education / Tech / Business / Ads:** Modern Geometric Sans-Serif (bold headings + regular body, crisp numerals).
- **Comedy / Kids / Sketch:** Playful Rounded Sans or Comic-Styled Display (titles) + High-Legibility Semi-Bold Sans (subtitles).
- **Crash-Free System Font Fallback:** In automated Linux/Cloud VM environments, auto-detect installed system fonts first (`DejaVuSans-Bold.ttf`, `LiberationSans-Bold.ttf`, `NotoSans-Bold.ttf`, or `FreeSansBold.ttf`) before rendering — NEVER hardcode missing desktop fonts (like `Montserrat.ttf` or `Arial.ttf`) that trigger `OSError: cannot open resource`.

## 3. Netflix-Style Documentary Lower-Thirds
- Introduce characters, experts, locations, or historical dates (*e.g., "JAKARTA — 17 AGUSTUS 1945"* or *"Dr. Rina — Ahli Biologi"*) with sleek, minimal lower-thirds:
  - Subtle animated vertical accent bar or horizontal line reveal (`0.3s` ease-out in, `2.5–3.5s` readable hold, `0.25s` clean fade/slide out).
  - Positioned cleanly inside bottom-left or bottom-right safe margins without colliding with subtitles.

## 4. Kinetic Typography for Key Beats
- Animate crucial 1–4 word hooks, punchlines, numbers, or dramatic reveals in sync with the narrator's vocal stress:
  - Use clean **pop-in with subtle spring overshoot**, **highlighter sweep**, or **mask slide-up** (avoid dizzying random spins or cheap PowerPoint wipes).
  - Emphasize 1 key word per phrase using the project's 10% accent color.

## 5. Visual Data, Vector Charts, Map-Routes & Timeline Cards
- For Education, Documentary, History, Business, and Ads, turn dry numbers or steps into crisp **vector-rendered motion graphics** (`matplotlib` / Pillow / SVG — ZERO garbled AI chart text!):
  - **Animated Growth Charts & Math Diagrams:** Progressive growing bar/line charts, animated math formulas/flowcharts, `Before vs. After` or `Myth ❌ vs. Fact ✅` split-cards, and curved callout arrows pointing to on-screen details.
  - **Animated Map-Route & Historical Timelines:** Smoothly draw glowing dashed route lines between cities/landmarks on a clean stylized map with pulsing pin markers and chronological year counters.

## 6. Smart Subtitle Styling, 6 Broadcast `.ass` Presets & Anti-Ugly Rules
- Enforce effortless human readability across the entire timeline:
  - **Line & Speed Caps:** Max **2 lines**, max **38–42 chars/line** (`16:9`) or **22–28 chars/line** (`9:16`), target **14–17 chars/s**.
  - **6 Locked Cinematic Subtitle Presets (Render via UTF-8 `.ass` / Pillow — NEVER plain default white text or ugly raw black boxes):**
    1. **Viral Pop Karaoke (`9:16` Social):** Bold geometric/rounded font, active spoken word highlights `#FFD60A` (or brand accent) with `108%` pop-scale (`<= 50ms`), remaining words crisp `#FFFFFF`, sharp `3px #111111` outline + soft shadow (no boxy background).
    2. **Netflix / Cinema Clean (`16:9` Film/Drama/Thriller):** Sleek humanist sans-serif, warm off-white `#F4F4F4`, subtle `1.5px` outline + soft shadow, anchored cleanly at bottom `10%`, zero bouncy effects.
    3. **Anime TV Broadcast:** Crisp semi-bold `#FFFFFF` + bold `2.5px` dark outline + cool/warm drop shadow; technique callouts & episode titles use distinct display typography.
    4. **Speaker-Color Coded (Multi-Character Comedy/Sitcom):** Subtle distinct accent tint or tiny speaker tag per character so muted viewers instantly track who is speaking.
    5. **Rounded Pill Card (Kids / Storybook / UMKM):** Soft rounded translucent pill badge with theme-color border + optional letter/speaker icon, mobile-friendly padding.
    6. **Edu / News Lower-Third:** Frosted dark translucent card (`rgba(15,15,20,0.75)`) + left vertical accent bar + 1–2 highlighted keywords.
  - **Smart Line-Break (Anti-Orphan Word):** Balance 2-line wraps evenly — NEVER leave a single short orphan word alone on line 2.
  - **Auto-Contrast Scrim:** Over very bright backgrounds (sky/snow), apply a subtle `25%` dark bottom gradient scrim behind subtitles so contrast always stays `>= 4.5:1`.

## 7. Safe-Zone Platform Overlay Guard
- Keep all titles, subtitles, lower-thirds, and callouts strictly outside platform UI obstruction zones:
  - **`9:16` (Reels / TikTok / Shorts):** Keep clear of top `14%`, bottom `22%` (captions/description bar), and right `16%` (like/comment/share buttons).
  - **`16:9` (YouTube / Landscape):** Keep 8–10% outer title-safe margin clear of player scrub bar, channel watermark, and corner overlays.

## 8. Opening Title Sequence Micro-Design
- Replace plain centered white text on black with cinema-grade opening title treatments (2–4 seconds max):
  - **Text-Behind-Subject:** Title tucked cleanly behind the foreground character/building mask using depth layers.
  - **Architectural / Object Mask Reveal:** Title slides out cleanly from behind a wall edge, doorframe, or horizon line.
  - **Cinematic Letterbox Fade:** Subtle letter-spacing expansion (`tracking`) over an atmospheric establishing shot.

## 9. Seamless End-Screen & CTA Layout
- Design the final `5–10 seconds` (for `16:9` YouTube/long-form) or `2–3 seconds` (for `9:16` social) with dedicated visual breathing room:
  - Clear space for Subscribe / Next-Video cards or clean CTA badge without overlapping character faces, credits, or final subtitles.

## 10. Anti-Clutter Typography QC
- **One Focal Text Rule:** Never display more than ONE primary on-screen graphic/title/card at the same time (excluding standard bottom subtitles).
- Audit every text element for zero typos, exact custom character name spelling, consistent alignment, balanced padding, and zero overlap with character eyes/mouths.
