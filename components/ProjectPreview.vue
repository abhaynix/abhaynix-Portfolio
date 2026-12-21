<!-- A small faux product surface per project: a few real strings, one motion. -->
<template>
  <div class="pv" aria-hidden="true">
    <div class="pv-bar"><i /><i /><i /><span>{{ view.title }}</span></div>
    <ul class="pv-rows">
      <li v-for="(row, i) in view.rows" :key="row" :style="{ '--i': i }">
        <span class="pv-mark" />{{ row }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ slug: string }>()

const VIEWS: Record<string, { title: string; rows: string[] }> = {
  ssnlc: { title: 'ssnlc.in/admin', rows: ['Admissions inquiry', 'Announcements', 'Important links'] },
  interviewiq: { title: 'InterviewIQ.AI', rows: ['resume.pdf', 'Job description', 'Interview questions'] },
  kisanpool: { title: 'KisanPool', rows: ['Produce pickup', 'Verified vehicle', 'Shared trip'] },
  photostudio: { title: 'Photo Studio', rows: ['Upload', 'Cloudflare R2', 'Cloud Firestore'] },
  'vps-infra': { title: '~/vps', rows: ['docker compose up -d', 'traefik: routes', 'TLS: Let’s Encrypt'] },
}

const view = computed(() => VIEWS[props.slug] ?? { title: props.slug, rows: [] })
</script>

<style scoped>
.pv {
  width: 100%;
  overflow: hidden;
  border: var(--hairline);
  border-radius: 10px 10px 0 0;
  border-bottom: 0;
  background: var(--color-bg);
  font: 12px var(--font-geist-mono);
}

.pv-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  border-bottom: var(--hairline);
  color: var(--color-text-muted);
}

.pv-bar i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-border-glass-mid);
}

.pv-bar span {
  margin-left: 6px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.pv-rows {
  margin: 0;
  padding: 8px 12px 16px;
  list-style: none;
}

.pv-rows li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 0;
  color: var(--color-text-soft);
  white-space: nowrap;
}

.pv-mark {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--color-accent);
  opacity: 0.3;
  animation: pv-step 6s var(--ease-out) calc(var(--i) * 1.2s) infinite;
}

@keyframes pv-step {
  0%, 30%, 100% { opacity: 0.3; transform: scale(1); }
  8%, 20% { opacity: 1; transform: scale(1.25); }
}

@media (prefers-reduced-motion: reduce) {
  .pv-mark {
    animation: none;
    opacity: 0.8;
  }
}
</style>
