<template>
  <WritingView locale="en" :slug="String($route.params.slug)" />
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { getWritings } from '~/data/portfolio'

const route = useRoute()
const slug = String(route.params.slug || 'words-about-ai')
const article = getWritings('en')[slug] || getWritings('en')['words-about-ai']

useHead({
  htmlAttrs: { lang: 'en' },
  title: `${article.title}, Abhay Jadhav`,
})
</script>
