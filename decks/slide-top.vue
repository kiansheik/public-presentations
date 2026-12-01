<script setup>
import { useSlideContext } from '@slidev/client'
const { $page, $slidev } = useSlideContext()
</script>
<template>
  <div v-if="$slidev.configs.defaults?.class === 'dec26'" style="position:absolute;right:44px;bottom:18px;font:16px Arial,sans-serif;color:#52636a;z-index:30;pointer-events:none">{{ $page }}</div>
</template>
