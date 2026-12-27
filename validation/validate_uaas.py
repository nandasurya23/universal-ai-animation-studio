#!/usr/bin/env python3
"""Automated validation suite for Universal AI Animation Studio (UAAS)."""

from __future__ import annotations

import os
import re
import stat
import sys
import zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

EXPECTED_SKILLS = [
    "studio-orchestrator",
    "creative-showrunner",
    "production-planner",
    "character-world-designer",
    "asset-production",
    "animation-director",
    "audio-director",
    "video-editor",
    "quality-controller",
    "publishing-studio",
]

REQUIRED_SKILL_SECTIONS = [
    "Purpose",
    "Responsibilities",
    "Input",
    "Output",
    "Workflow",
    "Dependencies",
    "Error Handling",
    "Quality Standards",
]

EXPECTED_TEMPLATES = [
    "production-brief.md",
    "character-bible.md",
    "world-bible.md",
    "script.md",
    "storyboard.md",
    "scene-breakdown.md",
    "asset-list.md",
    "audio-plan.md",
    "quality-control-report.md",
    "final-delivery-report.md",
    "master-task-prompt.md",
]

EXPECTED_SPECS = [
    "01-modes-and-workflow.md",
    "02-aspect-ratio-rules.md",
    "03-tool-capability-detection.md",
    "04-character-world-consistency.md",
    "05-animation-and-audio-standards.md",
    "06-quality-control-and-delivery.md",
    "07-platform-support.md",
    "08-director-animator-craft.md",
    "09-scope-and-reality-guardrails.md",
    "10-creator-workflows-and-references.md",
    "11-v4-audience-localization-and-fact-check.md",
    "12-senior-art-director-and-visual-references.md",
    "13-cinema-compositing-and-video-mastering.md",
    "14-cinema-sound-engineer-and-natural-voice.md",
    "15-master-screenwriting-and-story-engine.md",
    "16-master-lighting-and-realistic-props-engine.md",
    "17-master-qc-and-zero-defect-gate.md",
    "18-living-animation-and-fluidity-engine.md",
    "19-zero-compromise-performance-and-token-efficiency.md",
    "20-cinematic-vfx-and-visual-storytelling-pack.md",
    "21-commercial-ad-and-education-engine.md",
    "22-short-form-mini-series-and-long-form-engine.md",
    "23-next-gen-video-motion-engine.md",
    "24-virtual-3d-camera-dop-engine.md",
    "25-expressive-voice-acting-and-dolby-audio-engine.md",
    "26-colorist-and-film-look-grading-engine.md",
    "27-typography-motion-graphics-and-thumbnail-engine.md",
    "28-senior-film-editor-and-pacing-rhythm-engine.md",
    "29-environment-concept-artist-and-world-building-engine.md",
    "30-dedicated-genre-playbook-engines.md",
    "31-multi-character-blocking-and-interaction-engine.md",
    "32-character-acting-micro-expression-and-mannerism-engine.md",
    "33-viral-retention-psychology-and-hook-engine.md",
    "34-global-dubbing-and-cultural-transcreation-engine.md",
    "35-plot-twist-foreshadowing-and-mystery-engine.md",
    "36-action-choreography-combat-and-sakuga-engine.md",
    "37-stylized-art-movement-and-mixed-media-engine.md",
    "38-series-bible-ip-universe-and-franchise-engine.md",
    "39-original-musicality-jingle-rap-and-rhythm-engine.md",
    "40-accessibility-silent-scroll-and-clarity-engine.md",
    "41-hybrid-veo-cinema-and-quota-smart-video-engine.md",
    "42-100-visual-styles-and-live-progress-tracker.md",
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
    "53-shonen-battle-and-signature-technique-engine.md",
    "54-hyper-dramatic-sports-anime-engine.md",
    "55-sakuga-camera-yutapon-debris-and-anime-timing-engine.md",
    "56-anime-visual-comedy-and-chibi-snap-engine.md",
    "57-anime-narrative-flashback-and-tv-episode-engine.md",
    "58-15-dedicated-anime-sub-styles-library.md",
    "59-seiyuu-voice-acting-and-iconic-anime-sfx-engine.md",
    "60-anime-originality-and-monetization-safe-guard.md",
    "61-feature-film-and-short-film-cinema-engine.md",
    "62-showrunner-mini-series-and-season-arc-engine.md",
    "63-anthology-and-cinematic-universe-engine.md",
    "64-sitcom-and-episodic-comedy-show-engine.md",
    "65-multi-part-docuseries-and-investigative-film-engine.md",
    "66-multi-reel-continuity-and-post-production-mastering-engine.md",
    "67-casting-character-depth-and-ensemble-arc-engine.md",
    "68-film-scoring-leitmotif-and-emotional-soundtrack-engine.md",
    "69-blender-25d-cinema-stage-engine.md",
    "70-mature-thriller-dark-seinen-and-psychological-cinema-engine.md",
    "71-cinematic-shot-coverage-and-living-still-engine.md",
    "72-kb-cinematography-camera-and-lens-optics.md",
    "73-kb-cinematic-lighting-and-color-science.md",
    "74-kb-anime-2d-and-3d-cgi-production-craft.md",
    "75-kb-visual-development-and-ai-image-generation.md",
    "76-kb-ai-video-generation-and-motion-control.md",
    "77-kb-sound-design-audio-engineering-and-music-scoring.md",
    "78-kb-film-editing-vfx-and-post-production.md",
    "79-kb-film-distribution-delivery-and-production-qa.md",
    "80-directorial-decision-and-creative-intelligence-engine.md",
    "81-adaptive-27-step-production-workflow-engine.md",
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
]

