import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import {
  buildScrambleSchedule,
  computeIntroFrame,
  computeMoonStartTransform,
  easeInOutCubic,
  INTRO_TIMING,
  REVEAL_SELECTORS,
} from '../utils/introTimeline.mjs'

const home = readFileSync(new URL('../components/HomeView.vue', import.meta.url), 'utf8')
const quote = readFileSync(new URL('../components/SiteLoaderQuote.vue', import.meta.url), 'utf8')
const tokens = readFileSync(new URL('../assets/css/tokens.css', import.meta.url), 'utf8')

test('easeInOutCubic satisfies boundary and midpoint invariants', () => {
  assert.equal(easeInOutCubic(-0.5), 0)
  assert.equal(easeInOutCubic(0), 0)
  assert.equal(easeInOutCubic(0.5), 0.5)
  assert.equal(easeInOutCubic(1), 1)
  assert.equal(easeInOutCubic(2), 1)
})

test('computeMoonStartTransform centers the 100px intro moon in the viewport', () => {
  const result = computeMoonStartTransform(
    { left: 100, top: -10, width: 1283, height: 834.5 },
    1440,
    900,
  )
  assert.ok(Math.abs(result.minScale - 100 / 751) < 1e-6)
  assert.ok(Math.abs(result.originYPercent - (376 / 834.5) * 100) < 1e-6)
  assert.equal(result.dx, 720 - (100 + 1283 / 2))
  assert.ok(Math.abs(result.dy - (450 - (-10 + 376))) < 1e-6)
})

test('computeIntroFrame progresses through draw, hold, zoom+sink, and completion phases', () => {
  const minScale = 100 / 751

  const start = computeIntroFrame(0, minScale)
  assert.equal(start.drawProgress, 0)
  assert.equal(start.zoomProgress, 0)
  assert.ok(Math.abs(start.scale - minScale) < 1e-6)
  assert.equal(start.sink, 0)
  assert.equal(start.done, false)

  const duringHold = computeIntroFrame(INTRO_TIMING.drawMs + 100, minScale)
  assert.equal(duringHold.drawProgress, 1)
  assert.equal(duringHold.zoomProgress, 0)
  assert.equal(duringHold.sink, 0)
  assert.equal(duringHold.done, false)

  const midZoom = computeIntroFrame(
    INTRO_TIMING.drawMs + INTRO_TIMING.holdMs + INTRO_TIMING.zoomMs * 0.75,
    minScale,
  )
  assert.equal(midZoom.drawProgress, 1)
  assert.ok(midZoom.zoomProgress > 0.5 && midZoom.zoomProgress < 1)
  assert.ok(midZoom.scale > minScale && midZoom.scale < 1)
  assert.ok(midZoom.sink > 0 && midZoom.sink < 1)
  assert.equal(midZoom.done, false)

  const end = computeIntroFrame(
    INTRO_TIMING.drawMs + INTRO_TIMING.holdMs + INTRO_TIMING.zoomMs,
    minScale,
  )
  assert.equal(end.done, true)
  assert.equal(end.scale, 1)
  assert.equal(end.sink, 1)
})

test('buildScrambleSchedule aligns scramble targets with staggered hero reveal order', () => {
  const schedule = buildScrambleSchedule(300, 90)
  assert.equal(schedule.length, 7)
  assert.deepEqual(schedule[0], ['.nh-name', 300 + REVEAL_SELECTORS.indexOf('.nh-name') * 90])
  assert.deepEqual(schedule[schedule.length - 1], [
    '.nh-clients',
    300 + REVEAL_SELECTORS.indexOf('.nh-clients') * 90,
  ])
})

test('combined opening animation wires ring loader, session gating, and reduced motion', () => {
  assert.match(quote, /slq-ring-arc/)
  assert.match(quote, /Victor Hugo/)
  assert.match(home, /SiteLoaderQuote/)
  assert.match(home, /portfolio-intro-seen/)
  assert.match(home, /prefersReducedMotion/)
  assert.match(home, /playTextScramble/)
  assert.match(tokens, /@property --nh-moon-sink/)
})
