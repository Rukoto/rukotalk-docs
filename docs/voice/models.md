# モデル管理

`📦 モデル管理` タブでは、VOICE パイプラインで使用する各種外部 AI モデルの配置状態確認と管理を一元的に行います。

<div class="screenshot-frame">

![モデル管理タブ全体](/images/screen-voice-models.jpg)

<div class="screenshot-caption">「📦 モデル管理」タブ（配置状態の一覧・配布先案内・ドラッグ＆ドロップ導入対応）</div>
</div>

## クリーンなモデル管理方針

RukoTalk はライセンス・規約にクリーンな設計を徹底するため、**外部 AI モデルの本体同梱や勝手な自動ダウンロードを行いません**。

画面上では各モデルの配置状態（配置済み / 未配置）を確認でき、公式配布ページへのリンクと必要なファイル名のコピー機能を提供しています。各配布ページでライセンス・利用条件をご確認のうえ、指定フォルダーへ配置してください。

## 管理対象カテゴリー

| カテゴリー | 主な対象モデル |
| :--- | :--- |
| **音声認識（ASR）** | `Parakeet 0.6B` / `Nemotron 3.5 Streaming` |
| **音声 AI（整音・検知）** | `DPDFNet` / `GTCRN`（AI ノイズ抑制）、`Zipformer`（先読み咳払い検知） |
| **RVC ボイスチェンジャー** | `ContentVec` / `RMVPE` / 学習済み声モデル（`.onnx`・`.pth` のドラッグ＆ドロップ導入に対応） |
| **ローカル翻訳** | GGUF 翻訳モデル（`LFM2-350M-ENJP-MT` 等） |

## RVC ローカル ONNX 変換モジュール

`.pth` 形式の学習済み声モデルや `ContentVec`（`pytorch_model.bin` / `.safetensors`）を初めてローカル ONNX 変換する際は、ユーザー確認のうえで公式配布元から変換環境（ポータブル Python 3.11 / CPU 版 PyTorch / ONNX / NumPy）を `Tools\RvcConverter` へ自動構築します。

- ダウンロードファイルは SHA-256 ハッシュ検証を行います。
- 変換時は `torch.load(..., weights_only=True)` を強制し、悪意ある Pickle ペイロードによる任意コード実行を遮断する安全設計です。

::: warning RVC モデルの利用規約について
第三者の音声を無断学習したモデルや、TTS ソフトの出力音声を学習元とした RVC モデルは各社規約で禁止されています。詳細は [留意事項など](/notices) をご確認ください。
:::
