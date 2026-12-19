<div align="center">
  <h1>🤖 Robot Voice DSP Presets</h1>
  <h3>インストール不要・GPU不要・完全ブラウザ完結のロボット音声 / 8ビット / アナログホラー DSP プリセット集</h3>
  <p>
    <a href="https://robotvoicemaker.com/">オンラインスタジオを開く</a> ·
    <a href="https://robotvoicemaker.com/bitcrusher-online">8-Bit ビットクラッシャー</a> ·
    <a href="https://robotvoicemaker.com/analog-horror-voice-generator">アナログホラー音声生成</a> ·
    <a href="https://robotvoicemaker.com/sam-voice-generator">1982 SAM 音声合成</a> ·
    <a href="https://robotvoicemaker.com/license">商用利用ライセンス</a>
  </p>
  <p><sub>
    <a href="../README.md" lang="en">🇬🇧 English</a> ·
    <strong lang="ja">🇯🇵 日本語</strong> ·
    <a href="README_KO.md" lang="ko">🇰🇷 한국어</a>
  </sub></p>
  <p>
    <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f?style=flat-square" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Commercial%20Use-100%25%20Free-2563eb?style=flat-square" alt="Commercial Use Free" />
    <img src="https://img.shields.io/badge/GPU%20%2F%20Install-None%20Required-111827?style=flat-square" alt="No GPU Required" />
    <img src="https://img.shields.io/badge/Privacy-100%25%20Browser--Local-0f766e?style=flat-square" alt="Browser Local" />
  </p>
</div>

<p align="center">
  <a href="https://robotvoicemaker.com/">
    <img src="../media/demo.gif" alt="Robot Voice Maker ブラウザ音声DSPスタジオ デモ" width="760" />
  </a><br />
  <sub>アカウント登録不要・サーバー送信ゼロ・16-bit WAV / 128 kbps MP3 をブラウザ上で即時書き出し</sub>
</p>

---

## 特徴とオンラインツール一覧

