<template>
  <AboutView locale="en" />
</template>

<script setup lang="ts">
import { buildBreadcrumbSchema, buildPersonSchema, buildProfilePageSchema, buildSeoHead } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/about',
    alternateEnPath: '/about',
    alternateFrPath: '/fr/about',
    ogType: 'profile',
    title: 'About Abhay Jadhav — Full-Stack Developer, Pune',
    description:
      'Full-Stack Developer and B.E. Computer Engineering student in Pune specializing in React, Next.js, Node.js, FastAPI and Docker. Read his background and skills.',
    schemas: [
      buildProfilePageSchema('en'),
      buildPersonSchema('en'),
      buildBreadcrumbSchema('/about', [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  }),
)
</script>
