import type { MosaicArtwork } from '../data/types'
import { parseArtworkDims } from './artworkRef'

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function toDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function truncateText(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text
  return `${text.slice(0, maxChars - 1).trimEnd()}…`
}

function wrapLines(text: string, maxChars: number, maxLines = 3): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length <= maxChars) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
      if (lines.length === maxLines - 1) break
    }
  }
  if (current && lines.length < maxLines) lines.push(current)
  return lines.map((l, idx) => (idx === maxLines - 1 && words.join(' ').length > lines.join(' ').length ? truncateText(l, maxChars) : l))
}

export function buildArtworkSvg(art: MosaicArtwork, ratio?: string): string {
  const { w, h } = parseArtworkDims(ratio)
  const cx = w / 2
  const cy = h / 2
  const accent = art.accent || '#60aaff'
  const sec = art.secondary || '#cfeaff'
  const title = art.title ? esc(truncateText(art.title, 34)) : ''
  const upperTitle = art.title ? esc(truncateText(art.title.toUpperCase(), 30)) : ''

  let body = ''

  switch (art.variant) {
    case 'hero-ui':
      body = `
        <defs>
          <radialGradient id="hu-g" cx="50%" cy="88%" r="70%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.46"/>
            <stop offset="48%" stop-color="${sec}" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#090b10" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="hu-card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#141822"/>
            <stop offset="100%" stop-color="#0d1017"/>
          </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#090b10"/>
        <rect width="${w}" height="${h}" fill="url(#hu-g)"/>
        <!-- Subtle perspective dot grid -->
        <g fill="#cfeaff" fill-opacity="0.14">
          ${Array.from({ length: 12 }, (_, gx) =>
            Array.from({ length: 6 }, (_, gy) =>
              `<circle cx="${w * 0.08 + gx * (w * 0.078)}" cy="${h * 0.1 + gy * (h * 0.16)}" r="1.1"/>`,
            ).join(''),
          ).join('')}
        </g>
        <!-- Crisp browser shell -->
        <rect x="${w * 0.09}" y="${h * 0.11}" width="${w * 0.82}" height="${h * 0.78}" rx="14" fill="url(#hu-card)" stroke="#ffffff" stroke-opacity="0.14"/>
        <line x1="${w * 0.09}" y1="${h * 0.21}" x2="${w * 0.91}" y2="${h * 0.21}" stroke="#ffffff" stroke-opacity="0.08"/>
        <circle cx="${w * 0.125}" cy="${h * 0.16}" r="4.5" fill="#ffffff" fill-opacity="0.22"/>
        <circle cx="${w * 0.148}" cy="${h * 0.16}" r="4.5" fill="#ffffff" fill-opacity="0.14"/>
        <circle cx="${w * 0.171}" cy="${h * 0.16}" r="4.5" fill="#ffffff" fill-opacity="0.14"/>
        <rect x="${w * 0.36}" y="${h * 0.14}" width="${w * 0.28}" height="${h * 0.04}" rx="6" fill="#ffffff" fill-opacity="0.06"/>
        <!-- Hero centerpiece inside viewport -->
        <circle cx="${cx}" cy="${h * 0.39}" r="${Math.min(w, h) * 0.13}" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="${cx}" cy="${h * 0.39}" r="${Math.min(w, h) * 0.085}" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-opacity="0.8" stroke-width="1.5"/>
        <circle cx="${cx}" cy="${h * 0.39}" r="5" fill="#fafafa"/>
        ${title ? `<text x="${cx}" y="${h * 0.61}" text-anchor="middle" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="22" font-weight="600" letter-spacing="-0.4">${title}</text>` : ''}
        <!-- Lower metric strip -->
        <rect x="${w * 0.14}" y="${h * 0.68}" width="${w * 0.22}" height="${h * 0.14}" rx="8" fill="#171d29" stroke="#ffffff" stroke-opacity="0.09"/>
        <rect x="${w * 0.39}" y="${h * 0.68}" width="${w * 0.22}" height="${h * 0.14}" rx="8" fill="${accent}" fill-opacity="0.13" stroke="${accent}" stroke-opacity="0.38"/>
        <rect x="${w * 0.64}" y="${h * 0.68}" width="${w * 0.22}" height="${h * 0.14}" rx="8" fill="#171d29" stroke="#ffffff" stroke-opacity="0.09"/>
        <rect x="${w * 0.17}" y="${h * 0.74}" width="${w * 0.12}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.35"/>
        <rect x="${w * 0.42}" y="${h * 0.74}" width="${w * 0.14}" height="5" rx="2.5" fill="${accent}" fill-opacity="0.8"/>
        <rect x="${w * 0.67}" y="${h * 0.74}" width="${w * 0.11}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.35"/>
      `
      break

    case 'glass-cards':
      body = `
        <defs>
          <radialGradient id="gc-g" cx="76%" cy="72%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#090c12" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#090c12"/>
        <rect width="${w}" height="${h}" fill="url(#gc-g)"/>
        <!-- Left clean typographic card (never overlapped) -->
        <rect x="${w * 0.06}" y="${h * 0.14}" width="${w * 0.54}" height="${h * 0.72}" rx="14" fill="#121722" stroke="#ffffff" stroke-opacity="0.12"/>
        <rect x="${w * 0.1}" y="${h * 0.24}" width="32" height="5" rx="2.5" fill="${accent}"/>
        ${title ? `<text x="${w * 0.1}" y="${h * 0.46}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="22" font-weight="600" letter-spacing="-0.3">${title}</text>` : ''}
        <rect x="${w * 0.1}" y="${h * 0.57}" width="${w * 0.36}" height="6" rx="3" fill="#ffffff" fill-opacity="0.22"/>
        <rect x="${w * 0.1}" y="${h * 0.67}" width="${w * 0.26}" height="6" rx="3" fill="#ffffff" fill-opacity="0.12"/>
        <!-- Right glass security emblem card -->
        <rect x="${w * 0.64}" y="${h * 0.18}" width="${w * 0.3}" height="${h * 0.64}" rx="14" fill="#152136" fill-opacity="0.9" stroke="${accent}" stroke-opacity="0.48"/>
        <circle cx="${w * 0.79}" cy="${cy}" r="${Math.min(w, h) * 0.14}" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.5"/>
        <polygon points="${w * 0.79},${cy - 22} ${w * 0.835},${cy} ${w * 0.79},${cy + 22} ${w * 0.745},${cy}" fill="${accent}" fill-opacity="0.82"/>
      `
      break

    case 'workflow':
    case 'feature-grid':
      body = `
        <defs>
          <radialGradient id="fg-rad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#0b0c10" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b0c10"/>
        <rect width="${w}" height="${h}" fill="url(#fg-rad)"/>
        <g stroke="#ffffff" stroke-opacity="0.05">
          <line x1="0" y1="${h * 0.25}" x2="${w}" y2="${h * 0.25}"/>
          <line x1="0" y1="${h * 0.5}" x2="${w}" y2="${h * 0.5}"/>
          <line x1="0" y1="${h * 0.75}" x2="${w}" y2="${h * 0.75}"/>
          <line x1="${w * 0.25}" y1="0" x2="${w * 0.25}" y2="${h}"/>
          <line x1="${w * 0.5}" y1="0" x2="${w * 0.5}" y2="${h}"/>
          <line x1="${w * 0.75}" y1="0" x2="${w * 0.75}" y2="${h}"/>
        </g>
        <!-- Top header bar (full width so text NEVER clips across columns) -->
        ${upperTitle ? `<text x="${w * 0.08}" y="${h * 0.16}" fill="${accent}" font-family="Geist Mono, monospace" font-size="14" letter-spacing="1.2">${upperTitle}</text>` : ''}
        <!-- Three connected pipeline nodes -->
        <line x1="${w * 0.34}" y1="${h * 0.54}" x2="${w * 0.38}" y2="${h * 0.54}" stroke="${accent}" stroke-opacity="0.6" stroke-width="2"/>
        <line x1="${w * 0.62}" y1="${h * 0.54}" x2="${w * 0.66}" y2="${h * 0.54}" stroke="${accent}" stroke-opacity="0.6" stroke-width="2"/>
        <rect x="${w * 0.08}" y="${h * 0.25}" width="${w * 0.26}" height="${h * 0.58}" rx="12" fill="#12141a" stroke="#ffffff" stroke-opacity="0.11"/>
        <rect x="${w * 0.37}" y="${h * 0.25}" width="${w * 0.26}" height="${h * 0.58}" rx="12" fill="#151b26" stroke="${accent}" stroke-opacity="0.52"/>
        <rect x="${w * 0.66}" y="${h * 0.25}" width="${w * 0.26}" height="${h * 0.58}" rx="12" fill="#12141a" stroke="#ffffff" stroke-opacity="0.11"/>
        <rect x="${w * 0.12}" y="${h * 0.36}" width="${w * 0.14}" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.35"/>
        <rect x="${w * 0.12}" y="${h * 0.48}" width="${w * 0.18}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.14"/>
        <rect x="${w * 0.12}" y="${h * 0.57}" width="${w * 0.15}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.14"/>
        <rect x="${w * 0.42}" y="${h * 0.38}" width="${w * 0.16}" height="${h * 0.26}" rx="9" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-opacity="0.65"/>
        <circle cx="${cx}" cy="${h * 0.51}" r="10" fill="${accent}" fill-opacity="0.85"/>
        <rect x="${w * 0.7}" y="${h * 0.36}" width="${w * 0.14}" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.35"/>
        <rect x="${w * 0.7}" y="${h * 0.48}" width="${w * 0.17}" height="5" rx="2.5" fill="${accent}" fill-opacity="0.38"/>
        <rect x="${w * 0.7}" y="${h * 0.57}" width="${w * 0.12}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.14"/>
      `
      break

    case 'dark-synth':
      // Tactile matte-black Braun / Dieter Rams hardware radio miniature matching rmoon.me
      body = `
        <defs>
          <linearGradient id="rad-body" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#222225"/>
            <stop offset="100%" stop-color="#141416"/>
          </linearGradient>
          <radialGradient id="rad-knob" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#45454a"/>
            <stop offset="100%" stop-color="#1c1c1f"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0c0c0d"/>
        <!-- Radio chassis -->
        <rect x="${w * 0.1}" y="${h * 0.14}" width="${w * 0.8}" height="${h * 0.72}" rx="20" fill="url(#rad-body)" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>
        <!-- Recessed FM glass window -->
        <rect x="${w * 0.14}" y="${h * 0.2}" width="${w * 0.72}" height="${h * 0.21}" rx="8" fill="#07080a" stroke="#ffffff" stroke-opacity="0.09"/>
        ${Array.from({ length: 28 }, (_, i) => {
          const tx = w * 0.18 + i * ((w * 0.64) / 27)
          const tall = i % 3 === 0
          return `<line x1="${tx}" y1="${h * 0.29}" x2="${tx}" y2="${h * (tall ? 0.365 : 0.335)}" stroke="#ffffff" stroke-opacity="${tall ? 0.36 : 0.16}" stroke-width="1.4"/>`
        }).join('')}
        <!-- Glowing FM needle -->
        <line x1="${w * 0.38}" y1="${h * 0.22}" x2="${w * 0.38}" y2="${h * 0.39}" stroke="#e7d39b" stroke-width="2"/>
        <!-- Perforated speaker grille dots -->
        <g fill="#070708">
          ${Array.from({ length: 12 }, (_, col) =>
            Array.from({ length: 7 }, (_, row) =>
              `<circle cx="${w * 0.16 + col * (w * 0.029)}" cy="${h * 0.49 + row * (h * 0.044)}" r="3.4"/>`,
            ).join(''),
          ).join('')}
        </g>
        <!-- Volume & Tone knobs -->
        <circle cx="${w * 0.59}" cy="${h * 0.55}" r="${Math.min(w, h) * 0.068}" fill="url(#rad-knob)" stroke="#050506" stroke-width="3"/>
        <circle cx="${w * 0.59}" cy="${h * 0.73}" r="${Math.min(w, h) * 0.068}" fill="url(#rad-knob)" stroke="#050506" stroke-width="3"/>
        <!-- Large brushed-metal TUNE wheel -->
        <circle cx="${w * 0.76}" cy="${h * 0.63}" r="${Math.min(w, h) * 0.14}" fill="url(#rad-knob)" stroke="#050506" stroke-width="4"/>
        <circle cx="${w * 0.76}" cy="${h * 0.63}" r="${Math.min(w, h) * 0.12}" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1"/>
        <circle cx="${w * 0.79}" cy="${h * 0.57}" r="6" fill="#18181b" stroke="#ffffff" stroke-opacity="0.1"/>
      `
      break

    case 'light-manifesto':
      body = `
        <rect width="${w}" height="${h}" fill="#f5f5f6"/>
        <rect x="0" y="0" width="${w}" height="28" fill="#ededef"/>
        <circle cx="20" cy="14" r="3.5" fill="#d4d4d8"/>
        <circle cx="32" cy="14" r="3.5" fill="#d4d4d8"/>
        <text x="${cx}" y="${h * 0.36}" text-anchor="middle" fill="#18181b" font-family="Public Sans, system-ui, sans-serif" font-size="22" font-weight="600">${title || 'Built for production.'}</text>
        <rect x="${cx - 72}" y="${h * 0.43}" width="144" height="5" rx="2.5" fill="#d4d4d8"/>
        <rect x="${cx - 56}" y="${h * 0.51}" width="52" height="18" rx="9" fill="#18181b"/>
        <rect x="${cx + 4}" y="${h * 0.51}" width="52" height="18" rx="9" fill="#e4e4e7"/>
        <rect x="${w * 0.12}" y="${h * 0.66}" width="${w * 0.23}" height="${h * 0.24}" rx="8" fill="#e4e4e7"/>
        <rect x="${w * 0.385}" y="${h * 0.66}" width="${w * 0.23}" height="${h * 0.24}" rx="8" fill="#ffffff" stroke="#d4d4d8"/>
        <rect x="${w * 0.65}" y="${h * 0.66}" width="${w * 0.23}" height="${h * 0.24}" rx="8" fill="#e4e4e7"/>
      `
      break

    case 'os-desktop':
      body = `
        <rect width="${w}" height="${h}" fill="#e6e7eb"/>
        <rect width="${w}" height="24" fill="#d8dae0"/>
        <rect x="${w * 0.2}" y="${h * 0.2}" width="${w * 0.6}" height="${h * 0.6}" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
        <rect x="${w * 0.2}" y="${h * 0.2}" width="${w * 0.6}" height="24" rx="10" fill="#e2e8f0"/>
        ${title ? `<text x="${cx}" y="${h * 0.53}" text-anchor="middle" fill="#334155" font-family="Geist Mono, monospace" font-size="14">${title}</text>` : ''}
      `
      break

    case 'agent-sheet':
      body = `
        <rect width="${w}" height="${h}" fill="#f6f7f8"/>
        <rect x="${w * 0.12}" y="${h * 0.14}" width="${w * 0.76}" height="${h * 0.72}" rx="12" fill="#ffffff" stroke="#e4e4e7"/>
        <text x="${w * 0.18}" y="${h * 0.28}" fill="#18181b" font-family="Geist Mono, monospace" font-size="15" font-weight="600">${upperTitle || 'SYSTEM ARCHITECTURE'}</text>
        <line x1="${w * 0.18}" y1="${h * 0.35}" x2="${w * 0.82}" y2="${h * 0.35}" stroke="#e4e4e7"/>
        ${[0, 1, 2, 3, 4].map((i) => `<g><rect x="${w * 0.18}" y="${h * 0.42 + i * (h * 0.08)}" width="${w * 0.2}" height="7" rx="3" fill="#27272a" fill-opacity="0.72"/><rect x="${w * 0.44}" y="${h * 0.42 + i * (h * 0.08)}" width="${w * 0.34}" height="7" rx="3" fill="#a1a1aa" fill-opacity="0.55"/></g>`).join('')}
      `
      break

    case 'light-community':
      body = `
        <defs>
          <radialGradient id="lc-g" cx="72%" cy="35%" r="70%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#0d1114" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0d1114"/>
        <rect width="${w}" height="${h}" fill="url(#lc-g)"/>
        <rect x="${w * 0.07}" y="${h * 0.13}" width="${w * 0.86}" height="${h * 0.74}" rx="14" fill="#13181e" stroke="#ffffff" stroke-opacity="0.11"/>
        <!-- Photo gallery 3-frame showcase -->
        <rect x="${w * 0.11}" y="${h * 0.22}" width="${w * 0.36}" height="${h * 0.56}" rx="10" fill="#1b222c" stroke="${accent}" stroke-opacity="0.35"/>
        <rect x="${w * 0.5}" y="${h * 0.22}" width="${w * 0.18}" height="${h * 0.26}" rx="8" fill="#1a2029" stroke="#ffffff" stroke-opacity="0.1"/>
        <rect x="${w * 0.71}" y="${h * 0.22}" width="${w * 0.18}" height="${h * 0.26}" rx="8" fill="#1a2029" stroke="#ffffff" stroke-opacity="0.1"/>
        <rect x="${w * 0.5}" y="${h * 0.52}" width="${w * 0.39}" height="${h * 0.26}" rx="8" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-opacity="0.32"/>
        <text x="${w * 0.14}" y="${h * 0.66}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="22" font-weight="600">${title}</text>
      `
      break

    case 'audio-wave':
      body = `
        <rect width="${w}" height="${h}" fill="#f4f5f4"/>
        ${Array.from({ length: 28 }, (_, i) => {
          const bh = 22 + ((i * 31 + 17) % 108)
          const bx = w * 0.12 + i * ((w * 0.76) / 27)
          const by = h * 0.44 - bh / 2
          return `<rect x="${bx}" y="${by}" width="${w * 0.015}" height="${bh}" rx="3" fill="#18181b" fill-opacity="${i % 3 === 0 ? '0.9' : '0.45'}"/>`
        }).join('')}
        <text x="${cx}" y="${h * 0.78}" text-anchor="middle" fill="#3f3f46" font-family="Geist Mono, monospace" font-size="16" font-weight="500" letter-spacing="1.4">${upperTitle || 'REST API / V1'}</text>
      `
      break

    case 'light-editorial':
      body = `
        <rect width="${w}" height="${h}" fill="#101114"/>
        <rect x="${w * 0.08}" y="${h * 0.12}" width="${w * 0.84}" height="${h * 0.76}" rx="14" fill="#16181e" stroke="#ffffff" stroke-opacity="0.12"/>
        <rect x="${w * 0.13}" y="${h * 0.22}" width="${w * 0.44}" height="${h * 0.56}" rx="10" fill="#1d2028" stroke="#ffffff" stroke-opacity="0.08"/>
        <rect x="${w * 0.61}" y="${h * 0.22}" width="${w * 0.26}" height="${h * 0.26}" rx="10" fill="${accent}" fill-opacity="0.15" stroke="${accent}" stroke-opacity="0.38"/>
        <rect x="${w * 0.61}" y="${h * 0.52}" width="${w * 0.26}" height="${h * 0.26}" rx="10" fill="#12141a" stroke="#ffffff" stroke-opacity="0.08"/>
        ${title ? `<text x="${w * 0.17}" y="${h * 0.42}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="22" font-weight="600">${title}</text>` : ''}
        <rect x="${w * 0.17}" y="${h * 0.52}" width="${w * 0.3}" height="6" rx="3" fill="#ffffff" fill-opacity="0.22"/>
        <rect x="${w * 0.17}" y="${h * 0.61}" width="${w * 0.22}" height="6" rx="3" fill="#ffffff" fill-opacity="0.12"/>
      `
      break

    case 'monochrome-grid':
      body = `
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <rect x="${w * 0.07}" y="${h * 0.09}" width="${w * 0.41}" height="${h * 0.36}" rx="12" fill="#16181e" stroke="#ffffff" stroke-opacity="0.11"/>
        <rect x="${w * 0.52}" y="${h * 0.09}" width="${w * 0.41}" height="${h * 0.36}" rx="12" fill="#f4f5f4"/>
        <rect x="${w * 0.07}" y="${h * 0.5}" width="${w * 0.86}" height="${h * 0.41}" rx="12" fill="#f4f5f4"/>
        ${Array.from({ length: 5 }, (_, i) => {
          const sx = w * 0.11 + i * (w * 0.16)
          return `<rect x="${sx}" y="${h * 0.57}" width="${w * 0.13}" height="${h * 0.27}" rx="8" fill="#18181b" fill-opacity="${(0.14 + i * 0.12).toFixed(2)}"/>`
        }).join('')}
        ${upperTitle ? `<text x="${w * 0.725}" y="${h * 0.29}" text-anchor="middle" fill="#18181b" font-family="Geist Mono, monospace" font-size="16" font-weight="600">${upperTitle}</text>` : ''}
        <circle cx="${w * 0.275}" cy="${h * 0.27}" r="22" fill="none" stroke="${accent}" stroke-opacity="0.65" stroke-width="2"/>
        <circle cx="${w * 0.275}" cy="${h * 0.27}" r="7" fill="${accent}"/>
      `
      break

    case 'command-bar':
      body = `
        <defs>
          <radialGradient id="cb-g" cx="50%" cy="15%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.26"/>
            <stop offset="100%" stop-color="#0d0e11" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <rect width="${w}" height="${h}" fill="url(#cb-g)"/>
        <rect x="${w * 0.1}" y="${h * 0.16}" width="${w * 0.8}" height="${h * 0.68}" rx="16" fill="#13151b" stroke="#ffffff" stroke-opacity="0.14"/>
        <circle cx="${w * 0.165}" cy="${h * 0.3}" r="6.5" fill="${accent}"/>
        <text x="${w * 0.21}" y="${h * 0.318}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="22" font-weight="600">${title || 'Command menu'}</text>
        <line x1="${w * 0.1}" y1="${h * 0.4}" x2="${w * 0.9}" y2="${h * 0.4}" stroke="#ffffff" stroke-opacity="0.08"/>
        <rect x="${w * 0.15}" y="${h * 0.47}" width="${w * 0.7}" height="${h * 0.11}" rx="8" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-opacity="0.35"/>
        <rect x="${w * 0.15}" y="${h * 0.63}" width="${w * 0.7}" height="${h * 0.11}" rx="8" fill="#ffffff" fill-opacity="0.05"/>
      `
      break

    case 'prompt-glow':
    case 'headline-glow':
      body = `
        <defs>
          <radialGradient id="pg-g" cx="50%" cy="74%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.52"/>
            <stop offset="48%" stop-color="${accent}" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="#0a0b10" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0a0b10"/>
        <rect width="${w}" height="${h}" fill="url(#pg-g)"/>
        <rect x="${w * 0.1}" y="${h * 0.15}" width="${w * 0.8}" height="${h * 0.7}" rx="16" fill="#11131b" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.1"/>
        <text x="${cx}" y="${h * 0.38}" text-anchor="middle" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="26" font-weight="600" letter-spacing="-0.5">${title}</text>
        <line x1="${w * 0.18}" y1="${h * 0.51}" x2="${w * 0.82}" y2="${h * 0.51}" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5"/>
        <rect x="${w * 0.22}" y="${h * 0.59}" width="${w * 0.56}" height="${h * 0.14}" rx="10" fill="#161925" stroke="${accent}" stroke-opacity="0.45"/>
        <circle cx="${w * 0.73}" cy="${h * 0.66}" r="12" fill="${accent}"/>
      `
      break

    case 'amber-mark':
      body = `
        <defs>
          <radialGradient id="am-g" cx="50%" cy="50%" r="62%">
            <stop offset="0%" stop-color="#f97316" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#0d0c0b" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="am-sq" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fb923c" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#7c2d12" stop-opacity="0.6"/>
          </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0e0d0c"/>
        <rect width="${w}" height="${h}" fill="url(#am-g)"/>
        <rect x="${cx - 72}" y="${cy - 72}" width="144" height="144" rx="30" fill="#171412" stroke="url(#am-sq)" stroke-width="2.5"/>
        <polygon points="${cx - 22},${cy - 28} ${cx + 30},${cy - 2} ${cx - 12},${cy + 30}" fill="none" stroke="#fdba74" stroke-opacity="0.85" stroke-width="6" stroke-linejoin="round"/>
      `
      break

    case 'icon-tile':
      body = `
        <defs>
          <radialGradient id="it-g" cx="50%" cy="50%" r="62%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#0b0c10" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b0c10"/>
        <rect width="${w}" height="${h}" fill="url(#it-g)"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.28}" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-dasharray="4 6"/>
        <rect x="${cx - 72}" y="${cy - 72}" width="144" height="144" rx="30" fill="#151722" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.5"/>
        <polygon points="${cx},${cy - 36} ${cx + 36},${cy} ${cx},${cy + 36} ${cx - 36},${cy}" fill="${accent}" fill-opacity="0.82"/>
      `
      break

    case 'violet-emblem':
      body = `
        <defs>
          <radialGradient id="vg" cx="50%" cy="45%" r="72%">
            <stop offset="0%" stop-color="#6c63e6"/>
            <stop offset="100%" stop-color="#1e1844"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="url(#vg)"/>
        <rect x="${cx - 96}" y="${cy - 96}" width="192" height="192" rx="44" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.3" stroke-width="2"/>
        <polygon points="${cx},${cy - 48} ${cx + 48},${cy} ${cx},${cy + 48} ${cx - 48},${cy}" fill="#e0e7ff"/>
      `
      break

    case 'device-mockup':
      body = `
        <defs>
          <linearGradient id="dm-lid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#22252d"/>
            <stop offset="100%" stop-color="#12141a"/>
          </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0c0d10"/>
        <rect x="${w * 0.1}" y="${h * 0.08}" width="${w * 0.8}" height="${h * 0.84}" rx="28" fill="url(#dm-lid)" stroke="#ffffff" stroke-opacity="0.14"/>
        <line x1="${cx - 38}" y1="${cy - 20}" x2="${cx + 38}" y2="${cy - 20}" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
        <line x1="${cx - 24}" y1="${cy - 48}" x2="${cx + 24}" y2="${cy + 8}" stroke="#60aaff" stroke-width="7" stroke-linecap="round"/>
        <line x1="${cx + 24}" y1="${cy - 48}" x2="${cx - 24}" y2="${cy + 8}" stroke="#a855f7" stroke-width="7" stroke-linecap="round"/>
        ${title ? `<text x="${cx}" y="${h * 0.72}" text-anchor="middle" fill="#e4e4e7" font-family="Geist Mono, monospace" font-size="18" letter-spacing="1">${upperTitle}</text>` : ''}
      `
      break

    case 'type-specimen':
      body = `
        <rect width="${w}" height="${h}" fill="#121215"/>
        <rect x="${w * 0.08}" y="${h * 0.14}" width="${w * 0.84}" height="${h * 0.72}" rx="14" fill="#18181d" stroke="#ffffff" stroke-opacity="0.1"/>
        <text x="${w * 0.14}" y="${h * 0.52}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="68" font-weight="600" letter-spacing="-2">${title || 'Ag'}</text>
        <rect x="${w * 0.56}" y="${h * 0.34}" width="${w * 0.28}" height="8" rx="4" fill="#cfeaff" fill-opacity="0.4"/>
        <rect x="${w * 0.56}" y="${h * 0.47}" width="${w * 0.22}" height="6" rx="3" fill="#ffffff" fill-opacity="0.2"/>
        <rect x="${w * 0.56}" y="${h * 0.57}" width="${w * 0.25}" height="6" rx="3" fill="#ffffff" fill-opacity="0.12"/>
      `
      break

    case 'metrics-dark':
      body = `
        <defs>
          <radialGradient id="md-g" cx="50%" cy="76%" r="64%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#0b0f17" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b0f17"/>
        <rect width="${w}" height="${h}" fill="url(#md-g)"/>
        <rect x="${w * 0.1}" y="${h * 0.13}" width="${w * 0.8}" height="${h * 0.74}" rx="14" fill="#111723" stroke="#ffffff" stroke-opacity="0.12"/>
        <text x="${cx}" y="${h * 0.31}" text-anchor="middle" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="24" font-weight="600">${title}</text>
        <rect x="${w * 0.16}" y="${h * 0.44}" width="${w * 0.31}" height="${h * 0.31}" rx="10" fill="#172235" stroke="${accent}" stroke-opacity="0.38"/>
        <rect x="${w * 0.53}" y="${h * 0.44}" width="${w * 0.31}" height="${h * 0.31}" rx="10" fill="#172235" stroke="#ffffff" stroke-opacity="0.12"/>
        <polyline points="${w * 0.19},${h * 0.67} ${w * 0.26},${h * 0.59} ${w * 0.33},${h * 0.62} ${w * 0.43},${h * 0.5}" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="${w * 0.57}" y="${h * 0.54}" width="${w * 0.18}" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.35"/>
        <rect x="${w * 0.57}" y="${h * 0.64}" width="${w * 0.22}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.16"/>
      `
      break

    case 'pro-card':
      body = `
        <defs>
          <radialGradient id="pc-g" cx="85%" cy="18%" r="72%">
            <stop offset="0%" stop-color="#60aaff" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#0a0f1c" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0a0f1c"/>
        <rect width="${w}" height="${h}" fill="url(#pc-g)"/>
        <rect x="${w * 0.12}" y="${h * 0.12}" width="${w * 0.76}" height="${h * 0.76}" rx="14" fill="#11192e" stroke="#60aaff" stroke-opacity="0.36"/>
        <text x="${w * 0.18}" y="${h * 0.34}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="25" font-weight="600">${title}</text>
        ${[0, 1, 2, 3].map((i) => `<rect x="${w * 0.18}" y="${h * 0.46 + i * 24}" width="${w * (0.5 - i * 0.05)}" height="7" rx="3.5" fill="#93c5fd" fill-opacity="${(0.55 - i * 0.08).toFixed(2)}"/>`).join('')}
      `
      break

    case 'orbit-pulse':
    case 'radial-radar':
      body = `
        <defs>
          <radialGradient id="op-g" cx="50%" cy="50%" r="54%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="#0b0c11" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b0c11"/>
        <rect width="${w}" height="${h}" fill="url(#op-g)"/>
        <line x1="${w * 0.15}" y1="${cy}" x2="${w * 0.85}" y2="${cy}" stroke="${accent}" stroke-opacity="0.14"/>
        <line x1="${cx}" y1="${h * 0.12}" x2="${cx}" y2="${h * 0.88}" stroke="${accent}" stroke-opacity="0.14"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.36}" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-dasharray="3 5"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.24}" fill="none" stroke="${accent}" stroke-opacity="0.44"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.12}" fill="none" stroke="${accent}" stroke-opacity="0.62"/>
        <circle cx="${cx + Math.min(w, h) * 0.17}" cy="${cy - Math.min(w, h) * 0.17}" r="4.5" fill="#fafafa"/>
        <circle cx="${cx}" cy="${cy}" r="7.5" fill="${accent}"/>
      `
      break

    case 'framework-green':
    case 'teal-banner':
      body = `
        <defs>
          <radialGradient id="fg-g" cx="78%" cy="50%" r="68%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.48"/>
            <stop offset="100%" stop-color="#081310" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#081310"/>
        <rect width="${w}" height="${h}" fill="url(#fg-g)"/>
        <polygon points="${w * 0.74},${h * 0.2} ${w * 0.89},${h * 0.5} ${w * 0.74},${h * 0.8} ${w * 0.64},${h * 0.5}" fill="${accent}" fill-opacity="0.36" stroke="${accent}" stroke-opacity="0.72" stroke-width="1.5"/>
        <rect x="${w * 0.1}" y="${h * 0.28}" width="16" height="16" rx="4" fill="${accent}"/>
        <text x="${w * 0.1}" y="${h * 0.56}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="30" font-weight="600" letter-spacing="-0.5">${title}</text>
      `
      break

    case 'red-poster':
      body = `
        <defs>
          <radialGradient id="rp-g" cx="50%" cy="46%" r="72%">
            <stop offset="0%" stop-color="#9a3412" stop-opacity="0.42"/>
            <stop offset="55%" stop-color="#2a0a0b" stop-opacity="0.52"/>
            <stop offset="100%" stop-color="#110e0f" stop-opacity="0.96"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#110e0f"/>
        <rect width="${w}" height="${h}" fill="url(#rp-g)"/>
        <text x="${cx}" y="${h * 0.44}" text-anchor="middle" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="40" font-weight="700" letter-spacing="-1">SMART KOPARGAON</text>
        <text x="${cx}" y="${h * 0.56}" text-anchor="middle" fill="#fdba74" font-family="Geist Mono, monospace" font-size="22" letter-spacing="2">BEST SOLUTION 2026</text>
      `
      break

    case 'blue-layers':
      body = `
        <defs>
          <linearGradient id="bl-g" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#0b111e"/>
            <stop offset="100%" stop-color="#0c3c68"/>
          </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="url(#bl-g)"/>
        <g transform="rotate(-10 ${cx} ${cy})">
          <rect x="${w * 0.12}" y="${h * 0.2}" width="${w * 0.52}" height="${h * 0.48}" rx="14" fill="#1e3a5f" fill-opacity="0.55" stroke="#60aaff" stroke-opacity="0.45"/>
          <rect x="${w * 0.34}" y="${h * 0.3}" width="${w * 0.54}" height="${h * 0.52}" rx="14" fill="#0f2542" fill-opacity="0.88" stroke="#38bdf8" stroke-opacity="0.7"/>
        </g>
        <text x="${cx}" y="${h * 0.56}" text-anchor="middle" fill="#e0f2fe" font-family="Geist Mono, monospace" font-size="20" letter-spacing="2">${upperTitle || 'CONTAINERS'}</text>
      `
      break

    case 'collage-tiles':
      body = `
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <rect x="${w * 0.08}" y="${h * 0.09}" width="${w * 0.4}" height="${h * 0.38}" rx="12" fill="#141820" stroke="${accent}" stroke-opacity="0.34"/>
        <rect x="${w * 0.52}" y="${h * 0.09}" width="${w * 0.4}" height="${h * 0.38}" rx="12" fill="#161b22" stroke="#22c55e" stroke-opacity="0.28"/>
        <rect x="${w * 0.08}" y="${h * 0.53}" width="${w * 0.4}" height="${h * 0.38}" rx="12" fill="#181622" stroke="#818cf8" stroke-opacity="0.28"/>
        <rect x="${w * 0.52}" y="${h * 0.53}" width="${w * 0.4}" height="${h * 0.38}" rx="12" fill="#16181d" stroke="${accent}" stroke-opacity="0.34"/>
        <circle cx="${w * 0.28}" cy="${h * 0.28}" r="18" fill="${accent}" fill-opacity="0.25"/>
        <rect x="${w * 0.62}" y="${h * 0.22}" width="${w * 0.2}" height="12" rx="6" fill="#34d399" fill-opacity="0.35"/>
        <rect x="${w * 0.16}" y="${h * 0.68}" width="${w * 0.24}" height="10" rx="5" fill="#818cf8" fill-opacity="0.4"/>
        <circle cx="${w * 0.72}" cy="${h * 0.72}" r="22" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
      `
      break

    case 'split-screen':
      body = `
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <text x="${w * 0.1}" y="${h * 0.2}" fill="#fafafa" font-family="Geist Mono, monospace" font-size="20" letter-spacing="1.4">BUILD</text>
        <text x="${w * 0.1}" y="${h * 0.27}" fill="#a3a3a3" font-family="Geist Mono, monospace" font-size="20" letter-spacing="1.4">CONTAINERIZE</text>
        <text x="${w * 0.1}" y="${h * 0.34}" fill="#6a6b66" font-family="Geist Mono, monospace" font-size="20" letter-spacing="1.4">DEPLOY</text>
        <polygon points="${w * 0.84},${h * 0.17} ${w * 0.89},${h * 0.22} ${w * 0.84},${h * 0.27} ${w * 0.79},${h * 0.22}" fill="${accent}"/>
        <line x1="${w * 0.1}" y1="${h * 0.46}" x2="${w * 0.9}" y2="${h * 0.88}" stroke="${accent}" stroke-opacity="0.26" stroke-dasharray="6 8"/>
        <line x1="${w * 0.9}" y1="${h * 0.46}" x2="${w * 0.1}" y2="${h * 0.88}" stroke="#ffffff" stroke-opacity="0.16" stroke-dasharray="6 8"/>
      `
      break

    case 'node-graph':
      body = `
        <rect width="${w}" height="${h}" fill="#0e0f12"/>
        <circle cx="${w * 0.74}" cy="${h * 0.26}" r="42" fill="#181a20" stroke="#cfeaff" stroke-opacity="0.5" stroke-width="2"/>
        <circle cx="${w * 0.74}" cy="${h * 0.26}" r="14" fill="#cfeaff"/>
        <text x="${w * 0.1}" y="${h * 0.47}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="22" font-weight="600">${title}</text>
        <rect x="${w * 0.1}" y="${h * 0.55}" width="${w * 0.74}" height="6" rx="3" fill="#ffffff" fill-opacity="0.18"/>
        <rect x="${w * 0.1}" y="${h * 0.65}" width="${w * 0.62}" height="6" rx="3" fill="#cfeaff" fill-opacity="0.24"/>
        <rect x="${w * 0.1}" y="${h * 0.75}" width="${w * 0.5}" height="6" rx="3" fill="#ffffff" fill-opacity="0.12"/>
      `
      break

    case 'plugin-cube':
      body = `
        <defs>
          <radialGradient id="pk-g" cx="72%" cy="42%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.46"/>
            <stop offset="100%" stop-color="#0c0c13" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0c0c13"/>
        <rect width="${w}" height="${h}" fill="url(#pk-g)"/>
        <polygon points="${w * 0.68},${h * 0.2} ${w * 0.84},${h * 0.34} ${w * 0.68},${h * 0.52} ${w * 0.52},${h * 0.34}" fill="${accent}" fill-opacity="0.65" stroke="#e9d5ff" stroke-opacity="0.6" stroke-width="1.5"/>
        <text x="${w * 0.1}" y="${h * 0.73}" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="26" font-weight="600">${title}</text>
      `
      break

    case 'entry-excerpt': {
      const lines = wrapLines(art.title || 'Notes on engineering and production systems.', 36, 3)
      body = `
        <defs>
          <radialGradient id="ea-g" cx="50%" cy="42%" r="68%">
            <stop offset="0%" stop-color="#60aaff" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0d0e11" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <rect width="${w}" height="${h}" fill="url(#ea-g)"/>
        <rect x="${w * 0.12}" y="${h * 0.18}" width="${w * 0.76}" height="${h * 0.64}" rx="14" fill="#12141b" stroke="#ffffff" stroke-opacity="0.1"/>
        <text x="${w * 0.18}" y="${h * 0.32}" fill="#cfeaff" fill-opacity="0.72" font-family="Geist Mono, monospace" font-size="13" letter-spacing="1.4">FIELD NOTES</text>
        ${lines.map((line, i) => `<text x="${w * 0.18}" y="${h * 0.46 + i * 32}" fill="#e5e5e5" font-family="Public Sans, system-ui, sans-serif" font-size="22" font-weight="500">${esc(line)}</text>`).join('')}
      `
      break
    }

    default:
      body = `
        <rect width="${w}" height="${h}" fill="#0e0e10"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.34}" fill="${accent}" fill-opacity="0.22"/>
        <rect x="${cx - 44}" y="${cy - 20}" width="88" height="88" rx="18" transform="rotate(14 ${cx} ${cy + 24})" fill="#16161a" stroke="${accent}" stroke-opacity="0.5"/>
        ${title ? `<text x="${cx}" y="${h * 0.3}" text-anchor="middle" fill="#fafafa" font-family="Public Sans, system-ui, sans-serif" font-size="28" font-weight="600">${title}</text>` : ''}
      `
      break
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`
}

export function buildArtworkDataUri(art: MosaicArtwork, ratio?: string): string {
  return toDataUri(buildArtworkSvg(art, ratio))
}

export function buildAvatarSvg(initial: string, light = false): string {
  const bg = light ? '#27272a' : '#3f3f46'
  const fg = '#fafafa'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="20" fill="${bg}"/><text x="20" y="25" text-anchor="middle" fill="${fg}" font-family="sans-serif" font-size="16" font-weight="600">${esc(initial)}</text></svg>`
}

export function buildAvatarDataUri(initial: string, light = false): string {
  return toDataUri(buildAvatarSvg(initial, light))
}

export function buildTestimonialBgSvg(accent: string, light = false): string {
  const bg = light ? '#f4f4f5' : '#141312'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="600" height="360"><rect width="600" height="360" fill="${bg}"/><circle cx="480" cy="70" r="220" fill="${accent}" fill-opacity="${light ? '0.16' : '0.24'}"/></svg>`
}

export function buildTestimonialBgUri(accent: string, light = false): string {
  return toDataUri(buildTestimonialBgSvg(accent, light))
}
