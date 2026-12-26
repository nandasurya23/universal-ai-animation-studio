# Contributing to Universal AI Animation Studio (UAAS)

Thank you for contributing to **Universal AI Animation Studio (UAAS)**.

---

## Core Contribution Principles

1. **Preserve Universality:** Never introduce genre, audience, language, style, or platform bias (e.g., do not assume projects are for YouTube, kids, education, or IT).
2. **Single Source of Truth:** Edit studio rules in `shared/production-specification/` and templates in `shared/templates/` first, then synchronize changes to `dist/gemini/uaas/references/` and `dist/gemini/uaas/templates/`.
3. **Keep Gemini Edition Script-Free:** Never place executable scripts (`.py`, `.sh`, `.js`, `.ts`, binaries) or Antigravity-only dependencies inside `dist/gemini/uaas/`.
4. **Preserve Tool Honesty:** Never add instructions that allow fabricating file paths, links, or unverified render claims.
5. **Preserve Aspect Ratio Rules:**
   - `16:9` Main Video → Main Video MP4 + 1 recomposed `9:16` teaser (no naive crop).
   - `9:16` Main Video → Main Video MP4 only (no extra teaser).
   - `1:1` / Custom → Main Video MP4 in requested ratio (extra promo optional).

---

## Development Workflow

1. Fork the repository and create a descriptive feature branch.
2. Make your edits in `shared/`, `.agents/skills/`, `dist/gemini/`, and/or `docs/`.
3. Sync `shared/` updates into `dist/gemini/uaas/`:
   ```bash
   cp shared/production-specification/*.md dist/gemini/uaas/references/
   cp shared/templates/*.md dist/gemini/uaas/templates/
   ```
4. Run the validation suite and ensure zero errors:
   ```bash
   python3 validation/validate_uaas.py
   ```
5. Update `CHANGELOG.md` and submit a pull request describing your changes and validation output.
