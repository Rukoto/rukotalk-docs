<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type ConsoleTab = 'text' | 'voice' | 'api'

const activeTab = ref<ConsoleTab>('text')

const tabs: Array<{ id: ConsoleTab; label: string }> = [
  { id: 'text', label: 'TEXT 読み上げ' },
  { id: 'voice', label: 'VOICE 整音・字幕' },
  { id: 'api', label: '公開 API / MCP' }
]

const consoleMeta = computed(() => {
  if (activeTab.value === 'text') {
    return {
      heading: 'HTTP / WebSocket 65109 で構造化受信',
      rows: [
        { step: '入力', title: 'わんコメ / NCV 専用プラグイン', sub: 'WebSocket リアルタイム転送（切断時は HTTP へ自動切替）' },
        { step: '変換', title: '13 辞書（19,177 語）＋ アクション ＋ キャスト', sub: '高速インデックス置換・アクセント核・発動確率・必死 BAN' },
        { step: '再生', title: '無償 4 種 ＋ 商用 / クラウド 4 種 ＋ OS 標準音声', sub: 'モデル別 TTS 音質補正・無音スマートトリム・2 系統同時再生' }
      ],
      metrics: [
        { k: '標準辞書', v: '19,177 語' },
        { k: '対応エンジン', v: '全 9 種' },
        { k: '受信方式', v: '非同期キュー' }
      ],
      ctaText: 'TEXT パイプラインを見る',
      ctaHref: '/text/overview'
    }
  }
  if (activeTab.value === 'voice') {
    return {
      heading: '初期状態 OFF（待機時負荷ゼロ）',
      rows: [
        { step: '整音', title: '口元ケア・AI 抑噪・5 バンド EQ・Vocal Rider', sub: '吹かれ/リップ音除去・DPDFNet/GTCRN・先読み咳払い遮断・RVC 出力補正' },
        { step: '認識', title: 'Kanaria / Nemotron / SenseVoice ＋ ループバック', sub: 'WS 字幕・2 段コラボ字幕・自分用カンペ字幕・GGUF 翻訳・OSC' },
        { step: '連携', title: 'RVC 変換 ＆ 3 方式口パク連携', sub: 'VTube Studio（WS）・VMC（UDP 39539）・VRChat OSC 口パク' }
      ],
      metrics: [
        { k: '既定 ASR', v: 'Kanaria v1.0' },
        { k: '声用 EQ', v: '5 バンド' },
        { k: '口パク規格', v: 'VTS / VMC / OSC' }
      ],
      ctaText: 'VOICE パイプラインを見る',
      ctaHref: '/voice/overview'
    }
  }
  return {
    heading: '既定 OFF・ローカル ループバック限定',
    rows: [
      { step: '保護', title: 'DPAPI Bearer トークン ＆ 緊急遮断', sub: 'public_api_auth.dat 暗号化・二層レート制限・ヘッダー即遮断' },
      { step: 'API', title: 'REST / WebSocket / SSE ＋ オフライン Docs', sub: 'TTS・OBS 字幕・翻訳・辞書連携・/api/v1/docs・OpenAPI 3.1' },
      { step: 'MCP', title: 'Read-Only MCP サーバー（/mcp/v1）', sub: '11 リソース・12 ツール（書込排他）・視聴者コメントは完全不可視' }
    ],
    metrics: [
      { k: 'MCP 権限', v: 'Read-Only' },
      { k: 'DPAPI 保護', v: '全 6 ストア' },
      { k: 'OBS 連動', v: 'WebSocket v5' }
    ],
    ctaText: '公開 API v1・MCP 仕様を見る',
    ctaHref: '/text/public-api'
  }
})
</script>

<template>
  <section class="rt-hero-stage" aria-label="RukoTalk 製品概要">
    <div class="rt-hero-stage__inner">
      <!-- 左カラム: 枠なし直置きのロゴロックアップ（見出しと左端を揃える） -->
      <div class="rt-hero-left">
        <div class="rt-brand-lockup">
          <img :src="withBase('/images/logo.png')" alt="RukoTalk アイコン" class="rt-brand-lockup__icon" />
          <div class="rt-brand-lockup__wordmark">
            <div class="rt-brand-lockup__name-row">
              <span class="rt-brand-lockup__name">RukoTalk</span>
              <span class="rt-brand-lockup__ver">Ver.4.5.0</span>
            </div>
            <span class="rt-brand-lockup__sub">るこトーク 公式ドキュメント</span>
          </div>
        </div>

        <h1 class="rt-hero-headline">
          声と文字で絆ぐ、<br />
          配信の統合ハブ。
        </h1>

        <p class="rt-hero-lead">
          コメント読み上げ（TEXT）、マイク整音・RVC・文字起こし・アバター口パク（VOICE）、
          公開 API v1 / MCP・OBS 連動を 1 つの Windows アプリに統合しました。
          棒読みちゃん互換は軽量版「RukoTalk Lite」として分離しています。
        </p>

        <!-- 主操作 1 つだけ塗りつぶし、他は控えめな枠線ボタン -->
        <div class="rt-hero-actions">
          <a :href="withBase('/guide/install')" class="rt-btn rt-btn--primary">
            導入ガイドを開く
          </a>
          <a :href="withBase('#advisor')" class="rt-btn rt-btn--secondary">
            構成を診断する
          </a>
          <a :href="withBase('/guide/lite')" class="rt-btn rt-btn--secondary">
            Lite 版との違い
          </a>
        </div>

        <p class="rt-hero-meta">
          Windows 10 / 11 (64-bit) ・ .NET 10.0 ・ 個人および収益化配信は無償利用可
        </p>
      </div>

      <!-- 右カラム: 装飾を削いだ実務的パイプライン・プレビュー -->
      <div class="rt-console">
        <div class="rt-console__tabs" role="tablist" aria-label="パイプライン切替プレビュー">
          <button
            v-for="t in tabs"
            :key="t.id"
            type="button"
            role="tab"
            :aria-selected="activeTab === t.id"
            class="rt-console__tab"
            :class="{ 'is-active': activeTab === t.id }"
            @click="activeTab = t.id"
          >
            {{ t.label }}
          </button>
        </div>

        <div class="rt-console__body">
          <div class="rt-console__subhead">{{ consoleMeta.heading }}</div>

          <div class="rt-console__flow">
            <div v-for="row in consoleMeta.rows" :key="row.step" class="rt-console__node">
              <span class="rt-console__node-tag">{{ row.step }}</span>
              <div class="rt-console__node-main">
                <div class="rt-console__node-title">{{ row.title }}</div>
                <div class="rt-console__node-sub">{{ row.sub }}</div>
              </div>
            </div>
          </div>

          <div class="rt-console__metrics">
            <div v-for="m in consoleMeta.metrics" :key="m.k" class="rt-console__metric">
              <span class="rt-console__metric-k">{{ m.k }}</span>
              <span class="rt-console__metric-v">{{ m.v }}</span>
            </div>
          </div>

          <div class="rt-console__footer">
            <a :href="withBase(consoleMeta.ctaHref)" class="rt-console__cta">
              {{ consoleMeta.ctaText }} →
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
