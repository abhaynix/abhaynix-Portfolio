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
            'Intégrer Gemini ou Groq dans une application web demande plus qu’un simple appel API. En production, la fiabilité dépend de l’architecture backend qui entoure le modèle.',
            'Avec InterviewIQ.AI, l’objectif était de transformer un CV en PDF et une fiche de poste en questions techniques pertinentes, sans lenteur ni erreurs de format.',
          ]
        : [
            'Integrating LLMs like Google Gemini and Groq takes more than an API call. In production, reliability depends on the backend engineering around the model.',
            'With InterviewIQ.AI, the main problem was turning a candidate’s resume PDF and a job description into relevant technical questions without slow responses or malformed outputs.',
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
                'Une application IA doit se déployer de façon reproductible. Les builds Docker multi-étapes basés sur Alpine gardent des images légères et cohérentes entre le poste de développement et le VPS Linux.',
                'La même rigueur s’applique aux projets clients en production comme SSNLC.IN : routes d’authentification durcies, politiques CORS/CSP propres et mise en cache CDN.',
              ]
            : [
                'AI-backed software still needs reproducible deployments. Multi-stage Alpine Docker builds keep container images small and consistent between local development and Linux VPS hosts.',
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
                'Que ce soit avec React, Next.js, Express ou Python (FastAPI), je cherche avant tout une architecture backend claire et des systèmes fiables en production.',
              ]
            : [
                'Across React, Next.js, Express, and Python with FastAPI, I focus on clear backend structure and production systems that hold up under real traffic.',
              ],
          quote: {
            lines: isFr
              ? [
                  'Une architecture backend claire et des systèmes fiables, du prototype local jusqu’au VPS auto-hébergé.',
                ]
              : [
                  'Clean backend architecture and reliable production systems, from local prototype to self-hosted VPS.',
                ],
            author: 'Abhay Jadhav',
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
            'Entre mes études en génie informatique à Pune, la maintenance de portails en ligne et l’hébergement sur Linux, mon travail couvre toute la chaîne jusqu’à la production.',
          ]
        : [
            'Between Computer Engineering coursework in Pune, maintaining live portals, and running self-hosted Linux servers, my work centers on owning the full stack in production.',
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
                'I also built a custom media management web app and portfolio for a commercial photographer, integrating Cloud Firestore with Cloudflare R2 object storage.',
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
                'Managing production infrastructure end-to-end means hardening API auth routes, tightening CORS/CSP policies, and configuring CDN caching for static assets.',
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
                'Le projet a remporté le prix Best Solution (Transportation & Mobility) au Smart Kopargaon Hackathon 2026.',
              ]
            : [
                'With KisanPool, we designed and delivered a full-stack rural equipment rental platform connecting local farmers with agricultural machinery using React, Node.js, Express, and MongoDB.',
                'It won Best Solution (Transportation & Mobility) at Smart Kopargaon Hackathon 2026.',
              ],
          inlineLinks: [
            { text: 'KisanPool', url: isFr ? '/fr/work/kisanpool' : '/work/kisanpool' },
          ],
          media: { tag: 'img', caption: 'System overview', variant: 'agent-sheet', accent: '#18181b' },
        },
      ],
      prev: {
        slug: 'words-about-ai',
        title: isFr ? 'L’IA et le savoir-faire backend' : 'AI integrations & backend craft',
      },
    },
  }
}
