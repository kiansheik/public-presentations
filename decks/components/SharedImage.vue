<script setup>
import { computed } from 'vue'
const props = defineProps({ image: { type: String, required: true }, alt: { type: String, default: '' } })
const images = import.meta.glob('../../public/assets/december-2026/**/*.{png,jpg,jpeg,svg}', { eager: true, import: 'default' })
const src = computed(() => images[`../../public/assets/december-2026/${props.image}`])
</script>
<template><img :src="src" :alt="alt" /></template>
