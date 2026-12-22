// Deterministic lunar surface sampled as a point cloud on the unit sphere.
// Each point carries an albedo in [0, 1]: maria and crater floors are darker,
// crater rims and ejecta are brighter. Rendering decides dot size from it.

export const MOON_LIGHT = Object.freeze({ x: -0.82, y: -0.2, z: 0.54 })

const GOLDEN_ANGLE = 2.399963229728653

export function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

const MARIA = [
  { x: -0.26, y: -0.32, z: 0.91, r: 0.44, depth: 0.5 },
  { x: 0.24, y: -0.34, z: 0.91, r: 0.32, depth: 0.48 },
  { x: 0.48, y: -0.08, z: 0.87, r: 0.34, depth: 0.5 },
  { x: -0.58, y: 0.04, z: 0.81, r: 0.5, depth: 0.46 },
  { x: 0.42, y: 0.26, z: 0.87, r: 0.26, depth: 0.44 },
  { x: -0.34, y: 0.36, z: 0.87, r: 0.25, depth: 0.42 },
  { x: -0.94, y: 0.16, z: -0.29, r: 0.3, depth: 0.46 },
  { x: -0.18, y: 0.46, z: -0.87, r: 0.5, depth: 0.44 },
]

function normalize(v) {
  const l = Math.hypot(v.x, v.y, v.z) || 1
  return { x: v.x / l, y: v.y / l, z: v.z / l }
}

function buildCraters() {
  const craters = []
  for (let i = 0; i < 56; i += 1) {
    const cy = 1 - ((i + 0.5) / 56) * 2
    const rad = Math.sqrt(Math.max(0, 1 - cy * cy))
    const ang = i * GOLDEN_ANGLE + hash01(i + 91.2) * 0.6
    const c = normalize({ x: Math.cos(ang) * rad, y: cy, z: Math.sin(ang) * rad })
    craters.push({ ...c, r: 0.05 + hash01(i + 7.7) ** 2 * 0.16 })
  }
  return craters
}

const CRATERS = buildCraters()

function surfaceAlbedo(x, y, z) {
  let a = 0.86 + (hash01(Math.floor((x + 2) * 41) * 3.1 + Math.floor((y + 2) * 37) * 7.7 + Math.floor((z + 2) * 29)) - 0.5) * 0.14

  for (const m of MARIA) {
    const d = Math.hypot(x - m.x, y - m.y, z - m.z)
    a -= m.depth * (1 - smoothstep(m.r * 0.55, m.r * 1.3, d))
  }

  for (const c of CRATERS) {
    const d = Math.hypot(x - c.x, y - c.y, z - c.z)
    if (d > c.r * 1.7) continue
    const u = d / c.r
    if (u < 0.82) a -= 0.3 * (1 - u / 0.82)
    else if (u < 1.2) a += 0.22 * (1 - Math.abs(u - 1) / 0.2)
    else a += 0.06 * (1 - (u - 1.2) / 0.5)
  }

  return Math.min(1, Math.max(0.06, a))
}

/** Returns Float32Array, stride 4: x, y, z, albedo. Points are uniformly spread (Fibonacci sphere). */
export function buildMoonField(count) {
  const n = Math.max(64, Math.floor(count))
  const out = new Float32Array(n * 4)
  for (let i = 0; i < n; i += 1) {
    const y = 1 - ((i + 0.5) / n) * 2
    const rad = Math.sqrt(Math.max(0, 1 - y * y))
    const ang = i * GOLDEN_ANGLE
    const x = Math.cos(ang) * rad
    const z = Math.sin(ang) * rad
    const o = i * 4
    out[o] = x
    out[o + 1] = y
    out[o + 2] = z
    out[o + 3] = surfaceAlbedo(x, y, z)
  }
  return out
}

/** Number of surface samples for a moon of the given on-screen radius (CSS px). */
export function moonPointCount(radiusPx) {
  return Math.round(Math.min(15000, Math.max(3500, (radiusPx * radiusPx) / 18)))
}

/** Lambert term from the left light, softened so the terminator fades into sparse dots. */
export function lightAmount(nx, ny, nz) {
  const d = nx * MOON_LIGHT.x + ny * MOON_LIGHT.y + nz * MOON_LIGHT.z
  return d <= 0 ? 0 : Math.pow(d, 0.85)
}

/** Dot radius factor in [0, 1] from light and albedo; 0 means the dot is skipped. */
export function dotIntensity(light, albedo) {
  return Math.min(1, light * (0.25 + albedo * 0.85))
}

/** Concave horizon: 1 above the dark dome, falling to 0 inside it. */
export function horizonFade(px, py, cx, cy, rx, ry) {
  const dx = (px - cx) / rx
  const dy = (py - cy) / ry
  const d = Math.sqrt(dx * dx + dy * dy)
  return smoothstep(0.82, 1.08, d)
}
