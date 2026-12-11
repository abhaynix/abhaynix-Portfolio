<template>
  <ServicesView locale="fr" />
</template>

<script setup lang="ts">
import { SERVICES_COPY } from '~/data/services'
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHowToSchema,
  buildPersonSchema,
  buildProfessionalServiceSchema,
  buildSeoHead,
} from '~/utils/seo'

const copy = SERVICES_COPY['fr']

useHead(
  buildSeoHead({
    locale: 'fr',
    path: '/fr/services',
    alternateEnPath: '/services',
    alternateFrPath: '/fr/services',
    title: 'Services Full-Stack, IA & DevOps | Abhay Jadhav',
    description:
      'Développement web full-stack, intégrations IA Gemini et Groq et déploiement Docker sur VPS par Abhay Jadhav. Voir la méthode et la FAQ, puis demander un audit.',
    schemas: [
      buildProfessionalServiceSchema('fr'),
      buildPersonSchema('fr'),
      buildHowToSchema('fr', '/fr/services', copy.processName, copy.processDescription, copy.processSteps),
      buildFaqSchema('fr', '/fr/services', copy.faqs),
      buildBreadcrumbSchema('/fr/services', [
        { name: 'Accueil', path: '/fr' },
        { name: 'Services', path: '/fr/services' },
      ]),
    ],
  }),
)
</script>
