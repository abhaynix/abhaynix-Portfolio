<template>
  <AboutView locale="fr" />
</template>

<script setup lang="ts">
import { buildBreadcrumbSchema, buildPersonSchema, buildProfilePageSchema, buildSeoHead } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/about',
    alternateEnPath: '/about',
    alternateFrPath: '/fr/about',
    ogType: 'profile',
    title: 'À propos d’Abhay Jadhav — Développeur Full-Stack',
    description:
      'Développeur Full-Stack et étudiant en génie informatique à Pune, spécialisé en React, Next.js, Node.js, FastAPI et Docker. Voir son parcours.',
    schemas: [
      buildProfilePageSchema('fr'),
      buildPersonSchema('fr'),
      buildBreadcrumbSchema('/fr/about', [
        { name: 'Accueil', path: '/fr' },
        { name: 'À propos', path: '/fr/about' },
      ]),
    ],
  }),
)
</script>
