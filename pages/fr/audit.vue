<template>
  <AuditView locale="fr" />
</template>

<script setup lang="ts">
import { buildBreadcrumbSchema, buildPersonSchema, buildSeoHead, toAbsoluteUrl } from '~/utils/seo'

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/audit',
    alternateEnPath: '/audit',
    alternateFrPath: '/fr/audit',
    title: 'Audit web & système gratuit | Abhay Jadhav',
    description:
      'Demandez un audit gratuit de votre application web ou API REST : performances, authentification, en-têtes CORS/CSP et cache. Envoyez votre URL.',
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
      buildBreadcrumbSchema('/fr/audit', [
        { name: 'Accueil', path: '/fr' },
        { name: 'Audit gratuit', path: '/fr/audit' },
      ]),
    ],
  }),
)
</script>
