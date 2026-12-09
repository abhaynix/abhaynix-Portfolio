import type { Locale, WritingArticle } from './types'

export function getWritings(locale: Locale): Record<string, WritingArticle> {
  const isFr = locale === 'fr'

  return {
    'words-about-ai': {
      slug: 'words-about-ai',
      date: isFr ? '2026' : '2026',
      title: isFr ? 'L’IA et le savoir-faire backend' : 'AI integrations & backend craft',
      intro: isFr
        ? [
            'Intégrer des modèles comme Gemini ou Groq dans une application web ne se résume pas à un appel API. Ce qui fait tenir un produit en production, c’est l’architecture autour.',
            'Avec InterviewIQ.AI, l’enjeu principal était de transformer un PDF de CV et une fiche de poste en questions techniques pertinentes, de façon fiable, sécurisée et rapide.',
          ]
        : [
            'Integrating LLMs like Google Gemini and Groq into a web application is rarely just a single API call. What keeps a product reliable in production is the backend engineering wrapped around it.',
            'While building InterviewIQ.AI, the real challenge was turning raw candidate resume PDFs and job specifications into contextual technical interview questions: predictably, securely, and fast.',
          ],
      sections: [
        {
          id: 'beyond-the-prompt',
          label: isFr ? 'Au-delà du prompt' : 'Beyond the prompt',
          heading: isFr ? 'AU-DELÀ DU PROMPT' : 'BEYOND THE PROMPT',
          paragraphs: isFr
            ? [
                'Dans InterviewIQ.AI, chaque session commence par l’analyse du CV PDF et des exigences du poste. Sans validation stricte des entrées et sans structure de données claire en MongoDB, la moindre variation casse l’expérience.',
                'L’authentification Google OAuth avec gestion de session protège les parcours candidats, tandis que Express.js orchestre le traitement avant d’appeler les API Groq et Gemini.',
              ]
            : [
                'In InterviewIQ.AI, every session begins by parsing a candidate’s resume PDF alongside the target job specification. Without strict server-side input validation and clean MongoDB models, edge-case payloads quickly break the flow.',
                'Google OAuth with proper session handling protects user state, while Node.js and Express orchestrate parsing before calling the Groq and Gemini APIs.',
              ],
          inlineLinks: [
            { text: 'InterviewIQ.AI', url: isFr ? '/fr/work/interviewiq' : '/work/interviewiq' },
          ],
        },
        {
          id: 'containerized-reliability',
          label: isFr ? 'Fiabilité et conteneurs' : 'Containerized reliability',
          heading: isFr ? 'FIABILITÉ ET CONTENEURS' : 'CONTAINERIZED RELIABILITY',
          paragraphs: isFr
            ? [
                'Une application IA doit se déployer de manière reproductible. Les builds Docker multi-étapes basés sur Alpine permettent de garder des images légères, rapides à démarrer et simples à maintenir.',
                'La même rigueur s’applique aux projets clients en production comme SSNLC.IN : routes d’authentification durcies, politiques CORS/CSP propres et mise en cache CDN.',
              ]
            : [
                'AI-backed software still needs predictable, reproducible deployments. Multi-stage Alpine Docker builds keep container images lean, fast to ship, and consistent across development and Linux VPS hosts.',
                'The same discipline carries over to live client portals like SSNLC.IN, from hardening API auth routes and tightening CORS/CSP headers to tuning CDN caching.',
              ],
          inlineLinks: [
            { text: 'SSNLC.IN', url: isFr ? '/fr/work/ssnlc' : '/work/ssnlc' },
          ],
        },
        {
          id: 'craft-and-architecture',
          label: isFr ? 'Architecture propre' : 'Clean architecture',
          heading: isFr ? 'ARCHITECTURE PROPRE' : 'CLEAN ARCHITECTURE',
          paragraphs: isFr
            ? [
                'Que ce soit avec React, Next.js, Express ou Python (FastAPI), le vrai objectif reste le même : bâtir des systèmes fiables qui résolvent des problèmes concrets.',
              ]
            : [
                'Whether working in React, Next.js, Express, or Python with FastAPI, the goal stays consistent: clean backend architecture and reliable production systems that solve real problems.',
              ],
          quote: {
            lines: isFr
              ? [
                  'Des systèmes fiables, une architecture backend claire et des workflows intelligents conçus pour durer en production.',
                ]
              : [
                  'Software craftsmanship, clean backend architecture, and reliable production systems, from local prototype to self-hosted VPS.',
                ],
            author: 'ABHAY JADHAV',
          },
        },
      ],
      next: {
        slug: 'portfolio-update',
        title: isFr ? 'Construire pour la production' : 'Shipping for production',
      },
    },
    'portfolio-update': {
      slug: 'portfolio-update',
      date: isFr ? '2026' : '2026',
      title: isFr ? 'Construire pour la production' : 'Shipping for production',
      intro: isFr
        ? [
            'De mes études en génie informatique à Pune jusqu’à la maintenance de systèmes en ligne, voici comment j’aborde le développement full-stack et l’hébergement en production.',
          ]
        : [
            'From Computer Engineering coursework in Pune to maintaining live institutional portals and self-hosted Linux infrastructure, here is how I approach full-stack engineering.',
          ],
      sections: [
        {
          id: 'live-institutional-systems',
          label: isFr ? 'Systèmes en production' : 'Live institutional systems',
          heading: isFr ? 'SYSTÈMES INSTITUTIONNELS EN PRODUCTION' : 'LIVE INSTITUTIONAL SYSTEMS',
          paragraphs: isFr
            ? [
                'Concevoir et maintenir SSNLC.IN pour le SSNLC Law College m’a appris à gérer tout le cycle de vie d’un produit : frontend Next.js, API REST Express.js, MongoDB Atlas, workflow d’admissions en ligne et tableau de bord d’administration.',
                'En parallèle, j’ai développé une plateforme de gestion média sur mesure pour un photographe commercial en intégrant Cloud Firestore et le stockage objet Cloudflare R2.',
              ]
            : [
                'Engineering and maintaining SSNLC.IN for SSNLC Law College meant owning the entire lifecycle: Next.js frontend, Express.js REST API, MongoDB Atlas, an online admissions inquiry workflow, and an administrative dashboard.',
                'I also built a bespoke media management web app and portfolio platform for a commercial photographer, integrating Cloud Firestore with Cloudflare R2 object storage.',
              ],
          inlineLinks: [
            { text: 'SSNLC.IN', url: isFr ? '/fr/work/ssnlc' : '/work/ssnlc' },
          ],
          media: { tag: 'video', caption: 'SSNLC.IN: NEXT + EXPRESS + MONGO', variant: 'hero-ui', accent: '#60aaff' },
        },
        {
          id: 'self-hosted-vps-and-devops',
          label: isFr ? 'VPS Linux & DevOps' : 'Self-hosted VPS & DevOps',
          heading: isFr ? 'VPS AUTO-HÉBERGÉS ET DEVOPS' : 'SELF-HOSTED VPS & DEVOPS',
          paragraphs: isFr
            ? [
                'J’auto-héberge des applications de production sur des serveurs Linux VPS avec Docker, le reverse proxy Traefik, des certificats SSL/TLS Let’s Encrypt automatisés et des pipelines GitHub Actions CI/CD.',
                'Gérer l’infrastructure de production de bout en bout (durcissement des routes d’authentification, ajustement des politiques CORS/CSP et mise en cache CDN) fait partie intégrante du travail.',
              ]
            : [
                'I self-host production applications on Linux VPS environments using Docker, Traefik reverse proxy, automated Let’s Encrypt SSL/TLS certificates, Caddy, and GitHub Actions CI/CD pipelines.',
                'Managing production infrastructure end-to-end (hardening API authentication routes, tightening CORS/CSP policies, and configuring asset delivery via CDN caching) is where code meets reality.',
              ],
          media: { tag: 'video', caption: 'DOCKER + TRAEFIK + CI/CD', variant: 'feature-grid', accent: '#34d399' },
        },
        {
          id: 'social-impact-engineering',
          label: isFr ? 'KisanPool & Hackathon' : 'KisanPool & Hackathon',
          heading: isFr ? 'KISANPOOL ET HACKATHON 2026' : 'KISANPOOL & HACKATHON 2026',
          paragraphs: isFr
            ? [
                'Avec KisanPool, nous avons conçu une plateforme de location d’équipements agricoles reliant les agriculteurs locaux aux machines disponibles avec React, Node.js, Express et MongoDB.',
                'Le projet a remporté le prix Best Solution (Transportation & Mobility) au Smart Kopargaon Hackathon 2026 pour son impact social et son architecture système.',
              ]
            : [
                'With KisanPool, we designed and delivered a full-stack rural equipment rental platform connecting local farmers with agricultural machinery using React, Node.js, Express, and MongoDB.',
                'It was awarded Best Solution (Transportation & Mobility) at Smart Kopargaon Hackathon 2026 for high-impact social engineering and real-world system architecture.',
              ],
          inlineLinks: [
            { text: 'KisanPool', url: isFr ? '/fr/work/kisanpool' : '/work/kisanpool' },
          ],
          media: { tag: 'img', caption: 'SYSTEM OVERVIEW', variant: 'agent-sheet', accent: '#18181b' },
        },
      ],
      prev: {
        slug: 'words-about-ai',
        title: isFr ? 'L’IA et le savoir-faire backend' : 'AI integrations & backend craft',
      },
    },
  }
}