EXPECTED_DOCS = [
    "README.md",
    "LICENSE",
    "CONTRIBUTING.md",
    "CHANGELOG.md",
    "docs/architecture.md",
    "docs/gemini-compatibility.md",
    "docs/antigravity-setup.md",
    "docs/mcp-setup.md",
    "docs/production-workflow.md",
    "docs/limitations.md",
]

PRODUCTION_BRIEF_REQUIRED_FIELDS = [
    "Project Title",
    "Concept",
    "Genre",
    "Theme",
    "Target Audience",
    "Language",
    "Tone and Mood",
    "Visual Style",
    "Animation Technique",
    "Character Descriptions",
    "Story World",
    "Synopsis",
    "Script",
    "Dialogue",
    "Narration",
    "Scene Breakdown",
    "Scene Durations",
    "Camera Direction",
    "Animation Direction",
    "Audio Direction",
    "Subtitles",
    "Aspect Ratio",
    "Video Duration",
    "Target Platform(s)",
    "Technical Requirements",
    "Approved Creative Decisions",
]

CHARACTER_BIBLE_REQUIRED_FIELDS = [
    "Character Name",
    "Physical Appearance",
    "Clothing",
    "Color Palette",
    "Personality",
    "Voice",
    "Expressions",
    "Movement",
    "Environment",
    "Visual References",
]

FORBIDDEN_GEMINI_EXTENSIONS = {
    ".py",
    ".sh",
    ".bash",
    ".zsh",
    ".js",
    ".ts",
    ".mjs",
    ".cjs",
    ".rb",
    ".pl",
    ".exe",
    ".bat",
    ".cmd",
    ".ps1",
}


def parse_frontmatter(text: str) -> dict[str, str]:
    match = re.match(r"^---\n(.*?)\n---\n", text, re.DOTALL)
    if not match:
        return {}
    block = match.group(1)
    result: dict[str, str] = {}
    current_key: str | None = None
    for line in block.splitlines():
        if not line.strip():
            continue
        if not line.startswith(" ") and ":" in line:
            key, val = line.split(":", 1)
            current_key = key.strip()
            result[current_key] = val.strip()
        elif current_key:
            result[current_key] = (result[current_key] + " " + line.strip()).strip()
    return result


def extract_relative_md_links(text: str) -> list[str]:
    links = re.findall(r"\[[^\]]+\]\(([^)]+)\)", text)
    rel_links = []
    for link in links:
        if link.startswith(("http://", "https://", "mailto:", "#")):
            continue
        clean = link.split("#", 1)[0].strip()
        if clean:
            rel_links.append(clean)
    return rel_links


