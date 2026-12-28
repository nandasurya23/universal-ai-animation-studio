#!/usr/bin/env python3
"""Build a compact, balanced, Gemini-Apps-safe dist/gemini/uaas/ folder and dist/gemini/uaas.zip.

Keeps all 91 modular specs in shared/production-specification/ and all 11 templates
in shared/templates/ untouched (for Antigravity & MCP), while compiling dist/gemini/uaas/
into 20 files total where EVERY reference bundle stays <= 35 KB (safe for Gemini Free 32K
context AND Gemini Apps' strict skill file-count limit):
  - SKILL.md
  - LICENSE.md
  - templates/master-task-prompt.md  (Core Execution Kernel <= 14 KB)
  - references/01..17 balanced thematic bundles (all 90 Gemini specs + capability guide;
    excludes local-only 69-blender-25d-cinema-stage-engine.md)
"""

from __future__ import annotations

import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHARED_SPECS = ROOT / "shared" / "production-specification"
SHARED_TEMPLATES = ROOT / "shared" / "templates"
GEMINI_DIR = ROOT / "dist" / "gemini" / "uaas"
GEMINI_REFS = GEMINI_DIR / "references"
GEMINI_TEMPLATES = GEMINI_DIR / "templates"
GEMINI_ZIP = ROOT / "dist" / "gemini" / "uaas.zip"

CAPABILITY_GUIDE_SRC = ROOT / "shared" / "gemini-capability-guide.md"

