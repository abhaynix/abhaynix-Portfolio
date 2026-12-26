<template>
  <div class="cg">
    <template v-if="days.length > 0">
      <p class="cg-total">{{ total.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-GB') }} {{ fr ? 'contributions sur l’année écoulée' : 'contributions in the last year' }}</p>
      <div ref="scroller" class="cg-scroll" tabindex="0" :aria-label="fr ? 'Calendrier des contributions GitHub' : 'GitHub contribution calendar'">
        <svg :viewBox="`0 0 ${width} 100`" :width="width" height="100" aria-hidden="true">
          <text v-for="m in months" :key="m.x" :x="m.x" y="9">{{ m.label }}</text>
          <rect v-for="c in cells" :key="c.date" :x="c.x" :y="c.y" width="10" height="10" rx="2" :class="`l${c.level}`" />
        </svg>
      </div>
      <div class="cg-foot">
        <span class="cg-hint" aria-hidden="true">{{ fr ? '← Faire défiler →' : '← Scroll →' }}</span>
        <p class="cg-legend" aria-hidden="true">
          {{ fr ? 'Moins' : 'Less' }}<i v-for="n in 5" :key="n" :class="`l${n - 1}`" />{{ fr ? 'Plus' : 'More' }}
        </p>
      </div>
    </template>
    <p v-else class="cg-empty" role="status">
      {{ fr ? 'Aucune donnée de contribution disponible pour cette période.' : 'No contribution data available for this period.' }}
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
.cg-total { margin: 0 0 12px; color: var(--color-text-primary); font-size: 15px; font-weight: 500; }
.cg-scroll {
  overflow-x: auto;
  overscroll-behavior-x: contain;
  border-radius: 6px;
  padding-bottom: 4px;
  scrollbar-width: thin;
  scrollbar-color: var(--color-border-glass-mid) transparent;
}
.cg-scroll:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}
.cg svg { display: block; width: 100%; min-width: 620px; height: auto; }
.cg text { fill: var(--color-text-dim); font: 9px var(--font-geist-mono); }
.cg-foot { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 8px; }
.cg-hint { display: none; margin-right: auto; font: 11px var(--font-geist-mono); color: var(--color-text-dim); }
.cg-legend { display: flex; align-items: center; justify-content: flex-end; gap: 4px; margin: 0; font: 11px var(--font-geist-mono); color: var(--color-text-dim); }
.cg-legend i { width: 10px; height: 10px; border-radius: 2px; }
.cg-empty {
  margin: 0;
  padding: 20px 16px;
  border: var(--hairline);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: 14px;
}
@media (max-width: 680px) {
  .cg-hint { display: inline; }
}
rect.l0 { fill: var(--color-border-soft); }
rect.l1 { fill: var(--color-phosphor-30); }
rect.l2 { fill: var(--color-phosphor-50); }
rect.l3 { fill: var(--color-phosphor-70); }
rect.l4 { fill: var(--color-accent); }
i.l0 { background: var(--color-border-soft); }
i.l1 { background: var(--color-phosphor-30); }
i.l2 { background: var(--color-phosphor-50); }
i.l3 { background: var(--color-phosphor-70); }
i.l4 { background: var(--color-accent); }
</style>
