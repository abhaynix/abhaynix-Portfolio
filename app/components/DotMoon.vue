<template>
  <div ref="moonRef" class="nh-moon nh-halo" aria-hidden="true">
    <canvas
      ref="canvasRef"
      class="nh-moon__canvas"
      width="937"
      height="657"
    />
    <div
      class="nh-moon__grab"
      :class="{ 'is-grabbing': dragging }"
      @pointerdown="onPointerDown"
    />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { getGsap, prefersReducedMotion } from '~/utils/motion'

const moonRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const dragging = ref(false)

let rafId = 0
let cachedCtx: CanvasRenderingContext2D | null = null
let lastDrawTime = 0
let yaw = 0.35
let pitch = 0.14
let velYaw = 0.0012
let lastX = 0
let lastY = 0
let revertGsap: (() => void) | null = null
let removePointerListeners: (() => void) | null = null
let visibilityObserver: IntersectionObserver | null = null
let isInViewport = false
let isDocumentVisible = true
let motionAllowed = false

const BUCKET_COUNT = 16
const BUCKET_STYLES = Array.from({ length: BUCKET_COUNT }, (_, bucket) => {
  const intensity = (bucket + 0.5) / BUCKET_COUNT
  const alpha = Math.min(1, 0.24 + intensity * 0.86)
  const rCol = Math.round(148 + intensity * 94)
  const gCol = Math.round(198 + intensity * 52)
  const bCol = Math.round(242 + intensity * 13)
  return `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`
})

const perturb = {
  pitchOffset: 0,
  ringTiltOffset: 0,
  ringRadiusScale: 1,
}

interface Crater {
  x: number
  y: number
  z: number
  r: number
  depth: number
  rays?: boolean
}

interface MareBasin {
  x: number
  y: number
  z: number
  r: number
  depth: number
}

// Major basalt maria basins across near & far hemispheres
const mariaBasins: MareBasin[] = [
  { x: -0.26, y: -0.32, z: 0.91, r: 0.44, depth: 0.46 }, // Mare Imbrium
  { x: 0.24, y: -0.34, z: 0.91, r: 0.34, depth: 0.44 },  // Mare Serenitatis
  { x: 0.48, y: -0.08, z: 0.87, r: 0.36, depth: 0.48 },  // Mare Tranquillitatis
  { x: -0.58, y: 0.04, z: 0.81, r: 0.56, depth: 0.45 },  // Oceanus Procellarum
  { x: 0.78, y: -0.22, z: 0.58, r: 0.22, depth: 0.48 },  // Mare Crisium
  { x: 0.42, y: 0.26, z: 0.87, r: 0.28, depth: 0.42 },   // Mare Nectaris / Fecunditatis
  { x: -0.34, y: 0.36, z: 0.87, r: 0.27, depth: 0.4 },   // Mare Nubium / Humorum
  { x: -0.94, y: 0.16, z: -0.29, r: 0.32, depth: 0.44 }, // Mare Orientale (limb)
  { x: -0.18, y: 0.46, z: -0.87, r: 0.54, depth: 0.42 }, // South Pole–Aitken (far side)
  { x: 0.52, y: -0.32, z: -0.79, r: 0.26, depth: 0.44 }, // Mare Moscoviense (far side)
]

// Multi-scale lunar impact craters + bright ejecta ray systems (360° coverage)
const craters: Crater[] = [
  { x: -0.24, y: 0.56, z: 0.79, r: 0.15, depth: 0.95, rays: true }, // Tycho-like
  { x: -0.28, y: 0.04, z: 0.96, r: 0.16, depth: 0.98, rays: true }, // Copernicus-like
  { x: -0.56, y: -0.14, z: 0.82, r: 0.11, depth: 0.85, rays: true }, // Kepler-like
  { x: 0.36, y: 0.34, z: 0.87, r: 0.19, depth: 1.0 },
  { x: 0.24, y: 0.12, z: 0.96, r: 0.12, depth: 0.85 },
  { x: 0.54, y: 0.16, z: 0.82, r: 0.11, depth: 0.82 },
  { x: -0.48, y: 0.22, z: 0.85, r: 0.12, depth: 0.82 },
  { x: -0.1, y: 0.62, z: 0.78, r: 0.1, depth: 0.72 },
  { x: 0.08, y: 0.36, z: 0.93, r: 0.09, depth: 0.74 },
  { x: -0.18, y: -0.58, z: 0.79, r: 0.14, depth: 0.88 }, // Plato-like
  { x: 0.72, y: 0.45, z: 0.52, r: 0.15, depth: 0.86 },
  { x: -0.75, y: 0.32, z: 0.58, r: 0.18, depth: 0.88 },
  { x: 0.25, y: -0.25, z: 0.93, r: 0.13, depth: 0.8 },
  { x: 0.88, y: 0.04, z: 0.47, r: 0.14, depth: 0.82 },
  { x: -0.84, y: -0.34, z: 0.42, r: 0.15, depth: 0.84 },
  { x: 0.12, y: -0.74, z: 0.66, r: 0.12, depth: 0.78 },
  { x: -0.25, y: 0.05, z: -0.96, r: 0.2, depth: 0.9, rays: true },
  { x: 0.45, y: 0.38, z: -0.8, r: 0.15, depth: 0.84 },
  { x: -0.62, y: -0.28, z: -0.73, r: 0.17, depth: 0.88 },
  { x: 0.22, y: -0.52, z: -0.82, r: 0.14, depth: 0.82 },
  { x: -0.12, y: 0.72, z: -0.68, r: 0.16, depth: 0.86 },
  { x: 0.74, y: -0.16, z: -0.65, r: 0.13, depth: 0.8 },
]

