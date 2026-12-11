<template>
  <div ref="moonRef" class="nh-moon nh-halo" aria-hidden="true">
    <canvas
      ref="canvasRef"
      class="nh-moon__canvas"
      width="1124"
      height="788"
      :style="canvasTransformStyle"
    />
    <div
      class="nh-moon__grab"
      :class="{ 'is-grabbing': dragging }"
      @pointerdown="onPointerDown"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { prefersReducedMotion } from '~/utils/motion'
import { projectSatelliteTriangles, SATELLITE_TRIANGLE_COUNT } from '~/utils/satellite3d.mjs'
import { clamp01, easeOutCubic, INTRO_TIMING } from '~/utils/introTimeline.mjs'

const emit = defineEmits<{
  ready: []
}>()

const moonRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const dragging = ref(false)
const parallaxX = ref(0)
const parallaxY = ref(0)
const parallaxRot = ref(0)

const canvasTransformStyle = computed(() => {
  if (parallaxX.value === 0 && parallaxY.value === 0 && parallaxRot.value === 0) return undefined
  return {
    transform: `translate3d(${parallaxX.value.toFixed(2)}px, ${parallaxY.value.toFixed(2)}px, 0) rotate(${parallaxRot.value.toFixed(3)}deg)`,
  }
})

let rafId = 0
let lastDrawTime = 0
let startTime = 0
let yaw = 0.35
let pitch = 0.14
let velYaw = 0.0012
// Satellite orbit phase (rad). Advances with real time so the orbit is visible
// and independent of how fast the moon spins or is dragged.
let satPhase = 0.35
const SAT_ORBIT_RAD_PER_SEC = 0.13
const TWO_PI = Math.PI * 2
function getSatAngle(): number {
  const a = (satPhase + yaw * 0.25) % TWO_PI
  return a < 0 ? a + TWO_PI : a
}
let lastX = 0
let lastY = 0
let isInViewport = false
let isDocumentVisible = true
let motionAllowed = false
let disposed = false
let introScale = 1
let introDraw = 1
let orbitProgress = 1
let orbitStartTime = 0

let visibilityObserver: IntersectionObserver | null = null
let removePointerListeners: (() => void) | null = null
let activeWorker: Worker | null = null
let workerBlobUrl: string | null = null
let chunkTimer = 0
let parallaxRaf = 0
let pendingParallax: { x: number; y: number; rot: number } | null = null

// Shared sphere point data (interleaved stride 7: x, y, z, nx, ny, nz, albedo)
const STRIDE = 7
let pointData: Float32Array | null = null
let pointCount = 0

const perturb = {
  pitchOffset: 0,
  ringTiltOffset: 0,
  ringRadiusScale: 1,
}

// ============================================================================
// Geometry Generation (run in Web Worker or chunked fallback)
// ============================================================================
const WORKER_SCRIPT = `
const mariaBasins = [
  { x: -0.26, y: -0.32, z: 0.91, r: 0.44, depth: 0.54 },
  { x: 0.24, y: -0.34, z: 0.91, r: 0.34, depth: 0.52 },
  { x: 0.48, y: -0.08, z: 0.87, r: 0.36, depth: 0.54 },
  { x: -0.58, y: 0.04, z: 0.81, r: 0.56, depth: 0.52 },
  { x: 0.78, y: -0.22, z: 0.58, r: 0.22, depth: 0.56 },
  { x: 0.42, y: 0.26, z: 0.87, r: 0.28, depth: 0.48 },
  { x: -0.34, y: 0.36, z: 0.87, r: 0.27, depth: 0.46 },
  { x: -0.94, y: 0.16, z: -0.29, r: 0.32, depth: 0.5 },
  { x: -0.18, y: 0.46, z: -0.87, r: 0.54, depth: 0.48 },
  { x: 0.52, y: -0.32, z: -0.79, r: 0.26, depth: 0.5 },
].map(m => ({ ...m, maxR: m.r * 1.36, maxRSq: (m.r * 1.36) * (m.r * 1.36) }));

const primaryCraters = [
  { x: -0.24, y: 0.56, z: 0.79, r: 0.15, depth: 0.98, rays: true },
  { x: -0.28, y: 0.04, z: 0.96, r: 0.16, depth: 1.0, rays: true },
  { x: -0.56, y: -0.14, z: 0.82, r: 0.11, depth: 0.88, rays: true },
  { x: 0.36, y: 0.34, z: 0.87, r: 0.19, depth: 1.0 },
  { x: 0.24, y: 0.12, z: 0.96, r: 0.12, depth: 0.88 },
  { x: 0.54, y: 0.16, z: 0.82, r: 0.11, depth: 0.84 },
  { x: -0.48, y: 0.22, z: 0.85, r: 0.12, depth: 0.85 },
  { x: -0.1, y: 0.62, z: 0.78, r: 0.1, depth: 0.76 },
  { x: 0.08, y: 0.36, z: 0.93, r: 0.09, depth: 0.78 },
  { x: -0.18, y: -0.58, z: 0.79, r: 0.14, depth: 0.9 },
  { x: 0.72, y: 0.45, z: 0.52, r: 0.15, depth: 0.88 },
  { x: -0.75, y: 0.32, z: 0.58, r: 0.18, depth: 0.9 },
  { x: 0.25, y: -0.25, z: 0.93, r: 0.13, depth: 0.84 },
  { x: 0.88, y: 0.04, z: 0.47, r: 0.14, depth: 0.85 },
  { x: -0.84, y: -0.34, z: 0.42, r: 0.15, depth: 0.86 },
  { x: 0.12, y: -0.74, z: 0.66, r: 0.12, depth: 0.8 },
  { x: -0.25, y: 0.05, z: -0.96, r: 0.2, depth: 0.92, rays: true },
  { x: 0.45, y: 0.38, z: -0.8, r: 0.15, depth: 0.86 },
  { x: -0.62, y: -0.28, z: -0.73, r: 0.17, depth: 0.9 },
  { x: 0.22, y: -0.52, z: -0.82, r: 0.14, depth: 0.84 },
  { x: -0.12, y: 0.72, z: -0.68, r: 0.16, depth: 0.88 },
  { x: 0.74, y: -0.16, z: -0.65, r: 0.13, depth: 0.82 },
];

function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

const craters = [
  ...primaryCraters,
  ...Array.from({ length: 64 }, (_, i) => {
    const cy = 1 - ((i + 0.5) / 64) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - cy * cy));
    const ang = i * 2.3999632 + hash01(i + 91.2) * 0.45;
    return {
      x: Math.cos(ang) * rad,
      y: cy,
      z: Math.sin(ang) * rad,
      r: 0.024 + hash01(i + 41.7) * 0.04,
      depth: 0.66 + hash01(i + 73.1) * 0.3,
    };
  }),
].map(c => {
  const maxR = c.rays ? c.r * 3.2 : c.r;
  return { ...c, rSq: c.r * c.r, maxR, maxRSq: maxR * maxR };
});

function mariaNoise(x, y, z) {
  const n1 = Math.sin(x * 2.5 + y * 1.8) * Math.cos(z * 2.2 - x * 1.5);
  const n2 = Math.sin(y * 4.4 - z * 3.1) * Math.cos(x * 3.9 + y * 2.3);
  const n3 = Math.sin((x + z) * 7.1 - y * 5.3) * 0.5;
  const n4 = Math.cos((x * 13.7 - y * 11.3) + z * 9.9) * 0.35;
  return n1 * 0.52 + n2 * 0.25 + n3 * 0.14 + n4 * 0.09;
}

function fillRange(data, start, end, count) {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = start; i < end; i++) {
    const jitterY = (hash01(i) - 0.5) * 0.005;
    const jitterA = (hash01(i + 17.3) - 0.5) * 0.016;
    const y = Math.max(-1, Math.min(1, 1 - (i / (count - 1)) * 2 + jitterY));
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i + jitterA;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const coarse = mariaNoise(x * 1.25, y * 1.25, z * 1.25);
    const fine = mariaNoise(x * 4.4 + 1.7, y * 4.4 - 0.9, z * 4.4 + 0.4);
    const micro = mariaNoise(x * 11.2 - 0.6, y * 11.2 + 1.1, z * 11.2 - 0.8);
    const highlandRidge = (1 - Math.abs(micro)) * 0.14;
    let albedo = 0.87 + 0.2 * coarse + 0.11 * fine + highlandRidge;

    let nx = x + fine * 0.11 + micro * 0.08;
    let ny = y - fine * 0.1 - micro * 0.07;
    let nz = z + coarse * 0.08 + micro * 0.06;

    for (let mIdx = 0; mIdx < mariaBasins.length; mIdx++) {
      const m = mariaBasins[mIdx];
      const dy = y - m.y;
      if (dy > m.maxR || dy < -m.maxR) continue;
      const dx = x - m.x;
      const dz = z - m.z;
      const dSq = dx * dx + dy * dy + dz * dz;
      if (dSq >= m.maxRSq) continue;
      const warpedR = m.r * (1 + coarse * 0.24 + fine * 0.12);
      if (dSq < warpedR * warpedR) {
        const d = Math.sqrt(dSq);
        const edge = 1 - d / warpedR;
        albedo -= m.depth * Math.pow(edge, 0.62);
        if (edge < 0.2) {
          albedo += (1 - Math.abs(edge - 0.1) / 0.1) * 0.17;
          const invD = d > 0.0001 ? 1 / d : 0;
          nx += dx * invD * 0.17;
          ny += dy * invD * 0.17;
          nz += dz * invD * 0.17;
        }
      }
    }

    for (let cIdx = 0; cIdx < craters.length; cIdx++) {
      const c = craters[cIdx];
      const dy = y - c.y;
      if (dy > c.maxR || dy < -c.maxR) continue;
      const dx = x - c.x;
      const dz = z - c.z;
      const dSq = dx * dx + dy * dy + dz * dz;
      if (dSq >= c.maxRSq) continue;
      const d = Math.sqrt(dSq);
      if (dSq < c.rSq) {
        const t = d / c.r;
        const invD = d > 0.0001 ? 1 / d : 0;
        if (t > 0.7) {
          albedo += 0.48 * c.depth * (1 - ((t - 0.7) / 0.3) * 0.42);
          nx += dx * invD * 0.36 * c.depth;
          ny += dy * invD * 0.36 * c.depth;
          nz += dz * invD * 0.36 * c.depth;
        } else {
          if (c.r >= 0.13 && t < 0.19) {
            albedo += (1 - t / 0.19) * 0.4 * c.depth;
          } else {
            const floorBias = dx * -0.5 + dy * -0.4;
            albedo -= (1 - t / 0.7) * (0.62 * c.depth - floorBias * 0.35);
          }
          nx -= dx * invD * 0.45 * c.depth;
          ny -= dy * invD * 0.45 * c.depth;
          nz -= dz * invD * 0.45 * c.depth;
        }
      } else if (c.rays) {
        const angle = Math.atan2(dy + dz * 0.35, dx - dz * 0.25);
        const s = Math.abs(Math.sin(angle * 5.5 + c.x * 11));
        const spoke = s * s * s * s * s;
        const radialFade = 1 - (d - c.r) / (c.r * 2.2);
        albedo += spoke * radialFade * 0.38;
      }
    }

    const nLen = Math.hypot(nx, ny, nz) || 1;
    const o = i * 7;
    data[o] = x;
    data[o + 1] = y;
    data[o + 2] = z;
    data[o + 3] = nx / nLen;
    data[o + 4] = ny / nLen;
    data[o + 5] = nz / nLen;
    data[o + 6] = Math.max(0.09, Math.min(1.0, albedo));
  }
}

self.onmessage = function(e) {
  const count = e.data;
  const data = new Float32Array(count * 7);
  fillRange(data, 0, count, count);
  self.postMessage(data.buffer, [data.buffer]);
};
`

