/**
 * 3D Lunar Orbiter Satellite (inspired by NASA LRO / Chandrayaan-3).
 * Builds a faceted 3D spacecraft mesh (gold Kapton MLI bus, twin articulated
 * photovoltaic solar wings, high-gain parabolic dish, and nadir instrument)
 * with directional + specular lighting matching DotMoon's lunar light vector.
 */

// Normalized light direction matching DotMoon's lunar shader (-0.58, -0.46, 0.67)
const LIGHT_LEN = Math.hypot(-0.58, -0.46, 0.67)
const LX = -0.58 / LIGHT_LEN
const LY = -0.46 / LIGHT_LEN
const LZ = 0.67 / LIGHT_LEN

/** @typedef {{ v: [number, number, number][], color: [number, number, number], spec: number, emissive?: number, isWing?: boolean }} FaceDef */

/** @type {FaceDef[]} */
const BASE_FACES = []

function addQuad(a, b, c, d, color, spec = 0.25, emissive = 0, isWing = false) {
  BASE_FACES.push({ v: [a, b, c], color, spec, emissive, isWing })
  BASE_FACES.push({ v: [a, c, d], color, spec, emissive, isWing })
}

function addBox(x0, x1, y0, y1, z0, z1, color, spec = 0.25, emissive = 0, isWing = false) {
  // +Z front
  addQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], color, spec, emissive, isWing)
  // -Z back
  addQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], color, spec, emissive, isWing)
  // +X right
  addQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], color, spec, emissive, isWing)
  // -X left
  addQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], color, spec, emissive, isWing)
  // +Y top
  addQuad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], color, spec, emissive, isWing)
  // -Y bottom
  addQuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], color, spec, emissive, isWing)
}

// 1. Gold Kapton MLI thermal-blanketed spacecraft bus
const GOLD_KAPTON = [214, 162, 58]
const DARK_FRAME = [58, 70, 88]
const SILVER_ALLOY = [208, 224, 240]
const SOLAR_CELL = [24, 62, 122]
const SOLAR_GRID = [74, 134, 204]
const BEACON_BLUE = [132, 206, 255]

// Main bus body
addBox(-0.85, 0.85, -0.68, 0.68, -0.78, 0.78, GOLD_KAPTON, 0.48)
// Structural top/bottom collar rings
addBox(-0.92, 0.92, 0.68, 0.82, -0.84, 0.84, DARK_FRAME, 0.35)
addBox(-0.92, 0.92, -0.82, -0.68, -0.84, 0.84, DARK_FRAME, 0.35)

// 2. Nadir instrument pod (facing -Z toward Moon center in local coords) + phosphor telemetry beacon
addBox(-0.34, 0.34, -0.34, 0.34, -1.16, -0.78, DARK_FRAME, 0.4)
addBox(-0.18, 0.18, -0.18, 0.18, -1.24, -1.16, BEACON_BLUE, 0.2, 0.85)

// 3. High-gain parabolic dish on +Y deck (8-segment faceted dish)
const dishSegs = 8
const dishR = 0.72
const dishBaseY = 0.84
const dishRimY = 1.16
const dishZ = 0.12
// Feed mast
addBox(-0.07, 0.07, dishBaseY, dishRimY + 0.24, dishZ - 0.07, dishZ + 0.07, SILVER_ALLOY, 0.5)
for (let i = 0; i < dishSegs; i++) {
  const a0 = (i / dishSegs) * Math.PI * 2
  const a1 = ((i + 1) / dishSegs) * Math.PI * 2
  const x0 = Math.cos(a0) * dishR
  const z0 = dishZ + Math.sin(a0) * dishR
  const x1 = Math.cos(a1) * dishR
  const z1 = dishZ + Math.sin(a1) * dishR
  // Inner reflective dish face
  BASE_FACES.push({
    v: [[0, dishBaseY + 0.04, dishZ], [x0, dishRimY, z0], [x1, dishRimY, z1]],
    color: SILVER_ALLOY,
    spec: 0.65,
    emissive: 0,
    isWing: false,
  })
  // Outer dish backing
  BASE_FACES.push({
    v: [[0, dishBaseY, dishZ], [x1, dishRimY - 0.02, z1], [x0, dishRimY - 0.02, z0]],
    color: DARK_FRAME,
    spec: 0.25,
    emissive: 0,
    isWing: false,
  })
}

