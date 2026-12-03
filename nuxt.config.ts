import { getArtworkPrerenderRoutes } from './server/utils/artworkCatalog'

const htmlRouteHeaders = {
  'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'SAMEORIGIN',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'cross-origin-opener-policy': 'same-origin',
}

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  runtimeConfig: {
    geminiApiKey: '',
  },
  devtools: { enabled: false },
  ssr: true,
  experimental: {
    payloadExtraction: false,
  },
  css: [
    '~/assets/css/tokens.css',
  ],
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
      meta: [
        { name: 'theme-color', content: '#0b0b0b' },
      ],
    },
  },
  nitro: {
    compressPublicAssets: {
      gzip: true,
      brotli: true,
    },
    routeRules: {
      '/artwork/**': {
        headers: { 'cache-control': 'public, max-age=31536000, immutable' },
      },
      '/llms.txt': {
        headers: { 'cache-control': 'public, max-age=3600', 'content-type': 'text/plain; charset=utf-8' },
      },
      '/robots.txt': {
        headers: { 'cache-control': 'public, max-age=3600', 'content-type': 'text/plain; charset=utf-8' },
      },
      '/favicon.svg': {
        headers: { 'cache-control': 'public, max-age=86400' },
      },
      '/': { headers: htmlRouteHeaders },
      '/fr': { headers: htmlRouteHeaders },
      '/about': { headers: htmlRouteHeaders },
      '/fr/about': { headers: htmlRouteHeaders },
      '/services': { headers: htmlRouteHeaders },
      '/fr/services': { headers: htmlRouteHeaders },
      '/audit': { headers: htmlRouteHeaders },
      '/fr/audit': { headers: htmlRouteHeaders },
      '/writings': { headers: htmlRouteHeaders },
      '/writings/**': { headers: htmlRouteHeaders },
      '/fr/writings': { headers: htmlRouteHeaders },
      '/fr/writings/**': { headers: htmlRouteHeaders },
      '/experiments/**': { headers: htmlRouteHeaders },
    },
    prerender: {
      crawlLinks: false,
      routes: [
        '/',
        '/fr',
        '/audit',
        '/fr/audit',
        '/writings',
        '/writings/portfolio-update',
        '/writings/words-about-ai',
        '/fr/writings',
        '/fr/writings/portfolio-update',
        '/fr/writings/words-about-ai',
        '/about',
        '/fr/about',
        '/services',
        '/fr/services',
        '/experiments/radio',
        ...getArtworkPrerenderRoutes(),
      ],
    },
  },
})