# 17 balanced thematic bundles (each <= 35 KB) covering all 90 Gemini specs + capability guide
GEMINI_BUNDLES: list[tuple[str, str, list[str]]] = [
    (
        "01-core-workflow-and-capabilities.md",
        "UAAS Bundle 01 — Core Workflow, Aspect Ratio, Capabilities, Delivery & Platform Support",
        [
            "__GEMINI_CAPABILITY_GUIDE__",
            "01-modes-and-workflow.md",
            "02-aspect-ratio-rules.md",
            "03-tool-capability-detection.md",
            "06-quality-control-and-delivery.md",
            "07-platform-support.md",
        ],
    ),
    (
        "02-guardrails-qc-and-token-efficiency.md",
        "UAAS Bundle 02 — Safety Guardrails, 8-Department Zero-Defect QC & Token Efficiency",
        [
            "09-scope-and-reality-guardrails.md",
            "17-master-qc-and-zero-defect-gate.md",
            "19-zero-compromise-performance-and-token-efficiency.md",
        ],
    ),
    (
        "03-story-character-and-world.md",
        "UAAS Bundle 03 — Screenwriting, Character Consistency, World-Building, Localization & Franchise Bible",
        [
            "04-character-world-consistency.md",
            "10-creator-workflows-and-references.md",
            "11-v4-audience-localization-and-fact-check.md",
            "15-master-screenwriting-and-story-engine.md",
            "29-environment-concept-artist-and-world-building-engine.md",
            "38-series-bible-ip-universe-and-franchise-engine.md",
        ],
    ),
    (
        "04-art-lighting-and-directing-craft.md",
        "UAAS Bundle 04 — Senior Art Direction, Three-Point Lighting, Realistic Props & Director Craft",
        [
            "05-animation-and-audio-standards.md",
            "08-director-animator-craft.md",
            "12-senior-art-director-and-visual-references.md",
            "16-master-lighting-and-realistic-props-engine.md",
        ],
    ),
    (
        "05-living-animation-rigging-acting-vfx.md",
        "UAAS Bundle 05 — Living Animation, 2.5D Rigging Recipes, Multi-Character Blocking, Acting & VFX",
        [
            "18-living-animation-and-fluidity-engine.md",
            "20-cinematic-vfx-and-visual-storytelling-pack.md",
            "23-next-gen-video-motion-engine.md",
            "31-multi-character-blocking-and-interaction-engine.md",
            "32-character-acting-micro-expression-and-mannerism-engine.md",
            "37-stylized-art-movement-and-mixed-media-engine.md",
        ],
    ),
    (
        "06-camera-color-editing-and-shot-coverage.md",
        "UAAS Bundle 06 — 7-Angle Cinema Coverage, Virtual 3D Camera, Compositing, Colorist, Typography & Editing",
        [
            "13-cinema-compositing-and-video-mastering.md",
            "24-virtual-3d-camera-dop-engine.md",
            "26-colorist-and-film-look-grading-engine.md",
            "27-typography-motion-graphics-and-thumbnail-engine.md",
            "28-senior-film-editor-and-pacing-rhythm-engine.md",
            "71-cinematic-shot-coverage-and-living-still-engine.md",
        ],
    ),
    (
        "07-directorial-ai-and-adaptive-workflow.md",
        "UAAS Bundle 07 — Directorial Decision Intelligence & Adaptive 27-Step Production Workflow",
        [
            "80-directorial-decision-and-creative-intelligence-engine.md",
            "81-adaptive-27-step-production-workflow-engine.md",
        ],
    ),
    (
        "08-audio-voice-music-and-dubbing.md",
        "UAAS Bundle 08 — Natural Voice Acting, Dolby 4-Layer Audio, Global Dubbing, Musicality & Accessibility",
        [
            "14-cinema-sound-engineer-and-natural-voice.md",
            "25-expressive-voice-acting-and-dolby-audio-engine.md",
            "34-global-dubbing-and-cultural-transcreation-engine.md",
            "39-original-musicality-jingle-rap-and-rhythm-engine.md",
            "40-accessibility-silent-scroll-and-clarity-engine.md",
        ],
    ),
    (
        "09-genres-ads-education-and-viral.md",
        "UAAS Bundle 09 — Commercial Ads, Education, Short/Long-Form Formats, Genre Playbooks, Viral, Twists & Action",
        [
            "21-commercial-ad-and-education-engine.md",
            "22-short-form-mini-series-and-long-form-engine.md",
            "30-dedicated-genre-playbook-engines.md",
            "33-viral-retention-psychology-and-hook-engine.md",
            "35-plot-twist-foreshadowing-and-mystery-engine.md",
            "36-action-choreography-combat-and-sakuga-engine.md",
        ],
    ),
    (
        "10-100-styles-progress-and-hybrid-veo.md",
        "UAAS Bundle 10 — 100 Visual Styles Library, Live Progress Tracker & Hybrid Veo Quota-Smart Engine",
        [
            "41-hybrid-veo-cinema-and-quota-smart-video-engine.md",
            "42-100-visual-styles-and-live-progress-tracker.md",
        ],
    ),
    (
        "11-infinite-imagination-and-fantasy-suite.md",
        "UAAS Bundle 11 — Infinite Imagination, Creatures, Magic, Megastructures, Surrealism, Sci-Fi & Allegory",
        [
            "43-non-human-creature-mecha-and-fantasy-anatomy-engine.md",
            "44-magic-system-elemental-vfx-and-supernatural-engine.md",
            "45-colossal-scale-and-megastructure-cinematography-engine.md",
            "46-dreamlogic-surrealism-and-reality-bending-engine.md",
            "47-mythology-lore-and-fantasy-universe-architect.md",
            "48-wild-idea-impossible-to-possible-illusion-director.md",
            "49-epic-trailer-teaser-and-hype-cut-engine.md",
            "50-sci-fi-hud-tech-and-cyber-interface-engine.md",
            "51-epic-vehicle-flight-and-space-physics-engine.md",
            "52-philosophical-symbolic-and-emotional-allegory-engine.md",
        ],
    ),
    (
        "12-master-anime-shonen-and-sports-suite.md",
        "UAAS Bundle 12 — Master Anime, Shonen Battle, Sports Anime, Sakuga, 15 Sub-Styles, Seiyuu & Originality Guard",
        [
            "53-shonen-battle-and-signature-technique-engine.md",
            "54-hyper-dramatic-sports-anime-engine.md",
            "55-sakuga-camera-yutapon-debris-and-anime-timing-engine.md",
            "56-anime-visual-comedy-and-chibi-snap-engine.md",
            "57-anime-narrative-flashback-and-tv-episode-engine.md",
            "58-15-dedicated-anime-sub-styles-library.md",
            "59-seiyuu-voice-acting-and-iconic-anime-sfx-engine.md",
            "60-anime-originality-and-monetization-safe-guard.md",
        ],
    ),
    (
        "13-cinema-film-miniseries-and-thriller-suite.md",
        "UAAS Bundle 13 — Feature Film, Mini-Series, Anthology, Sitcom, Docuseries, Multi-Reel, Scoring & Mature 18+ Thriller",
        [
            "61-feature-film-and-short-film-cinema-engine.md",
            "62-showrunner-mini-series-and-season-arc-engine.md",
            "63-anthology-and-cinematic-universe-engine.md",
            "64-sitcom-and-episodic-comedy-show-engine.md",
            "65-multi-part-docuseries-and-investigative-film-engine.md",
            "66-multi-reel-continuity-and-post-production-mastering-engine.md",
            "67-casting-character-depth-and-ensemble-arc-engine.md",
            "68-film-scoring-leitmotif-and-emotional-soundtrack-engine.md",
            "70-mature-thriller-dark-seinen-and-psychological-cinema-engine.md",
        ],
    ),
    (
        "14-kb-camera-lighting-and-color.md",
        "UAAS Bundle 14 — Craft Knowledge Base: Cinematography, Lens Optics, Lighting & Color Science",
        [
            "72-kb-cinematography-camera-and-lens-optics.md",
            "73-kb-cinematic-lighting-and-color-science.md",
        ],
    ),
    (
        "15-kb-anime-cgi-visdev-and-ai-video.md",
        "UAAS Bundle 15 — Craft Knowledge Base: Anime/2D/3D CGI, Visual Development & AI Video Control",
        [
            "74-kb-anime-2d-and-3d-cgi-production-craft.md",
            "75-kb-visual-development-and-ai-image-generation.md",
            "76-kb-ai-video-generation-and-motion-control.md",
        ],
    ),
    (
        "16-kb-audio-editing-vfx-and-delivery.md",
        "UAAS Bundle 16 — Craft Knowledge Base: Sound Design, Music Scoring, Film Editing, VFX & Delivery QA",
        [
            "77-kb-sound-design-audio-engineering-and-music-scoring.md",
            "78-kb-film-editing-vfx-and-post-production.md",
            "79-kb-film-distribution-delivery-and-production-qa.md",
        ],
    ),
    (
        "17-peoples-ai-studio-mentor-and-monetization.md",
        "UAAS Bundle 17 — Calm Guided Mode, AI Mentor, Revision Coach, Ethical Monetization, UMKM, Batch Kit & Creator Taste Memory",
        [
            "82-zero-overthinking-calm-guided-mode.md",
            "83-learn-as-you-create-ai-mentor-engine.md",
            "84-guided-revision-coach-and-fix-like-a-pro-engine.md",
            "85-real-ethical-monetization-and-creator-income-blueprint.md",
            "86-niche-finder-and-30-day-content-calendar-engine.md",
            "87-umkm-and-freelance-client-brief-to-video-engine.md",
            "88-zero-burnout-batch-production-and-channel-kit-engine.md",
            "89-anti-demonetization-and-original-value-guard.md",
            "90-open-ai-learning-hub-and-anti-paid-course-shield.md",
            "91-creator-taste-habit-memory-and-personalized-idea-engine.md",
        ],
    ),
]


