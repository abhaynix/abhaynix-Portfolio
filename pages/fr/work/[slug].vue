<template>
  <WorkDetailView locale="fr" :slug="slug" />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { CASE_STUDIES } from '~/data/home'
import { getLocalizedProject } from '~/data/work'
import { buildBreadcrumbSchema, buildPersonSchema, buildProjectSchema, buildSeoHead } from '~/utils/seo'

const route = useRoute()
const slug = String(route.params.slug || '')

if (!CASE_STUDIES[slug]) {
  throw createError({ statusCode: 404, statusMessage: 'Projet introuvable', fatal: true })
}

const study = getLocalizedProject(slug, 'fr')
const path = `/fr/work/${study.slug}`

useHead(
  buildSeoHead({
    locale: 'fr',
    path,
    alternateEnPath: `/work/${study.slug}`,
    alternateFrPath: `/fr/work/${study.slug}`,
    title: study.seoTitle,
    description: study.seoDescription,
    schemas: [
      buildProjectSchema(study, 'fr', path),
      buildPersonSchema('fr'),
      buildBreadcrumbSchema(path, [
        { name: 'Accueil', path: '/fr' },
        { name: 'Projets', path: '/fr/work' },
        { name: study.name, path },
      ]),
    ],
  }),
)
</script>
