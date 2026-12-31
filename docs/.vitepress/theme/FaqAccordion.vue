<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type FaqCategory = 'all' | 'setup' | 'text' | 'voice' | 'api' | 'trouble'

interface FaqItem {
  id: string
  category: Exclude<FaqCategory, 'all'>
  q: string
  a: string
  linkText?: string
  linkHref?: string
}

const catLabels: Record<FaqCategory, string> = {
  all: 'すべて',
  setup: '導入・Lite 分離',
  text: 'TEXT・読み上げ',
  voice: 'VOICE・STT・RVC',
  api: '公開 API・OBS',
  trouble: 'トラブル対処'
}

const faqs: FaqItem[] = [
  {
    id: 'free-or-paid',
    category: 'setup',
    q: '無料で使えますか？収益化配信や法人利用はできますか？',
    a: '個人利用（YouTube / Twitch / ニコ生等の収益化配信・動画制作を含む）は無償で利用できます。配信概要欄等へのクレジット表記（開発支援版・BOOST 支援者は任意）をお願いします。法人・団体の業務利用には事前許諾が必要です。',
    linkText: '留意事項などを見る',
    linkHref: '/notices'
  },
  {
    id: 'bouyomi-compat',
    category: 'setup',
    q: 'Ver.4.0.0 にしたら HTTP 50080 / TCP 50001 や BouyomiChan.exe が見当たりません。',
    a: 'Ver.4.0.0 より、本家 RukoTalk は独自 HTTP / WebSocket サーバー（標準ポート 65109）＋公式専用プラグイン運用へ移行しました。従来の棒読みちゃん互換（HTTP 50080 / TCP 50001 / BouyomiChan.exe / TCP LAN 公開）が必要な場合は、軽量エディションの「RukoTalk Lite」をご利用ください。',
    linkText: 'RukoTalk Lite との違いを見る',
    linkHref: '/guide/lite'
  },
  {
    id: 'smartscreen',
    category: 'setup',
    q: '初回起動時に「Windows によって PC が保護されました」と表示されます。',
    a: '個人開発アプリのため初回のみ SmartScreen が表示される場合があります。画面内の「詳細情報」をクリックし、「実行」を選択して起動してください。',
    linkText: 'インストールと起動を見る',
    linkHref: '/guide/install'
  },
  {
    id: 'double-reading',
    category: 'text',
    q: 'コメントが二重に読み上げられてしまいます。',
    a: '専用プラグインを導入した状態で、コメントビューアー側の標準読み上げ設定が ON になっている可能性があります。わんコメは「連携 ＞ 棒読みちゃん」と各配信枠の「読み上げ」スイッチを両方 OFF に、NCV は「コメント読み上げを使用する」のチェックを外してください。',
    linkText: 'TEXT の接続手順を見る',
    linkHref: '/text/overview'
  },
  {
    id: 'no-external-tts',
    category: 'text',
    q: 'VOICEVOX 等の外部エンジンを入れずにすぐ試せますか？',
    a: 'はい。ヘッダー右上のエンジン状態メニューから「OS 標準音声専用モード（SAPI5）」を ON にすれば、VRAM 消費ゼロで単体起動のまま即座に読み上げを試せます。',
    linkText: '無償エンジンを見る',
    linkHref: '/text/free-engines'
  },
  {
    id: 'custom-voice-models',
    category: 'text',
    q: '自作・カスタムの音声モデル（.aivmx や RVC モデル、Irodori-TTS 由来のモデル等）は使えますか？',
    a: 'はい。AivisSpeech にインポートしたカスタム .aivm / .aivmx モデルや MYCOEIROINK は、対象エンジン側で読み込むだけで RukoTalk（本家・Lite 共通）の話者一覧へ自動反映されそのまま使えます。自作の RVC モデル（.onnx / .pth）も、本家 RukoTalk の「📦 モデル管理」から配置・変換して利用できます（学習元・各モデルのライセンスと利用規約を遵守してください）。なお、Irodori-TTS サーバー本体への直接接続窓口は今後の検討項目です。',
    linkText: '無償エンジン（カスタムモデル案内）を見る',
    linkHref: '/text/free-engines'
  },
  {
    id: 'fix-misread',
    category: 'text',
    q: '配信中に誤読を見つけたとき、配信を止めずに直せますか？',
    a: 'はい。「🎤 読み上げ」タブの動作ログを右クリック、またはクイック登録欄から単語置換・アクセント核・アクションをその場で登録できます。',
    linkText: '単語辞書を見る',
    linkHref: '/text/word-dictionary'
  },
  {
    id: 'voice-idle-load',
    category: 'voice',
    q: 'VOICE 機能を使わないのに重くなりませんか？',
    a: 'いいえ。VOICE 大分類の全機能（整音・RVC・STT・VTube 連携）は初期状態 OFF になっており、待機時の余計な CPU / GPU 負荷はゼロです。',
    linkText: 'VOICE の全体像を見る',
    linkHref: '/voice/overview'
  },
  {
    id: 'parakeet-kanaria',
    category: 'voice',
    q: '以前の Parakeet 0.6B の案内が見つかりません。どれを入れればよいですか？',
    a: '旧 NVIDIA Parakeet 0.6B モデルは Ver.4.5.0 で廃止され、既定・推奨モデルは「Kanaria v1.0 INT8」へ一本化されました（旧設定が残っていた場合も起動時に自動で Kanaria へ切り替わります）。リアルタイム途中表示も使いたい場合は「Nemotron 3.5 Japanese INT8」を追加して「ハイブリッド」モードを選択してください。',
    linkText: 'モデル管理を見る',
    linkHref: '/voice/models'
  },
  {
    id: 'collab-subtitle',
    category: 'voice',
    q: '2 人コラボで自分の声と相手の声を別々の字幕にできますか？',
    a: 'はい。「📝 文字起こし」のサブ入力に Discord 通話等の仮想オーディオデバイスを指定すると、音声加工・RVC なしで字幕・翻訳・ログ専用レーンとして取り込めます。1 つの OBS URL で 2 段固定表示できます。',
    linkText: '文字起こし・出力連携を見る',
    linkHref: '/voice/stt'
  },
  {
    id: 'public-api-safe',
    category: 'api',
    q: '公開 API v1 や MCP を ON にすると視聴者コメントが外部へ漏れますか？',
    a: 'いいえ。公開 API v1 / MCP は既定 OFF・ローカル ループバック（127.0.0.1 / ::1）限定・DPAPI 認証必須です。さらに Zero-Metadata 完全隔離により、コメントビューアー由来タスクは本文・投稿者名・ID・存在件数自体が完全に不可視です。',
    linkText: '公開 API v1・MCP を見る',
    linkHref: '/text/public-api'
  },
  {
    id: 'api-kill-switch',
    category: 'api',
    q: '配信中に外部スクリプトが暴走したら即座に止められますか？',
    a: 'はい。公開 API が有効な間、メイン画面ヘッダーに「API 遮断」ボタンが表示されます。ワンクリックで公開 API / MCP を即 OFF にし、稼働中の公開 API WS / SSE 接続のみを強制切断できます（公式プラグイン・OBS 字幕には無影響）。',
    linkText: '画面の見方と共通操作を見る',
    linkHref: '/guide/interface'
  },
  {
    id: 'stt-avx2-vc',
    category: 'trouble',
    q: '文字起こし（STT）や RVC が DLL エラーで起動しません。',
    a: 'Microsoft Visual C++ 2015–2022 再頒布可能パッケージ (x64) が未導入の場合があります。インストール後に再起動してください。またローカル STT の利用には AVX2 対応 CPU が必要です。',
    linkText: '動作環境を確認する',
    linkHref: '/guide/install'
  },
  {
    id: 'rvc-gpu-fallback',
    category: 'trouble',
    q: '配信中に GPU ドライバー異常等で RVC が止まった場合はどうなりますか？',
    a: 'DirectML 推論で GPU 異常を検知した場合、そのセッション限定で自動的に CPU モードへフォールバックし、配信中の無音停止を防ぎます。',
    linkText: 'マイク設定を見る',
    linkHref: '/voice/audio-rvc'
  },
  {
    id: 'obs-subtitle-delay',
    category: 'trouble',
    q: 'OBS のブラウザーソース字幕が反映されない・更新されません。',
    a: 'HTTP / WebSocket ポート（標準 65109）が他ソフトと競合していないか、Windows 側でブロックされていないか確認してください。字幕は /ws/voice-subtitle の WebSocket Push で配信され、切断時は自動で HTTP ポーリングへ切り替わります。',
    linkText: '文字起こし・出力連携を見る',
    linkHref: '/voice/stt'
  },
  {
    id: 'black-screen',
    category: 'trouble',
    q: '環境によってアプリの画面が真っ暗になる・描画が乱れます。',
    a: '「⚙️ システム・情報」タブにある「GPU ハードウェア描画を無効化」を ON にしてアプリを再起動してください。',
    linkText: 'システム・情報を見る',
    linkHref: '/system/info'
  }
]

