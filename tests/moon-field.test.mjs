import assert from 'node:assert/strict'
import test from 'node:test'
import { buildMoonField, dotIntensity, horizonFade, lightAmount, moonPointCount } from '../utils/moonField.mjs'

test('moon field points lie on the unit sphere with albedo in range', () => {
  const f = buildMoonField(2000)
  for (let i = 0; i < 2000; i += 1) {
    assert.ok(Math.abs(Math.hypot(f[i * 4], f[i * 4 + 1], f[i * 4 + 2]) - 1) < 1e-4)
    assert.ok(f[i * 4 + 3] >= 0.05 && f[i * 4 + 3] <= 1)
  }
})

test('surface is deterministic and has both maria and bright highlands', () => {
  const a = buildMoonField(3000)
  const b = buildMoonField(3000)
  assert.deepEqual(Array.from(a.slice(0, 200)), Array.from(b.slice(0, 200)))
  const albedos = Array.from({ length: 3000 }, (_, i) => a[i * 4 + 3])
  assert.ok(Math.min(...albedos) < 0.45)
  assert.ok(Math.max(...albedos) > 0.9)
})

test('left-facing normals are lit, right-facing are dark', () => {
  assert.ok(lightAmount(-0.9, 0, 0.3) > 0.6)
  assert.equal(lightAmount(0.9, 0, 0.3), 0)
  assert.ok(dotIntensity(1, 1) > dotIntensity(0.3, 1))
  assert.ok(dotIntensity(1, 0.1) < dotIntensity(1, 1))
})

test('horizon fade is opaque outside the dark dome and clear at its centre', () => {
  assert.equal(horizonFade(0, 0, 0, 500, 100, 100), 1)
  assert.equal(horizonFade(0, 500, 0, 500, 100, 100), 0)
})

test('point count scales with radius within bounds', () => {
  assert.equal(moonPointCount(10), 3500)
  assert.equal(moonPointCount(2000), 15000)
})
