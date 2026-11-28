# Voice & Audio Distorter Guide (4x Oversampled WaveShaper)

Unlike a bitcrusher (which lowers digital bit depth and sample rate), a **voice distorter** reshapes analog amplitude using pre-EQ bass pushing and nonlinear clipping curves to recreate blown headset microphones, bass-boosted audio, street megaphones, and fuzz pedals.

Test all 6 presets with live A/B comparison in **[Voice Distorter Online](https://robotvoicemaker.com/voice-distorter-online)** (JSON source: `presets/voice-distorter-presets.json`).

---

## Multi-Stage Web Audio Chain

1. **Pre-EQ Sculpting**: High-pass filter (`38–650 Hz`), `125 Hz` low-shelf **Bass Boost** (`-6 dB` to `+24 dB`), and `1.8 kHz` vocal presence boost (`+1` to `+12 dB`).
2. **4x Oversampled `WaveShaperNode`**: Selects among **Hard Clip**, **Warm Overdrive** (`tanh`), **Extreme Fuzz** (sine wavefolding), and **Broken Radio** (dead-zone crossover grit).
3. **DC Blocker & Tone Low-Pass**: `35 Hz` post-shaper high-pass eliminates asymmetric DC offset, followed by a `1,400–18,000 Hz` low-pass filter to tame harsh fizz.
4. **Output Limiter & Normalization**: Keeps distorted exports punchy at `-0.7 dBFS` peak without browser playback clipping.

---

## Preset Matrix (6 Presets)

| ID | Preset Name | Curve | Drive | Bass Boost | High-Pass | Tone Low-Pass | Wet Mix |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `blown-mic` | Blown Headset Mic | `hardclip` | `84%` | `+18 dB` | `75 Hz` | `4,200 Hz` | `100%` |
| `bass-boost` | Overdriven Bass Boost | `overdrive` | `74%` | `+24 dB` | `38 Hz` | `6,200 Hz` | `100%` |
| `megaphone` | Megaphone Bullhorn | `hardclip` | `68%` | `-6 dB` | `650 Hz` | `2,800 Hz` | `100%` |
| `warm-tube` | Warm Tube Grit | `overdrive` | `44%` | `+4 dB` | `70 Hz` | `10,500 Hz` | `75%` |
| `broken-radio` | Broken Walkie-Talkie | `radio` | `78%` | `-6 dB` | `560 Hz` | `2,400 Hz` | `100%` |
| `extreme-fuzz` | Extreme Fuzz | `fuzz` | `96%` | `+14 dB` | `65 Hz` | `5,200 Hz` | `100%` |

---

## Combining With Other Tools

- Need pixelated 8-bit console quantization instead of overdrive clipping? Use **[Bitcrusher Online](https://robotvoicemaker.com/bitcrusher-online)**.
- Want to synthesize speech first and then run it through overdrive or fuzz? Start with **[Robot Voice Generator](https://robotvoicemaker.com/)** or **[SAM Voice Generator](https://robotvoicemaker.com/sam-voice-generator)**.
