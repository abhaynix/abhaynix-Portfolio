import { CASE_STUDIES } from './home'
import type { Locale, WorkCaseStudy } from './types'

export interface LocalizedWorkCaseStudy extends WorkCaseStudy {
  seoTitle: string
  seoDescription: string
  roleLabel: string
  stackLabel: string
  relatedSlugs: string[]
}

const FR_CONTENT: Record<string, {
  name: string
  tags: string
  year: string
  summary: string
  deliverables: string[]
  highlights: string[]
  linkLabel?: string
}> = {
  ssnlc: {
    name: 'SSNLC.IN : SSNLC Law College',
    tags: 'Full-Stack • Production • Client',
    year: '2024 – Présent',
    summary:
      'Conception et maintenance de SSNLC.IN, le portail web institutionnel du SSNLC Law College, associant un frontend Next.js à une API REST Express.js et MongoDB Atlas.',
    deliverables: [
      'Frontend institutionnel Next.js',
      'API REST Express.js',
      'Schéma MongoDB Atlas',
      'Workflow d’admission & tableau de bord admin',
    ],
    highlights: [
      'Développement d’un parcours complet de demande d’admission en ligne relié à un tableau de bord d’administration.',
      'Durcissement des routes d’authentification API et configuration des en-têtes CORS/CSP en production.',
      'Optimisation de la diffusion des médias et pages via la mise en cache CDN.',
    ],
    linkLabel: 'Visiter SSNLC.IN',
  },
  interviewiq: {
    name: 'InterviewIQ.AI',
    tags: 'Intégration IA • Full-Stack • Docker',
    year: '2026',
    summary:
      'Application web d’entretiens techniques assistés par IA analysant les CV au format PDF et les fiches de poste pour générer des questions contextuelles.',
    deliverables: [
      'Frontend React',
      'API Node.js & Express',
      'Persistance MongoDB',
      'Pipeline IA Groq & Gemini',
      'Build Docker Alpine multi-étapes',
    ],
    highlights: [
      'Analyse de CV PDF et de descriptions de poste pour adapter les séries de questions via les API Groq et Gemini.',
      'Intégration de Google OAuth avec gestion de session et validation stricte côté serveur.',
      'Conteneurisation reproductible grâce à des images Docker Alpine multi-étapes.',
    ],
    linkLabel: 'github.com/abhaynix',
  },
  kisanpool: {
    name: 'KisanPool',
    tags: 'Lauréat Hackathon • Stack MERN',
    year: '2026',
    summary:
      'Plateforme full-stack de location de matériel agricole reliant les agriculteurs locaux aux propriétaires de machines autour de Pune et dans la région.',
    deliverables: [
      'Application web React',
      'API REST Node.js & Express',
      'Couche de données MongoDB',
      'Parcours de partage d’équipements',
    ],
    highlights: [
      'Prix Best Solution (Transportation & Mobility) au Smart Kopargaon Hackathon 2026.',
      'Récompensé pour son impact social et son architecture système pragmatique.',
    ],
    linkLabel: 'github.com/abhaynix',
  },
  photostudio: {
    name: 'Plateforme Photo & Médias',
    tags: 'Client • Cloud Firestore • Cloudflare R2',
    year: '2024 – Présent',
    summary:
      'Application web de gestion média et portfolio réalisée sur mesure pour un photographe commercial, associant Cloud Firestore au stockage objet Cloudflare R2.',
    deliverables: [
      'Interface de gestion média sur mesure',
      'Intégration Cloud Firestore',
      'Stockage objet Cloudflare R2',
      'Optimisation du cache CDN',
    ],
    highlights: [
      'Téléversement de médias et indexation de galeries via Cloud Firestore et Cloudflare R2.',
      'Configuration du cache CDN et des pipelines d’images responsives pour les galeries.',
    ],
  },
  'vps-infra': {
    name: 'Infrastructure VPS & CI/CD auto-hébergée',
    tags: 'DevOps • Docker • Traefik',
    year: '2024 – Présent',
    summary:
      'Infrastructure de production auto-hébergée sur VPS Linux exécutant des applications conteneurisées derrière Traefik et Caddy avec SSL/TLS automatisé et déploiements GitHub Actions.',
    deliverables: [
      'Docker & Docker Compose',
      'Reverse proxy Traefik & Caddy',
      'Certificats SSL/TLS Let’s Encrypt automatisés',
      'Pipelines GitHub Actions CI/CD',
    ],
    highlights: [
      'Déploiements conteneurisés automatisés et renouvellement SSL/TLS Let’s Encrypt sur serveurs Linux VPS.',
      'Durcissement des routes d’authentification, politiques CORS/CSP et configuration du cache CDN.',
    ],
  },
}

