# UAAS Animation and Audio Methods Specification

**Version:** 1.0.0

---

## 1. Supported Animation Techniques

Select the animation technique that best fits the project's creative vision, budget/time constraints, and verified tool capabilities:

| Technique | Best Suited For | Key Production Characteristics |
| :--- | :--- | :--- |
| **2D Animation** | Character stories, anime, cartoons, explainers, drama, comedy | Keyframes, in-betweens, cel/vector shading, expressive line art |
| **3D Animation** | Stylized features, sci-fi, product demos, architectural/world showcases | 3D models, rigging, camera choreography, PBR or stylized shaders |
| **Motion Graphics** | Brand videos, documentaries, data storytelling, ads, presentations | Typography, vector shapes, kinetic transitions, clean timing curves |
| **Stop Motion** | Tactile/handcrafted tales, claymation, paper/felt aesthetics | Stepped frame rate (12 fps feel), physical texture cues, miniature lighting |
| **Whiteboard Animation** | Educational breakdowns, process storytelling, concept pitches | Progressive stroke reveal, hand-drawn markers, clean high-contrast canvas |
| **Cutout Animation** | Satire, paper-craft aesthetics, fast-turnaround episodic series | Layered rigid/pivoted parts, collage textures, snappy pose-to-pose motion |
| **AI-Generated Video** | Rapid cinematic concepts, surreal visuals, atmospheric storytelling | Image-to-video / text-to-video shots anchored to locked reference frames |
| **Mixed Media** | Experimental films, documentaries, music videos, hybrid ads | Intentional blend of 2D, 3D, live-action/photos, typography, and collage |

---

## 2. Supported Audio Elements

Every project selects only the audio layers required by its Production Brief:

1. **Narration:** Voiceover guiding story, documentary, or informational flow.
2. **Dialogue:** Character-to-character spoken exchanges with distinct voice profiles.
3. **Voice Acting:** Emotional performance direction (pacing, pauses, breath, intensity, subtext).
4. **Music (BGM):** Original or licensed score supporting pacing, mood shifts, and emotional peaks.
5. **Sound Effects (SFX):** Spot effects tied to on-screen action, transitions, impacts, and UI cues.
6. **Ambient Sound:** Continuous environmental beds (room tone, wind, city hum, forest, sci-fi hull) maintaining spatial continuity.
7. **Subtitles / Captions:** Time-coded SRT/VTT files (and optional burned-in stylized captions) synchronized to speech in the target language(s).

---

## 3. Method Selection Protocol

1. Match the visual style and animation technique from the approved Production Brief.
2. Cross-check against the **Tool Capability Detection** report.
3. Choose the simplest, highest-reliability pipeline that achieves the target aesthetic:
   - If direct video/animation generation tools are available, anchor every shot with locked keyframe assets.
   - If programmatic motion graphics or slideshow-plus-motion assembly (e.g., FFmpeg + high-res keyframes + Ken Burns/transitions + layered audio) is the verified local capability, state the method transparently.
   - If high-end external rendering (e.g., Blender, After Effects, external AI video platforms) is required, produce shot-by-shot prompts, timing sheets, and audio/subtitle stems ready for immediate import.
4. Keep audio mixing balanced: speech clearly intelligible above music and ambience, smooth ducking during dialogue/narration, and consistent loudness across scenes.
