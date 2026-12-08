import {
  PORTRAIT_COLS,
  PORTRAIT_HALFTONE_B64,
  PORTRAIT_ROWS,
} from './portraitData.mjs'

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

let decodedPortraitGrid = null

function getPortraitGrid() {
  if (decodedPortraitGrid) return decodedPortraitGrid
  if (typeof atob === 'function') {
    const bin = atob(PORTRAIT_HALFTONE_B64)
    const arr = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) {
      arr[i] = bin.charCodeAt(i)
    }
    decodedPortraitGrid = arr
  } else {
    decodedPortraitGrid = Uint8Array.from(Buffer.from(PORTRAIT_HALFTONE_B64, 'base64'))
  }
  return decodedPortraitGrid
}

/**
 * Computes deterministic luminance (0..1) for the stylized halftone dossier portrait
 * at normalized coordinates nx, ny in [0, 1] by bilinearly sampling the pre-processed
 * phosphor portrait field.
 */
export function samplePortraitHalftone(nx, ny) {
  const grid = getPortraitGrid()
  const gx = clamp(nx * PORTRAIT_COLS - 0.5, 0, PORTRAIT_COLS - 1)
  const gy = clamp(ny * PORTRAIT_ROWS - 0.5, 0, PORTRAIT_ROWS - 1)

  const x0 = Math.floor(gx)
  const y0 = Math.floor(gy)
  const x1 = Math.min(PORTRAIT_COLS - 1, x0 + 1)
  const y1 = Math.min(PORTRAIT_ROWS - 1, y0 + 1)
  const tx = gx - x0
  const ty = gy - y0

  const p00 = grid[y0 * PORTRAIT_COLS + x0] / 255
  const p10 = grid[y0 * PORTRAIT_COLS + x1] / 255
  const p01 = grid[y1 * PORTRAIT_COLS + x0] / 255
  const p11 = grid[y1 * PORTRAIT_COLS + x1] / 255

  const top = p00 * (1 - tx) + p10 * tx
  const bottom = p01 * (1 - tx) + p11 * tx
  const lum = top * (1 - ty) + bottom * ty
  return clamp(lum, 0.04, 1)
}
