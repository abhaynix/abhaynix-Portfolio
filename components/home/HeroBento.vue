<template>
  <section class="bento hero" :aria-label="locale === 'fr' ? 'Présentation' : 'Introduction'">
    <div ref="identity" class="tile identity">
      <p class="micro rise">{{ meta.role }}</p>
      <h1 class="name rise">{{ meta.designerName }} <span class="handle">({{ meta.altName }})</span></h1>
      <p class="thesis rise">
        {{ copy.thesis }} <a :href="EXDEVX_URL" target="_blank" rel="noopener noreferrer">ExDevX</a>.
      </p>
      <div class="actions rise">
        <a href="#works" class="btn btn-primary" @click.prevent="scrollToTarget('#works')">{{ copy.explore }}</a>
        <button type="button" class="btn" @click="openAsk">{{ copy.ask }}</button>
      </div>
      <p class="micro foot rise">{{ meta.availability }}</p>
    </div>

    <div class="tile globe">
      <div class="globe-stage" aria-hidden="true">
        <span class="globe-fallback" />
        <ClientOnly>
          <ThreeOrbitalGlobe />
        </ClientOnly>
      </div>
      <dl class="telemetry micro">
        <div><dt class="sr-only">{{ locale === 'fr' ? 'Lieu' : 'Location' }}</dt><dd>{{ PUNE.label }}</dd></div>
        <div><dt class="sr-only">{{ locale === 'fr' ? 'Coordonnées' : 'Coordinates' }}</dt><dd>{{ PUNE.coords }}</dd></div>
        <div><dt class="sr-only">{{ locale === 'fr' ? 'Heure locale' : 'Local time' }}</dt><dd class="clock">{{ time }} IST</dd></div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { EXDEVX_URL, PUNE, bentoCopy } from '~/data/homeBento'
import { HOME_META } from '~/data/home'
import type { Locale } from '~/data/types'
import { bindPointerSpotlight, scrollToTarget } from '~/utils/motion'

const props = defineProps<{ locale: Locale }>()
const meta = computed(() => HOME_META[props.locale])
const copy = computed(() => bentoCopy(props.locale))

function openAsk(e: MouseEvent) {
  // The dock closes its panels on outside clicks, so keep this one from reaching it.
  e.stopPropagation()
  window.dispatchEvent(new CustomEvent('portfolio:ask'))
}

// Set after mount so server and client markup match.
const time = ref('--:--:--')
const identity = ref<HTMLElement | null>(null)
let timer: ReturnType<typeof setInterval> | undefined
let unbind = () => {}

onMounted(() => {
  const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
  const tick = () => { time.value = format.format(new Date()) }
  tick()
  timer = setInterval(tick, 1000)
  unbind = bindPointerSpotlight(identity.value?.parentElement ?? null, '.identity')
})

onBeforeUnmount(() => {
  clearInterval(timer)
  unbind()
})
</script>

<style scoped>
.hero { padding: 24px 0 0; }

.identity {
  grid-column: span 8;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-height: clamp(460px, calc(100svh - 230px), 580px);
  padding: clamp(28px, 4vw, 56px);
}

.identity::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  background: radial-gradient(420px circle at var(--card-mx, 50%) var(--card-my, 50%), var(--accent-glow), transparent 70%);
  transition: opacity 0.28s var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .identity:hover::before { opacity: 1; }
}

.identity > * { position: relative; }

.name {
  margin: 20px 0 0;
  font-family: var(--font-display);
  font-size: clamp(40px, 6.4vw, 76px);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.handle {
  display: block;
  margin-top: 8px;
  font-family: var(--font-geist-mono);
  font-size: 15px;
  font-weight: 400;
  letter-spacing: 0;
  color: var(--text-muted);
}

.thesis { max-width: 52ch; margin: 24px 0 0; font-size: 16px; line-height: 1.6; text-wrap: pretty; }
.thesis a { color: var(--accent-primary); text-underline-offset: 4px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.identity .foot { margin-top: 32px; }

.globe {
  grid-column: span 4;
  display: flex;
  flex-direction: column;
  min-height: 360px;
}

.globe-stage { position: relative; flex: 1; min-height: 260px; }

/* Stands in until WebGL draws, and stays if it cannot. Same box, so nothing shifts. */
.globe-fallback {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(68%, 240px);
  aspect-ratio: 1;
  border: 1px solid var(--border-subtle);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle at 36% 32%, var(--accent-glow), transparent 68%);
}

.globe-stage :deep(.og:has(canvas)) { background: var(--bg-surface-1); }

.telemetry {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px 16px;
  margin: 0;
  padding: 16px var(--tile-pad);
  border-top: 1px solid var(--border-subtle);
}

.telemetry dd { margin: 0; }
.clock { min-width: 12ch; color: var(--text-secondary); }

/* Transform only on the text, so the largest paint is never held back. */
.rise { animation: rise 0.55s var(--ease-smooth-out) both; }
.rise:nth-child(2) { animation-delay: 0.04s; }
.rise:nth-child(3) { animation-delay: 0.08s; }
.rise:nth-child(4) { animation-delay: 0.12s; }
.rise:nth-child(5) { animation-delay: 0.16s; }

@keyframes rise {
  from { transform: translateY(12px); }
}

@media (max-width: 960px) {
  .identity, .globe { grid-column: 1 / -1; }
  .identity { min-height: 0; }
}

@media (max-width: 700px) {
  .hero { padding-top: 12px; }
  .identity { padding: 28px 20px; }
  .thesis { font-size: 15px; }
}

@media (prefers-reduced-motion: reduce) {
  .rise { animation: none; }
}
</style>
