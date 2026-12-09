<template>
  <ServicesView locale="fr" />
</template>

<script setup lang="ts">
import { buildPersonSchema, buildProfessionalServiceSchema, buildSeoHead } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/services',
    alternateEnPath: '/services',
    alternateFrPath: '/fr/services',
    title: 'Services — Développement Web, IA & Docker DevOps | Abhay Jadhav',
    description:
      'Développement web full-stack (React, Next.js, Node.js, FastAPI), intégrations IA (Gemini, Groq) et déploiement Docker sur VPS Linux par Abhay Jadhav.',
    schemas: [
      buildProfessionalServiceSchema('fr'),
      buildPersonSchema('fr'),
    ],
  }),
)
</script>
