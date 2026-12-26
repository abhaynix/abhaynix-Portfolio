<template>
  <div ref="host" class="hp" role="img" :aria-label="label">
    <div v-if="fallback" class="hp-fallback" aria-hidden="true">
      <svg class="hp-svg" viewBox="0 0 24 30" preserveAspectRatio="xMidYMid meet">
        <circle
          v-for="dot in fallbackDots"
          :key="dot.key"
          :cx="dot.cx"
          :cy="dot.cy"
          :r="dot.r"
          :fill="dot.fill"
          :opacity="dot.opacity"
        />
      </svg>
      <span class="hp-fallback-pill">
        {{ locale === 'fr' ? 'Rendu matriciel 2D' : '2D matrix fallback' }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { samplePortraitHalftone } from '~/utils/dossier.mjs'
import { createStage } from '~/utils/threeStage'

defineProps<{ label: string; locale?: Locale }>()

const host = ref<HTMLElement | null>(null)
const fallback = ref(false)
let dispose = () => {}

const COLS = 96
const ROWS = 118
const W = 3.4
const H = 4.2

const fallbackDots = computed(() => {
  if (!fallback.value) return []
  const dots: Array<{ key: string; cx: number; cy: number; r: number; fill: string; opacity: string }> = []
  const cols = 24
  const rows = 30
  for (let row = 0; row < rows; row++) {
    const ny = (row + 0.5) / rows
    for (let col = 0; col < cols; col++) {
      const nx = (col + 0.5) / cols
      const lum = samplePortraitHalftone(nx, ny)
      if (lum < 0.08) continue
      dots.push({
        key: `${row}-${col}`,
        cx: col + 0.5,
        cy: row + 0.5,
        r: Number((0.12 + lum * 0.34).toFixed(3)),
        fill: lum > 0.6 ? 'var(--color-text-primary)' : 'var(--color-accent)',
        opacity: (0.16 + lum * 0.84).toFixed(2),
      })
    }
  }
  return dots
})

onMounted(() => {
  if (!host.value) return
  dispose = createStage(host.value, ({ THREE, scene, camera, dpr }) => {
    const pos: number[] = []
    const lum: number[] = []
    for (let row = 0; row < ROWS; row++) {
      const ny = (row + 0.5) / ROWS
      for (let col = 0; col < COLS; col++) {
        const nx = (col + 0.5) / COLS
        const l = samplePortraitHalftone(nx, ny)
        pos.push((nx - 0.5) * W, (0.5 - ny) * H, l * 0.55)
        lum.push(l)
      }
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geo.setAttribute('lum', new THREE.Float32BufferAttribute(lum, 1))
    const uniforms = { uScale: { value: 1 } }
    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute float lum; uniform float uScale; varying float vLum;
        void main() {
          vLum = lum;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = uScale * (0.25 + lum * 0.85);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying float vLum;
        void main() {
          if (length(gl_PointCoord - 0.5) > 0.5) discard;
          vec3 c = mix(vec3(0.275, 0.588, 1.0), vec3(0.85, 0.94, 1.0), smoothstep(0.45, 0.82, vLum));
          gl_FragColor = vec4(c, 0.1 + vLum * 0.9);
        }`,
    })
    const portrait = new THREE.Points(geo, material)
    scene.add(portrait)

    return {
      frame: ({ pointer }) => {
        portrait.rotation.y = pointer.x * 0.22
        portrait.rotation.x = pointer.y * 0.12
      },
      resize: (_w, h) => {
        // Point size in device pixels: one grid cell at the current height.
        const visibleH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360)
        uniforms.uScale.value = ((h * dpr * (H / visibleH)) / ROWS) * 1.05
      },
    }
  }, {
    fov: 32,
    z: 7.8,
    onFallback: () => {
      fallback.value = true
    },
  })
})

onBeforeUnmount(() => dispose())
</script>

<style scoped>
.hp { position: absolute; inset: 0; }
.hp-fallback {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: 12px;
}
.hp-svg {
  width: 100%;
  height: 100%;
  display: block;
}
.hp-fallback-pill {
  position: absolute;
  bottom: 8px;
  right: 8px;
  padding: 2px 8px;
  border: var(--hairline);
  border-radius: 999px;
  background: var(--color-bg-glass);
  color: var(--color-text-muted);
  font: 10px/1.5 var(--font-geist-mono);
}
</style>
