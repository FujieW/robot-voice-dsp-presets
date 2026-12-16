# Robot Voice DSP Presets (Web Audio API · SAM · Vocoder · VHS · Distortion)

Open-source JSON presets and a zero-dependency Web Audio API reference helper for generating **robot voices**, **1982 Software Automatic Mouth (SAM)** retro formant speech, **16-band synth vocoder vocals**, **VHS analog horror voices**, **overdriven voice distortion**, and **8-bit bitcrushed audio** completely client-side in the browser.

All **40 presets** in this repository power the free, 100% browser-local audio studio at **[Robot Voice Maker](https://robotvoicemaker.com/)** (zero server uploads, instant WAV & MP3 export):

- **Main Studio**: [robot voice generator](https://robotvoicemaker.com/) — 8 clean AI & sci-fi robot presets (text-to-speech, mic, or MP3/WAV upload)
- **Retro Formant Synth**: [1982 SAM voice generator](https://robotvoicemaker.com/sam-voice-generator) — authentic `sam-js` formant controls (`Speed`, `Pitch`, `Throat`, `Mouth`, Sing & Phonetic modes)
- **8-Bit Audio Quantizer**: [free online audio bitcrusher](https://robotvoicemaker.com/bitcrusher-online) — bit-depth reduction, sample-rate decimation, low-pass filtering, and A/B bypass
- **16-Band Channel Vocoder**: [vocoder online](https://robotvoicemaker.com/vocoder-online) — 8/12/16-band Web Audio filter bank with polyphonic synth chord carriers & consonant clarity
- **VHS Horror Audio**: [analog horror voice generator](https://robotvoicemaker.com/analog-horror-voice-generator) — 8 trademark-free VHS tape hiss, wow/flutter warble, EAS alert, and dark reverb presets
- **WaveShaper Overdrive**: [voice distorter online](https://robotvoicemaker.com/voice-distorter-online) — 4x oversampled blown headset mic, bass boost, megaphone, and extreme fuzz with live A/B bypass
- **Voice Pitch & Frequency Test**: [voice Hz test](https://robotvoicemaker.com/voice-hz-test) — browser-local voiced-only YIN F0 pitch tracker (`50–600 Hz`), musical note mapping, and PNG result card export
- **Singing & Vocal Spectrogram**: [vocal analyzer](https://robotvoicemaker.com/vocal-analyzer) — live 1024-pt Hann FFT spectrogram (`80–6,000 Hz`), YIN F0 (`65–1,100 Hz`), 5-dimension vocal rating, EQ mixing tips, and PNG report card

---

## Repository Structure

```text
robot-voice-dsp-presets/
├── presets/
│   ├── robot-voice-presets.json     # 8 Clean AI, Sci-Fi, Intercom, Mech & Retro presets
│   ├── sam-1982-presets.json        # 7 1982 Software Automatic Mouth formant presets
│   ├── bitcrusher-presets.json      # 5 Vintage 1-bit to 12-bit audio bitcrusher presets
│   ├── vocoder-presets.json         # 6 Multi-band Web Audio channel vocoder presets
│   ├── analog-horror-presets.json   # 8 VHS tape, EAS alert & found-footage horror presets
│   └── voice-distorter-presets.json # 6 4x-oversampled WaveShaper audio distortion presets
├── docs/                            # GitBook DSP Handbook source
├── examples/
│   └── apply-dsp-preset.js          # Zero-dependency Web Audio API (OfflineAudioContext) helper
└── LICENSE                          # MIT License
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

## 4. 16-Band Channel Vocoder Presets (`presets/vocoder-presets.json`)

Live interactive test: **[vocoder online](https://robotvoicemaker.com/vocoder-online)**

| ID | Preset Name | Carrier Synth | Pitch | Bands | Sibilance | Dry/Wet Mix |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `electro-chord` | Electro Chord | Minor Triad | `110 Hz (A2)` | `16` | `35%` | `100%` |
| `analog-saw` | Analog Saw Lead | Dual Saw | `131 Hz (C3)` | `16` | `30%` | `100%` |
| `synth-choir` | Major Synth Choir | Major Triad | `147 Hz (D3)` | `16` | `25%` | `100%` |
| `retro-8band` | Retro 8-Band | Square Pulse | `98 Hz (G2)` | `8` | `20%` | `100%` |
| `cyber-fifth` | Cyber Power Fifth | Power 5th + Sub | `82 Hz (E2)` | `12` | `35%` | `100%` |
| `whisper-pad` | Soft Vocal Pad | Detuned Pad | `165 Hz (E3)` | `16` | `45%` | `78%` |

---

## 5. Analog Horror & VHS Tape Presets (`presets/analog-horror-presets.json`)

Live interactive test: **[analog horror voice generator](https://robotvoicemaker.com/analog-horror-voice-generator)**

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

## 6. Voice & Audio Distorter Presets (`presets/voice-distorter-presets.json`)

Live interactive test: **[voice distorter online](https://robotvoicemaker.com/voice-distorter-online)**

| ID | Preset Name | Curve | Drive | Bass Boost | High-Pass | Tone Low-Pass | Wet Mix |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `blown-mic` | Blown Headset Mic | `hardclip` | `84%` | `+18 dB` | `75 Hz` | `4,200 Hz` | `100%` |
| `bass-boost` | Overdriven Bass Boost | `overdrive` | `74%` | `+24 dB` | `38 Hz` | `6,200 Hz` | `100%` |
| `megaphone` | Megaphone Bullhorn | `hardclip` | `68%` | `-6 dB` | `650 Hz` | `2,800 Hz` | `100%` |
| `warm-tube` | Warm Tube Grit | `overdrive` | `44%` | `+4 dB` | `70 Hz` | `10,500 Hz` | `75%` |
| `broken-radio` | Broken Walkie-Talkie | `radio` | `78%` | `-6 dB` | `560 Hz` | `2,400 Hz` | `100%` |
| `extreme-fuzz` | Extreme Fuzz | `fuzz` | `96%` | `+14 dB` | `65 Hz` | `5,200 Hz` | `100%` |

---

## Quick Usage (Browser Web Audio API)

```js
import bitcrusherData from "./presets/bitcrusher-presets.json" with { type: "json" };
import { renderPresetOffline } from "./examples/apply-dsp-preset.js";

const preset = bitcrusherData.presets.find((p) => p.id === "gameboy");

// Given any decoded Web Audio AudioBuffer:
const crushedBuffer = await renderPresetOffline(sourceAudioBuffer, preset);
```

To try all 40 presets directly in your browser without writing code—or export uncompressed 16-bit PCM WAV / 128 kbps MP3 files locally—use:

- [Robot Voice Generator](https://robotvoicemaker.com/)
- [Vocoder Online](https://robotvoicemaker.com/vocoder-online)
- [Analog Horror Voice Generator](https://robotvoicemaker.com/analog-horror-voice-generator)
- [Bitcrusher Online](https://robotvoicemaker.com/bitcrusher-online)
- [Alien Voice Changer](https://robotvoicemaker.com/alien-voice-changer)
- [Radio Voice Generator](https://robotvoicemaker.com/radio-voice-generator)
- [Creepy Voice Generator](https://robotvoicemaker.com/creepy-voice-generator)
- [SAM Voice Generator](https://robotvoicemaker.com/sam-voice-generator)
- [Voice Distorter Online](https://robotvoicemaker.com/voice-distorter-online)
- [Voice Hz Test](https://robotvoicemaker.com/voice-hz-test)
- [Vocal Analyzer](https://robotvoicemaker.com/vocal-analyzer)

---

## Companion Docs, Interactive Demo & CC0 Audio Pack

- **DSP Technical Handbook (GitBook)**: [faddei-tools.gitbook.io/robot-voice-generator](https://faddei-tools.gitbook.io/robot-voice-generator/) — parameter tables, offline Web Audio routing notes, and preset recipes
- **30 Free CC0 Retro Robot Voice WAVs**: downloadable on [OpenGameArt.org](https://opengameart.org/content/retro-robot-voice-pack-%E2%80%93-30-free-cc0-sci-fi-horror-game-voices) and [Itch.io](https://fujiew.itch.io/retro-robot-voice-pack-cc0) (44.1 kHz / 16-bit PCM mono WAVs for indie games & game jams)
- **SourceForge Release Mirror**: [sourceforge.net/projects/robotvoicemaker](https://sourceforge.net/projects/robotvoicemaker/) — mirrored repository and CC0 audio pack downloads
- **Interactive Preset Audition (Hugging Face Spaces)**: [FaddeiW/robot-voice-dsp-studio](https://huggingface.co/spaces/FaddeiW/robot-voice-dsp-studio) — browser preset explorer

---

## License

- Presets and example code in this repository are released under the **MIT License** (see [`LICENSE`](./LICENSE)).
- Audio rendered on `robotvoicemaker.com` is free for personal and commercial use (YouTube, indie games, podcasts, music) with no watermarks or attribution required — full terms at [Commercial Use License](https://robotvoicemaker.com/license).
