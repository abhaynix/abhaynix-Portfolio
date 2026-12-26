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
  ? 'Chemin d’une requête : client, Cloudflare/TLS, Traefik, conteneur Docker, puis Express et MongoDB.'
  : 'Request path: client, Cloudflare/TLS, Traefik, Docker container, then Express and MongoDB.')

const names = ['Client', 'Cloudflare/TLS', 'Traefik', 'Docker', 'Express/MongoDB']
const xs = [-4.8, -2.4, 0, 2.4, 4.8]
// Labels alternate above and below so they never collide on narrow screens.
const labels = computed<SceneLabel[]>(() => names.map((text, i) => ({
  text,
  position: [xs[i], i % 2 ? 0.95 : -0.95, 0],
  tone: i === 2 ? 'strong' : undefined,
})))

function build(ctx: SceneContext) {
  const { THREE, colors } = ctx
  const kit = sceneKit(ctx)
  const shapes = [
    new THREE.OctahedronGeometry(0.42),
    new THREE.IcosahedronGeometry(0.45),
    new THREE.TorusGeometry(0.34, 0.12, 6, 12),
    new THREE.BoxGeometry(0.65, 0.65, 0.65),
    new THREE.CylinderGeometry(0.38, 0.38, 0.65, 10),
  ]
  const nodes = shapes.map((g, i) => kit.node([xs[i], 0, 0], g, i ? colors.phosphor : colors.secondary))
  const links = xs.slice(1).map((x, i) => kit.curve([[xs[i] + 0.55, 0, 0], [x - 0.55, 0, 0]]))
  links.forEach((c) => kit.path(c, colors.secondary, 0.5))
  const move = kit.packets(links, colors.phosphor, 2, 0.55, 0.17)

  return {
    fit: { x: 5.8, y: 1.35 },
    elevation: 0.14,
    update(t: number) {
      move(t)
      nodes.forEach((n, i) => {
        n.rotation.y = t * 0.45 + i
        // A pulse runs left to right across the nodes.
        n.scale.setScalar(1 + Math.max(0, Math.sin(t * 2.2 - i * 0.9)) ** 6 * 0.18)
      })
    },
  }
}
</script>