const activeCat = ref<FaqCategory>('all')
const query = ref('')
const openIds = ref<Set<string>>(new Set(['bouyomi-compat', 'double-reading']))

function toggle(id: string) {
  const next = new Set(openIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  openIds.value = next
}

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return faqs.filter(item => {
    if (activeCat.value !== 'all' && item.category !== activeCat.value) return false
    if (!q) return true
    return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
  })
})
</script>

<template>
  <div class="rt-faq">
    <div class="rt-controls">
      <div class="rt-filter-pills" role="tablist" aria-label="FAQ カテゴリ">
        <button
          v-for="(label, id) in catLabels"
          :key="id"
          type="button"
          class="rt-pill"
          :class="{ 'is-active': activeCat === id }"
          @click="activeCat = id as FaqCategory"
        >
          {{ label }}
        </button>
      </div>
      <input
        v-model="query"
        type="search"
        class="rt-search-input"
        placeholder="キーワード検索（例: 二重, 50080, OBS）"
        aria-label="FAQ をキーワード検索"
      />
    </div>

    <div class="rt-result-meta">
      表示中: <strong>{{ filtered.length }}</strong> 件
    </div>

    <div v-if="filtered.length === 0" class="rt-empty">
      一致する Q&amp;A が見つかりませんでした。キーワードを短くしてお試しください。
    </div>

    <div v-else class="rt-faq-list">
      <article v-for="item in filtered" :key="item.id" class="rt-faq-item" :class="{ 'is-open': openIds.has(item.id) }">
        <button
          type="button"
          class="rt-faq-item__q"
          :aria-expanded="openIds.has(item.id)"
          @click="toggle(item.id)"
        >
          <span class="rt-faq-badge">Q</span>
          <span class="rt-faq-cat">{{ catLabels[item.category] }}</span>
          <span class="rt-faq-text">{{ item.q }}</span>
          <span class="rt-chevron" :class="{ 'is-open': openIds.has(item.id) }" aria-hidden="true">▾</span>
        </button>
        <div v-show="openIds.has(item.id) || query.trim() !== ''" class="rt-faq-item__a">
          <p>{{ item.a }}</p>
          <a v-if="item.linkHref && item.linkText" class="rt-faq-link" :href="withBase(item.linkHref)">
            {{ item.linkText }} →
          </a>
        </div>
      </article>
    </div>
  </div>
</template>