このリポジトリは、Web Audio API（`AudioContext` / `OfflineAudioContext`）のみで動作する **40種類のオープンソース DSP プリセット（JSON）** とリファレンス実装を公開しています。インディーゲーム開発（Unity / Godot / RPGツクール）、YouTube 動画制作、TRPG・配信向けに **[Robot Voice Maker](https://robotvoicemaker.com/)** でそのままブラウザから無料で試せます。

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://robotvoicemaker.com/"><img src="../media/studio-home.png" alt="ロボットボイス生成スタジオ" width="100%" /></a><br />
      <strong><a href="https://robotvoicemaker.com/">ロボットボイス生成・変換（メインスタジオ）</a></strong><br />
      テキスト入力・マイク録音・MP3/WAVから8種類のAI＆SFロボット音声を生成。リアルタイムオシロスコープ波形付き。
    </td>
    <td width="50%" valign="top">
      <a href="https://robotvoicemaker.com/bitcrusher-online"><img src="../media/bitcrusher-online.png" alt="8-Bit ビットクラッシャー オンライン" width="100%" /></a><br />
      <strong><a href="https://robotvoicemaker.com/bitcrusher-online">8-Bit ビットクラッシャー オンライン</a></strong><br />
      ビット深度（1〜16 bit）とサンプルレート低下でレトロゲーム風ローファイ音声に変換。ワンクリック A/B 比較対応。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://robotvoicemaker.com/analog-horror-voice-generator"><img src="../media/analog-horror.png" alt="アナログホラー VHS 音声ジェネレーター" width="100%" /></a><br />
      <strong><a href="https://robotvoicemaker.com/analog-horror-voice-generator">アナログホラー / VHS 音声ジェネレーター</a></strong><br />
      80年代 VHS テープノイズ・ワウフラッター・EAS 緊急放送風の不気味な音声をブラウザだけで作成。
    </td>
    <td width="50%" valign="top">
      <a href="https://robotvoicemaker.com/sam-voice-generator"><img src="../media/sam-synth.png" alt="1982 SAM レトロ音声合成" width="100%" /></a><br />
      <strong><a href="https://robotvoicemaker.com/sam-voice-generator">1982 SAM レトロ音声合成（Software Automatic Mouth）</a></strong><br />
      1982年クラシック音声合成のオリジナル6プリセット、Singモード、音素（Phoneme）編集を完全再現。
    </td>
  </tr>
</table>

### その他の無料ブラウザ音声ツール

- **16バンド・ボコーダー**: [ボコーダー オンライン（Vocoder Online）](https://robotvoicemaker.com/vocoder-online) — シンセ和音キャリア搭載のリアルタイム・マルチバンドボコーダー
- **ボイスディストーション**: [音声歪み・メガホン変換（Voice Distorter Online）](https://robotvoicemaker.com/voice-distorter-online) — 4倍オーバーサンプリングのマイク割れ・重低音ブースト・メガホン加工
- **ホラー・不気味ボイス**: [クリーピーボイス生成（Creepy Voice Generator）](https://robotvoicemaker.com/creepy-voice-generator)
- **無線・トランシーバー風**: [ラジオ音声変換（Radio Voice Generator）](https://robotvoicemaker.com/radio-voice-generator)
- **宇宙人・SF変声**: [エイリアンボイスチェンジャー（Alien Voice Changer）](https://robotvoicemaker.com/alien-voice-changer)
- **声の高さ・ボーカル解析**: [声の周波数測定（Voice Hz Test）](https://robotvoicemaker.com/voice-hz-test) · [ボーカルスペクトログラム解析（Vocal Analyzer）](https://robotvoicemaker.com/vocal-analyzer)

---

## ローカル大型 AI 音声アプリとの違い（なぜブラウザ DSP なのか）

| 比較項目 | **Robot Voice Maker（本プロジェクト）** | 大型ローカル AI 音声クライアント（GPU 推論型） |
| :--- | :--- | :--- |
| **導入の手間** | **0秒（ブラウザを開くだけ）** | 数 GB のモデルダウンロード＋環境構築が必要 |
| **対応端末** | Windows / macOS / Linux / iOS / Android（GPU不要） | 主に高性能 NVIDIA / Apple Silicon 搭載 PC |
| **プライバシー** | **100% ブラウザ内 RAM 処理・サーバー送信ゼロ** | ローカル処理 |
| **商用利用の安全性** | **100% 商用利用可・クレジット不要・透かしなし**（MIT / DSP） | モデル重みが `CC-BY-NC`（非商用限定）や声紋権利リスクに注意が必要 |
| **得意な用途** | インディーゲーム効果音・ホラー演出・YouTube 短尺・レトロSF音声 | 長編オーディオブック・リアル人声クローン |

---

## クイックスタート（JavaScript / Web Audio API）

```js
import bitcrusherData from "./presets/bitcrusher-presets.json" with { type: "json" };
import { renderPresetOffline } from "./examples/apply-dsp-preset.js";

const preset = bitcrusherData.presets.find((p) => p.id === "gameboy");
const crushedBuffer = await renderPresetOffline(sourceAudioBuffer, preset);
```

全40プリセットの詳細パラメータ表（Robot Voice / 1982 SAM / Bitcrusher / Vocoder / Analog Horror / Voice Distorter）は [English README](../README.md) または [オンライン DSP ハンドブック](https://faddei-tools.gitbook.io/robot-voice-generator/) をご覧ください。

---

## ライセンスと商用利用

- **プリセット JSON & サンプルコード**: [MIT License](../LICENSE)
- **オンラインツールで書き出した音声**: 個人・商用（収益化 YouTube、インディーゲーム、ポッドキャスト等）ともに無料で利用可能です。詳細は [Commercial Use License](https://robotvoicemaker.com/license) をご確認ください。
