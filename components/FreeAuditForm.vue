<template>
  <section class="faf-section" aria-labelledby="faf-heading">
    <div class="faf-grid">
      <!-- Left column: copy -->
      <div class="faf-copy">
        <p class="faf-eyebrow">{{ copy.eyebrow }}</p>
        <h1 id="faf-heading" class="faf-heading">{{ copy.heading }}</h1>
        <p class="faf-subtext">{{ copy.subtext }}</p>
      </div>

      <!-- Right column: compact form card -->
      <div class="faf-card">
        <div v-if="isSubmitted" class="faf-success" role="status" aria-live="polite">
          <div class="faf-success-icon" aria-hidden="true">✓</div>
          <h2 class="faf-success-title">{{ copy.successTitle }}</h2>
          <p class="faf-success-desc">{{ copy.successDesc }}</p>

          <div class="faf-success-actions">
            <a v-if="mailtoFallbackHref" :href="mailtoFallbackHref" class="faf-btn-primary">
              {{ copy.openEmail }}
            </a>
            <button type="button" class="faf-btn-ghost" @click="resetForm">
              {{ copy.reset }}
            </button>
          </div>
        </div>

        <form v-else class="faf-form" novalidate @submit.prevent="handleSubmit">
          <input
            v-model="botcheck"
            type="checkbox"
            name="botcheck"
            class="faf-botcheck"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
          />

          <div class="faf-field">
            <label :for="`${uid}-name`" class="faf-label">
              {{ copy.nameLabel }}
              <span class="faf-req" aria-hidden="true">*</span>
            </label>
            <input
              :id="`${uid}-name`"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              class="faf-input"
              :class="{ 'is-invalid': Boolean(visibleErrors.name) }"
              :placeholder="copy.namePlaceholder"
              :aria-invalid="Boolean(visibleErrors.name)"
              :aria-describedby="visibleErrors.name ? `${uid}-name-err` : undefined"
              required
              @blur="onBlur('name')"
            />
            <p v-if="visibleErrors.name" :id="`${uid}-name-err`" class="faf-error" role="alert">
              {{ visibleErrors.name }}
            </p>
          </div>

          <div class="faf-field">
            <label :for="`${uid}-email`" class="faf-label">
              {{ copy.emailLabel }}
              <span class="faf-req" aria-hidden="true">*</span>
            </label>
            <input
              :id="`${uid}-email`"
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
              class="faf-input"
              :class="{ 'is-invalid': Boolean(visibleErrors.email) }"
              :placeholder="copy.emailPlaceholder"
              :aria-invalid="Boolean(visibleErrors.email)"
              :aria-describedby="visibleErrors.email ? `${uid}-email-err` : undefined"
              required
              @blur="onBlur('email')"
            />
            <p v-if="visibleErrors.email" :id="`${uid}-email-err`" class="faf-error" role="alert">
              {{ visibleErrors.email }}
            </p>
          </div>

          <div class="faf-field">
            <label :for="`${uid}-message`" class="faf-label">
              {{ copy.messageLabel }}
              <span class="faf-req" aria-hidden="true">*</span>
            </label>
            <textarea
              :id="`${uid}-message`"
              v-model="form.message"
              name="message"
              rows="3"
              maxlength="2000"
              class="faf-input faf-textarea"
              :class="{ 'is-invalid': Boolean(visibleErrors.message) }"
              :placeholder="copy.messagePlaceholder"
              :aria-invalid="Boolean(visibleErrors.message)"
              :aria-describedby="visibleErrors.message ? `${uid}-message-err` : undefined"
              required
              @blur="onBlur('message')"
            />
            <p v-if="visibleErrors.message" :id="`${uid}-message-err`" class="faf-error" role="alert">
              {{ visibleErrors.message }}
            </p>
          </div>

          <div class="faf-field">
            <label :for="`${uid}-url`" class="faf-label">
              {{ copy.urlLabel }}
            </label>
            <input
              :id="`${uid}-url`"
              v-model="form.url"
              type="url"
              name="url"
              inputmode="url"
              class="faf-input"
              :class="{ 'is-invalid': Boolean(visibleErrors.url) }"
              :placeholder="copy.urlPlaceholder"
              :aria-invalid="Boolean(visibleErrors.url)"
              :aria-describedby="visibleErrors.url ? `${uid}-url-err` : undefined"
              @blur="onUrlBlur"
            />
            <p v-if="visibleErrors.url" :id="`${uid}-url-err`" class="faf-error" role="alert">
              {{ visibleErrors.url }}
            </p>
          </div>

          <p v-if="submitError" class="faf-error faf-submit-error" role="alert">
            {{ submitError }}
            <a :href="errorMailtoHref" class="faf-error-link">{{ props.recipient }}</a>.
          </p>

          <div class="faf-actions">
            <button type="submit" class="faf-btn-primary" :disabled="isSubmitting">
              {{ isSubmitting ? copy.submitting : copy.submit }}
            </button>
            <p class="faf-helper">{{ copy.helper }}</p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, useId } from 'vue'
