# Analog Horror & VHS Tape Voice Guide

Authentic found-footage and analog horror narration combines stark vintage speech synthesis with magnetic tape imperfections—slow pitch drift (**wow & flutter**), narrow CRT frequency roll-off, band-limited tape hiss, and distant room reverb.

Try all 8 trademark-free presets live in **[Analog Horror Voice Generator](https://robotvoicemaker.com/analog-horror-voice-generator)** (JSON source: `presets/analog-horror-presets.json`).

---

## VHS Degradation Signal Chain

1. **Dual Local Speech Engines**:
   - **1982 SAM (`sam-js`)**: Uncanny vintage home-computer formant synthesis with optional monotone **Sing Mode**.
   - **Broadcast TTS (`meSpeak`)**: Cold, clinical emergency alert and archival broadcast cadence.
2. **CRT Tone & Tape Saturation**: High-pass (`140–420 Hz`), mid broadcast bump, low-pass darkness (`2,100–3,600 Hz`), and `2x` oversampled `tanh` tape saturation.
3. **Wow & Flutter + Magnetic Dropouts**: Dual-LFO fractional delay resampling (`0.65 Hz` wow + `6.1 Hz` motor flutter) with intermittent magnetic signal dips above `50%` warble.
4. **Damped Dark Hall Reverb & Tape Hiss**: Low-passed convolution IR (`1.1 s`) plus band-limited hiss and sparse crackle pops.

---

## Preset Matrix (8 Presets)

| ID | Preset Name | Engine | Speed / Pitch | Warble | Tape Hiss | Low-Pass | Reverb |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `vhs-broadcast` | 1982 VHS Broadcast | `sam` | `0.88x` / `-2 st` | `35%` | `28%` | `3,100 Hz` | `30%` |
| `eas-alert` | Emergency Alert | `clear` | `0.86x` / `-2 st` | `18%` | `22%` | `2,700 Hz` | `22%` |
| `corrupted-tape` | Corrupted VHS | `sam` | `0.84x` / `-4 st` | `78%` | `42%` | `2,500 Hz` | `35%` |
| `hollow-void` | Hollow Void | `clear` | `0.80x` / `-6 st` | `30%` | `24%` | `2,300 Hz` | `68%` |
| `uncanny-tts` | Uncanny Archival | `sam` (Sing) | `0.86x` / `-3 st` | `28%` | `25%` | `3,400 Hz` | `28%` |
| `midnight-am` | Midnight AM Radio | `clear` | `0.90x` / `-1 st` | `22%` | `48%` | `2,200 Hz` | `18%` |
| `deep-entity` | Deep Shadow | `sam` | `0.78x` / `-8 st` | `42%` | `30%` | `2,100 Hz` | `58%` |
| `broken-crt` | Broken CRT Glitch | `sam` (Sing) | `0.92x` / `-2 st` | `55%` | `38%` | `3,600 Hz` | `20%` |

---

## Script & Licensing Notes

- Short sentences separated by periods (`"Step one. Lock the door."`) produce far stronger tension than long run-on lines.
- All exported WAV and MP3 files are cleared for monetized horror storytelling, indie games, and short films—see **[Commercial Use License](https://robotvoicemaker.com/license)** (real-world deceptive emergency broadcasts are prohibited).
