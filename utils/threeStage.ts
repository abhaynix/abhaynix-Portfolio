import type * as THREE_NS from 'three'

export interface StageFrame {
  time: number
  pointer: { x: number; y: number }
}

export interface StageContext {
  THREE: typeof THREE_NS
  scene: THREE_NS.Scene
  camera: THREE_NS.PerspectiveCamera
  dpr: number
}

export interface StageHandlers {
  frame?: (f: StageFrame) => void
  resize?: (width: number, height: number) => void
}

/**
 * One small runner for every WebGL surface: lazy three.js import, DPR cap,
 * resize, pause when off-screen or hidden, a single static frame for reduced
 * motion, and full GPU disposal. Returns a cleanup function.
 */
export function createStage(
  host: HTMLElement,
  setup: (ctx: StageContext) => StageHandlers,
  options: { fov?: number; z?: number } = {},
): () => void {
  let disposed = false
  let teardown = () => {}

  void (async () => {
    const THREE = await import('three')
    if (disposed) return

    let renderer: THREE_NS.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      return // No WebGL: the CSS placeholder stays visible.
    }

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(dpr)
    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(options.fov ?? 40, 1, 0.1, 100)
    camera.position.z = options.z ?? 6
    const handlers = setup({ THREE, scene, camera, dpr })

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    let raf = 0
    let lost = false
    let visible = true
    let elapsed = 0
    let last = 0

    const draw = () => {
      handlers.frame?.({ time: elapsed, pointer })
      renderer.render(scene, camera)
    }
    const loop = (now: number) => {
      elapsed += Math.min(0.05, last ? (now - last) / 1000 : 0)
      last = now
      pointer.x += (target.x - pointer.x) * 0.05
      pointer.y += (target.y - pointer.y) * 0.05
      draw()
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      last = 0
    }
    const sync = () => {
      if (!still && !lost && visible && !document.hidden) {
        if (!raf) raf = requestAnimationFrame(loop)
      } else stop()
    }
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      handlers.resize?.(w, h)
      draw()
    }
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1
      target.y = (e.clientY / window.innerHeight) * 2 - 1
    }

    // A lost context pauses the loop. three.js rebuilds its state on restore.
    const onLost = (e: Event) => {
      e.preventDefault()
      lost = true
      canvas.style.visibility = 'hidden'
      sync()
    }
    const onRestored = () => {
      lost = false
      canvas.style.visibility = ''
      resize()
      sync()
    }
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(host)
    document.addEventListener('visibilitychange', sync)
    if (!still) window.addEventListener('pointermove', onPointer, { passive: true })
    resize()
    sync()

    teardown = () => {
      stop()
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pointermove', onPointer)
      scene.traverse((obj) => {
        const mesh = obj as THREE_NS.Mesh
        mesh.geometry?.dispose()
        const mat = mesh.material
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
        else mat?.dispose()
      })
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  })()

  return () => {
    disposed = true
    teardown()
  }
}
