<template>
  <WritingView locale="fr" :slug="article.slug" />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { getWritings } from '~/data/writings'
import { buildArticleSchema, buildBreadcrumbSchema, buildPersonSchema, buildSeoHead } from '~/utils/seo'

const route = useRoute()
const rawSlug = String(route.params.slug || '')
const writings = getWritings('fr')

if (!writings[rawSlug]) {
  throw createError({ statusCode: 404, statusMessage: 'Article introuvable', fatal: true })
}

const article = writings[rawSlug]
const path = `/fr/writings/${article.slug}`

const ARTICLE_SEO: Record<string, { title: string; description: string }> = {
  'words-about-ai': {
    title: 'L’IA et le savoir-faire backend — Abhay Jadhav',
    description:
      'Comment InterviewIQ.AI associe Gemini et Groq à une validation stricte, MongoDB, Google OAuth et Docker Alpine. Lire les notes d’ingénierie.',
  },
  'portfolio-update': {
    title: 'Construire pour la production : Next.js & VPS | Abhay Jadhav',
    description:
      'Retours de Pune sur SSNLC.IN, KisanPool, Firestore avec Cloudflare R2 et Docker derrière Traefik en auto-hébergement. Lire l’article complet.',
  },
}

const seo = ARTICLE_SEO[article.slug] || {
  title: `${article.title} — Abhay Jadhav`,
  description: article.intro[0],
}

useHead(
  buildSeoHead({
    locale: 'fr',
    path,
    alternateEnPath: `/writings/${article.slug}`,
    alternateFrPath: `/fr/writings/${article.slug}`,
    ogType: 'article',
    title: seo.title,
    description: seo.description,
    schemas: [
      buildArticleSchema(article, 'fr', path, seo.description),
      buildPersonSchema('fr'),
      buildBreadcrumbSchema(path, [
        { name: 'Accueil', path: '/fr' },
        { name: 'Notes', path: '/fr/writings' },
        { name: article.title, path },
      ]),
    ],
  }),
)
</script>
