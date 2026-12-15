<script setup>
const abbreviations = [
  ['1 / 2 / 3', 'Person'],
  ['SG / PL', 'Singular / plural'],
  ['EXCL', 'Exclusive'],
  ['NA', 'Non-active series'],
  ['R', 'Relational form'],
  ['REF', 'Referential ending'],
  ['PAT.NMLZ', 'Patient nominalizer'],
  ['REL.NMLZ', 'Relational nominalizer'],
  ['IMP', 'Imperative'],
  ['OBJ', 'Object'],
  ['DAT', 'Dative'],
]
</script>

<template>
  <table class="hl-abbreviation-table" aria-label="Gloss abbreviation guide">
    <thead><tr><th>Gloss</th><th>Meaning</th></tr></thead>
    <tbody><tr v-for="[label, meaning] in abbreviations" :key="label"><th scope="row">{{ label }}</th><td>{{ meaning }}</td></tr></tbody>
  </table>
</template>
