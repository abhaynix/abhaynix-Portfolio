<!-- Gallery and cache panel are illustrative: no client photos or measured traffic figures. -->
<template>
  <div class="pp">
    <div class="pp-main">
      <div class="pp-gallery" aria-hidden="true">
        <span v-for="(tile, i) in tiles" :key="i" class="pp-tile" :style="{ '--a': tile[0], '--b': tile[1] }"><b>{{ tile[2] }}</b></span>
      </div>
      <section class="pp-panel">
        <h3>{{ fr ? 'Télémétrie du cache CDN' : 'CDN Edge Cache Telemetry' }}</h3>
        <svg viewBox="0 0 240 70" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="0,56 30,44 60,50 90,34 120,42 150,24 180,32 210,16 240,10" />
        </svg>
        <dl>
          <div v-for="row in rows" :key="row[0]"><dt>{{ row[0] }}</dt><dd>{{ row[1] }}</dd></div>
        </dl>
        <p class="pp-note">{{ fr ? 'Aperçu illustratif, pas des mesures réelles' : 'Illustrative preview, not live measurements' }}</p>
      </section>
    </div>
    <div class="pp-flow">
      <ClientOnly>
        <CdnFlow3D :locale="locale" />
      </ClientOnly>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import CdnFlow3D from '~/components/three/cases/CdnFlow3D.vue'
import type { Locale } from '~/data/types'

const props = defineProps<{ locale: Locale }>()
const fr = computed(() => props.locale === 'fr')
const tiles = [
  ['#25344a', '#0f141d', 'R2'], ['#3a3044', '#141017', 'R2'], ['#1f3b3a', '#0d1514', 'CDN'], ['#45382c', '#17120e', 'R2'],
  ['#2c3a2a', '#10150f', 'CDN'], ['#233a52', '#0c141d', 'R2'], ['#42303a', '#160f13', 'CDN'], ['#303640', '#101216', 'R2'],
]
const rows = computed(() => fr.value
  ? [['Métadonnées', 'Cloud Firestore'], ['Fichiers', 'Cloudflare R2'], ['Diffusion', 'Cache CDN'], ['Images', 'Responsives']]
  : [['Metadata', 'Cloud Firestore'], ['Files', 'Cloudflare R2'], ['Delivery', 'CDN cache'], ['Images', 'Responsive']])
</script>

<style scoped>
.pp-main { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr); gap: 14px; padding: 16px; }
.pp-gallery { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.pp-tile { position: relative; min-height: 96px; overflow: hidden; border: var(--hairline); border-radius: 8px; background: radial-gradient(circle at 30% 25%, var(--a), var(--b) 75%); }
.pp-tile b { position: absolute; top: 6px; left: 6px; padding: 2px 6px; border: 1px solid var(--color-border-glass-subtle); border-radius: 4px; background: var(--color-bg-glass); color: var(--color-text-primary); font: 10px var(--font-geist-mono); }
.pp-panel { min-width: 0; padding: 14px; border: 1px solid var(--color-border-accent); border-radius: var(--radius-sm); background: var(--color-surface-card); box-shadow: var(--bevel); font: 11px var(--font-geist-mono); }
.pp-panel h3 { margin: 0 0 8px; color: var(--color-accent); font: 600 11px var(--font-geist-mono); letter-spacing: 0.08em; text-transform: uppercase; }
.pp-panel svg { display: block; width: 100%; height: 56px; margin-bottom: 8px; }
.pp-panel polyline { fill: none; stroke: var(--color-accent); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
.pp-panel dl { margin: 0; }
.pp-panel dl div { display: flex; justify-content: space-between; gap: 8px; padding: 5px 0; border-top: 1px solid var(--color-border-glass-faint); color: var(--color-text-body); }
.pp-panel dd { margin: 0; color: var(--color-text-primary); text-align: right; }
.pp-note { margin: 8px 0 0; color: var(--color-text-dim); font-size: 10px; }
.pp-flow { height: 180px; border-top: var(--hairline); }
@media (max-width: 800px) {
  .pp-main { grid-template-columns: minmax(0, 1fr); padding: 12px; gap: 12px; }
  .pp-tile { min-height: 64px; }
}
@media (max-width: 480px) {
  .pp-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
