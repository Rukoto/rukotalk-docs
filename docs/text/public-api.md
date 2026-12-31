# 公開 API v1・MCP サーバー

RukoTalk Ver.4.0.0 以降では、配信オーバーレイ・外部自動化ツール・AI エージェント（Read-Only MCP）から RukoTalk の TTS・ライブ字幕・切り抜きチャプター・翻訳・辞書機能を安全に連携できる **公開 API v1（REST / WebSocket / SSE）** および **MCP サーバー** を搭載しています。

::: warning 既定 OFF・ローカル ループバック限定
公開 API v1 および MCP サーバーは初期状態で **無効（OFF）** です。
利用する場合は <span class="ui-label">「⚙️ システム・情報」</span>→<span class="ui-label">「🌐 サーバー ＆ 外部連携」</span>→<span class="ui-label">「🌐 公開 API」</span> から明示的に有効化し、最小権限の Bearer トークンを発行してください。
また、すべてのエンドポイントはローカル ループバック（`127.0.0.1` / `::1`）限定で動作し、外部ネットワークからの接続は拒否されます。
:::

<div class="diagram-frame">
<span class="rt-zoom-pill" aria-hidden="true">クリックで拡大</span>

![RukoTalk 公開 API v1・MCP セキュリティ構成図](/images/public-api-arch.svg)

<div class="diagram-caption">公開 API v1・MCP のセキュリティゲートと Zero-Metadata 完全隔離</div>
</div>

## クイックスタート

1. `⚙️ システム・情報` タブの **「🌐 サーバー ＆ 外部連携」** カードから **「🌐 公開 API」** ボタンを開きます。
2. **「公開 API v1（REST / WebSocket / SSE）を有効にする」** を ON にします（AI エージェントから参照する場合は **「MCP サーバー（POST /mcp/v1）を有効にする」** も ON にします）。
3. **「API トークン管理」** タブでクライアント名と必要最小限のスコープを選び、**「トークン発行」** をクリックします（`rkt_...` は 1 回のみ表示されます）。
4. **「保存」** をクリックすると、標準ポート **`65109`** で待ち受けが開始されます。

```powershell
curl.exe -H "Authorization: Bearer rkt_YOUR_TOKEN" http://127.0.0.1:65109/api/v1/health
```

### オフライン Playground ＆ OpenAPI 3.1

公開 API が有効な間、外部 CDN 通信なしの完全オフライン環境で対話型ドキュメントと仕様 JSON を参照できます。

- **オフライン Playground**: `http://127.0.0.1:65109/api/v1/docs`
- **OpenAPI 3.1 スキーマ**: `http://127.0.0.1:65109/api/v1/openapi.json`
- **自動発見ファイル**: 起動中は `%AppData%\RukoTalk\runtime.json` に現在のポート・エンドポイント情報が出力されます（トークン等の秘密情報は含まれません）。

## 認証・スコープ・配信事故防止ガード

- **Bearer 認証 ＆ DPAPI 保護**: すべての保護エンドポイントは `Authorization: Bearer rkt_...` ヘッダーで認証します（クエリ文字列へのトークン指定は漏洩防止のため常に `400` で拒否）。トークンは `%AppData%\RukoTalk\public_api_auth.dat` に Windows DPAPI で暗号化保存されます。
- **CORS / Origin 厳格化 ＆ Cross-Site 防御**: ループバック（`127.0.0.1` / `localhost`）以外の外部 Web オリジン（`http` / `https`）および個別 ID 指定のブラウザー拡張機能スキーム（`chrome-extension://`・`moz-extension://`・`safari-web-extension://`）は、「追加許可オリジン」へ明示登録した場合のみ受け付けます（ワイルドカード `*` 不可・未許可の `Sec-Fetch-Site: cross-site` 要求は拒否）。
- **二層レート制限**: 全体枠（既定 120 回/分）に加え、発話・字幕・翻訳・辞書更新専用の厳しめ書き込み枠（既定 20 回/分）を別枠で適用します。
- **クラウド課金・正規表現の既定ブロック**: クラウド従量課金 TTS の発話、外部クラウド翻訳 API（二重同意ガード）、正規表現による辞書登録は既定でブロックされます。
- **ヘッダー緊急遮断（`API 遮断`）**: 公開 API 有効時はメイン画面ヘッダーに `API 遮断` ボタンが表示され、ワンクリックで公開 API / MCP を即 OFF にして稼働中の公開 API WebSocket / SSE 接続のみを強制切断できます（公式プラグインや OBS 字幕には影響しません）。

