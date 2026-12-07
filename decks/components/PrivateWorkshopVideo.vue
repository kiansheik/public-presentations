<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client/context.ts'

// Local classroom playback only. Never inline a personal video's ID in this file.
// Production builds discard this branch, including the local environment value.
const videoId = import.meta.env.DEV ? import.meta.env.VITE_WORKSHOP_VIDEO_ID : ''
const opened = ref(false)
const { $nav, $page } = useSlideContext()
const available = computed(() => /^[\w-]{11}$/.test(videoId || '') && !$nav.value.isPrintMode)
const active = computed(() => $nav.value.currentPage === $page.value)
watch(active, value => { if (!value) opened.value = false })
const embedUrl = computed(() => `https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&rel=0`)
const watchUrl = computed(() => `https://www.youtube.com/watch?v=${videoId}`)
</script>

<template>
  <div class="pt-private-video">
    <div class="pt-private-video-frame">
      <iframe v-if="available && opened && active" :src="embedUrl" title="Conversa com Cotinha"
        allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin" />
      <button v-else-if="available" type="button" @click.stop="opened = true">
        <span aria-hidden="true">▶</span>Assistir à conversa
      </button>
      <p v-else class="pt-private-video-placeholder">Registro pessoal<br>Exibição em sala</p>
    </div>
    <a v-if="available" :href="watchUrl" target="_blank" rel="noopener noreferrer">Abrir no YouTube</a>
  </div>
</template>
