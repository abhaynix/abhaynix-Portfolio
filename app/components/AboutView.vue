<template>
  <div ref="rootRef" class="app-root">
    <main class="info-page">
      <nav class="info-top">
        <NuxtLink :to="locale === 'fr' ? '/fr' : '/'" class="info-link">
          {{ locale === 'fr' ? '← RETOUR' : '← BACK' }}
        </NuxtLink>
        <div class="info-langs">
          <NuxtLink to="/about" class="info-link" :class="{ 'is-active': locale === 'en' }">EN</NuxtLink>
          <span>/</span>
          <NuxtLink to="/fr/about" class="info-link" :class="{ 'is-active': locale === 'fr' }">FR</NuxtLink>
        </div>
      </nav>

      <article class="info-col">
        <h1 class="info-title">
          {{
            locale === 'fr'
              ? 'Développeur Full-Stack & étudiant en génie informatique.'
              : 'Full-Stack Developer & Computer Engineering student.'
          }}
        </h1>
        <p class="info-p">
          {{
            locale === 'fr'
              ? 'Basé à Pune, Maharashtra, Inde, je conçois, conteneurise et déploie des applications web et des intégrations IA en production avec React, Next.js, Node.js, Express, Python (FastAPI), MongoDB, PostgreSQL et Docker.'
              : 'Based in Pune, Maharashtra, India, I build, containerize, and deploy real-world web applications and AI integrations using React, Next.js, Node.js, Express, Python (FastAPI), MongoDB, PostgreSQL, and Docker.'
          }}
        </p>
        <p class="info-p">
          {{
            locale === 'fr'
              ? 'En tant que développeur freelance indépendant (2024 – Présent), j’ai conçu et je maintiens SSNLC.IN pour le SSNLC Law College, développé une plateforme de gestion média sur Cloud Firestore et Cloudflare R2, et auto-hébergé des services de production sur VPS Linux avec Docker et Traefik. Lauréat du prix Best Solution (Transportation & Mobility) au Smart Kopargaon Hackathon 2026 pour KisanPool.'
              : 'As an Independent Freelance Developer (2024 – Present), I engineered and maintain SSNLC.IN for SSNLC Law College, built a bespoke media platform using Cloud Firestore and Cloudflare R2, and self-host production apps on Linux VPS environments with Docker and Traefik. Winner of Best Solution (Transportation & Mobility) at Smart Kopargaon Hackathon 2026 for KisanPool.'
          }}
        </p>

        <section class="info-section">
          <h2 class="info-h2">{{ locale === 'fr' ? 'COMPÉTENCES TECHNIQUES' : 'TECHNICAL SKILLS' }}</h2>
          <dl class="info-dl">
            <div>
              <dt>{{ locale === 'fr' ? 'Frontend' : 'Frontend' }}</dt>
              <dd>React.js, Next.js, Vite, TypeScript, JavaScript (ES6+), Tailwind CSS, React Native (Expo), HTML5, CSS3, Responsive UI</dd>
            </div>
            <div>
              <dt>{{ locale === 'fr' ? 'Backend' : 'Backend' }}</dt>
              <dd>Node.js, Express.js, Python, FastAPI, RESTful API Design, Authentication (OAuth, JWT, Cookie Sessions)</dd>
            </div>
            <div>
              <dt>{{ locale === 'fr' ? 'Bases de données' : 'Databases' }}</dt>
              <dd>MongoDB, PostgreSQL, MySQL, SQLite, Supabase, Prisma ORM, Cloud Firestore</dd>
            </div>
            <div>
              <dt>{{ locale === 'fr' ? 'DevOps & Cloud' : 'DevOps & Cloud' }}</dt>
              <dd>Docker, Docker Compose, Linux CLI, Git & GitHub, GitHub Actions CI/CD, Traefik, Caddy, Vercel, Netlify</dd>
            </div>
            <div>
              <dt>{{ locale === 'fr' ? 'IA & Outils' : 'AI & Tools' }}</dt>
              <dd>Google Gemini API, Groq LLM API, Postman, REST APIs, Automation & Intelligent Workflows</dd>
            </div>
          </dl>
        </section>

        <section class="info-section">
          <h2 class="info-h2">{{ locale === 'fr' ? 'FORMATION' : 'EDUCATION' }}</h2>
          <div class="info-edu">
            <div class="info-edu-item">
              <div class="info-edu-head">
                <strong>{{ locale === 'fr' ? 'B.E. en Computer Engineering' : 'Bachelor of Engineering (B.E.) in Computer Engineering' }}</strong>
                <span>{{ locale === 'fr' ? 'En cours · Pune' : 'Pursuing · Pune, India' }}</span>
              </div>
              <p>Savitribai Phule Pune University Affiliated Institute</p>
            </div>
            <div class="info-edu-item">
              <div class="info-edu-head">
                <strong>{{ locale === 'fr' ? 'Diploma in Computer Engineering' : 'Diploma in Computer Engineering' }}</strong>
                <span>{{ locale === 'fr' ? 'Score : 83.20%' : 'Score: 83.20%' }}</span>
              </div>
              <p>Maharashtra State Board of Technical Education (MSBTE) · Maharashtra, India</p>
            </div>
          </div>
        </section>
      </article>
    </main>

    <SiteDock :locale="locale" active-tab="about" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { Locale } from '~/data/types'
import { createEntranceContext } from '~/utils/motion'

defineProps<{ locale: Locale }>()

const rootRef = ref<HTMLElement | null>(null)
let cleanup = () => {}

onMounted(() => {
  cleanup = createEntranceContext(rootRef.value, '.info-title, .info-p, .info-section, .info-edu-item')
})

onBeforeUnmount(() => {
  cleanup()
})
</script>

<style scoped>
.info-page {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  min-height: 100dvh;
  padding: 96px 16px 140px;
  position: relative;
}

.info-top {
  position: absolute;
  top: 20px;
  left: 24px;
  right: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-text-placeholder);
}

.info-langs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.info-link {
  min-width: 44px;
  min-height: 44px;
  display: inline-grid;
  place-items: center;
  color: var(--color-text-dim);
  text-decoration: none;
}

.info-link.is-active,
.info-link:hover {
  color: var(--color-text-primary);
}

.info-link:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 3px; }

.info-col {
  max-width: 640px;
  margin: 0 auto;
}

.info-title {
  margin: 0 0 28px;
  font-size: 32px;
  font-weight: 500;
  color: var(--color-text-primary);
  letter-spacing: -0.025em;
  line-height: 1.18;
}

.info-p {
  margin: 0 0 18px;
  color: var(--color-text-body);
  font-size: 16px;
  line-height: 1.65;
  text-wrap: pretty;
}

.info-section {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--color-border-soft);
}

.info-h2 {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.08em;
  color: var(--color-phosphor-85);
  margin: 0 0 18px;
}

.info-dl {
  margin: 0;
  display: grid;
  gap: 14px;
}

.info-dl dt {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-text-primary);
  margin-bottom: 4px;
}

.info-dl dd {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--color-text-muted);
  text-wrap: pretty;
}

.info-edu {
  display: grid;
  gap: 16px;
}

.info-edu-item {
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
}

.info-edu-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.info-edu-head strong {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.info-edu-head span {
  font-family: var(--font-geist-mono);
  font-size: 12px;
  color: var(--color-phosphor-70);
}

.info-edu-item p {
  margin: 0;
  font-size: 13.5px;
  color: var(--color-text-muted);
}
</style>
