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

export function buildArtworkSvg(art: MosaicArtwork, ratio?: string): string {
  const { w, h } = parseArtworkDims(ratio)
  const cx = w / 2
  const cy = h / 2
  const accent = art.accent || '#60aaff'
  const sec = art.secondary || accent
  const title = art.title ? esc(art.title) : ''
  const upperTitle = art.title ? esc(art.title.toUpperCase()) : ''

  let body = ''

  switch (art.variant) {
    case 'hero-ui':
      body = `
        <defs>
          <radialGradient id="hu-g" cx="52%" cy="85%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.48"/>
            <stop offset="55%" stop-color="#f59e0b" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0b0d12" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0a0c10"/>
        <rect width="${w}" height="${h}" fill="url(#hu-g)"/>
        <g transform="rotate(-3 ${cx} ${cy})">
          <rect x="${w * 0.12}" y="${h * 0.12}" width="${w * 0.78}" height="${h * 0.74}" rx="14" fill="#0f131b" stroke="#ffffff" stroke-opacity="0.16"/>
          <circle cx="${cx}" cy="${h * 0.34}" r="${Math.min(w, h) * 0.16}" fill="none" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="4"/>
          <circle cx="${cx}" cy="${h * 0.34}" r="${Math.min(w, h) * 0.135}" fill="#0c1018"/>
          <rect x="${w * 0.18}" y="${h * 0.56}" width="${w * 0.3}" height="${h * 0.22}" rx="8" fill="#171d28" stroke="#ffffff" stroke-opacity="0.1"/>
          <rect x="${w * 0.52}" y="${h * 0.56}" width="${w * 0.32}" height="${h * 0.22}" rx="8" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-opacity="0.38"/>
          <rect x="${cx - 110}" y="${h * 0.74}" width="220" height="24" rx="12" fill="#1b2029" stroke="#ffffff" stroke-opacity="0.2"/>
        </g>
        ${title ? `<text x="${w * 0.2}" y="${h * 0.64}" fill="#e5e7eb" font-family="sans-serif" font-size="18" font-weight="500">${title}</text>` : ''}
      `
      break

    case 'glass-cards':
      body = `
        <defs>
          <radialGradient id="gc-g" cx="70%" cy="75%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#0a0d14" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b0e15"/>
        <rect width="${w}" height="${h}" fill="url(#gc-g)"/>
        <rect x="${w * 0.08}" y="${h * 0.14}" width="${w * 0.48}" height="${h * 0.46}" rx="12" fill="#141a26" stroke="#ffffff" stroke-opacity="0.12"/>
        <rect x="${w * 0.4}" y="${h * 0.24}" width="${w * 0.52}" height="${h * 0.56}" rx="14" transform="rotate(-5 ${w * 0.66} ${cy})" fill="#192438" fill-opacity="0.88" stroke="${accent}" stroke-opacity="0.48"/>
        <polygon points="${w * 0.68},${cy - 22} ${w * 0.72},${cy + 2} ${w * 0.68},${cy + 26} ${w * 0.64},${cy + 2}" fill="${accent}" fill-opacity="0.72"/>
        ${title ? `<text x="${w * 0.13}" y="${h * 0.44}" fill="#fafafa" font-family="sans-serif" font-size="24" font-weight="600">${title}</text>` : ''}
      `
      break

    case 'workflow':
    case 'feature-grid':
      body = `
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <g stroke="#ffffff" stroke-opacity="0.05">
          <line x1="0" y1="${h * 0.25}" x2="${w}" y2="${h * 0.25}"/>
          <line x1="0" y1="${h * 0.5}" x2="${w}" y2="${h * 0.5}"/>
          <line x1="0" y1="${h * 0.75}" x2="${w}" y2="${h * 0.75}"/>
          <line x1="${w * 0.25}" y1="0" x2="${w * 0.25}" y2="${h}"/>
          <line x1="${w * 0.5}" y1="0" x2="${w * 0.5}" y2="${h}"/>
          <line x1="${w * 0.75}" y1="0" x2="${w * 0.75}" y2="${h}"/>
        </g>
        <rect x="${w * 0.08}" y="${h * 0.16}" width="${w * 0.26}" height="${h * 0.68}" rx="10" fill="#13151a" stroke="#ffffff" stroke-opacity="0.1"/>
        <rect x="${w * 0.37}" y="${h * 0.16}" width="${w * 0.26}" height="${h * 0.68}" rx="10" fill="#151922" stroke="${accent}" stroke-opacity="0.42"/>
        <rect x="${w * 0.66}" y="${h * 0.16}" width="${w * 0.26}" height="${h * 0.68}" rx="10" fill="#13151a" stroke="#ffffff" stroke-opacity="0.08"/>
        <rect x="${w * 0.41}" y="${h * 0.34}" width="${w * 0.18}" height="${h * 0.28}" rx="8" fill="#161922" stroke="${accent}" stroke-opacity="0.4"/>
        ${upperTitle ? `<text x="${w * 0.12}" y="${h * 0.28}" fill="#a1a1aa" font-family="monospace" font-size="15" letter-spacing="0.8">${upperTitle}</text>` : ''}
      `
      break

    case 'dark-synth':
      body = `
        <rect width="${w}" height="${h}" fill="#0e0e0e"/>
        <rect x="${w * 0.11}" y="${h * 0.16}" width="${w * 0.78}" height="${h * 0.68}" rx="18" fill="#161618" stroke="#ffffff" stroke-opacity="0.12"/>
        <rect x="${w * 0.16}" y="${h * 0.24}" width="${w * 0.68}" height="${h * 0.32}" rx="8" fill="#080a0c" stroke="#ffffff" stroke-opacity="0.08"/>
        ${Array.from({ length: 14 }, (_, i) => {
          const bh = 24 + ((i * 23) % 72)
          const bx = w * 0.2 + i * (w * 0.044)
          const by = h * 0.52 - bh
          return `<rect x="${bx}" y="${by}" width="${w * 0.026}" height="${bh}" rx="3" fill="#cfeaff" fill-opacity="0.72"/>`
        }).join('')}
        <circle cx="${w * 0.72}" cy="${h * 0.7}" r="18" fill="#232327" stroke="#ffffff" stroke-opacity="0.14"/>
        <circle cx="${w * 0.8}" cy="${h * 0.7}" r="26" fill="#232327" stroke="#ffffff" stroke-opacity="0.16"/>
      `
      break

    case 'light-manifesto':
      body = `
        <rect width="${w}" height="${h}" fill="#f5f5f6"/>
        <rect x="0" y="0" width="${w}" height="24" fill="#ededef"/>
        <circle cx="18" cy="12" r="3" fill="#d4d4d8"/>
        <circle cx="29" cy="12" r="3" fill="#d4d4d8"/>
        <circle cx="${cx}" cy="${h * 0.19}" r="11" fill="#e4e4e7" stroke="#d4d4d8"/>
        <text x="${cx}" y="${h * 0.34}" text-anchor="middle" fill="#18181b" font-family="Georgia, serif" font-size="20" font-weight="400">${title || 'I focus on crafting interfaces, websites and brandings.'}</text>
        <rect x="${cx - 72}" y="${h * 0.4}" width="144" height="5" rx="2.5" fill="#d4d4d8"/>
        <rect x="${cx - 52}" y="${h * 0.49}" width="48" height="16" rx="8" fill="#18181b"/>
        <rect x="${cx + 4}" y="${h * 0.49}" width="48" height="16" rx="8" fill="#e4e4e7"/>
        <rect x="${w * 0.14}" y="${h * 0.65}" width="${w * 0.22}" height="${h * 0.25}" rx="8" fill="#e4e4e7"/>
        <rect x="${w * 0.39}" y="${h * 0.65}" width="${w * 0.22}" height="${h * 0.25}" rx="8" fill="#ffffff" stroke="#e4e4e7"/>
        <rect x="${w * 0.64}" y="${h * 0.65}" width="${w * 0.22}" height="${h * 0.25}" rx="8" fill="#e4e4e7"/>
      `
      break

    case 'os-desktop':
      body = `
        <rect width="${w}" height="${h}" fill="#e6e7eb"/>
        <rect width="${w}" height="22" fill="#d8dae0" stroke="#c4c7d0"/>
        <rect x="16" y="6" width="40" height="9" rx="3" fill="#52525b" fill-opacity="0.45"/>
        <rect x="${w - 86}" y="6" width="70" height="9" rx="3" fill="#52525b" fill-opacity="0.35"/>
        ${[0, 1, 2, 3, 4].map((i) => `<g><rect x="20" y="${42 + i * 54}" width="26" height="26" rx="5" fill="#ffffff" stroke="#a1a1aa"/><rect x="18" y="${72 + i * 54}" width="30" height="4" rx="2" fill="#52525b" fill-opacity="0.45"/></g>`).join('')}
        ${[0, 1, 2].map((i) => `<g><rect x="${w - 52}" y="${42 + i * 54}" width="28" height="22" rx="4" fill="#94a3b8" stroke="#64748b"/><rect x="${w - 52}" y="${68 + i * 54}" width="28" height="4" rx="2" fill="#52525b" fill-opacity="0.45"/></g>`).join('')}
        <rect x="${w * 0.26}" y="${h * 0.24}" width="${w * 0.48}" height="${h * 0.52}" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <rect x="${w * 0.26}" y="${h * 0.24}" width="${w * 0.48}" height="20" rx="8" fill="#e2e8f0"/>
        ${title ? `<text x="${cx}" y="${h * 0.51}" text-anchor="middle" fill="#64748b" font-family="monospace" font-size="11" letter-spacing="1">${title}</text>` : ''}
      `
      break

    case 'agent-sheet':
      body = `
        <rect width="${w}" height="${h}" fill="#f6f7f8"/>
        <rect x="${w * 0.16}" y="${h * 0.14}" width="${w * 0.68}" height="10" rx="3" fill="#18181b" fill-opacity="0.78"/>
        <rect x="${w * 0.16}" y="${h * 0.22}" width="${w * 0.45}" height="7" rx="3" fill="#71717a" fill-opacity="0.55"/>
        <line x1="${w * 0.16}" y1="${h * 0.34}" x2="${w * 0.84}" y2="${h * 0.34}" stroke="#d4d4d8"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<g><rect x="${w * 0.16}" y="${h * 0.4 + i * 24}" width="${w * 0.22}" height="6" rx="2" fill="#27272a" fill-opacity="0.72"/><rect x="${w * 0.44}" y="${h * 0.4 + i * 24}" width="${w * 0.36}" height="6" rx="2" fill="#a1a1aa" fill-opacity="0.65"/></g>`).join('')}
      `
      break

    case 'light-community':
      body = `
        <defs>
          <radialGradient id="lc-g" cx="50%" cy="35%" r="72%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0f1215" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0f1215"/>
        <rect width="${w}" height="${h}" fill="url(#lc-g)"/>
        <rect x="${w * 0.1}" y="${h * 0.16}" width="${w * 0.8}" height="${h * 0.68}" rx="12" fill="#15191e" stroke="#ffffff" stroke-opacity="0.1"/>
        <rect x="${w * 0.16}" y="${h * 0.28}" width="${w * 0.36}" height="8" rx="4" fill="${accent}" fill-opacity="0.45"/>
        <text x="${w * 0.16}" y="${h * 0.6}" fill="#e5e7eb" font-family="sans-serif" font-size="26" font-weight="500">${title}</text>
      `
      break

    case 'audio-wave':
      body = `
        <rect width="${w}" height="${h}" fill="#f9faf9"/>
        ${Array.from({ length: 24 }, (_, i) => {
          const bh = 24 + ((i * 29) % 88)
          const bx = w * 0.15 + i * (w * 0.029)
          const by = cy - bh / 2 - 12
          return `<rect x="${bx}" y="${by}" width="${w * 0.017}" height="${bh}" rx="3" fill="#27272a"/>`
        }).join('')}
        <text x="${cx}" y="${h * 0.72}" text-anchor="middle" fill="#52525b" font-family="monospace" font-size="18" letter-spacing="1">${title}</text>
      `
      break

    case 'light-editorial':
      body = `
        <rect width="${w}" height="${h}" fill="#0f1014"/>
        <rect x="${w * 0.1}" y="${h * 0.12}" width="${w * 0.8}" height="${h * 0.76}" rx="12" fill="#15171d" stroke="#ffffff" stroke-opacity="0.12"/>
        <rect x="${w * 0.16}" y="${h * 0.22}" width="${w * 0.36}" height="${h * 0.56}" rx="8" fill="#1b1e26" stroke="#ffffff" stroke-opacity="0.08"/>
        <rect x="${w * 0.56}" y="${h * 0.22}" width="${w * 0.28}" height="${h * 0.56}" rx="8" fill="#111318" stroke="${accent}" stroke-opacity="0.24"/>
        ${title ? `<text x="${w * 0.18}" y="${h * 0.36}" fill="#e4e4e7" font-family="sans-serif" font-size="19" font-weight="500">${title}</text>` : ''}
      `
      break

    case 'monochrome-grid':
      body = `
        <rect width="${w}" height="${h}" fill="#0e0f12"/>
        <rect x="${w * 0.08}" y="${h * 0.1}" width="${w * 0.4}" height="${h * 0.34}" rx="10" fill="#17181d" stroke="#ffffff" stroke-opacity="0.1"/>
        <rect x="${w * 0.52}" y="${h * 0.1}" width="${w * 0.4}" height="${h * 0.34}" rx="10" fill="#f4f5f4"/>
        <rect x="${w * 0.08}" y="${h * 0.5}" width="${w * 0.84}" height="${h * 0.4}" rx="10" fill="#f4f5f4"/>
        ${Array.from({ length: 5 }, (_, i) => {
          const sx = w * 0.12 + i * (w * 0.155)
          return `<rect x="${sx}" y="${h * 0.57}" width="${w * 0.12}" height="${h * 0.25}" rx="6" fill="#18181b" fill-opacity="${(0.14 + i * 0.08).toFixed(2)}"/>`
        }).join('')}
        ${upperTitle ? `<text x="${w * 0.72}" y="${h * 0.3}" text-anchor="middle" fill="#18181b" font-family="monospace" font-size="16" font-weight="600">${upperTitle}</text>` : ''}
      `
      break

    case 'command-bar':
      body = `
        <rect width="${w}" height="${h}" fill="#0e0e11"/>
        <ellipse cx="${cx}" cy="${h * 0.1}" rx="${w * 0.45}" ry="${h * 0.35}" fill="${accent}" fill-opacity="0.2"/>
        <rect x="${w * 0.13}" y="${h * 0.2}" width="${w * 0.74}" height="${h * 0.6}" rx="16" fill="#141418" stroke="#ffffff" stroke-opacity="0.14"/>
        <circle cx="${w * 0.2}" cy="${h * 0.32}" r="7" fill="${accent}"/>
        <text x="${w * 0.24}" y="${h * 0.335}" fill="#fafafa" font-family="sans-serif" font-size="22" font-weight="500">${title || 'Command menu'}</text>
        <rect x="${w * 0.18}" y="${h * 0.44}" width="${w * 0.64}" height="${h * 0.09}" rx="6" fill="${accent}" fill-opacity="0.2"/>
        <rect x="${w * 0.18}" y="${h * 0.58}" width="${w * 0.64}" height="${h * 0.09}" rx="6" fill="#ffffff" fill-opacity="0.06"/>
      `
      break

    case 'prompt-glow':
    case 'headline-glow':
      body = `
        <defs>
          <radialGradient id="pg-g" cx="50%" cy="68%" r="58%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.55"/>
            <stop offset="45%" stop-color="${accent}" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0b0c10" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b0c10"/>
        <rect width="${w}" height="${h}" fill="url(#pg-g)"/>
        <rect x="${w * 0.14}" y="${h * 0.52}" width="${w * 0.72}" height="2" rx="1" fill="${accent}" fill-opacity="0.6"/>
        <rect x="${cx - 44}" y="${h * 0.56}" width="88" height="88" rx="18" fill="#151722" stroke="${accent}" stroke-opacity="0.45"/>
        <line x1="${cx - 8}" y1="${h * 0.62}" x2="${cx + 8}" y2="${h * 0.71}" stroke="#e0e7ff" stroke-width="5" stroke-linecap="round"/>
        <text x="${w * 0.12}" y="${h * 0.34}" fill="#fafafa" font-family="sans-serif" font-size="30" font-weight="500">${title}</text>
      `
      break

    case 'amber-mark':
      body = `
        <defs>
          <radialGradient id="am-g" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stop-color="#ea580c" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#0d0c0b" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="am-sq" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fb923c" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#7c2d12" stop-opacity="0.5"/>
          </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0f0e0d"/>
        <rect width="${w}" height="${h}" fill="url(#am-g)"/>
        <rect x="${cx - 64}" y="${cy - 64}" width="128" height="128" rx="26" fill="#161412" stroke="url(#am-sq)" stroke-width="2.5"/>
        <polygon points="${cx - 20},${cy - 24} ${cx + 26},${cy - 3} ${cx - 10},${cy + 28}" fill="none" stroke="#fdba74" stroke-opacity="0.72" stroke-width="6" stroke-linejoin="round"/>
      `
      break

    case 'icon-tile':
      body = `
        <defs>
          <radialGradient id="it-g" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#0b0c10" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b0c10"/>
        <rect width="${w}" height="${h}" fill="url(#it-g)"/>
        <rect x="${cx - 64}" y="${cy - 64}" width="128" height="128" rx="26" fill="#15171e" stroke="#ffffff" stroke-opacity="0.16"/>
        <polygon points="${cx},${cy - 30} ${cx + 30},${cy} ${cx},${cy + 30} ${cx - 30},${cy}" fill="${accent}" fill-opacity="0.72"/>
      `
      break

    case 'violet-emblem':
      body = `
        <defs>
          <radialGradient id="vg" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stop-color="#6c63e6"/>
            <stop offset="100%" stop-color="#221b4d"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="url(#vg)"/>
        <rect x="${cx - 92}" y="${cy - 92}" width="184" height="184" rx="44" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>
        <polygon points="${cx},${cy - 48} ${cx + 48},${cy} ${cx},${cy + 48} ${cx - 48},${cy}" fill="#c7d2fe"/>
      `
      break

    case 'device-mockup':
      body = `
        <defs>
          <linearGradient id="dm-lid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#22252d"/>
            <stop offset="100%" stop-color="#14161b"/>
          </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <rect x="${w * 0.08}" y="${h * 0.08}" width="${w * 0.84}" height="${h * 0.84}" rx="28" fill="url(#dm-lid)" stroke="#ffffff" stroke-opacity="0.14"/>
        <line x1="${cx - 34}" y1="${cy}" x2="${cx + 34}" y2="${cy}" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
        <line x1="${cx - 22}" y1="${cy - 28}" x2="${cx + 22}" y2="${cy + 28}" stroke="#60aaff" stroke-width="7" stroke-linecap="round"/>
        <line x1="${cx + 22}" y1="${cy - 28}" x2="${cx - 22}" y2="${cy + 28}" stroke="#a855f7" stroke-width="7" stroke-linecap="round"/>
      `
      break

    case 'type-specimen':
      body = `
        <rect width="${w}" height="${h}" fill="#141416"/>
        <rect x="${w * 0.08}" y="${h * 0.14}" width="${w * 0.84}" height="${h * 0.72}" rx="12" fill="#18181b" stroke="#ffffff" stroke-opacity="0.08"/>
        <text x="${w * 0.14}" y="${h * 0.42}" fill="#e4e4e7" font-family="sans-serif" font-size="36" font-weight="500">${title || 'Ag'}</text>
        <rect x="${w * 0.14}" y="${h * 0.56}" width="${w * 0.48}" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.16"/>
        <rect x="${w * 0.14}" y="${h * 0.65}" width="${w * 0.34}" height="6" rx="3" fill="#ffffff" fill-opacity="0.1"/>
      `
      break

    case 'metrics-dark':
      body = `
        <defs>
          <radialGradient id="md-g" cx="50%" cy="72%" r="60%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#0c1018" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0c1018"/>
        <rect width="${w}" height="${h}" fill="url(#md-g)"/>
        <rect x="${w * 0.12}" y="${h * 0.14}" width="${w * 0.76}" height="${h * 0.72}" rx="12" fill="#121722" stroke="#ffffff" stroke-opacity="0.12"/>
        <text x="${cx}" y="${h * 0.31}" text-anchor="middle" fill="#fafafa" font-family="sans-serif" font-size="24" font-weight="600">${title}</text>
        <rect x="${w * 0.18}" y="${h * 0.46}" width="${w * 0.28}" height="${h * 0.28}" rx="8" fill="#182235" stroke="${accent}" stroke-opacity="0.3"/>
        <rect x="${w * 0.52}" y="${h * 0.46}" width="${w * 0.3}" height="${h * 0.28}" rx="8" fill="#182235" stroke="#ffffff" stroke-opacity="0.1"/>
      `
      break

    case 'pro-card':
      body = `
        <defs>
          <radialGradient id="pc-g" cx="85%" cy="18%" r="72%">
            <stop offset="0%" stop-color="#6366f1" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#0b101d" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b101d"/>
        <rect width="${w}" height="${h}" fill="url(#pc-g)"/>
        <rect x="${w * 0.14}" y="${h * 0.12}" width="${w * 0.72}" height="${h * 0.76}" rx="12" fill="#11192e" stroke="#60aaff" stroke-opacity="0.32"/>
        <text x="${w * 0.2}" y="${h * 0.32}" fill="#fafafa" font-family="sans-serif" font-size="26" font-weight="600">${title}</text>
        ${[0, 1, 2, 3].map((i) => `<rect x="${w * 0.2}" y="${h * 0.44 + i * 24}" width="${w * (0.48 - i * 0.04)}" height="7" rx="3.5" fill="#93c5fd" fill-opacity="0.45"/>`).join('')}
      `
      break

    case 'pricing-cols':
      body = `
        <rect width="${w}" height="${h}" fill="#0e0f12"/>
        <rect x="${w * 0.08}" y="${h * 0.14}" width="${w * 0.4}" height="${h * 0.72}" rx="14" fill="#14181e" stroke="${accent}" stroke-opacity="0.45"/>
        <rect x="${w * 0.52}" y="${h * 0.14}" width="${w * 0.4}" height="${h * 0.72}" rx="14" fill="#14161b" stroke="#ffffff" stroke-opacity="0.14"/>
        <rect x="${w * 0.13}" y="${h * 0.21}" width="${w * 0.24}" height="14" rx="7" fill="${accent}" fill-opacity="0.28"/>
        <text x="${w * 0.13}" y="${h * 0.38}" fill="#fafafa" font-family="sans-serif" font-size="22" font-weight="600">${title}</text>
        <text x="${w * 0.13}" y="${h * 0.62}" fill="#fafafa" font-family="sans-serif" font-size="38" font-weight="700">$50</text>
        <text x="${w * 0.57}" y="${h * 0.38}" fill="#e4e4e7" font-family="sans-serif" font-size="22" font-weight="600">Pro Elite</text>
        <text x="${w * 0.57}" y="${h * 0.62}" fill="#e4e4e7" font-family="sans-serif" font-size="38" font-weight="700">$100</text>
      `
      break

    case 'orbit-pulse':
    case 'radial-radar':
      body = `
        <defs>
          <radialGradient id="op-g" cx="50%" cy="50%" r="52%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#0b0c11" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0b0c11"/>
        <rect width="${w}" height="${h}" fill="url(#op-g)"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.34}" fill="none" stroke="${accent}" stroke-opacity="0.28"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.22}" fill="none" stroke="${accent}" stroke-opacity="0.4"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.1}" fill="none" stroke="${accent}" stroke-opacity="0.55"/>
        <circle cx="${cx}" cy="${cy}" r="8" fill="${accent}"/>
      `
      break

    case 'framework-green':
    case 'teal-banner':
      body = `
        <defs>
          <radialGradient id="fg-g" cx="76%" cy="50%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.46"/>
            <stop offset="100%" stop-color="#091310" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#091310"/>
        <rect width="${w}" height="${h}" fill="url(#fg-g)"/>
        <polygon points="${w * 0.72},${h * 0.22} ${w * 0.88},${h * 0.5} ${w * 0.72},${h * 0.78} ${w * 0.62},${h * 0.5}" fill="${accent}" fill-opacity="0.42" stroke="${accent}" stroke-opacity="0.7"/>
        <rect x="${w * 0.11}" y="${h * 0.28}" width="16" height="16" rx="4" fill="${accent}"/>
        <text x="${w * 0.11}" y="${h * 0.56}" fill="#fafafa" font-family="sans-serif" font-size="34" font-weight="600">${title}</text>
      `
      break

    case 'red-poster':
      body = `
        <defs>
          <radialGradient id="rp-g" cx="50%" cy="46%" r="72%">
            <stop offset="0%" stop-color="#7c2d12" stop-opacity="0.34"/>
            <stop offset="55%" stop-color="#2a0a0b" stop-opacity="0.48"/>
            <stop offset="100%" stop-color="#110e0f" stop-opacity="0.96"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#110e0f"/>
        <rect width="${w}" height="${h}" fill="url(#rp-g)"/>
        <text x="${cx}" y="${h * 0.44}" text-anchor="middle" fill="#d4d4d8" font-family="sans-serif" font-size="42" font-weight="700" letter-spacing="-1">JOIN THE</text>
        <text x="${cx}" y="${h * 0.56}" text-anchor="middle" fill="#d4d4d8" font-family="sans-serif" font-size="42" font-weight="700" letter-spacing="-1">BUILDERS</text>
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
        <g transform="rotate(-12 ${cx} ${cy})">
          <rect x="${w * 0.08}" y="${h * 0.22}" width="${w * 0.46}" height="${h * 0.52}" rx="12" fill="#1e3a5f" fill-opacity="0.58" stroke="#60aaff" stroke-opacity="0.45"/>
          <rect x="${w * 0.34}" y="${h * 0.28}" width="${w * 0.52}" height="${h * 0.56}" rx="12" fill="#0f2542" fill-opacity="0.86" stroke="#38bdf8" stroke-opacity="0.65"/>
        </g>
        <text x="${cx}" y="${h * 0.56}" text-anchor="middle" fill="#dbeafe" font-family="monospace" font-size="20" letter-spacing="1.5">${title}</text>
      `
      break

    case 'collage-tiles':
      body = `
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <rect x="${w * 0.08}" y="${h * 0.1}" width="${w * 0.4}" height="${h * 0.37}" rx="12" fill="#141820" stroke="${accent}" stroke-opacity="0.26"/>
        <rect x="${w * 0.52}" y="${h * 0.1}" width="${w * 0.4}" height="${h * 0.37}" rx="12" fill="#161b22" stroke="#22c55e" stroke-opacity="0.24"/>
        <rect x="${w * 0.08}" y="${h * 0.53}" width="${w * 0.4}" height="${h * 0.37}" rx="12" fill="#181622" stroke="#818cf8" stroke-opacity="0.24"/>
        <rect x="${w * 0.52}" y="${h * 0.53}" width="${w * 0.4}" height="${h * 0.37}" rx="12" fill="#16181d" stroke="${accent}" stroke-opacity="0.28"/>
      `
      break

    case 'split-screen':
      body = `
        <rect width="${w}" height="${h}" fill="#0d0e10"/>
        <text x="${w * 0.09}" y="${h * 0.2}" fill="#e4e4e7" font-family="monospace" font-size="20" letter-spacing="1">ALIGN</text>
        <text x="${w * 0.09}" y="${h * 0.26}" fill="#a1a1aa" font-family="monospace" font-size="20" letter-spacing="1">SYNCHRONIZE</text>
        <text x="${w * 0.09}" y="${h * 0.32}" fill="#71717a" font-family="monospace" font-size="20" letter-spacing="1">CONTINUE</text>
        <polygon points="${w * 0.85},${h * 0.16} ${w * 0.89},${h * 0.2} ${w * 0.85},${h * 0.24} ${w * 0.81},${h * 0.2}" fill="${accent}"/>
        <line x1="${w * 0.12}" y1="${h * 0.46}" x2="${w * 0.88}" y2="${h * 0.88}" stroke="#ffffff" stroke-opacity="0.16" stroke-dasharray="6 8"/>
        <line x1="${w * 0.88}" y1="${h * 0.46}" x2="${w * 0.12}" y2="${h * 0.88}" stroke="#ffffff" stroke-opacity="0.16" stroke-dasharray="6 8"/>
      `
      break

    case 'node-graph':
      body = `
        <rect width="${w}" height="${h}" fill="#0e0f11"/>
        <circle cx="${w * 0.78}" cy="${h * 0.26}" r="42" fill="#d4d4d8" stroke="#71717a" stroke-width="2"/>
        <text x="${w * 0.1}" y="${h * 0.46}" fill="#d4d4d8" font-family="sans-serif" font-size="18" font-weight="500">${title}</text>
        <rect x="${w * 0.1}" y="${h * 0.52}" width="${w * 0.72}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.14"/>
        <rect x="${w * 0.1}" y="${h * 0.62}" width="${w * 0.66}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.1"/>
        <rect x="${w * 0.1}" y="${h * 0.74}" width="${w * 0.58}" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.1"/>
      `
      break

    case 'plugin-cube':
      body = `
        <defs>
          <radialGradient id="pk-g" cx="72%" cy="42%" r="65%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.44"/>
            <stop offset="100%" stop-color="#0d0d13" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0d0d13"/>
        <rect width="${w}" height="${h}" fill="url(#pk-g)"/>
        <polygon points="${w * 0.68},${h * 0.22} ${w * 0.82},${h * 0.34} ${w * 0.68},${h * 0.52} ${w * 0.54},${h * 0.34}" fill="${accent}" fill-opacity="0.65" stroke="#e9d5ff" stroke-opacity="0.5"/>
        <text x="${w * 0.1}" y="${h * 0.7}" fill="#fafafa" font-family="sans-serif" font-size="24" font-weight="600">${title}</text>
      `
      break

    case 'stacked-titles':
      body = `
        <rect width="${w}" height="${h}" fill="#0d1016"/>
        <circle cx="${cx}" cy="${cy}" r="${w * 0.42}" fill="${accent}" fill-opacity="0.18"/>
        <text x="${cx}" y="${cy - 34}" text-anchor="middle" fill="#fafafa" font-family="sans-serif" font-size="38" font-weight="600">Title 1</text>
        <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="#a3a3a3" font-family="sans-serif" font-size="38" font-weight="600">Title 2</text>
        <text x="${cx}" y="${cy + 62}" text-anchor="middle" fill="#525252" font-family="sans-serif" font-size="38" font-weight="600">Title 3</text>
      `
      break

    case 'entry-excerpt': {
      body = `
        <defs>
          <radialGradient id="ea-g" cx="50%" cy="48%" r="65%">
            <stop offset="0%" stop-color="#4696ff" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0d0e11" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="#0d0e11"/>
        <rect width="${w}" height="${h}" fill="url(#ea-g)"/>
        <rect x="${w * 0.16}" y="${h * 0.22}" width="${w * 0.68}" height="${h * 0.56}" rx="14" fill="#13161e" stroke="#ffffff" stroke-opacity="0.1"/>
        <rect x="${w * 0.22}" y="${h * 0.34}" width="${w * 0.38}" height="8" rx="4" fill="#9ca3af" fill-opacity="0.34"/>
        <rect x="${w * 0.22}" y="${h * 0.44}" width="${w * 0.54}" height="6" rx="3" fill="#6b7280" fill-opacity="0.22"/>
        <rect x="${w * 0.22}" y="${h * 0.6}" width="${w * 0.2}" height="16" rx="6" fill="#2563eb" fill-opacity="0.52"/>
      `
      break
    }

    default:
      body = `
        <rect width="${w}" height="${h}" fill="#0e0e10"/>
        <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) * 0.34}" fill="${accent}" fill-opacity="0.22"/>
        <rect x="${cx - 44}" y="${cy - 20}" width="88" height="88" rx="18" transform="rotate(14 ${cx} ${cy + 24})" fill="#16161a" stroke="${accent}" stroke-opacity="0.5"/>
        ${title ? `<text x="${cx}" y="${h * 0.3}" text-anchor="middle" fill="#fafafa" font-family="sans-serif" font-size="30" font-weight="600">${title}</text>` : ''}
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
