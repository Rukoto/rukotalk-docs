# 画面の見方と共通操作

RukoTalk のウィンドウ構成と、`TEXT` / `VOICE` 共通で使用できるヘッダー操作について説明します。

<div class="screenshot-frame">

![RukoTalk メイン画面全体（TEXT 表示時）](/images/screen-text-talk.jpg)

<div class="screenshot-caption">メイン画面全体（最上部にルート スイッチ・ミュート・手動発話・稼働ステータスを配置）</div>
</div>

## ヘッダー領域（画面最上部）

画面上部のヘッダーには、ルート切替・ミュート・手動発話・稼働ステータスが集約されています。

### ルート スイッチ（`TEXT` / `VOICE`）

操作するタブ群を **<span class="route-tag route-tag--text">TEXT</span>** と **<span class="route-tag route-tag--voice">VOICE</span>** で切り替えます。

::: tip 2 つのパイプラインは独立して同時稼働します
ルート スイッチは「表示・設定する画面の切り替え」であり、動作モードの排他切替ではありません。たとえば `VOICE` 画面を開いている間も、裏側で `TEXT` のコメント読み上げは継続します。
:::

### 読み上げミュート ＆ マイクミュート

- **読み上げミュート（スピーカーアイコン）**: ワンクリックで TEXT パイプラインの読み上げ出力をミュートします。
- **マイクミュート（マイクアイコン）**: ワンクリックで VOICE パイプラインの共通マイクおよび送出先をミュートします。
- 各ボタン右側の `▾`（または右クリック）から **グローバルホットキー** を設定できます。ゲームフルスクリーン中やタスクトレイ格納中でも、トグル切替またはミュート専用／解除専用の分離操作が可能です（`F1`〜`F24`・`Pause`・`ScrollLock` 単体、または `Ctrl` / `Alt` 併用対応）。

### 手動発話ミニウィンドウ（`💬 発話`）

配信中に自分の言葉をテキスト入力して即座に発声させるためのミニウィンドウを開閉します（ホットキーによる呼び出しにも対応）。

- **コンパクト表示**: 常時最前面（Topmost）の 1 行入力バー。
- **詳細表示**: 専用声質、専用出力先デバイス（通話用仮想マイク等をコメント読み上げと分離指定可）、個別音声パラメーターを展開して調整できます。
- コメント受信キューとは独立して再生されるため、コメント混雑中でも割り込んで発声できます。

<div class="screenshot-pair">
  <div class="screenshot-frame screenshot-frame--compact">

![手動発話ミニウィンドウ（詳細表示）](/images/screen-manual-talk-detail.png)

  <div class="screenshot-caption">詳細表示（声質・出力先・パラメーター調整）</div>
  </div>
  <div class="screenshot-frame screenshot-frame--compact">

![手動発話ミニウィンドウ（簡略表示）](/images/screen-manual-talk-compact.png)

  <div class="screenshot-caption">簡略表示（常時最前面の 1 行入力バー）</div>
  </div>
</div>

### 稼働ステータス（ヘッダー右側）

選択中のルートに応じて、必要な稼働状態と **RAM / VRAM 消費量** が表示されます。

- **TEXT 表示時**: 互換サーバー状態（HTTP / TCP）、音声合成エンジンの接続状態、クイック ON / OFF ポップアップ（無償・有償・OS 標準音声専用モード）、再接続ボタン。
- **VOICE 表示時**: 音声出力（整音・RVC）、文字起こし（STT）、VTube 連携の稼働状態。

<div class="screenshot-frame">

![ヘッダー右上のエンジン状態ポップアップ](/images/screen-engine-popup.jpg)

<div class="screenshot-caption">エンジン状態メニュー（無償・有償・OS 標準音声専用モードをワンクリックで切り替え）</div>
</div>

## ナビゲーションタブバー

- **左側**: 選択中のルートに応じたタブ（`TEXT` 9 タブ / `VOICE` 5 タブ）が並びます。
- **右端固定**: どちらのルートからでも共通でアクセスできる **`⚙️ システム・情報`** タブが配置されています。
