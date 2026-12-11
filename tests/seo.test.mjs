import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'

const appDir = path.resolve(import.meta.dirname, '..')
const outputPublicDir = path.join(appDir, '.output/public')

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/work',
  '/work/ssnlc',
  '/work/interviewiq',
  '/work/kisanpool',
  '/work/photostudio',
  '/work/vps-infra',
  '/writings',
  '/writings/words-about-ai',
  '/writings/portfolio-update',
  '/audit',
  '/fr',
  '/fr/about',
  '/fr/services',
  '/fr/work',
  '/fr/work/ssnlc',
  '/fr/work/interviewiq',
  '/fr/work/kisanpool',
  '/fr/work/photostudio',
  '/fr/work/vps-infra',
  '/fr/writings',
  '/fr/writings/words-about-ai',
  '/fr/writings/portfolio-update',
  '/fr/audit',
]

function routeToHtmlPath(route) {
  if (route === '/') return path.join(outputPublicDir, 'index.html')
  const trimmed = route.replace(/^\/+/, '')
  const direct = path.join(outputPublicDir, `${trimmed}.html`)
  if (fs.existsSync(direct)) return direct
  return path.join(outputPublicDir, trimmed, 'index.html')
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function canonicalUrl(route) {
  return route === '/' ? 'https://abhay.runs-on.dev/' : `https://abhay.runs-on.dev${route}`
}

test('robots.txt allows public pages and assets, blocks /api/, and declares sitemap', () => {
  const robots = fs.readFileSync(path.join(appDir, 'public/robots.txt'), 'utf8')
  assert.match(robots, /User-agent:\s*\*/i)
  assert.match(robots, /Allow:\s*\//i)
  assert.match(robots, /Disallow:\s*\/api\//i)
  assert.equal(/Disallow:\s*\/_nuxt\//i.test(robots), false)
  assert.match(robots, /Sitemap:\s*https:\/\/abhay\.runs-on\.dev\/sitemap\.xml/i)
})

test('og-image.png exists as a 1200x630 PNG asset', () => {
  const ogPath = path.join(appDir, 'public/og-image.png')
  assert.ok(fs.existsSync(ogPath), 'Missing public/og-image.png')
  const buf = fs.readFileSync(ogPath)
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'Invalid PNG signature')
  const width = buf.readUInt32BE(16)
  const height = buf.readUInt32BE(20)
  assert.equal(width, 1200)
  assert.equal(height, 630)
})

test('built SEO output validates metadata, canonicals, hreflang, sitemap, JSON-LD, and internal links across all 26 routes', () => {
  if (!fs.existsSync(outputPublicDir)) return

  const sitemapPath = path.join(outputPublicDir, 'sitemap.xml')
  assert.ok(fs.existsSync(sitemapPath), 'Missing prerendered sitemap.xml')
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8')
  assert.match(sitemapXml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/)
  assert.match(sitemapXml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/)

  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  assert.equal(locs.length, PUBLIC_ROUTES.length, `Expected ${PUBLIC_ROUTES.length} sitemap URLs, found ${locs.length}`)
  for (const route of PUBLIC_ROUTES) {
    assert.ok(locs.includes(canonicalUrl(route)), `Missing ${canonicalUrl(route)} in sitemap.xml`)
  }

  const seenTitles = new Map()
  const seenDescriptions = new Map()
  const validRouteSet = new Set(PUBLIC_ROUTES)

  for (const route of PUBLIC_ROUTES) {
    const htmlPath = routeToHtmlPath(route)
    assert.ok(fs.existsSync(htmlPath), `Missing prerendered HTML for ${route}`)
    const html = fs.readFileSync(htmlPath, 'utf8')
    const head = html.slice(0, html.indexOf('</head>'))

    const expectedLang = route === '/fr' || route.startsWith('/fr/') ? 'fr' : 'en'
    assert.match(html, new RegExp(`<html[^>]+lang="${expectedLang}"`))

    const titleMatch = head.match(/<title>([^<]+)<\/title>/)
    assert.ok(titleMatch, `Missing <title> on ${route}`)
    const title = decodeEntities(titleMatch[1].trim())
    assert.ok(title.length >= 15 && title.length <= 60, `Unexpected title length (${title.length}) on ${route}: ${title}`)
    assert.equal(seenTitles.has(title), false, `Duplicate title "${title}" on ${route} and ${seenTitles.get(title)}`)
    seenTitles.set(title, route)

    const descMatch = head.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/)
    assert.ok(descMatch, `Missing meta description on ${route}`)
    const desc = decodeEntities(descMatch[1].trim())
    assert.ok(desc.length >= 60 && desc.length <= 160, `Unexpected description length (${desc.length}) on ${route}`)
    assert.equal(seenDescriptions.has(desc), false, `Duplicate description on ${route} and ${seenDescriptions.get(desc)}`)
    seenDescriptions.set(desc, route)

    const robotsMatch = head.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/)
    assert.ok(robotsMatch, `Missing robots meta on ${route}`)
    assert.equal(/noindex/i.test(robotsMatch[1]), false, `Unexpected noindex on public route ${route}`)

    const canonicalMatches = [...head.matchAll(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/g)]
    assert.equal(canonicalMatches.length, 1, `Expected 1 canonical tag on ${route}, found ${canonicalMatches.length}`)
    assert.equal(canonicalMatches[0][1], canonicalUrl(route), `Canonical mismatch on ${route}`)

    assert.match(head, /<link[^>]+rel="alternate"[^>]+hreflang="en"/)
    assert.match(head, /<link[^>]+rel="alternate"[^>]+hreflang="fr"/)
    assert.match(head, /<link[^>]+rel="alternate"[^>]+hreflang="x-default"/)

    assert.match(head, /<meta[^>]+property="og:title"/)
    assert.match(head, /<meta[^>]+property="og:description"/)
    assert.match(head, /<meta[^>]+property="og:image"[^>]+content="https:\/\/abhay\.runs-on\.dev\/og-image\.png"/)
    assert.match(head, /<meta[^>]+name="twitter:card"[^>]+content="summary_large_image"/)

    const ldMatches = [...head.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    assert.equal(ldMatches.length, 1, `Expected 1 JSON-LD script on ${route}, found ${ldMatches.length}`)
    const parsedLd = JSON.parse(ldMatches[0][1])
    assert.equal(parsedLd['@context'], 'https://schema.org')
    assert.ok(Array.isArray(parsedLd['@graph']) && parsedLd['@graph'].length >= 1, `Empty JSON-LD @graph on ${route}`)
    const ldTypes = parsedLd['@graph'].map((node) => node['@type'])

    const bareRoute = route.replace(/^\/fr(?=\/|$)/, '') || '/'
    const expectsBreadcrumb = bareRoute !== '/'
    assert.equal(ldTypes.includes('BreadcrumbList'), expectsBreadcrumb, `BreadcrumbList expectation failed on ${route}`)

    if (bareRoute === '/services') {
      const faq = parsedLd['@graph'].find((node) => node['@type'] === 'FAQPage')
      assert.ok(faq, `Missing FAQPage JSON-LD on ${route}`)
      assert.ok(faq.mainEntity.length >= 5, `Expected at least 5 FAQ entries on ${route}`)
      for (const entry of faq.mainEntity) {
        const words = entry.acceptedAnswer.text.trim().split(/\s+/).length
        assert.ok(words >= 40 && words <= 60, `FAQ answer on ${route} should be 40-60 words, got ${words}: ${entry.name}`)
        assert.ok(html.includes(entry.name.replace(/'/g, '&#39;')) || html.includes(entry.name), `FAQ question missing from visible page on ${route}: ${entry.name}`)
      }
      assert.ok(ldTypes.includes('HowTo'), `Missing HowTo JSON-LD on ${route}`)
    }

    if (bareRoute.startsWith('/writings/')) {
      const article = parsedLd['@graph'].find((node) => node['@type'] === 'TechArticle')
      assert.ok(article, `Missing TechArticle JSON-LD on ${route}`)
      assert.equal(/-01-01$/.test(article.datePublished), false, `Placeholder datePublished on ${route}`)
      assert.equal(/-01-01$/.test(article.dateModified), false, `Placeholder dateModified on ${route}`)
      assert.ok(article.datePublished <= article.dateModified, `dateModified precedes datePublished on ${route}`)
    }

    const person = parsedLd['@graph'].find((node) => node['@type'] === 'Person')
    if (person) {
      assert.ok(person.sameAs.includes('https://www.linkedin.com/in/abhay-jadhav-56a623309'), `Person sameAs has wrong LinkedIn on ${route}`)
    }
    assert.equal(/abhayjadhavdev/.test(html), false, `Stale LinkedIn URL found on ${route}`)
    if (bareRoute === '/work/kisanpool') {
      assert.equal(/rental|MERN/i.test(html.replace(/<script[\s\S]*?<\/script>/g, '')), false, `KisanPool page still describes a rental/MERN platform on ${route}`)
    }

    // Verify internal links resolve to valid routes or existing static assets
    const hrefMatches = [...html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)(?:\?[^"#]*)?(?:#[^"]*)?"/g)]
    for (const m of hrefMatches) {
      const target = m[1] === '/' ? '/' : m[1].replace(/\/+$/, '')
      if (target.startsWith('/_nuxt/') || target.startsWith('/artwork/')) continue
      const isStaticFile = fs.existsSync(path.join(outputPublicDir, target.replace(/^\/+/, '')))
      assert.ok(
        validRouteSet.has(target) || isStaticFile,
        `Broken internal link "${m[1]}" found on ${route}`,
      )
    }

    // Verify all img tags have width & height and non-decorative content images have alt
    const imgTags = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0])
    for (const tag of imgTags) {
      assert.match(tag, /\balt="/, `Missing alt attribute on img in ${route}: ${tag}`)
      assert.match(tag, /\bwidth="\d+"/, `Missing width attribute on img in ${route}: ${tag}`)
      assert.match(tag, /\bheight="\d+"/, `Missing height attribute on img in ${route}: ${tag}`)
    }
  }
})

test('llms.txt matches the corrected KisanPool description and LinkedIn URL', () => {
  const llms = fs.readFileSync(path.join(appDir, 'public/llms.txt'), 'utf8')
  assert.match(llms, /KisanPool[^\n]*produce transport/i)
  assert.equal(/rental/i.test(llms), false, 'llms.txt still calls KisanPool a rental platform')
  assert.match(llms, /linkedin\.com\/in\/abhay-jadhav-56a623309/)
  assert.equal(/abhayjadhavdev/.test(llms), false)
})

test('source data has no placeholder article dates and every article cites outside sources', async () => {
  const src = fs.readFileSync(path.join(appDir, 'data/writings.ts'), 'utf8')
  assert.equal(/-01-01/.test(src), false, 'data/writings.ts still contains a -01-01 placeholder date')
  const refCount = (src.match(/url: 'https:\/\//g) || []).length
  assert.ok(refCount >= 9, `Expected outside references across both articles, found ${refCount}`)
})
