# RukoTalk Lite との違い

本家 **`RukoTalk`** は Ver.4.0.0 より、現代の配信環境と安全設計に合わせて **旧来の棒読みちゃん互換仕様（HTTP `50080` / TCP `50001` / `BouyomiChan.exe` 等）を切り離しました**。

そのため、**従来の棒読みちゃん互換を必要とする環境向けに、別エディションとして `RukoTalk Lite` を提供しています。**
なお、**NCV / わんコメ向けの公式専用プラグインは本家・Lite どちらでも共通で利用できます**（本家は HTTP / WebSocket `65109`、Lite は HTTP 接続で動作します）。

::: tip 選び方の基準
**基本は本家 `RukoTalk` をご利用ください。**
旧来の棒読みちゃん互換連携が必要な環境、または無償エンジン＋軽量 STT に絞って動かしたい環境では **`RukoTalk Lite`** をお選びください。
:::

## `RukoTalk Lite` が必要になるケース

本家 `RukoTalk` では非対応となった旧来互換機能を使う必要がある場合は **`RukoTalk Lite`** をご利用いただく必要があります。

- **棒読みちゃん互換（HTTP `50080` / TCP `50001` / `BouyomiChan.exe`）が必須の環境**
  - マルチコメントビューアや旧バージョンの NCV、棒読みちゃん連携を前提とした各種外部ツール・スクリプトをそのまま使い続けたい場合。
  - `BouyomiChan.exe` のプロセス検知・起動時自動起動・起動引数（`/Pause` `/Resume` `/Skip` `/Clear` `/Talk`）の転送を利用している場合。
  - 家庭内 2PC 配信で TCP サーバーの LAN 公開機能を利用したい場合。
- **ニコニコ生放送（NCV 単体）や軽量構成に絞って運用したい環境**
  - NCV 専用プラグイン・NCV コメントモニターおよび棒読みちゃん互換機能を活かしつつ、有償 TTS・マイク整音・RVC・翻訳・アバター連携・公開 API を省いた軽快な構成で運用したい場合（わんコメ専用プラグインも利用可能です）。

## 本家 `RukoTalk` でのみ利用できる機能

旧来の棒読みちゃん互換が不要であれば、以下の機能を備えた標準エディションの **本家 `RukoTalk`** をご利用ください（公式専用プラグインは Lite と共通で、本家では WebSocket リアルタイム転送にも対応します）。

- **WebSocket リアルタイム転送**: 公式プラグイン（`/ws/onecomme`・`/ws/ncv`）および OBS 音声字幕（`/ws/voice-subtitle`）の低遅延 WebSocket 連携
- **有償・クラウド音声合成エンジン（4 種）**: `Aivis Cloud API` / `VoiSona Talk` / `A.I.VOICE` / `CeVIO AI`
- **マイク整音・RVC・ループバック多言語字幕・翻訳**: 口元ケア・5 バンド声用 EQ・Vocal Rider・RVC（出力音質補正付き）・WASAPI ループバック多言語 STT・自分用デスクトップ字幕・GGUF / LLM / DeepL 翻訳
- **外部連携・自動化・統合演出**: VTube Studio / VMC / VRChat OSC 口パク・OBS Studio WebSocket 配信連動・クロスドメイン統合演出・公開 API v1 / MCP サーバー

## 機能比較表

<div class="rt-cmp-legend" aria-label="比較記号の凡例">
  <span><i class="rt-cmp rt-cmp--best">◎</i> 本家の強み・専用機能</span>
  <span><i class="rt-cmp rt-cmp--lite">◎</i> Lite の強み・専用機能</span>
  <span><i class="rt-cmp rt-cmp--ok">○</i> 共通対応</span>
  <span><i class="rt-cmp rt-cmp--no">✕</i> 非搭載</span>
</div>

