import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

// Design values measured from the reference page. This pins them so the look
// cannot drift unnoticed. Content (copy, clients, images) is deliberately not
// pinned: it is this site's own.
const tokens = readFileSync(new URL('../assets/css/tokens.css', import.meta.url), 'utf8')

function token(name) {
  const match = tokens.match(new RegExp(`--${name}:\\s*([^;]+);`))
  return match ? match[1].trim().toLowerCase() : null
}

const SCALES = {
  'neutral-50': '#f9faf9',
  'neutral-100': '#f4f5f4',
  'neutral-200': '#e6e6e5',
  'neutral-300': '#d4d5d2',
  'neutral-400': '#a4a5a1',
  'neutral-500': '#6a6b66',
  'neutral-600': '#535550',
  'neutral-700': '#41423e',
  'neutral-800': '#282825',
  'neutral-900': '#1a1b18',
  'neutral-950': '#0b0b0a',
  'primary-50': '#f4f9f8',
  'primary-100': '#d9eee9',
  'primary-200': '#a9d7cd',
  'primary-300': '#85c3b8',
  'primary-400': '#5ca59a',
  'primary-500': '#428a80',
  'primary-600': '#336e67',
  'primary-700': '#2c5954',
  'primary-800': '#274845',
  'primary-900': '#243d3b',
  'primary-950': '#102322',
}

test('neutral and primary color scales match the measured reference', () => {
  for (const [name, value] of Object.entries(SCALES)) {
    assert.equal(token(name), value, `--${name}`)
  }
})

test('surface, text and glass tokens match the measured reference', () => {
  const expected = {
    'color-bg': '#0b0b0b',
    'color-surface': '#0e0e0e',
    'color-surface-card': '#121110',
    'color-accent': '#cfeaff',
    'color-star': '#f9f7f3',
    'color-text-primary': '#fafafa',
    'color-text-muted': '#a3a3a3',
    'color-surface-dock-top': '#1d1d20',
    'color-surface-dock-bottom': '#141416',
    'color-surface-raised-top': '#2a2a2e',
    'color-surface-raised-bottom': '#222225',
    'color-inset-highlight': '#ffffff17',
    'color-border-hover': '#ffffff2e',
    'color-border-glass': '#ffffff14',
    'color-border-glass-subtle': '#ffffff08',
    'color-border-glass-faint': '#ffffff0a',
    'color-shadow': '#00000073',
    'color-shadow-soft': '#0006',
    'color-shadow-light': '#00000040',
    'color-shadow-strong': '#0000008c',
    'color-shadow-deep': '#0009',
  }
  for (const [name, value] of Object.entries(expected)) {
    assert.equal(token(name), value, `--${name}`)
  }
})

test('font features match the measured reference', () => {
  assert.equal(token('geist-features'), '"ss04" 1, "kern" 1, "liga" 1, "calt" 1')
})
