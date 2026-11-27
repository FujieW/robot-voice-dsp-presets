/**
 * Minimal, dependency-free Web Audio API helper for applying
 * robot-voice DSP and vintage bitcrusher presets in the browser.
 *
 * Interactive demo:
 * - Robot Voice Generator: https://robotvoicemaker.com/
 * - 1982 SAM Voice Generator: https://robotvoicemaker.com/sam-voice-generator
 * - Bitcrusher Online: https://robotvoicemaker.com/bitcrusher-online
 */

/**
 * Quantize bit depth and hold samples to simulate a lower sample rate.
 * @param {Float32Array} input
 * @param {number} sourceSampleRate
 * @param {{ bitDepth?: number, sampleRateHz?: number, mixPercent?: number }} preset
 * @returns {Float32Array}
 */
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
      if (step > 0) {
        sample = Math.round(sample / step) * step;
      }
      held = Math.max(-1, Math.min(1, sample));
    }
    out[i] = input[i] * (1 - wet) + held * wet;
  }
  return out;
}

/**
 * Apply sine-wave ring modulation for classic metallic sci-fi robot timbre.
 * @param {Float32Array} input
 * @param {number} sampleRate
 * @param {{ ringMixPercent?: number, ringHz?: number }} preset
 * @returns {Float32Array}
 */
export function applyRingModulation(input, sampleRate, preset) {
  const mix = Math.max(0, Math.min(1, Number(preset.ringMixPercent ?? 0) / 100));
  const freq = Math.max(10, Number(preset.ringHz ?? 68));
  if (mix === 0) return new Float32Array(input);

  const out = new Float32Array(input.length);
  const twoPiF = 2 * Math.PI * freq;
  for (let i = 0; i < input.length; i++) {
    const carrier = Math.sin((twoPiF * i) / sampleRate);
    const dry = input[i];
    out[i] = dry * (1 - mix) + dry * carrier * mix;
  }
  return out;
}

/**
 * Render an AudioBuffer through a preset's ring-mod + bitcrusher + optional low-pass filter.
 * @param {AudioBuffer} audioBuffer
 * @param {object} preset
 * @returns {Promise<AudioBuffer>}
 */
export async function renderPresetOffline(audioBuffer, preset) {
  const sr = audioBuffer.sampleRate;
  const offline = new OfflineAudioContext(1, audioBuffer.length, sr);

  let samples = new Float32Array(audioBuffer.getChannelData(0));
  if (preset.ringMixPercent) {
    samples = applyRingModulation(samples, sr, preset);
  }
  if ((preset.bitDepth && preset.bitDepth < 16) || (preset.sampleRateHz && preset.sampleRateHz < sr)) {
    samples = applyBitcrusher(samples, sr, preset);
  }

  const processed = offline.createBuffer(1, samples.length, sr);
  processed.copyToChannel(samples, 0);

  const src = offline.createBufferSource();
  src.buffer = processed;

  let tail = src;
  if (preset.lowpassHz && preset.lowpassHz < sr / 2) {
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = preset.lowpassHz;
    tail.connect(lp);
    tail = lp;
  }

  if (preset.radioBandpass) {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 420;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 3200;
    tail.connect(hp);
    hp.connect(lp);
    tail = lp;
  }

  tail.connect(offline.destination);
  src.start(0);
  return offline.startRendering();
}
