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
    title: 'Abhay Jadhav — Full-Stack Developer & Computer Engineering Student',
    description:
      'Abhay Jadhav is a Full-Stack Developer from Maharashtra, India, building modern web applications, AI integrations, and reliable deployment infrastructure.',
    schemas: [
      buildPersonSchema('en'),
      buildWebsiteSchema('en'),
    ],
  }),
)
</script>
