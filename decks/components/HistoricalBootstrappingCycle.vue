<script setup>
import { useId } from 'vue'

// Adapted from the native ENAPOL method-flowchart (deck source, lines 296–345).
// Source + formal structure become one encoding step. The revision loop and
// regression gate make the original presenter notes explicit in the diagram.
const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
const arrow = `bootstrap-arrow-${id}`
const revisionArrow = `bootstrap-revision-${id}`
const title = `bootstrap-title-${id}`
const description = `bootstrap-description-${id}`

const steps = [
  { n: 1, x: 54, y: 24, label: 'Encode a source line', detail: 'reading + explicit relations' },
  { n: 2, x: 414, y: 24, label: 'Generate', detail: 'form + annotations' },
  { n: 3, x: 774, y: 24, label: 'Compare', detail: 'with the checked reading' },
  { n: 4, x: 774, y: 290, label: 'Accept this case', detail: 'save its comparison reference' },
  { n: 5, x: 414, y: 290, label: 'Run full regression', detail: 'all accepted passages' },
  { n: 6, x: 54, y: 290, label: 'Next source line', detail: 'extend the corpus' },
]
</script>

<template>
  <svg
    class="hl-bootstrap-cycle"
    viewBox="0 0 1080 440"
    role="img"
    :aria-labelledby="`${title} ${description}`"
  >
    <title :id="title">Corpus-guided bootstrapping and regression</title>
    <desc :id="description">
      Encode a source line, generate its form and annotations, and compare with
      the checked reading. A mismatch returns to revision of the reading,
      analysis, lexicon, or rule. Accept a supported case as a comparison
      reference, rerun every accepted passage, and move to the next source line
      only after regression passes. Regression failures also return to revision.
    </desc>

    <defs>
      <marker :id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#dcc06a" />
      </marker>
      <marker :id="revisionArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#efb39d" />
      </marker>
    </defs>

    <!-- Clockwise success path, including the return to the next analysis. -->
    <g class="hl-bootstrap-path" :marker-end="`url(#${arrow})`">
      <path d="M306 79 H414" />
      <path d="M666 79 H774" />
      <path d="M900 134 V290" />
      <path d="M774 345 H666" />
      <path d="M414 345 H306" />
      <path d="M54 345 H32 Q12 345 12 325 V99 Q12 79 32 79 H54" />
    </g>

    <text class="hl-bootstrap-route-label" x="916" y="220">match</text>
    <text class="hl-bootstrap-route-label" x="360" y="328" text-anchor="middle">pass</text>

    <!-- Both a new mismatch and an earlier regression failure require revision. -->
    <g class="hl-bootstrap-revision-path" :marker-end="`url(#${revisionArrow})`">
      <path d="M810 134 V216 H730" />
      <path d="M540 290 V247" />
      <path d="M300 216 H180 V134" />
    </g>
    <text class="hl-bootstrap-failure-label" x="752" y="190">differs</text>
    <text class="hl-bootstrap-failure-label" x="553" y="275">fails</text>

    <text class="hl-bootstrap-state" x="515" y="164" text-anchor="middle">Shared grammar and lexicon</text>
    <rect class="hl-bootstrap-revision-box" x="300" y="185" width="430" height="62" rx="3" />
    <text class="hl-bootstrap-revision-text" x="515" y="211" text-anchor="middle">
      <tspan x="515">Revise the reading, analysis,</tspan>
      <tspan x="515" dy="25">lexicon, or shared rule</tspan>
    </text>

    <g v-for="step in steps" :key="step.n" :transform="`translate(${step.x} ${step.y})`">
      <rect class="hl-bootstrap-step" width="252" height="110" rx="3" />
      <text class="hl-bootstrap-number" x="14" y="24">{{ step.n }}</text>
      <text class="hl-bootstrap-step-title" x="126" y="52" text-anchor="middle">{{ step.label }}</text>
      <text class="hl-bootstrap-step-detail" x="126" y="83" text-anchor="middle">{{ step.detail }}</text>
    </g>
  </svg>
</template>

<style scoped>
.hl-bootstrap-cycle {
  display: block;
  width: 100%;
  height: auto;
  max-height: 430px;
  overflow: visible;
  font-family: Charis, Georgia, serif;
}
.hl-bootstrap-path,
.hl-bootstrap-revision-path {
  fill: none;
  stroke: #dcc06a;
  stroke-width: 2.5;
  stroke-linejoin: round;
}
.hl-bootstrap-revision-path {
  stroke: #efb39d;
  stroke-dasharray: 6 5;
}
.hl-bootstrap-step {
  fill: #314149;
  stroke: #9aa8a8;
  stroke-width: 1.4;
}
.hl-bootstrap-step-title {
  fill: #fff1c6;
  font-size: 24px;
  font-weight: 600;
}
.hl-bootstrap-step-detail {
  fill: #eef1ef;
  font-size: 18px;
}
.hl-bootstrap-number,
.hl-bootstrap-route-label {
  fill: #dcc06a;
  font-family: Arial, sans-serif;
  font-size: 18px;
}
.hl-bootstrap-state {
  fill: #c6ced1;
  font-family: Arial, sans-serif;
  font-size: 18px;
}
.hl-bootstrap-failure-label {
  fill: #efb39d;
  font-family: Arial, sans-serif;
  font-size: 18px;
}
.hl-bootstrap-revision-box {
  fill: #2b3a42;
  stroke: #efb39d;
  stroke-width: 1.2;
}
.hl-bootstrap-revision-text {
  fill: #fff1c6;
  font-size: 22px;
}
</style>
