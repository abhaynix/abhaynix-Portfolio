import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'

const appDir = path.resolve(import.meta.dirname, '..')

test('llms.txt follows standard markdown structure for Agentic Browsing', () => {
  const llmsPath = path.join(appDir, 'public/llms.txt')
  const content = fs.readFileSync(llmsPath, 'utf8')
  const h1Lines = content.split('\n').filter((line) => /^#\s+\S/.test(line))
  assert.equal(h1Lines.length, 1)
  assert.match(content, /^>\s+\S/m)
  assert.match(content, /\[[^\]]+\]\(https:\/\/[^)]+\)/)
  assert.ok(content.length >= 200)
})

test('robots.txt allows crawling', () => {
  const robotsPath = path.join(appDir, 'public/robots.txt')
  const content = fs.readFileSync(robotsPath, 'utf8')
  assert.match(content, /User-agent:\s*\*/i)
  assert.match(content, /Allow:\s*\//i)
})

test('built output removes render-blocking duplicate CSS, externalizes SVGs, preloads hero fonts, and protects runtime keys', () => {
  const indexPath = path.join(appDir, '.output/public/index.html')
  if (!fs.existsSync(indexPath)) return

  const html = fs.readFileSync(indexPath, 'utf8')
  const head = html.slice(0, html.indexOf('</head>'))

  assert.equal(/<link\s+rel="stylesheet"/i.test(head), false, 'Expected no duplicate render-blocking stylesheet link in head')
  assert.equal(head.includes('_payload.json'), false, 'Expected no redundant payload preload')
  assert.match(head, /<link\s+rel="preload"\s+as="font"\s+type="font\/woff2"\s+crossorigin\s+href="\/_nuxt\/roobert-vf\.[^"]+\.woff2"/)
  assert.match(head, /<link\s+rel="preload"\s+as="font"\s+type="font\/woff2"\s+crossorigin\s+href="\/_nuxt\/geist-mono-latin-wght-normal\.[^"]+\.woff2"/)
  assert.ok(head.indexOf('rel="preload" as="font"') < head.indexOf('<style>'), 'Font preloads should appear before inline styles')

  assert.equal(html.includes('src="data:image/svg+xml'), false, 'Expected no inline SVG data URI img elements in HTML')

  const artworkMatches = [...html.matchAll(/\/artwork\/[a-z0-9-]+\.svg/g)].map((m) => m[0])
  assert.ok(artworkMatches.length >= 5) // one cover per project in the home grid
  for (const relUrl of new Set(artworkMatches)) {
    const filePath = path.join(appDir, '.output/public', relUrl)
    assert.ok(fs.existsSync(filePath), `Missing prerendered SVG ${relUrl}`)
    const svg = fs.readFileSync(filePath, 'utf8')
    assert.match(svg, /^<svg\s/)
  }

  assert.ok(fs.existsSync(path.join(appDir, '.output/public/index.html.br')))
  assert.ok(fs.existsSync(path.join(appDir, '.output/public/llms.txt.br')))

  const nitroPath = path.join(appDir, '.output/server/chunks/nitro/nitro.mjs')
  const nitroCode = fs.readFileSync(nitroPath, 'utf8')
  assert.match(nitroCode, /"geminiApiKey":\s*""/)
})
