# インストールと起動

RukoTalk を導入して起動するまでの手順と、動作環境について説明します。

## 動作環境

| 項目 | 要件 |
| :--- | :--- |
| **対応 OS** | Windows 10（64-bit） / Windows 11 |
| **必須ランタイム** | `.NET 10.0 Desktop Runtime (x64)` |
| **商用 COM 連携用** | `.NET Framework 4.8`（Windows 10 / 11 に標準搭載・**本家のみ／Lite 版は不要**） |
| **VOICE 系 AI 機能用** | `Microsoft Visual C++ 2015–2022 再頒布可能パッケージ (x64)`（STT・RVC・ローカル翻訳 GGUF 利用時に必要） |
| **CPU 要件（STT 利用時）** | **AVX2 対応 CPU**（非対応 CPU では起動前に安全のため停止し案内を表示） |
| **GPU 要件（RVC DirectML 時）** | **DirectX 12 対応 GPU** 推奨（非対応環境・異常時は CPU モードへ切替可） |

::: info .NET 10.0 デスクトップ ランタイムについて
初回起動時にランタイムが必要と表示された場合は、Microsoft 公式サイトより **「.NET 10.0 デスクトップ ランタイム (x64)」** をダウンロードしてインストールしてください。
:::

## 必須モジュール・追加推奨モジュール早見表

| 区分 | モジュール / ソフト | 用途・補足 |
| :---: | :--- | :--- |
| <span class="rt-req rt-req--must">必須</span> | **`.NET 10.0 Desktop Runtime (x64)`** | アプリ本体を起動するために必須 |
| <span class="rt-req rt-req--must">VOICE 必須</span> | **`Microsoft Visual C++ 2015–2022 (x64)`** | STT・RVC・ローカル翻訳 GGUF を利用する場合に必須（未導入だと DLL 読み込みエラー） |
| <span class="rt-req rt-req--builtin">標準内蔵</span> | **標準辞書（13 辞書）・`Silero VAD`・公式プラグイン** | 配布 ZIP に同梱済み（そのまま利用・導入可） |
| <span class="rt-req rt-req--rec">強く推奨</span> | **わんコメ / NCV 公式専用プラグイン** | 初回ダイアログまたは設定タブからワンクリック導入 |
| <span class="rt-req rt-req--rec">推奨</span> | **音声合成エンジン（VOICEVOX / AivisSpeech 等）** | 外部エンジン未導入でも `OS 標準音声専用モード` で即動作可（本家は OpenAI 互換ローカル HTTP TTS 連携も対応） |
| <span class="rt-req rt-req--rec">推奨</span> | **仮想オーディオケーブル（`VB-Cable` 等）** | OBS とモニターの 2 系統分離・マイク整音/RVC 送出・2 人コラボ入力に推奨 |
| <span class="rt-req rt-req--opt">機能別</span> | **外部 AI モデル（`Kanaria` / `DPDFNet` / `ContentVec` 等）** | VOICE 機能を使う場合のみ [モデル管理](/voice/models) から個別導入 |

## 導入手順

1. 配布 ZIP ファイルを任意のフォルダーへすべて展開（解凍）します。
2. 展開したフォルダー内の `RukoTalk.exe` をダブルクリックして起動します。
3. わんコメ / NCV をご利用の場合は、**初回起動時の専用プラグイン導入ダイアログ**（または [テキスト設定](/text/settings) ＞ `🔌 プラグイン連携`）から専用プラグインを導入します。

::: tip 棒読みちゃん互換連携（HTTP 50080 / TCP 50001 / `BouyomiChan.exe`）が必要な場合
Ver.4.0.0 より、本家 RukoTalk は独自 HTTP / WebSocket サーバー（`65109`）＋専用プラグイン運用へ移行しました。棒読みちゃん互換連携が必要な場合は、軽量エディションの **[RukoTalk Lite](/guide/lite)** をご利用ください。
:::

### 同梱ファイル・フォルダーに関する注意

`RukoTalk.exe` と同じフォルダーに配置されている以下のファイル・フォルダーは、移動や削除をせずそのまま維持してください。

- `RukoTalk.ComWorker.exe` — 商用 COM エンジン連携用ワーカー
- `Workers\Rvc` — RVC 音声変換用分離ワーカー
- `Dic` — 標準の配信特化型辞書データ（13 辞書・19,000 語超）
- `Models` — 音声区間検出（Silero VAD）および認識補正用初期定義
- `blocked_words.json` — ボイス発話用の禁止語句定義
- `LICENSE.txt` / `THIRD-PARTY-NOTICES.txt` — ライセンス表記

### Windows SmartScreen が表示された場合

個人開発アプリのため、初回起動時に「Windows によって PC が保護されました」と表示される場合があります。画面内の **「詳細情報」** をクリックし、**「実行」** を選択して起動してください。

## ユーザーデータの保存先

設定・単語辞書・アクセント・アクション・イベント通知・キャスト編成などのユーザーデータは、以下のフォルダーへ自動保存されます。

```text
%AppData%\RukoTalk
```

- 設定変更は即時自動保存されます。
- アプリ本体を新しいバージョンへ差し替えても、ユーザーデータはそのまま引き継がれます。
- データを完全に削除してアンインストールしたい場合は、[システム・情報](/system/info) タブのアンインストール支援機能をご利用ください。
