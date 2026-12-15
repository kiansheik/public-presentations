<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import SharedImage from './SharedImage.vue'
defineProps({ image: {type:String,required:true}, alt: {type:String,required:true}, caption: {type:String,default:'Anchieta (1595) · fac-símile de 1876'} })
const expanded = ref(false)
const opener = ref(null)
const closer = ref(null)
async function open() { expanded.value = true; await nextTick(); closer.value?.focus() }
function close() { expanded.value = false; opener.value?.focus() }
function resumeNavigation(event) {
  // Slidev pauses shortcuts while buttons have focus. Return focus for keyboard
  // access, then release it when the presenter asks to navigate.
  if (['ArrowLeft','ArrowRight','PageDown','PageUp',' '].includes(event.key)) {
    if (event.key === ' ') event.preventDefault()
    opener.value?.blur()
  }
}
function keyboard(event) {
  if (!expanded.value) return
  if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); close() }
  // A source page stays open until the presenter closes it; arrow keys scroll it.
  else if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','PageDown','PageUp',' '].includes(event.key)) event.stopImmediatePropagation()
  else if (event.key === 'Tab') { event.preventDefault(); closer.value?.focus() }
}
onMounted(()=>window.addEventListener('keydown',keyboard,true))
onBeforeUnmount(()=>window.removeEventListener('keydown',keyboard,true))
</script>
<template>
  <figure class="pt-reader-figure">
    <button ref="opener" class="pt-source-open" type="button" :aria-label="`Ampliar: ${alt}`" @click.stop="open" @keydown="resumeNavigation">
      <SharedImage :image="image" :alt="alt" />
      <span>Ampliar página</span>
    </button>
    <figcaption>{{ caption }}</figcaption>
  </figure>
  <Teleport to="body">
    <div v-if="expanded" class="pt-source-dialog" role="dialog" aria-modal="true" :aria-label="alt" @click.self="close">
      <button ref="closer" class="pt-source-close" type="button" @click.stop="close">Voltar ao slide · Esc</button>
      <SharedImage :image="image" :alt="alt" />
    </div>
  </Teleport>
</template>
<style>
.pt26 .pt-reader-figure {margin:0; text-align:center}
.pt26 .pt-source-open {display:block; width:100%; padding:0; border:0; background:none; color:#e1e5e5; cursor:zoom-in; text-align:center}
.pt26 .pt-source-open img {width:100%; height:460px; max-height:460px; object-fit:contain}
.pt26 .pt-source-open span {display:block; font:16px Arial,sans-serif; margin-top:5px; text-decoration:underline; text-underline-offset:3px}
.pt26 .pt-reader-figure figcaption {text-align:center; font-size:15px; margin-top:8px}
.pt-source-dialog {position:fixed; inset:0; z-index:10000; overflow:auto; background:rgba(18,29,35,.98); padding:70px 32px 40px; text-align:center; overscroll-behavior:contain}
.pt-source-dialog>img {display:block; background:#fff; width:min(100%,1050px); max-width:none; max-height:none; height:auto; margin:0 auto; object-fit:contain}
.pt-source-close {position:fixed; top:16px; right:24px; z-index:10001; border:1px solid #dcc06a; border-radius:3px; background:#37474f; color:#fff1c6; padding:10px 18px; font:20px Arial,sans-serif; cursor:pointer}
.pt-source-open:focus-visible,.pt-source-close:focus-visible {outline:3px solid #f0d887; outline-offset:5px}
html.print .pt26 .pt-source-open span {display:none}
@media print {.pt26 .pt-source-open span {display:none}.pt-source-dialog {display:none}}
</style>
