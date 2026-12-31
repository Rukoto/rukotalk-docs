<script setup lang="ts">
import { computed, ref } from 'vue'

type ChangeTag = 'all' | 'new' | 'improve' | 'breaking' | 'fix' | 'security'

interface ChangeEntry {
  tag: Exclude<ChangeTag, 'all'>
  text: string
  detail?: string
}

interface ReleaseItem {
  version: string
  date: string
  title: string
  summary: string
  isLatest?: boolean
  changes: ChangeEntry[]
}

const tagMeta: Record<Exclude<ChangeTag, 'all'>, { label: string; cls: string }> = {
  new: { label: '新機能', cls: 'rt-badge--new' },
  improve: { label: '改善', cls: 'rt-badge--improve' },
  breaking: { label: '分離・変更', cls: 'rt-badge--breaking' },
  fix: { label: '修正・安定化', cls: 'rt-badge--fix' },
  security: { label: 'セキュリティ', cls: 'rt-badge--security' }
}

const filterTabs: Array<{ id: ChangeTag; label: string }> = [
  { id: 'all', label: 'すべて' },
  { id: 'new', label: '新機能' },
  { id: 'breaking', label: '分離・変更' },
  { id: 'improve', label: '改善' },
  { id: 'security', label: 'セキュリティ' },
  { id: 'fix', label: '修正・安定化' }
]

