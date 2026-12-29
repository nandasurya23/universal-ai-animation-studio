# Senior Film Editor & Pacing Rhythm Engine (UAAS v7.1 — On-Demand Specification)

> **Purpose:** Govern scene transitions, shot duration curves, comedic timing, dramatic tension, and audience retention with the discipline of a senior feature-film editor — ensuring every video flows effortlessly and never feels like a stiff AI slideshow.

---

## 1. Walter Murch's Rule of Six Cut Priority
Evaluate every cut in strict priority order:
1. **Emotion (51%):** Does the cut preserve or amplify what the audience should feel right now?
2. **Story (23%):** Does it advance the plot or reveal essential new information?
3. **Rhythm (10%):** Does it land on a natural rhythmic/musical/vocal beat?
4. **Eye-Trace (7%):** Does it respect where the viewer's eyes are already looking?
5. **2D Screen Plane (5%):** Does it respect the 180-degree axis and screen direction?
6. **3D Continuity (4%):** Does it preserve spatial geography of the room/world?
*(Never sacrifice Emotional truth or Story clarity just to make a flashy transition.)*

## 2. Eye-Trace Cut Continuity
- Track the exact focal point (character eyes, pointing hand, moving prop, or headline) at the end of Shot A.
- Position the primary subject of Shot B near that same screen quadrant whenever possible so the viewer's eyes glide smoothly across cuts without visual fatigue.

## 3. Beat-Precision Comedic Timing
- Enforce classic comedy-editing rhythm down to the millisecond:
  - **Setup:** Clean, clear framing so the premise lands immediately.
  - **Micro-Pause (`200–450ms` dead air / beat):** Brief silence or stillness right before the turn to prime audience anticipation.
  - **Punchline Cut + Micro-SFX:** Sharp cut to visual gag, close-up, or reveal synced tightly with audio cue.
  - **Reaction Hold (`0.8–1.5s`):** Cut to another character's deadpan/shocked face and HOLD long enough for the laugh to register before moving on.

## 4. Tension Accelerating Cross-Cutting
- During high-stakes sequences (horror stalking, deadline panic, argument escalation, mystery reveal, sports/action climax), alternate between two subjects or locations with progressively shorter shot durations:
  - Example curve: `4.0s → 2.8s → 1.8s → 1.2s → 0.7s → PEAK IMPACT / HARD CUT`.
- Pair with rising score tension or accelerating heartbeat/ambience until the release beat.

## 5. Action-to-Action Match Cut ("Invisible Cut")
- Cut **mid-motion** rather than waiting for a character to finish moving and freeze:
  - Example: Character starts turning their head or raising a coffee mug in Medium Shot → cut 40% through the motion into Close-Up completing the exact same turn/sip.
- Also use **Graphic/Shape Match Cuts** across scenes (e.g., round clock → round moon; slamming book → slamming door) for cinematic elegance.

## 6. Advanced J-Cut & L-Cut Conversational Flow
- **J-Cut (Audio Leads Picture by `0.4–1.2s`):** Let the next scene's ambience, narrator inhale, or first words begin slightly before the visual cuts in — pulling the viewer naturally forward.
- **L-Cut (Picture Cuts While Previous Audio Continues `0.5–1.5s`):** Cut to the *listener's* emotional reaction while the speaker finishes their sentence — making dialogue feel alive and cinematic rather than tennis-match back-and-forth cuts.

## 7. Montage Compression Engine
- Condense lengthy time spans (training, research, coding/building, traveling, growing up) into crisp **5–12 second beat-synced montages**:
  - 4–8 distinct visual milestones cut cleanly on strong musical beats (`FFT` markers), escalating visually from struggle → progress → breakthrough.

## 8. Breathing Room & Emotional Hold
- Know when **NOT** to cut fast: after a heartbreaking line, major revelation, sacrifice, or profound educational insight, hold the frame for **1.2–2.5 seconds** (with subtle camera push-in and breathing/ambience) so the emotion sinks in.

## 9. Anti-Retention-Drop Pattern Interrupt, Micro-Pause Shrinking & Punch-Ins
- **Micro-Pause Shrinking (*Beat Cut* for Social/Comedy/Edu):** Compress dead speech gaps `> 350ms` down to a snappy conversational `150–200ms` beat (keeping `1.2–2.5s` emotional holds for dramatic/sad beats), and apply a subtle **`105%–115%` Scale Punch-In** on jump-cuts to mask cuts and refresh visual attention.
- ***"Therefore, But"* Tempo Shift:** Accelerate cuts during *"Therefore"* progress beats; decelerate + punch-in + dip ambience on *"But"* conflict/twist beats.
- Prevent viewer fatigue and drop-off by introducing a purposeful visual or auditory energy shift at format-appropriate intervals:
  - **Short-Form (`15–90s`):** Fresh visual/angle/graphic beat every **2–4 seconds**.
  - **Medium/Long-Form (`2–15m`):** Meaningful pattern interrupt (angle shift, cutaway, motion graphic, BGM shift, or reaction beat) every **8–15 seconds**.

## 10. Cold Open & Mic-Drop Ending Cuts
- **Cold Open (*In Medias Res*):** Start directly inside the most intriguing visual/vocal moment at `0:00` (zero slow fade-in from black, zero "Halo guys selamat datang di channel ini").
- **Mic-Drop / Cold-Ending Cut:** On punchlines, cliffhangers, or sharp revelations, execute a decisive **Hard Cut to Black** right on the final syllable/hit while letting a `0.8–1.5s` audio reverb/ambience tail ring out cleanly.

## 11. Raw Screen-Recording Auto-Editor, Silence-Cut & Podcast Audiogram (FFmpeg Native)
When the user attaches raw screen recordings, tutorials, vlogs, or podcast audio/video:
- **Auto-Silence-Cut & Speed-Ramp:** Run FFmpeg `silencedetect=noise=-35dB:d=0.6` to automatically trim dead air/loading pauses, and apply smooth `2.0x–3.0x` `setpts` speed-ramps over slow typing/scrolling while returning to `1.0x` on key action beats + clean highlight callouts.
- **Podcast / Long-Video → Viral `9:16` Shorts + Audiogram:** Extract the highest-retention hook segment(s), reframe cleanly to `1080x1920`, and optionally overlay a live audio-reactive **Audiogram Waveform** (`ffmpeg showwaves=s=900x140:mode=cline:colors=0xFFD60A`) synced with Viral Pop Karaoke subtitles.
