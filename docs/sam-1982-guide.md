# 1982 SAM Formant & Phoneme Guide

**Software Automatic Mouth (SAM)** was released in 1982 for classic 8-bit home computers and became one of the most recognizable synthetic robot voices in retro computing and indie games. Unlike modern neural text-to-speech, SAM synthesizes speech from scratch using mathematical formant tables—meaning every syllable is tiny, deterministic, and runs instantaneously in JavaScript via `sam-js`.

You can audition all presets, convert English sentences into editable phonemes, and export 16-bit WAV or MP3 files directly in the **[1982 SAM voice generator](https://robotvoicemaker.com/sam-voice-generator)**.

---

## The 4 Core SAM Registers (1–255)

SAM's controls follow the original 1982 hardware convention, where **Speed** and **Pitch** are inverted compared to modern DAW sliders:

| Register | Range | Default | Behavior |
| :--- | :---: | :---: | :--- |
| **Speed** | `20–200` | `72` | **Lower = faster speech** (`45` is rapid; `100` is slow and ominous) |
| **Pitch** | `16–200` | `64` | **Lower = higher pitch** (`32` is high-pitched; `95` is deep) |
| **Throat (Formant 1)** | `1–255` | `128` | Shifts lower vocal tract resonance (`190` sounds small/metallic) |
| **Mouth (Formant 2)** | `1–255` | `128` | Shifts upper vocal tract brightness (`200` creates alien timbre) |

### Extra Modes

- **Sing Mode (Monotone)**: Locks pitch inflection flat so melodies or robotic chants stay on one tone.
- **Phonetic Mode**: Accepts raw SAM phonetic strings (e.g., `/HEHLOW. AY AEM SAEM.`) for exact pronunciation control and glitchy retro syllables.

---

## 7 Classic SAM Presets

Source JSON: `presets/sam-1982-presets.json`.

| Preset ID | Name | Speed | Pitch | Throat | Mouth | Origin & Character |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `sam` | SAM Default | `72` | `64` | `128` | `128` | 1982 Manual baseline robot voice |
| `elf` | Elf | `72` | `64` | `110` | `160` | 1982 Manual brighter upper formant |
| `little-robot` | Little Robot | `92` | `60` | `190` | `190` | 1982 Manual slow, tight mechanical voice |
| `stuffy-guy` | Stuffy Guy | `82` | `72` | `110` | `105` | 1982 Manual muffled, lower formant body |
| `old-lady` | Little Old Lady | `82` | `32` | `145` | `145` | 1982 Manual high pitch (`32`) |
| `et` | Extra-Terrestrial | `100` | `64` | `150` | `200` | 1982 Manual slow, wide-formant alien synth |
| `retro-bot` | Retro FPS Bot | `72` | `56` | `128` | `128` | Studio custom crisp retro shooter bot |

---

## Converting `sam-js` 8-Bit PCM to a Web Audio `AudioBuffer`

```js
function synthesizeSamAudioBuffer(audioCtx, text, preset) {
  const sam = new window.SamJs({
    speed: preset.speed,
    pitch: preset.pitch,
    throat: preset.throat,
    mouth: preset.mouth,
    singmode: Boolean(preset.sing),
    phonetic: Boolean(preset.phonetic)
  });

  const u8 = sam.buf8(text);
  const buffer = audioCtx.createBuffer(1, u8.length, 22050);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < u8.length; i++) {
    channel[i] = (u8[i] - 128) / 128;
  }
  return buffer;
}
```

### Creative Tip for Indie Developers

Use the **Text → Phonemes** button in the **[Software Automatic Mouth (SAM) online synth](https://robotvoicemaker.com/sam-voice-generator)** to inspect how SAM spells tricky sci-fi names, tweak stressed vowels, and optionally layer a subtle room echo—or run the exported WAV through **[Bitcrusher Online](https://robotvoicemaker.com/bitcrusher-online)** for 4-bit handheld crunch.
