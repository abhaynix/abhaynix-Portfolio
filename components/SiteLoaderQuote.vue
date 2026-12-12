<template>
  <div class="slq-layer" :class="{ 'is-hiding': hiding }" role="status" aria-live="polite">
    <svg class="slq-ring" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="slq-ring-track" cx="50" cy="50" r="48" />
      <circle class="slq-ring-arc" cx="50" cy="50" r="48" pathLength="100" />
    </svg>
    <figure class="slq">
      <blockquote class="slq-text">{{ quote }}</blockquote>
      <figcaption class="slq-author">— Abhay Jadhav</figcaption>
    </figure>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '~/data/types'

const props = withDefaults(
  defineProps<{
    hiding?: boolean
    locale?: Locale
  }>(),
  {
    hiding: false,
    locale: 'en',
  },
)

const quote = computed(() =>
  props.locale === 'fr'
    ? 'La forme, c\u2019est le fond qui remonte à la surface.'
    : 'Form is substance rising to the surface.',
)
</script>

<style scoped>
.slq-layer {
  z-index: 2147483001;
  position: fixed;
  inset: 0;
  pointer-events: none;
  transition: opacity 0.4s ease-out;
}

.slq-layer.is-hiding {
  opacity: 0;
}

.slq-ring {
  position: fixed;
  top: 50%;
  left: 50%;
  width: 126px;
  height: 126px;
  transform: translate(-50%, -50%) rotate(-90deg);
  overflow: visible;
  animation: 0.35s ease-out both slq-ring-in;
}

.slq-ring circle {
  fill: none;
  stroke-width: 0.9;
}

.slq-ring-track {
  stroke: #ffffff14;
}

.slq-ring-arc {
  stroke: var(--color-accent);
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: 1.4s cubic-bezier(0.65, 0, 0.35, 1) 0.05s forwards slq-ring-draw;
}

.slq {
  box-sizing: border-box;
  color: #cfeaffb8;
  text-align: center;
  width: calc(min(360px, 100vw - 48px));
  margin: 0;
  animation: 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.5s backwards slq-in;
  position: fixed;
  top: calc(50% + 86px);
  left: 50%;
  transform: translate(-50%);
}

.slq-text {
  font-family: var(--font-public-sans);
  letter-spacing: -0.01em;
  text-wrap: balance;
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
}

.slq-author {
  color: #cfeaff66;
  font-family: var(--font-geist-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-top: 8px;
  font-size: 10px;
  line-height: 1.6;
}

@keyframes slq-ring-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slq-ring-draw {
  to { stroke-dashoffset: 0; }
}

@keyframes slq-in {
  0% {
    opacity: 0;
    filter: blur(4px);
    transform: translate(-50%) translateY(6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .slq-layer,
  .slq-ring,
  .slq-ring-arc,
  .slq {
    transition: none;
    animation: none;
  }
}
</style>
