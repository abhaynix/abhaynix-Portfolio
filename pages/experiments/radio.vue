<template>
  <div ref="rootRef" class="app-root">
    <main class="rd-page">
      <nav class="rd-top" aria-label="Page navigation">
        <NuxtLink to="/" class="rd-back">← BACK</NuxtLink>
        <span class="rd-model-code">UNIT // RM-01 · FM SYNTH</span>
      </nav>

      <div class="rd-stage">
        <!-- Tactile Matte-Black Braun / Dieter Rams Hardware Radio -->
        <section class="rd-chassis" :class="{ 'is-powered': playing }" aria-label="Interactive FM Radio Hardware">
          <!-- Recessed Glass FM Dial Window -->
          <div class="rd-dial-bezel">
            <div
              class="rd-dial-glass"
              @pointerdown="onDialScrubStart"
              @pointermove="onDialScrubMove"
              @pointerup="onDialScrubEnd"
              @pointercancel="onDialScrubEnd"
            >
              <div class="rd-dial-header">
                <span class="rd-band">FM · MHz</span>
                <span class="rd-readout">
                  <strong>{{ freq.toFixed(1) }}</strong>
                  <span class="rd-station-tag">
                    {{ activeStation ? activeStation.name : (playing ? 'CARRIER STATIC' : 'STANDBY') }}
                  </span>
                </span>
              </div>

              <div class="rd-scale-wrap">
                <div class="rd-scale-nums" aria-hidden="true">
                  <span v-for="mark in dialMarks" :key="mark">{{ mark }}</span>
                </div>

                <div class="rd-scale-ticks" aria-hidden="true">
                  <span
                    v-for="idx in 41"
                    :key="idx"
                    class="rd-tick"
                    :class="{ 'is-major': (idx - 1) % 4 === 0 }"
                  />
                  <!-- Station locator pips -->
                  <span
                    v-for="st in stations"
                    :key="st.mhz"
                    class="rd-station-pip"
                    :class="{ 'is-locked': activeStation?.mhz === st.mhz }"
                    :style="{ left: `${mhzToDialPercent(st.mhz)}%` }"
                    :title="`${st.mhz.toFixed(1)} MHz · ${st.name}`"
                  />
                </div>

                <!-- Glowing Amber-White Tuning Needle -->
                <div
                  class="rd-needle"
                  :style="{ left: `${dialPercent}%` }"
                  aria-hidden="true"
                />
              </div>

              <div class="rd-glass-sheen" aria-hidden="true" />
            </div>
          </div>

          <!-- Lower Control Deck: Perforated Speaker | Power + Vol/Tone | Big Tune Wheel -->
          <div class="rd-deck">
            <!-- Bottom-Left: Perforated Dot-Matrix Speaker Grille -->
            <div class="rd-speaker-col">
              <div class="rd-speaker-grille" :class="{ 'is-vibrating': playing }" aria-hidden="true">
                <span v-for="n in 88" :key="n" class="rd-hole" />
              </div>

              <div class="rd-power-row">
                <button
                  type="button"
                  class="rd-power-btn"
                  :class="{ 'is-on': playing }"
                  :disabled="starting"
                  :aria-pressed="playing"
                  @click="togglePlay"
                >
                  <span class="rd-led" :class="{ 'is-on': playing }" aria-hidden="true" />
                  <span>{{ starting ? 'TUNING…' : playing ? 'POWER ON' : 'POWER' }}</span>
                </button>
              </div>
            </div>

            <!-- Bottom-Center: Rotary Volume & Tone Knobs -->
            <div class="rd-knobs-col">
              <div class="rd-knob-unit">
                <div
                  class="rd-knob rd-knob-sm"
                  :style="{ '--knob-rot': `${volumeDeg}deg` }"
                  @pointerdown="startKnobDrag('volume', $event)"
                  @wheel.prevent="onKnobWheel('volume', $event)"
                >
                  <div class="rd-knob-cap">
                    <span class="rd-knob-indicator" aria-hidden="true" />
                  </div>
                </div>
                <label class="rd-knob-label" for="rd-vol-input">VOLUME</label>
                <input
                  id="rd-vol-input"
                  v-model.number="volume"
                  type="range"
                  min="0"
                  max="1"
                  step="0.02"
                  class="rd-sr-slider"
                  aria-label="Volume"
                />
              </div>

              <div class="rd-knob-unit">
                <div
                  class="rd-knob rd-knob-sm"
                  :style="{ '--knob-rot': `${toneDeg}deg` }"
                  @pointerdown="startKnobDrag('tone', $event)"
                  @wheel.prevent="onKnobWheel('tone', $event)"
                >
                  <div class="rd-knob-cap">
                    <span class="rd-knob-indicator" aria-hidden="true" />
                  </div>
                </div>
                <label class="rd-knob-label" for="rd-tone-input">TONE</label>
                <input
                  id="rd-tone-input"
                  v-model.number="tone"
                  type="range"
                  min="0"
                  max="1"
                  step="0.02"
                  class="rd-sr-slider"
                  aria-label="Tone"
                />
              </div>
            </div>

            <!-- Bottom-Right: Oversized TUNE Dial Knob -->
            <div class="rd-tune-col">
              <div class="rd-knob-unit">
                <div
                  class="rd-knob rd-knob-lg"
                  :style="{ '--knob-rot': `${tuneDeg}deg` }"
                  @pointerdown="startKnobDrag('tune', $event)"
                  @wheel.prevent="onKnobWheel('tune', $event)"
                >
                  <div class="rd-knob-cap rd-knob-cap-lg">
                    <span class="rd-dimple" aria-hidden="true" />
                  </div>
                </div>
                <label class="rd-knob-label" for="rd-tune-input">TUNE</label>
                <input
                  id="rd-tune-input"
                  v-model.number="freq"
                  type="range"
                  :min="RADIO_MIN_MHZ"
                  :max="RADIO_MAX_MHZ"
                  step="0.2"
                  class="rd-sr-slider"
                  aria-label="Tune frequency"
                />
              </div>
            </div>
          </div>
        </section>

        <!-- Minimal Centered Caption & Station Presets Underneath -->
        <div class="rd-caption">
          <h1 class="rd-title">Radio</h1>
          <p class="rd-sub">
            {{ activeStation ? `${activeStation.mhz.toFixed(1)} MHz · ${activeStation.note}` : 'Drag TUNE dial or scrub the glass scale · 88–108 MHz' }}
          </p>

          <div class="rd-presets" role="group" aria-label="Station presets">
            <button
              v-for="st in stations"
              :key="st.mhz"
              type="button"
              class="rd-preset-btn"
              :class="{ 'is-active': activeStation?.mhz === st.mhz }"
              @click="selectStation(st.mhz)"
            >
              <span>{{ st.mhz.toFixed(1) }}</span>
              <span class="rd-preset-name">{{ st.name }}</span>
            </button>
          </div>

          <p v-if="audioError" class="rd-error" role="status">
            Audio playback is not available in this browser.
          </p>
        </div>
      </div>
    </main>

    <SiteDock locale="en" active-tab="none" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  RADIO_MAX_MHZ,
  RADIO_MIN_MHZ,
  RADIO_STATIONS,
  clamp,
  findNearestStation,
  mhzToDialPercent,
  mhzToTuneKnobDegrees,
  normalizedToKnobDegrees,
} from '~/utils/dossier.mjs'
import { createEntranceContext } from '~/utils/motion'
import { createRadioController } from '~/utils/radioAudio.mjs'

