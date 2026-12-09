<template>
  <AboutView locale="fr" />
</template>

<script setup lang="ts">
import { buildPersonSchema, buildProfilePageSchema, buildSeoHead } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/about',
    alternateEnPath: '/about',
    alternateFrPath: '/fr/about',
    ogType: 'profile',
    title: 'À propos d’Abhay Jadhav — Développeur Full-Stack à Pune, Inde',
    description:
      'Développeur Full-Stack et étudiant en génie informatique à Pune, Maharashtra, spécialisé en React, Next.js, Node.js, Python FastAPI et Docker.',
    schemas: [
      buildProfilePageSchema('fr'),
      buildPersonSchema('fr'),
    ],
  }),
)
</script>
