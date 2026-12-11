<template>
  <AuditView locale="en" />
</template>

<script setup lang="ts">
import { buildBreadcrumbSchema, buildPersonSchema, buildSeoHead, toAbsoluteUrl } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/audit',
    alternateEnPath: '/audit',
    alternateFrPath: '/fr/audit',
    title: 'Free Web & System Audit | Abhay Jadhav',
    description:
      'Request a free audit of your web app or REST API covering performance, auth, CORS/CSP headers and caching. Send your URL to get specific fixes.',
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
      buildBreadcrumbSchema('/audit', [
        { name: 'Home', path: '/' },
        { name: 'Free audit', path: '/audit' },
      ]),
    ],
  }),
)
</script>
