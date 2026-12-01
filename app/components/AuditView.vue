<template>
  <div ref="rootRef" class="app-root">
    <span class="sr-only" role="status" aria-live="polite" aria-atomic="false">
      {{ meta.title }}
    </span>

    <main class="au-page">
      <nav class="au-top" aria-label="Breadcrumb">
        <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="au-link">
          {{ meta.back }}
        </NuxtLink>

        <div class="au-langs">
          <NuxtLink
            to="/audit"
            class="au-link"
            :class="{ 'is-active': locale === 'en' }"
            lang="en"
          >EN</NuxtLink>
          <span class="au-sep" aria-hidden="true">/</span>
          <NuxtLink
            to="/fr/audit"
            class="au-link"
            :class="{ 'is-active': locale === 'fr' }"
            lang="fr"
          >FR</NuxtLink>
        </div>
      </nav>

      <div class="au-wrap">
        <header class="au-head">
          <p class="au-badge">
            <span class="au-badge-dot" aria-hidden="true" />
            {{ meta.badge }}
          </p>
          <h1 class="au-title">{{ meta.heading }}</h1>
          <p class="au-lede">{{ meta.lede }}</p>
        </header>

        <section v-if="submitted" class="au-panel au-done" aria-live="polite">
          <h2>{{ meta.submittedTitle }}</h2>
          <p v-if="emailHref">{{ meta.submittedCopy }}</p>
          <p v-if="fileName" class="au-file-reminder">{{ fileName }} — {{ meta.attachReminder }}</p>
          <a v-if="emailHref" class="au-submit au-mailto" :href="emailHref">
            {{ meta.openEmail }}
          </a>
          <template v-else>
            <p>{{ meta.draftTooLong }}</p>
            <p>{{ meta.recipientLabel }}: {{ recipient }}<br>{{ meta.subjectLabel }}: {{ emailSubject }}</p>
            <textarea
              class="au-input au-textarea"
              :value="emailBody"
              readonly
              @focus="($event.target as HTMLTextAreaElement).select()"
            />
            <button type="button" class="au-reset" @click="copyRequest">
              {{ copied ? meta.copiedRequest : meta.copyRequest }}
            </button>
            <p v-if="copyFailed" role="status">{{ meta.copyFailed }}</p>
          </template>
          <button type="button" class="au-reset" @click="resetForm">
            {{ meta.reset }}
          </button>
        </section>

        <form
          v-else
          class="au-panel au-form"
          @submit.prevent="handleSubmit"
        >
          <div class="au-grid">
            <label class="au-field">
              <span class="au-label">{{ meta.nameLabel }}</span>
              <input
                v-model="form.name"
                type="text"
                name="name"
                class="au-input"
                :placeholder="meta.namePlaceholder"
                required
              />
            </label>

            <label class="au-field">
              <span class="au-label">{{ meta.emailLabel }}</span>
              <input
                v-model="form.email"
                type="email"
                name="email"
                class="au-input"
                :placeholder="meta.emailPlaceholder"
                required
              />
            </label>

            <label class="au-field">
              <span class="au-label">{{ meta.urlLabel }}</span>
              <input
                v-model="form.url"
                type="text"
                name="url"
                class="au-input"
                :placeholder="meta.urlPlaceholder"
                required
              />
            </label>

            <label class="au-field">
              <span class="au-label">
                {{ meta.focusLabel }}
                <span class="au-opt">{{ meta.focusOptional }}</span>
              </span>
              <input
                v-model="form.focus"
                type="text"
                name="focus"
                class="au-input"
                :placeholder="meta.focusPlaceholder"
              />
            </label>
          </div>

          <label class="au-field au-full">
            <span class="au-label">
              {{ meta.detailsLabel }}
              <span class="au-opt">{{ meta.focusOptional }}</span>
            </span>
            <textarea
              v-model="form.details"
              name="details"
              class="au-input au-textarea"
              maxlength="1000"
              :placeholder="meta.detailsPlaceholder"
            />
          </label>

          <div class="au-field au-full">
            <label class="au-upload" :class="{ 'has-file': Boolean(fileName) }">
              <input
                type="file"
                name="attachment"
                class="au-file-input"
                accept=".png,.jpg,.jpeg,.webp,.gif,.pdf"
                @change="onFileChange"
              />
              <span class="au-upload-text">
                {{ fileName || meta.uploadLabel }}
              </span>
              <svg class="au-upload-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M11.5 5.2L6.4 10.3C5.6 11.1 4.3 11.1 3.5 10.3C2.7 9.5 2.7 8.2 3.5 7.4L9.2 1.7C10.5 0.4 12.6 0.4 13.9 1.7C15.2 3 15.2 5.1 13.9 6.4L7.8 12.5C6 14.3 3.1 14.3 1.3 12.5"
                  stroke="currentColor"
                  stroke-width="1.25"
                  stroke-linecap="round"
                />
              </svg>
            </label>
            <p class="au-hint">{{ meta.uploadHint }}</p>
            <p v-if="fileError" class="au-error" role="alert">{{ meta.fileSizeError }}</p>
          </div>

          <input
            v-model="form.company"
            type="text"
            name="company"
            class="au-hp"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
          />

          <button type="submit" class="au-submit">
            {{ meta.submit }}
          </button>
        </form>
      </div>
    </main>

    <SiteDock :locale="locale" active-tab="none" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { SITE_META, type Locale } from '~/data/portfolio'
