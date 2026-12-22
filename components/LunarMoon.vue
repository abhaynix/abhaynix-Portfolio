<template>
  <div ref="wrapRef" class="nh-moon" aria-hidden="true">
    <canvas ref="canvasRef" class="nh-moon__canvas" />
    <div
      class="nh-moon__grab"
      :class="{ 'is-grabbing': dragging }"
      :style="grabStyle"
      @pointerdown="onPointerDown"
    />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { prefersReducedMotion } from '~/utils/motion'
import { buildMoonField, dotIntensity, horizonFade, lightAmount, moonPointCount } from '~/utils/moonField.mjs'

const props = withDefaults(defineProps<{ reveal?: boolean }>(), { reveal: true })

const wrapRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const dragging = ref(false)
const grabStyle = ref<Record<string, string>>({})

const BUCKETS = 6
const TILT = -0.2 // ring tilt (rad)
const RING_RX = 1.38
const RING_RY = 0.24

let ctx: CanvasRenderingContext2D | null = null
let field: Float32Array | null = null
let fieldCount = 0
let width = 0
let height = 0
let radius = 0
let cx = 0
let cy = 0
let dpr = 1

let yaw = 0.5
let pitch = 0.16
let velYaw = 0
let velPitch = 0
let nodePhase = -0.55
let appear = props.reveal ? 1 : 0
let appearFrom = 0
let appearStart = 0

let raf = 0
let lastT = 0
let visible = false
let docVisible = true
let still = false
let disposed = false
let resizeTimer = 0
let resizeObs: ResizeObserver | null = null
let io: IntersectionObserver | null = null

let lastX = 0
let lastY = 0
let lastMoveT = 0
let activePointer = -1

function layout() {
  const el = wrapRef.value
  const canvas = canvasRef.value
  if (!el || !canvas) return
  const rect = el.getBoundingClientRect()
  width = Math.max(1, Math.round(rect.width))
  height = Math.max(1, Math.round(rect.height))
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  ctx = canvas.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)

  radius = Math.min(width * 0.34, height * 0.66)
  cx = width / 2
  cy = radius + height * 0.035

  const count = moonPointCount(radius)
  if (!field || Math.abs(count - fieldCount) / fieldCount > 0.25) {
    field = buildMoonField(count)
    fieldCount = count
  }

  const d = radius * 1.5
  grabStyle.value = {
    width: `${d}px`,
    height: `${d}px`,
    left: `${cx - d / 2}px`,
    top: `${cy - d / 2}px`,
  }
  render(0)
}

function onResize() {
  clearTimeout(resizeTimer)
  resizeTimer = window.setTimeout(() => {
    if (!disposed) {
      layout()
      kick()
    }
  }, 120)
}

function drawRing(front: boolean) {
  if (!ctx) return
  const rx = radius * RING_RX
  const ry = radius * RING_RY
  ctx.save()
  ctx.translate(cx, cy + radius * 0.18)
  ctx.rotate(TILT)
  ctx.beginPath()
  const a0 = front ? 0 : Math.PI
  ctx.ellipse(0, 0, rx, ry, 0, a0, a0 + Math.PI)
  ctx.setLineDash(front ? [5, 7] : [3, 9])
  ctx.lineWidth = 1
  ctx.strokeStyle = front ? 'rgba(150, 205, 255, 0.55)' : 'rgba(120, 170, 220, 0.22)'
  ctx.globalAlpha = Math.min(1, appear * 1.4)
  ctx.stroke()
  ctx.restore()
}

