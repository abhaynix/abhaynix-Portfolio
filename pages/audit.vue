<template>
  <AuditView locale="en" />
</template>

<script setup lang="ts">
import { buildPersonSchema, buildSeoHead, toAbsoluteUrl } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/audit',
    alternateEnPath: '/audit',
    alternateFrPath: '/fr/audit',
    title: 'Free Web & System Audit — Performance & Security | Abhay Jadhav',
    description:
      'Request a free technical audit of your web app or REST API covering frontend performance, auth, CORS/CSP headers, Docker setup, and CDN caching.',
    schemas: [
      {
        '@type': 'ContactPage',
        '@id': `${toAbsoluteUrl('/audit')}#contact`,
        url: toAbsoluteUrl('/audit'),
        name: 'Free Web & System Audit — Abhay Jadhav',
        inLanguage: 'en-US',
        mainEntity: { '@id': 'https://abhay.runs-on.dev/#person' },
      },
      buildPersonSchema('en'),
    ],
  }),
)
</script>
