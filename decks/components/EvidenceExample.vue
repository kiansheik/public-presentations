<script setup>
import { computed } from 'vue'
import examples from '../../shared/december-2026/examples.json'
const props = defineProps({ example: { type: String, required: true }, lang: { type: String, default: 'en' }, simple: { type: Boolean, default: false }, quiz: { type: Boolean, default: false } })
const data = computed(() => examples[props.example])
</script>
<template>
  <div v-if="data" class="example">
    <p class="label">{{ data.label[lang] }}</p>
    <div :class="{ 'example-grid': data.rows.length === 2 }">
      <div v-for="row in data.rows" :key="row.form">
        <p class="form">{{ row.form }}</p>
        <p v-if="row.gloss && !simple" class="gloss">{{ row.gloss }}</p>
        <p v-if="!quiz" class="translation">{{ row.translation[lang] }}</p>
      </div>
    </div>
    <p class="source">{{ simple ? 'Anchieta (1595), cap. IV, ff. 8r–8v. Formas normalizadas.' : data.source[lang] }}</p>
  </div>
  <p v-else>Unknown example: {{ example }}</p>
</template>
