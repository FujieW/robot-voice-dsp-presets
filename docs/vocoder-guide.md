# 16-Band Channel Vocoder Guide

A **channel vocoder** turns spoken words into musical synthesizer chords by splitting both the **modulator** (voice) and a harmonic **carrier** (sawtooth, square pulse, or triad chords) into matched bandpass filter channels.

Test all 6 presets live with zero uploads in **[Vocoder Online](https://robotvoicemaker.com/vocoder-online)** (JSON source: `presets/vocoder-presets.json`).

---

## Signal Architecture

1. **Modulator Pre-Emphasis**: Applies a gentle `+6 dB` high-frequency lift so vocal formants remain distinct across upper bands.
2. **Log-Spaced Analysis & Synthesis Filter Bank (`140 Hz–6,200 Hz`)**: Runs 8, 12, or 16 cascaded 2nd-order biquad bandpass filters with full-wave rectification and fast exponential envelope following (`5 ms` attack / `26 ms` release).
3. **Polyphonic Synth Carrier**: Generates harmonic chords (`Minor`, `Major`, `Power 5th`, `Detuned Pad`, `Sawtooth`, `Square Pulse`) tuned to any pitch from `65 Hz` (`C2`) to `262 Hz` (`C4`).
4. **Consonant Clarity (Sibilance Blend)**: Reintroduces high-pass filtered consonants (`> 3.5 kHz`) so lyrics stay intelligible over thick synth chords.

---

## Preset Matrix (6 Presets)

| ID | Preset Name | Carrier | Pitch | Bands | Sibilance | Wet Mix | Best For |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `electro-chord` | Electro Chord | Minor Triad | `110 Hz (A2)` | 16 | `35%` | `100%` | Synthwave choruses & electro hooks |
| `analog-saw` | Analog Saw Lead | Dual Saw | `131 Hz (C3)` | 16 | `30%` | `100%` | Bright cutting robotic synth leads |
| `synth-choir` | Major Synth Choir | Major Triad | `147 Hz (D3)` | 16 | `25%` | `100%` | Uplifting vocoded choir harmonies |
| `retro-8band` | Retro 8-Band | Square Pulse | `98 Hz (G2)` | 8 | `20%` | `100%` | Vintage late-1970s hardware vocoder |
| `cyber-fifth` | Cyber Power Fifth | Root + 5th + Sub | `82 Hz (E2)` | 12 | `35%` | `100%` | Heavy futuristic sci-fi bass speech |
| `whisper-pad` | Soft Vocal Pad | Detuned Pad | `165 Hz (E3)` | 16 | `45%` | `78%` | Hybrid human-plus-synth vocal pads |

---

## Practical Tuning Tips

- **For maximum lyric intelligibility**: Keep **Filter Bands** at `16`, set **Consonant Clarity** between `35%` and `55%`, and optionally lower **Dry/Wet Mix** to `80%`.
- **Want mechanical ring modulation instead of musical chords?** Compare with the main **[Robot Voice Generator](https://robotvoicemaker.com/)**.
