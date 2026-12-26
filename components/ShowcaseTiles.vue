<template>
  <section ref="rootRef" class="sc" :aria-label="copy.region">
    <div class="sc-tile sc-ask">
      <span class="sc-tag">{{ dock.assistantLabel }}</span>
      <button type="button" class="sc-prompt t-press" :aria-label="copy.askLabel" @click="openAsk()">
        <span class="sc-prompt-text" aria-hidden="true">{{ typed }}</span><span class="sc-caret" aria-hidden="true" />
        <span class="sc-go" aria-hidden="true">→</span>
      </button>
      <div class="sc-chips">
        <button v-for="q in dock.suggestions.slice(0, 3)" :key="q" type="button" class="sc-chip" @click="openAsk(q)">{{ q }}</button>
      </div>
    </div>

    <div class="sc-tile sc-status" :aria-busy="!graph && !failed">
      <a class="sc-tag sc-tag-live" href="https://github.com/abhaynix" target="_blank" rel="noopener noreferrer">
        <span class="sc-live" :class="{ 'is-offline': failed }" aria-hidden="true" />
        GitHub · @abhaynix ↗
      </a>
      <ContributionGraph v-if="graph" class="t-reveal" :locale="locale" :total="graph.total" :days="graph.days" />
      <div v-else-if="failed" class="sc-fallback" role="status">
        <p class="sc-fallback-text">{{ copy.graphError }}</p>
        <div class="sc-fallback-actions">
          <button type="button" class="btn btn-sm btn-ghost" @click="loadGraph">{{ copy.retry }}</button>
          <a class="btn btn-sm btn-ghost" href="https://github.com/abhaynix" target="_blank" rel="noopener noreferrer">{{ copy.visitGithub }}</a>
        </div>
      </div>
      <span v-else class="t-skel sc-skel-graph" aria-hidden="true" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import ContributionGraph from '~/components/ContributionGraph.vue'
import { DOCK_META } from '~/data/dock'
import type { Locale } from '~/data/types'
import { prefersReducedMotion } from '~/utils/motion'

const props = defineProps<{ locale: Locale }>()

const dock = computed(() => DOCK_META[props.locale])
const copy = computed(() => (props.locale === 'fr'
  ? {
      region: 'Aperçus en direct',
      askLabel: 'Essayer l’assistant du portfolio',
      graphError: 'Le graphique des contributions est temporairement indisponible.',
      retry: 'Réessayer',
      visitGithub: 'Profil GitHub ↗',
    }
  : {
      region: 'Live previews',
      askLabel: 'Try the portfolio assistant',
      graphError: 'Live contribution activity is temporarily unavailable.',
      retry: 'Retry',
      visitGithub: 'GitHub profile ↗',
    }))

const rootRef = ref<HTMLElement | null>(null)

// Ask preview: types the real suggestions from the dock, one at a time. The
// server-rendered frame is the first suggestion complete, so the poster frame
// and reduced motion both read as a finished prompt.
const index = ref(0)
const typed = ref(DOCK_META[props.locale].suggestions[0])
let alive = true
let visible = true
let timer: ReturnType<typeof setTimeout> | null = null
let observer: IntersectionObserver | null = null

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    timer = setTimeout(resolve, ms)
  })
}

async function loop() {
  const list = dock.value.suggestions
  await sleep(2200)
  while (alive) {
    while (alive && (!visible || document.hidden)) await sleep(400)
    if (!alive) return
    const current = list[index.value]
    for (let i = current.length; i >= 0 && alive; i -= 2) {
      typed.value = current.slice(0, Math.max(i, 0))
      await sleep(14)
    }
    index.value = (index.value + 1) % list.length
    const next = list[index.value]
    for (let i = 1; i <= next.length && alive; i++) {
      typed.value = next.slice(0, i)
      await sleep(30)
    }
    await sleep(2400)
  }
}

function openAsk(question = dock.value.suggestions[index.value]) {
  window.dispatchEvent(new CustomEvent('portfolio:ask', { detail: { question } }))
}

// Contribution graph. Client only, so the prerendered page never waits on GitHub.
const graph = ref<{ total: number; days: Array<{ date: string; level: number }> } | null>(null)
const failed = ref(false)

