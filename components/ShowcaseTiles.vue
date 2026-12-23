<template>
  <section ref="rootRef" class="sc" :class="{ 'is-solo': failed }" :aria-label="copy.region">
    <div class="sc-tile sc-ask">
      <span class="sc-tag">{{ dock.assistantLabel }}</span>
      <button type="button" class="sc-prompt t-press" :aria-label="copy.askLabel" @click="openAsk()">
        <span class="sc-prompt-text" aria-hidden="true">{{ typed }}</span><span class="sc-caret" aria-hidden="true" />
        <span class="sc-go" aria-hidden="true">→</span>
      </button>
      <span class="sc-chips">
        <button v-for="q in dock.suggestions.slice(0, 3)" :key="q" type="button" class="sc-chip" @click="openAsk(q)">{{ q }}</button>
      </span>
    </div>

    <component
      :is="gh ? 'a' : 'div'"
      v-if="!failed"
      class="sc-tile sc-status"
      :class="{ 'is-loading': !gh }"
      :href="gh ? gh.url : undefined"
      :target="gh ? '_blank' : undefined"
      :rel="gh ? 'noopener noreferrer' : undefined"
      :aria-label="gh ? `GitHub, ${gh.repo}: ${gh.message}, ${ago}` : undefined"
      :aria-hidden="gh ? undefined : true"
      :aria-busy="!gh"
    >
      <span class="sc-tag sc-tag-live">
        <span class="sc-live" aria-hidden="true" />
        GitHub · <span class="sc-clock">{{ clock || '--:--' }} IST</span>
      </span>
      <span class="sc-cmd">abhaynix@github:~$ git log -1</span>
      <template v-if="gh">
        <span class="sc-repo t-reveal">{{ gh.repo }}</span>
        <span class="sc-msg t-reveal">“{{ gh.message }}”</span>
        <span class="sc-meta t-reveal">
          <span>{{ ago }}</span>
          <span>Pune, IN</span>
        </span>
      </template>
      <template v-else>
        <span class="t-skel sc-skel" />
        <span class="t-skel sc-skel is-wide" />
        <span class="t-skel sc-skel is-short" />
      </template>
    </component>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { DOCK_META } from '~/data/dock'
import type { Locale } from '~/data/types'
import { formatIndiaTime } from '~/utils/dossier.mjs'
import { formatAgo } from '~/utils/ghStatus.mjs'
import { prefersReducedMotion } from '~/utils/motion'

const props = defineProps<{ locale: Locale }>()

const dock = computed(() => DOCK_META[props.locale])
const copy = computed(() => (props.locale === 'fr'
  ? { region: 'Aperçus en direct', askLabel: 'Essayer l’assistant du portfolio', try: 'Essayer' }
  : { region: 'Live previews', askLabel: 'Try the portfolio assistant', try: 'Try it' }))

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

// Live status. Client only, so the prerendered page never waits on GitHub. The
// tiles keep their height while loading and the tile is dropped on any failure.
const gh = ref<{ repo: string; message: string; at: string; url: string } | null>(null)
const failed = ref(false)
const nowMs = ref(0)
const clock = ref('')
let clockTimer: ReturnType<typeof setInterval> | null = null

const ago = computed(() => (gh.value && nowMs.value ? formatAgo(gh.value.at, nowMs.value, props.locale) : ''))

async function loadStatus() {
  try {
    const data = await $fetch<typeof gh.value>('/api/gh-status')
    if (data && typeof data.repo === 'string') gh.value = data
    else failed.value = true
  } catch {
    failed.value = true
  }
}

onMounted(() => {
  nowMs.value = Date.now()
  clock.value = formatIndiaTime()
  clockTimer = setInterval(() => {
    nowMs.value = Date.now()
    clock.value = formatIndiaTime()
  }, 30000)
  void loadStatus()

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
  if (clockTimer) clearInterval(clockTimer)
  observer?.disconnect()
})
</script>

<style scoped>
.sc {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding: 0 24px 24px;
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
  text-decoration: none;
  transition: border-color var(--duration-fast) var(--ease-out), transform var(--duration-press) var(--ease-out);
}

.sc-ask {
  grid-column: span 2;
  cursor: pointer;
  justify-content: space-between;
}

.sc-ask::before {
  opacity: 0.55;
}

.sc.is-solo .sc-ask {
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

.sc-prompt {
  display: flex;
  align-items: center;
  min-width: 0;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--color-border-faint);
  border-radius: 12px;
  background: var(--color-surface-input);
  font-family: var(--font-public-sans);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--color-text-primary);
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

.sc-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.sc-line {
  min-width: 0;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
  font-size: 13px;
  line-height: 1.5;
  color: var(--color-text-muted);
}

.sc-try {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.sc-try svg {
  transition: transform var(--duration-fast) var(--ease-smooth-out);
}

.sc-status {
  min-height: 176px;
}

.sc-live {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-status-success);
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

.sc-repo {
  min-width: 0;
  overflow: hidden;
  font-family: var(--font-geist-mono);
  font-size: 13px;
  color: var(--color-accent);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.sc-msg {
  min-width: 0;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  overflow: hidden;
  overflow-wrap: anywhere;
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-secondary);
}

.sc-meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  font-family: var(--font-geist-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-dim);
}

.sc-skel {
  display: block;
  height: 12px;
  width: 58%;
}

.sc-skel.is-wide {
  width: 92%;
}

.sc-skel.is-short {
  width: 36%;
}

@media (hover: hover) and (pointer: fine) {
  .sc-tile:hover {
    border-color: var(--color-border-hover);
  }
  .sc-ask:hover .sc-try svg {
    transform: translateX(3px);
  }
}

.sc-tile:focus-visible {
  outline: 1.5px solid rgb(var(--phosphor));
  outline-offset: 3px;
  box-shadow: 0 0 0 6px rgb(var(--phosphor) / 0.12);
}

@media (width <= 1199px) {
  .sc {
    gap: 16px;
  }
}

@media (width <= 767px) {
  .sc {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    padding: 0 16px 16px;
  }
  .sc-ask,
  .sc.is-solo .sc-ask {
    grid-column: auto;
  }
  .sc-foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sc-caret {
    animation: none;
  }
  .sc-live::after {
    display: none;
  }
}
</style>

<style scoped>
.sc { width: 100%; max-width: none; margin: 0; padding: 0; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.sc-ask { grid-column: auto; cursor: default; justify-content: flex-start; }
.sc.is-solo .sc-ask { grid-column: 1 / -1; }
.sc-prompt { width: 100%; justify-content: flex-start; text-align: left; cursor: pointer; }
.sc-go { display: grid; place-items: center; flex: none; width: 28px; height: 28px; margin-left: auto; border-radius: 7px; background: var(--color-accent); color: var(--color-bg); }
.sc-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.sc-chip { min-height: 32px; padding: 0 12px; border: var(--hairline); border-radius: 999px; background: transparent; color: var(--color-text-muted); font-size: 12px; cursor: pointer; }
.sc-chip:hover { border-color: var(--color-phosphor-50); color: var(--color-text-primary); }
.sc-clock { color: var(--color-text-secondary); font-variant-numeric: tabular-nums; }
.sc-cmd { font: 12px var(--font-geist-mono); color: var(--color-status-success); }
@media (width <= 767px) {
  .sc { grid-template-columns: minmax(0, 1fr); }
  .sc.is-solo .sc-ask { grid-column: auto; }
}
</style>
