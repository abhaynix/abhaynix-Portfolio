<template>
  <WritingsRows locale="en" />
</template>

<script setup lang="ts">
import WritingsRows from '~/components/field/WritingsRows.vue'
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
