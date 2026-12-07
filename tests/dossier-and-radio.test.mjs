import assert from 'node:assert/strict'
import test from 'node:test'
import {
  findNearestStation,
  formatIndiaTime,
  mhzToDialPercent,
  mhzToTuneKnobDegrees,
  normalizedToKnobDegrees,
  samplePortraitHalftone,
} from '../utils/dossier.mjs'

test('maps FM frequencies cleanly to dial percentages and knob angles', () => {
  assert.equal(mhzToDialPercent(88), 0)
  assert.equal(mhzToDialPercent(98), 50)
  assert.equal(mhzToDialPercent(108), 100)
  assert.equal(mhzToDialPercent(70), 0)
  assert.equal(mhzToDialPercent(120), 100)

  assert.equal(mhzToTuneKnobDegrees(88), -150)
  assert.equal(mhzToTuneKnobDegrees(98), 0)
  assert.equal(mhzToTuneKnobDegrees(108), 150)
})

test('maps normalized volume and tone values to rotary knob degrees', () => {
  assert.equal(normalizedToKnobDegrees(0), -135)
  assert.equal(normalizedToKnobDegrees(0.5), 0)
  assert.equal(normalizedToKnobDegrees(1), 135)
})

test('finds nearest FM station within threshold and returns null in static bands', () => {
  const exact = findNearestStation(92.4)
  assert.ok(exact)
  assert.equal(exact.name, 'PHOSPHOR FM')
  assert.equal(exact.signalStrength, 1)

  const near = findNearestStation(92.7)
  assert.ok(near)
  assert.equal(near.name, 'PHOSPHOR FM')
  assert.ok(near.signalStrength > 0.4 && near.signalStrength < 0.7)

  assert.equal(findNearestStation(94.5), null)
})

test('samples deterministic portrait halftone luminance within valid bounds', () => {
  const bg = samplePortraitHalftone(0.05, 0.05)
  const hair = samplePortraitHalftone(0.5, 0.22)
  const face = samplePortraitHalftone(0.47, 0.48)

  assert.ok(bg > 0.6 && bg <= 1)
  assert.ok(hair >= 0.04 && hair < 0.35)
  assert.ok(face > hair)
})

test('formats IST time string cleanly', () => {
  const formatted = formatIndiaTime(new Date('2026-12-07T12:00:00Z'))
  assert.match(formatted, /5:30\s*PM/i)
})
