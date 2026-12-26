<template>
  <div ref="host" class="sf" role="img" :aria-label="description">
    <div ref="layer" class="sf-labels" aria-hidden="true">
      <span v-for="(label, idx) in labels" :key="idx" class="sf-label" :class="label.tone && `is-${label.tone}`">{{ label.text }}</span>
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
const { failed } = useThreeScene(host, layer, () => props.labels, props.build)
</script>

<style scoped>
.sf { position: relative; width: 100%; height: 100%; overflow: hidden; touch-action: pan-y; }
.sf :deep(canvas) { display: block; width: 100%; height: 100%; }
.sf-labels { position: absolute; inset: 0; pointer-events: none; }
.sf-label {
  position: absolute;
  top: 0;
  left: 0;
  max-width: calc(100% - 12px);
  padding: 2px 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  border: var(--hairline);
  border-radius: 6px;
  background: var(--color-bg-glass);
  color: var(--color-text-primary);
  font: 11px/1.5 var(--font-geist-mono);
  white-space: nowrap;
  opacity: 0;
  transition: opacity var(--duration-enter) var(--ease-out);
}
.sf-label.is-strong { border-color: var(--color-border-accent); box-shadow: var(--bevel); }
.sf-label.is-success { border-color: var(--color-status-success-border); color: var(--color-status-success); }
.sf-fallback { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; padding: 24px; color: var(--color-text-body); text-align: center; font: 12px/1.7 var(--font-geist-mono); }
@media (max-width: 480px) { .sf-label { padding: 2px 6px; font-size: 10px; line-height: 1.4; } }
@media (prefers-reduced-motion: reduce) { .sf-label { transition: none; } }
</style>