function drawNode() {
  if (!ctx) return
  const rx = radius * RING_RX
  const ry = radius * RING_RY
  const x0 = Math.cos(nodePhase) * rx
  const y0 = Math.sin(nodePhase) * ry
  const cosT = Math.cos(TILT)
  const sinT = Math.sin(TILT)
  const x = cx + x0 * cosT - y0 * sinT
  const y = cy + radius * 0.18 + x0 * sinT + y0 * cosT
  const front = Math.sin(nodePhase) > 0
  const a = Math.min(1, appear * 1.4) * (front ? 1 : 0.5)
  const g = ctx.createRadialGradient(x, y, 0, x, y, 14)
  g.addColorStop(0, `rgba(235, 247, 255, ${0.95 * a})`)
  g.addColorStop(0.25, `rgba(120, 190, 255, ${0.6 * a})`)
  g.addColorStop(1, 'rgba(70, 150, 255, 0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, 14, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = `rgba(255, 255, 255, ${a})`
  ctx.beginPath()
  ctx.arc(x, y, 2.2, 0, Math.PI * 2)
  ctx.fill()
}

const bucketColors = Array.from({ length: BUCKETS }, (_, i) => {
  const t = (i + 0.5) / BUCKETS
  const r = Math.round(120 + 125 * t)
  const g = Math.round(190 + 57 * t)
  return `rgb(${r} ${g} 255)`
})

function render(dt: number) {
  if (!ctx || !field) return
  ctx.clearRect(0, 0, width, height)
  ctx.setLineDash([])
  ctx.globalAlpha = 1

  drawRing(false)

  const cyaw = Math.cos(yaw)
  const syaw = Math.sin(yaw)
  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  const dotMax = Math.max(1.1, radius * 0.0105)
  const buckets: Array<Array<number>> = Array.from({ length: BUCKETS }, () => [])
  const hrx = radius * 1.34
  const hry = radius * 0.62
  const hcy = cy + radius * 1.02

  for (let i = 0; i < fieldCount; i += 1) {
    const o = i * 4
    const x = field[o]
    const y = field[o + 1]
    const z = field[o + 2]
    // yaw about Y, then pitch about X
    const x1 = x * cyaw + z * syaw
    const z1 = -x * syaw + z * cyaw
    const y2 = y * cp - z1 * sp
    const z2 = y * sp + z1 * cp
    if (z2 <= 0.02) continue

    const light = lightAmount(x1, y2, z2)
    const inten = dotIntensity(light, field[o + 3])
    if (inten < 0.05) continue

    const px = cx + x1 * radius
    const py = cy + y2 * radius
    const fade = horizonFade(px, py, cx, hcy, hrx, hry)
    if (fade <= 0.02) continue

    const r = dotMax * (0.22 + 0.78 * inten) * (0.55 + 0.45 * z2) * Math.min(1, fade * 1.15) * appear
    if (r < 0.22) continue
    const b = Math.min(BUCKETS - 1, Math.floor(inten * BUCKETS))
    buckets[b].push(px, py, r)
  }

  for (let b = 0; b < BUCKETS; b += 1) {
    const list = buckets[b]
    if (!list.length) continue
    ctx.fillStyle = bucketColors[b]
    ctx.globalAlpha = 0.45 + 0.55 * ((b + 1) / BUCKETS)
    ctx.beginPath()
    for (let k = 0; k < list.length; k += 3) {
      ctx.moveTo(list[k] + list[k + 2], list[k + 1])
      ctx.arc(list[k], list[k + 1], list[k + 2], 0, Math.PI * 2)
    }
    ctx.fill()
  }
  ctx.globalAlpha = 1

  drawRing(true)
  drawNode()
  if (dt < 0) return
}

function tick(now: number) {
  raf = 0
  if (disposed) return
  const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000 || 0.016))
  lastT = now

  if (appear < 1 && appearStart) {
    const p = Math.min(1, (now - appearStart) / 900)
    appear = appearFrom + (1 - appearFrom) * (1 - Math.pow(1 - p, 3))
  }

  if (!dragging.value) {
    const idle = still ? 0 : 0.05
    yaw += (velYaw + idle) * dt
    pitch += velPitch * dt
    const damp = Math.pow(0.04, dt) // ~96% per 1/60s, frame-rate independent
    velYaw *= damp
    velPitch *= damp
    pitch += (0.16 - pitch) * Math.min(1, dt * 1.2)
  }
  if (!still) nodePhase += dt * 0.12

  render(dt)
  if (shouldRun()) raf = requestAnimationFrame(tick)
}

