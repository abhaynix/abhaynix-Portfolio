import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import {
  buildFillCells,
  buildScrambleSchedule,
  clamp01,
  easeOutCubic,
  INTRO_TIMING,
  litCount,
  REVEAL_SELECTORS,
} from '../utils/introTimeline.mjs'

const home = readFileSync(new URL('../components/HomeView.vue', import.meta.url), 'utf8')
const intro = readFileSync(new URL('../components/LunarIntro.vue', import.meta.url), 'utf8')
const moon = readFileSync(new URL('../components/LunarMoon.vue', import.meta.url), 'utf8')
const app = readFileSync(new URL('../app.vue', import.meta.url), 'utf8')

test('easing helpers clamp and hit boundaries', () => {
  assert.equal(clamp01(-1), 0)
  assert.equal(clamp01(2), 1)
  assert.equal(easeOutCubic(0), 0)
  assert.equal(easeOutCubic(1), 1)
  assert.ok(easeOutCubic(0.5) > 0.5)
})

test('fill cells stay inside the circle and light from the top row downward', () => {
  const cells = buildFillCells(21)
  assert.ok(cells.length > 250 && cells.length < 21 * 21)
  const c = 10
  for (const cell of cells) assert.ok(Math.hypot(cell.col - c, cell.row - c) <= 10.5)
  const topAvg = cells.filter((x) => x.row < 5).reduce((a, x) => a + x.at, 0) / cells.filter((x) => x.row < 5).length
  const bottomAvg = cells.filter((x) => x.row > 15).reduce((a, x) => a + x.at, 0) / cells.filter((x) => x.row > 15).length
  assert.ok(topAvg < bottomAvg)
  assert.equal(litCount(cells, 0) <= 2, true)
  assert.equal(litCount(cells, 1), cells.length)
  assert.ok(cells.some((x) => x.icy) && cells.some((x) => !x.icy))
})

test('scramble schedule follows reveal order and only targets text blocks', () => {
  const schedule = buildScrambleSchedule(200, 80)
  assert.equal(schedule.length, 5)
  assert.deepEqual(schedule[0], ['.nh-name', 200 + REVEAL_SELECTORS.indexOf('.nh-name') * 80])
  assert.ok(INTRO_TIMING.fillMs < 2000)
})

test('opening animation wires session guard, reduced motion and handoff', () => {
  assert.match(app, /lunar-intro-seen/)
  assert.match(app, /prefers-reduced-motion/)
  assert.match(home, /INTRO_STORAGE_KEY/)
  assert.match(home, /prefersReducedMotion/)
  assert.match(home, /LunarIntro/)
  assert.match(intro, /fillRect/)
  assert.match(intro, /prefers-reduced-motion/)
})

test('moon is a Canvas2D dot field with drag, offscreen pause and cleanup', () => {
  assert.match(moon, /IntersectionObserver/)
  assert.match(moon, /devicePixelRatio/)
  assert.match(moon, /setPointerCapture/)
  assert.match(moon, /touch-action: pan-y/)
  assert.match(moon, /drop-shadow\(0 0 4\.9px rgb\(120 190 255 \/ 0\.7\)\) drop-shadow\(0 0 7px rgb\(70 150 255 \/ 0\.54\)\)/)
  assert.match(moon, /cursor: grabbing/)
  assert.match(moon, /onBeforeUnmount/)
  assert.doesNotMatch(moon, /webgl/i)
})
