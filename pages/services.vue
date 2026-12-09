<template>
  <ServicesView locale="en" />
</template>

<script setup lang="ts">
import { buildPersonSchema, buildProfessionalServiceSchema, buildSeoHead } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/services',
    alternateEnPath: '/services',
    alternateFrPath: '/fr/services',
    title: 'Services — Full-Stack Web, AI & Docker DevOps | Abhay Jadhav',
    description:
      'Full-stack web development with React and Next.js, Node.js and FastAPI REST APIs, Gemini and Groq AI workflows, and Docker Linux VPS deployment.',
    schemas: [
      buildProfessionalServiceSchema('en'),
      buildPersonSchema('en'),
    ],
  }),
)
</script>