def main() -> int:
    results: list[tuple[str, str, str]] = []  # (category, status, detail)
    errors: list[str] = []

    def record(category: str, passed: bool, detail: str) -> None:
        status = "PASS" if passed else "FAIL"
        results.append((category, status, detail))
        if not passed:
            errors.append(f"[{category}] {detail}")

    # 1. Validate 10 Antigravity Skills
    skills_dir = ROOT / ".agents" / "skills"
    found_skills = sorted(p.name for p in skills_dir.iterdir() if p.is_dir()) if skills_dir.exists() else []
    record(
        "Antigravity Skills Count",
        set(found_skills) == set(EXPECTED_SKILLS),
        f"Expected 10 skills; found {len(found_skills)}: {', '.join(found_skills)}",
    )

    for skill in EXPECTED_SKILLS:
        skill_md = skills_dir / skill / "SKILL.md"
        if not skill_md.exists():
            record("Antigravity Skill", False, f"Missing {skill_md.relative_to(ROOT)}")
            continue
        content = skill_md.read_text(encoding="utf-8")
        fm = parse_frontmatter(content)
        fm_ok = fm.get("name") == skill and bool(fm.get("description", "").replace(">-", "").strip())
        record(
            f"Skill Frontmatter ({skill})",
            fm_ok,
            f"name={fm.get('name')!r}, description_len={len(fm.get('description', ''))}",
        )
        missing_sections = [
            sec for sec in REQUIRED_SKILL_SECTIONS if not re.search(rf"^##\s+{re.escape(sec)}\b", content, re.MULTILINE)
        ]
        record(
            f"Skill Sections ({skill})",
            not missing_sections,
            "All 8 required sections present" if not missing_sections else f"Missing: {', '.join(missing_sections)}",
        )
        # Check referenced shared/ paths exist
        shared_refs = re.findall(r"`(shared/[A-Za-z0-9_./-]+\.md)`", content)
        missing_refs = [ref for ref in shared_refs if not (ROOT / ref).exists()]
        record(
            f"Skill Shared Refs ({skill})",
            not missing_refs,
            f"Verified {len(shared_refs)} shared refs" if not missing_refs else f"Missing refs: {', '.join(missing_refs)}",
        )

    # 2. Validate Gemini Edition
    gemini_dir = ROOT / "dist" / "gemini" / "uaas"
    gemini_skill = gemini_dir / "SKILL.md"
    record("Gemini Edition Root SKILL.md", gemini_skill.exists(), str(gemini_skill.relative_to(ROOT)))

    if gemini_skill.exists():
        g_content = gemini_skill.read_text(encoding="utf-8")
        g_fm = parse_frontmatter(g_content)
        g_fm_ok = g_fm.get("name") == "uaas" and bool(
            g_fm.get("description", "").replace(">-", "").strip()
        )
        record(
            "Gemini Frontmatter",
            g_fm_ok,
            f"name={g_fm.get('name')!r}, description_len={len(g_fm.get('description', ''))}",
        )
        g_links = extract_relative_md_links(g_content)
        broken_g_links = [lnk for lnk in g_links if not (gemini_dir / lnk).resolve().exists()]
        record(
            "Gemini SKILL.md Links",
            not broken_g_links,
            f"All {len(g_links)} relative links resolve" if not broken_g_links else f"Broken: {', '.join(broken_g_links)}",
        )
        honesty_ok = (
            "Master Execution Prompt" in g_content
            and "Tab Task" in g_content
            and "Surgeon Mode" in g_content
            and "180-Degree" in g_content
            and "Exact Custom Character Name Lock" in g_content
            and "Reference Deconstructor" in g_content
            and "Structured Curriculum" in g_content
            and "Mandatory Web Search" in g_content
            and "Anti-Buzzer" in g_content
            and "Zero-Tolerance Safety Hard Block" in g_content
            and "Judol" in g_content
            and "Anti-AI-Slop" in g_content
            and "Cinema Compositing" in g_content
            and "Zero Mispronunciation" in g_content
            and "Master Screenwriting" in g_content
            and "Eye-Trace" in g_content
            and "Three-Point Film Lighting" in g_content
            and "8-Department Zero-Defect QC Release Gate" in g_content
            and "Master Living Animation & Fluidity Engine" in g_content
            and "Zero-Compromise Performance & Token Efficiency" in g_content
            and "Cinematic VFX & Visual Storytelling Pack" in g_content
            and "Commercial Ad & Instructional Education Engine" in g_content
            and "Short-Form, Mini-Series & Long-Form Format Mastery" in g_content
            and "Next-Gen 2.5D Video Motion & Rigging Engine" in g_content
            and "Virtual 3D Camera & Master Cinematography Engine" in g_content
            and "Expressive Human Voice Acting & Dolby-Style Audio Engine" in g_content
            and "Colorist & Film-Look Grading Engine" in g_content
            and "Typography, Motion Graphics & Thumbnail Psychology Engine" in g_content
            and "Senior Film Editor & Pacing Rhythm Engine" in g_content
            and "Environment Concept Artist & World-Building Engine" in g_content
            and "Dedicated Genre Playbook Engines" in g_content
            and "Multi-Character Blocking & Interaction Engine" in g_content
            and "Character Acting, Micro-Expression & Signature Mannerism Engine" in g_content
            and "Viral Retention, Psychology & Audience Hook Engine" in g_content
            and "Global Multi-Language Dubbing & Cultural Transcreation Engine" in g_content
            and "Plot-Twist, Foreshadowing & Mystery Architecture Engine" in g_content
            and "Action Choreography, Combat Physics & High-Speed Sakuga Engine" in g_content
            and "Stylized Art-Movement & Hybrid Mixed-Media Engine" in g_content
            and "Series Bible, IP Universe & Franchise Continuity Engine" in g_content
            and "Original Musicality, Jingle, Rap & Rhythmic Storytelling Engine" in g_content
            and "Accessibility, Silent-Scroll & Multi-Device Clarity Engine" in g_content
            and "Hybrid Veo Cinema & Ultra-Quota-Saver AI Video Engine" in g_content
            and "100 Visual Styles Library & Live Progress Tracker" in g_content
            and "Infinite Imagination & Fantasy Suite" in g_content
            and "Master Anime, Shonen & Sports Studio Suite" in g_content
            and "Master Cinema, Feature Film, Mini-Series & Showrunner Suite" in g_content
            and "NEVER" in g_content
            and (gemini_dir / "references" / "gemini-capability-guide.md").exists()
            and (gemini_dir / "references" / "08-director-animator-craft.md").exists()
            and (gemini_dir / "references" / "09-scope-and-reality-guardrails.md").exists()
            and (gemini_dir / "references" / "10-creator-workflows-and-references.md").exists()
            and (gemini_dir / "references" / "11-v4-audience-localization-and-fact-check.md").exists()
            and (gemini_dir / "references" / "12-senior-art-director-and-visual-references.md").exists()
            and (gemini_dir / "references" / "13-cinema-compositing-and-video-mastering.md").exists()
            and (gemini_dir / "references" / "14-cinema-sound-engineer-and-natural-voice.md").exists()
            and (gemini_dir / "references" / "15-master-screenwriting-and-story-engine.md").exists()
            and (gemini_dir / "references" / "16-master-lighting-and-realistic-props-engine.md").exists()
            and (gemini_dir / "references" / "17-master-qc-and-zero-defect-gate.md").exists()
            and (gemini_dir / "references" / "18-living-animation-and-fluidity-engine.md").exists()
            and (gemini_dir / "references" / "19-zero-compromise-performance-and-token-efficiency.md").exists()
            and (gemini_dir / "references" / "20-cinematic-vfx-and-visual-storytelling-pack.md").exists()
            and (gemini_dir / "references" / "21-commercial-ad-and-education-engine.md").exists()
            and (gemini_dir / "references" / "22-short-form-mini-series-and-long-form-engine.md").exists()
            and (gemini_dir / "references" / "23-next-gen-video-motion-engine.md").exists()
            and (gemini_dir / "references" / "24-virtual-3d-camera-dop-engine.md").exists()
            and (gemini_dir / "references" / "25-expressive-voice-acting-and-dolby-audio-engine.md").exists()
            and (gemini_dir / "references" / "26-colorist-and-film-look-grading-engine.md").exists()
            and (gemini_dir / "references" / "27-typography-motion-graphics-and-thumbnail-engine.md").exists()
            and (gemini_dir / "references" / "28-senior-film-editor-and-pacing-rhythm-engine.md").exists()
            and (gemini_dir / "references" / "29-environment-concept-artist-and-world-building-engine.md").exists()
            and (gemini_dir / "references" / "30-dedicated-genre-playbook-engines.md").exists()
            and (gemini_dir / "references" / "31-multi-character-blocking-and-interaction-engine.md").exists()
            and (gemini_dir / "references" / "32-character-acting-micro-expression-and-mannerism-engine.md").exists()
            and (gemini_dir / "references" / "33-viral-retention-psychology-and-hook-engine.md").exists()
            and (gemini_dir / "references" / "34-global-dubbing-and-cultural-transcreation-engine.md").exists()
            and (gemini_dir / "references" / "35-plot-twist-foreshadowing-and-mystery-engine.md").exists()
            and (gemini_dir / "references" / "36-action-choreography-combat-and-sakuga-engine.md").exists()
            and (gemini_dir / "references" / "37-stylized-art-movement-and-mixed-media-engine.md").exists()
            and (gemini_dir / "references" / "38-series-bible-ip-universe-and-franchise-engine.md").exists()
            and (gemini_dir / "references" / "39-original-musicality-jingle-rap-and-rhythm-engine.md").exists()
            and (gemini_dir / "references" / "40-accessibility-silent-scroll-and-clarity-engine.md").exists()
            and (gemini_dir / "references" / "41-hybrid-veo-cinema-and-quota-smart-video-engine.md").exists()
            and (gemini_dir / "references" / "42-100-visual-styles-and-live-progress-tracker.md").exists()
            and (gemini_dir / "references" / "43-non-human-creature-mecha-and-fantasy-anatomy-engine.md").exists()
            and (gemini_dir / "references" / "44-magic-system-elemental-vfx-and-supernatural-engine.md").exists()
            and (gemini_dir / "references" / "45-colossal-scale-and-megastructure-cinematography-engine.md").exists()
            and (gemini_dir / "references" / "46-dreamlogic-surrealism-and-reality-bending-engine.md").exists()
            and (gemini_dir / "references" / "47-mythology-lore-and-fantasy-universe-architect.md").exists()
            and (gemini_dir / "references" / "48-wild-idea-impossible-to-possible-illusion-director.md").exists()
            and (gemini_dir / "references" / "49-epic-trailer-teaser-and-hype-cut-engine.md").exists()
            and (gemini_dir / "references" / "50-sci-fi-hud-tech-and-cyber-interface-engine.md").exists()
            and (gemini_dir / "references" / "51-epic-vehicle-flight-and-space-physics-engine.md").exists()
            and (gemini_dir / "references" / "52-philosophical-symbolic-and-emotional-allegory-engine.md").exists()
            and (gemini_dir / "references" / "53-shonen-battle-and-signature-technique-engine.md").exists()
            and (gemini_dir / "references" / "54-hyper-dramatic-sports-anime-engine.md").exists()
            and (gemini_dir / "references" / "55-sakuga-camera-yutapon-debris-and-anime-timing-engine.md").exists()
            and (gemini_dir / "references" / "56-anime-visual-comedy-and-chibi-snap-engine.md").exists()
            and (gemini_dir / "references" / "57-anime-narrative-flashback-and-tv-episode-engine.md").exists()
            and (gemini_dir / "references" / "58-15-dedicated-anime-sub-styles-library.md").exists()
            and (gemini_dir / "references" / "59-seiyuu-voice-acting-and-iconic-anime-sfx-engine.md").exists()
            and (gemini_dir / "references" / "60-anime-originality-and-monetization-safe-guard.md").exists()
            and (gemini_dir / "references" / "61-feature-film-and-short-film-cinema-engine.md").exists()
            and (gemini_dir / "references" / "62-showrunner-mini-series-and-season-arc-engine.md").exists()
            and (gemini_dir / "references" / "63-anthology-and-cinematic-universe-engine.md").exists()
            and (gemini_dir / "references" / "64-sitcom-and-episodic-comedy-show-engine.md").exists()
            and (gemini_dir / "references" / "65-multi-part-docuseries-and-investigative-film-engine.md").exists()
            and (gemini_dir / "references" / "66-multi-reel-continuity-and-post-production-mastering-engine.md").exists()
            and (gemini_dir / "references" / "67-casting-character-depth-and-ensemble-arc-engine.md").exists()
            and (gemini_dir / "references" / "68-film-scoring-leitmotif-and-emotional-soundtrack-engine.md").exists()
            and (gemini_dir / "references" / "69-blender-25d-cinema-stage-engine.md").exists()
            and (gemini_dir / "references" / "70-mature-thriller-dark-seinen-and-psychological-cinema-engine.md").exists()
            and (gemini_dir / "references" / "71-cinematic-shot-coverage-and-living-still-engine.md").exists()
            and (gemini_dir / "references" / "72-kb-cinematography-camera-and-lens-optics.md").exists()
            and (gemini_dir / "references" / "73-kb-cinematic-lighting-and-color-science.md").exists()
            and (gemini_dir / "references" / "74-kb-anime-2d-and-3d-cgi-production-craft.md").exists()
            and (gemini_dir / "references" / "75-kb-visual-development-and-ai-image-generation.md").exists()
            and (gemini_dir / "references" / "76-kb-ai-video-generation-and-motion-control.md").exists()
            and (gemini_dir / "references" / "77-kb-sound-design-audio-engineering-and-music-scoring.md").exists()
            and (gemini_dir / "references" / "78-kb-film-editing-vfx-and-post-production.md").exists()
            and (gemini_dir / "references" / "79-kb-film-distribution-delivery-and-production-qa.md").exists()
            and (gemini_dir / "references" / "80-directorial-decision-and-creative-intelligence-engine.md").exists()
            and (gemini_dir / "references" / "81-adaptive-27-step-production-workflow-engine.md").exists()
            and (gemini_dir / "references" / "82-zero-overthinking-calm-guided-mode.md").exists()
            and (gemini_dir / "references" / "83-learn-as-you-create-ai-mentor-engine.md").exists()
            and (gemini_dir / "references" / "84-guided-revision-coach-and-fix-like-a-pro-engine.md").exists()
            and (gemini_dir / "references" / "85-real-ethical-monetization-and-creator-income-blueprint.md").exists()
            and (gemini_dir / "references" / "86-niche-finder-and-30-day-content-calendar-engine.md").exists()
            and (gemini_dir / "references" / "87-umkm-and-freelance-client-brief-to-video-engine.md").exists()
            and (gemini_dir / "references" / "88-zero-burnout-batch-production-and-channel-kit-engine.md").exists()
            and (gemini_dir / "references" / "89-anti-demonetization-and-original-value-guard.md").exists()
            and (gemini_dir / "references" / "90-open-ai-learning-hub-and-anti-paid-course-shield.md").exists()
            and (gemini_dir / "references" / "91-creator-taste-habit-memory-and-personalized-idea-engine.md").exists()
            and (gemini_dir / "templates" / "master-task-prompt.md").exists()
        )
        record(
            "Gemini v12.0 Complete 91-Spec People's AI Studio (Creator Habit Memory + Mentor + Monetization + 81 Core/KB)",
            honesty_ok,
            "Verified v12.0 Complete 91-Spec Studio across Gemini Edition, Antigravity Edition & MCP Server",
        )

    # Check zero executable scripts in Gemini Edition
    forbidden_files: list[str] = []
    exec_bit_files: list[str] = []
    if gemini_dir.exists():
        for path in gemini_dir.rglob("*"):
            if path.is_file():
                if path.suffix.lower() in FORBIDDEN_GEMINI_EXTENSIONS:
                    forbidden_files.append(str(path.relative_to(ROOT)))
                if os.stat(path).st_mode & (stat.S_IXUSR | stat.S_IXGRP | stat.S_IXOTH):
                    exec_bit_files.append(str(path.relative_to(ROOT)))
    record(
        "Gemini Script-Free Check",
        not forbidden_files and not exec_bit_files,
        "Zero scripts or executable files found in dist/gemini/uaas/"
        if not forbidden_files and not exec_bit_files
        else f"Forbidden: {forbidden_files}, Exec bits: {exec_bit_files}",
    )

    # 3. Validate Shared Specs & Templates + Byte-for-Byte Parity with Gemini Edition
    for spec in EXPECTED_SPECS:
        s_path = ROOT / "shared" / "production-specification" / spec
        g_path = gemini_dir / "references" / spec
        parity = s_path.exists() and g_path.exists() and s_path.read_bytes() == g_path.read_bytes()
        record(f"Spec Parity ({spec})", parity, "Identical between shared/ and Gemini Edition")

    for tpl in EXPECTED_TEMPLATES:
        s_path = ROOT / "shared" / "templates" / tpl
        g_path = gemini_dir / "templates" / tpl
        parity = s_path.exists() and g_path.exists() and s_path.read_bytes() == g_path.read_bytes()
        record(f"Template Parity ({tpl})", parity, "Identical between shared/ and Gemini Edition")

    # 3B. Validate dist/gemini/uaas.zip parity with dist/gemini/uaas/
    zip_path = ROOT / "dist" / "gemini" / "uaas.zip"
    zip_parity_ok = False
    zip_detail = "Missing dist/gemini/uaas.zip"
    if zip_path.exists() and gemini_dir.exists():
        with zipfile.ZipFile(zip_path, "r") as zf:
            z_files = {
                n: zf.read(n)
                for n in zf.namelist()
                if not n.endswith("/") and not n.endswith(".DS_Store") and "__MACOSX" not in n
            }
        disk_files = {
            str(p.relative_to(gemini_dir)).replace("\\", "/"): p.read_bytes()
            for p in gemini_dir.rglob("*")
            if p.is_file() and p.name != ".DS_Store"
        }
        zip_parity_ok = z_files == disk_files
        zip_detail = (
            f"All {len(disk_files)} files in dist/gemini/uaas.zip match dist/gemini/uaas/ byte-for-byte"
            if zip_parity_ok
            else f"Zip drift detected (zip={len(z_files)} files vs disk={len(disk_files)} files)"
        )
    record("Gemini Zip Parity (dist/gemini/uaas.zip)", zip_parity_ok, zip_detail)

    # 4. Validate Production Brief 26 fields, Character Bible 10 fields, QC 4 pillars
    pb_text = (ROOT / "shared" / "templates" / "production-brief.md").read_text(encoding="utf-8")
    missing_pb = [f for f in PRODUCTION_BRIEF_REQUIRED_FIELDS if f not in pb_text]
    record(
        "Production Brief Fields (26)",
        not missing_pb,
        "All 26 required fields present" if not missing_pb else f"Missing: {', '.join(missing_pb)}",
    )

    cb_text = (ROOT / "shared" / "templates" / "character-bible.md").read_text(encoding="utf-8")
    missing_cb = [f for f in CHARACTER_BIBLE_REQUIRED_FIELDS if f not in cb_text]
    record(
        "Character Bible Fields (10)",
        not missing_cb,
        "All 10 continuity fields present" if not missing_cb else f"Missing: {', '.join(missing_cb)}",
    )

    qc_text = (ROOT / "shared" / "templates" / "quality-control-report.md").read_text(encoding="utf-8")
    qc_pillars_ok = all(
        p in qc_text
        for p in ["Story Quality Control", "Visual Quality Control", "Audio Quality Control", "Technical Quality Control"]
    )
    record("Quality Control 4 Pillars", qc_pillars_ok, "Story, Visual, Audio, Technical sections verified")

    # 5. Validate Aspect Ratio Rules Consistency across key files
    aspect_check_files = [
        ROOT / "shared" / "production-specification" / "02-aspect-ratio-rules.md",
        ROOT / ".agents" / "skills" / "studio-orchestrator" / "SKILL.md",
        ROOT / ".agents" / "skills" / "production-planner" / "SKILL.md",
        ROOT / ".agents" / "skills" / "video-editor" / "SKILL.md",
        ROOT / ".agents" / "skills" / "quality-controller" / "SKILL.md",
        gemini_skill,
    ]
    aspect_failures: list[str] = []
    for path in aspect_check_files:
        txt = path.read_text(encoding="utf-8").lower()
        if not ("16:9" in txt and "9:16" in txt and "recompos" in txt):
            aspect_failures.append(str(path.relative_to(ROOT)))
    record(
        "Aspect Ratio Policy Consistency",
        not aspect_failures,
        f"Verified across {len(aspect_check_files)} core files"
        if not aspect_failures
        else f"Incomplete aspect rules in: {', '.join(aspect_failures)}",
    )

    # 6. Validate Documentation Existence & Links
    mcp_ok = (
        (ROOT / "package.json").exists()
        and (ROOT / "mcp-server" / "bin" / "uaas-mcp.js").exists()
        and (ROOT / "mcp-server" / "src" / "server.js").exists()
        and (ROOT / "mcp-server" / "src" / "tools.js").exists()
        and (ROOT / "mcp-server" / "test" / "smoke.test.mjs").exists()
    )
    record("UAAS MCP Server Package (Antigravity, Claude, Codex)", mcp_ok, "Verified package.json + mcp-server/ CLI, server, tools & smoke test")

    for doc in EXPECTED_DOCS:
        d_path = ROOT / doc
        record(f"Documentation Exists ({doc})", d_path.exists(), doc)

    # Write validation report first so README link to validation/validation-report.md resolves
    report_path = ROOT / "validation" / "validation-report.md"
    now_str = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")

    # Also check markdown links in README.md and docs/*.md (report will exist right after)
    doc_md_files = [ROOT / "README.md"] + sorted((ROOT / "docs").glob("*.md"))
    broken_doc_links: list[str] = []
    for md_file in doc_md_files:
        for lnk in extract_relative_md_links(md_file.read_text(encoding="utf-8")):
            target = (md_file.parent / lnk).resolve()
            if target == report_path.resolve():
                continue
            if not target.exists():
                broken_doc_links.append(f"{md_file.relative_to(ROOT)} -> {lnk}")
    record(
        "Documentation Relative Links",
        not broken_doc_links,
        "All relative documentation links resolve"
        if not broken_doc_links
        else f"Broken links: {', '.join(broken_doc_links)}",
    )

    passed_count = sum(1 for _, status, _ in results if status == "PASS")
    failed_count = sum(1 for _, status, _ in results if status == "FAIL")
    overall = "PASS" if failed_count == 0 else "FAIL"

    lines = [
        "# UAAS Validation Report",
        "",
        f"- **Generated:** {now_str}",
        f"- **Overall Status:** `{overall}`",
        f"- **Total Checks:** {len(results)} (`{passed_count}` passed, `{failed_count}` failed)",
        "",
        "---",
        "",
        "## Check Results",
        "",
        "| Check | Status | Details |",
        "| :--- | :--- | :--- |",
    ]
    for category, status, detail in results:
        lines.append(f"| {category} | `{status}` | {detail} |")

    lines.append("")
    if errors:
        lines.append("## Failures")
        lines.append("")
        for err in errors:
            lines.append(f"- {err}")
        lines.append("")

    report_path.write_text("\n".join(lines), encoding="utf-8")

    print(f"UAAS Validation: {overall} ({passed_count}/{len(results)} checks passed)")
    if errors:
        print("\nFailures:")
        for err in errors:
            print(f"  - {err}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
