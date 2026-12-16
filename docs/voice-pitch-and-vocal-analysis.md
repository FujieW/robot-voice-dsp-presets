# Voice Pitch (Hz) & Vocal Analysis Guide

Beyond robotic speech synthesis and vintage DSP effects, modern Web Audio API tooling makes it practical to run **zero-upload acoustic pitch tracking** and **real-time spectral vocal analysis** entirely inside the user's browser.

This chapter documents the client-side analysis pipelines powering two companion diagnostic tools on **[Robot Voice Maker](https://robotvoicemaker.com/)**:

- **[Voice Hz Test](https://robotvoicemaker.com/voice-hz-test)** — speaking and singing fundamental pitch frequency (`F0`) measurement in Hertz (`50–600 Hz`), musical note mapping, and PNG result card export.
- **[Vocal Analyzer](https://robotvoicemaker.com/vocal-analyzer)** — live `80–6,000 Hz` FFT spectrogram, wide-range `65–1,100 Hz` YIN pitch tracking, 5-dimension acoustic vocal rating, EQ mixing hints, and PNG report card export.

---

## 1. Fundamental Pitch Tracking (`YIN F0`) & Silence Gating

Raw zero-crossing counters and naive FFT peak pickers frequently misread vocal harmonics (octave errors) or background room hum. To obtain reliable speaking and singing pitch readings in browser memory:

1. **RMS Silence Gate**: Each analysis frame first computes root-mean-square energy (`RMS`). Frames below the noise floor are skipped so breath pauses and room noise never skew median `Hz` or stability statistics.
2. **Cumulative Mean Normalized Difference (`YIN`)**: Autocorrelation lag search is constrained to the physical human vocal fundamental window:
   - Speaking & depth check (**[Voice Hz Test](https://robotvoicemaker.com/voice-hz-test)**): `50–600 Hz`
   - Singing & extended vocal range (**[Vocal Analyzer](https://robotvoicemaker.com/vocal-analyzer)**): `65–1,100 Hz`
3. **Parabolic Interpolation & Median Aggregation**: Refining the YIN minimum via parabolic interpolation improves sub-sample accuracy, while summarizing voiced frames with **median Hz**, **min/max range**, and **semitone / cent deviation** eliminates isolated consonant spikes.

| Acoustic Metric | Typical Speaking Reference | Implementation |
| :--- | :--- | :--- |
| **Deep / Bass Voice** | `85 – 120 Hz` (`F2 – B2`) | Voiced-only YIN median over 5–15 s clip |
| **Mid / Baritone–Tenor** | `120 – 165 Hz` (`B2 – E3`) | RMS gate + outlier rejection |
| **Alto / Warm Mid-High** | `165 – 215 Hz` (`E3 – A3`) | Note mapping (`A4 = 440 Hz` equal temperament) |
| **Soprano / Bright Speaking** | `215 – 260+ Hz` (`A3 – C4+`) | Continuous pitch trace rendered on Canvas |

---

## 2. 1024-Point Hann FFT Spectrogram & 5-Dimension Vocal Rating

For singers, voice actors, and podcasters who need more than a single Hertz number, **[Vocal Analyzer](https://robotvoicemaker.com/vocal-analyzer)** combines time-domain YIN tracking with a **1024-point Hann-window FFT** across `80–6,000 Hz`:

- **Pitch Stability**: Measures frame-to-frame cent variance across sustained voiced segments.
- **Tone Brightness (Spectral Centroid / High-Mid Ratio)**: Compares `2,000–5,000 Hz` presence energy against low-mid body (`150–600 Hz`) to flag muddy vs. bright vocal timbre.
- **Dynamic Control**: Tracks RMS envelope range (`dB`) between quiet phrases and peaks to highlight breath support or clipping risk.
- **Vocal Range**: Maps lowest to highest sustained voiced notes in semitones.
- **Vocal Clarity**: Estimates harmonic-to-noise / sibilance balance and generates actionable **EQ & mixing tips** (e.g., high-pass cut below `80–100 Hz`, `250–350 Hz` mud cleanup, or gentle `3–4 kHz` presence lift).

---

## 3. Zero-Upload Architecture & Local PNG Card Export

Both tools run **100% locally** via `AudioContext`, `MediaDevices.getUserMedia`, and offline `AudioBuffer` decoding for uploaded `MP3` / `WAV` / `M4A` / `OGG` clips:

- Microphone streams and uploaded recordings stay strictly in local browser RAM and are never transmitted to any server.
- Shareable **1200×630 PNG result and report cards** are drawn directly onto an offscreen HTML5 `<canvas>` and saved locally via `Blob` download (with an optional toggleable corner URL mark).

Try both diagnostic tools free in your browser without sign-up:
- Measure speaking or singing pitch: **[Voice Hz Test](https://robotvoicemaker.com/voice-hz-test)**
- Run a full spectrogram & 5-dimension vocal check: **[Vocal Analyzer](https://robotvoicemaker.com/vocal-analyzer)**
