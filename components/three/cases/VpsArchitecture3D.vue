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
  ? 'Schéma 3D : Traefik et Caddy routent le trafic HTTPS vers des conteneurs Docker, avec des certificats Let’s Encrypt et des déploiements GitHub Actions.'
  : '3D diagram: Traefik and Caddy route HTTPS traffic to Docker containers, with Let’s Encrypt certificates and GitHub Actions deployments.')

const labels = computed<SceneLabel[]>(() => [
  { text: 'TRAEFIK / CADDY', position: [-1.2, -0.85, 0], tone: 'strong' },
  { text: fr.value ? 'CONTENEURS' : 'CONTAINERS', position: [1.9, -2.05, 0] },
  { text: 'TLS', position: [-1.2, 2.35, 0], tone: 'success' },
  { text: 'CI/CD', position: [1.9, 2.55, 0] },
  { text: 'HTTPS', position: [-3.3, -0.65, 0] },
])

function build(ctx: SceneContext) {
  const { THREE, colors } = ctx
  const kit = sceneKit(ctx)
  const client = kit.node([-3.3, 0, 0], new THREE.OctahedronGeometry(0.34), colors.secondary)
  const proxy = kit.node([-1.2, 0, 0], new THREE.IcosahedronGeometry(0.58), colors.phosphor)
  const boxes = [1.25, 0, -1.25].map((y, i) =>
    kit.node([1.9, y, i === 1 ? 0.5 : -0.3], new THREE.BoxGeometry(0.75, 0.6, 0.75), colors.phosphor))
  const tls = kit.node([-1.2, 1.7, 0], new THREE.TorusGeometry(0.34, 0.08, 6, 14), colors.success)
  const ci = kit.node([1.9, 2.1, -0.4], new THREE.TetrahedronGeometry(0.36), colors.secondary)

  const inbound = kit.curve([[-3.3, 0, 0], [-2.2, 0.15, 0.2], [-1.2, 0, 0]])
  const routes = boxes.map((b) => kit.curve([[-1.2, 0, 0], [0.4, b.position.y * 0.45, 0.5], b.position.toArray()]))
  const cert = kit.curve([[-1.2, 1.7, 0], [-1.45, 0.85, 0.2], [-1.2, 0, 0]])
  const deploy = kit.curve([[1.9, 2.1, -0.4], [2.7, 1.2, 0], [2.6, 0.2, 0.3], [1.9, 0, 0.5]])
  const traffic = [inbound, ...routes]
  traffic.forEach((c) => kit.path(c, colors.phosphor))
  kit.path(cert, colors.success)
  kit.path(deploy, colors.secondary)
  const moveTraffic = kit.packets(traffic, colors.phosphor, 3, 0.3)
  const moveCert = kit.packets([cert], colors.success, 2, 0.18)
  const moveDeploy = kit.packets([deploy], colors.secondary, 3, 0.2)

  return {
    fit: { x: 3.9, y: 2.85 },
    elevation: 0.2,
    update(t: number) {
      moveTraffic(t)
      moveCert(t)
      moveDeploy(t)
      proxy.rotation.set(t * 0.25, t * 0.35, 0)
      client.rotation.y = t * 0.5
      tls.rotation.y = t * 0.6
      ci.rotation.set(t * 0.4, t * 0.3, 0)
      boxes.forEach((b, i) => { b.rotation.y = Math.sin(t * 0.6 + i) * 0.35 })
    },
  }
}
</script>
