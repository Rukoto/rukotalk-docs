<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

interface SidebarItem {
  text: string
  link: string
}

interface SidebarGroup {
  text: string
  items?: SidebarItem[]
}

const route = useRoute()
const { theme, frontmatter } = useData()

const flowState = computed(() => {
  if (frontmatter.value?.layout === 'home') return null

  const basePath = withBase('/').replace(/\/$/, '')
  const raw = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  const current = basePath && raw.startsWith(basePath) ? raw.slice(basePath.length) || '/' : raw || '/'

  const sidebar = (theme.value?.sidebar ?? []) as SidebarGroup[]
  const flat: Array<{ group: string; text: string; link: string; groupIdx: number; indexInGroup: number; groupTotal: number }> = []

  sidebar.forEach((group, gIdx) => {
    const items = group.items ?? []
    items.forEach((item, iIdx) => {
      const clean = (item.link ?? '').replace(/\.html$/, '').replace(/\/$/, '')
      flat.push({
        group: group.text,
        text: item.text,
        link: item.link,
        groupIdx: gIdx,
        indexInGroup: iIdx + 1,
        groupTotal: items.length
      })
      void clean
    })
  })

  const idx = flat.findIndex(entry => entry.link.replace(/\.html$/, '').replace(/\/$/, '') === current)
  if (idx === -1) return null

  const cur = flat[idx]
  const prev = idx > 0 ? flat[idx - 1] : null
  const next = idx < flat.length - 1 ? flat[idx + 1] : null
  const siblings = flat
    .filter(entry => entry.groupIdx === cur.groupIdx && entry.link !== cur.link)
    .slice(0, 4)

  const progressPercent = Math.round((cur.indexInGroup / Math.max(1, cur.groupTotal)) * 100)

  let tone: 'text' | 'voice' | 'neutral' = 'neutral'
  if (cur.group.startsWith('TEXT')) tone = 'text'
  else if (cur.group.startsWith('VOICE')) tone = 'voice'

  return { cur, prev, next, siblings, progressPercent, tone }
})
</script>

<template>
  <nav v-if="flowState" class="rt-flow-footer" aria-label="章内ガイドナビゲーション">
    <div class="rt-flow-footer__meta">
      <div class="rt-flow-footer__chapter">
        <span class="rt-flow-footer__group">{{ flowState.cur.group }}</span>
        <span class="rt-flow-footer__step">{{ flowState.cur.indexInGroup }} / {{ flowState.cur.groupTotal }}</span>
      </div>
      <div class="rt-flow-footer__bar" aria-hidden="true">
        <div class="rt-flow-footer__bar-fill" :style="{ width: `${flowState.progressPercent}%` }"></div>
      </div>
    </div>

    <div class="rt-flow-footer__actions">
      <a v-if="flowState.prev" :href="withBase(flowState.prev.link)" class="rt-flow-back">
        <span class="rt-flow-back__arrow" aria-hidden="true">←</span>
        <span class="rt-flow-back__text">
          <small>前のページ</small>
          <strong>{{ flowState.prev.text }}</strong>
        </span>
      </a>
      <a v-else :href="withBase('/')" class="rt-flow-back">
        <span class="rt-flow-back__arrow" aria-hidden="true">←</span>
        <span class="rt-flow-back__text">
          <small>トップ</small>
          <strong>ドキュメントホーム</strong>
        </span>
      </a>

      <a v-if="flowState.next" :href="withBase(flowState.next.link)" class="rt-flow-next">
        <span class="rt-flow-next__text">
          <small>次に読む</small>
          <strong>{{ flowState.next.text }}</strong>
        </span>
        <span class="rt-flow-next__arrow" aria-hidden="true">→</span>
      </a>
      <a v-else :href="withBase('/guide/faq')" class="rt-flow-next">
        <span class="rt-flow-next__text">
          <small>困ったときは</small>
          <strong>FAQ・トラブル対処</strong>
        </span>
        <span class="rt-flow-next__arrow" aria-hidden="true">→</span>
      </a>
    </div>

    <div v-if="flowState.siblings.length > 0" class="rt-flow-footer__related">
      <span class="rt-flow-footer__related-label">このセクションの他ページ</span>
      <div class="rt-flow-footer__chips">
        <a
          v-for="sib in flowState.siblings"
          :key="sib.link"
          :href="withBase(sib.link)"
          class="rt-flow-chip"
        >
          {{ sib.text }}
        </a>
      </div>
    </div>
  </nav>
</template>