function hash01Main(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function mariaNoiseMain(x: number, y: number, z: number): number {
  const n1 = Math.sin(x * 2.5 + y * 1.8) * Math.cos(z * 2.2 - x * 1.5)
  const n2 = Math.sin(y * 4.4 - z * 3.1) * Math.cos(x * 3.9 + y * 2.3)
  const n3 = Math.sin((x + z) * 7.1 - y * 5.3) * 0.5
  const n4 = Math.cos((x * 13.7 - y * 11.3) + z * 9.9) * 0.35
  return n1 * 0.52 + n2 * 0.25 + n3 * 0.14 + n4 * 0.09
}

function generatePointsChunked(count: number, onReady: (data: Float32Array) => void) {
  const mariaBasins = [
    { x: -0.26, y: -0.32, z: 0.91, r: 0.44, depth: 0.54 },
    { x: 0.24, y: -0.34, z: 0.91, r: 0.34, depth: 0.52 },
    { x: 0.48, y: -0.08, z: 0.87, r: 0.36, depth: 0.54 },
    { x: -0.58, y: 0.04, z: 0.81, r: 0.56, depth: 0.52 },
    { x: 0.78, y: -0.22, z: 0.58, r: 0.22, depth: 0.56 },
    { x: 0.42, y: 0.26, z: 0.87, r: 0.28, depth: 0.48 },
    { x: -0.34, y: 0.36, z: 0.87, r: 0.27, depth: 0.46 },
    { x: -0.94, y: 0.16, z: -0.29, r: 0.32, depth: 0.5 },
    { x: -0.18, y: 0.46, z: -0.87, r: 0.54, depth: 0.48 },
    { x: 0.52, y: -0.32, z: -0.79, r: 0.26, depth: 0.5 },
  ].map((m) => ({ ...m, maxR: m.r * 1.36, maxRSq: (m.r * 1.36) ** 2 }))

  const craters = [
    { x: -0.24, y: 0.56, z: 0.79, r: 0.15, depth: 0.98, rays: true },
    { x: -0.28, y: 0.04, z: 0.96, r: 0.16, depth: 1.0, rays: true },
    { x: -0.56, y: -0.14, z: 0.82, r: 0.11, depth: 0.88, rays: true },
    { x: 0.36, y: 0.34, z: 0.87, r: 0.19, depth: 1.0 },
    { x: 0.24, y: 0.12, z: 0.96, r: 0.12, depth: 0.88 },
    { x: 0.54, y: 0.16, z: 0.82, r: 0.11, depth: 0.84 },
    { x: -0.48, y: 0.22, z: 0.85, r: 0.12, depth: 0.85 },
    { x: -0.1, y: 0.62, z: 0.78, r: 0.1, depth: 0.76 },
    { x: 0.08, y: 0.36, z: 0.93, r: 0.09, depth: 0.78 },
    { x: -0.18, y: -0.58, z: 0.79, r: 0.14, depth: 0.9 },
    { x: 0.72, y: 0.45, z: 0.52, r: 0.15, depth: 0.88 },
    { x: -0.75, y: 0.32, z: 0.58, r: 0.18, depth: 0.9 },
    { x: 0.25, y: -0.25, z: 0.93, r: 0.13, depth: 0.84 },
    { x: 0.88, y: 0.04, z: 0.47, r: 0.14, depth: 0.85 },
    { x: -0.84, y: -0.34, z: 0.42, r: 0.15, depth: 0.86 },
    { x: 0.12, y: -0.74, z: 0.66, r: 0.12, depth: 0.8 },
    { x: -0.25, y: 0.05, z: -0.96, r: 0.2, depth: 0.92, rays: true },
    { x: 0.45, y: 0.38, z: -0.8, r: 0.15, depth: 0.86 },
    { x: -0.62, y: -0.28, z: -0.73, r: 0.17, depth: 0.9 },
    { x: 0.22, y: -0.52, z: -0.82, r: 0.14, depth: 0.84 },
    { x: -0.12, y: 0.72, z: -0.68, r: 0.16, depth: 0.88 },
    { x: 0.74, y: -0.16, z: -0.65, r: 0.13, depth: 0.82 },
    ...Array.from({ length: 64 }, (_, i) => {
      const cy = 1 - ((i + 0.5) / 64) * 2
      const rad = Math.sqrt(Math.max(0, 1 - cy * cy))
      const ang = i * 2.3999632 + hash01Main(i + 91.2) * 0.45
      return {
        x: Math.cos(ang) * rad,
        y: cy,
        z: Math.sin(ang) * rad,
        r: 0.024 + hash01Main(i + 41.7) * 0.04,
        depth: 0.66 + hash01Main(i + 73.1) * 0.3,
      }
    }),
  ].map((c) => {
    const maxR = (c as { rays?: boolean }).rays ? c.r * 3.2 : c.r
    return { ...c, rSq: c.r * c.r, maxR, maxRSq: maxR * maxR }
  })

  const data = new Float32Array(count * STRIDE)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  const batchSize = 2500
  let cursor = 0

  const step = () => {
    if (disposed) return
    const end = Math.min(count, cursor + batchSize)
    for (let i = cursor; i < end; i++) {
      const jitterY = (hash01Main(i) - 0.5) * 0.005
      const jitterA = (hash01Main(i + 17.3) - 0.5) * 0.016
      const y = Math.max(-1, Math.min(1, 1 - (i / (count - 1)) * 2 + jitterY))
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i + jitterA
      const x = Math.cos(theta) * radiusAtY
      const z = Math.sin(theta) * radiusAtY

      const coarse = mariaNoiseMain(x * 1.25, y * 1.25, z * 1.25)
      const fine = mariaNoiseMain(x * 4.4 + 1.7, y * 4.4 - 0.9, z * 4.4 + 0.4)
      const micro = mariaNoiseMain(x * 11.2 - 0.6, y * 11.2 + 1.1, z * 11.2 - 0.8)
      const highlandRidge = (1 - Math.abs(micro)) * 0.14
      let albedo = 0.87 + 0.2 * coarse + 0.11 * fine + highlandRidge

      let nx = x + fine * 0.11 + micro * 0.08
      let ny = y - fine * 0.1 - micro * 0.07
      let nz = z + coarse * 0.08 + micro * 0.06

      for (let mIdx = 0; mIdx < mariaBasins.length; mIdx++) {
        const m = mariaBasins[mIdx]
        const dy = y - m.y
        if (dy > m.maxR || dy < -m.maxR) continue
        const dx = x - m.x
        const dz = z - m.z
        const dSq = dx * dx + dy * dy + dz * dz
        if (dSq >= m.maxRSq) continue
        const warpedR = m.r * (1 + coarse * 0.24 + fine * 0.12)
        if (dSq < warpedR * warpedR) {
          const d = Math.sqrt(dSq)
          const edge = 1 - d / warpedR
          albedo -= m.depth * Math.pow(edge, 0.62)
          if (edge < 0.2) {
            albedo += (1 - Math.abs(edge - 0.1) / 0.1) * 0.17
            const invD = d > 0.0001 ? 1 / d : 0
            nx += dx * invD * 0.17
            ny += dy * invD * 0.17
            nz += dz * invD * 0.17
          }
        }
      }

      for (let cIdx = 0; cIdx < craters.length; cIdx++) {
        const c = craters[cIdx]
        const dy = y - c.y
        if (dy > c.maxR || dy < -c.maxR) continue
        const dx = x - c.x
        const dz = z - c.z
        const dSq = dx * dx + dy * dy + dz * dz
        if (dSq >= c.maxRSq) continue
        const d = Math.sqrt(dSq)
        if (dSq < c.rSq) {
          const t = d / c.r
          const invD = d > 0.0001 ? 1 / d : 0
          if (t > 0.7) {
            albedo += 0.48 * c.depth * (1 - ((t - 0.7) / 0.3) * 0.42)
            nx += dx * invD * 0.36 * c.depth
            ny += dy * invD * 0.36 * c.depth
            nz += dz * invD * 0.36 * c.depth
          } else {
            if (c.r >= 0.13 && t < 0.19) {
              albedo += (1 - t / 0.19) * 0.4 * c.depth
            } else {
              const floorBias = dx * -0.5 + dy * -0.4
              albedo -= (1 - t / 0.7) * (0.62 * c.depth - floorBias * 0.35)
            }
            nx -= dx * invD * 0.45 * c.depth
            ny -= dy * invD * 0.45 * c.depth
            nz -= dz * invD * 0.45 * c.depth
          }
        } else if ('rays' in c && c.rays) {
          const angle = Math.atan2(dy + dz * 0.35, dx - dz * 0.25)
          const s = Math.abs(Math.sin(angle * 5.5 + c.x * 11))
          const spoke = s * s * s * s * s
          const radialFade = 1 - (d - c.r) / (c.r * 2.2)
          albedo += spoke * radialFade * 0.38
        }
      }

      const nLen = Math.hypot(nx, ny, nz) || 1
      const o = i * STRIDE
      data[o] = x
      data[o + 1] = y
      data[o + 2] = z
      data[o + 3] = nx / nLen
      data[o + 4] = ny / nLen
      data[o + 5] = nz / nLen
      data[o + 6] = Math.max(0.09, Math.min(1.0, albedo))
    }

    cursor = end
    if (cursor < count) {
      chunkTimer = window.setTimeout(step, 0)
    } else {
      onReady(data)
    }
  }

  chunkTimer = window.setTimeout(step, 0)
}

function loadPointsAsync(count: number, onReady: (data: Float32Array) => void) {
  if (typeof Worker !== 'undefined') {
    try {
      const blob = new Blob([WORKER_SCRIPT], { type: 'application/javascript' })
      workerBlobUrl = URL.createObjectURL(blob)
      const worker = new Worker(workerBlobUrl)
      activeWorker = worker
      worker.onmessage = (e: MessageEvent<ArrayBuffer>) => {
        if (workerBlobUrl) {
          URL.revokeObjectURL(workerBlobUrl)
          workerBlobUrl = null
        }
        worker.terminate()
        activeWorker = null
        if (!disposed) {
          onReady(new Float32Array(e.data))
        }
      }
      worker.onerror = () => {
        if (workerBlobUrl) {
          URL.revokeObjectURL(workerBlobUrl)
          workerBlobUrl = null
        }
        worker.terminate()
        activeWorker = null
        if (!disposed) {
          generatePointsChunked(count, onReady)
        }
      }
      worker.postMessage(count)
      return
    } catch {
      if (workerBlobUrl) {
        URL.revokeObjectURL(workerBlobUrl)
        workerBlobUrl = null
      }
    }
  }
  generatePointsChunked(count, onReady)
}

// ============================================================================
// WebGL GPU Renderer (primary, <0.1ms/frame main-thread cost)
// ============================================================================
interface WebGLRendererState {
  gl: WebGLRenderingContext
  diskProg: WebGLProgram
  dotsProg: WebGLProgram
  ringProg: WebGLProgram
  satProg: WebGLProgram
  diskVbo: WebGLBuffer
  dotsVbo: WebGLBuffer
  ringVbo: WebGLBuffer
  satVbo: WebGLBuffer
  ringBackCount: number
  ringFrontCount: number
  // Disk uniforms
  dCenter: WebGLUniformLocation | null
  dRadius: WebGLUniformLocation | null
  dResolution: WebGLUniformLocation | null
  dIntroDraw: WebGLUniformLocation | null
  // Dots uniforms
  pCenter: WebGLUniformLocation | null
  pRadius: WebGLUniformLocation | null
  pResolution: WebGLUniformLocation | null
  pPxScale: WebGLUniformLocation | null
  pCosY: WebGLUniformLocation | null
  pSinY: WebGLUniformLocation | null
  pCosP: WebGLUniformLocation | null
  pSinP: WebGLUniformLocation | null
  pIntroDraw: WebGLUniformLocation | null
  pIntroTick: WebGLUniformLocation | null
  // Ring uniforms
  rCenter: WebGLUniformLocation | null
  rRadius: WebGLUniformLocation | null
  rRx: WebGLUniformLocation | null
  rRy: WebGLUniformLocation | null
  rCosT: WebGLUniformLocation | null
  rSinT: WebGLUniformLocation | null
  rResolution: WebGLUniformLocation | null
  rPxScale: WebGLUniformLocation | null
  rSat: WebGLUniformLocation | null
  rOrbitProgress: WebGLUniformLocation | null
  // Satellite uniforms
  sResolution: WebGLUniformLocation | null
  // Attributes
  dQuadLoc: number
  pPosLoc: number
  pNormLoc: number
  pAlbLoc: number
  rDataLoc: number
  rColorLoc: number
  sPosLoc: number
  sColorLoc: number
  cleanup: () => void
}

const satVertexBuffer = new Float32Array(SATELLITE_TRIANGLE_COUNT * 18)

let glState: WebGLRendererState | null = null

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type)
  if (!s) return null
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s)
    return null
  }
  return s
}

