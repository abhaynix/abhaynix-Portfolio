import { PROJECT_SLUGS, SITE_URL, WRITING_SLUGS } from '../../utils/seo'

interface SitemapEntry {
  enPath: string
  frPath: string
  lastmod: string
  changefreq: string
  priority: string
}

const ENTRIES: SitemapEntry[] = [
  { enPath: '/', frPath: '/fr', lastmod: '2026-12-09', changefreq: 'weekly', priority: '1.0' },
  { enPath: '/about', frPath: '/fr/about', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.9' },
  { enPath: '/services', frPath: '/fr/services', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.9' },
  { enPath: '/work', frPath: '/fr/work', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.8' },
  ...PROJECT_SLUGS.map((slug) => ({
    enPath: `/work/${slug}`,
    frPath: `/fr/work/${slug}`,
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.8',
  })),
  { enPath: '/writings', frPath: '/fr/writings', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  ...WRITING_SLUGS.map((slug) => ({
    enPath: `/writings/${slug}`,
    frPath: `/fr/writings/${slug}`,
    lastmod: '2026-12-09',
    changefreq: 'monthly',
    priority: '0.7',
  })),
  { enPath: '/audit', frPath: '/fr/audit', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
]

function absUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

function renderUrlBlock(locPath: string, enPath: string, frPath: string, lastmod: string, changefreq: string, priority: string): string {
  const loc = absUrl(locPath)
  const enHref = absUrl(enPath)
  const frHref = absUrl(frPath)
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />`,
    `    <xhtml:link rel="alternate" hreflang="fr" href="${frHref}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}" />`,
    '  </url>',
  ].join('\n')
}

export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  setHeader(event, 'Cache-Control', 'public, max-age=3600')

  const urlNodes: string[] = []
  for (const entry of ENTRIES) {
    urlNodes.push(renderUrlBlock(entry.enPath, entry.enPath, entry.frPath, entry.lastmod, entry.changefreq, entry.priority))
    urlNodes.push(renderUrlBlock(entry.frPath, entry.enPath, entry.frPath, entry.lastmod, entry.changefreq, entry.priority))
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlNodes,
    '</urlset>',
    '',
  ].join('\n')
})