const releases: ReleaseItem[] = [
  {
    version: '4.5.0',
    date: '2026-12-30',
    title: '出力音質強化 3 本柱・WASAPI ループバック多言語字幕・自分用オーバーレイ・統合演出',
    summary: 'TTS 読み上げ／マイク整音／RVC 出力の 3 領域を外部モジュール不要の純 C# DSP で底上げし、アプリ別ループバック多言語字幕・自分用カンペ字幕オーバーレイ・クロスドメイン統合演出・公開 API / MCP 制御拡張・トレイプロファイル切替を統合した大型アップデートです。',
    isLatest: true,
    changes: [
      {
        tag: 'new',
        text: 'TTS 出力整音（前後無音スマートトリム＋モデル別トーン補正）を搭載（本家・Lite 共通）',
        detail: '「⚙️ テキスト設定 ＞ 🎛️ 音質・無音調整」から、語頭 12 ms・語尾 30 ms を残す前後無音スマートトリミング＆マイクロフェードと、モデル別 4 軸トーン補正（温かみ／明瞭さ／サ行抑え／質感・まとまり、5 種プリセット、安全リミッター -1.0 dBFS、素通し A/B 比較）を調整できます。未設定モデルは完全素通しです。'
      },
      {
        tag: 'new',
        text: 'マイク口元ケア（吹かれ軽減・リップノイズ除去）＆ 自動音量追従（Vocal Rider）を追加（本家限定）',
        detail: '「🎙️ マイク設定」に遅延ゼロの吹かれ軽減（De-plosive）、サ行自動保護付きリップノイズ除去（De-click）、および K-weighting 基準で発話音量を目標 dB へ緩やかに揃える自動音量追従（Vocal Rider・無音ホールド付き）を本体単体 DSP で搭載しました（すべて既定 OFF）。'
      },
      {
        tag: 'new',
        text: 'RVC 出力音質補正（こもり・硬さ緩和・高域エアー）を追加（本家限定）',
        detail: 'RVC ボコーダー特有の 220 Hz こもり（De-Mud）、3.3 kHz 金属的な硬さ（De-Harsh）、6.5 kHz 以上の高域の細り（Air Exciter・無音/サ行保護付き）を遅延ゼロの純 C# DSP で補正できます。本番出力・ループ試聴ともに即時反映され、RVC おすすめ整音プリセットおよび右クリック個別リセットに対応します。'
      },
      {
        tag: 'new',
        text: 'WASAPI ループバック STT・多言語オフライン ASR・自分用デスクトップ字幕オーバーレイを追加（本家限定）',
        detail: '再生デバイス単位および特定アプリ（プロセス）単位の WASAPI ループバックを STT サブ入力へ直接取り込み可能に。SenseVoice Small INT8 / Whisper INT8 による多言語オフライン認識、および OBS/画面共有から自動除外される半透明の自分用カンペ字幕オーバーレイ（原文/訳文/2 段・クリック透過・SRT 保存）を搭載しました。'
      },
      {
        tag: 'new',
        text: 'クロスドメイン統合演出（言霊ギミック）・公開 API / MCP 制御拡張・外部自動化スニペット・トレイプロファイル切替を搭載',
        detail: '自声 STT キーワード・咳払い・OBS シーン・ホットキー・公開 API を起点に SE・専用ボイス・VTS 表情・VRChat OSC・OBS ソース一時表示・特別字幕を一括発火できます（本家限定）。また最小権限スコープ control:write・MCP Read-Only 参照拡張・外部自動化ツール（Streamer.bot / SAMMI / Elgato Stream Deck / VoiceAttack・PowerShell / curl.exe）向けの環境変数参照スニペット生成、およびタスクトレイ右クリックからの配信プロファイル切替（本家・Lite 共通）を追加しました。'
      },
      {
        tag: 'new',
        text: 'テキスト変換パイプライン検証（ドライラン）＆ 未登録ローマ字・英単語読み補助を追加',
        detail: '「📖 単語辞書」右上の「🔍 変換テスト...」から、外部 API 通信ゼロでタグ解析・辞書置換・拡張辞書（##）スキップ比較・抑揚保護ヒント・ローカル無料エンジン試聴を配信前に段階検証できます。あわせて日本語コメント文脈の辞書未登録ローマ字・英単語を自然なカタカナ読みへ補助変換する処理（頭字語・純英語コメント・AI 内蔵辞書エンジンの誤変換保護付き）を搭載しました。'
      },
      {
        tag: 'new',
        text: 'OpenAI 互換ローカル HTTP TTS 連携 ＆ 英語コメント翻訳ナレーター音声を追加（本家限定）',
        detail: '「🎙️ 無償エンジン」に Irodori-TTS-Server / Qwen3-TTS / speech.cpp 等のローカル ループバック HTTP TTS 連携（既定 OFF・拡張辞書自動スキップ対応）を追加し、「🌐 コメント翻訳」の「原文 ＋ 翻訳」出力時に英語原文専用ボイスを指定できるようになりました。あわせて引用符内（"…" / 「…」 / 『…』）の繰り返し語句圧縮を保護する品質改善（本家・Lite 共通）を実施しました。'
      },
      {
        tag: 'new',
        text: '配信後チャプター整理（ローカル LLM / 外部 AI プロンプト連携）を追加（本家限定）',
        detail: '「📝 文字起こし ＞ 💬 テキスト出力・字幕」の「✨ AI整理...」から、配信後の自声 SRT と既存チャプター記録をローカル LLM（Ollama / OpenAI 互換・ループバック限定）または外部 AI 向けコピー＆貼付取込で話題区切り・切り抜き候補へ整理し、YouTube 概要欄（_organized.txt）と編集用（_organized.srt）を別名保存できます（視聴者コメント非参照）。'
      },
      {
        tag: 'breaking',
        text: '旧 NVIDIA Parakeet 0.6B STT モデルの互換サポートを廃止し、Kanaria v1.0 へ一本化（本家・Lite 共通）',
        detail: 'コード・モデル管理・クレジット判定から旧 Parakeet 0.6B を削除しました。旧設定ファイルが残っていた場合も読み込み時に自動で Kanaria v1.0 へ安全フォールバックします。'
      },
      {
        tag: 'improve',
        text: 'マイク設定タブ構成の整理・イベント通知の連発制限（クールダウン）・標準辞書の更新・各種安定化を実施',
        detail: '「音声入力・RVC」タブを「マイク設定」へ分かりやすく改称し、録音サンプル試聴と A/B 比較の導線を整理。イベント通知タブには同一イベントの連続読み上げを抑える連発制限（0〜300 秒、エモート・リアクションは既定 15 秒、送信者 ID 別／イベント全体判定・本家／Lite 共通）を追加し、あわせて各種標準辞書の語彙拡充と不具合修正を行いました。'
      }
    ]
  },
  {
    version: '4.2.0',
    date: '2026-12-28',
    title: '設定プロファイル一括切替・OBS シーン連動・会話ターン制御・チャプター記録',
    summary: '配信構成の一括切替と OBS シーン連動オートメーションを中心に、会話ターン制御・切り抜きチャプター自動記録・コメント翻訳統合・字幕表現強化・安定化を行ったアップデートです。',
    changes: [
      {
        tag: 'new',
        text: '設定プロファイル（プリセット）一括切替を追加（本家・Lite 共通）',
        detail: 'ヘッダーから「雑談」「ゲーム」「離席」などの配信構成を名前付き保存・上書き・改名・削除・1 クリック切替できます。辞書・キャスト・ポート・OBS 連動・認証情報・Webhook URL は全プロファイル共通で保護されます。'
      },
      {
        tag: 'new',
        text: 'OBS WebSocket シーン連動オートメーションを拡張（本家専用）',
        detail: 'CurrentProgramSceneChanged を購読し、OBS のシーン切替だけでプロファイル切替・読み上げミュート・STT・ライブ字幕クリア・リップシンク・RVC を自動制御できます。OBS からのシーン一覧取得や接続直後適用オプションにも対応しました。'
      },
      {
        tag: 'new',
        text: '会話ターン制御 ＆ 切り抜きチャプター自動記録を搭載（本家専用）',
        detail: '「自分の発話中は話終わりまで待つ」（無音待機・最大待機・未読 3 件割り込み・主送出ミュート連動）および自声マーカーフレーズ／声量ピーク／ホットキー／公開 API（GET /api/v1/chapters・POST /api/v1/chapters/mark）による .txt / .srt 同時出力に対応しました。'
      },
      {
        tag: 'improve',
        text: 'コメント翻訳 3 本柱統合 ＆ OBS ブラウザー字幕「切り抜き文字」／順送り／最低維持を追加',
        detail: '本家ではコメント翻訳をテキスト設定タブの独立カードへ統合（Lite はプラグイン連携カードでわんコメ翻訳 4 モード選択）。字幕は cutout プリセット・最大表示行数の文頭順送り・最低表示維持秒数（連続確定追記追従）に対応しました。'
      },
      {
        tag: 'fix',
        text: 'RVC 変換環境を Python 3.13 へ更新し、リリース前バグチェック修正を実施',
        detail: '会話ターン制御の STT レベル誤反応／サブ入力混入、チャプター声量ピークのサブ入力除外、ホットキー欄の IME 対応・キャプチャ保護・警告表示、ポップアップ閉鎖、プロファイル切替時の Webhook URL 維持などを修正しました。'
      }
    ]
  },
  {
    version: '4.1.0',
    date: '2026-12-27',
    title: 'セキュリティ監査対応・安定化・標準辞書拡充 (+155 語)・依存更新',
    summary: 'WebSocket / 公開 API / 設定インポート / パス検証のセキュリティ強化、各種不具合修正、2025〜2026 年向け標準辞書拡充、および主要ランタイム更新を行ったアップデートです。',
    changes: [
      {
        tag: 'security',
        text: 'WebSocket 接続上限・Origin 厳格化・HTTP / 公開 API 保護を強化',
        detail: '字幕 WS（既定 8）および未認証公開 API WS（既定 4）へ個別接続上限を追加し、拡張機能スキームの Origin は公開 API の明示許可時のみ受け付け、字幕系では拒否。// パス 404・トピック検証・cross-site 拒否・413 応答・監査ログ サニタイズも実施しました。'
      },
      {
        tag: 'security',
        text: '設定インポート検証・DPAPI 保護維持・UNC / SSRF / HTTPS ダウングレード防止を徹底',
        detail: '不正 EXE パス・自動起動・クラウド送信同意・非標準外部 URL・公開 API / MCP・UNC パス・危険拡張子出力先を安全側へサニタイズし、辞書初期化時の DPAPI 暗号化維持や AppUpdateChecker の HTTPS ダウングレード中断を実装しました。'
      },
      {
        tag: 'fix',
        text: 'AudioEqWindow・公開 API WS・キュー停止・字幕クリア・プラグイン等の不具合を修正（本家・Lite 共通箇所含む）',
        detail: '親ウィンドウ閉鎖競合・マルチモニター DPI 座標変換、WS セッション リーク／トークン失効レース、Clear/Skip/ミュート時の停止漏れ、他チャンネル字幕誤消去、RuntimeMemoryMonitor 並行破棄競合、わんコメ プラグインのポート更新待ち／受信バッファ解放などを修正しました。'
      },
      {
        tag: 'improve',
        text: '標準辞書を 7 辞書 +155 エントリ拡充（2025〜2026 年新語・難読漢字・AI・VTuber・ゲーム等）',
        detail: '日本語読み補正・英字固有名詞・英語略称・VTuber・アニメ マンガ・ゲーム タイトル・デフォルト表現辞書を更新しました。'
      },
      {
        tag: 'improve',
        text: '主要依存パッケージ更新 ＆ 拡張ライフサイクル管理の共通化',
        detail: 'ONNX Runtime Managed 1.28.0 / LLamaSharp 1.1.2 / RVC 変換 Python 依存（torch 2.16.0+cpu・onnx 1.24.0 等） / xunit.v3 4.0.4 へ更新し、拡張 DLL リース管理の共通化・Debug/Release 共通 TreatWarningsAsErrors を有効化しました。'
      }
    ]
  },
  {
    version: '4.0.0',
    date: '2026-12-21',
    title: '独自 WS 移行・公開 API v1 / MCP 新設・RukoTalk Lite 分離',
    summary: 'コメントビューアー従属からの脱却と保守性・安全性強化を見据えたメジャーアップデートです。',
    changes: [
      {
        tag: 'breaking',
        text: '棒読みちゃん互換連携（HTTP 50080 / TCP 50001 / BouyomiChan.exe）を「RukoTalk Lite」へ分離',
        detail: '本家は独自 HTTP / WebSocket サーバー（標準ポート 65109: /ws/onecomme・/ws/ncv・/ws/voice-subtitle）＋公式専用プラグイン運用へ移行しました（切断・未対応時は自動で HTTP へフォールバック）。'
      },
      {
        tag: 'new',
        text: '公開 API v1（REST / WebSocket / SSE）＆ Read-Only MCP サーバー（/mcp/v1）を新設',
        detail: '既定 OFF・ローカル ループバック限定・DPAPI 保護 Bearer トークン・スコープ排他制御・二層レート制限・ヘッダー緊急遮断（API 遮断）・オフライン Playground（/api/v1/docs）・OpenAPI 3.1 に対応。'
      },
      {
        tag: 'security',
        text: 'Zero-Metadata 完全隔離（視聴者コメントの完全非開示）を徹底',
        detail: '公開 API / WS / SSE / MCP からコメントビューアー由来タスクの本文・投稿者名・ID・存在件数を完全隔離し、商用エディター無断起動・クラウド課金 API プローブも構造的に遮断。'
      },
      {
        tag: 'new',
        text: 'NCV コメントモニターをマルチウィンドウ ＆ スタジオ設定 UI へ全面刷新（本家・Lite 共通）',
        detail: 'プロファイル別の複数窓同時表示（OBS 捕捉用の一意ウィンドウタイトル・排他更新）、目的別 8 種プリセット（生主用 4 種／配信乗せ用 4 種）、外枠 6 種、パーツ自由配置・結合、背景画像、配信安全モード、ライブプレビュー付きスタジオ設定画面に対応しました。'
      },
      {
        tag: 'improve',
        text: '単語辞書置換の高速インデックス化（ReplaceRuleIndex）＆ 13 辞書・19,000 語超を収録',
        detail: '配信中に大量コメントが流入しても軽快に評価できるよう最適化しました。'
      },
      {
        tag: 'improve',
        text: 'STT 音声認識のフィラー除去・日本語字幕整形・翻訳前処理を強化',
        detail: 'Kanaria v1.0 INT8 [既定] と Nemotron 3.5 Japanese INT8 の組み合わせで字幕の自然さを向上。'
      },
      {
        tag: 'improve',
        text: 'RVC 推論パイプラインの最適化 ＆ アプリアイコン刷新',
        detail: '待機負荷・応答性の改善とともに、本家・Lite で統一感のある新アイコンへ刷新しました。'
      }
    ]
  },
  {
    version: '3.1.0',
    date: '2026-12-19',
    title: '5 バンド声用 EQ・2 人コラボ字幕・OBS 配信連動',
    summary: '配信制作の現場で役立つ整音・コラボ字幕・配信オートメーションを大幅強化しました。',
    changes: [
      {
        tag: 'new',
        text: 'パラメトリック 5 バンド声用 EQ ＆ 倍音声質診断（AudioEqWindow）を追加',
        detail: '地声／RVC 別に調整でき、初期値のままの項目は完全にスルーする最適化を徹底。'
      },
      {
        tag: 'new',
        text: '2 人コラボ用 STT 専用サブ入力 ＆ 2 段固定コラボ字幕に対応',
        detail: 'Discord 通話等の相手音声を音声加工・RVC なしで字幕・翻訳・ログ専用レーンへ並列取り込みできます。'
      },
      {
        tag: 'new',
        text: 'OBS Studio WebSocket v5 配信・録画連動オートメーションを追加',
        detail: '配信開始／終了に合わせて STT・ライブ字幕・リップシンク（VTS / VMC / VRChat OSC）を自動制御。パスワードは DPAPI（obs_auth.dat）で暗号化保護。'
      },
      {
        tag: 'new',
        text: '初回起動時の専用プラグイン導入ダイアログ・ログ出力先フォルダー指定 UI を追加'
      },
      {
        tag: 'improve',
        text: 'Twitch / YouTube / ニコ生 / TikTok / ツイキャスのコマンド・エモート・ボット除外とギフト整形を強化'
      },
      {
        tag: 'fix',
        text: 'RVC GPU 異常時のそのセッション限定 CPU フォールバックを追加・NAudio 3.4.0 / LLamaSharp 1.1.1 へ更新'
      }
    ]
  },
  {
    version: '3.0.2',
    date: '2026-12-17',
    title: 'Nemotron 3.5 日本語ストリーミング認識 ＆ リサンプラー改善',
    summary: '直接 ONNX Runtime による日本語特化リアルタイム認識と音声入力パイプラインの精度・安定性を強化しました。',
    changes: [
      {
        tag: 'new',
        text: '日本語特化 Nemotron 3.5 Japanese の直接 ONNX Runtime ストリーミング認識を追加',
        detail: 'Nemotron でのリアルタイム途中表示に対応し、Kanaria とのハイブリッド運用基盤を整備しました。'
      },
      {
        tag: 'improve',
        text: '音声リサンプラー（StreamingMonoResampler）・AI ノイズ抑制・マイク取り込み処理を改善'
      },
      {
        tag: 'improve',
        text: '配信前コンプライアンス確認（PreStreamComplianceAdvisor）および THIRD-PARTY-NOTICES を更新'
      }
    ]
  },
  {
    version: '3.0.1',
    date: '2026-12-16',
    title: 'わんコメ・NCV 連携強化・アクセント適用・イベント判定改善',
    summary: 'コメントビューアー連携の精度向上とアクセント・イベントフィルターの調整を行いました。',
    changes: [
      {
        tag: 'improve',
        text: 'わんコメ / NCV プラグイン連携およびイベントフィルター判定・匿名名判定を改善'
      },
      {
        tag: 'improve',
        text: 'アクセント適用処理（AccentRuleApplier）と音声合成クライアントの制御を強化'
      }
    ]
  },
  {
    version: '3.0.0',
    date: '2026-12-15',
    title: 'VOICE 大分類（5 タブ）統合 — マイク整音・ローカル STT・RVC・VTube 連携',
    summary: '従来の TEXT 読み上げに加え、配信者のマイク音声を扱う VOICE パイプラインを全面統合しました。',
    changes: [
      {
        tag: 'new',
        text: '「VOICE 大分類（5 タブ構成）」を新設（初期状態はすべて OFF で待機負荷ゼロ）',
        detail: '音声入力・RVC / モデル管理 / 文字起こし / 補正辞書 / VTube 連携を単一マイク共有で統合。'
      },
      {
        tag: 'new',
        text: '8 段階マイク整音（Subtract / DPDFNet / GTCRN / Zipformer 咳払い遮断）＆ RVC 分離ワーカーを搭載'
      },
      {
        tag: 'new',
        text: '完全ローカル STT（sherpa-onnx ＋ Silero VAD）から字幕・声当て・翻訳（GGUF / Ollama / DeepL）・VRChat OSC へ一気通貫連携'
      },
      {
        tag: 'new',
        text: 'モデル管理タブ（D&D 自動仕分け導入・配布先案内）および VTube Studio WebSocket 連携を搭載'
      },
      {
        tag: 'security',
        text: 'RVC ローカル ONNX 変換に SHA-256 検証と torch.load(..., weights_only=True) を強制'
      }
    ]
  }
]