async function loadGraph() {
  failed.value = false
  graph.value = null
  try {
    const data = await $fetch<typeof graph.value>('/api/gh-contributions')
    if (data && Array.isArray(data.days)) graph.value = data
    else failed.value = true
  } catch {
    failed.value = true
  }
}

onMounted(() => {
  void loadGraph()

  if (prefersReducedMotion()) return
  if (rootRef.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(rootRef.value)
  }
  void loop()
})

onBeforeUnmount(() => {
  alive = false
  if (timer) clearTimeout(timer)
  observer?.disconnect()
})
</script>

<style scoped>
.sc {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  margin: 0;
  padding: 0;
}

.sc-tile {
  --sc-radius: 14px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 176px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border: 1px solid var(--color-border-soft);
  border-radius: var(--sc-radius);
  background: linear-gradient(var(--color-surface-dock-top), var(--color-surface-dock-bottom));
  box-shadow: inset 0 1px var(--color-border-glass), 0 12px 32px var(--color-shadow-light);
  color: var(--color-text-secondary);
  font: inherit;
  text-align: left;
  transition: border-color var(--duration-fast) var(--ease-out);
}

.sc-ask,
.sc-status {
  grid-column: 1 / -1;
}

.sc-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.01em;
  color: rgb(var(--phosphor) / 0.68);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.sc-tag-live {
  align-self: flex-start;
  min-height: 36px;
  padding: 0 2px;
  border-radius: 8px;
  text-decoration: none;
  transition: color var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out);
}

.sc-tag-live:active {
  transform: scale(var(--scale-press));
}

.sc-prompt {
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--color-border-faint);
  border-radius: var(--radius-sm);
  background: var(--color-surface-input);
  font-family: var(--font-public-sans);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--color-text-primary);
  text-align: left;
  cursor: pointer;
}

.sc-prompt-text {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.sc-caret {
  flex: none;
  width: 1.5px;
  height: 17px;
  margin-left: 2px;
  background: rgb(var(--phosphor) / 0.85);
  animation: sc-blink 1.1s steps(1, end) infinite;
}

@keyframes sc-blink {
  50% {
    opacity: 0;
  }
}

.sc-go {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  margin-left: auto;
  border-radius: 7px;
  background: var(--color-accent);
  color: var(--color-bg);
}

.sc-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sc-chip {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 14px;
  border: var(--hairline);
  border-radius: 999px;
  background: transparent;
  color: var(--color-text-muted);
  font-size: 12px;
  text-align: left;
  cursor: pointer;
  transition: border-color var(--duration-quick) var(--ease-out), color var(--duration-quick) var(--ease-out), transform var(--duration-press) var(--ease-out);
}

.sc-chip:active {
  transform: scale(var(--scale-press));
}

.sc-live {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-status-success);
}

.sc-live.is-offline {
  background: var(--color-text-dim);
}

.sc-live::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: inherit;
  opacity: 0.5;
  animation: sc-pulse 2.4s var(--ease-out) infinite;
}

.sc-live.is-offline::after {
  display: none;
}

@keyframes sc-pulse {
  0% {
    opacity: 0.5;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(2.6);
  }
}

.sc-skel-graph {
  display: block;
  height: 150px;
}

.sc-fallback {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  min-height: 120px;
  padding: 16px;
  border: var(--hairline);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
}

.sc-fallback-text {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 14px;
}

.sc-fallback-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (hover: hover) and (pointer: fine) {
  .sc-tile:hover {
    border-color: var(--color-border-hover);
  }
  .sc-tag-live:hover {
    color: var(--color-accent);
  }
  .sc-chip:hover {
    border-color: var(--color-phosphor-50);
    color: var(--color-text-primary);
  }
}

@media (pointer: coarse) {
  .sc-chip,
  .sc-tag-live {
    min-height: 44px;
  }
}

.sc-prompt:focus-visible,
.sc-chip:focus-visible,
.sc-tag-live:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

@media (width <= 767px) {
  .sc {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sc-caret {
    animation: none;
  }
  .sc-live::after {
    display: none;
  }
  .sc-chip:active,
  .sc-tag-live:active {
    transform: none;
  }
}
</style>
