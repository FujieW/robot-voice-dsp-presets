# Export Formats, Privacy & Commercial License

This reference summarizes the audio export specs, browser privacy guarantees, and commercial rights for audio rendered with **[Robot Voice Maker](https://robotvoicemaker.com/)**, **[SAM Voice Generator](https://robotvoicemaker.com/sam-voice-generator)**, and **[Bitcrusher Online](https://robotvoicemaker.com/bitcrusher-online)**.

---

## Export Specifications

| Format | Technical Spec | Best Use Case |
| :--- | :--- | :--- |
| **Lossless WAV** | 16-bit PCM WAV (`22.05 kHz` mono for speech synths; native sample rate for Bitcrusher) | Game engines (Unity, Godot, Unreal), DAW editing, mastering, further DSP processing |
| **Browser MP3** | 128 kbps mono MP3 encoded locally via `lamejs` | Direct upload to YouTube, TikTok, Discord bots, podcasts, and mobile video editors |

### Input Limits (Client-Side Memory Safety)

- **Text synthesis**: Up to `1,000` characters per render on `/` and `500` characters per render on `/sam-voice-generator` and `/bitcrusher-online` (unlimited total renders).
- **Audio / Video uploads**: Up to `35 MB` (`MP3`, `WAV`, `OGG`, `M4A`, `MP4`, `WebM`) decoded locally in RAM.
- **Microphone recording**: Up to `5` minutes per clip via `MediaRecorder`. On iOS Safari, keeping clips under `2–3` minutes ensures smooth tab memory performance.

---

## Verifying 100% Local Browser Privacy

No audio buffer, microphone recording, uploaded file, or text script is transmitted to any backend API. You can verify this in 10 seconds:

1. Open any tool page in Chrome, Edge, Firefox, or Safari.
2. Open **DevTools → Network** and clear the log.
3. Click **Generate & Play** or **Crush & Play** and export a WAV/MP3 file.
4. Confirm zero upload requests occur—only local Blob creation (`blob:https://robotvoicemaker.com/...`).

---

## Commercial Use & Open-Source Licensing

- **Generated Audio**: Free for personal and commercial projects—including monetized YouTube videos, indie games, podcasts, streams, and music—with **no watermarks and no attribution required**. Impersonation, fraud, and reselling bulk generated voice packs as a competing dataset are prohibited. Read the full terms at **[Commercial Use License](https://robotvoicemaker.com/license)**.
- **Presets & Helper Code**: All 20 preset JSON files and the Web Audio helper in **[FujieW/robot-voice-dsp-presets](https://github.com/FujieW/robot-voice-dsp-presets)** are released under the **MIT License**.