function hash01(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function mariaNoise(x: number, y: number, z: number): number {
  const n1 = Math.sin(x * 2.5 + y * 1.8) * Math.cos(z * 2.2 - x * 1.5)
  const n2 = Math.sin(y * 4.4 - z * 3.1) * Math.cos(x * 3.9 + y * 2.3)
  const n3 = Math.sin((x + z) * 7.1 - y * 5.3) * 0.5
  return n1 * 0.58 + n2 * 0.28 + n3 * 0.14
}

interface SpherePoint {
  x: number
  y: number
  z: number
  nx: number
  ny: number
  nz: number
  albedo: number
}

const points: SpherePoint[] = []

function buildSpherePoints() {
  if (points.length > 0) return
  const mobileViewport = window.matchMedia('(max-width: 767px)').matches
  const count = mobileViewport ? 5000 : (window.devicePixelRatio < 1.25 ? 8000 : 14000)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const jitterY = (hash01(i) - 0.5) * 0.008
    const jitterA = (hash01(i + 17.3) - 0.5) * 0.025
    const y = Math.max(-1, Math.min(1, 1 - (i / (count - 1)) * 2 + jitterY))
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * i + jitterA
    const x = Math.cos(theta) * radiusAtY
    const z = Math.sin(theta) * radiusAtY

    // Lunar highland & basalt maria geography across all 360 degrees
    const coarse = mariaNoise(x * 1.25, y * 1.25, z * 1.25)
    const fine = mariaNoise(x * 3.8 + 1.7, y * 3.8 - 0.9, z * 3.8 + 0.4)
    let albedo = 0.92 + 0.22 * coarse + 0.09 * fine

    for (const m of mariaBasins) {
      const dx = x - m.x
      const dy = y - m.y
      const dz = z - m.z
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
      const warpedR = m.r * (1 + coarse * 0.24 + fine * 0.1)
      if (d < warpedR) {
        const edge = 1 - d / warpedR
        albedo -= m.depth * Math.pow(edge, 0.7)
      }
    }

    // Tangential micro-normal relief for cratered lunar terminator
    let nx = x + fine * 0.08
    let ny = y - fine * 0.07
    let nz = z + coarse * 0.06

    for (const c of craters) {
      const dx = x - c.x
      const dy = y - c.y
      const dz = z - c.z
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
      if (d < c.r) {
        const t = d / c.r
        const invD = d > 0.0001 ? 1 / d : 0
        if (t > 0.72) {
          albedo += 0.44 * c.depth * (1 - (t - 0.72) / 0.28 * 0.45)
          nx += dx * invD * 0.28 * c.depth
          ny += dy * invD * 0.28 * c.depth
          nz += dz * invD * 0.28 * c.depth
        } else {
          // Central peak for large craters + concave crater bowl relief
          if (c.r >= 0.14 && t < 0.18) {
            const peak = (1 - t / 0.18) * 0.34 * c.depth
            albedo += peak
          } else {
            const floorBias = dx * -0.5 + dy * -0.4
            albedo -= (1 - t / 0.72) * (0.58 * c.depth - floorBias * 0.32)
          }
          nx -= dx * invD * 0.38 * c.depth
          ny -= dy * invD * 0.38 * c.depth
          nz -= dz * invD * 0.38 * c.depth
        }
      } else if (c.rays && d < c.r * 2.9) {
        // Radial ejecta rays around young impact craters
        const angle = Math.atan2(dy + dz * 0.35, dx - dz * 0.25)
        const spoke = Math.pow(Math.abs(Math.sin(angle * 5.5 + c.x * 11)), 6)
        const radialFade = 1 - (d - c.r) / (c.r * 1.9)
        albedo += spoke * radialFade * 0.36
      }
    }

    const nLen = Math.hypot(nx, ny, nz) || 1
    points.push({
      x,
      y,
      z,
      nx: nx / nLen,
      ny: ny / nLen,
      nz: nz / nLen,
      albedo: Math.max(0.12, Math.min(1.0, albedo)),
    })
  }
}

