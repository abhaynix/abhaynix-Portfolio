<template>
  <WorkDetailView locale="en" :slug="slug" />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { CASE_STUDIES } from '~/data/home'
import { getLocalizedProject } from '~/data/work'
import { buildBreadcrumbSchema, buildPersonSchema, buildProjectSchema, buildSeoHead } from '~/utils/seo'

const route = useRoute()
const slug = String(route.params.slug || '')

if (!CASE_STUDIES[slug]) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const study = getLocalizedProject(slug, 'en')
const path = `/work/${study.slug}`

useHead(
  buildSeoHead({
    locale: 'en',
    path,
    alternateEnPath: `/work/${study.slug}`,
    alternateFrPath: `/fr/work/${study.slug}`,
    title: study.seoTitle,
    description: study.seoDescription,
    schemas: [
      buildProjectSchema(study, 'en', path),
      buildPersonSchema('en'),
      buildBreadcrumbSchema(path, [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/work' },
        { name: study.name, path },
      ]),
    ],
  }),
)
</script>
