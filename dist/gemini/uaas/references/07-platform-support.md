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

## 3. Optional Publishing Stage (Stage 13)

Publishing preparation is **optional** and tailored strictly to the platform(s) listed in the Production Brief:
- Do not generate YouTube descriptions, hashtags, or clickbait thumbnails for an offline presentation or personal short film unless requested.
- When publishing materials are requested, produce platform-appropriate titles, descriptions/captions, tags/keywords, thumbnail concepts, and posting checklists.
