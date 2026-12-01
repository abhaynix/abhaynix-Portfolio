<template>
  <div ref="rootRef" class="app-root">
  <main class="er">
    <nav class="er-top">
      <NuxtLink to="/" class="er-back">← BACK</NuxtLink>
    </nav>

    <div class="er-body">
      <p class="er-eyebrow">EXPERIMENT 01</p>
      <h1 class="er-title">Ambient Radio</h1>

      <div class="er-synth">
        <div class="er-screen">
          <div class="er-freq">{{ freq.toFixed(1) }} MHz</div>
          <div class="er-bars">
            <span
              v-for="i in 16"
              :key="i"
              :style="{
                height: playing ? `${22 + ((i * 17 + tick) % 72)}%` : '18%',
                opacity: playing ? 0.9 : 0.35,
              }"
            />
          </div>
        </div>

        <div class="er-controls">
          <button type="button" class="er-btn" :disabled="starting" @click="togglePlay">
            {{ starting ? 'Tuning…' : playing ? 'Pause signal' : 'Play signal' }}
          </button>
          <input
            v-model.number="freq"
            type="range"
            min="88"
            max="108"
            step="0.2"
            aria-label="Frequency"
          />
        </div>
        <p v-if="audioError" class="er-error" role="status">Audio playback is not available in this browser.</p>
      </div>
    </div>
    </main>

    <SiteDock locale="en" active-tab="none" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { createEntranceContext } from '~/utils/motion'
import { createRadioController } from '~/utils/radioAudio.mjs'

useHead({ htmlAttrs: { lang: 'en' }, title: 'Radio Experiment, Abhay Jadhav' })

const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.er-eyebrow, .er-title, .er-synth')
})

const playing = ref(false)
const freq = ref(98.4)
const tick = ref(0)
const audioError = ref(false)
const starting = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const radio = createRadioController({
  onStateChange(state) {
    playing.value = state.playing
    starting.value = state.starting
    audioError.value = state.audioError
    if (state.playing && !timer) {
      timer = setInterval(() => {
        tick.value = (tick.value + 7) % 100
      }, 120)
    } else if (!state.playing && timer) {
      clearInterval(timer)
      timer = null
    }
  },
})

watch(freq, value => {
  radio.tuneFrequency(value)
})

function togglePlay() {
  return radio.togglePlay(freq.value)
}

onBeforeUnmount(() => {
  cleanup()
  if (timer) clearInterval(timer)
  timer = null
  radio.dispose()
})
</script>

<style scoped>
.er {
  background: var(--color-bg);
  color: var(--color-text-primary);
  min-height: 100dvh;
  padding: 96px 16px 140px;
  position: relative;
}

.er-top {
  position: absolute;
  top: 20px;
  left: 24px;
}

.er-back {
  font-family: var(--font-geist-mono);
  font-size: 11px;
  color: var(--color-text-dim);
  text-decoration: none;
}

.er-back:hover {
  color: var(--color-text-primary);
}

.er-body {
  max-width: 540px;
  margin: 0 auto;
}

.er-eyebrow {
  font-family: var(--font-geist-mono);
  font-size: 11px;
  color: var(--color-phosphor-85);
  margin: 0 0 8px;
}

.er-title {
  margin: 0 0 28px;
  font-size: 32px;
  font-weight: 500;
}

.er-synth {
  border-radius: 16px;
  border: 1px solid var(--color-border-glass-strong);
  background: linear-gradient(#1a1a1d, #111113);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.er-screen {
  border-radius: 10px;
  background: #07090b;
  border: 1px solid var(--color-border-soft);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.er-freq {
  font-family: var(--font-geist-mono);
  font-size: 18px;
  color: var(--color-accent);
}

.er-bars {
  height: 72px;
  display: flex;
  align-items: flex-end;
  gap: 6px;
}

.er-bars span {
  flex: 1;
  border-radius: 2px;
  background: var(--color-accent);
  transition: height 0.12s ease-out;
}

.er-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.er-btn {
  padding: 10px 18px;
  min-height: 44px;
  border-radius: 999px;
  border: 1px solid var(--color-border-glass-strong);
  background: var(--color-surface-raised-bottom);
  color: var(--color-text-primary);
  cursor: pointer;
  font-size: 13px;
  transition: border-color 0.2s ease-out, background-color 0.2s ease-out, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .er-btn:hover {
    border-color: var(--color-phosphor-40);
    background: var(--color-surface-raised-top);
    transform: translateY(-1px);
  }
}

.er-btn:active {
  transform: scale(0.97);
}

.er-controls input {
  flex: 1;
  accent-color: var(--color-accent);
}

.er-error {
  margin: 0;
  color: var(--color-status-error);
  font-size: 13px;
}
</style>
