<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client/context.ts'
import { useNav } from '@slidev/client/composables/useNav.ts'
import recording from '../../public/assets/december-2026/portuguese/audio/tore-rorypaba.mp3?url'

const player = ref<HTMLAudioElement>()
const { $nav, $page } = useSlideContext()
const { isPrintMode } = useNav()
watch(() => $nav.value.currentPage, page => {
  if (page !== $page.value) player.value?.pause()
})
onBeforeUnmount(() => player.value?.pause())
</script>

<template>
  <div class="pt-tore-audio">
    <p>Toré Rorypaba · áudio do capítulo 4</p>
    <audio v-if="!isPrintMode" ref="player" :src="recording" controls preload="metadata"
      aria-label="Ouvir Toré Rorypaba" @keydown.stop />
    <a href="https://drive.google.com/file/d/1AfKz5dTQfCEUiDTwtxppmhOt1PwWy88V/view" target="_blank" rel="noopener noreferrer">Abrir áudio original</a>
  </div>
</template>
