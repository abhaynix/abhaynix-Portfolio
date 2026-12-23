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
  modules: ['@vercel/analytics'],
  runtimeConfig: {
    geminiApiKey: '',
    public: {
      googleSiteVerification: 'GxQQ0BxHjFfjhPg5U7iH8o7o-LH8dEsl4mRKJapEUDE',
      bingSiteVerification: '',
    },
  },
  devtools: { enabled: false },
  devServer: {
    port: 3000,
    host: '0.0.0.0',
  },
  ssr: true,
  experimental: {
    payloadExtraction: false,
    appManifest: false,
  },
  css: [
    '~/assets/css/tokens.css',
    '~/assets/css/site.css',
  ],
  app: {
    pageTransition: { name: 't-page', mode: 'out-in' },
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
      meta: [
        { name: 'theme-color', content: '#0b0b0b' },
      ],
    },
  },
  nitro: {
    // Vercel sets VERCEL=1 and needs its own preset; Docker/Dokploy keep node-server.
    preset: process.env.VERCEL ? 'vercel' : 'node-server',
    externals: {
      inline: [/utils\/(ghStatus|ghContributions)\.mjs$/],
    },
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
      '/sitemap.xml': {
        headers: { 'cache-control': 'public, max-age=3600', 'content-type': 'application/xml; charset=utf-8' },
      },
      '/og-image.png': {
        headers: { 'cache-control': 'public, max-age=86400' },
      },
      '/favicon.ico': {
        headers: { 'cache-control': 'public, max-age=86400' },
      },
      '/': { headers: htmlRouteHeaders },
      '/fr': { headers: htmlRouteHeaders },
      '/about': { headers: htmlRouteHeaders },
      '/fr/about': { headers: htmlRouteHeaders },
      '/services': { headers: htmlRouteHeaders },
      '/fr/services': { headers: htmlRouteHeaders },
      '/work': { headers: htmlRouteHeaders },
      '/work/**': { headers: htmlRouteHeaders },
      '/fr/work': { headers: htmlRouteHeaders },
      '/fr/work/**': { headers: htmlRouteHeaders },
      '/audit': { headers: htmlRouteHeaders },
      '/fr/audit': { headers: htmlRouteHeaders },
      '/writings': { headers: htmlRouteHeaders },
      '/writings/**': { headers: htmlRouteHeaders },
      '/fr/writings': { headers: htmlRouteHeaders },
      '/fr/writings/**': { headers: htmlRouteHeaders },
    },
    prerender: {
      crawlLinks: false,
      routes: [
        '/',
        '/fr',
        '/audit',
        '/fr/audit',
        '/work',
        '/work/ssnlc',
        '/work/interviewiq',
        '/work/kisanpool',
        '/work/photostudio',
        '/work/vps-infra',
        '/fr/work',
        '/fr/work/ssnlc',
        '/fr/work/interviewiq',
        '/fr/work/kisanpool',
        '/fr/work/photostudio',
        '/fr/work/vps-infra',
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
        '/sitemap.xml',
        ...getArtworkPrerenderRoutes(),
      ],
    },
  },
})
