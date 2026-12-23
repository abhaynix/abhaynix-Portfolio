<template>
  <div ref="host" class="sf" role="img" :aria-label="description">
    <div ref="layer" class="sf-labels" aria-hidden="true">
      <span v-for="label in labels" :key="label.text" class="sf-label" :class="label.tone && `is-${label.tone}`">{{ label.text }}</span>
    </div>
    <p v-if="failed" class="sf-fallback">{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useThreeScene, type SceneContext, type SceneLabel, type SceneSetup } from '~/composables/useThreeScene'

const props = defineProps<{
  description: string
  labels: SceneLabel[]
  build: (ctx: SceneContext) => SceneSetup
}>()

const host = ref<HTMLElement | null>(null)
const layer = ref<HTMLElement | null>(null)
const { failed } = useThreeScene(host, layer, props.labels, props.build)
</script>

<style scoped>
.sf { position: relative; width: 100%; height: 100%; overflow: hidden; touch-action: pan-y; }
.sf :deep(canvas) { display: block; width: 100%; height: 100%; }
.sf-labels { position: absolute; inset: 0; pointer-events: none; }
.sf-label { position: absolute; top: 0; left: 0; padding: 2px 8px; border: 1px solid var(--color-border-glass, #ffffff14); border-radius: 6px; background: rgb(11 11 11 / 0.82); color: var(--color-text-primary, #fafafa); font: 11px/1.5 var(--font-geist-mono, monospace); white-space: nowrap; opacity: 0; }
.sf-label.is-strong { border-color: var(--color-accent, #78beff); box-shadow: var(--glow-shadow, 0 0 18px rgb(120 190 255 / 0.28)); }
.sf-label.is-success { color: var(--color-status-success, #4ade80); }
.sf-fallback { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; padding: 24px; text-align: center; font: 12px/1.7 var(--font-geist-mono, monospace); }
@media (max-width: 480px) { .sf-label { padding: 1px 5px; font-size: 9.5px; } }
</style>