import { createEntranceContext } from '~/utils/motion'

const props = defineProps<{
  locale: Locale
}>()

const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.au-badge, .au-title, .au-lede, .au-panel')
})

onBeforeUnmount(() => {
  cleanup()
})

const meta = computed(() => SITE_META[props.locale].audit)
const emailHref = ref('')
const emailBody = ref('')
const emailSubject = ref('')
const recipient = SITE_META[props.locale].dock.emailValue
const submitted = ref(false)
const copied = ref(false)
const copyFailed = ref(false)
const fileName = ref('')
const fileError = ref(false)

const form = reactive({
  name: '',
  email: '',
  url: '',
  focus: '',
  details: '',
  company: '',
})

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (file && file.size > 4 * 1024 * 1024) {
    input.value = ''
    fileName.value = ''
    fileError.value = true
    return
  }
  fileError.value = false
  fileName.value = file ? file.name : ''
}

function handleSubmit() {
  if (form.company) return
  emailSubject.value = props.locale === 'fr' ? 'Demande d’audit de site' : 'Website audit request'
  emailBody.value = [
    `${meta.value.nameLabel}: ${form.name}`,
    `${meta.value.emailLabel}: ${form.email}`,
    `${meta.value.urlLabel}: ${form.url}`,
    form.focus ? `${meta.value.focusLabel}: ${form.focus}` : '',
    form.details ? `${meta.value.detailsLabel}: ${form.details}` : '',
    fileName.value ? `${meta.value.uploadLabel}: ${fileName.value} (please attach this file)` : '',
  ].filter(Boolean).join('\n')
  const href = `mailto:${recipient}?subject=${encodeURIComponent(emailSubject.value)}&body=${encodeURIComponent(emailBody.value)}`
  emailHref.value = href.length <= 1800 ? href : ''
  submitted.value = true
}

async function copyRequest() {
  try {
    await navigator.clipboard.writeText(emailBody.value)
    copied.value = true
    copyFailed.value = false
  } catch {
    copyFailed.value = true
  }
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.url = ''
  form.focus = ''
  form.details = ''
  fileName.value = ''
  fileError.value = false
  emailHref.value = ''
  emailBody.value = ''
  emailSubject.value = ''
  submitted.value = false
  copied.value = false
  copyFailed.value = false
}
</script>

<style scoped>
.au-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 96px 16px 128px;
  position: relative;
  font-family: var(--font-public-sans);
  font-size: 14px;
}

.au-top {
  position: absolute;
  top: 20px;
  left: 24px;
  right: 24px;
  height: 36px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-geist-mono);
  font-size: 13px;
  color: var(--color-text-placeholder);
}

.au-langs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.au-sep {
  color: var(--color-text-placeholder);
}

.au-link {
  color: var(--color-text-dim);
  text-decoration: none;
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  padding: 6px 8px;
  transition: color 0.15s ease-out;
}

