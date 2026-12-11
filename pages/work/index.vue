<template>
  <WorkListView locale="en" />
</template>

<script setup lang="ts">
import { getAllLocalizedProjects } from '~/data/work'
import { buildBreadcrumbSchema, buildCollectionSchema, buildSeoHead } from '~/utils/seo'

const title = 'Projects & Case Studies — Abhay Jadhav'
const description =
  'Case studies by Abhay Jadhav: SSNLC.IN, InterviewIQ.AI, KisanPool and a self-hosted VPS stack. Browse the projects and the stack behind each one.'

const projects = getAllLocalizedProjects('en')

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/work',
    alternateEnPath: '/work',
    alternateFrPath: '/fr/work',
    title,
    description,
    schemas: [
      buildCollectionSchema(
        'en',
        '/work',
        title,
        description,
        projects.map((p) => ({ name: p.name, path: `/work/${p.slug}` })),
      ),
      buildBreadcrumbSchema('/work', [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/work' },
      ]),
    ],
  }),
)
</script>