useHead({ htmlAttrs: { lang: 'en' }, title: 'Radio Experiment, Abhay Jadhav' })

const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

const dialMarks = [88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108]
const stations = RADIO_STATIONS

const playing = ref(false)
const starting = ref(false)
const audioError = ref(false)
const freq = ref(92.4)
const volume = ref(0.58)
const tone = ref(0.42)

const dialPercent = computed(() => mhzToDialPercent(freq.value))
const volumeDeg = computed(() => normalizedToKnobDegrees(volume.value))
const toneDeg = computed(() => normalizedToKnobDegrees(tone.value))
const tuneDeg = computed(() => mhzToTuneKnobDegrees(freq.value))
const activeStation = computed(() => findNearestStation(freq.value, 0.5))

const radio = createRadioController({
  onStateChange(state) {
    playing.value = state.playing
    starting.value = state.starting
    audioError.value = state.audioError
  },
})

watch(freq, (value) => {
  radio.tuneFrequency(value)
})

watch(volume, (value) => {
  radio.setVolume(value)
})

watch(tone, (value) => {
  radio.setTone(value)
})

async function togglePlay() {
  await radio.togglePlay(freq.value)
  if (playing.value) {
    radio.setVolume(volume.value)
    radio.setTone(tone.value)
  }
}

async function selectStation(mhz: number) {
  freq.value = mhz
  if (!playing.value && !starting.value) {
    await togglePlay()
  }
}

