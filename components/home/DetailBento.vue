<template>
  <section class="detail bento" :aria-label="`${copy.stack}, ${copy.notes}, ${copy.contact}`">
    <div class="tile box stack" data-bento>
      <h2 class="micro">{{ copy.stack }}</h2>
      <dl>
        <div v-for="group in STACK" :key="group.en" class="row">
          <dt class="micro">{{ group[locale] }}</dt>
          <dd>{{ group.items.join(' · ') }}</dd>
        </div>
      </dl>
    </div>

    <div class="tile box notes" data-bento>
      <h2 class="micro">{{ copy.notes }}</h2>
      <ul>
        <li v-for="note in notes" :key="note.slug">
          <NuxtLink :to="`${base}/writings/${note.slug}`" class="note">
            <time class="micro" :datetime="note.published">{{ formatDate(note.published, locale) }}</time>
            <span>{{ note.title }}</span>
          </NuxtLink>
        </li>
      </ul>
      <NuxtLink :to="`${base}/writings`" class="more">{{ copy.allNotes }} →</NuxtLink>
    </div>

    <div class="tile box contact" data-bento>
      <h2 class="micro">{{ copy.contact }}</h2>
      <p class="open"><span class="live" aria-hidden="true" />{{ copy.open }}</p>
      <ul>
        <li><a :href="`mailto:${dock.emailValue}`">{{ dock.emailLabel }}</a></li>
        <li><a :href="dock.githubUrl" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
        <li><a :href="dock.linkedinUrl" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
        <li><a :href="EXDEVX_URL" target="_blank" rel="noopener noreferrer">{{ copy.via }} ↗</a></li>
        <li><NuxtLink :to="`${base}/audit`">{{ copy.audit }} →</NuxtLink></li>
      </ul>
    </div>

    <div v-if="!failed" class="tile box activity" data-bento :aria-busy="!graph">
      <h2 class="micro">{{ copy.activity }}</h2>
      <ContributionGraph v-if="graph" class="t-reveal" :locale="locale" :total="graph.total" :days="graph.days" />
      <span v-else class="t-skel skel" aria-hidden="true" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import ContributionGraph from '~/components/ContributionGraph.vue'
import { DOCK_META } from '~/data/dock'
import { EXDEVX_URL, STACK, bentoCopy } from '~/data/homeBento'
import type { Locale } from '~/data/types'
import { getWritings } from '~/data/writings'
import { formatDate } from '~/utils/fieldNotes'

const props = defineProps<{ locale: Locale }>()
const base = computed(() => (props.locale === 'fr' ? '/fr' : ''))
const copy = computed(() => bentoCopy(props.locale))
const dock = computed(() => DOCK_META[props.locale])
const notes = computed(() => Object.values(getWritings(props.locale)).slice(0, 3))

// Client only, so the prerendered page never waits on GitHub. Dropped on failure.
const graph = ref<{ total: number; days: Array<{ date: string; level: number }> } | null>(null)
const failed = ref(false)

onMounted(async () => {
  try {
    const data = await $fetch<typeof graph.value>('/api/gh-contributions')
    if (data && Array.isArray(data.days)) graph.value = data
    else failed.value = true
  } catch {
    failed.value = true
  }
})
</script>

<style scoped>
.detail { padding: var(--bento-gap) 0 24px; }
.box { display: flex; flex-direction: column; gap: 16px; padding: var(--tile-pad); }
.stack { grid-column: span 5; }
.notes { grid-column: span 4; }
.contact { grid-column: span 3; }
.activity { grid-column: 1 / -1; }

h2, dl, dd, ul, p { margin: 0; }
ul { padding: 0; list-style: none; }

.row { display: grid; grid-template-columns: 80px minmax(0, 1fr); gap: 12px; padding: 12px 0; border-top: 1px solid var(--border-subtle); }
.row dd { font-size: 14px; line-height: 1.55; color: var(--text-primary); }
.row dt { padding-top: 3px; }

.note { display: grid; gap: 6px; padding: 12px 0; border-top: 1px solid var(--border-subtle); color: var(--text-primary); font-size: 15px; line-height: 1.45; text-decoration: none; }
.notes .more { margin-top: auto; align-self: flex-start; }

.open { display: flex; align-items: baseline; gap: 8px; font-size: 14px; line-height: 1.5; color: var(--text-primary); }
.live { flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--color-status-success); }
.contact a { display: flex; align-items: center; min-height: 44px; border-top: 1px solid var(--border-subtle); color: var(--text-secondary); font-size: 14px; text-decoration: none; transition: color 0.18s var(--ease-out); }

.skel { display: block; height: 150px; }

@media (hover: hover) and (pointer: fine) {
  .note:hover, .contact a:hover { color: var(--accent-primary); }
}

@media (max-width: 960px) {
  .stack { grid-column: 1 / -1; }
  .notes, .contact { grid-column: span 6; }
}

@media (max-width: 700px) {
  .notes, .contact { grid-column: 1 / -1; }
}
</style>
