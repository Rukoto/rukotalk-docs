<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type NeedId = 'plugin' | 'bouyomi' | 'commercial' | 'voiceClean' | 'stt' | 'avatar' | 'apiObs'

interface NeedOption {
  id: NeedId
  label: string
  hint: string
  category: 'TEXT' | 'VOICE' | '連携'
}

const options: NeedOption[] = [
  { id: 'plugin', label: 'マルチ配信（わんコメ / NCV）', hint: '専用プラグイン・YouTube / Twitch / ニコ生統合', category: 'TEXT' },
  { id: 'bouyomi', label: 'ニコ生（NCV 単体）・棒読み互換', hint: 'NCV 単体運用・BouyomiChan.exe・50080/50001・2PC LAN', category: 'TEXT' },
  { id: 'commercial', label: '有償・クラウド音声合成', hint: 'Aivis Cloud / VoiSona / A.I.VOICE / CeVIO AI', category: 'TEXT' },
  { id: 'voiceClean', label: 'マイク整音・5 バンド EQ・RVC', hint: 'AI ノイズ抑制・咳払い遮断・リアルタイム声変換', category: 'VOICE' },
  { id: 'stt', label: 'ローカル文字起こし・字幕・翻訳', hint: 'Kanaria / Nemotron・2 段コラボ字幕・声当て', category: 'VOICE' },
  { id: 'avatar', label: 'アバター口パク連携', hint: 'VTube Studio / VMC (39539) / VRChat OSC', category: 'VOICE' },
  { id: 'apiObs', label: '公開 API / MCP / OBS 配信連動', hint: 'REST・WS・SSE・Read-Only MCP・WebSocket v5', category: '連携' }
]

const selected = ref<Set<NeedId>>(new Set(['plugin', 'stt']))

function toggleNeed(id: NeedId) {
  const next = new Set(selected.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  selected.value = next
}

const recommendation = computed(() => {
  const s = selected.value
  const needsMainOnly = s.has('commercial') || s.has('voiceClean') || s.has('avatar') || s.has('apiObs')
  const needsBouyomi = s.has('bouyomi')

  let editionTitle = 'RukoTalk（本家・標準）'
  let editionTag = '基本はこちら'
  let editionTone: 'blue' | 'emerald' | 'amber' = 'blue'
  let reason = '旧来の棒読みちゃん互換が不要であれば、標準エディションの本家をご利用ください。公式プラグイン（HTTP / WS 65109）・最大 9 エンジン・VOICE 統合・公開 API / OBS 連動まですべて利用できます。'

  if (needsBouyomi && !needsMainOnly) {
    editionTitle = 'RukoTalk Lite が必要です'
    editionTag = '旧来互換・Lite'
    editionTone = 'emerald'
    reason = '本家では Ver.4.0.0 より旧来の棒読みちゃん互換（HTTP 50080 / TCP 50001 / BouyomiChan.exe・2PC LAN）を切り離しているため、これらが必要な場合は RukoTalk Lite をご利用ください（NCV / わんコメ公式プラグインも共通で使えます）。'
  } else if (needsBouyomi && needsMainOnly) {
    editionTitle = '要件により本家 / Lite を選択'
    editionTag = '互換性に注意'
    editionTone = 'amber'
    reason = '50080 / 50001 / BouyomiChan.exe が必須なら RukoTalk Lite が必要です。有償 TTS・マイク整音・RVC・アバター・公開 API を使う場合は本家をご利用ください（公式プラグイン自体は本家・Lite 共通で利用できます）。'
  } else if (s.size === 0) {
    editionTitle = 'RukoTalk（本家）'
    editionTag = '標準構成'
    editionTone = 'blue'
    reason = 'まずは本家の導入ガイドと OS 標準音声専用モード（VRAM 消費ゼロ）から気軽に試せます。'
  }

  const links: Array<{ title: string; desc: string; href: string }> = [
    { title: 'インストールと起動', desc: '動作環境・必須ランタイム・データ保存先', href: '/guide/install' }
  ]

  if (needsBouyomi) {
    links.push({ title: 'RukoTalk Lite との違い', desc: '50080 / 50001・BouyomiChan.exe・機能比較表', href: '/guide/lite' })
  } else {
    links.push({ title: 'TEXT の全体像と接続', desc: 'わんコメ / NCV 専用プラグインの導入手順', href: '/text/overview' })
  }
  if (s.has('commercial')) {
    links.push({ title: '有償・クラウドエンジン', desc: 'Aivis Cloud / VoiSona / A.I.VOICE / CeVIO AI', href: '/text/commercial-engines' })
  }
  if (s.has('voiceClean')) {
    links.push({ title: 'マイク設定・RVC・5 バンド EQ', desc: '単一マイク 8 段整音・咳払い遮断・RVC 変換', href: '/voice/audio-rvc' })
  }
  if (s.has('stt')) {
    links.push({ title: '文字起こし・字幕・翻訳', desc: 'Kanaria / Nemotron・2 段コラボ字幕・声当て', href: '/voice/stt' })
  }
  if (s.has('avatar')) {
    links.push({ title: 'VTube・VMC・VRChat 口パク', desc: 'VTS WebSocket・VMC UDP・VRChat OSC 連携', href: '/voice/vtube' })
  }
  if (s.has('apiObs')) {
    links.push({ title: '公開 API v1・MCP サーバー', desc: 'REST / WS / SSE・Read-Only MCP・セキュリティ', href: '/text/public-api' })
  }

  return {
    editionTitle,
    editionTag,
    editionTone,
    reason,
    links: links.slice(0, 4)
  }
})
</script>

<template>
  <section id="advisor" class="rt-section rt-advisor">
    <div class="rt-section__head">
      <h2>使う機能を選ぶだけで、適した構成と読む順がわかります</h2>
      <p>配信スタイルに合わせて項目を切り替えると、本家／Lite の選択と最初に確認するページを案内します。</p>
    </div>

    <div class="rt-advisor__grid">
      <div class="rt-advisor__picker" role="group" aria-label="使いたい機能の選択">
        <button
          v-for="opt in options"
          :key="opt.id"
          type="button"
          class="rt-advisor__opt"
          :class="{ 'is-selected': selected.has(opt.id) }"
          :aria-pressed="selected.has(opt.id)"
          @click="toggleNeed(opt.id)"
        >
          <span class="rt-advisor__check" aria-hidden="true">{{ selected.has(opt.id) ? '✓' : '+' }}</span>
          <span class="rt-advisor__opt-body">
            <span class="rt-advisor__opt-top">
              <strong>{{ opt.label }}</strong>
              <span class="rt-advisor__cat">{{ opt.category }}</span>
            </span>
            <span class="rt-advisor__opt-hint">{{ opt.hint }}</span>
          </span>
        </button>
      </div>

      <div class="rt-advisor__result">
        <div class="rt-advisor__result-head">
          <span class="rt-advisor__result-label">おすすめ構成</span>
          <span class="rt-advisor__result-tag">{{ recommendation.editionTag }}</span>
        </div>
        <h3>{{ recommendation.editionTitle }}</h3>
        <p class="rt-advisor__result-reason">{{ recommendation.reason }}</p>

        <div class="rt-advisor__links-label">次に確認するページ</div>
        <div class="rt-advisor__links">
          <a
            v-for="item in recommendation.links"
            :key="item.href"
            :href="withBase(item.href)"
            class="rt-advisor__link"
          >
            <div>
              <strong>{{ item.title }}</strong>
              <span>{{ item.desc }}</span>
            </div>
            <span class="rt-advisor__link-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
