<script setup lang="ts">
import { computed, onBeforeUnmount, watchEffect } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

interface Crumb {
  text: string
  link?: string
}

const route = useRoute()
const { theme, frontmatter } = useData()

const breadcrumbState = computed(() => {
  if (frontmatter.value?.layout === 'home') return null
  const currentPath = route.path
    .replace(/\.html$/, '')
    .replace(/\/$/, '')
  const basePath = withBase('/').replace(/\/$/, '')
  const normalizedCurrent = basePath && currentPath.startsWith(basePath)
    ? currentPath.slice(basePath.length) || '/'
    : currentPath || '/'

  const sidebar = (theme.value?.sidebar ?? []) as Array<{
    text: string
    items?: Array<{ text: string; link?: string }>
  }>

  for (const group of sidebar) {
    for (const item of group.items ?? []) {
      const itemLink = (item.link ?? '').replace(/\.html$/, '').replace(/\/$/, '')
      if (itemLink && itemLink === normalizedCurrent) {
        let tone: 'text' | 'voice' | 'neutral' = 'neutral'
        if (group.text.startsWith('TEXT')) tone = 'text'
        else if (group.text.startsWith('VOICE')) tone = 'voice'
        const crumbs: Crumb[] = [
          { text: 'ホーム', link: withBase('/') },
          { text: group.text },
          { text: item.text }
        ]
        return { crumbs, tone }
      }
    }
  }
  return null
})

watchEffect(() => {
  if (typeof document === 'undefined') return
  const tone = breadcrumbState.value?.tone ?? 'neutral'
  document.documentElement.dataset.rtRoute = tone
})

onBeforeUnmount(() => {
  if (typeof document === 'undefined') return
  delete document.documentElement.dataset.rtRoute
})
</script>

<template>
  <nav v-if="breadcrumbState" class="rt-breadcrumbs" aria-label="パンくずリスト">
    <ol>
      <li v-for="(c, idx) in breadcrumbState.crumbs" :key="`${c.text}-${idx}`">
        <a v-if="c.link" :href="c.link">{{ c.text }}</a>
        <span v-else :class="{ 'rt-breadcrumbs__current': idx === breadcrumbState.crumbs.length - 1 }">{{ c.text }}</span>
        <span v-if="idx < breadcrumbState.crumbs.length - 1" class="rt-breadcrumbs__sep" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>
