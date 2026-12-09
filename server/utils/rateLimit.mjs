/**
 * Extract the client IP from trusted proxy headers or the socket address.
 * Prefers `x-real-ip` (set by Traefik/reverse proxies) and falls back to the
 * rightmost `x-forwarded-for` entry (appended by the edge proxy) to resist
 * client-side leftmost `x-forwarded-for` spoofing.
 *
 * @param {Record<string, string | string[] | undefined>} headers
 * @param {string | undefined} remoteAddress
 * @returns {string}
 */
export function getClientIp(headers, remoteAddress) {
  const realIp = headers?.['x-real-ip']
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim()
  }

  const forwarded = headers?.['x-forwarded-for']
  const rawForwarded = Array.isArray(forwarded) ? forwarded[forwarded.length - 1] : forwarded
  if (typeof rawForwarded === 'string' && rawForwarded.trim()) {
    const parts = rawForwarded.split(',').map((part) => part.trim()).filter(Boolean)
    if (parts.length > 0) {
      return parts[parts.length - 1]
    }
  }

  return remoteAddress?.trim() || 'unknown'
}

/**
 * Create a bounded in-memory sliding-window rate limiter.
 *
 * @param {{ windowMs?: number, maxRequests?: number, maxEntries?: number }} [options]
 */
export function createRateLimiter(options = {}) {
  const windowMs = options.windowMs ?? 60_000
  const maxRequests = options.maxRequests ?? 10
  const maxEntries = options.maxEntries ?? 5_000
  /** @type {Map<string, number[]>} */
  const buckets = new Map()

  function pruneExpired(cutoff) {
    for (const [key, timestamps] of buckets) {
      const active = timestamps.filter((ts) => ts > cutoff)
      if (active.length === 0) {
        buckets.delete(key)
      } else {
        buckets.set(key, active)
      }
    }
  }

  /**
   * @param {string} key
   * @param {number} [now]
   * @returns {{ allowed: boolean, remaining: number, retryAfterSec: number }}
   */
  function check(key, now = Date.now()) {
    const cutoff = now - windowMs
    const existing = buckets.get(key)
    const active = existing ? existing.filter((ts) => ts > cutoff) : []

    if (active.length >= maxRequests) {
      buckets.set(key, active)
      const oldest = active[0]
      const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
      return { allowed: false, remaining: 0, retryAfterSec }
    }

    if (!existing && buckets.size >= maxEntries) {
      pruneExpired(cutoff)
      if (buckets.size >= maxEntries) {
        const oldestKey = buckets.keys().next().value
        if (oldestKey !== undefined) buckets.delete(oldestKey)
      }
    }

    active.push(now)
    buckets.set(key, active)
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - active.length),
      retryAfterSec: 0,
    }
  }

  return { check }
}