function draw() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = cachedCtx || (cachedCtx = canvas.getContext('2d'))
  if (!ctx) return

  const w = canvas.width
  const h = canvas.height
  ctx.clearRect(0, 0, w, h)

  const cx = w * 0.5
  const cy = h * 0.482
  const R = h * 0.314

  const cosY = Math.cos(yaw)
  const sinY = Math.sin(yaw)
  const effectivePitch = pitch + perturb.pitchOffset
  const cosP = Math.cos(effectivePitch)
  const sinP = Math.sin(effectivePitch)

  const lx = -0.58
  const ly = -0.46
  const lz = 0.67

  const ringSteps = 340
  const rx = R * 1.48 * perturb.ringRadiusScale
  const ry = R * 0.34 * perturb.ringRadiusScale
  const tilt = -0.32 + perturb.ringTiltOffset
  const cosT = Math.cos(tilt)
  const sinT = Math.sin(tilt)

  const satAngle = (yaw * 0.65 + 0.35) % (Math.PI * 2)
  const spx = Math.cos(satAngle) * rx
  const spy = Math.sin(satAngle) * ry
  const ssx = cx + spx * cosT - spy * sinT
  const ssy = cy + R * 0.04 + spx * sinT + spy * cosT

  const drawRingHalf = (front: boolean) => {
    const primaryPath = new Path2D()
    const outerPath = new Path2D()
    for (let i = 0; i < ringSteps; i++) {
      const a = (i / ringSteps) * Math.PI * 2
      const cosA = Math.cos(a)
      const sinA = Math.sin(a)
      const px = cosA * rx
      const py = sinA * ry
      const isFront = py > 0
      if (isFront !== front) continue

      const sx = cx + px * cosT - py * sinT
      const sy = cy + R * 0.04 + px * sinT + py * cosT
      const dotR = front ? 0.92 + sinA * 0.42 : 0.72
      primaryPath.moveTo(sx + dotR, sy)
      primaryPath.arc(sx, sy, dotR, 0, Math.PI * 2)

      // Outer companion dust ringlet at 1.07x radius (staggered every 2nd step)
      if (i % 2 === 0) {
        const opx = px * 1.072
        const opy = py * 1.072
        const osx = cx + opx * cosT - opy * sinT
        const osy = cy + R * 0.04 + opx * sinT + opy * cosT
        const oDotR = front ? 0.62 : 0.48
        outerPath.moveTo(osx + oDotR, osy)
        outerPath.arc(osx, osy, oDotR, 0, Math.PI * 2)
      }
    }

    ctx.fillStyle = front ? 'rgba(168, 214, 255, 0.74)' : 'rgba(155, 206, 255, 0.24)'
    ctx.fill(primaryPath)
    ctx.fillStyle = front ? 'rgba(155, 206, 255, 0.34)' : 'rgba(155, 206, 255, 0.11)'
    ctx.fill(outerPath)
  }

  const drawSatellite = () => {
    ctx.save()
    ctx.fillStyle = '#eaf6ff'
    ctx.shadowColor = '#78beff'
    ctx.shadowBlur = 10
    ctx.beginPath()
    ctx.arc(ssx, ssy, 2.9, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  // 1. Back ring arc and back-side satellite render before Moon sphere mask
  drawRingHalf(false)
  if (spy <= 0) drawSatellite()

  // 2. Opaque lunar globe silhouette occludes rear ring & rear satellite
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R * 0.996, 0, Math.PI * 2)
  ctx.fillStyle = '#06080d'
  ctx.fill()
  ctx.restore()

  // 3. Lunar surface points with relief-perturbed terminator & maria contrast
  const dotPaths = Array.from({ length: BUCKET_COUNT }, () => new Path2D())
  const populatedBuckets = new Uint8Array(BUCKET_COUNT)

  for (let i = 0; i < points.length; i++) {
    const p = points[i]
    const x1 = p.x * cosY - p.z * sinY
    const z1 = p.x * sinY + p.z * cosY
    const y2 = p.y * cosP - z1 * sinP
    const z2 = p.y * sinP + z1 * cosP

    if (z2 <= -0.02) continue

    const nx1 = p.nx * cosY - p.nz * sinY
    const nz1 = p.nx * sinY + p.nz * cosY
    const ny2 = p.ny * cosP - nz1 * sinP
    const nz2 = p.ny * sinP + nz1 * cosP

    const ndotl = Math.max(0, nx1 * lx + ny2 * ly + nz2 * lz)
    const omz = Math.max(0, 1 - z2)
    const rim = omz * omz * 0.24
    const lit = ndotl > 0 ? Math.pow(ndotl, 0.72) * 1.24 + 0.025 : 0.025
    const intensity = Math.min(1, lit * p.albedo + rim * (ndotl + 0.22))

    if (intensity < 0.045) continue

    const sx = cx + x1 * R
    const sy = cy + y2 * R
    const size = 0.48 + intensity * 0.76
    const bucket = Math.min(BUCKET_COUNT - 1, (intensity * BUCKET_COUNT) | 0)
    const path = dotPaths[bucket]
    path.moveTo(sx + size, sy)
    path.arc(sx, sy, size, 0, Math.PI * 2)
    populatedBuckets[bucket] = 1
  }

  for (let bucket = 0; bucket < BUCKET_COUNT; bucket++) {
    if (!populatedBuckets[bucket]) continue
    ctx.fillStyle = BUCKET_STYLES[bucket]
    ctx.fill(dotPaths[bucket])
  }

  // 4. Front ring arc and front-side satellite overlay
  drawRingHalf(true)
  if (spy > 0) drawSatellite()
}

