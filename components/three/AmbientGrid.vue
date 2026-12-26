<template>
  <div ref="host" class="ag" />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { prefersReducedMotion } from '~/utils/motion'
import { createStage } from '~/utils/threeStage'

const host = ref<HTMLElement | null>(null)
let dispose = () => {}

onMounted(() => {
  if (!host.value) return
  const still = prefersReducedMotion()
  const css = getComputedStyle(document.documentElement)
  const accent = css.getPropertyValue('--color-accent').trim() || '#78beff'
  const surface = css.getPropertyValue('--color-surface').trim() || '#0b0b0b'
  const moteColor = css.getPropertyValue('--color-halo-dot').trim() || '#c8cdd4'

  dispose = createStage(host.value, ({ THREE, scene, camera }) => {
    camera.position.set(0, 0.6, 6)

    const lines: number[] = []
    for (let x = -14; x <= 14; x += 1) lines.push(x, -1.6, -16, x, -1.6, 4)
    for (let z = -16; z <= 4; z += 1) lines.push(-14, -1.6, z, 14, -1.6, z)
    const gridGeo = new THREE.BufferGeometry()
    gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3))
    const grid = new THREE.LineSegments(gridGeo, new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.14 }))
    scene.add(grid)
    scene.fog = new THREE.Fog(surface, 4, 17)

    const dust: number[] = []
    for (let i = 0; i < 260; i++) {
      // Deterministic scatter, so every visit looks the same.
      const f = (n: number) => (Math.sin(i * n) * 43758.5453) % 1
      dust.push(f(12.9898) * 9, f(78.233) * 3.2 + 0.4, f(39.425) * 5 - 2)
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dust, 3))
    const motes = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: moteColor, size: 0.022, transparent: true, opacity: 0.55 }))
    scene.add(motes)

    return {
      frame: ({ time, pointer }) => {
        if (still) {
          grid.position.z = 0
          motes.position.y = 0
          motes.rotation.y = 0
          camera.position.x = 0
          return
        }
        grid.position.z = (time * 0.18) % 1
        motes.position.y = Math.sin(time * 0.25) * 0.12
        motes.rotation.y = Math.sin(time * 0.08) * 0.08
        camera.position.x = pointer.x * 0.25
      },
    }
  }, { fov: 50 })
})

onBeforeUnmount(() => dispose())
</script>

<style scoped>
.ag {
  position: absolute;
  inset: 0;
  pointer-events: none;
  -webkit-mask: radial-gradient(75% 75% at 50% 50%, #000 40%, transparent 100%);
  mask: radial-gradient(75% 75% at 50% 50%, #000 40%, transparent 100%);
}
</style>
