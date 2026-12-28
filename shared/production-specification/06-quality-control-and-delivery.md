# UAAS Quality Control and Final Delivery Specification

**Version:** 1.0.0  
**Enforcement Level:** MANDATORY

---

## 1. Four-Pillar Quality Control Framework *(Detailed 8-Department Gate & 8 Fatal Blockers → Spec `17`)*

Before any project is marked complete, `quality-controller` (or Tab Task QC) must audit all four pillars and record findings in `quality-control-report.md`:
- **Pillar 1 — Story QC:** Narrative/fact consistency, intentional scene transitions, natural dialogue/narration (ZERO kata baku), satisfying ending/CTA.
- **Pillar 2 — Visual QC:** Character/micro-detail & environment continuity (`ref_char_*`/`ref_loc_*`), clear composition/safe zones, exact aspect ratio (`16:9` → recomposed `9:16` teaser), zero artifacts/phantom props.
- **Pillar 3 — Audio QC:** Crisp intelligible voice (zero gender-swap), `<= 50ms` A/V & subtitle sync, consistent `-14 LUFS` loudness, transparent BGM/ambience ducking.
- **Pillar 4 — Technical QC:** Exact resolution/aspect ratio/FPS, duration `>= 90%` target, valid playable H.264/AAC MP4 (`0:00 → End`), and verified real file existence at stated path.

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