// 4. Twin articulated solar array wings along -X and +X
for (const side of [-1, 1]) {
  const xIn = side * 0.92
  const xBoomEnd = side * 1.32
  const xOut = side * 3.85
  const xMin = Math.min(xIn, xBoomEnd)
  const xMax = Math.max(xIn, xBoomEnd)
  // Deployment boom strut
  addBox(xMin, xMax, -0.08, 0.08, -0.08, 0.08, SILVER_ALLOY, 0.45, 0, true)

  // Two sub-panels per wing for crisp photovoltaic cell segmentation
  const p1Min = side > 0 ? 1.32 : -2.54
  const p1Max = side > 0 ? 2.54 : -1.32
  const p2Min = side > 0 ? 2.62 : -3.86
  const p2Max = side > 0 ? 3.86 : -2.62

  addBox(p1Min, p1Max, -0.62, 0.62, -0.035, 0.035, SOLAR_CELL, 0.72, 0, true)
  addBox(p2Min, p2Max, -0.62, 0.62, -0.035, 0.035, SOLAR_CELL, 0.72, 0, true)

  // Center metallic spine bar along wing
  const wMin = side > 0 ? 1.30 : -3.88
  const wMax = side > 0 ? 3.88 : -1.30
  addBox(wMin, wMax, -0.045, 0.045, -0.055, 0.055, SOLAR_GRID, 0.5, 0.08, true)
}

export const SATELLITE_TRIANGLE_COUNT = BASE_FACES.length

/**
 * Project the 3D lunar orbiter at its current orbital position and attitude.
 * Writes `triCount * 18` floats (`x, y, r, g, b, a` * 3 vertices) into `outBuffer`
 * sorted back-to-front by transformed depth so it renders cleanly without a depth buffer.
 *
 * @param {number} screenX
 * @param {number} screenY
 * @param {number} pxScale
 * @param {number} satAngle
 * @param {number} rx
 * @param {number} ry
 * @param {number} cosT
 * @param {number} sinT
 * @param {Float32Array} outBuffer
 * @returns {number} Number of triangles written
 */
