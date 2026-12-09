<template>
  <WritingView locale="en" :slug="article.slug" />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { getWritings } from '~/data/writings'
import { buildArticleSchema, buildPersonSchema, buildSeoHead } from '~/utils/seo'

const route = useRoute()
const rawSlug = String(route.params.slug || '')
const writings = getWritings('en')

if (!writings[rawSlug]) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
}

const article = writings[rawSlug]
const path = `/writings/${article.slug}`

const ARTICLE_SEO: Record<string, { title: string; description: string }> = {
  'words-about-ai': {
    title: 'AI Integrations & Backend Craft — Abhay Jadhav',
    description:
      'How InterviewIQ.AI pairs Gemini and Groq APIs with strict server-side validation, MongoDB models, Google OAuth, and multi-stage Alpine Docker builds.',
  },
  'portfolio-update': {
    title: 'Shipping for Production: Next.js, Express & VPS | Abhay Jadhav',
    description:
      'Engineering notes from Pune on building SSNLC.IN, KisanPool, Cloud Firestore with Cloudflare R2, and self-hosted Docker and Traefik infrastructure.',
  },
}

const seo = ARTICLE_SEO[article.slug] || {
  title: `${article.title} — Abhay Jadhav`,
  description: article.intro[0],
}

useHead(
  buildSeoHead({
    locale: 'en',
    path,
    alternateEnPath: `/writings/${article.slug}`,
    alternateFrPath: `/fr/writings/${article.slug}`,
    ogType: 'article',
    title: seo.title,
    description: seo.description,
    schemas: [
      buildArticleSchema(article, 'en', path, seo.description),
      buildPersonSchema('en'),
    ],
  }),
)
</script>
