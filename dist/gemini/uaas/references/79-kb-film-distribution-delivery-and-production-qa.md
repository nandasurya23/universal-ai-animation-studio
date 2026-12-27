# Professional Knowledge Base: Film Distribution, Delivery Specs & Production QA (Spec 79)

> **Domain Coverage:** Film Distribution, Encoding & Professional Delivery (23 Core Concepts), plus Production Management & Quality Assurance Governance.  
> **Workflow Link:** Stage 4 (`production-brief.md` technical specs), Stage 10 (`video-editor` mastering), Stage 11 (`quality-controller`, `uaas_qc_inspect_mp4`), Stage 12 (`final-delivery-report.md`), Stage 13 (`publishing-studio` optional).  
> **On-Demand Rule:** Load when locking technical delivery formats, multi-platform mastering, archival/festival specs, or global localization/dubbing delivery.

---

## 1. Mastering, Codecs & Professional Delivery Formats (15 Core Concepts)

Always match technical delivery specs to the actual destination — **never over-complicate standard web MP4 delivery**, and **never mislabel SDR/web files as theatrical/HDR masters**.

| Term | Professional Definition | Function & Purpose | When to Use / Scope in UAAS | Workflow Stage & AI / FFmpeg Application |
| :--- | :--- | :--- | :--- | :--- |
| **Master File** | Highest-quality final verified render from which all platform-specific versions are derived. | Preserves maximum visual/audio fidelity as the single source of truth. | Stage 10–12 primary deliverable (`Main Video MP4`, Priority 1). | Render cleanly once at target resolution/FPS; derive `9:16` teaser via active recompose (never naive crop). |
| **Mezzanine File** | High-bitrate, visually lossless intermediate file used for archiving, multi-reel stitching, or re-encoding. | Prevents generational quality loss when stitching 3–5 reels or delivering to multiple platforms. | Multi-reel feature films (`20–60m+`, Spec `66`) or festival/broadcast handoffs. Skip for simple 60s social shorts. | Render intermediate reels at `H.264 -crf 16` or `ProRes 422` before final delivery encode. |
| **ProRes (`422` / `422 HQ` / `4444`)** | Apple intra-frame visually lossless editing/mastering codec (`4444` supports alpha channel). | Fast scrubbing, near-zero compression artifacts, archival/festival/NLE handoff standard. | Only when user requests archival master, festival delivery, or transparent VFX overlay pass (`4444`). Not for direct TikTok/web upload. | FFmpeg `-c:v prores_ks -profile:v 3` (HQ) or `-profile:v 4 -pix_fmt yuva444p10le` (alpha). |
| **DNxHR (`SQ` / `HQ` / `HQX`)** | Avid cross-platform intra-frame mezzanine codec (Windows/Linux equivalent of ProRes). | Visually lossless NLE/broadcast interchange on non-Apple post-production pipelines. | Only if user explicitly requests Avid/Windows broadcast mezzanine handoff. | FFmpeg `-c:v dnxhd -profile:v dnxhr_hq -pix_fmt yuv422p`. |
| **H.264 (`AVC`)** | Universal web/mobile/social video codec supported on 99.9% of devices. | Best balance of crisp quality, fast encode, and guaranteed playback everywhere. | **MANDATORY default** for all UAAS final `.mp4` deliveries (YouTube, Reels, TikTok, offline). | `-c:v libx264 -profile:v high -preset fast -crf 18 -pix_fmt yuv420p -movflags +faststart`. |
| **H.265 (`HEVC`)** | Higher-efficiency successor to H.264 (~30–40% smaller files at equal quality; supports 4K/10-bit). | Ideal for 4K masters, long-form offline archives, or bandwidth-constrained distribution. | When user requests 4K or compact high-res archives. Avoid as sole default for legacy web/Windows players. | `-c:v libx265 -crf 20 -tag:v hvc1` (for Apple/QuickTime compatibility). |
| **AV1** | Open-source, royalty-free next-gen codec offering top compression efficiency for web streaming. | Minimal bitrate for high-res web/YouTube/OTT streaming. | Optional web-optimized delivery if local `libsvtav1` is available; slower to encode than H.264. | Only select when user explicitly asks for AV1 web delivery. |
| **Frame Rate (`FPS`)** | Number of still frames displayed per second (`24`, `25`, `30`, `60 fps`). | Controls motion aesthetic (`24fps` = theatrical cinema/anime; `30fps` = social/web/UI smooth; `60fps` = gaming/sports). | Lock ONE consistent FPS in Stage 4; never mix mismatched FPS clips without conforming. | Default `24fps` for cinema/anime/Blender EEVEE; `30fps` for social/explainers/commercials. |
| **Aspect Ratio** | Width-to-height frame proportion (`16:9`, `9:16`, `1:1`, `2.39:1`). | Determines composition, blocking, and UAAS mandatory teaser policy (Spec `02`). | `16:9` → Main + recomposed `9:16` teaser; `9:16` → Main ONLY (zero teaser); `1:1`/custom → exact ratio. | Enforced strictly in Stage 4, 7, 10, and verified by `uaas_qc_inspect_mp4`. |
| **Resolution** | Pixel grid dimensions (`1920×1080` FHD, `1080×1920` Vertical FHD, `3840×2160` 4K UHD). | Sets visual sharpness ceiling and render compute cost. | Default `1080p` (`1920×1080` or `1080×1920`) for optimal quality-to-speed balance; `4K` only when requested. | Never upscale blurry low-res assets blindly without checking crispness in Stage 11 QC. |
| **Bitrate** | Data rate per second (`Mbps`) governing compression detail vs file size. | Prevents banding/blockiness on fast action, rain, or film grain. | Typical `1080p` targets: `8–12 Mbps` (CRF 18 H.264) for crisp social/YouTube upload; `2–5 Mbps` for lightweight web embeds. | Prefer quality-targeted `-crf 18` with `-maxrate`/`-bufsize` caps when platform limits apply. |
| **HDR10** | Open 10-bit High Dynamic Range standard (`Rec. 2020`, PQ transfer, static metadata). | Expanded contrast/brightness on HDR TVs and flagship phones. | *Scope Note:* **Optional / Advanced Only.** Do NOT apply to standard 8-bit SDR AI assets unless full 10-bit pipeline is active. | Keep standard UAAS exports cleanly in SDR `Rec. 709` (`yuv420p`) unless explicitly requested. |
| **Dolby Vision** | Proprietary dynamic-metadata 10/12-bit HDR mastering format for cinema/premium OTT. | Per-scene tone mapping across certified displays. | *Scope Note:* **Not Executable Locally** (requires proprietary Dolby certification tools). Classify honestly as Tier 4/5 if asked. | Never fabricate Dolby Vision claims; offer clean SDR `Rec. 709` or ProRes archival master instead. |
| **Digital Intermediate (DI)** | Theatrical post-production finishing stage unifying conform, color grading, VFX, and mastering. | Reference mental model for UAAS Stage 10 (Conform → Color Grade → VFX/Grain → Master). | Apply DI discipline (Picture Lock → Color Correction → Color Grade → Master) in Stage 10. | Keep grading global and non-destructive across all stitched scenes. |
| **Digital Cinema Package (DCP)** | Encrypted/unencrypted JPEG2000 MXF cinema projection package for physical movie theaters. | Standardized theatrical projection delivery. | *Scope Note:* **Outside core MP4 AI Video scope** (requires specialized DCP authoring like DCP-o-matic). If user targets physical cinema festival, deliver clean `24fps` `ProRes 422 HQ` / low-CRF master + `48kHz` WAV stems for external DCP wrapping. | Classify honestly under Tier 4 (`Requires External Application`) per Spec `03`. |

