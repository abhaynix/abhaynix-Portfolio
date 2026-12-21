import { prefersReducedMotion } from '~/utils/motion'

export interface TextScrambleConfig {
  charStagger: number
  maxSpread: number
  scramble: number
  jitter: number
  tick: number
  color: string
  glowColor: string
  glowBlur: number
  glowOpacity: number
  monoGlyphs: boolean
  charset: string
}

export const DEFAULT_SCRAMBLE_CONFIG: TextScrambleConfig = {
  charStagger: 8,
  maxSpread: 260,
  scramble: 130,
  jitter: 0.6,
  tick: 81,
  color: '#cfeaff',
  glowColor: '#4696ff',
  glowBlur: 4.5,
  glowOpacity: 0.85,
  monoGlyphs: true,
  charset: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\',
}

interface TrackedNode {
  node: Text
  parent: HTMLElement
  original: string
  originalColor: string
  originalShadow: string
  charStarts: number[]
  charLands: number[]
  glyphs: string[]
  lastTick: number[]
  maxLand: number
  restored: boolean
}

function randomGlyph(charset: string): string {
  return charset[(Math.random() * charset.length) | 0] ?? '#'
}

/**
 * Plays rmoon.me-style phosphor monospace text scramble-decode across matched
 * selector blocks. Safely restores original text nodes on completion or abort.
 */
export function playTextScramble(
  root: HTMLElement | null,
  schedule: ReadonlyArray<readonly [string, number]>,
  config: Partial<TextScrambleConfig> = {},
): () => void {
  if (typeof window === 'undefined' || !root || prefersReducedMotion()) {
    return () => {}
  }

  const cfg: TextScrambleConfig = { ...DEFAULT_SCRAMBLE_CONFIG, ...config }
  const tracked: TrackedNode[] = []
  let maxEnd = 0

  for (const [selector, delayMs] of schedule) {
    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector))
    const blockNodes: TrackedNode[] = []
    let totalVisibleChars = 0

    for (const el of targets) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        const textNode = walker.currentNode as Text
        const raw = textNode.nodeValue ?? ''
        if (!raw.trim()) continue
        const parent = textNode.parentElement
        if (!parent) continue
        const style = getComputedStyle(parent)
        if (style.visibility !== 'visible' || style.display === 'none') continue

        for (let i = 0; i < raw.length; i++) {
          if (!/\s/.test(raw[i])) totalVisibleChars++
        }

        blockNodes.push({
          node: textNode,
          parent,
          original: raw,
          originalColor: parent.style.color,
          originalShadow: parent.style.textShadow,
          charStarts: new Array(raw.length).fill(0),
          charLands: new Array(raw.length).fill(0),
          glyphs: new Array(raw.length).fill(''),
          lastTick: new Array(raw.length).fill(-1),
          maxLand: 0,
          restored: false,
        })
      }
    }

    if (!blockNodes.length) continue
    const perCharStagger = totalVisibleChars > 1
      ? Math.min(cfg.charStagger, cfg.maxSpread / (totalVisibleChars - 1))
      : 0

    let charIndex = 0
    for (const item of blockNodes) {
      let itemMaxLand = 0
      for (let i = 0; i < item.original.length; i++) {
        if (/\s/.test(item.original[i])) {
          item.charStarts[i] = -1
          item.charLands[i] = -1
          continue
        }
        const start = delayMs + charIndex * perCharStagger
        const dur = cfg.scramble * (1 - cfg.jitter / 2 + Math.random() * cfg.jitter)
        const land = start + dur
        item.charStarts[i] = start
        item.charLands[i] = land
        item.glyphs[i] = randomGlyph(cfg.charset)
        if (land > itemMaxLand) itemMaxLand = land
        if (land > maxEnd) maxEnd = land
        charIndex++
      }
      item.maxLand = itemMaxLand
      tracked.push(item)
    }
  }

  if (!tracked.length) return () => {}

  const glowRgb = '70 150 255'
  const glowShadow = `0 0 ${cfg.glowBlur}px rgb(${glowRgb} / ${cfg.glowOpacity}), 0 0 ${cfg.glowBlur * 3}px rgb(${glowRgb} / ${cfg.glowOpacity * 0.5})`
  const startedAt = performance.now()
  let rafId = 0
  let stopped = false

  const restoreNode = (item: TrackedNode) => {
    if (item.restored) return
    item.restored = true
    if (item.node.isConnected) {
      item.node.nodeValue = item.original
    }
    if (item.parent.isConnected) {
      item.parent.style.color = item.originalColor
      item.parent.style.textShadow = item.originalShadow
    }
  }

  const cleanup = () => {
    stopped = true
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
    for (const item of tracked) {
      restoreNode(item)
    }
  }

  const frame = (now: number) => {
    if (stopped) return
    const elapsed = now - startedAt
    const tickBucket = Math.floor(elapsed / cfg.tick)
    let anyActive = false

    for (const item of tracked) {
      if (item.restored || !item.node.isConnected) continue
      if (elapsed >= item.maxLand) {
        restoreNode(item)
        continue
      }

      anyActive = true
      let hasScramblingChar = false
      let out = ''

      for (let i = 0; i < item.original.length; i++) {
        const ch = item.original[i]
        const start = item.charStarts[i]
        const land = item.charLands[i]
        if (start < 0 || elapsed >= land) {
          out += ch
        } else if (elapsed >= start) {
          hasScramblingChar = true
          if (item.lastTick[i] !== tickBucket) {
            item.lastTick[i] = tickBucket
            item.glyphs[i] = randomGlyph(cfg.charset)
          }
          out += item.glyphs[i]
        } else {
          out += ch
        }
      }

      if (hasScramblingChar) {
        item.node.nodeValue = out
        item.parent.style.color = cfg.color
        item.parent.style.textShadow = glowShadow
      }
    }

    if (anyActive && elapsed <= maxEnd + 100) {
      rafId = requestAnimationFrame(frame)
    } else {
      cleanup()
    }
  }

  rafId = requestAnimationFrame(frame)
  return cleanup
}

