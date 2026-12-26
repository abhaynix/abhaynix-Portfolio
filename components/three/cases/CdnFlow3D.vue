<template>
  <SceneFrame :description="description" :labels="labels" :build="build" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SceneFrame from './SceneFrame.vue'
import type { SceneContext, SceneLabel } from '~/composables/useThreeScene'
import type { Locale } from '~/data/types'
import { sceneKit } from '~/utils/sceneKit'

const props = defineProps<{ locale: Locale }>()
const fr = computed(() => props.locale === 'fr')

const description = computed(() => fr.value
  ? 'Flux 3D : les médias partent de Cloudflare R2, passent par le cache CDN et atteignent les visiteurs.'
  : '3D flow: media assets move from Cloudflare R2 through CDN edge cache nodes to visitors.')

const labels = computed<SceneLabel[]>(() => [
  { text: 'Cloudflare R2', position: [-4.6, -1, 0], tone: 'strong' },
  { text: fr.value ? 'Cache CDN' : 'Edge cache', position: [0.2, -1.35, 0] },
  { text: fr.value ? 'Visiteurs' : 'Visitors', position: [4.7, -1.15, 0] },
])

function build(ctx: SceneContext) {
  const { THREE, colors } = ctx
  const kit = sceneKit(ctx)
  const bucket = kit.node([-4.6, 0, 0], new THREE.CylinderGeometry(0.55, 0.45, 0.85, 10), colors.phosphor)
  const edges = [[-0.3, 0.75, -0.5], [0.2, 0, 0.7], [0.7, -0.7, -0.3]].map((p) =>
    kit.node(p as [number, number, number], new THREE.OctahedronGeometry(0.28), colors.secondary))
  const viewers = [0.65, -0.65].map((y) => kit.node([4.7, y, 0], new THREE.IcosahedronGeometry(0.22), colors.phosphor))

  const fill = edges.map((e) => kit.curve([[-4.6, 0, 0], [-2.4, e.position.y * 1.2, e.position.z * 0.5], e.position.toArray()]))
  const serve = edges.map((e, i) => {
    const to = viewers[i % 2].position
    return kit.curve([e.position.toArray(), [2.7, (e.position.y + to.y) / 2, e.position.z * 0.4], to.toArray()])
  })
  const all = [...fill, ...serve]
  all.forEach((c) => kit.path(c, colors.secondary, 0.22))
  const move = kit.packets(all, colors.phosphor, 9, 0.17, 0.1)

  return {
    fit: { x: 5.5, y: 1.6 },
    elevation: 0.16,
    update(t: number) {
      move(t)
      bucket.rotation.y = t * 0.4
      edges.forEach((e, i) => { e.rotation.y = t * 0.7 + i })
      viewers.forEach((v, i) => { v.rotation.x = t * 0.5 + i })
    },
  }
}
</script>
