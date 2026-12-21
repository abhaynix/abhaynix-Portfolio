<template>
  <div class="app-root">
    <SiteHeader locale="en" />
    <main class="page">
      <header class="page-head">
        <p class="mono">FIELD NOTES</p>
        <h1 class="display">Notes on engineering, AI &amp; production systems.</h1>
      </header>
      <WritingsIndex locale="en" />
      <SiteFooter locale="en" />
    </main>
    <SiteDock locale="en" active-tab="notes" />
  </div>
</template>

<script setup lang="ts">
import { getWritings } from '~/data/writings'
import { buildBreadcrumbSchema, buildCollectionSchema, buildSeoHead } from '~/utils/seo'

const list = Object.values(getWritings('en'))
const title = 'Engineering Writings — AI, Full-Stack & DevOps'
const description =
  'Engineering notes by Abhay Jadhav on Gemini and Groq backends, Next.js and Express apps, and Docker VPS hosting. Read the latest notes.'

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/writings',
    alternateEnPath: '/writings',
    alternateFrPath: '/fr/writings',
    title,
    description,
    schemas: [
      buildCollectionSchema(
        'en',
        '/writings',
        title,
        description,
        list.map((item) => ({ name: item.title, path: `/writings/${item.slug}` })),
      ),
      buildBreadcrumbSchema('/writings', [
        { name: 'Home', path: '/' },
        { name: 'Writings', path: '/writings' },
      ]),
    ],
  }),
)
</script>