// Glass scale direct scrubbing
let scrubbing = false
function updateFreqFromDialEvent(e: PointerEvent, el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const pct = clamp((e.clientX - rect.left) / rect.width, 0, 1)
  const raw = RADIO_MIN_MHZ + pct * (RADIO_MAX_MHZ - RADIO_MIN_MHZ)
  freq.value = Math.round(raw * 5) / 5
}

function onDialScrubStart(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  scrubbing = true
  el.setPointerCapture?.(e.pointerId)
  updateFreqFromDialEvent(e, el)
}

function onDialScrubMove(e: PointerEvent) {
  if (!scrubbing) return
  const el = e.currentTarget as HTMLElement | null
  if (!el) return
  updateFreqFromDialEvent(e, el)
}

function onDialScrubEnd() {
  scrubbing = false
}

// Vertical rotary knob dragging
type KnobKind = 'volume' | 'tone' | 'tune'
let activeDrag: { kind: KnobKind; startY: number; startVal: number } | null = null

function onWindowPointerMove(e: PointerEvent) {
  if (!activeDrag) return
  const dy = activeDrag.startY - e.clientY
  if (activeDrag.kind === 'tune') {
    const next = clamp(activeDrag.startVal + dy * 0.08, RADIO_MIN_MHZ, RADIO_MAX_MHZ)
    freq.value = Math.round(next * 5) / 5
  } else if (activeDrag.kind === 'volume') {
    volume.value = Number(clamp(activeDrag.startVal + dy * 0.005, 0, 1).toFixed(2))
  } else if (activeDrag.kind === 'tone') {
    tone.value = Number(clamp(activeDrag.startVal + dy * 0.005, 0, 1).toFixed(2))
  }
}

function onWindowPointerUp() {
  if (!activeDrag) return
  activeDrag = null
  window.removeEventListener('pointermove', onWindowPointerMove)
  window.removeEventListener('pointerup', onWindowPointerUp)
  window.removeEventListener('pointercancel', onWindowPointerUp)
}

function startKnobDrag(kind: KnobKind, e: PointerEvent) {
  e.preventDefault()
  activeDrag = {
    kind,
    startY: e.clientY,
    startVal: kind === 'tune' ? freq.value : kind === 'volume' ? volume.value : tone.value,
  }
  window.addEventListener('pointermove', onWindowPointerMove)
  window.addEventListener('pointerup', onWindowPointerUp)
  window.addEventListener('pointercancel', onWindowPointerUp)
}

function onKnobWheel(kind: KnobKind, e: WheelEvent) {
  const delta = e.deltaY < 0 ? 1 : -1
  if (kind === 'tune') {
    freq.value = Number(clamp(freq.value + delta * 0.2, RADIO_MIN_MHZ, RADIO_MAX_MHZ).toFixed(1))
  } else if (kind === 'volume') {
    volume.value = Number(clamp(volume.value + delta * 0.05, 0, 1).toFixed(2))
  } else if (kind === 'tone') {
    tone.value = Number(clamp(tone.value + delta * 0.05, 0, 1).toFixed(2))
  }
}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.rd-chassis, .rd-caption')
})

onBeforeUnmount(() => {
  cleanup()
  onWindowPointerUp()
  radio.dispose()
})
</script>

<style scoped>
.rd-page {
  background:
    radial-gradient(circle at 50% 34%, rgba(45, 74, 112, 0.14) 0%, rgba(11, 11, 11, 0) 52%),
    var(--color-bg);
  color: var(--color-text-primary);
  min-height: 100dvh;
  padding: 88px 16px 148px;
  display: grid;
  place-items: center;
  position: relative;
}

.rd-top {
  position: absolute;
  top: 18px;
  left: 24px;
  right: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  letter-spacing: 0.06em;
}

.rd-back {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--color-text-dim);
  text-decoration: none;
  transition: color 0.18s ease-out;
}

.rd-back:hover {
  color: var(--color-text-primary);
}

.rd-back:focus-visible,
.rd-power-btn:focus-visible,
.rd-preset-btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.rd-model-code {
  color: var(--color-text-placeholder);
  font-size: 10.5px;
}

