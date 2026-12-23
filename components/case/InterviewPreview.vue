<!-- Session mockup. Limits and scoring criteria match interview.exdevx.in; the question is a sample. -->
<template>
  <div class="ip">
    <div class="ip-bar"><i /><i /><i /><span>interview.exdevx.in</span></div>
    <div class="ip-grid">
      <section class="ip-card">
        <h3>{{ t.parser }}</h3>
        <p class="ip-mono">resume.pdf</p>
        <p>{{ t.limit }}</p>
        <ul class="ip-chips"><li>React</li><li>Node.js</li><li>MongoDB</li><li>Docker</li></ul>
      </section>
      <section class="ip-card ip-session">
        <h3>{{ t.session }}</h3>
        <div class="ip-wave" aria-hidden="true">
          <i v-for="(h, i) in bars" :key="i" :style="{ '--h': h, '--i': i }" />
        </div>
        <p class="ip-q"><b>{{ t.sample }}</b> “{{ t.question }}”</p>
        <p class="ip-mono">{{ t.answer }}</p>
      </section>
      <section class="ip-card">
        <h3>{{ t.generator }}</h3>
        <p>{{ t.count }}</p>
        <p class="ip-mono">{{ t.rounds }}</p>
        <ul class="ip-scores">
          <li v-for="s in t.scores" :key="s">{{ s }}<span>/10</span></li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Locale } from '~/data/types'

const props = defineProps<{ locale: Locale }>()
const bars = Array.from({ length: 36 }, (_, i) => (0.25 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)) * 0.75).toFixed(2))

const t = computed(() => props.locale === 'fr'
  ? {
      parser: 'Analyse du CV PDF', limit: 'PDF textuel, 5 Mo maximum', session: 'Session d’entretien IA', sample: 'Exemple :',
      question: 'Expliquez une décision technique prise dans l’un de vos projets.', answer: 'Réponse à la voix ou au clavier',
      generator: 'Générateur de questions', count: 'Cinq questions chronométrées, dont au moins deux sur vos projets.',
      rounds: 'Technique · Comportemental · System design',
      scores: ['Exactitude', 'Pertinence', 'Exhaustivité', 'Communication', 'Assurance'],
    }
  : {
      parser: 'Resume PDF Parser', limit: 'Text-based PDF, up to 5 MB', session: 'AI Interview Session', sample: 'Sample:',
      question: 'Walk me through a technical decision in one of your projects.', answer: 'Answer by voice or text',
      generator: 'Question Generator', count: 'Five timed questions, at least two about your own projects.',
      rounds: 'Technical · Behavioral · System design',
      scores: ['Accuracy', 'Relevance', 'Completeness', 'Communication', 'Confidence'],
    })
</script>

<style scoped>
.ip-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--color-border-glass, #ffffff14); background: #151515; }
.ip-bar i { width: 9px; height: 9px; border-radius: 50%; background: #ffffff2e; }
.ip-bar span { margin-left: 8px; font: 11px var(--font-geist-mono, monospace); }
.ip-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr); gap: 12px; padding: 16px; }
.ip-card { min-width: 0; padding: 16px; border: 1px solid var(--color-border-glass, #ffffff14); border-radius: 12px; background: var(--color-surface-card, #ffffff0d); font-size: 12px; }
.ip-card h3 { margin: 0 0 10px; color: var(--color-text-primary, #fafafa); font-size: 13px; }
.ip-card p { margin: 0 0 10px; }
.ip-mono { font: 11px var(--font-geist-mono, monospace); }
.ip-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
.ip-chips li { padding: 2px 9px; border: 1px solid var(--color-border-glass, #ffffff14); border-radius: 999px; }
.ip-session { text-align: center; }
.ip-wave { display: flex; align-items: center; justify-content: center; gap: 3px; height: 72px; margin-bottom: 10px; }
.ip-wave i { flex: 1; max-width: 4px; height: 100%; border-radius: 2px; background: var(--color-accent, #78beff); transform: scaleY(var(--h)); animation: ip-wave 1.3s ease-in-out calc(var(--i) * -0.11s) infinite alternate; }
@keyframes ip-wave { from { transform: scaleY(calc(var(--h) * 0.3)); } to { transform: scaleY(var(--h)); } }
.ip-q b { color: var(--color-accent, #78beff); }
.ip-scores { margin: 0; padding: 0; list-style: none; }
.ip-scores li { display: flex; justify-content: space-between; gap: 8px; padding: 3px 0; border-top: 1px solid #ffffff0a; }
@media (max-width: 800px) { .ip-grid { grid-template-columns: minmax(0, 1fr); } .ip-session { order: -1; } }
@media (prefers-reduced-motion: reduce) { .ip-wave i { animation: none !important; } }
</style>