function shouldRun() {
  if (!visible || !docVisible) return false
  if (still) {
    return dragging.value || Math.abs(velYaw) > 0.005 || Math.abs(velPitch) > 0.005 || appear < 1
  }
  return true
}

function kick() {
  if (!raf && !disposed && shouldRun()) {
    lastT = performance.now()
    raf = requestAnimationFrame(tick)
  } else if (!raf && !disposed) {
    render(0)
  }
}

function onPointerDown(e: PointerEvent) {
  if (activePointer !== -1) return
  activePointer = e.pointerId
  dragging.value = true
  lastX = e.clientX
  lastY = e.clientY
  lastMoveT = performance.now()
  velYaw = 0
  velPitch = 0
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
  kick()
}

function onPointerMove(e: PointerEvent) {
  if (e.pointerId !== activePointer) return
  const now = performance.now()
  const dx = e.clientX - lastX
  const dy = e.clientY - lastY
  const k = 1 / Math.max(1, radius)
  yaw += dx * k * 1.5
  if (e.pointerType !== 'touch') pitch = Math.max(-0.6, Math.min(0.6, pitch + dy * k * 1.1))
  const dt = Math.max(0.008, (now - lastMoveT) / 1000)
  velYaw = Math.max(-6, Math.min(6, (dx * k * 1.5) / dt))
  lastX = e.clientX
  lastY = e.clientY
  lastMoveT = now
  kick()
}

function onPointerUp(e: PointerEvent) {
  if (e.pointerId !== activePointer) return
  activePointer = -1
  dragging.value = false
  if (performance.now() - lastMoveT > 90) velYaw = 0
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  kick()
}

function onVisibility() {
  docVisible = document.visibilityState === 'visible'
  if (docVisible) kick()
  else if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
}

function playAppear() {
  if (prefersReducedMotion()) {
    appear = 1
    kick()
    return
  }
  appearFrom = appear
  appearStart = performance.now()
  kick()
}

defineExpose({ el: wrapRef })

watch(() => props.reveal, (v) => { if (v) playAppear() })

onMounted(() => {
  still = prefersReducedMotion()
  layout()
  appear = props.reveal ? 1 : 0

  const el = wrapRef.value
  if (el && 'ResizeObserver' in window) {
    resizeObs = new ResizeObserver(onResize)
    resizeObs.observe(el)
  } else {
    window.addEventListener('resize', onResize)
  }
  if (el && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) kick()
      else if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }, { rootMargin: '80px' })
    io.observe(el)
  } else {
    visible = true
  }
  document.addEventListener('visibilitychange', onVisibility)
  if (props.reveal) {
    appear = 1
    render(0)
  }
})

onBeforeUnmount(() => {
  disposed = true
  if (raf) cancelAnimationFrame(raf)
  clearTimeout(resizeTimer)
  resizeObs?.disconnect()
  io?.disconnect()
  window.removeEventListener('resize', onResize)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<style scoped>
.nh-moon {
  position: absolute;
  top: 0;
  left: 50%;
  width: clamp(760px, 128vw, 1480px);
  height: 100%;
  transform: translateX(-50%);
  pointer-events: none;
  overflow: visible;
}

.nh-moon__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 4.9px rgb(120 190 255 / 0.7)) drop-shadow(0 0 7px rgb(70 150 255 / 0.54));
}

.nh-moon__grab {
  position: absolute;
  border-radius: 50%;
  pointer-events: auto;
  cursor: grab;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}

.nh-moon__grab.is-grabbing {
  cursor: grabbing;
}
</style>
