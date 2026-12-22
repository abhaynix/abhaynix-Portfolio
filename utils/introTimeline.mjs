export const INTRO_TIMING = Object.freeze({
  grid: 21,
  fillMs: 1500,
  holdMs: 140,
  fadeMs: 260,
  revealStartMs: 120,
  revealStaggerMs: 80,
  revealDurationMs: 620,
  scrambleOffsetMs: 200,
  cachedFadeMs: 160,
})

export const INTRO_STORAGE_KEY = 'lunar-intro-seen'

export const REVEAL_SELECTORS = Object.freeze([
  '.nh-stars',
  '.nh-name',
  '.nh-role',
  '.nh-intro',
  '.nh-actions',
  '.nh-availability',
  '.nh-showcase',
])

export const SCRAMBLE_SELECTOR_SET = new Set([
  '.nh-name',
  '.nh-role',
  '.nh-intro',
  '.nh-actions',
  '.nh-availability',
])

export function clamp01(value) {
  return Math.min(Math.max(value, 0), 1)
}

export function easeOutCubic(t) {
  const x = clamp01(t)
  return 1 - Math.pow(1 - x, 3)
}

function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

/**
 * Cells of an n x n grid that sit inside the inscribed circle, each with the
 * progress at which it lights up (top rows first) and a colour flag.
 */
export function buildFillCells(n = INTRO_TIMING.grid) {
  const cells = []
  const c = (n - 1) / 2
  const spread = 0.22
  for (let row = 0; row < n; row += 1) {
    for (let col = 0; col < n; col += 1) {
      if (Math.hypot(col - c, row - c) > n / 2 - 0.35) continue
      const jitter = hash01(row * 57 + col * 13 + 3)
      const at = (row / (n - 1)) * (1 - spread) + jitter * spread
      cells.push({ row, col, at, icy: hash01(row * 31 + col * 7 + 11) > 0.45 })
    }
  }
  return cells
}

export function litCount(cells, progress) {
  const p = clamp01(progress)
  let k = 0
  for (const cell of cells) if (cell.at <= p) k += 1
  return k
}

export function buildScrambleSchedule(baseOffset = INTRO_TIMING.scrambleOffsetMs, stagger = INTRO_TIMING.revealStaggerMs) {
  return REVEAL_SELECTORS.flatMap((selector, idx) => (
    SCRAMBLE_SELECTOR_SET.has(selector) ? [[selector, baseOffset + idx * stagger]] : []
  ))
}
