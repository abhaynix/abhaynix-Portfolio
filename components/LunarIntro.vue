<template>
  <div ref="rootRef" class="li" :class="{ 'is-leaving': leaving }" role="status" aria-live="polite" aria-label="Loading">
    <canvas ref="canvasRef" class="li-canvas" aria-hidden="true" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { buildFillCells, clamp01, easeOutCubic, INTRO_TIMING } from '~/utils/introTimeline.mjs'

const props = withDefaults(defineProps<{ fast?: boolean }>(), { fast: false })
const emit = defineEmits<{ revealed: []; done: [] }>()

const rootRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const leaving = ref(false)

let raf = 0
let fadeTimer = 0
let doneTimer = 0
const timeouts: number[] = []

onMounted(() => {
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  if (!canvas || !ctx) {
    leave(0)
    return
  }

  const cells = buildFillCells()
  const n = INTRO_TIMING.grid
  const size = Math.round(Math.min(220, Math.min(window.innerWidth, window.innerHeight) * 0.5))
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(size * dpr)
  canvas.height = Math.round(size * dpr)
  canvas.style.width = `${size}px`
  canvas.style.height = `${size}px`
  ctx.scale(dpr, dpr)

  const pad = 3
  const cell = (size - pad * 2) / n
  const fillMs = props.fast ? 420 : INTRO_TIMING.fillMs

  const draw = (progress: number) => {
    ctx.clearRect(0, 0, size, size)
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2)
    ctx.strokeStyle = 'rgba(122, 140, 160, 0.55)'
    ctx.lineWidth = 1
    ctx.stroke()
    const g = cell * 0.62
    for (const c of cells) {
      if (c.at > progress) continue
      const age = clamp01((progress - c.at) / 0.12)
      ctx.globalAlpha = 0.35 + 0.65 * age
      ctx.fillStyle = c.icy ? '#9fd2ff' : '#fafafa'
      ctx.fillRect(pad + c.col * cell + (cell - g) / 2, pad + c.row * cell + (cell - g) / 2, g, g)
    }
    ctx.globalAlpha = 1
  }

  const start = performance.now()
  const step = (now: number) => {
    const p = clamp01((now - start) / fillMs)
    draw(easeOutCubic(p) * 0.4 + p * 0.6)
    if (p < 1) {
      raf = requestAnimationFrame(step)
    } else {
      draw(1)
      raf = 0
      leave(props.fast ? 0 : INTRO_TIMING.holdMs)
    }
  }
  raf = requestAnimationFrame(step)
})

function leave(holdMs: number) {
  fadeTimer = window.setTimeout(() => {
    leaving.value = true
    emit('revealed')
    const ms = props.fast ? INTRO_TIMING.cachedFadeMs : INTRO_TIMING.fadeMs
    doneTimer = window.setTimeout(() => emit('done'), ms)
  }, holdMs)
}

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf)
  clearTimeout(fadeTimer)
  clearTimeout(doneTimer)
  for (const id of timeouts) clearTimeout(id)
})
</script>

<style scoped>
.li {
  position: fixed;
  inset: 0;
  z-index: 2147483001;
  display: grid;
  place-items: center;
  background: var(--color-bg);
  opacity: 1;
  transition: opacity var(--duration-fast) var(--ease-out);
}

.li.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.li-canvas {
  display: block;
}

@media (prefers-reduced-motion: reduce) {
  .li { transition: none; }
}
</style>