| スコープ | 用途 |
| :--- | :--- |
| `read` | 状態・エンジン・話者・キャスト・キュー・字幕・チャプター・辞書参照、SSE / WS 購読 |
| `tts:write` | 発話投入・一時停止・再開・ミュート・解除・スキップ・全消去 |
| `subtitle:write` | ライブ字幕送出・スタイル更新・字幕消去・切り抜きチャプター記録 |
| `translate:run` | テキスト翻訳実行（外部クラウド翻訳は二重同意時のみ許可） |
| `dictionary:write` | ユーザー単語辞書・音声認識補正辞書の登録／更新（2 文字以上必須） |
| `control:write` | 配信プロファイル切替・マイク／STT／RVC 制御・クロスドメイン統合演出の直接発火 |
| `mcp` | Read-Only MCP サーバー（`/mcp/v1`）専用。**書き込み系スコープとは同時付与不可（構造的排他）** |

## 上流規約保護（Zero-Metadata 完全隔離）

コメントビューアー（わんコメ / NCV）の利用規約を厳守し、視聴者コメントの再配信や API プロキシ化を構造的に防ぐため、以下を徹底しています。

- キュー参照・WebSocket / SSE イベント・MCP のすべてにおいて、**コメントビューアー由来のタスクは本文・投稿者名・ID だけでなく存在や件数自体も完全不可視**です。
- 公開 API からは **公開 API 自身が投入したタスクのみ** 参照・スキップ・クリアできます。
- キャスト一覧では視聴者ユーザー ID を一切開示せず、エンジン状態参照でも商用エディターの自動起動やクラウドプローブ通信を行いません。

## 主なエンドポイント構成

### REST API v1（`/api/v1/...`）

| 分類 | 主なパス | 概要 |
| :--- | :--- | :--- |
| **System / Docs** | `GET /api/v1/health`, `/info`, `/engines`, `/voices`, `/casts`, `/openapi.json`, `/docs` | 稼働状態・キャッシュ済みエンジン状態（無償/ローカル HTTP TTS/有償/クラウド全 10 エンジン）・話者・キャスト・仕様取得 |
| **TTS** | `GET /api/v1/tts/queue`, `POST /api/v1/tts/speak`, `/pause`, `/resume`, `/mute`, `/unmute`, `/skip`, `/clear` | 公開 API 由来キューの確認・発話投入（`interruptTag` / `replaceExisting` による同一タグ差し替え対応）・再生制御 |
| **Subtitles** | `GET/DELETE /api/v1/subtitles`, `GET/POST/DELETE /api/v1/subtitles/{channel}`, `PATCH .../style` | OBS 音声字幕の送出・スタイル変更（`standard` / `pop` / `cinema` / `neon` / `frosted` / `cutout` / `custom`・`maxLines`・`minHoldSeconds`）・消去（2 段コラボレーン対応） |
| **Chapters** | `GET /api/v1/chapters`, `POST /api/v1/chapters/mark` | 切り抜きチャプター記録の一覧参照（`read`）と現在時刻ピン留め（`subtitle:write`・自声／手動由来のみ） |
| **Profiles** | `GET /api/v1/profiles`, `POST /api/v1/profiles/switch` | 保存済み配信プロファイル一覧の参照（`read`）と切替（`control:write`） |
| **OBS / Control** | `GET /api/v1/obs/status`, `GET /api/v1/control/state`, `POST /api/v1/control/action` | キャッシュ済み OBS 連動状態・配信コントロール状態の参照（`read`）とマイク／STT／RVC 制御（`control:write`） |
| **Effects** | `GET /api/v1/effects`, `POST /api/v1/effects/trigger` | クロスドメイン統合演出（言霊ギミック）ルール一覧の参照（`read`）と公開 API 許可済みルールの発火（`control:write`） |
| **Translation / Dictionary** | `POST /api/v1/translate`, `GET/POST /api/v1/dictionary/words`, `/dictionary/asr` | テキスト翻訳・単語辞書／ASR 補正辞書の検索と登録 |
| **SSE** | `GET /api/v1/events/stream` | `Last-Event-ID`（CORS ヘッダー許可済み） / `sinceSeq` リプレイ・既知トピック検証（最大 32 パターン）対応のリアルタイムイベント配信 |

### WebSocket 統合チャンネル（`ws://127.0.0.1:65109/ws/v1`）

- Upgrade ヘッダー認証（Node.js / Python / C# 向け）および初回 `auth` フレーム認証（ブラウザー / OBS 向け）に対応します（未認証待機セッションには独立した同時接続上限［既定 4］と認証タイムアウトが適用され、トークン失効や `API 遮断` 時は即時切断されます）。
- `subscribe`（`sinceSeq` リプレイ・既知トピック検証対応、最大 32 パターン）で `tts.*` / `stt.*` / `subtitle.*` / `engine.health` / `audio.level` / `profile.switched` / `obs.*` / `control.state` / `effect.triggered` を購読でき、双方向 RPC（`tts.speak`・`subtitle.publish`・`subtitle.clear`［`lane: "main" | "sub"` 対応］等）も実行できます。

### MCP サーバー（`POST /mcp/v1` / 完全 Read-Only）

Model Context Protocol（Streamable HTTP / JSON-RPC 2.0）に準拠し、AI エージェントによる安全な状態診断・辞書検索向けに **11 リソース・12 ツール（完全 Read-Only）** を提供します。

