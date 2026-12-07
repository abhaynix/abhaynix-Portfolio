/**
 * Pure deterministic helpers for the About phosphor dossier and Hardware Radio UI.
 */

export const RADIO_MIN_MHZ = 88
export const RADIO_MAX_MHZ = 108

export const RADIO_STATIONS = [
  { mhz: 89.6, name: 'LO-FI DRIFT', note: 'Pune Late Night' },
  { mhz: 92.4, name: 'PHOSPHOR FM', note: 'Ambient Carrier' },
  { mhz: 96.8, name: 'STATIC WAVE', note: 'Deep Space Telemetry' },
  { mhz: 101.2, name: 'MONO PULSE', note: 'Synth Sub-Harmonic' },
  { mhz: 105.6, name: 'ORBITAL 105', note: 'Night Coding Relay' },
]

/**
 * Clamps a numeric value to [min, max].
 */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

/**
 * Maps an FM frequency (88–108 MHz) to a dial needle percentage (0–100).
 */
export function mhzToDialPercent(mhz) {
  const clamped = clamp(Number(mhz) || RADIO_MIN_MHZ, RADIO_MIN_MHZ, RADIO_MAX_MHZ)
  return ((clamped - RADIO_MIN_MHZ) / (RADIO_MAX_MHZ - RADIO_MIN_MHZ)) * 100
}

/**
 * Maps a normalized value (0..1) to a rotary knob angle in degrees (-135..+135).
 */
export function normalizedToKnobDegrees(norm) {
  const clamped = clamp(Number(norm) || 0, 0, 1)
  return -135 + clamped * 270
}

/**
 * Maps an FM frequency (88–108 MHz) to a tuning knob rotation angle (-150..+150 deg).
 */
export function mhzToTuneKnobDegrees(mhz) {
  const pct = mhzToDialPercent(mhz) / 100
  return -150 + pct * 300
}

/**
 * Finds the nearest named station within `thresholdMhz` (default 0.6 MHz), or null.
 */
export function findNearestStation(mhz, thresholdMhz = 0.6) {
  let closest = null
  let minDiff = Infinity
  for (const station of RADIO_STATIONS) {
    const diff = Math.abs(station.mhz - mhz)
    if (diff <= thresholdMhz && diff < minDiff) {
      minDiff = diff
      closest = {
        ...station,
        signalStrength: Math.max(0.15, Number((1 - diff / thresholdMhz).toFixed(2))),
      }
    }
  }
  return closest
}

/**
 * Formats a Date into IST (Asia/Kolkata) clock string, e.g. "9:42 PM".
 */
export function formatIndiaTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date)
  } catch {
    return 'IST'
  }
}

/**
 * Computes deterministic luminance (0..1) for the stylized halftone dossier portrait
 * at normalized coordinates nx, ny in [0, 1]. Higher values produce denser/brighter
 * phosphor dots in the outer halo and subtle facial sculptural shading.
 */
export function samplePortraitHalftone(nx, ny) {
  // Subtle framing vignette and stippled backdrop field like rmoon.me's phosphor portrait
  const cx = 0.5
  const cy = 0.44
  const dx = (nx - cx) / 0.25
  const dy = (ny - cy) / 0.27
  const headDist = Math.hypot(dx, dy)

  // Shoulders silhouette
  const shDx = (nx - 0.5) / 0.44
  const shDy = (ny - 0.96) / 0.34
  const shoulderDist = Math.hypot(shDx, shDy)

  // Hair cap (dark contrast mass on top of head)
  const hairDx = (nx - 0.5) / 0.27
  const hairDy = (ny - 0.27) / 0.16
  const hairDist = Math.hypot(hairDx, hairDy)

  // Neck bridge
  const inNeck = Math.abs(nx - 0.5) < 0.095 && ny > 0.62 && ny < 0.78

  // Bright stippled background outside silhouette
  let lum = 0.88 - Math.hypot(nx - 0.5, ny - 0.5) * 0.22

  // Shoulders (dark jacket with faint rim lighting)
  if (shoulderDist < 1.0 && ny > 0.66) {
    const rim = Math.max(0, 1 - Math.abs(shoulderDist - 0.92) * 7)
    const lapel = Math.abs(nx - 0.5) < 0.11 && ny > 0.72 && ny < 0.92 ? 0.24 : 0
    lum = 0.14 + rim * 0.42 + lapel
  }

  // Neck shadow
  if (inNeck) {
    lum = 0.26 + (1 - Math.abs(nx - 0.5) / 0.095) * 0.14
  }

  // Head & sculpted facial lighting (key light from upper-left)
  if (headDist < 1.0) {
    const z = Math.sqrt(Math.max(0, 1 - headDist * headDist))
    const keyLight = Math.max(0, -dx * 0.42 - dy * 0.28 + z * 0.84)
    lum = 0.22 + keyLight * 0.62

    // Eyes & brow sockets
    const leftEye = Math.hypot((nx - 0.415) / 0.052, (ny - 0.42) / 0.028)
    const rightEye = Math.hypot((nx - 0.585) / 0.052, (ny - 0.42) / 0.028)
    if (leftEye < 1.0) lum *= 0.25 + leftEye * 0.55
    if (rightEye < 1.0) lum *= 0.25 + rightEye * 0.55

    // Subtle nose bridge highlight & nostril shadow
    const noseBridge = Math.hypot((nx - 0.5) / 0.026, (ny - 0.49) / 0.075)
    if (noseBridge < 1.0) lum = Math.min(0.95, lum + (1 - noseBridge) * 0.22)
    const noseUnder = Math.hypot((nx - 0.5) / 0.042, (ny - 0.555) / 0.02)
    if (noseUnder < 1.0) lum *= 0.45 + noseUnder * 0.45

    // Subtle beard/jawline & mouth shadow
    const mouth = Math.hypot((nx - 0.5) / 0.072, (ny - 0.605) / 0.02)
    if (mouth < 1.0) lum *= 0.34 + mouth * 0.55
    if (ny > 0.57 && headDist > 0.65) lum *= 0.58

    // Glasses subtle phosphor frame glint
    const leftRim = Math.abs(Math.hypot((nx - 0.415) / 0.078, (ny - 0.425) / 0.055) - 1)
    const rightRim = Math.abs(Math.hypot((nx - 0.585) / 0.078, (ny - 0.425) / 0.055) - 1)
    if (leftRim < 0.14 || rightRim < 0.14) lum = Math.min(0.95, lum + 0.18)
  }

  // Hair volume on crown
  if (hairDist < 1.0 && ny < 0.37) {
    const wave = Math.sin(nx * 28 + ny * 12) * 0.04
    lum = 0.08 + Math.max(0, 1 - hairDist) * 0.08 + wave
  }

  // Slight organic halftone texture modulation
  const grain = Math.sin(nx * 131.7 + ny * 217.3) * Math.cos(nx * 89.1 - ny * 157.9) * 0.045
  return clamp(lum + grain, 0.04, 1)
}
