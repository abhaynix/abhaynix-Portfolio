<template>
  <WritingView locale="fr" :slug="String($route.params.slug)" />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { getWritings } from '~/data/portfolio'

const route = useRoute()
const slug = String(route.params.slug || 'words-about-ai')
const article = getWritings('fr')[slug] || getWritings('fr')['words-about-ai']

useHead({
  htmlAttrs: { lang: 'fr' },
  title: `${article.title}, Abhay Jadhav`,
})
</script>
