<template>
  <div class="app-root">
    <SiteHeader locale="fr" />
    <main class="page">
      <header class="page-head">
        <p class="mono">CARNET DE TERRAIN</p>
        <h1 class="display">Notes sur l’ingénierie, l’IA et la production.</h1>
      </header>
      <WritingsIndex locale="fr" />
      <SiteFooter locale="fr" />
    </main>
    <SiteDock locale="fr" active-tab="notes" />
  </div>
</template>

<script setup lang="ts">
import { getWritings } from '~/data/writings'
import { buildBreadcrumbSchema, buildCollectionSchema, buildSeoHead } from '~/utils/seo'

const list = Object.values(getWritings('fr'))
const title = 'Notes d’ingénierie — IA, Full-Stack & DevOps'
const description =
  'Notes d’ingénierie d’Abhay Jadhav sur les backends Gemini et Groq, les apps Next.js et Express et l’hébergement Docker sur VPS. Lire les notes.'

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/writings',
    alternateEnPath: '/writings',
    alternateFrPath: '/fr/writings',
    title,
    description,
    schemas: [
      buildCollectionSchema(
        'fr',
        '/fr/writings',
        title,
        description,
        list.map((item) => ({ name: item.title, path: `/fr/writings/${item.slug}` })),
      ),
      buildBreadcrumbSchema('/fr/writings', [
        { name: 'Accueil', path: '/fr' },
        { name: 'Notes', path: '/fr/writings' },
      ]),
    ],
  }),
)
</script>
