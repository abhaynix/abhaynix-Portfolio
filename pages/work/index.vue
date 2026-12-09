<template>
  <WorkListView locale="en" />
</template>

<script setup lang="ts">
import { getAllLocalizedProjects } from '~/data/work'
import { buildCollectionSchema, buildSeoHead } from '~/utils/seo'

const title = 'Projects & Case Studies — Abhay Jadhav'
const description =
  'Selected full-stack, AI integration, and Linux VPS DevOps projects by Abhay Jadhav, including SSNLC.IN, InterviewIQ.AI, KisanPool, and Commercial Media App.'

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
    ],
  }),
)
</script>
