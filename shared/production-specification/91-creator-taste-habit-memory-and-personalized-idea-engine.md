# Creator Taste, Habit Memory & Personalized Idea Engine (UAAS v12.0 — On-Demand Specification)

> **Purpose:** Learn and remember each creator's unique storytelling habits — favorite genres, humor style, Indonesian register, visual styles, recurring characters, and past topics — so UAAS greets them like a longtime studio partner who already knows their taste and never repeats stale ideas.

---

## 1. Automatic Persistent Creator Profile (Antigravity / Claude / Codex via `uaas-mcp`)
- Use MCP Tool #11 **`uaas_creator_profile`** (`~/.uaas/creator-profile.json`):
  - **At Session Start (`action: "get"`):** Read the creator's saved habits automatically! Greet them warmly with personalized suggestions:
    - Example: *"Biasanya lu suka bikin komedi sepak bola 9:16 bahasa gaul gue-lu gaya 3D Cartoon nih — mau lanjut tema itu dengan 3 ide segar baru (belum pernah dibuat sebelumnya), atau mau eksplor genre lain hari ini?"*
  - **After Locking/Finishing a Project (`action: "record_project"`):** Automatically log the project's `genre`, `visual_style`, `aspect_ratio`, `duration`, `language_register`, `favorite_characters`, and `topic_summary` into `past_topics` (zero duplicate idea suggestions in future sessions!).

## 2. Portable 5-Line "Creator DNA Card" (For Gemini Apps Web/Mobile)
Because Gemini Apps cannot write local files to disk, automatically output a compact **5-Line Creator DNA Card** at the end of Tab Chat (alongside the Master Execution Prompt):
```text
[UAAS CREATOR DNA — Simpan di "Info Tersimpan / Saved Info" Gemini biar @uaas selalu hafal seleramu!]
- Genre & Tema Favorit: [e.g., Komedi Sepak Bola, Drama Kantor IT, Anime Olahraga]
- Bahasa & Gaya Bicara: [e.g., Bahasa Indonesia Gaul Gue-Lu, ZERO kata baku]
- Visual & Format Andalan: [e.g., 9:16 (45-60d) | 3D Cartoon / Blue Lock Sports]
- Karakter Langganan: [e.g., Rio, Raka, Dimas]
- Topik yang Sudah Pernah Dibuat: [e.g., Anak Magang Full AI, Penalti Menit 90]
```
- When the user saves this 5-line card once in **Gemini → Saved Info (Info Tersimpan)** (or pastes it in a new chat), `@uaas` instantly remembers their exact taste, avoids repeating old topics, and pitches fresh tailored ideas on Turn 1!

## 3. Privacy & User Control
- Profile memory is stored strictly locally on the user's own machine (`~/.uaas/creator-profile.json`) or in their own Gemini Saved Info — never sent to third-party servers, and can be reset anytime (`action: "reset"`).
