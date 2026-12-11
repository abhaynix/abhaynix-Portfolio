<template>
  <HomeView locale="en" />
</template>

<script setup lang="ts">
import { buildPersonSchema, buildSeoHead, buildWebsiteSchema } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/',
    alternateEnPath: '/',
    alternateFrPath: '/fr',
    title: 'Abhay Jadhav — Full-Stack Developer in Pune, India',
    description:
      'Abhay Jadhav is a Full-Stack Developer in Pune, India building web apps, AI integrations and Docker VPS infrastructure. See his work or request a free audit.',
    schemas: [
      buildPersonSchema('en'),
      buildWebsiteSchema('en'),
    ],
  }),
)
</script>
