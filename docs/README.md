# Web Audio Robot Voice & 1982 SAM DSP Handbook

Welcome to the open-source technical handbook for client-side robotic speech synthesis, vintage 1982 formant modeling, and retro 8-bit audio quantization using the browser's native **Web Audio API**.

Every preset and signal-processing parameter documented in this handbook powers the free, zero-upload browser studio at **[Robot Voice Maker](https://robotvoicemaker.com/)** and is mirrored in JSON format in the MIT-licensed repository **[FujieW/robot-voice-dsp-presets](https://github.com/FujieW/robot-voice-dsp-presets)**.

---

## Live Browser Tools Covered in This Handbook

| Tool | Focus | Try Live (100% Local Browser) |
| :--- | :--- | :--- |
| **Robot Voice Studio** | 8 clean AI & sci-fi presets for text, microphone, and MP3/WAV uploads | [Robot Voice Generator](https://robotvoicemaker.com/) |
| **Bitcrusher Quantizer** | 1-bit to 12-bit depth reduction, sample-rate decimation & A/B bypass | [Bitcrusher Online](https://robotvoicemaker.com/bitcrusher-online) |
| **1982 Formant Synth** | Original Software Automatic Mouth (`Speed`, `Pitch`, `Throat`, `Mouth`) | [SAM Voice Generator](https://robotvoicemaker.com/sam-voice-generator) |
| **16-Band Vocoder** | 8/12/16-band channel vocoder with polyphonic synth chords & A/B compare | [Vocoder Online](https://robotvoicemaker.com/vocoder-online) |
| **VHS Horror TTS** | 8 trademark-free VHS tape hiss, wow/flutter warble & dark reverb presets | [Analog Horror Voice Generator](https://robotvoicemaker.com/analog-horror-voice-generator) |
| **Audio Distorter** | 4x oversampled WaveShaper blown mic, bass boost, megaphone & fuzz | [Voice Distorter Online](https://robotvoicemaker.com/voice-distorter-online) |
| **Voice Pitch Tracker** | Voiced-only YIN F0 frequency checker (`50–600 Hz`), note mapping & PNG card | [Voice Hz Test](https://robotvoicemaker.com/voice-hz-test) |
| **Vocal Spectrogram** | 1024-pt Hann FFT (`80–6,000 Hz`), 5-dimension singing rating & EQ tips | [Vocal Analyzer](https://robotvoicemaker.com/vocal-analyzer) |
| **Licensing Terms** | Personal & commercial rights for YouTube, indie games, and podcasts | [Commercial Use License](https://robotvoicemaker.com/license) |

---

## Zero-Backend Signal Chain

All rendering runs locally inside `AudioContext` (live playback and Canvas oscilloscope) and `OfflineAudioContext` (deterministic, faster-than-real-time export):

```text
[Text: meSpeak / sam-js] ──┐
                           ├──► AudioBuffer (Local RAM)
[Mic / MP3 / WAV / MP4]  ──┘          │
                                      ▼
                     OfflineAudioContext DSP Chain
                     1. Sine Ring Modulation (Hz + Dry/Wet Mix)
                     2. Short Comb Delay Metallic Resonance
                     3. Bit-Depth & Sample-Rate Decimation
                     4. Band-Pass Radio / Low-Pass Vintage Filter
                     5. Subtle Room Slapback Echo
                                      │
                   ┌──────────────────┴──────────────────┐
                   ▼                                     ▼
        Live Oscilloscope Canvas            Local WAV (16-bit) & MP3 (128k)
```

---

## Main Studio Preset Matrix (8 Presets)

Full JSON: `presets/robot-voice-presets.json`.

| Preset ID | Display Name | Engine | Pitch | Metallic Ring Mix | Comb Resonance | Bit Depth / SR | Radio Filter |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `clean-ai` | Clean AI Assistant | `clear` | `0 st` | `0%` (`68 Hz`) | `10%` (`5.5 ms`) | `16b` / `22.05 kHz` | Off |
| `ship-uk` | Ship Computer | `clear` (`en-rp`) | `+2 st` | `0%` (`80 Hz`) | `12%` (`4.5 ms`) | `16b` / `22.05 kHz` | Off |
| `soft-android` | Soft Android | `clear` | `+5 st` | `15%` (`92 Hz`) | `10%` (`5.0 ms`) | `16b` / `22.05 kHz` | Off |
| `intercom` | Station Intercom | `clear` | `-1 st` | `0%` (`60 Hz`) | `15%` (`7.0 ms`) | `16b` / `22.05 kHz` | On |
| `classic-scifi` | Classic Sci-Fi | `clear` | `0 st` | `42%` (`70 Hz`) | `25%` (`8.5 ms`) | `16b` / `22.05 kHz` | Off |
| `deep-mech` | Deep Mech | `clear` | `-6 st` | `35%` (`44 Hz`) | `30%` (`12.0 ms`) | `16b` / `22.05 kHz` | Off |
| `retro-80s` | Retro 80s SAM | `sam` | `0 st` | `0%` (`60 Hz`) | `0%` | `16b` / `22.05 kHz` | Off |
| `glitch-bot` | Glitch 8-Bit | `clear` | `-1 st` | `35%` (`84 Hz`) | `20%` (`8.0 ms`) | `5b` / `9 kHz` | Off |

### Practical Tuning Tip

Keep **Metallic Mix** at `0%` for clear assistant narration (`01–04`), and dial it into `25%–45%` (`44–84 Hz`) when you want a classic sci-fi robot or heavy mech timbre (`05–08`). Next, explore the dedicated **[8-Bit & Lo-Fi Bitcrusher Guide](bitcrusher-guide.md)** or **[1982 SAM Formant & Phoneme Guide](sam-1982-guide.md)**.