function linkProgram(gl: WebGLRenderingContext, vsSrc: string, fsSrc: string, precisionHeader: string): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, `${precisionHeader}\n${vsSrc}`)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, `${precisionHeader}\n${fsSrc}`)
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs)
    if (fs) gl.deleteShader(fs)
    return null
  }
  const prog = gl.createProgram()
  if (!prog) return null
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog)
    return null
  }
  return prog
}

function buildRingVertexArray(): { data: Float32Array; backCount: number; frontCount: number } {
  const ringSteps = 480
  const back: number[] = []
  const front: number[] = []

  const pushDot = (arr: number[], cosA: number, sinA: number, scale: number, dotR: number, r: number, g: number, b: number, a: number) => {
    arr.push(cosA * scale, sinA * scale, dotR, r / 255, g / 255, b / 255, a)
  }

  for (let i = 0; i < ringSteps; i++) {
    const a = (i / ringSteps) * Math.PI * 2
    const cosA = Math.cos(a)
    const sinA = Math.sin(a)
    const isFront = sinA > 0
    const target = isFront ? front : back

    if (isFront) {
      pushDot(target, cosA, sinA, 1.0, 1.25 + sinA * 0.55, 198, 232, 255, 0.95)
      if (i % 2 === 0) pushDot(target, cosA, sinA, 1.068, 0.85, 175, 218, 255, 0.58)
      if (i % 3 === 0) pushDot(target, cosA, sinA, 0.945, 0.78, 175, 218, 255, 0.48)
    } else {
      pushDot(target, cosA, sinA, 1.0, 0.95, 175, 218, 255, 0.48)
      if (i % 2 === 0) pushDot(target, cosA, sinA, 1.068, 0.65, 165, 212, 255, 0.26)
      if (i % 3 === 0) pushDot(target, cosA, sinA, 0.945, 0.58, 165, 212, 255, 0.22)
    }
  }

  const combined = new Float32Array(back.length + front.length)
  combined.set(back, 0)
  combined.set(front, back.length)
  return {
    data: combined,
    backCount: back.length / 7,
    frontCount: front.length / 7,
  }
}