| 項目 | RukoTalk（本家・標準） | RukoTalk Lite（旧来互換・軽量版） |
| :--- | :--- | :--- |
| **位置づけ** | 標準エディション（現代配信・統合運用向け） | 旧来互換が必要な環境・ニコ生（NCV 単体）向け |
| **実行ファイル / 保存先** | `RukoTalk.exe` / `%AppData%\RukoTalk` | `RukoTalkLite.exe` / `%AppData%\RukoTalkLite`（独立） |
| **公式専用プラグイン（NCV / わんコメ）** | <span class="rt-cmp rt-cmp--best">◎</span>**WS / HTTP（`65109`）両対応** | <span class="rt-cmp rt-cmp--ok">○</span>対応（本家と同一プラグイン／HTTP 接続） |
| **棒読みちゃん互換（50080 / 50001）** | <span class="rt-cmp rt-cmp--no">✕</span><span class="rt-cmp-muted">非搭載（Ver.4.0.0 で切り離し）</span> | <span class="rt-cmp rt-cmp--lite">◎</span>**対応**（`BouyomiChan.exe`・2PC LAN・起動引数転送） |
| **無償エンジン（4 種）＋ OS 標準音声** | <span class="rt-cmp rt-cmp--ok">○</span>対応 | <span class="rt-cmp rt-cmp--ok">○</span>対応 |
| **有償・クラウドエンジン（4 種）** | <span class="rt-cmp rt-cmp--best">◎</span>**対応**（Aivis Cloud / VoiSona / A.I.VOICE / CeVIO AI） | <span class="rt-cmp rt-cmp--no">✕</span><span class="rt-cmp-muted">非搭載</span> |
| **標準同梱辞書（13 辞書・19,000 語超）** | <span class="rt-cmp rt-cmp--ok">○</span>対応 | <span class="rt-cmp rt-cmp--ok">○</span>対応（本家と完全同一） |
| **アクション・イベント・キャスト・プロファイル・NCV モニター・TTS 音質調整** | <span class="rt-cmp rt-cmp--ok">○</span>対応 | <span class="rt-cmp rt-cmp--ok">○</span>対応 |
| **ローカル文字起こし（STT）・字幕・声当て** | <span class="rt-cmp rt-cmp--best">◎</span>**WS 字幕・ループバック多言語・自分用オーバーレイ対応** | <span class="rt-cmp rt-cmp--ok">○</span>対応（HTTP 字幕・SRT・Webhook・声当て） |
| **マイク整音（口元ケア・EQ・Vocal Rider）・RVC（出力補正付き）** | <span class="rt-cmp rt-cmp--best">◎</span>**対応** | <span class="rt-cmp rt-cmp--no">✕</span><span class="rt-cmp-muted">非搭載</span> |
| **多言語翻訳（GGUF / LLM / DeepL）** | <span class="rt-cmp rt-cmp--best">◎</span>**対応** | <span class="rt-cmp rt-cmp--no">✕</span><span class="rt-cmp-muted">非搭載</span> |
| **VTube Studio / VMC / VRChat OSC 連携** | <span class="rt-cmp rt-cmp--best">◎</span>**対応** | <span class="rt-cmp rt-cmp--no">✕</span><span class="rt-cmp-muted">非搭載</span> |
| **OBS WebSocket 配信連動・クロスドメイン統合演出** | <span class="rt-cmp rt-cmp--best">◎</span>**対応** | <span class="rt-cmp rt-cmp--no">✕</span><span class="rt-cmp-muted">非搭載</span> |
| **公開 API v1・MCP サーバー** | <span class="rt-cmp rt-cmp--best">◎</span>**対応** | <span class="rt-cmp rt-cmp--no">✕</span><span class="rt-cmp-muted">非搭載</span> |

## 必要なモジュール・追加が推奨されるモジュール

本家・Lite ともに、**本体 ZIP 展開＋`.NET 10.0 Desktop Runtime (x64)` だけ** で基本動作します（OS 標準音声専用モードなら外部エンジン不要）。使う機能に応じて以下のランタイム・追加モジュールを導入してください。

