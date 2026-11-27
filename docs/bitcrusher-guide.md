# 8-Bit & Lo-Fi Bitcrusher Guide

A **bitcrusher** creates vintage video-game, handheld console, and lo-fi telephone textures by reducing an audio signal along two independent axes:

1. **Bit Depth Reduction (Amplitude Quantization)** — snaps each floating-point sample to fewer discrete amplitude steps (`16 bit` down to `1.5 bit`), adding quantization grit and harmonic crunch.
2. **Sample Rate Reduction (Downsampling / Sample-and-Hold)** — holds each quantized value for `N` consecutive samples (`44.1 kHz` down to `5.5 kHz`), introducing classic retro aliasing overtones.

You can test every preset below on your own MP3, WAV, MP4 video audio, microphone recording, or synthesized speech in the **[free online audio bitcrusher](https://robotvoicemaker.com/bitcrusher-online)** with instant A/B bypass comparison.

---

## 5 Vintage Bitcrusher Presets

Source JSON: `presets/bitcrusher-presets.json`.

| Preset ID | Preset Name | Bit Depth | Sample Rate | Low-Pass Filter | Dry/Wet Mix | Target Sound |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `gameboy` | Handheld 4-Bit | `4.0 bit` | `8,000 Hz` | `6,500 Hz` | `100%` | Classic 4-bit handheld game voice clips & chiptune SFX |
| `nes-lofi` | 8-Bit Console | `6.0 bit` | `11,000 Hz` | `8,500 Hz` | `95%` | Retro 8-bit home console DPCM speech & indie game dialogue |
| `sampler-12` | 12-Bit Sampler | `12.0 bit` | `22,000 Hz` | `14,000 Hz` | `85%` | Late-1980s hardware drum machine & boom-bap grit |
| `glitch-1bit` | 1-Bit Glitch | `1.5 bit` | `5,500 Hz` | `4,500 Hz` | `100%` | Broken droid transmissions, analog horror & extreme glitch |
| `crunchy-mic` | Crunchy 90s Mic | `5.0 bit` | `6,500 Hz` | `3,400 Hz` | `100%` | Walkie-talkie, lo-fi telephone & 90s headset mic crunch |

---

## Why Post-Crush Low-Pass Filtering Matters

Raw sample-and-hold decimation generates bright high-frequency aliasing mirrors. Placing a Web Audio `BiquadFilterNode` (`type = "lowpass"`) *after* the quantizer—for example at `3,400 Hz` for `crunchy-mic` or `6,500 Hz` for `gameboy`—keeps dialogue intelligible and reproduces the warm roll-off of real vintage DAC hardware.

### Reference Web Audio Implementation

```js
export function applyBitcrusher(input, sourceSampleRate, preset) {
  const bits = Math.max(1, Math.min(16, Number(preset.bitDepth ?? 16)));
  const targetSr = Math.max(1000, Math.min(sourceSampleRate, Number(preset.sampleRateHz ?? sourceSampleRate)));
  const wet = Math.max(0, Math.min(1, Number(preset.mixPercent ?? 100) / 100));

  const out = new Float32Array(input.length);
  const step = bits >= 16 ? 0 : Math.pow(0.5, bits - 1);
  const holdSamples = Math.max(1, Math.round(sourceSampleRate / targetSr));

  let held = 0;
  for (let i = 0; i < input.length; i++) {
    if (i % holdSamples === 0) {
      let sample = input[i];
      if (step > 0) sample = Math.round(sample / step) * step;
      held = Math.max(-1, Math.min(1, sample));
    }
    out[i] = input[i] * (1 - wet) + held * wet;
  }
  return out;
}
```

---

## Recommended Workflows

- **Pixel-art & retro indie games**: Start with `8-Bit Console` (`6 bit / 11 kHz`) or `Handheld 4-Bit` (`4 bit / 8 kHz`) in the **[8-bit voice crusher online](https://robotvoicemaker.com/bitcrusher-online)** and toggle **A/B Compare** to confirm consonant clarity before exporting lossless WAV.
- **Lo-fi radio & horror voiceovers**: Combine `Crunchy 90s Mic` (`lowpass 3,400 Hz`) with a slightly slower delivery, or feed output from the **[1982 SAM voice generator](https://robotvoicemaker.com/sam-voice-generator)** straight into the **[Bitcrusher Online](https://robotvoicemaker.com/bitcrusher-online)** tool for double-vintage texture.