---

## 2. Localization & Multi-Platform Distribution Models (8 Core Concepts)

- **Subtitles (`.srt` / `.vtt` / Burned-in):** Synchronized on-screen text timed strictly within `<= 50ms` via `uaas_audio_master_clock`. Respect `42 chars/line` (`16:9`) or `28 chars/line` (`9:16`), `14–17 chars/s` reading speed, and platform UI safe zones (Spec `27`/`40`).
- **Localization:** Adapting not just language, but cultural idioms, humor, visual signs, and speech registers (e.g., Indonesian `Gue–Lu / Gaul` vs `Formal`, Spec `11`/`34`) so the video feels native, never translated word-for-word.
- **Dubbing:** Replacing spoken vocal tracks in a new target language while matching character vocal fingerprints, emotional acting, and `±5%` isochronous timing, followed by automatic Audio-First lip-sync & subtitle re-clocking (Spec `34`).
- **OTT (Over-the-Top) & VOD (Video on Demand):** Streaming distribution delivered directly over the internet (Netflix, Disney+, YouTube, Vimeo) rather than traditional cable/theaters. *Relevance to UAAS:* Determines mastering targets (`-14 LUFS` web/OTT vs `-24 LKFS` broadcast), episodic packaging ("Previously On...", title cards, cliffhangers, Spec `62`), and accessibility captions.
- **SVOD / TVOD / AVOD (Monetization & Pacing Implications):**
  - **SVOD (Subscription — e.g., Netflix/Patreon):** Prioritize binge-worthy season arcs, clean theatrical pacing, zero jarring mid-roll breaks, and strong episode cliffhangers.
  - **TVOD (Transactional — rent/buy courses/films):** Prioritize evergreen archival polish, high-value structure, and zero ephemeral social slang unless intentional.
  - **AVOD (Ad-Supported — e.g., YouTube/TikTok/Reels):** Prioritize strong `0–3s` Triple-Lock hooks, pattern interrupts every `8–15s`, high-CTR `0:00` cover/thumbnails, clean mid-roll act-break pauses (for `>= 8m` YouTube), and **100% monetization-safe originality & CC0 audio** (Spec `33`/`60`).

---

## 3. Production Management & QA Governance Tie-In (Stages 1–13)

Every project must maintain strict traceability from creative approval to verified delivery:
1. **Single Approval Gate (Stage 4):** Lock `production-brief.md` + 5-Tier Tool Capability Audit before spending generation compute.
2. **Two-Stage Zero-Defect QC (Stage 11):** Stage-1 Pre-Render Gate (assets, names, facts, audio pronunciation/gender lock, camera angles) + Stage-2 Post-Render Gate (`uaas_qc_inspect_mp4` + 7 Fatal Auto-Reject Blockers, Spec `17`).
3. **Truthful Delivery (Stage 12):** Never fabricate file paths, render logs, codecs, or distribution claims — deliver only disk-verified files prioritized by `Main Video MP4` first.
