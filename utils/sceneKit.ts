import type * as THREE_NS from 'three'
import type { SceneContext } from '~/composables/useThreeScene'

type Vec = [number, number, number]

/** Low-poly building blocks shared by the visualizers. */
export function sceneKit({ THREE, group }: SceneContext) {
  /** Glowing wireframe solid with a faint filled core. */
  function node(position: Vec, geometry: THREE_NS.BufferGeometry, color: THREE_NS.Color) {
    const holder = new THREE.Group()
    holder.position.set(...position)
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95 }),
    )
    const core = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.1, depthWrite: false }),
    )
    holder.add(edges, core)
    group.add(holder)
    return holder
  }

  function curve(points: Vec[]) {
    return new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
  }

  function path(line: THREE_NS.Curve<THREE_NS.Vector3>, color: THREE_NS.Color, opacity = 0.35) {
    const mesh = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(line.getPoints(40)),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
    )
    group.add(mesh)
    return mesh
  }

  /** Data packets travelling along curves, drawn as one Points object. */
  function packets(curves: THREE_NS.Curve<THREE_NS.Vector3>[], color: THREE_NS.Color, perCurve = 3, speed = 0.22, size = 0.13) {
    const positions = new Float32Array(curves.length * perCurve * 3)
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const points = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color, size, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
    )
    points.frustumCulled = false
    group.add(points)
    const at = new THREE.Vector3()
    return (t: number) => {
      curves.forEach((line, c) => {
        for (let i = 0; i < perCurve; i++) {
          line.getPoint((t * speed + i / perCurve + c * 0.137) % 1, at)
          at.toArray(positions, (c * perCurve + i) * 3)
        }
      })
      geometry.attributes.position.needsUpdate = true
    }
  }

  return { node, curve, path, packets }
}
