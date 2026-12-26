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
  ? 'Réseau 3D illustratif : des fermes voisines reliées à Kopargaon par des trajets partagés.'
  : 'Illustrative 3D network: nearby farms connected to Kopargaon by shared routes.')

const labels = computed<SceneLabel[]>(() => [{ text: 'Kopargaon', position: [0, 0.85, 0], tone: 'strong' }])

function build(ctx: SceneContext) {
  const { THREE, colors } = ctx
  const kit = sceneKit(ctx)
  const hub = kit.node([0, 0, 0], new THREE.IcosahedronGeometry(0.46, 1), colors.phosphor)

  const farms: [number, number][] = [[-3, -0.9], [-2.1, 1.7], [-0.4, -2.1], [2.4, -1.6], [3.1, 0.7], [0.9, 2]]
  const routes = farms.map(([x, z], i) => {
    const color = i % 2 ? colors.phosphor : colors.success
    kit.node([x, 0, z], new THREE.OctahedronGeometry(0.17), color)
    const route = kit.curve([[x, 0, z], [x * 0.62 + z * 0.12, 0.12, z * 0.62 - x * 0.1], [x * 0.28, 0.22, z * 0.3], [0, 0, 0]])
    return { route, line: kit.path(route, color, 0.4), color }
  })
  const movePhosphor = kit.packets(routes.filter((r) => r.color === colors.phosphor).map((r) => r.route), colors.phosphor, 2, 0.2, 0.16)
  const moveSuccess = kit.packets(routes.filter((r) => r.color === colors.success).map((r) => r.route), colors.success, 2, 0.17, 0.16)

  const grid = new THREE.GridHelper(9, 18, colors.dim, colors.dim)
  grid.position.y = -0.3
  const gridMaterial = grid.material as InstanceType<typeof THREE.LineBasicMaterial>
  gridMaterial.transparent = true
  gridMaterial.opacity = 0.28
  ctx.group.add(grid)

  return {
    fit: { x: 3.5, y: 2.1 },
    elevation: 1.15,
    update(t: number) {
      movePhosphor(t)
      moveSuccess(t)
      hub.rotation.y = t * 0.4
      hub.scale.setScalar(1 + Math.sin(t * 2) * 0.05)
      routes.forEach(({ line }, i) => {
        (line.material as InstanceType<typeof THREE.LineBasicMaterial>).opacity = 0.38 + Math.sin(t * 1.8 + i) * 0.2
      })
    },
  }
}
</script>