.rd-stage {
  width: min(680px, 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
}

/* DIETER RAMS MATTE-BLACK CHASSIS */
.rd-chassis {
  width: 100%;
  border-radius: 22px;
  padding: 20px 22px 24px;
  background:
    linear-gradient(180deg, #1b1c1f 0%, #131416 42%, #0e0f11 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow:
    0 34px 80px rgba(0, 0, 0, 0.78),
    0 6px 20px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    inset 0 -2px 6px rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
  gap: 22px;
  transition: box-shadow 0.35s ease-out;
}

.rd-chassis.is-powered {
  box-shadow:
    0 34px 86px rgba(0, 0, 0, 0.8),
    0 0 42px rgba(96, 170, 255, 0.1),
    inset 0 1px 0 rgba(207, 234, 255, 0.16),
    inset 0 -2px 6px rgba(0, 0, 0, 0.65);
}

/* RECESSED GLASS FM DIAL */
.rd-dial-bezel {
  padding: 5px;
  border-radius: 13px;
  background: linear-gradient(180deg, #090a0c 0%, #17181c 100%);
  box-shadow:
    inset 0 2px 6px rgba(0, 0, 0, 0.9),
    0 1px 0 rgba(255, 255, 255, 0.08);
}

.rd-dial-glass {
  position: relative;
  border-radius: 9px;
  padding: 16px 20px 18px;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(164, 212, 255, 0.08) 0%, rgba(10, 12, 15, 0.96) 65%),
    #080a0d;
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
  cursor: ew-resize;
  user-select: none;
  touch-action: none;
}

.rd-glass-sheen {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(168deg, rgba(255, 255, 255, 0.065) 0%, rgba(255, 255, 255, 0.01) 34%, transparent 35%);
}

.rd-dial-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 14px;
  font-family: var(--font-geist-mono);
}

.rd-band {
  font-size: 10px;
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.42);
}

.rd-readout {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  font-size: 12px;
  color: var(--color-accent);
}

.rd-readout strong {
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: #f3f7fb;
}

.rd-station-tag {
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--color-phosphor-85);
}

.rd-scale-wrap {
  position: relative;
  padding: 2px 0 8px;
}

.rd-scale-nums {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-geist-mono);
  font-size: 10px;
  color: rgba(255, 255, 255, 0.56);
  margin-bottom: 8px;
}

.rd-scale-ticks {
  position: relative;
  height: 24px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  padding-bottom: 4px;
}

.rd-tick {
  width: 1px;
  height: 7px;
  background: rgba(255, 255, 255, 0.2);
}

.rd-tick.is-major {
  height: 15px;
  background: rgba(255, 255, 255, 0.55);
}

.rd-station-pip {
  position: absolute;
  bottom: -4px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  transform: translateX(-50%);
  background: rgba(130, 195, 255, 0.45);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.rd-station-pip.is-locked {
  background: #cfeaff;
  transform: translateX(-50%) scale(1.4);
  box-shadow: 0 0 8px rgba(154, 212, 255, 0.9);
}

.rd-needle {
  position: absolute;
  top: 14px;
  bottom: 2px;
  width: 2px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, #ffdf9a 0%, #ffffff 55%, #8ecaff 100%);
  box-shadow: 0 0 10px rgba(255, 224, 155, 0.72), 0 0 4px rgba(255, 255, 255, 0.9);
  border-radius: 1px;
  pointer-events: none;
  transition: left 0.08s linear;
}

/* LOWER HARDWARE DECK */
.rd-deck {
  display: grid;
  grid-template-columns: 1.35fr 1fr 0.95fr;
  gap: 20px;
  align-items: center;
  padding: 6px 4px 2px;
}

/* Perforated Speaker Grille */
.rd-speaker-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.rd-speaker-grille {
  display: grid;
  grid-template-columns: repeat(11, 1fr);
  gap: 7px;
  padding: 14px;
  border-radius: 12px;
  background: #101114;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.72);
}

.rd-hole {
  aspect-ratio: 1;
  border-radius: 50%;
  background: #040506;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.95), 0 1px 0 rgba(255, 255, 255, 0.05);
  transition: box-shadow 0.25s ease;
}

.rd-speaker-grille.is-vibrating .rd-hole:nth-child(3n + 1) {
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.95), 0 0 3px rgba(130, 195, 255, 0.22);
}

.rd-power-row {
  display: flex;
  align-items: center;
}

