<template>
  <AuditView locale="fr" />
</template>

<script setup lang="ts">
import { buildPersonSchema, buildSeoHead, toAbsoluteUrl } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/audit',
    alternateEnPath: '/audit',
    alternateFrPath: '/fr/audit',
    title: 'Audit Web & Système Gratuit — Performance & Sécurité | Abhay Jadhav',
    description:
      'Demandez un audit technique gratuit de votre application web ou API REST : performances frontend, authentification, en-têtes CORS/CSP, Docker et cache CDN.',
    schemas: [
      {
        '@type': 'ContactPage',
        '@id': `${toAbsoluteUrl('/fr/audit')}#contact`,
        url: toAbsoluteUrl('/fr/audit'),
        name: 'Audit Web & Système Gratuit — Abhay Jadhav',
        inLanguage: 'fr-FR',
        mainEntity: { '@id': 'https://abhay.runs-on.dev/#person' },
      },
      buildPersonSchema('fr'),
    ],
  }),
)
</script>