const activeTag = ref<ChangeTag>('all')
const query = ref('')
const expandedVersions = ref<Set<string>>(new Set(['4.5.0', '4.2.0']))

function toggleVersion(version: string) {
  const next = new Set(expandedVersions.value)
  if (next.has(version)) next.delete(version)
  else next.add(version)
  expandedVersions.value = next
}

function expandAll() {
  expandedVersions.value = new Set(releases.map(r => r.version))
}

function collapseAll() {
  expandedVersions.value = new Set(['4.5.0'])
}

const filteredReleases = computed(() => {
  const q = query.value.trim().toLowerCase()
  return releases
    .map(rel => {
      const changes = rel.changes.filter(c => {
        const tagOk = activeTag.value === 'all' || c.tag === activeTag.value
        if (!tagOk) return false
        if (!q) return true
        return (
          rel.version.toLowerCase().includes(q) ||
          rel.title.toLowerCase().includes(q) ||
          c.text.toLowerCase().includes(q) ||
          (c.detail ?? '').toLowerCase().includes(q)
        )
      })
      return { ...rel, changes }
    })
    .filter(rel => rel.changes.length > 0)
})

const totalMatches = computed(() =>
  filteredReleases.value.reduce((sum, r) => sum + r.changes.length, 0)
)
</script>

