<template>
  <WorkListView locale="fr" />
</template>

<script setup lang="ts">
import { getAllLocalizedProjects } from '~/data/work'
import { buildCollectionSchema, buildSeoHead } from '~/utils/seo'

const title = 'Projets & Études de cas — Abhay Jadhav'
const description =
  'Projets full-stack, intégrations IA et infrastructure VPS Linux par Abhay Jadhav : SSNLC.IN, InterviewIQ.AI, KisanPool et plateforme média Cloudflare R2.'

const projects = getAllLocalizedProjects('fr')

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/work',
    alternateEnPath: '/work',
    alternateFrPath: '/fr/work',
    title,
    description,
    schemas: [
      buildCollectionSchema(
        'fr',
        '/fr/work',
        title,
        description,
        projects.map((p) => ({ name: p.name, path: `/fr/work/${p.slug}` })),
      ),
    ],
  }),
)
</script>
