<template>
  <WorkListView locale="fr" />
</template>

<script setup lang="ts">
import { getAllLocalizedProjects } from '~/data/work'
import { buildBreadcrumbSchema, buildCollectionSchema, buildSeoHead } from '~/utils/seo'

const title = 'Projets & Études de cas — Abhay Jadhav'
const description =
  'Études de cas d’Abhay Jadhav : SSNLC.IN, InterviewIQ.AI, KisanPool et une infrastructure VPS auto-hébergée. Découvrez les projets et leur stack.'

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
      buildBreadcrumbSchema('/fr/work', [
        { name: 'Accueil', path: '/fr' },
        { name: 'Projets', path: '/fr/work' },
      ]),
    ],
  }),
)
</script>