const DISK_VS = `
  attribute vec2 aQuad;
  uniform vec2 uCenter;
  uniform float uRadius;
  uniform vec2 uResolution;
  varying vec2 vLocal;
  void main() {
    float halfSize = uRadius + 6.0;
    vLocal = aQuad * halfSize;
    vec2 px = uCenter + vLocal;
    gl_Position = vec4((px.x / uResolution.x) * 2.0 - 1.0, 1.0 - (px.y / uResolution.y) * 2.0, 0.0, 1.0);
  }
`
const DISK_FS = `
  uniform float uRadius;
  uniform float uIntroDraw;
  varying vec2 vLocal;
  void main() {
    float introFade = smoothstep(0.0, 0.35, uIntroDraw);
    if (introFade <= 0.001) discard;
    float d = length(vLocal);
    float diskA = smoothstep(uRadius + 0.65, uRadius - 0.85, d) * introFade;
    float glowDist = max(0.0, d - (uRadius - 0.5));
    float glowA = exp(-glowDist * 0.52) * 0.18 * (1.0 - diskA) * introFade;
    vec3 diskCol = vec3(6.0, 8.0, 13.0) / 255.0;
    vec3 glowCol = vec3(96.0, 170.0, 255.0) / 255.0;
    vec3 col = diskCol * diskA + glowCol * glowA;
    float outA = clamp(diskA + glowA, 0.0, 1.0);
    if (outA <= 0.001) discard;
    gl_FragColor = vec4(col, outA);
  }
`

const DOTS_VS = `
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute float aAlbedo;
  uniform vec2 uCenter;
  uniform float uRadius;
  uniform vec2 uResolution;
  uniform float uPxScale;
  uniform float uCosY;
  uniform float uSinY;
  uniform float uCosP;
  uniform float uSinP;
  uniform float uIntroDraw;
  uniform float uIntroTick;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpan;
  varying float vBoxSize;
  varying vec2 vCenterOffset;
  void main() {
    float x1 = aPos.x * uCosY - aPos.z * uSinY;
    float z1 = aPos.x * uSinY + aPos.z * uCosY;
    float y2 = aPos.y * uCosP - z1 * uSinP;
    float z2 = aPos.y * uSinP + z1 * uCosP;
    if (z2 <= -0.02) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      return;
    }
    float nx1 = aNorm.x * uCosY - aNorm.z * uSinY;
    float nz1 = aNorm.x * uSinY + aNorm.z * uCosY;
    float ny2 = aNorm.y * uCosP - nz1 * uSinP;
    float nz2 = aNorm.y * uSinP + nz1 * uCosP;
    float ndotl = max(0.0, nx1 * -0.58 + ny2 * -0.46 + nz2 * 0.67);
    float omz = max(0.0, 1.0 - z2);
    float rim = omz * omz * 0.24;
    float lit = ndotl > 0.0 ? pow(ndotl, 0.84) * 1.08 + 0.025 : 0.025;
    float intensity = clamp(lit * aAlbedo + rim * (ndotl + 0.22), 0.0, 1.0);
    if (intensity < 0.04) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      return;
    }
    float bucket = floor(min(31.0, intensity * 32.0));
    float bi = (bucket + 0.5) / 32.0;
    vColor = vec3(142.0 + bi * 102.0, 194.0 + bi * 56.0, 240.0 + bi * 15.0) / 255.0;
    vAlpha = min(1.0, 0.2 + bi * 0.88);
    if (uIntroDraw < 0.999) {
      float bx = floor(clamp((x1 + 1.0) * 0.5, 0.0, 0.999) * 10.0);
      float by = floor(clamp((y2 + 1.0) * 0.5, 0.0, 0.999) * 10.0);
      float blockIdx = by * 10.0 + bx;
      float jitter = fract(sin(blockIdx * 127.1 + 311.7) * 43758.5453);
      float revealStart = 0.05 + 0.58 * (blockIdx / 100.0) + 0.16 * jitter;
      float localP = uIntroDraw - revealStart;
      if (localP < 0.0) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        vAlpha = 0.0;
        return;
      }
      if (localP < 0.12) {
        float flicker = fract(sin((x1 * 191.3 + y2 * 263.7 + uIntroTick * 17.0) * 43.1) * 43758.5453);
        if (flicker > 0.42) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vAlpha = 0.0;
          return;
        }
        vColor = vec3(207.0, 234.0, 255.0) / 255.0;
        vAlpha = 0.92;
      } else {
        float settle = clamp((localP - 0.12) / 0.14, 0.0, 1.0);
        vAlpha *= settle;
      }
    }
    // Dots shrink toward the limb: reads as a curved surface, not a flat disc.
    float facing = 0.6 + 0.4 * clamp(z2 * 1.7, 0.0, 1.0);
    float dotR = (0.32 + intensity * 0.62) * uPxScale * facing;
    vSpan = dotR + 0.55;
    vBoxSize = ceil(vSpan * 2.0);
    vCenterOffset = vec2(x1 * uRadius, y2 * uRadius);
    float px = uCenter.x + vCenterOffset.x;
    float py = uCenter.y + vCenterOffset.y;
    gl_Position = vec4((px / uResolution.x) * 2.0 - 1.0, 1.0 - (py / uResolution.y) * 2.0, 0.0, 1.0);
    gl_PointSize = vBoxSize;
  }
`
const DOTS_FS = `
  uniform float uRadius;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpan;
  varying float vBoxSize;
  varying vec2 vCenterOffset;
  void main() {
    if (vAlpha <= 0.0) discard;
    vec2 p = (gl_PointCoord - 0.5) * vBoxSize;
    float distFromCenter = length(vCenterOffset + p);
    if (distFromCenter > uRadius - 0.35) discard;
    float cov = 1.0 - dot(p, p) / (vSpan * vSpan);
    if (cov <= 0.0) discard;
    float a = vAlpha * cov;
    gl_FragColor = vec4(vColor * a, a);
  }
`

const RING_VS = `
  attribute vec3 aRing;
  attribute vec4 aColor;
  uniform vec2 uCenter;
  uniform float uRadius;
  uniform float uRx;
  uniform float uRy;
  uniform float uCosT;
  uniform float uSinT;
  uniform vec2 uResolution;
  uniform float uPxScale;
  uniform float uSat;
  uniform float uOrbitProgress;
  varying vec4 vColor;
  varying float vDotR;
  varying float vBoxSize;
  void main() {
    float dotAngle = mod(atan(aRing.y, aRing.x) + 6.2831853, 6.2831853);
    float sweepLimit = uOrbitProgress * 6.2831853;
    float sweepBoost = 0.0;
    if (uOrbitProgress < 0.999) {
      if (dotAngle > sweepLimit) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        vColor = vec4(0.0);
        vDotR = 0.0;
        vBoxSize = 0.0;
        return;
      }
      float leadDist = sweepLimit - dotAngle;
      sweepBoost = exp(-leadDist * 3.5);
    }
    // Distance (rad) this dot sits behind the satellite along its orbit.
    float behind = mod(uSat - atan(aRing.y, aRing.x), 6.2831853);
    float trail = max(exp(-behind * 2.2) * uOrbitProgress, sweepBoost);
    float rx = aRing.x * uRx;
    float ry = aRing.y * uRy;
    float px = uCenter.x + rx * uCosT - ry * uSinT;
    float py = uCenter.y + uRadius * 0.04 + rx * uSinT + ry * uCosT;
    // Orbit reads as separate dots; they swell and brighten into a comet tail
    // right behind the satellite.
    vDotR = aRing.z * uPxScale * (0.58 + 1.05 * trail);
    vBoxSize = ceil((vDotR + 0.8) * 2.0);
    vColor = vec4(mix(aColor.rgb, vec3(1.0), trail * 0.4), aColor.a * (0.42 + 0.58 * trail));
    gl_Position = vec4((px / uResolution.x) * 2.0 - 1.0, 1.0 - (py / uResolution.y) * 2.0, 0.0, 1.0);
    gl_PointSize = vBoxSize;
  }
`
const RING_FS = `
  varying vec4 vColor;
  varying float vDotR;
  varying float vBoxSize;
  void main() {
    float d = length((gl_PointCoord - 0.5) * vBoxSize);
    float a = smoothstep(vDotR + 0.45, max(0.0, vDotR - 0.45), d) * vColor.a;
    if (a <= 0.002) discard;
    gl_FragColor = vec4(vColor.rgb * a, a);
  }
`

