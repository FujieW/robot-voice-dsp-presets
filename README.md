# Robot Voice DSP Presets (Web Audio API + 1982 SAM + Bitcrusher)

Open-source JSON presets and a zero-dependency Web Audio API reference helper for generating **robot voices**, **1982 Software Automatic Mouth (SAM)** retro formant speech, and **8-bit / lo-fi bitcrushed vocals** completely client-side in the browser.

All 20 presets in this repository power the free, 100% browser-local audio tools at **[Robot Voice Maker](https://robotvoicemaker.com/)** (zero server uploads, instant WAV & MP3 export):

- **Main Studio**: [robot voice generator](https://robotvoicemaker.com/) — 8 clean AI & sci-fi robot presets (text-to-speech, mic, or MP3/WAV upload)
- **Retro Formant Synth**: [1982 SAM voice generator](https://robotvoicemaker.com/sam-voice-generator) — authentic `sam-js` formant controls (`Speed`, `Pitch`, `Throat`, `Mouth`, Sing & Phonetic modes)
- **8-Bit Audio Quantizer**: [free online audio bitcrusher](https://robotvoicemaker.com/bitcrusher-online) — bit-depth reduction, sample-rate decimation, low-pass filtering, and A/B bypass

---

## Repository Structure

```text
robot-voice-dsp-presets/
├── presets/
│   ├── robot-voice-presets.json   # 8 Clean AI, Sci-Fi, Intercom, Mech & Retro presets
│   ├── sam-1982-presets.json      # 7 1982 Software Automatic Mouth formant presets
│   └── bitcrusher-presets.json    # 5 Vintage 1-bit to 12-bit audio bitcrusher presets
├── examples/
│   └── apply-dsp-preset.js        # Zero-dependency Web Audio API (OfflineAudioContext) helper
└── LICENSE                        # MIT License
```

---

## 1. Robot Voice DSP Presets (`presets/robot-voice-presets.json`)

Live interactive test: **[robotvoicemaker.com](https://robotvoicemaker.com/)**

| ID | Preset Name | Engine | Pitch | Ring Mod (Mix / Hz) | Comb Resonance | Bit Depth / SR | Radio Filter | Best For |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `clean-ai` | Clean AI Assistant | `clear` | `0 st` | `0%` / `68 Hz` | `10%` (`5.5 ms`) | `16b` / `22.05 kHz` | Off | Clean narration & AI assistants |
| `ship-uk` | Ship Computer | `clear` (`en-rp`) | `+2 st` | `0%` / `80 Hz` | `12%` (`4.5 ms`) | `16b` / `22.05 kHz` | Off | Calm British sci-fi bridge alerts |
| `soft-android` | Soft Android | `clear` | `+5 st` | `15%` / `92 Hz` | `10%` (`5.0 ms`) | `16b` / `22.05 kHz` | Off | Friendly humanoid android dialogue |
| `intercom` | Station Intercom | `clear` | `-1 st` | `0%` / `60 Hz` | `15%` (`7.0 ms`) | `16b` / `22.05 kHz` | **On** | Facility PA & space station comms |
| `classic-scifi` | Classic Sci-Fi | `clear` | `0 st` | `42%` / `70 Hz` | `25%` (`8.5 ms`) | `16b` / `22.05 kHz` | Off | Metallic ring-modulated robot voice |
| `deep-mech` | Deep Mech | `clear` | `-6 st` | `35%` / `44 Hz` | `30%` (`12.0 ms`) | `16b` / `22.05 kHz` | Off | Heavy mech & boss character lines |
| `retro-80s` | Retro 80s SAM | `sam` | `0 st` | `0%` / `60 Hz` | `0%` | `16b` / `22.05 kHz` | Off | Classic 1982 home computer speech |
| `glitch-bot` | Glitch 8-Bit | `clear` | `-1 st` | `35%` / `84 Hz` | `20%` (`8.0 ms`) | **`5b` / `9 kHz`** | Off | Corrupted droid & lo-fi glitch clips |

---

## 2. 1982 SAM Formant Presets (`presets/sam-1982-presets.json`)

Live interactive test: **[Software Automatic Mouth (SAM) online synth](https://robotvoicemaker.com/sam-voice-generator)**

For `sam-js` and original 1982 Software Automatic Mouth implementations, lower `speed` values speak faster and lower `pitch` values raise the fundamental pitch.

| ID | Preset Name | Speed | Pitch | Throat (F1) | Mouth (F2) | Origin |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `sam` | SAM Default | `72` | `64` | `128` | `128` | 1982 Manual Default |
| `elf` | Elf | `72` | `64` | `110` | `160` | 1982 Manual |
| `little-robot` | Little Robot | `92` | `60` | `190` | `190` | 1982 Manual |
| `stuffy-guy` | Stuffy Guy | `82` | `72` | `110` | `105` | 1982 Manual |
| `old-lady` | Little Old Lady | `82` | `32` | `145` | `145` | 1982 Manual |
| `et` | Extra-Terrestrial | `100` | `64` | `150` | `200` | 1982 Manual |
| `retro-bot` | Retro FPS Bot | `72` | `56` | `128` | `128` | Studio Custom |

---

## 3. Vintage Bitcrusher Presets (`presets/bitcrusher-presets.json`)

Live interactive test: **[8-bit voice crusher & audio bitcrusher](https://robotvoicemaker.com/bitcrusher-online)**

| ID | Preset Name | Bit Depth | Sample Rate | Low-Pass Filter | Dry/Wet Mix | Target Aesthetic |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `gameboy` | Handheld 4-Bit | `4.0 bit` | `8,000 Hz` | `6,500 Hz` | `100%` | Classic 4-bit handheld game audio |
| `nes-lofi` | 8-Bit Console | `6.0 bit` | `11,000 Hz` | `8,500 Hz` | `95%` | 8-bit console DPCM voice clips |
| `sampler-12` | 12-Bit Sampler | `12.0 bit` | `22,000 Hz` | `14,000 Hz` | `85%` | Vintage 12-bit hardware sampler grit |
| `glitch-1bit` | 1-Bit Glitch | `1.5 bit` | `5,500 Hz` | `4,500 Hz` | `100%` | Harsh aliased robot / horror glitch |
| `crunchy-mic` | Crunchy 90s Mic | `5.0 bit` | `6,500 Hz` | `3,400 Hz` | `100%` | Lo-fi headset, walkie-talkie & phone mic |

---

## Quick Usage (Browser Web Audio API)

```js
import bitcrusherData from "./presets/bitcrusher-presets.json" with { type: "json" };
import { renderPresetOffline } from "./examples/apply-dsp-preset.js";

const preset = bitcrusherData.presets.find((p) => p.id === "gameboy");

// Given any decoded Web Audio AudioBuffer:
const crushedBuffer = await renderPresetOffline(sourceAudioBuffer, preset);
```

To try every preset directly in your browser without writing code—or export uncompressed 16-bit PCM WAV / 128 kbps MP3 files locally—use:

- [Robot Voice Generator](https://robotvoicemaker.com/)
- [SAM Voice Generator](https://robotvoicemaker.com/sam-voice-generator)
- [Bitcrusher Online](https://robotvoicemaker.com/bitcrusher-online)

---

## License

- Presets and example code in this repository are released under the **MIT License** (see [`LICENSE`](./LICENSE)).
- Audio rendered on `robotvoicemaker.com` is free for personal and commercial use (YouTube, indie games, podcasts, music) with no watermarks or attribution required — full terms at [Commercial Use License](https://robotvoicemaker.com/license).
