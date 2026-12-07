<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client/context.ts'
import { useNav } from '@slidev/client/composables/useNav.ts'

// Never publish the personal ID. A classroom computer can supply it for one tab.
const videoId = ref(import.meta.env.DEV ? import.meta.env.VITE_WORKSHOP_VIDEO_ID || '' : '')
const input = ref('')
const error = ref('')
const configuring = ref(false)
const sessionKey = 'portuguese-workshop-video'
onMounted(() => {
  try { videoId.value ||= sessionStorage.getItem(sessionKey) || '' } catch { /* Memory-only mode still works. */ }
})
function configure() {
  let id = input.value.trim()
  if (!/^[\w-]{11}$/.test(id)) {
    try {
      const url = new URL(id)
      const host = url.hostname.replace(/^www\./, '')
      id = host === 'youtu.be' ? url.pathname.slice(1) : ['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)
        ? url.searchParams.get('v') || url.pathname.match(/^\/(?:shorts|embed)\/([\w-]{11})\/?$/)?.[1] || '' : ''
    } catch { id = '' }
  }
  if (!/^[\w-]{11}$/.test(id)) { error.value = 'Cole um link válido do YouTube.'; return }
  videoId.value = id
  try { sessionStorage.setItem(sessionKey, id) } catch { /* Private browsing can disable storage. */ }
  input.value = ''
  error.value = ''
  configuring.value = false
}
const opened = ref(false)
const { $nav, $page } = useSlideContext()
// The fixed navigation injected into bulk PDF pages reports print=false;
// use the global router state for both single-slide and bulk exports.
const { isPrintMode } = useNav()
const available = computed(() => /^[\w-]{11}$/.test(videoId.value) && !isPrintMode.value)
const active = computed(() => $nav.value.currentPage === $page.value)
watch(active, value => { if (!value) opened.value = false })
const embedUrl = computed(() => `https://www.youtube-nocookie.com/embed/${videoId.value}?playsinline=1&rel=0`)
const watchUrl = computed(() => `https://www.youtube.com/watch?v=${videoId.value}`)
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
      <button v-else-if="!isPrintMode" type="button" @click.stop="configuring = true">Preparar vídeo</button>
      <p v-else class="pt-private-video-placeholder">Registro pessoal<br>Exibição em sala</p>
    </div>
    <a v-if="available" :href="watchUrl" target="_blank" rel="noopener noreferrer">Abrir no YouTube</a>
    <dialog :open="configuring && !isPrintMode" class="pt-video-setup" aria-label="Preparar vídeo pessoal" @keydown.stop>
      <form @submit.prevent="configure">
        <label for="pt-video-link">Link do vídeo para esta sessão</label>
        <input id="pt-video-link" v-model="input" type="text" autocomplete="off" placeholder="Cole o link do YouTube" />
        <p>Salvo apenas nesta aba.</p>
        <p v-if="error" role="alert">{{ error }}</p>
        <div><button type="submit">Usar vídeo</button><button type="button" @click="configuring = false">Cancelar</button></div>
      </form>
    </dialog>
  </div>
</template>