<template>
  <div class="rt-changelog">
    <div class="rt-controls">
      <div class="rt-filter-pills" role="tablist" aria-label="変更種別フィルタ">
        <button
          v-for="tab in filterTabs"
          :key="tab.id"
          type="button"
          class="rt-pill"
          :class="{ 'is-active': activeTag === tab.id }"
          @click="activeTag = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="rt-controls__right">
        <input
          v-model="query"
          type="search"
          class="rt-search-input"
          placeholder="キーワード検索（例: API, EQ, Lite）"
          aria-label="更新履歴をキーワードで絞り込み"
        />
        <button type="button" class="rt-mini-btn" @click="expandAll">すべて開く</button>
        <button type="button" class="rt-mini-btn" @click="collapseAll">折りたたむ</button>
      </div>
    </div>

    <div class="rt-result-meta">
      表示中: <strong>{{ filteredReleases.length }}</strong> バージョン / <strong>{{ totalMatches }}</strong> 項目
    </div>

    <div v-if="filteredReleases.length === 0" class="rt-empty">
      該当する更新項目が見つかりませんでした。検索語やフィルタを変更してください。
    </div>

    <ol v-else class="rt-timeline">
      <li
        v-for="rel in filteredReleases"
        :key="rel.version"
        class="rt-timeline__item"
        :class="{ 'is-latest': rel.isLatest }"
      >
        <div class="rt-timeline__node" aria-hidden="true"></div>
        <div class="rt-release-card">
          <button
            type="button"
            class="rt-release-card__head"
            :aria-expanded="expandedVersions.has(rel.version)"
            @click="toggleVersion(rel.version)"
          >
            <div class="rt-release-card__title-row">
              <span class="rt-version">Ver.{{ rel.version }}</span>
              <span v-if="rel.isLatest" class="rt-badge rt-badge--latest">LATEST</span>
              <span class="rt-date">{{ rel.date }}</span>
              <span class="rt-count">{{ rel.changes.length }} 件</span>
            </div>
            <div class="rt-release-card__headline">{{ rel.title }}</div>
            <span class="rt-chevron" :class="{ 'is-open': expandedVersions.has(rel.version) }" aria-hidden="true">▾</span>
          </button>

          <div v-show="expandedVersions.has(rel.version) || activeTag !== 'all' || query.trim() !== ''" class="rt-release-card__body">
            <p class="rt-release-card__summary">{{ rel.summary }}</p>
            <ul class="rt-change-list">
              <li v-for="(ch, idx) in rel.changes" :key="`${rel.version}-${idx}`" class="rt-change-item">
                <span class="rt-badge" :class="tagMeta[ch.tag].cls">{{ tagMeta[ch.tag].label }}</span>
                <div class="rt-change-item__content">
                  <div class="rt-change-item__text">{{ ch.text }}</div>
                  <div v-if="ch.detail" class="rt-change-item__detail">{{ ch.detail }}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </li>
    </ol>
  </div>
</template>