/**
 * Morphs an element's text from `fromText` to `toText` with a Matrix-style
 * phosphor glyph scramble and left-to-right character decode.
 */
export function morphTextScramble(
  el: HTMLElement | null,
  fromText: string,
  toText: string,
  durationMs = 420,
): () => void {
  if (typeof window === 'undefined' || !el) return () => {}
  if (prefersReducedMotion()) {
    el.textContent = toText
    return () => {}
  }

  const cfg = DEFAULT_SCRAMBLE_CONFIG
  const upperCharset = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
  const lowerCharset = 'abcdefghjkmnpqrstuvwxyz0123456789'
  const glowShadow = `0 0 ${cfg.glowBlur * 1.4}px rgba(70, 150, 255, ${cfg.glowOpacity})`
  const origColor = el.style.color
  const origShadow = el.style.textShadow
  const tickMs = 42

  let rafId = 0
  let cleaned = false
  let lastBucket = -1
  const glyphs: string[] = []
  const startTime = performance.now()

  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    if (rafId) cancelAnimationFrame(rafId)
    el.textContent = toText
    el.style.color = origColor
    el.style.textShadow = origShadow
  }

  const frame = (now: number) => {
    if (cleaned) return
    const elapsed = now - startTime
    const p = Math.min(1, Math.max(0, elapsed / durationMs))
    if (p >= 1) {
      cleanup()
      return
    }

    const currentLen = Math.round(fromText.length + (toText.length - fromText.length) * p)
    const lockedCount = Math.floor(toText.length * p)
    const tickBucket = Math.floor(elapsed / tickMs)
    const refreshGlyphs = tickBucket !== lastBucket
    if (refreshGlyphs) lastBucket = tickBucket

    let out = ''
    for (let i = 0; i < currentLen; i++) {
      if (i < lockedCount) {
        out += toText[i] ?? ''
      } else {
        const refChar = toText[i] ?? fromText[i] ?? ''
        if (refChar === ' ') {
          out += ' '
        } else {
          if (refreshGlyphs || !glyphs[i]) {
            const charset = /[A-Z]/.test(refChar) ? upperCharset : lowerCharset
            glyphs[i] = randomGlyph(charset)
          }
          out += glyphs[i]
        }
      }
    }

    el.textContent = out
    el.style.color = cfg.color
    el.style.textShadow = glowShadow
    rafId = requestAnimationFrame(frame)
  }

  rafId = requestAnimationFrame(frame)
  return cleanup
}
