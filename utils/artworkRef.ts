import type { MosaicArtwork } from '../data/types'

export function parseArtworkDims(ratio?: string): { w: number; h: number } {
  if (!ratio) return { w: 800, h: 500 }
  const parts = ratio.split('/').map((n) => parseFloat(n.trim()))
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    const scale = 800 / parts[0]
    return { w: 800, h: Math.round(parts[1] * scale) }
  }
  return { w: 800, h: 500 }
}

function hashKey(input: string): string {
  let h1 = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    h1 ^= input.charCodeAt(i)
    h1 = Math.imul(h1, 0x01000193)
  }
  let h2 = 0x9e3779b9
  for (let i = input.length - 1; i >= 0; i--) {
    h2 ^= input.charCodeAt(i)
    h2 = Math.imul(h2, 0x85ebca6b)
  }
  return `${(h1 >>> 0).toString(36)}-${(h2 >>> 0).toString(36)}`
}

export function getArtworkFileName(art: MosaicArtwork, ratio?: string): string {
  const key = `${art.variant}|${art.accent}|${art.secondary || ''}|${art.title || ''}|${ratio || ''}`
  return `art-${hashKey(key)}.svg`
}

export function getArtworkPath(art: MosaicArtwork, ratio?: string): string {
  return `/artwork/${getArtworkFileName(art, ratio)}`
}

export function getAvatarFileName(initial: string, light = false): string {
  return `av-${hashKey(`${initial}|${light ? '1' : '0'}`)}.svg`
}

export function getAvatarPath(initial: string, light = false): string {
  return `/artwork/${getAvatarFileName(initial, light)}`
}

export function getTestimonialBgFileName(accent: string, light = false): string {
  return `tbg-${hashKey(`${accent}|${light ? '1' : '0'}`)}.svg`
}

export function getTestimonialBgPath(accent: string, light = false): string {
  return `/artwork/${getTestimonialBgFileName(accent, light)}`
}
