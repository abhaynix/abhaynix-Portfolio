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
    title: 'Abhay Jadhav — Développeur Full-Stack à Pune, Inde',
    description:
      'Abhay Jadhav, développeur Full-Stack à Pune (Inde) : applications web, intégrations IA et infrastructure Docker sur VPS. Voir ses projets ou demander un audit.',
    schemas: [
      buildPersonSchema('fr'),
      buildWebsiteSchema('fr'),
    ],
  }),
)
</script>
