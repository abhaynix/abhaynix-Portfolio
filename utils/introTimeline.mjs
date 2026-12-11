export const INTRO_TIMING = Object.freeze({
  moonCenterYRatio: 376 / 834.5,
  moonDiameterRatio: 751 / 1283,
  introMoonPx: 100,
  drawMs: 1400,
  holdMs: 250,
  zoomMs: 1300,
  quoteHideMs: 1450,
  quoteRemoveMs: 2050,
  revealStartMs: 2690,
  revealStaggerMs: 90,
  revealDurationMs: 700,
  scrambleStartMs: 2390,
  scrambleOffsetMs: 300,
  orbitDrawMs: 1100,
})

export const REVEAL_SELECTORS = Object.freeze([
  '.nh-stars',
  '.nh-name',
  '.nh-role',
  '.nh-intro',
  '.nh-actions',
  '.nh-availability',
  '.nh-langs',
  '.nh-clients',
  '.nh-mosaic',
])

export const SCRAMBLE_SELECTOR_SET = new Set([
  '.nh-name',
  '.nh-role',
  '.nh-intro',
  '.nh-actions',
  '.nh-availability',
  '.nh-langs',
  '.nh-clients',
])

export function clamp01(value) {
  return Math.min(Math.max(value, 0), 1)
}

export function easeInOutCubic(t) {
  const x = clamp01(t)
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

export function easeOutCubic(t) {
  const x = clamp01(t)
  return 1 - Math.pow(1 - x, 3)
}

export function computeMoonStartTransform(rect, viewportWidth, viewportHeight) {
  const safeWidth = rect.width > 0 ? rect.width : 1283
  const safeHeight = rect.height > 0 ? rect.height : 834.5
  const dx = viewportWidth / 2 - (rect.left + safeWidth / 2)
  const dy = viewportHeight / 2 - (rect.top + safeHeight * INTRO_TIMING.moonCenterYRatio)
  const rawScale = INTRO_TIMING.introMoonPx / (safeWidth * INTRO_TIMING.moonDiameterRatio)
  const minScale = Math.min(1, Math.max(0.05, rawScale))
  return {
    dx,
    dy,
    minScale,
    originYPercent: INTRO_TIMING.moonCenterYRatio * 100,
  }
}

export function computeIntroFrame(elapsedMs, minScale) {
  const drawProgress = clamp01(elapsedMs / INTRO_TIMING.drawMs)
  const zoomRaw = clamp01((elapsedMs - INTRO_TIMING.drawMs - INTRO_TIMING.holdMs) / INTRO_TIMING.zoomMs)
  const zoomProgress = easeInOutCubic(zoomRaw)
  const done = zoomProgress >= 1
  const scale = done ? 1 : Math.pow(minScale, 1 - zoomProgress)
  const sink = done ? 1 : clamp01(zoomProgress * 2 - 1)
  return {
    drawProgress,
    zoomProgress,
    scale,
    sink,
    done,
  }
}

export function buildScrambleSchedule(baseOffset = INTRO_TIMING.scrambleOffsetMs, stagger = INTRO_TIMING.revealStaggerMs) {
  return REVEAL_SELECTORS.flatMap((selector, idx) => (
    SCRAMBLE_SELECTOR_SET.has(selector) ? [[selector, baseOffset + idx * stagger]] : []
  ))
}
