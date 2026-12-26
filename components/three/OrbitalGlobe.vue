<template>
  <div ref="host" class="og" aria-hidden="true">
    <div v-if="fallback" class="og-fallback">
      <span class="og-ring" />
      <span class="og-core" />
      <span class="og-marker" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { LAND_DOTS } from '~/utils/globeLand'
import { createStage } from '~/utils/threeStage'

const host = ref<HTMLElement | null>(null)
const fallback = ref(false)
let dispose = () => {}

onMounted(() => {
  if (!host.value) return
  dispose = createStage(host.value, ({ THREE, scene, camera }) => {
    const R = 2
    const globe = new THREE.Group()
    const world = new THREE.Group()
    world.add(globe)
    scene.add(world)

    const points = (positions: number[], color: string, size: number, opacity: number) => {
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
      return new THREE.Points(geo, new THREE.PointsMaterial({ color, size, opacity, transparent: true, depthWrite: false }))
    }
    const toXyz = (lat: number, lon: number, r: number) => {
      const la = (lat * Math.PI) / 180
      const lo = (lon * Math.PI) / 180
      return [r * Math.cos(la) * Math.sin(lo), r * Math.sin(la), r * Math.cos(la) * Math.cos(lo)]
    }

    const land: number[] = []
    for (let i = 0; i < LAND_DOTS.length; i += 2) land.push(...toXyz(LAND_DOTS[i] / 10, LAND_DOTS[i + 1] / 10, R))
    globe.add(points(land, '#78beff', 0.022, 0.85))

    // Faint ocean halftone, evenly spread on a Fibonacci sphere.
    const sea: number[] = []
    const N = 2200
    for (let i = 0; i < N; i++) {
      const y = 1 - (2 * (i + 0.5)) / N
      const r = Math.sqrt(1 - y * y)
      const a = i * Math.PI * (3 - Math.sqrt(5))
      sea.push(Math.cos(a) * r * R, y * R, Math.sin(a) * r * R)
    }
    globe.add(points(sea, '#c8cdd4', 0.012, 0.22))

    // Dark core hides the far side so the continents read clearly.
    globe.add(new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.985, 48, 32),
      new THREE.MeshBasicMaterial({ color: '#0b0b0b', transparent: true, opacity: 0.88 }),
    ))

    // Pune marker.
    globe.add(points(toXyz(18.52, 73.86, R * 1.01), '#fafafa', 0.09, 1))

    const ring: number[] = []
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2
      ring.push(Math.cos(a) * R * 1.45, 0, Math.sin(a) * R * 1.45)
    }
    const ringGeo = new THREE.BufferGeometry()
    ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(ring, 3))
    const orbit = new THREE.Group()
    orbit.add(new THREE.Line(ringGeo, new THREE.LineBasicMaterial({ color: '#4696ff', transparent: true, opacity: 0.4 })))
    const satellite = points([R * 1.45, 0, 0], '#78beff', 0.08, 1)
    orbit.add(satellite)
    orbit.rotation.set(0.28, 0, -0.14)
    world.add(orbit)

    const start = (-73.86 * Math.PI) / 180 // Pune faces the camera first.
    return {
      frame: ({ time, pointer }) => {
        globe.rotation.y = start + time * 0.05
        satellite.rotation.y = -time * 0.35
        world.rotation.x = 0.22 + pointer.y * 0.08
        world.rotation.y = pointer.x * 0.12
      },
      resize: (w, h) => {
        camera.position.z = w / h < 0.9 ? 10.5 : 7.4
      },
    }
  }, { fov: 40, z: 7.4, onFallback: () => { fallback.value = true } })
})

onBeforeUnmount(() => {
  dispose()
  dispose = () => {}
})
</script>

<style scoped>
.og {
  position: absolute;
  inset: 0;
}

.og-fallback {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}

.og-core {
  width: 168px;
  height: 168px;
  border-radius: 50%;
  border: 1px solid var(--color-phosphor-22);
  background: radial-gradient(circle at 38% 36%, rgb(var(--phosphor) / 0.14), var(--color-surface) 70%);
}

.og-ring {
  position: absolute;
  width: 244px;
  height: 82px;
  border-radius: 50%;
  border: 1px solid var(--color-phosphor-30);
  transform: rotate(-14deg);
}

.og-marker {
  position: absolute;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-star);
  box-shadow: 0 0 12px var(--color-accent);
  transform: translate(22px, -16px);
}
</style>
