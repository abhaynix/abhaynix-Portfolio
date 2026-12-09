import assert from 'node:assert/strict'
import test from 'node:test'
import { projectSatelliteTriangles, SATELLITE_TRIANGLE_COUNT } from '../utils/satellite3d.mjs'

test('projectSatelliteTriangles produces finite lit triangles for front and back orbit positions', () => {
  const buf = new Float32Array(SATELLITE_TRIANGLE_COUNT * 18)

  const frontCount = projectSatelliteTriangles(562, 380, 1.2, 1.1, 300, 70, 0.95, -0.31, buf)
  assert.ok(frontCount > 10 && frontCount <= SATELLITE_TRIANGLE_COUNT)
  for (let i = 0; i < frontCount * 18; i++) {
    assert.ok(Number.isFinite(buf[i]), `Expected finite float at index ${i}`)
  }
  // Front-of-orbit alpha is 1.0
  assert.equal(buf[5], 1.0)

  const backCount = projectSatelliteTriangles(562, 380, 1.2, 4.2, 300, 70, 0.95, -0.31, buf)
  assert.ok(backCount > 10 && backCount <= SATELLITE_TRIANGLE_COUNT)
  // Back-of-orbit alpha is dimmed (< 1)
  assert.ok(buf[5] < 1.0)
})