export function projectSatelliteTriangles(
  screenX,
  screenY,
  pxScale,
  satAngle,
  rx,
  ry,
  cosT,
  sinT,
  outBuffer,
) {
  const sinA = Math.sin(satAngle)
  const cosA = Math.cos(satAngle)

  // Depth-based perspective scale & atmospheric dimming behind the Moon
  const depthFactor = 0.96 + sinA * 0.14
  const size = 4.55 * pxScale * depthFactor
  const alpha = sinA > 0 ? 1.0 : 0.78

  // Orbit inclination (~77 deg from face-on) + spacecraft nadir-pointing yaw
  const incl = Math.acos(Math.min(1, Math.max(0, ry / Math.max(1, rx))))
  const cosI = Math.cos(incl)
  const sinI = Math.sin(incl)

  // Local spacecraft yaw keeps -Z nadir toward Moon center; slight wing cant catches sunlight
  const yaw = -satAngle + Math.PI * 0.5
  const cosY = Math.cos(yaw)
  const sinY = Math.sin(yaw)

  const wingPitch = 0.42 + Math.sin(satAngle) * 0.18
  const cosW = Math.cos(wingPitch)
  const sinW = Math.sin(wingPitch)

  /** @type {{ z: number, pts: number[], r: number, g: number, b: number, a: number }[]} */
  const projected = []

  const transformVertex = (vx, vy, vz, isWing) => {
    // 1. Optional solar-wing articulation around X axis
    let wy = vy
    let wz = vz
    if (isWing) {
      wy = vy * cosW - vz * sinW
      wz = vy * sinW + vz * cosW
    }

    // 2. Yaw in orbital plane (around local Y)
    const x1 = vx * cosY - wz * sinY
    const z1 = vx * sinY + wz * cosY
    const y1 = wy

    // 3. Tilt by orbital plane inclination (around X)
    const y2 = y1 * cosI - z1 * sinI
    const z2 = y1 * sinI + z1 * cosI
    const x2 = x1

    // 4. Match 2D ring tilt (around Z)
    const x3 = x2 * cosT - y2 * sinT
    const y3 = x2 * sinT + y2 * cosT
    return [x3, y3, z2]
  }

  for (let i = 0; i < BASE_FACES.length; i++) {
    const f = BASE_FACES[i]
    const p0 = transformVertex(f.v[0][0], f.v[0][1], f.v[0][2], f.isWing)
    const p1 = transformVertex(f.v[1][0], f.v[1][1], f.v[1][2], f.isWing)
    const p2 = transformVertex(f.v[2][0], f.v[2][1], f.v[2][2], f.isWing)

    // Face normal in view space
    const ux = p1[0] - p0[0]
    const uy = p1[1] - p0[1]
    const uz = p1[2] - p0[2]
    const wx = p2[0] - p0[0]
    const wy = p2[1] - p0[1]
    const wz = p2[2] - p0[2]

    let nx = uy * wz - uz * wy
    let ny = uz * wx - ux * wz
    let nz = ux * wy - uy * wx
    const nLen = Math.hypot(nx, ny, nz) || 1
    nx /= nLen
    ny /= nLen
    nz /= nLen

    // Back-face cull in view space (+Z faces camera)
    if (nz <= 0) continue

    // Directional + half-vector specular lighting matching the Moon's sun angle
    const ndotl = Math.max(0, nx * LX + ny * LY + nz * LZ)
    const hx = LX
    const hy = LY
    const hz = LZ + 1.0
    const hLen = Math.hypot(hx, hy, hz) || 1
    const ndoth = Math.max(0, (nx * hx + ny * hy + nz * hz) / hLen)
    const specular = Math.pow(ndoth, 18) * f.spec

    // Subtle phosphor rim glow from lunar bounce light
    const rim = (1 - nz) * 0.16
    const shade = 0.24 + ndotl * 0.86 + (f.emissive || 0)

    const r = Math.min(1, (f.color[0] / 255) * shade + specular * 0.85 + rim * 0.45)
    const g = Math.min(1, (f.color[1] / 255) * shade + specular * 0.92 + rim * 0.72)
    const b = Math.min(1, (f.color[2] / 255) * shade + specular * 1.0 + rim * 1.0)

    const avgZ = (p0[2] + p1[2] + p2[2]) / 3
    projected.push({
      z: avgZ,
      pts: [
        screenX + p0[0] * size,
        screenY + p0[1] * size,
        screenX + p1[0] * size,
        screenY + p1[1] * size,
        screenX + p2[0] * size,
        screenY + p2[1] * size,
      ],
      r,
      g,
      b,
      a: alpha,
    })
  }

  // Painter's sort back-to-front
  projected.sort((a, b) => a.z - b.z)

  let offset = 0
  for (let i = 0; i < projected.length; i++) {
    const tri = projected[i]
    for (let v = 0; v < 3; v++) {
      outBuffer[offset++] = tri.pts[v * 2]
      outBuffer[offset++] = tri.pts[v * 2 + 1]
      outBuffer[offset++] = tri.r
      outBuffer[offset++] = tri.g
      outBuffer[offset++] = tri.b
      outBuffer[offset++] = tri.a
    }
  }

  return projected.length
}
