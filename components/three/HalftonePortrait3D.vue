<template>
  <div ref="host" class="hp" role="img" :aria-label="label" />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { samplePortraitHalftone } from '~/utils/dossier.mjs'
import { createStage } from '~/utils/threeStage'

defineProps<{ label: string }>()

const host = ref<HTMLElement | null>(null)
let dispose = () => {}

const COLS = 96
const ROWS = 118
const W = 3.4
const H = 4.2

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
  }, { fov: 32, z: 7.8 })
})

onBeforeUnmount(() => dispose())
</script>

<style scoped>
.hp { position: absolute; inset: 0; }
</style>