function tick(now = performance.now()) {
  if (!motionAllowed || !isInViewport || !isDocumentVisible) {
    rafId = 0
    return
  }
  const idleDrift = !dragging.value && Math.abs(velYaw) < 0.0025
  if (!idleDrift || now - lastDrawTime >= 32) {
    if (!dragging.value) {
      const stepScale = lastDrawTime ? Math.min(2.5, (now - lastDrawTime) / 16.67) : 1
      yaw += velYaw * stepScale
      velYaw += (0.0011 - velYaw) * 0.04 * stepScale
    }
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

function onPointerDown(e: PointerEvent) {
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
  buildSpherePoints()
  draw()
  isDocumentVisible = !document.hidden
  motionAllowed = !prefersReducedMotion()
  const el = moonRef.value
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
  updateAnimation()
  if (motionAllowed) {
    const { gsap } = getGsap()
    const canvas = canvasRef.value
    if (el && canvas) {
      const ctx = gsap.context(() => {
        // Entrance bloom
        gsap.fromTo(
          canvas,
          { autoAlpha: 0, scale: 0.94 },
          { autoAlpha: 1, scale: 1, duration: 1.15, ease: 'power3.out', clearProps: 'transform,opacity,visibility' },
        )

        // Subtle orbital nutation & ring breathing perturbations
        gsap.to(perturb, {
          pitchOffset: 0.045,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
        gsap.to(perturb, {
          ringTiltOffset: 0.04,
          ringRadiusScale: 1.022,
          duration: 7.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })

        // Pointer-driven micro-parallax perturbation on the moon canvas
        const moveX = gsap.quickTo(canvas, 'x', { duration: 0.9, ease: 'power3.out' })
        const moveY = gsap.quickTo(canvas, 'y', { duration: 0.9, ease: 'power3.out' })
        const tiltCanvas = gsap.quickTo(canvas, 'rotation', { duration: 1.1, ease: 'power3.out' })

        const onHeroPointerMove = (e: PointerEvent) => {
          if (dragging.value) return
          const nx = (e.clientX / window.innerWidth - 0.5) * 2
          const ny = (e.clientY / window.innerHeight - 0.5) * 2
          moveX(nx * 10)
          moveY(ny * 8)
          tiltCanvas(nx * 1.1)
        }
        const onHeroPointerLeave = () => {
          moveX(0)
          moveY(0)
          tiltCanvas(0)
        }
        window.addEventListener('pointermove', onHeroPointerMove, { passive: true })
        document.addEventListener('mouseleave', onHeroPointerLeave)
        removePointerListeners = () => {
          window.removeEventListener('pointermove', onHeroPointerMove)
          document.removeEventListener('mouseleave', onHeroPointerLeave)
        }
      }, el)
      revertGsap = () => ctx.revert()
    }
  }
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (visibilityObserver) visibilityObserver.disconnect()
  document.removeEventListener('visibilitychange', onVisibilityChange)
  if (revertGsap) revertGsap()
  if (removePointerListeners) removePointerListeners()
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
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
  filter: drop-shadow(0 0 2.2px rgb(96 170 255 / 0.36));
  position: absolute;
  top: -13.18%;
  left: -8.574%;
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