.au-link.is-active,
.au-link:hover {
  color: var(--color-text-primary);
}

.au-wrap {
  max-width: 640px;
  margin: 0 auto;
}

.au-head {
  max-width: 453px;
  margin: 0 auto;
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 18px;
}

.au-badge {
  margin: 0;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--color-border-glass-strong);
  background: var(--color-surface-card);
  color: var(--color-text-soft);
  font-size: 13px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.au-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-status-success);
}

.au-title {
  margin: 0;
  max-width: 453px;
  color: var(--color-text-primary);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.au-lede {
  margin: 0;
  max-width: 480px;
  color: var(--color-text-muted);
  font-size: 15px;
  line-height: 1.6;
  text-wrap: pretty;
}

.au-panel {
  max-width: 640px;
  margin: 40px auto 0;
  padding: 24px;
  border-radius: 22px;
  background: var(--color-surface-card);
  border: 1px solid var(--color-border-soft);
  box-shadow: 0 16px 40px var(--color-shadow-panel), inset 0 1px var(--color-border-inset);
}

.au-form {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.au-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.au-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.au-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.au-opt {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-dim);
}

.au-input {
  width: 100%;
  height: 46px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--color-border-glass);
  background: var(--color-surface-input);
  color: var(--color-text-primary);
  font-family: var(--font-public-sans);
  font-size: 16px;
  outline: none;
  transition: border-color 0.15s ease-out;
}

.au-input::placeholder {
  color: var(--color-text-placeholder);
}

.au-input:focus {
  border-color: var(--color-phosphor-50);
}

.au-textarea {
  height: 150px;
  padding: 12px 14px;
  resize: vertical;
}

.au-upload {
  position: relative;
  height: 46px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--color-border-glass);
  background: var(--color-surface-input);
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  color: var(--color-text-dim);
  transition: border-color 0.15s ease-out;
}

.au-upload:hover {
  border-color: var(--color-border-glass-hover);
}

.au-upload.has-file {
  color: var(--color-text-primary);
}

.au-file-input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.au-upload:focus-within {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.au-input:focus-visible,
.au-submit:focus-visible,
.au-reset:focus-visible,
.au-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.au-upload-text {
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.au-upload-icon {
  color: var(--color-text-dim);
  flex: none;
}

.au-hint {
  margin: 0;
  font-size: 12px;
  color: var(--color-text-dim);
}

.au-error { margin: 0; color: var(--color-status-error); font-size: 13px; line-height: 1.5; }

.au-hp {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
}

.au-submit {
  margin-top: 5px;
  width: 100%;
  height: 51px;
  border-radius: 10px;
  border: 1px solid var(--color-shadow-strong);
  background: linear-gradient(var(--color-button-top), var(--color-button-bottom));
  color: var(--color-text-primary);
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: inset 0 1px var(--color-border-hover), inset 0 0 0 1px var(--color-border-glass-faint), 0 4px 12px var(--color-shadow-light);
  transition: filter 0.18s ease-out, border-color 0.2s ease-out, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .au-submit:hover {
    filter: brightness(1.08);
    border-color: var(--color-phosphor-50);
    transform: translateY(-1px);
  }
}

.au-submit:active {
  transform: scale(0.988);
}

.au-mailto {
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.au-reset {
  min-height: 44px;
  padding: 8px 14px;
  align-self: center;
  color: var(--color-text-muted);
  background: transparent;
  border: 1px solid var(--color-border-subtle);
  border-radius: 8px;
  cursor: pointer;
}

.au-file-reminder { color: var(--color-text-muted); line-height: 1.5; }

.au-done {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 36px 24px;
}

.au-done h2 {
  margin: 0;
  font-size: 22px;
  color: var(--color-text-primary);
}

.au-done p {
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1.6;
}

@media (width <= 640px) {
  .au-page {
    padding: 72px 16px 128px;
  }
  .au-head,
  .au-title,
  .au-lede {
    max-width: 317px;
  }
  .au-title {
    font-size: 28px;
  }
  .au-grid {
    grid-template-columns: 1fr;
  }
}
</style>