.rd-power-btn {
  appearance: none;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(180deg, #212226 0%, #151619 100%);
  color: var(--color-text-secondary);
  font-family: var(--font-geist-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

.rd-power-btn:hover {
  border-color: var(--color-phosphor-40);
  color: var(--color-text-primary);
}

.rd-power-btn:active {
  transform: translateY(1px);
}

.rd-power-btn.is-on {
  border-color: var(--color-phosphor-40);
  color: var(--color-accent);
}

.rd-led {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2f333b;
  box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.7);
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

.rd-led.is-on {
  background: #a5d8ff;
  box-shadow: 0 0 10px rgba(130, 195, 255, 0.95);
}

/* Rotary Knobs */
.rd-knobs-col {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.rd-tune-col {
  display: flex;
  justify-content: center;
}

.rd-knob-unit {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.rd-knob {
  border-radius: 50%;
  padding: 5px;
  background: radial-gradient(circle at 30% 25%, #2e3036 0%, #121316 70%, #090a0c 100%);
  box-shadow:
    0 12px 24px rgba(0, 0, 0, 0.72),
    0 2px 4px rgba(0, 0, 0, 0.65),
    inset 0 1px 1px rgba(255, 255, 255, 0.14);
  cursor: ns-resize;
  user-select: none;
  touch-action: none;
  transform: rotate(var(--knob-rot, 0deg));
  transition: transform 0.06s linear;
}

.rd-knob-sm {
  width: 66px;
  height: 66px;
}

.rd-knob-lg {
  width: 112px;
  height: 112px;
  padding: 7px;
}

.rd-knob-cap {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  position: relative;
  background:
    conic-gradient(from 40deg, #25272b, #151619, #2b2d33, #121316, #25272b);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.55);
}

.rd-knob-indicator {
  position: absolute;
  top: 7px;
  left: 50%;
  width: 2px;
  height: 12px;
  transform: translateX(-50%);
  border-radius: 2px;
  background: #d8ebff;
  box-shadow: 0 0 6px rgba(173, 217, 255, 0.6);
}

.rd-dimple {
  position: absolute;
  top: 14px;
  left: 50%;
  width: 18px;
  height: 18px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(circle at 60% 65%, #23252a 0%, #0b0c0e 78%);
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.9), 0 1px 0 rgba(255, 255, 255, 0.08);
}

.rd-knob-label {
  font-family: var(--font-geist-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: rgba(255, 255, 255, 0.45);
}

.rd-sr-slider {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.rd-sr-slider:focus-visible {
  position: static;
  width: 72px;
  height: 18px;
  margin: 4px 0 0;
  overflow: visible;
  clip-path: none;
  accent-color: var(--color-accent);
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* CENTERED CAPTION & PRESETS */
.rd-caption {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.rd-title {
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.rd-sub {
  margin: 0;
  font-family: var(--font-geist-mono);
  font-size: 11.5px;
  color: var(--color-text-dim);
}

.rd-presets {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.rd-preset-btn {
  appearance: none;
  min-height: 38px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--color-border-subtle);
  background: rgba(255, 255, 255, 0.02);
  color: var(--color-text-muted);
  font-family: var(--font-geist-mono);
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: border-color 0.18s ease, color 0.18s ease, background-color 0.18s ease;
}

.rd-preset-btn:hover {
  border-color: var(--color-phosphor-30);
  color: var(--color-text-primary);
}

.rd-preset-btn.is-active {
  border-color: var(--color-phosphor-40);
  background: rgba(96, 170, 255, 0.1);
  color: var(--color-accent);
}

.rd-preset-name {
  color: var(--color-text-placeholder);
}

.rd-preset-btn.is-active .rd-preset-name {
  color: var(--color-phosphor-85);
}

.rd-error {
  margin: 6px 0 0;
  color: var(--color-status-error);
  font-size: 13px;
}

@media (width <= 680px) {
  .rd-page {
    padding: 68px 16px 132px;
    align-content: start;
  }
  .rd-top {
    top: 12px;
    left: 16px;
    right: 16px;
  }
  .rd-stage {
    gap: 20px;
  }
  .rd-chassis {
    padding: 16px;
    gap: 16px;
  }
  .rd-dial-glass {
    padding: 12px 14px 14px;
  }
  .rd-deck {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .rd-speaker-col {
    order: 3;
    gap: 12px;
  }
  .rd-speaker-grille {
    padding: 10px;
    gap: 5px;
  }
  .rd-knobs-col {
    order: 2;
    gap: 28px;
  }
  .rd-knob-sm {
    width: 58px;
    height: 58px;
  }
  .rd-knob-lg {
    width: 92px;
    height: 92px;
  }
  .rd-tune-col {
    order: 1;
  }
  .rd-preset-btn {
    min-height: 44px;
  }
  .rd-model-code {
    display: none;
  }
}
</style>
