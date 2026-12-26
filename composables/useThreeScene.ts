import { nextTick, onBeforeUnmount, onMounted, ref, toValue, watch, type MaybeRefOrGetter, type Ref } from 'vue'
import type * as THREE_NS from 'three'
import { prefersReducedMotion } from '~/utils/motion'

export type Three = typeof THREE_NS

export interface SceneLabel {
  text: string
  position: [number, number, number]
  tone?: 'success' | 'strong'
}

export interface SceneSetup {
  /** World-space half extents the camera must keep in frame. */
  fit: { x: number; y: number }
  /** Camera elevation in radians. */
  elevation?: number
  /** Advances the animation; `t` is elapsed seconds. */
  update: (t: number) => void
}

export interface SceneContext {
  THREE: Three
  group: THREE_NS.Group
  colors: { phosphor: THREE_NS.Color; secondary: THREE_NS.Color; success: THREE_NS.Color; dim: THREE_NS.Color }
}

/**
 * Shared lifecycle for the case study visualizers: lazy-loads three, pauses while
 * off screen or in a hidden tab, renders a single still frame for reduced motion,
 * and releases every GPU resource on unmount.
 */
export function useThreeScene(
  host: Ref<HTMLElement | null>,
  labelLayer: Ref<HTMLElement | null>,
  labels: MaybeRefOrGetter<SceneLabel[]>,
  build: (ctx: SceneContext) => SceneSetup,
) {
  const failed = ref(false)
  let dispose = () => {}
  let disposed = false

  onMounted(async () => {
    try {
      const THREE = await import('three')
      const el = host.value
      if (disposed || !el) return

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6))
      renderer.domElement.setAttribute('aria-hidden', 'true')
      el.prepend(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
      const group = new THREE.Group()
      scene.add(group)

      const css = getComputedStyle(document.documentElement)
      const color = (name: string, fallback: string) =>
        new THREE.Color(css.getPropertyValue(name).trim() || fallback)
      const setup = build({
        THREE,
        group,
        colors: {
          phosphor: color('--color-accent', '#78beff'),
          secondary: color('--color-accent-secondary', '#4696ff'),
          success: color('--color-status-success', '#4ade80'),
          dim: new THREE.Color('#2b3a4d'),
        },
      })

      const still = prefersReducedMotion()
      const elevation = setup.elevation ?? 0.28
      const vector = new THREE.Vector3()
      const pointer = { x: 0, y: 0 }
      const eased = { x: 0, y: 0 }
      let width = 0
      let height = 0
      let distance = 10
      let raf = 0
      let visible = true
      let elapsed = 0
      let last = 0

      const draw = () => {
        eased.x += (pointer.x - eased.x) * 0.06
        eased.y += (pointer.y - eased.y) * 0.06
        const yaw = still ? 0 : Math.sin(elapsed * 0.22) * 0.09 + eased.x * 0.22
        const pitch = elevation + (still ? 0 : eased.y * 0.12)
        camera.position.set(
          Math.sin(yaw) * Math.cos(pitch) * distance,
          Math.sin(pitch) * distance,
          Math.cos(yaw) * Math.cos(pitch) * distance,
        )
        camera.lookAt(0, 0, 0)
        camera.updateMatrixWorld()
        setup.update(still ? 1.4 : elapsed)
        renderer.render(scene, camera)

        const nodes = labelLayer.value?.children
        if (!nodes) return
        toValue(labels).forEach((label, i) => {
          const node = nodes[i] as HTMLElement | undefined
          if (!node) return
          vector.set(...label.position).project(camera)
          const halfW = node.offsetWidth / 2
          const halfH = node.offsetHeight / 2
          const x = Math.min(width - halfW - 6, Math.max(halfW + 6, ((vector.x + 1) / 2) * width))
          const y = Math.min(height - halfH - 6, Math.max(halfH + 6, ((1 - vector.y) / 2) * height))
          node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
          node.style.opacity = '1'
        })
      }

      const frame = (now: number) => {
        elapsed += last ? Math.min((now - last) / 1000, 0.05) : 0
        last = now
        draw()
        raf = requestAnimationFrame(frame)
      }
      const stop = () => {
        cancelAnimationFrame(raf)
        raf = 0
        last = 0
      }
      const sync = () => {
        if (still) return
        if (visible && !document.hidden) {
          if (!raf) raf = requestAnimationFrame(frame)
        } else stop()
      }

      const resize = () => {
        width = el.clientWidth
        height = el.clientHeight
        if (!width || !height) return
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
        distance = Math.max(setup.fit.y / tan, setup.fit.x / (tan * camera.aspect))
        draw()
      }

      const onPointer = (e: PointerEvent) => {
        if (still || e.pointerType === 'touch') return
        const rect = el.getBoundingClientRect()
        pointer.x = (e.clientX - rect.left) / rect.width - 0.5
        pointer.y = (e.clientY - rect.top) / rect.height - 0.5
      }
      const onLeave = () => {
        pointer.x = 0
        pointer.y = 0
      }

      const stopWatch = watch(
        () => toValue(labels),
        () => {
          void nextTick(() => {
            if (!disposed && width && height) draw()
          })
        },
        { deep: true },
      )

      const resizer = new ResizeObserver(resize)
      resizer.observe(el)
      const watcher = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        sync()
      })
      watcher.observe(el)
      el.addEventListener('pointermove', onPointer, { passive: true })
      el.addEventListener('pointerleave', onLeave, { passive: true })
      document.addEventListener('visibilitychange', sync)
      resize()
      sync()

      dispose = () => {
        stopWatch()
        stop()
        resizer.disconnect()
        watcher.disconnect()
        el.removeEventListener('pointermove', onPointer)
        el.removeEventListener('pointerleave', onLeave)
        document.removeEventListener('visibilitychange', sync)
        scene.traverse((obj) => {
          const mesh = obj as THREE_NS.Mesh
          mesh.geometry?.dispose()
          const material = mesh.material
          if (Array.isArray(material)) material.forEach((m) => m.dispose())
          else material?.dispose()
        })
        renderer.dispose()
        renderer.forceContextLoss()
        renderer.domElement.remove()
      }
    } catch (error) {
      console.warn('3D preview unavailable', error)
      failed.value = true
    }
  })

  onBeforeUnmount(() => {
    disposed = true
    dispose()
  })

  return { failed }
}