const SAT_VS = `
  attribute vec2 aPos;
  attribute vec4 aColor;
  uniform vec2 uResolution;
  varying vec4 vColor;
  void main() {
    gl_Position = vec4((aPos.x / uResolution.x) * 2.0 - 1.0, 1.0 - (aPos.y / uResolution.y) * 2.0, 0.0, 1.0);
    vColor = aColor;
  }
`
const SAT_FS = `
  varying vec4 vColor;
  void main() {
    gl_FragColor = vec4(vColor.rgb * vColor.a, vColor.a);
  }
`

function getMatchingShaderPrecision(gl: WebGLRenderingContext): string {
  const fragHigh = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)
  const vertHigh = gl.getShaderPrecisionFormat(gl.VERTEX_SHADER, gl.HIGH_FLOAT)
  if (fragHigh && fragHigh.precision > 0 && vertHigh && vertHigh.precision > 0) {
    return 'precision highp float;'
  }
  return 'precision mediump float;'
}

function canLinkAllWebGLPrograms(): boolean {
  const probe = document.createElement('canvas')
  const gl = probe.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true })
  if (!gl) return false
  const precision = getMatchingShaderPrecision(gl)
  const p1 = linkProgram(gl, DISK_VS, DISK_FS, precision)
  const p2 = linkProgram(gl, DOTS_VS, DOTS_FS, precision)
  const p3 = linkProgram(gl, RING_VS, RING_FS, precision)
  const p4 = linkProgram(gl, SAT_VS, SAT_FS, precision)
  const ok = Boolean(p1 && p2 && p3 && p4)
  if (p1) gl.deleteProgram(p1)
  if (p2) gl.deleteProgram(p2)
  if (p3) gl.deleteProgram(p3)
  if (p4) gl.deleteProgram(p4)
  return ok
}

function initWebGL(canvas: HTMLCanvasElement): WebGLRendererState | null {
  // Probe on a scratch canvas first so a failed WebGL setup never locks the live canvas away from 2D fallback
  if (!canLinkAllWebGLPrograms()) return null

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: 'default',
  })
  if (!gl) return null

  const precision = getMatchingShaderPrecision(gl)
  const diskProg = linkProgram(gl, DISK_VS, DISK_FS, precision)
  const dotsProg = linkProgram(gl, DOTS_VS, DOTS_FS, precision)
  const ringProg = linkProgram(gl, RING_VS, RING_FS, precision)
  const satProg = linkProgram(gl, SAT_VS, SAT_FS, precision)

  if (!diskProg || !dotsProg || !ringProg || !satProg) {
    if (diskProg) gl.deleteProgram(diskProg)
    if (dotsProg) gl.deleteProgram(dotsProg)
    if (ringProg) gl.deleteProgram(ringProg)
    if (satProg) gl.deleteProgram(satProg)
    return null
  }

  const diskVbo = gl.createBuffer()
  const dotsVbo = gl.createBuffer()
  const ringVbo = gl.createBuffer()
  const satVbo = gl.createBuffer()
  if (!diskVbo || !dotsVbo || !ringVbo || !satVbo) return null

  gl.bindBuffer(gl.ARRAY_BUFFER, diskVbo)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

  const ringBuilt = buildRingVertexArray()
  gl.bindBuffer(gl.ARRAY_BUFFER, ringVbo)
  gl.bufferData(gl.ARRAY_BUFFER, ringBuilt.data, gl.STATIC_DRAW)

  gl.bindBuffer(gl.ARRAY_BUFFER, satVbo)
  gl.bufferData(gl.ARRAY_BUFFER, satVertexBuffer.byteLength, gl.DYNAMIC_DRAW)

  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  return {
    gl,
    diskProg,
    dotsProg,
    ringProg,
    satProg,
    diskVbo,
    dotsVbo,
    ringVbo,
    satVbo,
    ringBackCount: ringBuilt.backCount,
    ringFrontCount: ringBuilt.frontCount,
    dCenter: gl.getUniformLocation(diskProg, 'uCenter'),
    dRadius: gl.getUniformLocation(diskProg, 'uRadius'),
    dResolution: gl.getUniformLocation(diskProg, 'uResolution'),
    dIntroDraw: gl.getUniformLocation(diskProg, 'uIntroDraw'),
    pCenter: gl.getUniformLocation(dotsProg, 'uCenter'),
    pRadius: gl.getUniformLocation(dotsProg, 'uRadius'),
    pResolution: gl.getUniformLocation(dotsProg, 'uResolution'),
    pPxScale: gl.getUniformLocation(dotsProg, 'uPxScale'),
    pCosY: gl.getUniformLocation(dotsProg, 'uCosY'),
    pSinY: gl.getUniformLocation(dotsProg, 'uSinY'),
    pCosP: gl.getUniformLocation(dotsProg, 'uCosP'),
    pSinP: gl.getUniformLocation(dotsProg, 'uSinP'),
    pIntroDraw: gl.getUniformLocation(dotsProg, 'uIntroDraw'),
    pIntroTick: gl.getUniformLocation(dotsProg, 'uIntroTick'),
    rCenter: gl.getUniformLocation(ringProg, 'uCenter'),
    rRadius: gl.getUniformLocation(ringProg, 'uRadius'),
    rRx: gl.getUniformLocation(ringProg, 'uRx'),
    rRy: gl.getUniformLocation(ringProg, 'uRy'),
    rCosT: gl.getUniformLocation(ringProg, 'uCosT'),
    rSinT: gl.getUniformLocation(ringProg, 'uSinT'),
    rResolution: gl.getUniformLocation(ringProg, 'uResolution'),
    rPxScale: gl.getUniformLocation(ringProg, 'uPxScale'),
    rSat: gl.getUniformLocation(ringProg, 'uSat'),
    rOrbitProgress: gl.getUniformLocation(ringProg, 'uOrbitProgress'),
    sResolution: gl.getUniformLocation(satProg, 'uResolution'),
    dQuadLoc: gl.getAttribLocation(diskProg, 'aQuad'),
    pPosLoc: gl.getAttribLocation(dotsProg, 'aPos'),
    pNormLoc: gl.getAttribLocation(dotsProg, 'aNorm'),
    pAlbLoc: gl.getAttribLocation(dotsProg, 'aAlbedo'),
    rDataLoc: gl.getAttribLocation(ringProg, 'aRing'),
    rColorLoc: gl.getAttribLocation(ringProg, 'aColor'),
    sPosLoc: gl.getAttribLocation(satProg, 'aPos'),
    sColorLoc: gl.getAttribLocation(satProg, 'aColor'),
    cleanup() {
      gl.deleteBuffer(diskVbo)
      gl.deleteBuffer(dotsVbo)
      gl.deleteBuffer(ringVbo)
      gl.deleteBuffer(satVbo)
      gl.deleteProgram(diskProg)
      gl.deleteProgram(dotsProg)
      gl.deleteProgram(ringProg)
      gl.deleteProgram(satProg)
    },
  }
}

