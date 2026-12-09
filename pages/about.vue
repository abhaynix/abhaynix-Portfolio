<template>
  <AboutView locale="en" />
</template>

<script setup lang="ts">
import { buildPersonSchema, buildProfilePageSchema, buildSeoHead } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/about',
    alternateEnPath: '/about',
    alternateFrPath: '/fr/about',
    ogType: 'profile',
    title: 'About Abhay Jadhav — Full-Stack Developer in Pune, India',
    description:
      'Full-Stack Developer and B.E. Computer Engineering student in Pune, Maharashtra specializing in React, Next.js, Node.js, Python FastAPI, and Docker.',
    schemas: [
      buildProfilePageSchema('en'),
      buildPersonSchema('en'),
    ],
  }),
)
</script>
