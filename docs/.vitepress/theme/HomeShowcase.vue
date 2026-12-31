<script setup lang="ts">
import { withBase } from 'vitepress'
import HomeHeroStage from './HomeHeroStage.vue'
import SetupAdvisor from './SetupAdvisor.vue'

const pillars = [
  {
    title: '待機時負荷ゼロの設計',
    desc: 'VOICE 大分類と公開 API は初期状態 OFF。コメント読み上げのみ使う環境に余計な負荷を与えません。'
  },
  {
    title: '認証情報の DPAPI 暗号化',
    desc: 'VoiSona・Aivis Cloud・翻訳・公開 API・OBS・VTS の 6 種の秘密情報を保護し、ログやバックアップから除外します。'
  },
  {
    title: 'SDK・大型モデルの非同梱',
    desc: '各社 SDK DLL や大型 AI モデルは同梱せず、公式配布元で確認のうえ導入するクリーンな構成です。'
  },
  {
    title: '視聴者コメントの完全隔離',
    desc: '公開 API / MCP からコメントビューアー由来の本文・名前・ID・件数を完全不可視化し、緊急遮断にも対応します。'
  }
]
</script>

<template>
  <div class="rt-landing">
    <HomeHeroStage />

    <div class="rt-home">
      <!-- 主要パイプラインと構成 -->
      <section class="rt-section">
        <div class="rt-section__head">
          <h2>必要な機能だけを組み合わせて使える構成</h2>
          <p>コメント読み上げ・マイク音声処理・外部連携を独立した系統で設計しています。</p>
        </div>

        <div class="rt-bento">
          <a :href="withBase('/text/overview')" class="rt-bento-card rt-bento-card--wide">
            <div class="rt-bento-card__meta">TEXT パイプライン ／ 最大 9 エンジン</div>
            <h3>弾幕でも固まらない高精度な読み上げ</h3>
            <p>わんコメ / NCV 専用プラグイン（HTTP / WS 65109）で構造化受信し、13 辞書・アクセント・アクション・キャスト編成・モデル別 TTS 音質補正を経て無償／有償／クラウド／OS 標準で同時併用再生します。</p>
            <span class="rt-bento-card__cta">TEXT の全体像を見る →</span>
          </a>

          <a :href="withBase('/voice/overview')" class="rt-bento-card rt-bento-card--wide">
            <div class="rt-bento-card__meta">VOICE パイプライン ／ 単一マイク共有</div>
            <h3>整音・RVC・コラボ字幕・口パクを一気通貫</h3>
            <p>1 本のマイクから口元ケア・AI 抑噪・5 バンド声用 EQ・Vocal Rider・先読み咳払い遮断を通し、ループバック多言語字幕・自分用カンペ字幕・RVC（出力音質補正付き）・口パク・統合演出へ分岐します。</p>
            <span class="rt-bento-card__cta">VOICE の全体像を見る →</span>
          </a>

          <a :href="withBase('/text/public-api')" class="rt-bento-card rt-bento-card--third">
            <div class="rt-bento-card__meta">公開 API v1・MCP</div>
            <h3>外部ツール・AI と安全に連携</h3>
            <p>REST / WebSocket / SSE と完全 Read-Only MCP。オフライン Playground・二層レート制限・緊急遮断に対応。</p>
            <span class="rt-bento-card__cta">API リファレンスを見る →</span>
          </a>

          <a :href="withBase('/guide/lite')" class="rt-bento-card rt-bento-card--third">
            <div class="rt-bento-card__meta">RukoTalk Lite（旧来互換版）</div>
            <h3>棒読み互換・ニコ生 NCV 単体向け</h3>
            <p>本家で切り離した HTTP 50080 / TCP 50001 / BouyomiChan.exe・2PC LAN が必要な環境向けの軽量エディション。</p>
            <span class="rt-bento-card__cta">Lite が必要な条件を見る →</span>
          </a>

          <a :href="withBase('/guide/interface')" class="rt-bento-card rt-bento-card--third">
            <div class="rt-bento-card__meta">共通操作・ホットキー</div>
            <h3>配信中に迷わないヘッダー設計</h3>
            <p>読み上げ／マイク／主副送出ミュート・手動発話ミニウィンドウ・設定プロファイル・NCV コメントモニターをヘッダーへ集約。</p>
            <span class="rt-bento-card__cta">画面の見方を見る →</span>
          </a>
        </div>
      </section>

      <!-- インタラクティブ構成ファインダー -->
      <SetupAdvisor />

      <!-- 全体エコシステム図 -->
      <section class="rt-section">
        <div class="rt-section__head">
          <h2>入出力と本家／Lite の全体マップ</h2>
          <p>クリックするとベクター画質のまま拡大・ズームして細部まで確認できます。</p>
        </div>
        <div class="diagram-frame rt-home-diagram">
          <span class="rt-zoom-pill" aria-hidden="true">クリックで拡大</span>
          <img :src="withBase('/images/ecosystem.svg')" alt="RukoTalk Ver.4.5.0 エコシステム全体図" />
          <div class="diagram-caption">RukoTalk（本家）と RukoTalk Lite の役割分担・入力ソース・出力連携の全体像</div>
        </div>
      </section>

      <!-- 配信現場を支える 4 つの約束 -->
      <section class="rt-section">
        <div class="rt-section__head">
          <h2>「安定化 ＞ 軽量化」と規約準拠の 4 つの約束</h2>
          <p>配信事故や規約違反を仕組みで防ぐことを最優先に設計しています。</p>
        </div>
        <div class="rt-pillars">
          <article v-for="p in pillars" :key="p.title" class="rt-pillar">
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
          </article>
        </div>
      </section>

      <!-- 下段クイックリンク -->
      <section class="rt-section rt-bottom-grid">
        <a :href="withBase('/guide/faq')" class="rt-wide-link">
          <div>
            <div class="rt-wide-link__meta">FAQ・トラブル対処</div>
            <h3>症状別の質問と解決手順をまとめて検索</h3>
            <p>二重読み上げ・DLL エラー・OBS 字幕・Lite 分離の疑問をその場で解決できます。</p>
          </div>
          <span class="rt-wide-link__arrow" aria-hidden="true">→</span>
        </a>
        <a :href="withBase('/notices')" class="rt-wide-link">
          <div>
            <div class="rt-wide-link__meta">利用条件・規約</div>
            <h3>クレジット表記・モデル規約・お問い合わせ</h3>
            <p>アプリ内クレジット自動コピー機能、個人／法人条件、公式 BOOTH 窓口を掲載しています。</p>
          </div>
          <span class="rt-wide-link__arrow" aria-hidden="true">→</span>
        </a>
      </section>
    </div>
  </div>
</template>