def main() -> int:
    existing_guide = GEMINI_REFS / "gemini-capability-guide.md"
    if existing_guide.exists() and not CAPABILITY_GUIDE_SRC.exists():
        shutil.copy2(existing_guide, CAPABILITY_GUIDE_SRC)
    if not CAPABILITY_GUIDE_SRC.exists():
        raise FileNotFoundError(f"Missing {CAPABILITY_GUIDE_SRC}")

    if GEMINI_REFS.exists():
        shutil.rmtree(GEMINI_REFS)
    GEMINI_REFS.mkdir(parents=True, exist_ok=True)

    for bundle_name, bundle_title, spec_files in GEMINI_BUNDLES:
        parts = [
            f"# {bundle_title}",
            "",
            "> **Balanced Gemini Edition Bundle** — Compiled from `shared/production-specification/` (`<= 35 KB` per file for fast, token-efficient on-demand loading).",
            "",
        ]
        for spec_name in spec_files:
            if spec_name == "__GEMINI_CAPABILITY_GUIDE__":
                src = CAPABILITY_GUIDE_SRC
                label = "gemini-capability-guide.md"
            else:
                src = SHARED_SPECS / spec_name
                label = spec_name
            if not src.exists():
                raise FileNotFoundError(f"Missing source spec: {src}")
            content = src.read_text(encoding="utf-8").strip()
            parts.append(f"<!-- SOURCE: {label} -->")
            parts.append(content)
            parts.append("\n---\n")

        out_path = GEMINI_REFS / bundle_name
        out_path.write_text("\n\n".join(parts).rstrip() + "\n", encoding="utf-8")

    if GEMINI_TEMPLATES.exists():
        shutil.rmtree(GEMINI_TEMPLATES)
    GEMINI_TEMPLATES.mkdir(parents=True, exist_ok=True)
    shutil.copy2(
        SHARED_TEMPLATES / "master-task-prompt.md",
        GEMINI_TEMPLATES / "master-task-prompt.md",
    )

    root_license = ROOT / "LICENSE"
    if root_license.exists():
        shutil.copy2(root_license, GEMINI_DIR / "LICENSE.md")

    if GEMINI_ZIP.exists():
        GEMINI_ZIP.unlink()

    included: list[tuple[str, int]] = []
    with zipfile.ZipFile(GEMINI_ZIP, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for file_path in sorted(GEMINI_DIR.rglob("*")):
            if not file_path.is_file() or file_path.name == ".DS_Store":
                continue
            rel = str(file_path.relative_to(GEMINI_DIR)).replace("\\", "/")
            zf.write(file_path, arcname=rel)
            included.append((rel, file_path.stat().st_size))

    print(f"Built {GEMINI_ZIP.relative_to(ROOT)} successfully: {len(included)} files ({GEMINI_ZIP.stat().st_size // 1024} KB)")
    for rel, sz in included:
        print(f"  - {rel:56s} ({sz/1024:5.1f} KB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