import { AUDIT_RECIPIENT } from '~/data/audit'
import type { Locale } from '~/data/types'
import { createAuditEmailHref } from '~/utils/auditEmail.mjs'

export interface ConnectFormPayload {
  name: string
  email: string
  message: string
  url: string
}

const props = withDefaults(
  defineProps<{
    locale?: Locale
    recipient?: string
    onSubmit?: (payload: ConnectFormPayload) => Promise<void> | void
  }>(),
  {
    locale: 'en',
    recipient: AUDIT_RECIPIENT,
    onSubmit: undefined,
  },
)

const uid = useId()

const copy = computed(() => {
  if (props.locale === 'fr') {
    return {
      eyebrow: 'Contact',
      heading: 'Travaillons ensemble.',
      subtext:
        'Besoin d’une application web full-stack, d’une intégration IA ou d’aide en infrastructure ? Envoyez-moi un message et je vous répondrai rapidement.',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'Email',
      emailPlaceholder: 'vous@exemple.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Décrivez brièvement votre projet, vos délais ou votre besoin.',
      urlLabel: 'Site web ou URL du projet',
      urlPlaceholder: 'https://yourapp.com (optionnel)',
      submit: 'Envoyer le message',
      submitting: 'Envoi en cours...',
      helper: 'Réponse directe sous 24 heures. Aucun spam.',
      successTitle: 'Message envoyé',
      successDesc: 'Message envoyé. Je vous répondrai très bientôt.',
      openEmail: 'Ouvrir dans la messagerie',
      reset: 'Envoyer un autre message',
      errName: 'Veuillez indiquer votre nom.',
      errEmailRequired: 'Veuillez indiquer votre adresse email.',
      errEmailInvalid: 'Veuillez saisir une adresse email valide.',
      errMessage: 'Veuillez saisir un court message.',
      errUrlInvalid: 'Veuillez saisir une URL valide (ex. https://yourapp.com).',
      errSubmit: 'Une erreur est survenue lors de l’envoi. Veuillez réessayer ou écrire à ',
    }
  }

  return {
    eyebrow: 'Connect',
    heading: 'Let’s work together.',
    subtext:
      'Need a full-stack web app, AI integration, or infrastructure help? Send a quick message and I’ll get back to you.',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me briefly about your project, timeline, or what you need help with.',
    urlLabel: 'Website or Project URL',
    urlPlaceholder: 'https://yourapp.com (optional)',
    submit: 'Send Message',
    submitting: 'Sending...',
    helper: 'Direct reply within 24 hours. No spam.',
    successTitle: 'Message sent',
    successDesc: 'Message sent. I’ll get back to you soon.',
    openEmail: 'Open in email app',
    reset: 'Send another message',
    errName: 'Please enter your name.',
    errEmailRequired: 'Please enter your email address.',
    errEmailInvalid: 'Please enter a valid email address.',
    errMessage: 'Please enter a short message.',
    errUrlInvalid: 'Please enter a valid URL (e.g. https://yourapp.com).',
    errSubmit: 'Something went wrong while submitting. Please try again or email ',
  }
})

const form = reactive<ConnectFormPayload>({
  name: '',
  email: '',
  message: '',
  url: '',
})

const touched = reactive({
  name: false,
  email: false,
  message: false,
  url: false,
})

const botcheck = ref(false)
const submitAttempted = ref(false)
const isSubmitting = ref(false)
const isSubmitted = ref(false)
const submitError = ref('')
const errorMailtoHref = ref(`mailto:${AUDIT_RECIPIENT}`)
const mailtoFallbackHref = ref('')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)) {
    return trimmed
  }
  return `https://${trimmed}`
}

function isValidUrl(raw: string): boolean {
  const normalized = normalizeUrl(raw)
  if (!normalized) return true
  try {
    const parsed = new URL(normalized)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false
    return parsed.hostname.includes('.')
  } catch {
    return false
  }
}