const SEO_DETAILS: Record<Locale, Record<string, {
  seoTitle: string
  seoDescription: string
  roleLabel: string
  stackLabel: string
  relatedSlugs: string[]
}>> = {
  en: {
    ssnlc: {
      seoTitle: 'SSNLC.IN — Next.js & Express Institutional Portal | Abhay Jadhav',
      seoDescription: 'Case study for SSNLC.IN, a live institutional web portal for SSNLC Law College built with Next.js, Express.js REST API, MongoDB Atlas, and an admin dashboard.',
      roleLabel: 'Full-Stack Web Engineering & Production Maintenance',
      stackLabel: 'Next.js · Express.js · MongoDB Atlas · CDN',
      relatedSlugs: ['interviewiq', 'vps-infra'],
    },
    interviewiq: {
      seoTitle: 'InterviewIQ.AI — AI Mock Interview App (React, Gemini, Docker) | Abhay Jadhav',
      seoDescription: 'Case study for InterviewIQ.AI, an AI technical interview web app parsing resume PDFs with React, Node.js, Express, MongoDB, Groq and Gemini APIs, and Alpine Docker.',
      roleLabel: 'Full-Stack AI Application & Containerized Deployment',
      stackLabel: 'React · Node.js · Express · MongoDB · Groq & Gemini · Docker',
      relatedSlugs: ['ssnlc', 'vps-infra'],
    },
    kisanpool: {
      seoTitle: 'KisanPool — Rural Equipment Rental Platform (MERN Stack) | Abhay Jadhav',
      seoDescription: 'Case study for KisanPool, a MERN-stack agricultural machinery rental platform in Maharashtra and Best Solution winner at Smart Kopargaon Hackathon 2026.',
      roleLabel: 'Full-Stack MERN Architecture · Hackathon Winner',
      stackLabel: 'React · Node.js · Express.js · MongoDB',
      relatedSlugs: ['ssnlc', 'photostudio'],
    },
    photostudio: {
      seoTitle: 'Commercial Media & Portfolio App (Firestore + Cloudflare R2) | Abhay Jadhav',
      seoDescription: 'Case study for a commercial photography media management and gallery delivery platform built with Cloud Firestore, Cloudflare R2 object storage, and CDN caching.',
      roleLabel: 'Client Web App & Media Delivery Pipeline',
      stackLabel: 'Cloud Firestore · Cloudflare R2 · CDN Caching',
      relatedSlugs: ['ssnlc', 'vps-infra'],
    },
    'vps-infra': {
      seoTitle: 'Self-Hosted Linux VPS, Docker & Traefik CI/CD Stack | Abhay Jadhav',
      seoDescription: 'Case study on self-hosted Linux VPS production infrastructure with Docker, Traefik, Caddy, automated Let’s Encrypt SSL/TLS, and GitHub Actions CI/CD.',
      roleLabel: 'DevOps, Reverse Proxy & Automated Deployment',
      stackLabel: 'Docker · Traefik · Caddy · Let’s Encrypt · GitHub Actions',
      relatedSlugs: ['interviewiq', 'ssnlc'],
    },
  },
  fr: {
    ssnlc: {
      seoTitle: 'SSNLC.IN — Portail Next.js & Express | Abhay Jadhav',
      seoDescription: 'Étude de cas SSNLC.IN : portail institutionnel du SSNLC Law College conçu avec Next.js, API REST Express.js, MongoDB Atlas et tableau de bord admin.',
      roleLabel: 'Développement Full-Stack & Maintenance en Production',
      stackLabel: 'Next.js · Express.js · MongoDB Atlas · CDN',
      relatedSlugs: ['interviewiq', 'vps-infra'],
    },
    interviewiq: {
      seoTitle: 'InterviewIQ.AI — Plateforme d’entretiens IA | Abhay Jadhav',
      seoDescription: 'Étude de cas InterviewIQ.AI : application web d’entretiens IA avec analyse de CV PDF, React, Node.js, Express, MongoDB, API Groq & Gemini et Docker Alpine.',
      roleLabel: 'Application IA Full-Stack & Déploiement Conteneurisé',
      stackLabel: 'React · Node.js · Express · MongoDB · Groq & Gemini · Docker',
      relatedSlugs: ['ssnlc', 'vps-infra'],
    },
    kisanpool: {
      seoTitle: 'KisanPool — Plateforme de location agricole (MERN) | Abhay Jadhav',
      seoDescription: 'Étude de cas KisanPool : plateforme MERN de location de matériel agricole, lauréate du prix Best Solution au Smart Kopargaon Hackathon 2026.',
      roleLabel: 'Architecture MERN Full-Stack · Lauréat Hackathon',
      stackLabel: 'React · Node.js · Express.js · MongoDB',
      relatedSlugs: ['ssnlc', 'photostudio'],
    },
    photostudio: {
      seoTitle: 'Plateforme Photo & Médias (Firestore + Cloudflare R2) | Abhay Jadhav',
      seoDescription: 'Étude de cas d’une plateforme de gestion média et galerie photo construite avec Cloud Firestore, Cloudflare R2 et mise en cache CDN.',
      roleLabel: 'Application Web Client & Pipeline Médias',
      stackLabel: 'Cloud Firestore · Cloudflare R2 · Cache CDN',
      relatedSlugs: ['ssnlc', 'vps-infra'],
    },
    'vps-infra': {
      seoTitle: 'Infrastructure VPS Linux, Docker & Traefik CI/CD | Abhay Jadhav',
      seoDescription: 'Étude de cas sur l’infrastructure VPS Linux auto-hébergée avec Docker, Traefik, Caddy, certificats SSL/TLS Let’s Encrypt et CI/CD GitHub Actions.',
      roleLabel: 'DevOps, Reverse Proxy & Déploiement Automatisé',
      stackLabel: 'Docker · Traefik · Caddy · Let’s Encrypt · GitHub Actions',
      relatedSlugs: ['interviewiq', 'ssnlc'],
    },
  },
}

export function getLocalizedProject(slug: string, locale: Locale): LocalizedWorkCaseStudy {
  const base = CASE_STUDIES[slug] || CASE_STUDIES.ssnlc
  const seo = SEO_DETAILS[locale][base.slug] || SEO_DETAILS[locale].ssnlc
  if (locale === 'fr' && FR_CONTENT[base.slug]) {
    const fr = FR_CONTENT[base.slug]
    return {
      ...base,
      name: fr.name,
      tags: fr.tags,
      year: fr.year,
      summary: fr.summary,
      deliverables: fr.deliverables,
      highlights: fr.highlights,
      linkLabel: fr.linkLabel,
      ...seo,
    }
  }
  return {
    ...base,
    ...seo,
  }
}

export function getAllLocalizedProjects(locale: Locale): LocalizedWorkCaseStudy[] {
  return Object.keys(CASE_STUDIES).map((slug) => getLocalizedProject(slug, locale))
}
