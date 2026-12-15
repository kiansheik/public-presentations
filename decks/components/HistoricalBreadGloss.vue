<script setup>
// Segmentation and gloss: qualification 10-development.tex, ex:daily-bread.
const words = [
  ['oré=', '1PL.EXCL.NA='],
  ['r-embi-’u', 'R-PAT.NMLZ-ingest'],
  ['’ar-a', 'day-REF'],
  ['îabi’õ-ndûar-a', 'each-REL.NMLZ-REF'],
  ['e-î-me’eng', '2SG.IMP-3.OBJ-give'],
  ['kori', 'today'],
  ['oré-be', '1PL.EXCL-DAT'],
]
</script>

<template>
  <div class="hl-interlinear" aria-label="Segmented Tupi request with English grammatical glosses">
    <div v-for="([form, gloss], index) in words" :key="form" :style="{ gridColumn: `span ${index < 3 ? 4 : 3}` }">
      <span class="hl-igt-form">{{ form }}</span>
      <span class="hl-igt-gloss">{{ gloss }}</span>
    </div>
  </div>
  <p class="hl-translation">“Give us today our food of each day.”</p>
</template>
