<template>
  <ServicesView locale="en" />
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

const copy = SERVICES_COPY['en']

useHead(
  buildSeoHead({
    locale: 'en',
    path: '/services',
    alternateEnPath: '/services',
    alternateFrPath: '/fr/services',
    title: 'Full-Stack, AI & DevOps Services | Abhay Jadhav',
    description:
      'Full-stack web development, Gemini and Groq AI integrations and Docker VPS deployment by Abhay Jadhav. See the process and FAQ, then request a free audit.',
    schemas: [
      buildProfessionalServiceSchema('en'),
      buildPersonSchema('en'),
      buildHowToSchema('en', '/services', copy.processName, copy.processDescription, copy.processSteps),
      buildFaqSchema('en', '/services', copy.faqs),
      buildBreadcrumbSchema('/services', [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]),
    ],
  }),
)
</script>