- **リソース（11 種）**: `rukotalk://info`, `rukotalk://engines`, `rukotalk://voices`, `rukotalk://casts`, `rukotalk://tts/queue`, `rukotalk://subtitles`, `rukotalk://profiles`, `rukotalk://obs/status`, `rukotalk://control/state`, `rukotalk://chapters`, `rukotalk://effects`
- **ツール（12 種）**: `rukotalk_get_status`, `rukotalk_list_voices`, `rukotalk_list_casts`, `rukotalk_get_queue`, `rukotalk_get_subtitles`, `rukotalk_list_dictionary_words`, `rukotalk_list_asr_dictionary`, `rukotalk_list_profiles`, `rukotalk_get_obs_status`, `rukotalk_get_control_state`, `rukotalk_list_chapters`, `rukotalk_list_effects`
- Claude Code / Claude Desktop / Cursor / VS Code / Antigravity 向けの設定 JSON は、アプリ内の公開 API 設定ダイアログ **「MCP ＆ 接続ガイド」** タブからワンクリックでコピーできます。

## 外部自動化ツール連携レシピ ＆ 軽量 CLI

RukoTalk 本体に汎用スクリプトエンジンを内蔵する代わりに、`Streamer.bot` / `SAMMI` / `Elgato Stream Deck` / `VoiceAttack` などの外部自動化ツールから公開 API v1 を手軽に呼び出せるスニペットと連携レシピを用意しています。

::: tip トークン保護の推奨手順（環境変数参照）
画面共有や設定ファイル共有時の誤露出を防ぐため、自動化スクリプトへトークンを直書きせず、Windows のユーザー環境変数 `RUKOTALK_TOKEN` へ保存して参照してください（例: `setx RUKOTALK_TOKEN "rkt_..."`）。
アプリ内の **「MCP ＆ 接続ガイド」** タブおよびオフライン Playground（`/api/v1/docs`）の **「PowerShell コピー」「curl コピー」** ボタンは、常に環境変数参照形式（`$env:RUKOTALK_TOKEN` / `%RUKOTALK_TOKEN%`）で出力します。
:::

### PowerShell 1 行呼び出し例

```powershell
# 単発発話 (要 tts:write / 同一タグの待機中発話を差し替え)
Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:65109/api/v1/tts/speak" `
  -Headers @{ Authorization = "Bearer $env:RUKOTALK_TOKEN" } `
  -ContentType "application/json; charset=utf-8" `
  -Body ([System.Text.Encoding]::UTF8.GetBytes('{"text":"配信を開始します！","interruptTag":"announce","replaceExisting":true}'))

# 配信プロファイル切替 (要 control:write)
Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:65109/api/v1/profiles/switch" `
  -Headers @{ Authorization = "Bearer $env:RUKOTALK_TOKEN" } `
  -ContentType "application/json; charset=utf-8" `
  -Body ([System.Text.Encoding]::UTF8.GetBytes('{"name":"ゲーム"}'))

# 切り抜きチャプター記録 (要 subtitle:write)
Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:65109/api/v1/chapters/mark" `
  -Headers @{ Authorization = "Bearer $env:RUKOTALK_TOKEN" } `
  -ContentType "application/json; charset=utf-8" `
  -Body ([System.Text.Encoding]::UTF8.GetBytes('{"label":"神プレイ"}'))
```

### 主な外部ツール別の連携パターン

| ツール | おすすめ連携方式 | 主な用途 |
| :--- | :--- | :--- |
| **Elgato Stream Deck** | 「システム ＞ 開く」から PowerShell（`-WindowStyle Hidden`）または `curl.exe` を起動 | プロファイル切替・チャプター記録・マイク/STT トグル・定型アナウンス発話 |
| **Streamer.bot** | C# `Execute C# Code` サブアクションで `Environment.GetEnvironmentVariable("RUKOTALK_TOKEN")` を読み込み `HttpClient` 送信 | タイマー告知・OBS シーン連動演出・統合演出（`/api/v1/effects/trigger`）発火 |
| **SAMMI** | `HTTP Request`（`127.0.0.1:65109`）または `Command Line` 経由の PowerShell 実行 | 配信ボタン盤からの単発発話・プロファイル切替・クロスドメイン演出発火 |
| **VoiceAttack** | `Run an Application`（`Window Style: Hidden`）で PowerShell コマンドを実行 | ゲーム／VR 中の音声コマンドによるチャプターピン留め・ミュート切替 |

アプリ内の **「⚙️ システム・情報」＞「🌐 公開 API」＞「MCP ＆ 接続ガイド」** タブ下部の **「外部自動化 ＆ 軽量 CLI スニペット」**、またはオフライン Playground（`http://127.0.0.1:65109/api/v1/docs`）の **「自動化レシピ ＆ CLI」** タブから、各ツール向けの雛形をそのままコピーして利用できます。
