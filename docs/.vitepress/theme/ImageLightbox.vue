<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const isOpen = ref(false)
const imgSrc = ref('')
const imgAlt = ref('')
const isSvg = ref(false)
const scale = ref(1)

function openLightbox(img: HTMLImageElement) {
  const src = img.currentSrc || img.getAttribute('src') || ''
  if (!src) return
  imgSrc.value = src
  imgAlt.value = img.getAttribute('alt') || ''
  isSvg.value = src.toLowerCase().includes('.svg')
  scale.value = 1
  isOpen.value = true
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  isOpen.value = false
  document.body.style.overflow = ''
}

function zoomIn() {
  scale.value = Math.min(3, Math.round((scale.value + 0.25) * 100) / 100)
}

function zoomOut() {
  scale.value = Math.max(0.5, Math.round((scale.value - 0.25) * 100) / 100)
}

function resetZoom() {
  scale.value = 1
}

function onDocumentClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (!target) return
  if (target.tagName === 'IMG' && target.closest('.diagram-frame, .screenshot-frame')) {
    openLightbox(target as HTMLImageElement)
    return
  }
  const zoomPill = target.closest('.rt-zoom-pill')
  if (zoomPill) {
    const img = zoomPill.closest('.diagram-frame, .screenshot-frame')?.querySelector('img')
    if (img instanceof HTMLImageElement) openLightbox(img)
  }
}

function onKeyDown(event: KeyboardEvent) {
  if (!isOpen.value) return
  if (event.key === 'Escape') closeLightbox()
  else if (event.key === '+' || event.key === '=') zoomIn()
  else if (event.key === '-') zoomOut()
  else if (event.key === '0') resetZoom()
}

function onWheel(event: WheelEvent) {
  if (!event.ctrlKey && !event.metaKey) return
  event.preventDefault()
  if (event.deltaY < 0) zoomIn()
  else zoomOut()
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="rt-lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="imgAlt || '画像拡大表示'"
      @click.self="closeLightbox"
      @wheel="onWheel"
    >
      <div class="rt-lightbox__toolbar">
        <span class="rt-lightbox__title">{{ imgAlt }}</span>
        <div class="rt-lightbox__actions">
          <button type="button" class="rt-lightbox__btn" @click="zoomOut" title="縮小 (-)">−</button>
          <button type="button" class="rt-lightbox__btn" @click="resetZoom" title="等倍 (0)">{{ Math.round(scale * 100) }}%</button>
          <button type="button" class="rt-lightbox__btn" @click="zoomIn" title="拡大 (+)">＋</button>
          <a class="rt-lightbox__btn" :href="imgSrc" target="_blank" rel="noopener noreferrer" title="新しいタブで開く">↗</a>
          <button type="button" class="rt-lightbox__btn rt-lightbox__btn--close" @click="closeLightbox" title="閉じる (Esc)">✕</button>
        </div>
      </div>
      <div class="rt-lightbox__viewport" @click.self="closeLightbox">
        <img
          :src="imgSrc"
          :alt="imgAlt"
          class="rt-lightbox__img"
          :class="{ 'rt-lightbox__img--svg': isSvg }"
          :style="isSvg
            ? { width: `calc(min(1280px, 94vw) * ${scale})`, maxWidth: 'none' }
            : { transform: `scale(${scale})` }"
        />
      </div>
    </div>
  </Teleport>
</template>