const errors = computed(() => {
  const name = form.name.trim() ? '' : copy.value.errName

  const emailTrimmed = form.email.trim()
  let email = ''
  if (!emailTrimmed) {
    email = copy.value.errEmailRequired
  } else if (!EMAIL_RE.test(emailTrimmed)) {
    email = copy.value.errEmailInvalid
  }

  const message = form.message.trim() ? '' : copy.value.errMessage

  const urlTrimmed = form.url.trim()
  const url = urlTrimmed && !isValidUrl(urlTrimmed) ? copy.value.errUrlInvalid : ''

  return { name, email, message, url }
})

const visibleErrors = computed(() => ({
  name: touched.name || submitAttempted.value ? errors.value.name : '',
  email: touched.email || submitAttempted.value ? errors.value.email : '',
  message: touched.message || submitAttempted.value ? errors.value.message : '',
  url: touched.url || submitAttempted.value ? errors.value.url : '',
}))

function onBlur(field: 'name' | 'email' | 'message') {
  touched[field] = true
}

function onUrlBlur() {
  touched.url = true
  if (form.url.trim()) {
    form.url = normalizeUrl(form.url)
  }
}

function clearFormFields() {
  form.name = ''
  form.email = ''
  form.message = ''
  form.url = ''
  botcheck.value = false
  touched.name = false
  touched.email = false
  touched.message = false
  touched.url = false
  submitAttempted.value = false
}

async function handleSubmit() {
  submitAttempted.value = true
  submitError.value = ''

  if (form.url.trim()) {
    form.url = normalizeUrl(form.url)
  }

  if (errors.value.name || errors.value.email || errors.value.message || errors.value.url) {
    return
  }

  const payload: ConnectFormPayload = {
    name: form.name.trim(),
    email: form.email.trim(),
    message: form.message.trim(),
    url: form.url.trim(),
  }

  const subject = `New Portfolio Inquiry from ${payload.name}`
  const fallbackBody = [
    `${copy.value.nameLabel}: ${payload.name}`,
    `${copy.value.emailLabel}: ${payload.email}`,
    payload.url ? `${copy.value.urlLabel}: ${payload.url}` : '',
    `${copy.value.messageLabel}:\n${payload.message}`,
  ]
    .filter(Boolean)
    .join('\n')

  isSubmitting.value = true
  try {
    if (props.onSubmit) {
      await props.onSubmit(payload)
      mailtoFallbackHref.value = ''
    } else {
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
      if (!accessKey) {
        throw new Error('Missing VITE_WEB3FORMS_KEY')
      }

      const requestBody: Record<string, unknown> = {
        access_key: accessKey,
        subject,
        from_name: 'Portfolio Contact Form',
        replyto: payload.email,
        name: payload.name,
        email: payload.email,
        message: payload.message,
        botcheck: botcheck.value,
      }
      if (payload.url) {
        requestBody.url = payload.url
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(requestBody),
      })

      const data = await response.json().catch(() => null)
      if (!response.ok || data?.success !== true) {
        throw new Error(data?.message || 'Web3Forms submission failed')
      }

      mailtoFallbackHref.value = ''
    }

    clearFormFields()
    isSubmitted.value = true
  } catch {
    errorMailtoHref.value =
      createAuditEmailHref(props.recipient, subject, fallbackBody) || `mailto:${props.recipient}`
    submitError.value = copy.value.errSubmit
  } finally {
    isSubmitting.value = false
  }
}

function resetForm() {
  clearFormFields()
  isSubmitted.value = false
  submitError.value = ''
  errorMailtoHref.value = `mailto:${props.recipient}`
  mailtoFallbackHref.value = ''
}
</script>

