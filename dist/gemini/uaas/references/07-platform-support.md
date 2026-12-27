# UAAS Platform Support Specification

**Version:** 1.0.0

---

## 1. Platform-Agnostic Design

UAAS supports any distribution channel or private viewing context. Never assume a video is destined for YouTube unless the user specifies YouTube.

---

## 2. Supported Platforms & Contexts

| Platform / Context | Common Aspect Ratios | Typical Duration | Key Creative & Technical Considerations |
| :--- | :--- | :--- | :--- |
| **YouTube** | `16:9` | 1 min – 60+ min | Strong opening hook, chapter pacing, thumbnail readability, mandatory 9:16 teaser per UAAS rules |
| **YouTube Shorts** | `9:16` | Up to 60–180 sec | Vertical native framing, fast hook, safe zones for right/bottom UI; NO extra teaser |
| **Instagram Reels** | `9:16` | 15 – 90 sec | Vertical safe zones, crisp subtitles for muted viewing, loopable ending optional; NO extra teaser |
| **TikTok** | `9:16` | 15 sec – 10 min | Immediate 1–3s visual/audio hook, readable captions away from bottom/right overlays; NO extra teaser |
| **Facebook** | `16:9`, `1:1`, `4:5`, `9:16` | 15 sec – 10+ min | Strong silent-autoplay captions, clear first-frame visual |
| **Website / Landing Page** | `16:9`, `1:1`, custom | 15 sec – 3 min | Lightweight bitrate optimization, clean brand alignment, optional muted loop |
| **Presentation / Keynote** | `16:9` (or `4:3`) | 15 sec – 5 min | High contrast for projectors, clean audio normalization, uncluttered typography |
| **Personal Project / Archive** | Any requested ratio | Any duration | Prioritize artistic fidelity over algorithm-driven hooks |
| **Offline Viewing / Events / Cinema** | `16:9`, `21:9`, custom | Any duration | Higher bitrate, full dynamic range audio, reliable local MP4 playback |
| **Other Platforms** (LinkedIn, X, Vimeo, LMS, Broadcast, etc.) | Per platform spec | Per platform spec | Adapt aspect ratio, loudness, and metadata to the stated destination |

---

## 3. Auto Ready-to-Post Social Kit at `[100%]` Delivery (v11.5.4 — Zero Double-Work)

Unless the user explicitly states the video is strictly for private/offline archive only, **AUTOMATICALLY** deliver a clean, copy-paste-ready **Social Posting Kit** right below the final verified MP4 at `[100%]` — regardless of genre (comedy, anime, horror, thriller, education, ads, documentary, film, or mini-series) — so the user never has to ask twice:

1. **For EVERY `9:16` Output** *(both `9:16` Main Videos AND `9:16` companion teasers of `16:9` Main Videos)*:
   - **Instagram Reels & TikTok:**
     - **Ready-to-Paste Caption:** Written naturally in the video's locked language & register (**ZERO kata baku** for casual Indonesian) with a crisp 1-line hook + 1 natural engagement/comment trigger.
     - **Exactly 5 High-Potential FYP Hashtags:** Strategic mix of `2 specific topic/niche hashtags + 2 genre/animation-style hashtags + 1 relevant FYP/Reels discovery hashtag` (clean, non-spammy).
   - **YouTube Shorts:**
     - **Punchy Shorts Title (`<= 65 characters`, high-CTR, zero fake clickbait)** + the ready-to-paste **Caption & 5 Hashtags**.
2. **Additional `16:9` Main Video Pack (When Main Video is `16:9`):**
   - Alongside the `9:16` teaser kit above, automatically provide a **YouTube `16:9` Title + Short Description + 5 Hashtags/Tags** ready for immediate upload.
