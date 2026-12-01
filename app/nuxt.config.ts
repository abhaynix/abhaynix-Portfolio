export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  runtimeConfig: {
    geminiApiKey: process.env.NUXT_GEMINI_API_KEY || process.env.GEMINI_API || '',
  },
  devtools: { enabled: false },
  ssr: true,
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
      ],
    },
  },
})
