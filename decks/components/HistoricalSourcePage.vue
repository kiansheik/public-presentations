<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import SharedImage from './SharedImage.vue'
defineProps({ image: { type: String, required: true }, expandedImage: { type: String, default: '' }, alt: { type: String, required: true }, caption: { type: String, default: '' }, label: { type: String, default: 'Enlarge diagram' } })
const expanded = ref(false)
const opener = ref(null)
const closer = ref(null)
async function open() { expanded.value = true; await nextTick(); closer.value?.focus() }
function close() { expanded.value = false; opener.value?.focus() }
function resume(event) { if (['ArrowLeft','ArrowRight','PageDown','PageUp',' '].includes(event.key)) { if (event.key === ' ') event.preventDefault(); opener.value?.blur() } }
function key(event) {
  if (!expanded.value) return
  if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); close() }
  else if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','PageDown','PageUp',' '].includes(event.key)) event.stopImmediatePropagation()
  else if (event.key === 'Tab') { event.preventDefault(); closer.value?.focus() }
}
onMounted(() => window.addEventListener('keydown', key, true))
onBeforeUnmount(() => window.removeEventListener('keydown', key, true))
</script>
<template>
  <figure class="hl-zoom-figure">
    <button ref="opener" class="hl-source-open" type="button" :aria-label="`Enlarge: ${alt}`" @click.stop="open" @keydown="resume">
      <SharedImage :image="image" :alt="alt" />
      <span>{{ label }}</span>
    </button>
    <figcaption>{{ caption }}</figcaption>
  </figure>
  <Teleport to="body">
    <div v-if="expanded" class="hl-source-dialog" role="dialog" aria-modal="true" :aria-label="alt" @click.self="close">
      <button ref="closer" type="button" @click.stop="close">Back to slide · Esc</button>
      <SharedImage :image="expandedImage || image" :alt="alt" />
    </div>
  </Teleport>
</template>
<style>
.hl-source-dialog{position:fixed;inset:0;z-index:10000;overflow:auto;background:rgba(18,29,35,.98);padding:75px 28px 40px;text-align:center;overscroll-behavior:contain}
.hl-source-dialog>img{display:block;width:max(100%,1400px);max-width:none;max-height:none;height:auto;margin:auto;background:#fff;object-fit:contain}
.hl-source-dialog>button{position:fixed;top:16px;right:24px;z-index:10001;border:1px solid #dcc06a;border-radius:3px;background:#37474f;color:#fff1c6;padding:10px 18px;font:20px Arial,sans-serif}
.hl-source-open:focus-visible,.hl-source-dialog>button:focus-visible{outline:3px solid #f0d887;outline-offset:5px}
html.print .hl-source-open span{display:none}
@media print{.hl-source-open span,.hl-source-dialog{display:none}}
</style>