<style scoped>
.faf-section {
  --faf-bg: var(--color-bg, #0b0b0b);
  --faf-surface: var(--color-surface, #0e0e0e);
  --faf-input-bg: var(--color-surface-input, #0e0e0e);
  --faf-text: var(--color-text-primary, #f9faf9);
  --faf-text-secondary: var(--color-text-secondary, #e6e6e5);
  --faf-muted: var(--color-text-muted, #a3a3a3);
  --faf-dim: var(--color-text-dim, #737373);
  --faf-border: var(--color-border-glass, rgba(255, 255, 255, 0.1));
  --faf-border-hover: var(--color-border-hover, rgba(255, 255, 255, 0.2));
  --faf-accent: var(--color-accent, #c8cdd4);
  --faf-btn-bg: var(--color-text-primary, #f9faf9);
  --faf-btn-text: var(--color-bg, #0b0b0b);
  --faf-error: var(--color-status-error, #ff9b9b);
  --faf-success: var(--color-status-success, #4ade80);
  --faf-ring: var(--color-accent, #c8cdd4);

  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  font-family: var(--font-public-sans, system-ui, sans-serif);
  color: var(--faf-text-secondary);
}

@media (prefers-color-scheme: light) {
  .faf-section:where(:not([data-theme="dark"])) {
    --faf-bg: #fafafa;
    --faf-surface: #ffffff;
    --faf-input-bg: #ffffff;
    --faf-text: #111111;
    --faf-text-secondary: #27272a;
    --faf-muted: #52525b;
    --faf-dim: #71717a;
    --faf-border: rgba(0, 0, 0, 0.12);
    --faf-border-hover: rgba(0, 0, 0, 0.28);
    --faf-accent: #18181b;
    --faf-btn-bg: #111111;
    --faf-btn-text: #fafafa;
    --faf-error: #dc2626;
    --faf-success: #16a34a;
    --faf-ring: #18181b;
  }
}

.faf-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.faf-copy {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faf-eyebrow {
  margin: 0;
  font-family: var(--font-geist-mono, monospace);
  font-size: 12px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--faf-muted);
}

.faf-heading {
  margin: 0;
  font-size: clamp(26px, 3.6vw, 36px);
  font-weight: 600;
  line-height: 1.14;
  letter-spacing: -0.025em;
  color: var(--faf-text);
  text-wrap: balance;
}

.faf-subtext {
  margin: 0;
  max-width: 48ch;
  font-size: 15px;
  line-height: 1.6;
  color: var(--faf-muted);
  text-wrap: pretty;
}

.faf-card {
  background: var(--faf-surface);
  border: 1px solid var(--faf-border);
  border-radius: 12px;
  padding: 20px;
}

.faf-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.faf-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.faf-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--faf-text-secondary);
}

.faf-req {
  color: var(--faf-muted);
  margin-left: 2px;
}

.faf-input {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--faf-border);
  background: var(--faf-input-bg);
  color: var(--faf-text);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.45;
  transition: border-color 0.15s ease-out;
}

.faf-input::placeholder {
  color: var(--faf-dim);
}

.faf-input:hover {
  border-color: var(--faf-border-hover);
}

.faf-input:focus-visible {
  outline: 2px solid var(--faf-ring);
  outline-offset: 2px;
  border-color: var(--faf-ring);
}

.faf-input.is-invalid {
  border-color: var(--faf-error);
}

.faf-textarea {
  min-height: 92px;
  resize: vertical;
}

.faf-botcheck {
  display: none;
}

.faf-error {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.4;
  color: var(--faf-error);
}

.faf-error-link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.faf-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 2px;
}

.faf-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 44px;
  padding: 0 18px;
  border: 0;
  border-radius: 8px;
  background: var(--faf-btn-bg);
  color: var(--faf-btn-text);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.15s ease-out;
}

.faf-btn-primary:hover:not(:disabled) {
  opacity: 0.9;
}

.faf-btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.faf-btn-primary:focus-visible,
.faf-btn-ghost:focus-visible {
  outline: 2px solid var(--faf-ring);
  outline-offset: 2px;
}

.faf-helper {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--faf-muted);
  text-align: center;
}

.faf-success {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding: 6px 0;
}

.faf-success-icon {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: 1px solid var(--faf-border);
  display: grid;
  place-items: center;
  font-size: 14px;
  color: var(--faf-success);
}

.faf-success-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--faf-text);
}

.faf-success-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--faf-muted);
}

.faf-success-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
  margin-top: 6px;
}

.faf-btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 8px;
  border: 1px solid var(--faf-border);
  background: transparent;
  color: var(--faf-text-secondary);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.15s ease-out;
}

.faf-btn-ghost:hover {
  border-color: var(--faf-border-hover);
}

@media (min-width: 820px) {
  .faf-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 440px);
    gap: 48px;
  }

  .faf-copy {
    padding-top: 8px;
  }

  .faf-card {
    padding: 24px;
  }

  .faf-success-actions {
    flex-wrap: nowrap;
  }
}
</style>
