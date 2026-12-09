import assert from 'node:assert/strict'
import test from 'node:test'
import { createRateLimiter, getClientIp } from '../server/utils/rateLimit.mjs'

test('getClientIp prefers x-real-ip, uses rightmost x-forwarded-for, and falls back to socket', () => {
  assert.equal(getClientIp({ 'x-real-ip': '203.0.113.5', 'x-forwarded-for': '198.51.100.1' }, '127.0.0.1'), '203.0.113.5')
  assert.equal(getClientIp({ 'x-forwarded-for': '198.51.100.1, 203.0.113.9' }, '127.0.0.1'), '203.0.113.9')
  assert.equal(getClientIp({}, '10.0.0.4'), '10.0.0.4')
  assert.equal(getClientIp({}, undefined), 'unknown')
})

test('createRateLimiter enforces sliding window per key and recovers after windowMs', () => {
  const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 3, maxEntries: 100 })

  assert.deepEqual(limiter.check('1.2.3.4', 1_000), { allowed: true, remaining: 2, retryAfterSec: 0 })
  assert.deepEqual(limiter.check('1.2.3.4', 2_000), { allowed: true, remaining: 1, retryAfterSec: 0 })
  assert.deepEqual(limiter.check('1.2.3.4', 3_000), { allowed: true, remaining: 0, retryAfterSec: 0 })

  const blocked = limiter.check('1.2.3.4', 4_000)
  assert.equal(blocked.allowed, false)
  assert.equal(blocked.remaining, 0)
  assert.equal(blocked.retryAfterSec, 57)

  // Different IP is unaffected
  assert.equal(limiter.check('5.6.7.8', 4_000).allowed, true)

  // Oldest request at t=1_000 expires at t=61_001
  assert.equal(limiter.check('1.2.3.4', 61_001).allowed, true)
})

test('createRateLimiter bounds stored entries at maxEntries', () => {
  const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 2, maxEntries: 2 })

  assert.equal(limiter.check('ip-1', 1_000).allowed, true)
  assert.equal(limiter.check('ip-2', 2_000).allowed, true)
  assert.equal(limiter.check('ip-3', 3_000).allowed, true)

  // ip-1 was evicted when ip-3 was inserted, so ip-1 starts fresh
  assert.equal(limiter.check('ip-1', 4_000).remaining, 1)
})