function drawWebGL(state: WebGLRendererState, canvas: HTMLCanvasElement) {
  const { gl } = state
  const w = canvas.width
  const h = canvas.height
  gl.viewport(0, 0, w, h)
  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)

  const cx = w * 0.5
  const cy = h * 0.482
  const R = h * 0.314
  const pxScale = h / 657

  const cosY = Math.cos(yaw)
  const sinY = Math.sin(yaw)
  const effectivePitch = pitch + perturb.pitchOffset
  const cosP = Math.cos(effectivePitch)
  const sinP = Math.sin(effectivePitch)

  const rx = R * 1.48 * perturb.ringRadiusScale
  const ry = R * 0.34 * perturb.ringRadiusScale
  const tilt = -0.32 + perturb.ringTiltOffset
  const cosT = Math.cos(tilt)
  const sinT = Math.sin(tilt)

  const satAngle = getSatAngle()
  const spx = Math.cos(satAngle) * rx
  const spy = Math.sin(satAngle) * ry
  const ssx = cx + spx * cosT - spy * sinT
  const ssy = cy + R * 0.04 + spx * sinT + spy * cosT

  const drawRing = (offset: number, count: number) => {
    if (orbitProgress <= 0.001) return
    gl.useProgram(state.ringProg)
    gl.bindBuffer(gl.ARRAY_BUFFER, state.ringVbo)
    gl.enableVertexAttribArray(state.rDataLoc)
    gl.vertexAttribPointer(state.rDataLoc, 3, gl.FLOAT, false, 28, 0)
    gl.enableVertexAttribArray(state.rColorLoc)
    gl.vertexAttribPointer(state.rColorLoc, 4, gl.FLOAT, false, 28, 12)
    gl.uniform2f(state.rCenter, cx, cy)
    gl.uniform1f(state.rRadius, R)
    gl.uniform1f(state.rRx, rx)
    gl.uniform1f(state.rRy, ry)
    gl.uniform1f(state.rCosT, cosT)
    gl.uniform1f(state.rSinT, sinT)
    gl.uniform2f(state.rResolution, w, h)
    gl.uniform1f(state.rPxScale, pxScale)
    gl.uniform1f(state.rSat, satAngle)
    gl.uniform1f(state.rOrbitProgress, orbitProgress)
    gl.drawArrays(gl.POINTS, offset, count)
    gl.disableVertexAttribArray(state.rDataLoc)
    gl.disableVertexAttribArray(state.rColorLoc)
  }

  const drawSatellite = () => {
    if (orbitProgress < 0.85) return
    const triCount = projectSatelliteTriangles(ssx, ssy, pxScale, satAngle, rx, ry, cosT, sinT, satVertexBuffer)
    if (triCount === 0) return
    gl.useProgram(state.satProg)
    gl.bindBuffer(gl.ARRAY_BUFFER, state.satVbo)
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, satVertexBuffer.subarray(0, triCount * 18))
    gl.enableVertexAttribArray(state.sPosLoc)
    gl.vertexAttribPointer(state.sPosLoc, 2, gl.FLOAT, false, 24, 0)
    gl.enableVertexAttribArray(state.sColorLoc)
    gl.vertexAttribPointer(state.sColorLoc, 4, gl.FLOAT, false, 24, 8)
    gl.uniform2f(state.sResolution, w, h)
    gl.drawArrays(gl.TRIANGLES, 0, triCount * 3)
    gl.disableVertexAttribArray(state.sPosLoc)
    gl.disableVertexAttribArray(state.sColorLoc)
  }

  // 1. Back ring and back satellite
  drawRing(0, state.ringBackCount)
  if (spy <= 0) drawSatellite()

  // 2. Dark lunar sphere disk + subtle rim halo
  gl.useProgram(state.diskProg)
  gl.bindBuffer(gl.ARRAY_BUFFER, state.diskVbo)
  gl.enableVertexAttribArray(state.dQuadLoc)
  gl.vertexAttribPointer(state.dQuadLoc, 2, gl.FLOAT, false, 8, 0)
  gl.uniform2f(state.dCenter, cx, cy)
  gl.uniform1f(state.dRadius, R)
  gl.uniform2f(state.dResolution, w, h)
  gl.uniform1f(state.dIntroDraw, introDraw)
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  gl.disableVertexAttribArray(state.dQuadLoc)

  // 3. Sphere dots
  if (pointCount > 0) {
    gl.useProgram(state.dotsProg)
    gl.bindBuffer(gl.ARRAY_BUFFER, state.dotsVbo)
    gl.enableVertexAttribArray(state.pPosLoc)
    gl.vertexAttribPointer(state.pPosLoc, 3, gl.FLOAT, false, 28, 0)
    gl.enableVertexAttribArray(state.pNormLoc)
    gl.vertexAttribPointer(state.pNormLoc, 3, gl.FLOAT, false, 28, 12)
    gl.enableVertexAttribArray(state.pAlbLoc)
    gl.vertexAttribPointer(state.pAlbLoc, 1, gl.FLOAT, false, 28, 24)
    gl.uniform2f(state.pCenter, cx, cy)
    gl.uniform1f(state.pRadius, R)
    gl.uniform2f(state.pResolution, w, h)
    gl.uniform1f(state.pPxScale, pxScale)
    gl.uniform1f(state.pCosY, cosY)
    gl.uniform1f(state.pSinY, sinY)
    gl.uniform1f(state.pCosP, cosP)
    gl.uniform1f(state.pSinP, sinP)
    gl.uniform1f(state.pIntroDraw, introDraw)
    gl.uniform1f(state.pIntroTick, Math.floor(performance.now() / 65))
    gl.drawArrays(gl.POINTS, 0, pointCount)
    gl.disableVertexAttribArray(state.pPosLoc)
    gl.disableVertexAttribArray(state.pNormLoc)
    gl.disableVertexAttribArray(state.pAlbLoc)
  }

  // 4. Front ring and front satellite
  drawRing(state.ringBackCount, state.ringFrontCount)
  if (spy > 0) drawSatellite()
}

// ============================================================================
// Canvas2D Fallback (only if WebGL is unavailable)
// ============================================================================
const BUCKET_COUNT = 32
const BUCKET_R = new Uint8Array(BUCKET_COUNT)
const BUCKET_G = new Uint8Array(BUCKET_COUNT)
const BUCKET_B = new Uint8Array(BUCKET_COUNT)
const BUCKET_A256 = new Uint16Array(BUCKET_COUNT)
for (let bucket = 0; bucket < BUCKET_COUNT; bucket++) {
  const intensity = (bucket + 0.5) / BUCKET_COUNT
  const alpha = Math.min(1, 0.2 + intensity * 0.88)
  BUCKET_R[bucket] = Math.round(142 + intensity * 102)
  BUCKET_G[bucket] = Math.round(194 + intensity * 56)
  BUCKET_B[bucket] = Math.round(240 + intensity * 15)
  BUCKET_A256[bucket] = Math.round(alpha * 256)
}
const LIT_LUT = new Float32Array(256)
for (let i = 0; i < 256; i++) {
  const ndotl = i / 255
  LIT_LUT[i] = ndotl > 0 ? Math.pow(ndotl, 0.72) * 1.24 + 0.025 : 0.025
}

let cachedCtx: CanvasRenderingContext2D | null = null
let moonCanvas: HTMLCanvasElement | null = null
let moonCtx: CanvasRenderingContext2D | null = null
let moonImgData: ImageData | null = null
let basePixels = new Uint8ClampedArray(0)
let baseMask = new Uint8Array(0)
let cachedBoxSize = 0
let cachedRadius = 0

function ensureSphereBuffer(R: number) {
  const boxSize = Math.ceil(R * 2) + 8
  if (moonCanvas && cachedBoxSize === boxSize && Math.abs(cachedRadius - R) < 0.05) return

  cachedBoxSize = boxSize
  cachedRadius = R
  moonCanvas = document.createElement('canvas')
  moonCanvas.width = boxSize
  moonCanvas.height = boxSize
  moonCtx = moonCanvas.getContext('2d')
  if (!moonCtx) return

  moonImgData = moonCtx.createImageData(boxSize, boxSize)
  basePixels = new Uint8ClampedArray(boxSize * boxSize * 4)
  baseMask = new Uint8Array(boxSize * boxSize)

  const mid = boxSize * 0.5
  const rInner = R - 0.85
  const rOuter = R + 0.65
  const rSpan = rOuter - rInner

  for (let py = 0; py < boxSize; py++) {
    const dy = py + 0.5 - mid
    const rowOff = py * boxSize
    for (let px = 0; px < boxSize; px++) {
      const dx = px + 0.5 - mid
      const d = Math.hypot(dx, dy)
      if (d <= rOuter) {
        const edgeAlpha = d <= rInner ? 255 : Math.max(0, Math.min(255, Math.round(((rOuter - d) / rSpan) * 255)))
        const idx = rowOff + px
        const o = idx * 4
        basePixels[o] = 6
        basePixels[o + 1] = 8
        basePixels[o + 2] = 13
        basePixels[o + 3] = edgeAlpha
        if (d <= R - 0.35) baseMask[idx] = 1
      }
    }
  }
}

