# UAAS Quality Control and Final Delivery Specification

**Version:** 1.0.0  
**Enforcement Level:** MANDATORY

---

## 1. Four-Pillar Quality Control Framework

Before any project is marked complete, `quality-controller` (or the QC phase in Gemini Edition) must audit all four pillars and record findings in `quality-control-report.md`.

### Pillar 1: Story QC
- **Narrative Consistency:** Plot beats, facts, and character motivations align with the approved Production Brief and Script.
- **Transitions:** Scene-to-scene visual and narrative flow feels intentional with no jarring logic gaps.
- **Dialogue & Narration:** Natural phrasing, accurate language/grammar, and clear delivery matching character voice profiles.
- **Ending:** Satisfying resolution, payoff, or call-to-action matching project goals.

### Pillar 2: Visual QC
- **Character Consistency:** Appearance, clothing, colors, proportions, and expressions match the Character Bible across all shots.
- **Environment Continuity:** Locations, props, lighting direction, and time-of-day match the World Bible.
- **Composition:** Clear focal hierarchy, readable framing, and safe zones respected.
- **Aspect Ratio:** Exact match to approved ratio; if 16:9 main video, 9:16 teaser is actively recomposed (not naive center-crop).
- **Visual Artifacts:** Free of severe distortions, extra limbs, corrupted text, flicker, or broken overlays.

### Pillar 3: Audio QC
- **Voice Clarity:** Narration and dialogue are crisp, intelligible, and free of harsh clipping or distortion.
- **Synchronization:** Speech, SFX, and subtitles align cleanly with on-screen action and scene timing.
- **Volume Consistency:** Balanced perceived loudness across all scenes without sudden spikes or drops.
- **Music & Dialogue Balance:** Background music and ambient beds duck appropriately under speech.

### Pillar 4: Technical QC
- **Resolution:** Meets target output specification (e.g., `1920x1080` for 16:9, `1080x1920` for 9:16, `1080x1080` for 1:1).
- **Aspect Ratio:** Verified container and pixel aspect ratio.
- **Duration:** Matches approved target runtime within acceptable tolerance.
- **File Format:** Valid MP4 (H.264/AAC or approved codec) for video deliverables.
- **Playback:** Verified playable stream without corrupted frames, black-frame hangs, or silent dropouts.
- **File Availability:** Every reported deliverable actually exists at its stated path.

---

## 2. Auto-Fix Loop

When QC detects defects:
1. Classify each issue as **Auto-Fixable**, **Needs Re-generation**, or **Blocked by Capability**.
2. Automatically fix every Auto-Fixable issue (e.g., re-sync subtitles, adjust audio ducking/volume, re-encode aspect ratio, fix script/template typos, re-cut awkward transitions) and re-verify.
3. Document remaining unfixable issues or environment limitations honestly in the Quality Control Report and Final Delivery Report.

---

## 3. Final Delivery Priority Order

Deliverables are prioritized in this exact order:
1. **Main Video MP4** (highest priority)
2. **9:16 Recomposed Teaser MP4** (mandatory ONLY if Main Video is 16:9; omitted if Main Video is 9:16)
3. **Optional Thumbnail(s)** (if requested or relevant to platform)
4. **Optional Subtitle File(s)** (`.srt` / `.vtt`, if requested or applicable)
5. **Production Documentation** (Brief, Bibles, Script, Storyboard, Scene Breakdown, Asset List, Audio Plan, QC Report)
6. **Optional Publishing Materials** (platform titles, descriptions, tags, posting notes — only if requested)

---

## 4. Verification & Anti-Hallucination Delivery Rule

The `final-delivery-report.md` must explicitly list for every item:
- Exact deliverable name
- Status: `VERIFIED` | `GENERATED_UNVERIFIED` | `HANDOFF_PACKAGE_ONLY` | `NOT_PRODUCED`
- Actual verified file path (or `N/A — not generated in this environment`)
- Known issues, trade-offs, or next steps

**NEVER** output placeholder URLs, fabricated local paths, or unverified "Verified" claims.