| モジュール / ランタイム | 区分 | 本家 | Lite | 用途・目安容量 |
| :--- | :---: | :---: | :---: | :--- |
| **`.NET 10.0 Desktop Runtime (x64)`** | <span class="rt-req rt-req--must">必須</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | アプリ本体の起動に必須（未導入時は起動時に案内） |
| **`VC++ 2015–2022 (x64)`** | <span class="rt-req rt-req--must">VOICE 必須</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | ローカル STT・RVC・ローカル翻訳 GGUF 利用時に必須（要 AVX2 CPU） |
| **`.NET Framework 4.8`** | <span class="rt-req rt-req--builtin">OS 標準</span> | <span class="rt-cmp rt-cmp--best rt-cmp--solo">◎</span> | <span class="rt-cmp rt-cmp--no rt-cmp--solo">✕</span> | 本家の商用 COM（CeVIO AI / A.I.VOICE）用（Win 10/11 標準搭載） |
| **公式プラグイン（NCV / わんコメ）** | <span class="rt-req rt-req--rec">強く推奨</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | アプリ同梱。初回ダイアログまたは設定から導入（高精度除外・固定キャスト等） |
| **外部音声合成エンジン** | <span class="rt-req rt-req--rec">推奨</span> | <span class="rt-cmp rt-cmp--best rt-cmp--solo">◎</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | 本家は有償/クラウド含む 8 種、Lite は無償 4 種（未導入時は OS 標準音声で代用可） |
| **仮想オーディオ（`VB-Cable` 等）** | <span class="rt-req rt-req--rec">推奨</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | OBS とモニターの分離、整音・RVC 出力、2 人コラボ用サブ入力に推奨 |
| **`Silero VAD`** | <span class="rt-req rt-req--builtin">標準内蔵</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | 発話区間検出（`silero_vad.onnx`）。本体同梱のため追加導入不要 |
| **`Kanaria v1.0 INT8`** | <span class="rt-req rt-req--rec">STT 推奨</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | ローカル文字起こしの基本推奨モデル（約 274 MB・4 ファイル D&D 導入） |
| **`Nemotron 3.5 Japanese`** | <span class="rt-req rt-req--opt">STT 任意</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | <span class="rt-cmp rt-cmp--ok rt-cmp--solo">○</span> | 途中表示・Kanaria ハイブリッド運用向け（約 638 MB・5 ファイル D&D 導入） |
| **AI 整音（`DPDFNet` / `Zipformer`）** | <span class="rt-req rt-req--opt">機能別</span> | <span class="rt-cmp rt-cmp--best rt-cmp--solo">◎</span> | <span class="rt-cmp rt-cmp--no rt-cmp--solo">✕</span> | AI ノイズ抑制および先読み咳払い遮断を利用する場合のみ導入 |
| **RVC 基盤（`ContentVec` / `RMVPE`）** | <span class="rt-req rt-req--opt">RVC 時</span> | <span class="rt-cmp rt-cmp--best rt-cmp--solo">◎</span> | <span class="rt-cmp rt-cmp--no rt-cmp--solo">✕</span> | `ContentVec`（必須・約 189 MB）＋声モデル必須、`RMVPE`（約 181 MB）推奨。`.pth` 変換時のみ Python 環境自動構築 |
| **ローカル翻訳（`LFM2-350M`）** | <span class="rt-req rt-req--opt">翻訳時</span> | <span class="rt-cmp rt-cmp--best rt-cmp--solo">◎</span> | <span class="rt-cmp rt-cmp--no rt-cmp--solo">✕</span> | ローカル日英翻訳 GGUF（推奨 `Q8_0` 約 379 MB / 軽量 `Q4_K_M` 約 229 MB） |

※ 外部 AI モデルの入手先・ライセンス・ドラッグ＆ドロップ導入手順は、アプリ内の `📦 モデル管理` タブおよび [モデル管理](/voice/models) ページで一覧確認できます。

## RukoTalk Lite での接続方法

### 1. 公式専用プラグイン連携（NCV / わんコメ）
- Lite でも本家と同一の公式専用プラグインをそのまま利用できます。
- 初回起動時の導入ダイアログ、または `⚙️ テキスト設定` ＞ `🔌 プラグイン連携` からワンクリックで導入できます（二重読み上げ防止のため、導入時はコメントビューアー側の標準読み上げ設定をオフにしてください）。
- NCV（`.NET 10` 版 α228 以降）ではコテハン・匿名［なふだ無し］判定・NG 共有レベル・自枠広告／ギフト除外・NCV コメントモニターをフル活用できます。

### 2. 棒読みちゃん互換連携（HTTP / TCP / `BouyomiChan.exe`）
旧バージョンの NCV・マルチコメントビューア・棒読みちゃん互換送信を行う各種ツールでは、プラグイン未導入のまま従来どおり動作します。

- **HTTP**: `http://localhost:50080/Talk`
- **TCP Socket**: ポート `50001`（16bit バイナリプロトコル・既定ローカル限定／家庭内 2PC 向け LAN 公開設定あり）
- **NCV 連携ブリッジ**: NCV の「棒読みちゃんの場所」にフォルダー内の `BouyomiChan.exe` または `RukoTalkLite.exe` を指定
- **起動引数転送**: `/Pause` `/Resume` `/Skip` `/Clear` `/Talk` を実行中の RukoTalk Lite へ自動転送

::: info 動作環境（Lite 版）
Lite 版は `.NET 10.0 Desktop Runtime (x64)` のみで動作します（`.NET Framework 4.8` ワーカーや DirectX 12 GPU は不要）。ローカル文字起こし（STT）を利用する場合のみ `VC++ 2015–2022 再頒布可能パッケージ (x64)` と AVX2 対応 CPU が必要です。
:::