function drawCanvas2D(canvas: HTMLCanvasElement) {
  const ctx = cachedCtx || (cachedCtx = canvas.getContext('2d'))
  if (!ctx) return

  const w = canvas.width
  const h = canvas.height
  ctx.clearRect(0, 0, w, h)

  const cx = w * 0.5
  const cy = h * 0.482
  const R = h * 0.314
  const pxScale = h / 657

  const cosY = Math.cos(yaw)
  const sinY = Math.sin(yaw)
  const effectivePitch = pitch + perturb.pitchOffset
  const cosP = Math.cos(effectivePitch)
  const sinP = Math.sin(effectivePitch)

  const ringSteps = 360
  const rx = R * 1.48 * perturb.ringRadiusScale
  const ry = R * 0.34 * perturb.ringRadiusScale
  const tilt = -0.32 + perturb.ringTiltOffset
  const cosT = Math.cos(tilt)
  const sinT = Math.sin(tilt)

  const satAngle = getSatAngle()
  const spx = Math.cos(satAngle) * rx
  const spy = Math.sin(satAngle) * ry
  const ssx = cx + spx * cosT - spy * sinT
  const ssy = cy + R * 0.04 + spx * sinT + spy * cosT

  const drawRingHalf = (front: boolean) => {
    if (orbitProgress <= 0.001) return
    const sweepLimit = orbitProgress * Math.PI * 2
    const primaryPath = new Path2D()
    const outerPath = new Path2D()
    const innerPath = new Path2D()
    for (let i = 0; i < ringSteps; i++) {
      const a = (i / ringSteps) * Math.PI * 2
      if (orbitProgress < 0.999 && a > sweepLimit) continue
      const px = Math.cos(a) * rx
      const sinA = Math.sin(a)
      const py = sinA * ry
      if ((py > 0) !== front) continue

      const sx = cx + px * cosT - py * sinT
      const sy = cy + R * 0.04 + px * sinT + py * cosT
      const dotR = (front ? 1.25 + sinA * 0.55 : 0.95) * pxScale
      primaryPath.moveTo(sx + dotR, sy)
      primaryPath.arc(sx, sy, dotR, 0, Math.PI * 2)

      if (i % 2 === 0) {
        const opx = px * 1.068
        const opy = py * 1.068
        const osx = cx + opx * cosT - opy * sinT
        const osy = cy + R * 0.04 + opx * sinT + opy * cosT
        const oDotR = (front ? 0.85 : 0.65) * pxScale
        outerPath.moveTo(osx + oDotR, osy)
        outerPath.arc(osx, osy, oDotR, 0, Math.PI * 2)
      }

      if (i % 3 === 0) {
        const ipx = px * 0.945
        const ipy = py * 0.945
        const isx = cx + ipx * cosT - ipy * sinT
        const isy = cy + R * 0.04 + ipx * sinT + ipy * cosT
        const iDotR = (front ? 0.78 : 0.58) * pxScale
        innerPath.moveTo(isx + iDotR, isy)
        innerPath.arc(isx, isy, iDotR, 0, Math.PI * 2)
      }
    }
    ctx.fillStyle = front ? 'rgba(198, 232, 255, 0.95)' : 'rgba(175, 218, 255, 0.48)'
    ctx.fill(primaryPath)
    ctx.fillStyle = front ? 'rgba(175, 218, 255, 0.58)' : 'rgba(165, 212, 255, 0.26)'
    ctx.fill(outerPath)
    ctx.fillStyle = front ? 'rgba(175, 218, 255, 0.48)' : 'rgba(165, 212, 255, 0.22)'
    ctx.fill(innerPath)
  }

  const drawSatellite = () => {
    if (orbitProgress < 0.85) return
    const triCount = projectSatelliteTriangles(ssx, ssy, pxScale, satAngle, rx, ry, cosT, sinT, satVertexBuffer)
    if (triCount === 0) return
    ctx.save()
    for (let i = 0; i < triCount; i++) {
      const o = i * 18
      const r = Math.round(satVertexBuffer[o + 2] * 255)
      const g = Math.round(satVertexBuffer[o + 3] * 255)
      const b = Math.round(satVertexBuffer[o + 4] * 255)
      const a = satVertexBuffer[o + 5]
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`
      ctx.beginPath()
      ctx.moveTo(satVertexBuffer[o], satVertexBuffer[o + 1])
      ctx.lineTo(satVertexBuffer[o + 6], satVertexBuffer[o + 7])
      ctx.lineTo(satVertexBuffer[o + 12], satVertexBuffer[o + 13])
      ctx.closePath()
      ctx.fill()
    }
    ctx.restore()
  }

  drawRingHalf(false)
  if (spy <= 0) drawSatellite()

  ensureSphereBuffer(R)
  if (moonCanvas && moonCtx && moonImgData) {
    const pixels = moonImgData.data
    pixels.set(basePixels)

    const box = cachedBoxSize
    const mid = box * 0.5
    const maxCoord = box - 2

    if (pointData && pointCount > 0) {
      for (let i = 0; i < pointCount; i++) {
        const oBase = i * STRIDE
        const px = pointData[oBase]
        const py = pointData[oBase + 1]
        const pz = pointData[oBase + 2]

        const x1 = px * cosY - pz * sinY
        const z1 = px * sinY + pz * cosY
        const y2 = py * cosP - z1 * sinP
        const z2 = py * sinP + z1 * cosP
        if (z2 <= -0.02) continue

        const nx1 = pointData[oBase + 3] * cosY - pointData[oBase + 5] * sinY
        const nz1 = pointData[oBase + 3] * sinY + pointData[oBase + 5] * cosY
        const ny2 = pointData[oBase + 4] * cosP - nz1 * sinP
        const nz2 = pointData[oBase + 4] * sinP + nz1 * cosP

        const ndotl = Math.max(0, nx1 * -0.58 + ny2 * -0.46 + nz2 * 0.67)
        const omz = 1 - z2
        const rim = omz > 0 ? omz * omz * 0.24 : 0
        const lit = LIT_LUT[(ndotl * 255) | 0]
        const intensity = Math.min(1, lit * pointData[oBase + 6] + rim * (ndotl + 0.22))
        if (intensity < 0.04) continue

        const fx = mid + x1 * R
        const fy = mid + y2 * R
        const ix = (fx + 0.5) | 0
        const iy = (fy + 0.5) | 0
        if (ix < 1 || ix > maxCoord || iy < 1 || iy > maxCoord) continue

        const bucket = Math.min(BUCKET_COUNT - 1, (intensity * BUCKET_COUNT) | 0)
        const colR = BUCKET_R[bucket]
        const colG = BUCKET_G[bucket]
        const colB = BUCKET_B[bucket]
        const colA = BUCKET_A256[bucket]

        const dotR = (0.32 + intensity * 0.62) * pxScale
        const maxSpan = dotR + 0.55
        const invSpanSq = 1 / (maxSpan * maxSpan)

        for (let oy = -1; oy <= 1; oy++) {
          const sy = iy + oy
          const ddy = sy + 0.5 - fy
          const ddySq = ddy * ddy
          const rowOffset = sy * box
          for (let ox = -1; ox <= 1; ox++) {
            const sx = ix + ox
            const maskIdx = rowOffset + sx
            if (!baseMask[maskIdx]) continue

            const ddx = sx + 0.5 - fx
            const cov = 1 - (ddx * ddx + ddySq) * invSpanSq
            if (cov <= 0) continue

            const alpha = (colA * cov) | 0
            const o = maskIdx * 4
            pixels[o] += ((colR - pixels[o]) * alpha) >> 8
            pixels[o + 1] += ((colG - pixels[o + 1]) * alpha) >> 8
            pixels[o + 2] += ((colB - pixels[o + 2]) * alpha) >> 8
          }
        }
      }
    }

    moonCtx.putImageData(moonImgData, 0, 0)
    ctx.drawImage(moonCanvas, cx - mid, cy - mid)
  }

  drawRingHalf(true)
  if (spy > 0) drawSatellite()
}

function draw() {
  const canvas = canvasRef.value
  if (!canvas) return
  if (glState) {
    drawWebGL(glState, canvas)
  } else {
    drawCanvas2D(canvas)
  }
}

function updatePerturb(now: number) {
  if (!motionAllowed) return
  if (!startTime) startTime = now
  const elapsed = (now - startTime) * 0.001
  // Smooth sinusoidal orbital nutation & ring breathing (replaces GSAP infinite tweens)
  const pPhase = 0.5 - 0.5 * Math.cos((elapsed * Math.PI) / 5.5)
  const rPhase = 0.5 - 0.5 * Math.cos((elapsed * Math.PI) / 7.2)
  perturb.pitchOffset = 0.045 * pPhase
  perturb.ringTiltOffset = 0.04 * rPhase
  perturb.ringRadiusScale = 1 + 0.022 * rPhase
}

function tick(now = performance.now()) {
  if (!motionAllowed || !isInViewport || !isDocumentVisible) {
    rafId = 0
    return
  }
  const animatingOrbit = orbitStartTime > 0 && orbitProgress < 1
  if (animatingOrbit) {
    const t = clamp01((now - orbitStartTime) / INTRO_TIMING.orbitDrawMs)
    orbitProgress = easeOutCubic(t)
    if (t >= 1) {
      orbitProgress = 1
      orbitStartTime = 0
    }
  }
  const idleDrift = !dragging.value && !animatingOrbit && introDraw >= 1 && Math.abs(velYaw) < 0.0025
  const minInterval = glState ? 32 : 48
  if (!idleDrift || now - lastDrawTime >= minInterval) {
    if (!dragging.value) {
      const stepScale = lastDrawTime ? Math.min(2.5, (now - lastDrawTime) / 16.67) : 1
      yaw += velYaw * stepScale
      velYaw += (0.0011 - velYaw) * 0.04 * stepScale
    }
    if (lastDrawTime) satPhase += SAT_ORBIT_RAD_PER_SEC * Math.min(0.1, (now - lastDrawTime) / 1000)
    updatePerturb(now)
    lastDrawTime = now
    draw()
  }
  rafId = requestAnimationFrame(tick)
}

function updateAnimation() {
  const shouldAnimate = motionAllowed && isInViewport && isDocumentVisible
  if (shouldAnimate && !rafId) {
    lastDrawTime = 0
    rafId = requestAnimationFrame(tick)
  }
  if (!shouldAnimate && rafId) {
    cancelAnimationFrame(rafId)
    rafId = 0
    lastDrawTime = 0
  }
}

function onVisibilityChange() {
  isDocumentVisible = !document.hidden
  updateAnimation()
}

function onPageHide() {
  isDocumentVisible = false
  updateAnimation()
}

function onPageShow() {
  isDocumentVisible = !document.hidden
  updateAnimation()
}

function onPointerDown(e: PointerEvent) {
  if (introScale < 1) return
  dragging.value = true
  lastX = e.clientX
  lastY = e.clientY
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
}

function onPointerMove(e: PointerEvent) {
  if (!dragging.value) return
  const dx = e.clientX - lastX
  const dy = e.clientY - lastY
  lastX = e.clientX
  lastY = e.clientY
  yaw += dx * 0.0065
  if (e.pointerType !== 'touch') pitch = Math.max(-0.6, Math.min(0.6, pitch + dy * 0.0045))
  velYaw = dx * 0.0035
}

function onPointerUp() {
  dragging.value = false
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
}

onMounted(() => {
  disposed = false
  const canvas = canvasRef.value
  const el = moonRef.value
  const mobileViewport = window.matchMedia('(max-width: 767px)').matches

  if (canvas && mobileViewport) {
    canvas.width = 760
    canvas.height = 532
  }

  if (canvas) {
    glState = initWebGL(canvas)
    draw()
  }

  const targetCount = mobileViewport ? 14000 : (window.devicePixelRatio < 1.25 ? 28000 : 40000)
  loadPointsAsync(targetCount, (data) => {
    pointData = data
    pointCount = data.length / STRIDE
    if (glState) {
      const { gl } = glState
      gl.bindBuffer(gl.ARRAY_BUFFER, glState.dotsVbo)
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
    }
    draw()
    emit('ready')
  })

  isDocumentVisible = !document.hidden
  motionAllowed = !prefersReducedMotion()

  if (el && 'IntersectionObserver' in window) {
    visibilityObserver = new IntersectionObserver(([entry]) => {
      isInViewport = entry.isIntersecting
      updateAnimation()
    }, { threshold: 0.01 })
    visibilityObserver.observe(el)
  } else {
    isInViewport = true
  }

  document.addEventListener('visibilitychange', onVisibilityChange)
  window.addEventListener('pagehide', onPageHide)
  window.addEventListener('pageshow', onPageShow)
  updateAnimation()

  if (motionAllowed && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const flushParallax = () => {
      parallaxRaf = 0
      if (!pendingParallax) return
      parallaxX.value = pendingParallax.x
      parallaxY.value = pendingParallax.y
      parallaxRot.value = pendingParallax.rot
      pendingParallax = null
    }
    const onHeroPointerMove = (e: PointerEvent) => {
      if (dragging.value) return
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      pendingParallax = { x: nx * 10, y: ny * 8, rot: nx * 1.1 }
      if (!parallaxRaf) parallaxRaf = requestAnimationFrame(flushParallax)
    }
    const onHeroPointerLeave = () => {
      pendingParallax = { x: 0, y: 0, rot: 0 }
      if (!parallaxRaf) parallaxRaf = requestAnimationFrame(flushParallax)
    }
    window.addEventListener('pointermove', onHeroPointerMove, { passive: true })
    document.addEventListener('mouseleave', onHeroPointerLeave)
    removePointerListeners = () => {
      window.removeEventListener('pointermove', onHeroPointerMove)
      document.removeEventListener('mouseleave', onHeroPointerLeave)
      if (parallaxRaf) {
        cancelAnimationFrame(parallaxRaf)
        parallaxRaf = 0
      }
    }
  }
})

function setIntro(scale: number, drawProgress = 1) {
  introDraw = clamp01(drawProgress)
  introScale = Math.min(1, Math.max(0.01, scale))
  if (introScale < 1) {
    orbitProgress = 0
    orbitStartTime = 0
  } else if (orbitProgress < 1 && !orbitStartTime) {
    orbitStartTime = performance.now()
    updateAnimation()
  }
  draw()
}

function drawOrbit() {
  if (!motionAllowed) {
    orbitProgress = 1
    orbitStartTime = 0
    draw()
    return
  }
  orbitProgress = 0
  orbitStartTime = performance.now()
  draw()
  updateAnimation()
}

defineExpose({
  setIntro,
  drawOrbit,
  el: moonRef,
})

onBeforeUnmount(() => {
  disposed = true
  if (rafId) cancelAnimationFrame(rafId)
  if (chunkTimer) clearTimeout(chunkTimer)
  if (activeWorker) {
    activeWorker.terminate()
    activeWorker = null
  }
  if (workerBlobUrl) {
    URL.revokeObjectURL(workerBlobUrl)
    workerBlobUrl = null
  }
  if (visibilityObserver) visibilityObserver.disconnect()
  document.removeEventListener('visibilitychange', onVisibilityChange)
  window.removeEventListener('pagehide', onPageHide)
  window.removeEventListener('pageshow', onPageShow)
  if (removePointerListeners) removePointerListeners()
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  if (glState) {
    glState.cleanup()
    glState = null
  }
  moonCanvas = null
  moonCtx = null
  moonImgData = null
  cachedCtx = null
  pointData = null
  pointCount = 0
})
</script>

<style scoped>
.nh-moon {
  aspect-ratio: 1283 / 834.5;
  position: relative;
}

.nh-moon__canvas {
  width: 117.15%;
  height: 126.36%;
  -webkit-mask-image: radial-gradient(ellipse 40.32% 19.72% at 50% 66.48%, transparent calc(88% * var(--nh-moon-sink, 1)), var(--color-black) calc(108% * var(--nh-moon-sink, 1)));
  mask-image: radial-gradient(ellipse 40.32% 19.72% at 50% 66.48%, transparent calc(88% * var(--nh-moon-sink, 1)), var(--color-black) calc(108% * var(--nh-moon-sink, 1)));
  position: absolute;
  top: -13.18%;
  left: -8.574%;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .nh-moon__canvas {
    will-change: transform;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nh-moon__canvas {
    transition: none;
    will-change: auto;
  }
}

.nh-moon__grab {
  aspect-ratio: 1;
  clip-path: inset(0 0 25%);
  pointer-events: auto;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  border-radius: 50%;
  width: 58.535%;
  position: absolute;
  top: 0.06%;
  left: 20.733%;
}

.nh-moon__grab.is-grabbing {
  cursor: grabbing;
}
</style>
