<template>
  <HomeView locale="fr" />
</template>

<script setup lang="ts">
import { buildPersonSchema, buildSeoHead, buildWebsiteSchema } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr',
    alternateEnPath: '/',
    alternateFrPath: '/fr',
    title: 'Abhay Jadhav — Développeur Full-Stack & Étudiant en Informatique',
    description:
      'Abhay Jadhav est développeur Full-Stack au Maharashtra, en Inde : applications web modernes, intégrations IA et infrastructure Docker sur VPS Linux.',
    schemas: [
      buildPersonSchema('fr'),
      buildWebsiteSchema('fr'),
    ],
  }),
)
</script>
