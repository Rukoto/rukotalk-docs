# モデル管理

`📦 モデル管理` タブでは、VOICE パイプラインで使用する各種外部 AI モデルの配置状態確認と管理を一元的に行います。

<div class="screenshot-frame">

![モデル管理タブ全体](/images/screen-voice-models.jpg)

<div class="screenshot-caption">「📦 モデル管理」タブ（配置状態の一覧・配布先案内・ドラッグ＆ドロップ導入対応）</div>
</div>

## クリーンなモデル管理方針

RukoTalk はライセンス・規約にクリーンな設計を徹底するため、**外部 AI モデルの本体同梱や勝手な自動ダウンロードを行いません**。

画面上では各モデルの配置状態（配置済み / 未配置）を確認でき、公式配布ページへのリンクと必要なファイル名のコピー機能を提供しています。また、配置済みモデルは稼働中・変換中の誤削除防止ガード付きで画面から安全にアンインストールできます。各配布ページでライセンス・利用条件をご確認のうえ、指定フォルダーへ配置してください。

## 必須・推奨・任意モデル一覧（`📦 モデル管理` 対象）

| 分類 | モデル / モジュール | 区分 | 主なファイル・容量・備考 |
| :--- | :--- | :---: | :--- |
| **AI 整音** | **`DPDFNet` / `GTCRN`** | <span class="rt-req rt-req--opt">ノイズ抑制時</span> | `dpdfnet2_48khz_hr.onnx` / 上位版 `dpdfnet8_48khz_hr.onnx` 等（`Apache-2.0` / `MIT`／本家のみ） |
| **AI 整音** | **`Zipformer`** | <span class="rt-req rt-req--opt">咳払い遮断時</span> | `model.int8.onnx` ＋ `class_labels_indices.csv`（`Apache-2.0`／本家のみ） |
| **STT** | **`Silero VAD`** | <span class="rt-req rt-req--builtin">標準内蔵</span> | `silero_vad.onnx`（`MIT`・本体同梱） |
| **STT** | **`Kanaria v1.0 INT8`** | <span class="rt-req rt-req--rec">基本推奨</span> | `encoder.q8.onnx` 等 4 ファイル・約 274 MB（`Apache-2.0`／高精度・高速確定／Lite 共通） |
| **STT** | **`Nemotron 3.5 Japanese`** | <span class="rt-req rt-req--opt">追加推奨</span> | `encoder.q8.onnx` 等 5 ファイル・約 638 MB（`OpenMDW-1.1`／途中表示・ハイブリッド／Lite 共通） |
| **STT** | **`SenseVoice Small INT8`** | <span class="rt-req rt-req--opt">多言語任意</span> | `model.int8.onnx` ＋ `tokens.txt`（日・英・中・韓・広東語対応・CPU 超高速／本家のみ） |
| **STT** | **`Whisper INT8`** | <span class="rt-req rt-req--opt">多言語任意</span> | `*encoder*.onnx` ＋ `*decoder*.onnx` ＋ `*tokens.txt`（多言語汎用／本家のみ） |
| **翻訳** | **`LFM2-350M-ENJP-MT`** | <span class="rt-req rt-req--rec">GGUF 推奨</span> | 推奨 `Q8_0` 約 379 MB / 軽量 `Q4_K_M` 約 229 MB（`LFM Open License v1.0`／本家のみ） |
| **RVC** | **`ContentVec`** | <span class="rt-req rt-req--must">RVC 必須</span> | `pytorch_model.bin`・約 189 MB（`MIT`・D&D 自動 ONNX 変換／本家のみ） |
| **RVC** | **`RMVPE`** | <span class="rt-req rt-req--rec">RVC 推奨</span> | `rmvpe.onnx`・約 181 MB（`MIT`・未導入時は内蔵 YIN 代用／本家のみ） |
| **RVC** | **`.pth → .onnx` 変換環境** | <span class="rt-req rt-req--opt">変換時のみ</span> | `Tools\RvcConverter`（専用 Python・`.onnx` のみ時は不要） |
| **RVC** | **学習済み声モデル** | <span class="rt-req rt-req--must">RVC 必須</span> | `.onnx` または `.pth`（各モデル規約準拠／本家のみ） |

## RVC ローカル ONNX 変換モジュール

`.pth` 形式の学習済み声モデルや `ContentVec`（`pytorch_model.bin` / `.safetensors`）を初めてローカル ONNX 変換する際は、ユーザー確認のうえで公式配布元から変換環境（ポータブル Python 3.13 / CPU 版 PyTorch / ONNX / NumPy）を `Tools\RvcConverter` へ自動構築します。

- ダウンロードファイルは SHA-256 ハッシュ検証を行います。
- 変換時は `torch.load(..., weights_only=True)` を強制し、悪意ある Pickle ペイロードによる任意コード実行を遮断する安全設計です。

::: warning RVC モデルの利用規約について
配信者自身の声や、ライセンス上派生学習が許可されたオープン音声データ（例: Irodori-TTS 等の許容ライセンス出力）から作成した自作 RVC モデル（`.onnx` / `.pth`）も、そのまま配置・変換して利用できます。ただし、第三者の音声を無断学習したモデルや、再学習を禁じる TTS ソフト（VOICEVOX / Aivis / CeVIO AI / VoiSona / A.I.VOICE / COEIROINK 等）の出力音声を学習元とした RVC モデルは各社規約で禁止されているため使用しないでください。詳細は [留意事項など](/notices) をご確認ください。
:::
