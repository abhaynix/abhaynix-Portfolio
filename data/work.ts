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
  overview: string[]
  facts: Array<{ label: string; value: string }>
}> = {
  ssnlc: {
    name: 'SSNLC.IN : SSNLC Law College',
    tags: 'Full-Stack, Production, Client',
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
    overview: [
      'SSNLC.IN est le site public du SSNLC Law College. Il couvre les pages dont une institution a besoin : formations, corps enseignant, annonces, événements, galerie, contact et bulletin d’actualités, ainsi qu’un espace d’administration protégé par authentification JWT pour gérer les annonces et les liens importants.',
      'Le frontend Next.js transmet chaque requête /api au service Express via le réseau Docker : les visiteurs ne dialoguent qu’avec une seule origine et l’API n’est pas exposée comme hôte public distinct. Les deux services tournent en pile Docker Compose sur un VPS Linux.',
    ],
    facts: [
      { label: 'Client', value: 'SSNLC Law College' },
      { label: 'Site en production', value: 'ssnlc.in' },
      { label: 'Frontend', value: 'Next.js 14 (App Router), Tailwind CSS' },
      { label: 'Backend', value: 'Express.js, MongoDB avec Mongoose, authentification JWT et mots de passe hachés avec bcrypt' },
      { label: 'Périmètre', value: '11 pages publiques, une connexion admin et un tableau de bord' },
      { label: 'Déploiement', value: 'Docker Compose (client Next.js et API Express) sur un VPS Linux' },
      { label: 'Actif depuis', value: '2024' },
    ],
  },
  interviewiq: {
    name: 'InterviewIQ.AI',
    tags: 'Intégration IA, Full-Stack, Docker',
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
    linkLabel: 'interview.exdevx.in',
    overview: [
      'InterviewIQ.AI est une application web d’entretiens techniques simulés. Le candidat fournit un CV en PDF et une fiche de poste, le backend analyse les deux, et les API Groq et Gemini génèrent des questions adaptées au poste plutôt qu’une banque de questions générique.',
      'Comme la fiabilité d’un modèle dépend de ses entrées, chaque requête passe par une validation stricte côté serveur avant d’atteindre une API d’IA. Google OAuth avec gestion de session protège l’état utilisateur, et un build Docker Alpine multi-étapes garde l’image déployée légère et reproductible.',
    ],
    facts: [
      { label: 'Année', value: '2026' },
      { label: 'Site en production', value: 'interview.exdevx.in' },
      { label: 'Entrées', value: 'CV en PDF et fiche de poste' },
      { label: 'Fournisseurs d’IA', value: 'API Groq et Gemini' },
      { label: 'Frontend', value: 'React' },
      { label: 'Backend', value: 'Node.js, Express, MongoDB' },
      { label: 'Authentification', value: 'Google OAuth avec gestion de session' },
      { label: 'Packaging', value: 'Build Docker Alpine multi-étapes' },
    ],
  },
  kisanpool: {
    name: 'KisanPool',
    tags: 'Lauréat Hackathon, Mobile & Temps réel',
    year: '2026',
    summary:
      'Application de transport partagé de produits agricoles pour les agriculteurs indiens : elle associe la demande d’un agriculteur à un véhicule vérifié à proximité ayant de la place, partage le coût du trajet et suit le trajet en direct.',
    deliverables: [
      'Application mobile Expo pour agriculteurs et transporteurs',
      'API Express & Socket.io avec suivi de trajet en direct',
      'Couche de données MongoDB',
      'Paiements Razorpay et versement automatique au transporteur',
      'Console d’administration web (utilisateurs, KYC, véhicules)',
    ],
    highlights: [
      'Prix Best Solution (Transportation & Mobility) au Smart Kopargaon Hackathon 2026.',
      'Partage du coût du trajet à 60/40, paiement de la part de l’agriculteur via Razorpay et versement automatique au transporteur à la livraison.',
      'Mise en relation réservée aux véhicules vérifiés (KYC) et demandes par commande vocale dans la langue de l’agriculteur.',
    ],
    linkLabel: 'github.com/abhaynix/KisanPool',
    overview: [
      'KisanPool est une application de transport partagé de produits pour les agriculteurs indiens. La demande d’un agriculteur est associée à un véhicule vérifié à proximité ayant de la place, le coût du trajet est partagé à 60/40, la part de l’agriculteur est payée via Razorpay et le transporteur est payé automatiquement à la livraison.',
      'Une seule application Expo sert agriculteurs et transporteurs, un backend Express et Socket.io diffuse le suivi de trajet en direct, et une console d’administration web gère utilisateurs, contrôles KYC et véhicules. Les agriculteurs peuvent aussi passer commande à la voix, dans leur langue, grâce à Sarvam AI.',
    ],
    facts: [
      { label: 'Année', value: '2026' },
      { label: 'Distinction', value: 'Best Solution, Transportation & Mobility, Smart Kopargaon Hackathon 2026' },
      { label: 'Application mobile', value: 'Expo SDK 54, React Native 0.81, React 19 (une seule app pour agriculteurs et transporteurs)' },
      { label: 'Console d’administration', value: 'Application web Vite et React' },
      { label: 'Backend', value: 'Express, Socket.io, Mongoose, MongoDB en replica set' },
      { label: 'Intégrations', value: 'Razorpay, Fast2SMS (OTP), Sarvam AI (voix), Google Maps, Cloudinary' },
      { label: 'Code source', value: 'github.com/abhaynix/KisanPool' },
    ],
  },
  photostudio: {
    name: 'Plateforme Photo & Médias',
    tags: 'Client, Cloud Firestore, Cloudflare R2',
    year: '2024 – Présent',
    summary:
      'Application web de gestion média et portfolio réalisée pour un photographe commercial, associant Cloud Firestore au stockage objet Cloudflare R2.',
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
    overview: [
      'Il s’agit d’une application web de gestion média et d’un portfolio sur mesure pour un photographe commercial. Cloud Firestore stocke les métadonnées qui alimentent galeries et recherche, tandis que les fichiers image résident dans le stockage objet Cloudflare R2.',
      'Les pages de galerie sont servies via un cache CDN et des pipelines d’images responsives : les grands ensembles de photos restent rapides à parcourir sans stocker de fichiers lourds dans la base de données.',
    ],
    facts: [
      { label: 'Client', value: 'Photographe commercial' },
      { label: 'Métadonnées', value: 'Cloud Firestore' },
      { label: 'Stockage des fichiers', value: 'Stockage objet Cloudflare R2' },
      { label: 'Diffusion', value: 'Cache CDN et pipelines d’images responsives' },
      { label: 'Actif depuis', value: '2024' },
    ],
  },
  'vps-infra': {
    name: 'Infrastructure VPS & CI/CD auto-hébergée',
    tags: 'DevOps, Docker, Traefik',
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
    overview: [
      'Voici l’infrastructure VPS Linux auto-hébergée derrière mes applications de production. Les services conteneurisés tournent avec Docker et Docker Compose derrière un reverse proxy Traefik ou Caddy, qui obtient et renouvelle automatiquement les certificats TLS Let’s Encrypt.',
      'Des pipelines GitHub Actions automatisent les déploiements, et la configuration inclut le durcissement de production : routes d’authentification API protégées, politiques CORS et CSP resserrées et cache CDN pour les ressources statiques.',
    ],
    facts: [
      { label: 'Hôtes', value: 'VPS Linux' },
      { label: 'Conteneurs', value: 'Docker et Docker Compose' },
      { label: 'Reverse proxy', value: 'Traefik et Caddy' },
      { label: 'HTTPS', value: 'Certificats TLS Let’s Encrypt automatisés' },
      { label: 'CI/CD', value: 'GitHub Actions' },
      { label: 'Actif depuis', value: '2024' },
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
      seoTitle: 'SSNLC.IN — Next.js & Express College Portal | Abhay Jadhav',
      seoDescription: 'Case study: SSNLC.IN, a live portal for SSNLC Law College built with Next.js, Express, MongoDB Atlas and an admin dashboard. See the stack and highlights.',
      roleLabel: 'Full-Stack Web Engineering & Production Maintenance',
      stackLabel: 'Next.js · Express.js · MongoDB Atlas · CDN',
      relatedSlugs: ['interviewiq', 'vps-infra'],
    },
    interviewiq: {
      seoTitle: 'InterviewIQ.AI — AI Mock Interview App | Abhay Jadhav',
      seoDescription: 'Case study: InterviewIQ.AI reads resume PDFs and job descriptions to generate interview questions with Gemini and Groq. See the stack and Docker setup.',
      roleLabel: 'Full-Stack AI Application & Containerized Deployment',
      stackLabel: 'React · Node.js · Express · MongoDB · Groq & Gemini · Docker',
      relatedSlugs: ['ssnlc', 'vps-infra'],
    },
    kisanpool: {
      seoTitle: 'KisanPool — Shared Produce Transport App | Abhay Jadhav',
      seoDescription: 'KisanPool case study: a shared produce transport app for Indian farmers (Expo, Express, Socket.io, MongoDB) and Best Solution winner. Read the details.',
      roleLabel: 'Full-Stack Mobile & Realtime Architecture · Hackathon Winner',
      stackLabel: 'Expo · React Native · Express.js · Socket.io · MongoDB',
      relatedSlugs: ['ssnlc', 'photostudio'],
    },
    photostudio: {
      seoTitle: 'Photo Media App: Firestore & Cloudflare R2 | Abhay Jadhav',
      seoDescription: 'Case study: a media management and gallery app for a commercial photographer using Cloud Firestore, Cloudflare R2 and CDN caching. See the details.',
      roleLabel: 'Client Web App & Media Delivery Pipeline',
      stackLabel: 'Cloud Firestore · Cloudflare R2 · CDN Caching',
      relatedSlugs: ['ssnlc', 'vps-infra'],
    },
    'vps-infra': {
      seoTitle: 'Self-Hosted Linux VPS, Docker & Traefik | Abhay Jadhav',
      seoDescription: 'Case study: self-hosted Linux VPS infrastructure with Docker, Traefik, Caddy, Let’s Encrypt HTTPS and GitHub Actions CI/CD. See how it is set up.',
      roleLabel: 'DevOps, Reverse Proxy & Automated Deployment',
      stackLabel: 'Docker · Traefik · Caddy · Let’s Encrypt · GitHub Actions',
      relatedSlugs: ['interviewiq', 'ssnlc'],
    },
  },
  fr: {
    ssnlc: {
      seoTitle: 'SSNLC.IN — Portail Next.js & Express | Abhay Jadhav',
      seoDescription: 'Étude de cas SSNLC.IN : portail du SSNLC Law College avec Next.js, Express, MongoDB Atlas et tableau de bord admin. Voir la stack et les points clés.',
      roleLabel: 'Développement Full-Stack & Maintenance en Production',
      stackLabel: 'Next.js · Express.js · MongoDB Atlas · CDN',
      relatedSlugs: ['interviewiq', 'vps-infra'],
    },
    interviewiq: {
      seoTitle: 'InterviewIQ.AI — Entretiens simulés par IA | Abhay Jadhav',
      seoDescription: 'Étude de cas InterviewIQ.AI : analyse de CV PDF et de fiches de poste pour générer des questions avec Gemini et Groq. Voir la stack et Docker.',
      roleLabel: 'Application IA Full-Stack & Déploiement Conteneurisé',
      stackLabel: 'React · Node.js · Express · MongoDB · Groq & Gemini · Docker',
      relatedSlugs: ['ssnlc', 'vps-infra'],
    },
    kisanpool: {
      seoTitle: 'KisanPool — Transport partagé de produits | Abhay Jadhav',
      seoDescription: 'Étude de cas KisanPool : application de transport partagé de produits agricoles (Expo, Express, Socket.io, MongoDB), lauréate Best Solution. Lire la suite.',
      roleLabel: 'Architecture Full-Stack Mobile & Temps réel · Lauréat Hackathon',
      stackLabel: 'Expo · React Native · Express.js · Socket.io · MongoDB',
      relatedSlugs: ['ssnlc', 'photostudio'],
    },
    photostudio: {
      seoTitle: 'Plateforme photo : Firestore & R2 | Abhay Jadhav',
      seoDescription: 'Étude de cas : application de gestion média et galerie pour un photographe commercial avec Cloud Firestore, Cloudflare R2 et cache CDN. Voir le détail.',
      roleLabel: 'Application Web Client & Pipeline Médias',
      stackLabel: 'Cloud Firestore · Cloudflare R2 · Cache CDN',
      relatedSlugs: ['ssnlc', 'vps-infra'],
    },
    'vps-infra': {
      seoTitle: 'VPS Linux auto-hébergé, Docker & Traefik | Abhay Jadhav',
      seoDescription: 'Étude de cas : infrastructure VPS Linux auto-hébergée avec Docker, Traefik, Caddy, HTTPS Let’s Encrypt et CI/CD GitHub Actions. Voir la configuration.',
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
      overview: fr.overview,
      facts: fr.facts,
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
