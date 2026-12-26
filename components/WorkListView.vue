<template>
  <div class="app-root">
    <SiteHeader :locale="locale" />
    <main class="page">
      <header class="page-head wl-head">
        <p class="eyebrow">{{ locale === 'fr' ? 'Projets' : 'Work' }} · {{ count }}</p>
        <h1 class="display">{{ locale === 'fr' ? 'Projets et études de cas' : 'Projects and case studies' }}</h1>
        <p class="lede">
          {{ locale === 'fr'
            ? 'Applications web full-stack, intégrations IA et infrastructures Linux VPS conteneurisées conçues par Abhay Jadhav.'
            : 'Production full-stack web applications, AI integrations, and containerized Linux VPS infrastructure engineered by Abhay Jadhav.' }}
        </p>
        <div class="wl-bar">
          <div ref="pillsRef" class="wl-pills" :class="{ 'has-indicator': pill }" role="group" :aria-label="locale === 'fr' ? 'Filtrer les projets' : 'Filter projects'">
            <button
              v-for="f in WORK_FILTERS"
              :key="f.id"
              type="button"
              class="wl-pill"
              :class="{ 'is-active': filter === f.id }"
              :aria-pressed="filter === f.id"
              @click="select(f.id, $event)"
            >{{ f[locale] }}</button>
            <span v-if="pill" class="wl-indicator" :class="{ 'is-ready': ready }" aria-hidden="true" :style="{ clipPath: pill }" />
          </div>
          <p class="mono wl-count" aria-live="polite">{{ filteredLabel }}</p>
        </div>
      </header>
      <ProjectCards :locale="locale" :filter="filter" @reset="resetFilter" />
      <SiteFooter :locale="locale" />
    </main>
    <SiteDock :locale="locale" active-tab="works" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { CASE_STUDIES } from '~/data/home'
import type { Locale } from '~/data/types'
import { PROJECT_CATEGORIES, WORK_FILTERS, type WorkFilter } from '~/data/workFilters'

const props = defineProps<{ locale: Locale }>()
const filter = ref<WorkFilter>('all')
const slugs = Object.keys(CASE_STUDIES)
const count = String(slugs.length).padStart(2, '0')

const filteredCount = computed(() => {
  if (filter.value === 'all') return slugs.length
  return slugs.filter((slug) => PROJECT_CATEGORIES[slug]?.includes(filter.value)).length
})

const filteredLabel = computed(() => {
  const shown = String(filteredCount.value).padStart(2, '0')
  if (filter.value === 'all') {
    return props.locale === 'fr' ? `${shown} projets` : `${shown} projects`
  }
  return props.locale === 'fr' ? `${shown} sur ${count}` : `${shown} of ${count}`
})

// The highlight is one layer clipped to the active button, so only clip-path moves.
const pillsRef = ref<HTMLElement | null>(null)
const pill = ref('')
const ready = ref(false)
let rafId = 0

function place(button: HTMLElement) {
  const row = button.parentElement!
  const right = row.clientWidth - button.offsetLeft - button.offsetWidth
  const bottom = row.clientHeight - button.offsetTop - button.offsetHeight
  pill.value = `inset(${button.offsetTop}px ${right}px ${bottom}px ${button.offsetLeft}px round 999px)`
}

function snapIndicator() {
  const active = pillsRef.value?.querySelector<HTMLElement>('[aria-pressed="true"]')
  if (!active) return
  ready.value = false
  place(active)
  if (rafId) cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(() => {
    rafId = 0
    ready.value = true
  })
}

function select(id: WorkFilter, event: MouseEvent) {
  filter.value = id
  place(event.currentTarget as HTMLElement)
}

function resetFilter() {
  filter.value = 'all'
  nextTick(() => {
    const active = pillsRef.value?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (active) place(active)
  })
}

let observer: ResizeObserver | null = null
onMounted(() => {
  snapIndicator()
  observer = new ResizeObserver(() => {
    snapIndicator()
  })
  if (pillsRef.value) observer.observe(pillsRef.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<style scoped>
.wl-head { padding-bottom: 32px; }
.wl-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 16px; margin-top: 28px; }
.wl-pills { position: relative; display: flex; flex-wrap: wrap; gap: 8px; max-width: 100%; min-width: 0; }
.wl-pill { position: relative; z-index: 1; min-height: 44px; padding: 0 18px; border: var(--hairline); border-radius: 999px; background: transparent; color: var(--color-text-body); font-size: 14px; white-space: nowrap; cursor: pointer; transition: transform var(--duration-press) var(--ease-out), color var(--duration-quick) var(--ease-out); }
.wl-pill:active { transform: scale(var(--scale-press)); }
.wl-pill.is-active { border-color: var(--color-accent); background: var(--color-phosphor-16); color: var(--color-text-primary); }
/* Once measured, the sliding layer takes over from the per-button fill. */
.has-indicator .wl-pill.is-active { border-color: transparent; background: transparent; }
.wl-indicator { position: absolute; inset: 0; background: var(--color-phosphor-30); pointer-events: none; transition: none; }
.wl-indicator.is-ready { transition: clip-path var(--duration-fast) var(--ease-in-out); }
.wl-count { margin: 0; letter-spacing: 0.06em; text-transform: uppercase; }
@media (hover: hover) and (pointer: fine) {
  .wl-pill:hover { color: var(--color-text-primary); }
}
@media (max-width: 480px) {
  .wl-pills { width: 100%; gap: 6px; }
  .wl-pill { flex: 1 0 auto; padding: 0 12px; font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  .wl-indicator.is-ready { transition: none; }
  .wl-pill:active { transform: none; }
}
</style>
