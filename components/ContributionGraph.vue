<template>
  <div class="cg">
    <p class="cg-total">{{ total.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-GB') }} {{ fr ? 'contributions sur l’année écoulée' : 'contributions in the last year' }}</p>
    <div ref="scroller" class="cg-scroll" tabindex="0" :aria-label="fr ? 'Calendrier des contributions GitHub' : 'GitHub contribution calendar'">
      <svg :viewBox="`0 0 ${width} 100`" :width="width" height="100" aria-hidden="true">
        <text v-for="m in months" :key="m.x" :x="m.x" y="9">{{ m.label }}</text>
        <rect v-for="c in cells" :key="c.date" :x="c.x" :y="c.y" width="10" height="10" rx="2" :class="`l${c.level}`" />
      </svg>
    </div>
    <p class="cg-legend" aria-hidden="true">
      {{ fr ? 'Moins' : 'Less' }}<i v-for="n in 5" :key="n" :class="`l${n - 1}`" />{{ fr ? 'Plus' : 'More' }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'

const props = defineProps<{ locale: Locale; total: number; days: Array<{ date: string; level: number }> }>()
const fr = computed(() => props.locale === 'fr')

const STEP = 13
const utc = (date: string) => new Date(`${date}T00:00:00Z`)
// Columns are weeks starting on Sunday, as on the GitHub profile.
const cells = computed(() => {
  const offset = props.days.length ? utc(props.days[0].date).getUTCDay() : 0
  return props.days.map((day, i) => ({
    ...day,
    x: Math.floor((i + offset) / 7) * STEP,
    y: 16 + ((i + offset) % 7) * 12,
  }))
})
const width = computed(() => (cells.value.at(-1)?.x ?? 0) + STEP)
const months = computed(() => cells.value
  .filter((c) => utc(c.date).getUTCDate() === 1 && c.x < width.value - 2 * STEP)
  .map((c) => ({ x: c.x, label: utc(c.date).toLocaleDateString(fr.value ? 'fr-FR' : 'en-GB', { month: 'short', timeZone: 'UTC' }) })))

// On narrow screens start at the most recent weeks.
const scroller = ref<HTMLElement | null>(null)
onMounted(() => {
  if (scroller.value) scroller.value.scrollLeft = scroller.value.scrollWidth
})
</script>

<style scoped>
.cg { min-width: 0; }
.cg p { margin: 0; }
.cg-total { margin-bottom: 12px !important; color: var(--color-text-primary); font-size: 15px; font-weight: 500; }
.cg-scroll { overflow-x: auto; overscroll-behavior-x: contain; }
.cg svg { display: block; width: 100%; min-width: 620px; height: auto; }
.cg text { fill: var(--color-text-dim); font: 9px var(--font-geist-mono); }
.cg-legend { display: flex; align-items: center; justify-content: flex-end; gap: 4px; margin-top: 8px !important; font: 11px var(--font-geist-mono); color: var(--color-text-dim); }
.cg-legend i { width: 10px; height: 10px; border-radius: 2px; }
rect.l0 { fill: #ffffff12; }
rect.l1 { fill: #78beff4d; }
rect.l2 { fill: #78beff80; }
rect.l3 { fill: #78beffb3; }
rect.l4 { fill: #78beff; }
i.l0 { background: #ffffff12; }
i.l1 { background: #78beff4d; }
i.l2 { background: #78beff80; }
i.l3 { background: #78beffb3; }
i.l4 { background: #78beff; }
</style>
