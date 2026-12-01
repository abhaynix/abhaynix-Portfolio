export type Locale = 'en' | 'fr'

export interface MosaicArtwork {
  variant:
    | 'hero-ui'
    | 'glass-cards'
    | 'workflow'
    | 'dark-synth'
    | 'light-manifesto'
    | 'command-bar'
    | 'prompt-glow'
    | 'amber-mark'
    | 'light-community'
    | 'type-specimen'
    | 'metrics-dark'
    | 'orbit-pulse'
    | 'pro-card'
    | 'icon-tile'
    | 'framework-green'
    | 'feature-grid'
    | 'collage-tiles'
    | 'teal-banner'
    | 'red-poster'
    | 'pricing-cols'
    | 'split-screen'
    | 'node-graph'
    | 'sphere-amber'
    | 'blue-layers'
    | 'light-editorial'
    | 'violet-emblem'
    | 'audio-wave'
    | 'monochrome-grid'
    | 'headline-glow'
    | 'device-mockup'
    | 'plugin-cube'
    | 'stacked-titles'
    | 'radial-radar'
    | 'entry-excerpt'
    | 'os-desktop'
    | 'agent-sheet'
  accent: string
  secondary?: string
  title?: string
  subtitle?: string
  badge?: string
}

export interface MosaicCell {
  id: string
  column: 1 | 2 | 3
  order: number
  kind: 'media' | 'testimonial' | 'entry'
  mediaTag?: 'img' | 'video'
  roleButton?: boolean
  ratio?: string
  href?: string
  workSlug?: string
  labelName: string
  labelTags?: string
  light?: boolean
  artwork?: MosaicArtwork
  entryKind?: 'writing' | 'experiment'
  excerpt?: string
  quote?: string
  authorName?: string
  authorRole?: string
  companyName?: string
  companyMark?: string
  testimonialAccent?: string
}

export interface WorkCaseStudy {
  slug: string
  name: string
  tags: string
  year: string
  summary: string
  deliverables: string[]
  highlights: string[]
  accent: string
  url?: string
  linkLabel?: string
  artwork: MosaicArtwork
}

export interface WritingSection {
  id: string
  label: string
  heading: string
  paragraphs: string[]
  afterParagraphs?: string[]
  inlineLinks?: Array<{ text: string; url: string }>
  quote?: {
    lines: string[]
    author: string
  }
  media?: {
    tag: 'video' | 'img'
    caption: string
    variant: 'hero-ui' | 'light-manifesto' | 'glass-cards' | 'feature-grid' | 'monochrome-grid'
    accent: string
  }
  linkLine?: {
    prefix: string
    label: string
    href: string
  }
}

export interface WritingArticle {
  slug: string
  date: string
  title: string
  intro: string[]
  sections: WritingSection[]
  prev?: { slug: string; title: string }
  next?: { slug: string; title: string }
}

export const SITE_META = {
  en: {
    designerName: 'Abhay Jadhav',
    altName: 'abhaynix',
    role: 'FULL-STACK DEVELOPER',
    intro:
      'I build things for the future.\nFull-Stack Developer · Computer Engineering Student ',
    bookCall: 'Explore work',
    auditCta: 'Web / code audit',
    availability: 'Pune, Maharashtra, India · 2024 – Present',
    clientsTitle: 'Projects & Clients',
    opensNewTab: 'opens in a new tab',
    dock: {
      assistantLabel: 'PORTFOLIO Q&A',
      ask: 'Ask',
      works: 'Works',
      about: 'About',
      services: 'Services',
      contact: 'Contact',
      emailLabel: 'Email',
      emailValue: 'abhayyy.dev@gmail.com',
      phoneLabel: 'Phone',
      phoneValue: '+91 7020401094',
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Copy failed',
      githubLabel: 'GitHub',
      githubValue: 'github.com/abhaynix',
      githubUrl: 'https://github.com/abhaynix',
      linkedinLabel: 'LinkedIn',
      linkedinValue: 'Abhay Jadhav',
      linkedinUrl: 'https://www.linkedin.com/in/abhay-jadhav-56a623309',
      auditLabel: 'Audit',
      auditValue: 'Web / System (Free)',
      askPlaceholder: 'Ask anything about Abhay…',
      askGreeting: 'Ask about my tech stack, projects (SSNLC.IN, InterviewIQ.AI, KisanPool), DevOps setup, or education.',
      suggestions: [
        'What stack does Abhay use?',
        'Tell me about his projects',
        'What is his DevOps setup?',
      ],
    },
    audit: {
      title: 'Free web & system audit, Abhay Jadhav',
      back: '← Back',
      badge: 'Open for freelance & builds',
      heading: 'I’ll find what’s slowing down your web app. For free.',
      lede: 'Send me a link—website, web app, or REST API. I’ll review your frontend performance, auth & CORS/CSP posture, and caching setup with actionable fixes.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      urlLabel: 'Product or website URL',
      urlPlaceholder: 'https://yourproduct.com',
      focusLabel: 'Focus area',
      focusOptional: 'Optional',
      focusPlaceholder: 'API latency, Docker/VPS, auth, Next.js…',
      detailsLabel: 'More details',
      detailsPlaceholder: 'Anything I should know before I start?',
      uploadLabel: 'Upload attachment',
      uploadHint: 'PNG, JPG, WebP, GIF or PDF, up to 4 MB',
      fileSizeError: 'That file is over 4 MB. Choose a smaller file.',
      submit: 'Get my free audit',
      submittedTitle: 'Continue in your email app',
      submittedCopy: 'Your email draft is ready. Review it and press Send to submit your request.',
      openEmail: 'Open email draft',
      draftTooLong: 'This request is too long to open as an email draft. Copy the text below into your email app.',
      recipientLabel: 'Send to',
      subjectLabel: 'Subject',
      copyRequest: 'Copy request',
      copiedRequest: 'Request copied',
      copyFailed: 'Could not copy. Select the text below and copy it manually.',
      attachReminder: 'Attach this file to the email draft before sending.',
      reset: 'Send another request',
    },
  },
  fr: {
    designerName: 'Abhay Jadhav',
    altName: 'abhaynix',
    role: 'DÉVELOPPEUR FULL-STACK',
    intro:
      'Je crée des produits pour le web.\nDéveloppeur Full-Stack · Étudiant en génie informatique · Pune, Inde',
    bookCall: 'Voir les projets',
    auditCta: 'Audit web / code',
    availability: 'Pune, Maharashtra, Inde · 2024 – Présent',
    clientsTitle: 'Projets & Clients',
    opensNewTab: 's’ouvre dans un nouvel onglet',
    dock: {
      assistantLabel: 'QUESTIONS SUR LE PORTFOLIO',
      ask: 'Questions',
      works: 'Projets',
      about: 'À propos',
      services: 'Services',
      contact: 'Contact',
      emailLabel: 'Email',
      emailValue: 'abhayyy.dev@gmail.com',
      phoneLabel: 'Téléphone',
      phoneValue: '+91 7020401094',
      copy: 'Copier',
      copied: 'Copié',
      copyFailed: 'Échec de la copie',
      githubLabel: 'GitHub',
      githubValue: 'github.com/abhaynix',
      githubUrl: 'https://github.com/abhaynix',
      linkedinLabel: 'LinkedIn',
      linkedinValue: 'Abhay Jadhav',
      linkedinUrl: 'https://www.linkedin.com/in/abhay-jadhav-56a623309',
      auditLabel: 'Audit',
      auditValue: 'Web / Système (gratuit)',
      askPlaceholder: 'Posez une question sur Abhay…',
      askGreeting: 'Posez vos questions sur ma stack technique, mes projets (SSNLC.IN, InterviewIQ.AI, KisanPool), mon setup DevOps ou ma formation.',
      suggestions: [
        'Quelle stack utilise Abhay ?',
        'Parle-moi de ses projets',
        'Quelle est son infrastructure DevOps ?',
      ],
    },
    audit: {
      title: 'Audit web & système gratuit, Abhay Jadhav',
      back: '← Retour',
      badge: 'Disponible pour missions',
      heading: 'Je trouve ce qui freine votre application web. Gratuitement.',
      lede: 'Envoyez-moi un lien — site web, application web ou API REST. J’analyse vos performances frontend, la sécurité (auth, CORS/CSP) et la mise en cache CDN.',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'Email',
      emailPlaceholder: 'vous@entreprise.com',
      urlLabel: 'URL du produit ou site web',
      urlPlaceholder: 'https://votreproduit.com',
      focusLabel: 'Zone prioritaire',
      focusOptional: 'Optionnel',
      focusPlaceholder: 'Latence API, Docker/VPS, auth, Next.js…',
      detailsLabel: 'Plus de détails',
      detailsPlaceholder: 'Des éléments utiles avant que je commence ?',
      uploadLabel: 'Ajouter une pièce jointe',
      uploadHint: 'PNG, JPG, WebP, GIF ou PDF, jusqu’à 4 Mo',
      fileSizeError: 'Ce fichier dépasse 4 Mo. Choisissez un fichier plus petit.',
      submit: 'Recevoir mon audit gratuit',
      submittedTitle: 'Continuer dans votre messagerie',
      submittedCopy: 'Votre brouillon est prêt. Vérifiez-le puis appuyez sur Envoyer pour transmettre votre demande.',
      openEmail: 'Ouvrir le brouillon',
      draftTooLong: 'La demande est trop longue pour un brouillon e-mail. Copiez le texte ci-dessous dans votre messagerie.',
      recipientLabel: 'Destinataire',
      subjectLabel: 'Objet',
      copyRequest: 'Copier la demande',
      copiedRequest: 'Demande copiée',
      copyFailed: 'Copie impossible. Sélectionnez le texte ci-dessous pour le copier.',
      attachReminder: 'Ajoutez ce fichier au brouillon avant de l’envoyer.',
      reset: 'Envoyer une autre demande',
    },
  },
}

export const CLIENTS = [
  { name: 'SSNLC.IN', slug: 'ssnlc', url: '#ssnlc' },
  { name: 'InterviewIQ.AI', slug: 'interviewiq', url: '#interviewiq' },
  { name: 'KisanPool', slug: 'kisanpool', url: '#kisanpool' },
]

export const CASE_STUDIES: Record<string, WorkCaseStudy> = {
  ssnlc: {
    slug: 'ssnlc',
    name: 'SSNLC.IN — SSNLC Law College',
    tags: 'Full-Stack • Production • Client',
    year: '2024 – Present',
    summary:
      'Engineered and maintain SSNLC.IN, the live institutional web portal for SSNLC Law College, combining a Next.js frontend with an Express.js REST API and MongoDB Atlas.',
    deliverables: [
      'Next.js Institutional Frontend',
      'Express.js REST API',
      'MongoDB Atlas Schema',
      'Admissions Inquiry & Admin Dashboard',
    ],
    highlights: [
      'Built an end-to-end online admissions inquiry workflow backed by an administrative management dashboard.',
      'Hardened API authentication routes and configured CORS/CSP headers in production.',
      'Configured institutional media and page asset delivery with CDN caching.',
    ],
    accent: '#60aaff',
    url: 'https://SSNLC.IN',
    linkLabel: 'Visit SSNLC.IN',
    artwork: { variant: 'hero-ui', accent: '#60aaff', secondary: '#818cf8', title: 'SSNLC.IN Portal' },
  },
  interviewiq: {
    slug: 'interviewiq',
    name: 'InterviewIQ.AI',
    tags: 'AI Integration • Full-Stack • Docker',
    year: '2026',
    summary:
      'AI-powered technical mock interview web application that parses candidate resume PDFs and job specifications to dynamically generate contextual technical interview questions.',
    deliverables: [
      'React Frontend',
      'Node.js & Express API',
      'MongoDB Persistence',
      'Groq & Gemini AI Pipeline',
      'Multi-Stage Alpine Docker Build',
    ],
    highlights: [
      'Parses candidate resume PDFs alongside job descriptions to tailor contextual interview rounds via Groq and Gemini APIs.',
      'Integrated secure Google OAuth with session handling and strict server-side input validation.',
      'Containerized for reproducible deployment using lean multi-stage Alpine Docker builds.',
    ],
    accent: '#818cf8',
    url: 'https://github.com/abhaynix',
    linkLabel: 'github.com/abhaynix',
    artwork: { variant: 'prompt-glow', accent: '#818cf8', secondary: '#38bdf8', title: 'InterviewIQ.AI' },
  },
  kisanpool: {
    slug: 'kisanpool',
    name: 'KisanPool',
    tags: 'Hackathon Winner • MERN Stack',
    year: '2026',
    summary:
      'Full-stack rural equipment rental platform connecting local farmers with agricultural machinery across Pune and surrounding regions.',
    deliverables: [
      'React Web Application',
      'Node.js & Express REST APIs',
      'MongoDB Data Layer',
      'Machinery Sharing Workflow',
    ],
    highlights: [
      'Awarded Best Solution (Transportation & Mobility) at Smart Kopargaon Hackathon 2026.',
      'Recognized for high-impact social engineering and practical, real-world system architecture.',
    ],
    accent: '#34d399',
    url: 'https://github.com/abhaynix',
    linkLabel: 'github.com/abhaynix',
    artwork: { variant: 'framework-green', accent: '#34d399', secondary: '#10b981', title: 'KisanPool · Winner 2026' },
  },
  photostudio: {
    slug: 'photostudio',
    name: 'Commercial Media & Portfolio App',
    tags: 'Client • Cloud Firestore • Cloudflare R2',
    year: '2024 – Present',
    summary:
      'Bespoke media management web app and portfolio platform built for a commercial photographer, pairing Cloud Firestore metadata with Cloudflare R2 object storage.',
    deliverables: [
      'Bespoke Media Management UI',
      'Cloud Firestore Integration',
      'Cloudflare R2 Object Storage',
      'CDN Cache Optimization',
    ],
    highlights: [
      'Integrated media uploads and gallery indexing using Cloud Firestore and Cloudflare R2.',
      'Configured CDN caching and responsive image pipelines for gallery asset delivery.',
    ],
    accent: '#f59e0b',
    artwork: { variant: 'sphere-amber', accent: '#f59e0b', secondary: '#fbbf24', title: 'Media + R2' },
  },
  'vps-infra': {
    slug: 'vps-infra',
    name: 'Self-Hosted VPS & CI/CD Stack',
    tags: 'DevOps • Docker • Traefik',
    year: '2024 – Present',
    summary:
      'Self-hosted Linux VPS production infrastructure running containerized web applications behind Traefik and Caddy with automated SSL/TLS and GitHub Actions deployments.',
    deliverables: [
      'Docker & Docker Compose',
      'Traefik & Caddy Reverse Proxy',
      'Automated Let’s Encrypt SSL/TLS',
      'GitHub Actions CI/CD',
    ],
    highlights: [
      'Automated container rollouts and Let’s Encrypt SSL/TLS certificate renewals on Linux VPS hosts.',
      'Configured production security and delivery across services: hardened API auth routes, updated CORS/CSP policies, and tuned CDN caching.',
    ],
    accent: '#38bdf8',
    artwork: { variant: 'radial-radar', accent: '#38bdf8', secondary: '#0ea5e9', title: 'VPS + Traefik' },
  },
}

export function getMosaicCells(locale: Locale): MosaicCell[] {
  const isFr = locale === 'fr'
  const t = {
    fullStackProd: isFr ? 'Full-Stack • Production • Client' : 'Full-Stack • Production • Client',
    aiFullStack: isFr ? 'IA • Full-Stack • Docker' : 'AI • Full-Stack • Docker',
    hackathonWinner: isFr ? 'Lauréat Hackathon • MERN' : 'Hackathon Winner • MERN',
    cloudMedia: isFr ? 'Firestore • Cloudflare R2' : 'Firestore • Cloudflare R2',
    devopsInfra: isFr ? 'Linux VPS • Traefik • CI/CD' : 'Linux VPS • Traefik • CI/CD',
  }

  return [
    // ======================== COLUMN 1 (16 cells) ========================
    {
      id: 'c1-00',
      column: 1,
      order: 0,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1920 / 1080',
      href: '?work=ssnlc',
      workSlug: 'ssnlc',
      labelName: 'SSNLC.IN',
      labelTags: t.fullStackProd,
      artwork: { variant: 'hero-ui', accent: '#60aaff', title: 'SSNLC Law College Portal' },
    },
    {
      id: 'c1-03',
      column: 1,
      order: 3,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1021 / 600',
      href: '?work=kisanpool',
      workSlug: 'kisanpool',
      labelName: 'KisanPool',
      labelTags: t.hackathonWinner,
      artwork: {
        variant: 'framework-green',
        accent: '#34d399',
        title: isFr ? 'Smart Kopargaon Hackathon 2026' : 'Smart Kopargaon Hackathon 2026',
      },
    },
    {
      id: 'c1-10',
      column: 1,
      order: 10,
      kind: 'entry',
      entryKind: 'writing',
      mediaTag: 'img',
      ratio: '2400 / 1500',
      href: isFr ? '/fr/writings/portfolio-update' : '/writings/portfolio-update',
      labelName: isFr ? 'Construire pour la production' : 'Shipping for production',
      excerpt: isFr
        ? 'De Next.js et Express au déploiement Docker sur VPS Linux avec Traefik et Let’s Encrypt.'
        : 'From Next.js and Express APIs to self-hosted Docker containers behind Traefik and Let’s Encrypt.',
    },
    {
      id: 'c1-13',
      column: 1,
      order: 13,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 406.8',
      labelName: 'Cloudflare R2 + Firestore',
      artwork: { variant: 'amber-mark', accent: '#f97316' },
    },
    {
      id: 'c1-15',
      column: 1,
      order: 15,
      kind: 'media',
      mediaTag: 'video',
      ratio: '3840 / 1984',
      href: '?work=photostudio',
      workSlug: 'photostudio',
      labelName: isFr ? 'Plateforme Photo & Médias' : 'Commercial Photo Platform',
      labelTags: t.cloudMedia,
      artwork: {
        variant: 'light-community',
        accent: '#22c55e',
        title: isFr ? 'Firestore + Cloudflare R2' : 'Firestore + Cloudflare R2',
      },
    },
    {
      id: 'c1-16',
      column: 1,
      order: 16,
      kind: 'media',
      mediaTag: 'video',
      ratio: '3840 / 2160',
      href: '?work=interviewiq',
      workSlug: 'interviewiq',
      labelName: 'InterviewIQ.AI',
      labelTags: t.aiFullStack,
      artwork: { variant: 'type-specimen', accent: '#fafafa', title: 'IQ' },
    },
    {
      id: 'c1-18',
      column: 1,
      order: 18,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1021 / 600',
      href: '?work=ssnlc',
      workSlug: 'ssnlc',
      labelName: 'SSNLC.IN',
      labelTags: t.fullStackProd,
      artwork: { variant: 'metrics-dark', accent: '#38bdf8', title: 'Admissions & Admin Dashboard' },
    },
    {
      id: 'c1-21',
      column: 1,
      order: 21,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1200 / 1200',
      href: '?work=interviewiq',
      workSlug: 'interviewiq',
      labelName: 'InterviewIQ.AI',
      labelTags: t.aiFullStack,
      artwork: { variant: 'icon-tile', accent: '#818cf8' },
    },
    {
      id: 'c1-24',
      column: 1,
      order: 24,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 261.6',
      labelName: 'OAuth · JWT · Cookie Sessions',
      artwork: { variant: 'workflow', accent: '#60aaff', title: 'Auth & Security' },
    },
    {
      id: 'c1-28',
      column: 1,
      order: 28,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 270',
      labelName: 'Docker Compose + Traefik',
      artwork: { variant: 'feature-grid', accent: '#f97316', title: 'Container Stack' },
    },
    {
      id: 'c1-33',
      column: 1,
      order: 33,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=interviewiq',
      workSlug: 'interviewiq',
      labelName: 'InterviewIQ.AI',
      labelTags: t.aiFullStack,
      artwork: { variant: 'violet-emblem', accent: '#8b5cf6' },
    },
    {
      id: 'c1-36',
      column: 1,
      order: 36,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 420',
      labelName: 'PostgreSQL · MongoDB · Prisma',
      artwork: { variant: 'monochrome-grid', accent: '#34d399', title: 'Databases' },
    },
    {
      id: 'c1-41',
      column: 1,
      order: 41,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=vps-infra',
      workSlug: 'vps-infra',
      labelName: 'Linux VPS + Traefik',
      labelTags: t.devopsInfra,
      artwork: { variant: 'split-screen', accent: '#f59e0b', title: 'TLS · REVERSE PROXY' },
    },
    {
      id: 'c1-45',
      column: 1,
      order: 45,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=vps-infra',
      workSlug: 'vps-infra',
      labelName: 'CI/CD Pipeline',
      labelTags: t.devopsInfra,
      artwork: { variant: 'node-graph', accent: '#d4d5d2', title: 'GitHub Actions' },
    },
    {
      id: 'c1-49',
      column: 1,
      order: 49,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=kisanpool',
      workSlug: 'kisanpool',
      labelName: 'KisanPool',
      labelTags: t.hackathonWinner,
      artwork: { variant: 'collage-tiles', accent: '#22c55e' },
    },
    {
      id: 'c1-53',
      column: 1,
      order: 53,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '1088 / 600',
      labelName: 'FastAPI + Python REST APIs',
      artwork: { variant: 'command-bar', accent: '#60aaff', title: 'FastAPI Endpoints' },
    },

    // ======================== COLUMN 2 (16 cells) ========================
    {
      id: 'c2-01',
      column: 2,
      order: 1,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1920 / 1080',
      href: '?work=interviewiq',
      workSlug: 'interviewiq',
      labelName: 'InterviewIQ.AI',
      labelTags: t.aiFullStack,
      artwork: { variant: 'feature-grid', accent: '#34d399', title: 'Resume PDF → AI Questions' },
    },
    {
      id: 'c2-04',
      column: 2,
      order: 4,
      kind: 'media',
      mediaTag: 'video',
      roleButton: true,
      ratio: '420 / 236.4',
      labelName: 'Google OAuth + Session Auth',
      artwork: { variant: 'glass-cards', accent: '#60aaff', title: 'Hardened API Auth' },
    },
    {
      id: 'c2-06',
      column: 2,
      order: 6,
      kind: 'media',
      mediaTag: 'video',
      roleButton: true,
      ratio: '420 / 236.4',
      labelName: 'Groq & Gemini APIs',
      artwork: { variant: 'orbit-pulse', accent: '#818cf8' },
    },
    {
      id: 'c2-08',
      column: 2,
      order: 8,
      kind: 'entry',
      entryKind: 'writing',
      mediaTag: 'img',
      ratio: '2400 / 1500',
      href: isFr ? '/fr/writings/words-about-ai' : '/writings/words-about-ai',
      labelName: isFr ? 'L’IA et le savoir-faire backend' : 'AI integrations & backend craft',
      excerpt: isFr
        ? 'Allier les API Gemini et Groq à une architecture robuste : validation stricte, OAuth et conteneurs Docker.'
        : 'Pairing Gemini and Groq APIs with reliable backend craft: strict validation, OAuth, and Alpine Docker builds.',
    },
    {
      id: 'c2-12',
      column: 2,
      order: 12,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 420',
      labelName: 'React · Next.js · TypeScript',
      artwork: { variant: 'command-bar', accent: '#a3a3a3', title: 'Frontend Stack' },
    },
    {
      id: 'c2-20',
      column: 2,
      order: 20,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=interviewiq',
      workSlug: 'interviewiq',
      labelName: 'InterviewIQ.AI',
      labelTags: t.aiFullStack,
      artwork: { variant: 'prompt-glow', accent: '#818cf8', title: 'Groq + Gemini Engine' },
    },
    {
      id: 'c2-25',
      column: 2,
      order: 25,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1088 / 600',
      href: '?work=ssnlc',
      workSlug: 'ssnlc',
      labelName: 'SSNLC.IN',
      labelTags: t.fullStackProd,
      artwork: { variant: 'pro-card', accent: '#60aaff', title: 'Next.js + MongoDB Atlas' },
    },
    {
      id: 'c2-32',
      column: 2,
      order: 32,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=photostudio',
      workSlug: 'photostudio',
      labelName: 'Media Asset Pipeline',
      labelTags: t.cloudMedia,
      artwork: { variant: 'collage-tiles', accent: '#38bdf8' },
    },
    {
      id: 'c2-35',
      column: 2,
      order: 35,
      kind: 'media',
      mediaTag: 'video',
      ratio: '3840 / 2160',
      href: '?work=vps-infra',
      workSlug: 'vps-infra',
      labelName: 'CI/CD & Docker',
      labelTags: t.devopsInfra,
      artwork: { variant: 'workflow', accent: '#34d399', title: 'Multi-Stage Alpine' },
    },
    {
      id: 'c2-38',
      column: 2,
      order: 38,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1920 / 1080',
      href: '?work=kisanpool',
      workSlug: 'kisanpool',
      labelName: 'KisanPool',
      labelTags: t.hackathonWinner,
      artwork: { variant: 'headline-glow', accent: '#60aaff', title: 'Rural Machinery Sharing' },
    },
    {
      id: 'c2-40',
      column: 2,
      order: 40,
      kind: 'media',
      mediaTag: 'video',
      ratio: '16 / 10',
      href: '?work=photostudio',
      workSlug: 'photostudio',
      labelName: 'Portfolio & R2 Storage',
      labelTags: t.cloudMedia,
      artwork: { variant: 'light-editorial', accent: '#22c55e', title: 'CDN Cached Assets' },
    },
    {
      id: 'c2-43',
      column: 2,
      order: 43,
      kind: 'media',
      mediaTag: 'img',
      ratio: '936 / 550',
      href: '?work=vps-infra',
      workSlug: 'vps-infra',
      labelName: 'Traefik + Let’s Encrypt',
      labelTags: t.devopsInfra,
      artwork: { variant: 'radial-radar', accent: '#f59e0b' },
    },
    {
      id: 'c2-46',
      column: 2,
      order: 46,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1021 / 600',
      href: '?work=ssnlc',
      workSlug: 'ssnlc',
      labelName: 'SSNLC.IN',
      labelTags: t.fullStackProd,
      artwork: { variant: 'hero-ui', accent: '#38bdf8', title: 'Admissions Inquiry Flow' },
    },
    {
      id: 'c2-48',
      column: 2,
      order: 48,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=photostudio',
      workSlug: 'photostudio',
      labelName: 'Media Management',
      labelTags: t.cloudMedia,
      artwork: { variant: 'device-mockup', accent: '#f59e0b', title: 'Cloudflare R2' },
    },
    {
      id: 'c2-51',
      column: 2,
      order: 51,
      kind: 'media',
      mediaTag: 'video',
      ratio: '2056 / 2160',
      href: '?work=interviewiq',
      workSlug: 'interviewiq',
      labelName: 'InterviewIQ.AI',
      labelTags: t.aiFullStack,
      artwork: { variant: 'plugin-cube', accent: '#a78bfa', title: 'Contextual Interviewing' },
    },
    {
      id: 'c2-57',
      column: 2,
      order: 57,
      kind: 'media',
      mediaTag: 'video',
      ratio: '420 / 280',
      href: '?work=kisanpool',
      workSlug: 'kisanpool',
      labelName: 'KisanPool',
      labelTags: t.hackathonWinner,
      artwork: { variant: 'dark-synth', accent: '#60aaff', title: 'REST APIs' },
    },

    // ======================== COLUMN 3 (18 cells) ========================
    {
      id: 'c3-02',
      column: 3,
      order: 2,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1920 / 1080',
      href: '?work=kisanpool',
      workSlug: 'kisanpool',
      labelName: 'KisanPool',
      labelTags: t.hackathonWinner,
      artwork: { variant: 'feature-grid', accent: '#f59e0b', title: 'Best Solution · 2026' },
    },
    {
      id: 'c3-05',
      column: 3,
      order: 5,
      kind: 'entry',
      entryKind: 'experiment',
      mediaTag: 'img',
      href: '/experiments/radio',
      labelName: 'Radio',
      artwork: { variant: 'dark-synth', accent: '#cfeaff' },
    },
    {
      id: 'c3-07',
      column: 3,
      order: 7,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1920 / 1080',
      href: '?work=vps-infra',
      workSlug: 'vps-infra',
      labelName: 'Self-Hosted Linux VPS',
      labelTags: t.devopsInfra,
      artwork: { variant: 'hero-ui', accent: '#60aaff', title: 'Docker + Traefik + SSL' },
    },
    {
      id: 'c3-09',
      column: 3,
      order: 9,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1440 / 810',
      href: '?work=interviewiq',
      workSlug: 'interviewiq',
      labelName: 'InterviewIQ.AI',
      labelTags: t.aiFullStack,
      artwork: { variant: 'radial-radar', accent: '#60aaff' },
    },
    {
      id: 'c3-17',
      column: 3,
      order: 17,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1920 / 1080',
      href: '?work=ssnlc',
      workSlug: 'ssnlc',
      labelName: 'SSNLC.IN',
      labelTags: t.fullStackProd,
      artwork: { variant: 'metrics-dark', accent: '#60aaff', title: 'CORS & CSP Hardened' },
    },
    {
      id: 'c3-19',
      column: 3,
      order: 19,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 261.6',
      labelName: 'React Native (Expo)',
      artwork: { variant: 'orbit-pulse', accent: '#a855f7' },
    },
    {
      id: 'c3-22',
      column: 3,
      order: 22,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1440 / 810',
      href: '?work=kisanpool',
      workSlug: 'kisanpool',
      labelName: 'KisanPool',
      labelTags: t.hackathonWinner,
      artwork: { variant: 'framework-green', accent: '#34d399', title: 'Transportation & Mobility' },
    },
    {
      id: 'c3-23',
      column: 3,
      order: 23,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 261.6',
      labelName: 'TypeScript & Tailwind CSS',
      artwork: { variant: 'type-specimen', accent: '#fafafa', title: 'TS' },
    },
    {
      id: 'c3-26',
      column: 3,
      order: 26,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 223.2',
      labelName: 'Supabase · MySQL · SQLite',
      artwork: { variant: 'teal-banner', accent: '#2dd4bf', title: 'SQL + NoSQL' },
    },
    {
      id: 'c3-29',
      column: 3,
      order: 29,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=kisanpool',
      workSlug: 'kisanpool',
      labelName: 'KisanPool',
      labelTags: t.hackathonWinner,
      artwork: { variant: 'red-poster', accent: '#ef4444', title: 'HACKATHON WINNER 2026' },
    },
    {
      id: 'c3-31',
      column: 3,
      order: 31,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1668 / 1041',
      href: '?work=vps-infra',
      workSlug: 'vps-infra',
      labelName: 'Caddy & Vercel / Netlify',
      labelTags: t.devopsInfra,
      artwork: { variant: 'glass-cards', accent: '#38bdf8', title: 'Zero-Downtime Deploys' },
    },
    {
      id: 'c3-34',
      column: 3,
      order: 34,
      kind: 'media',
      mediaTag: 'img',
      ratio: '532 / 600',
      href: '?work=vps-infra',
      workSlug: 'vps-infra',
      labelName: 'Alpine Docker Containers',
      labelTags: t.devopsInfra,
      artwork: { variant: 'blue-layers', accent: '#38bdf8', title: 'CONTAINERS' },
    },
    {
      id: 'c3-37',
      column: 3,
      order: 37,
      kind: 'media',
      mediaTag: 'img',
      roleButton: true,
      ratio: '420 / 268.8',
      labelName: 'Postman & RESTful APIs',
      artwork: { variant: 'audio-wave', accent: '#171717', title: 'API / V1' },
    },
    {
      id: 'c3-39',
      column: 3,
      order: 39,
      kind: 'media',
      mediaTag: 'video',
      ratio: '1440 / 810',
      href: '?work=ssnlc',
      workSlug: 'ssnlc',
      labelName: 'SSNLC.IN',
      labelTags: t.fullStackProd,
      artwork: { variant: 'monochrome-grid', accent: '#fafafa', title: 'Express REST API' },
    },
    {
      id: 'c3-44',
      column: 3,
      order: 44,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1668 / 1038',
      href: '?work=interviewiq',
      workSlug: 'interviewiq',
      labelName: 'InterviewIQ.AI',
      labelTags: t.aiFullStack,
      artwork: { variant: 'headline-glow', accent: '#a78bfa', title: 'AI Mock Interviews' },
    },
    {
      id: 'c3-47',
      column: 3,
      order: 47,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1668 / 1038',
      href: '?work=ssnlc',
      workSlug: 'ssnlc',
      labelName: 'SSNLC.IN',
      labelTags: t.fullStackProd,
      artwork: { variant: 'command-bar', accent: '#60aaff', title: 'Admin & Inquiry Workflow' },
    },
    {
      id: 'c3-52',
      column: 3,
      order: 52,
      kind: 'media',
      mediaTag: 'img',
      ratio: '1668 / 1038',
      href: '?work=photostudio',
      workSlug: 'photostudio',
      labelName: 'Commercial Photo App',
      labelTags: t.cloudMedia,
      artwork: { variant: 'light-editorial', accent: '#fafafa', title: 'Cloudflare R2 Storage' },
    },
    {
      id: 'c3-55',
      column: 3,
      order: 55,
      kind: 'media',
      mediaTag: 'img',
      ratio: '420 / 280',
      href: '?work=vps-infra',
      workSlug: 'vps-infra',
      labelName: 'Linux CLI & Observability',
      labelTags: t.devopsInfra,
      artwork: { variant: 'radial-radar', accent: '#38bdf8' },
    },
  ]
}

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
            'Avec InterviewIQ.AI, l’enjeu principal était de transformer un PDF de CV et une fiche de poste en questions techniques pertinentes — de façon fiable, sécurisée et rapide.',
          ]
        : [
            'Integrating LLMs like Google Gemini and Groq into a web application is rarely just a single API call. What keeps a product reliable in production is the backend engineering wrapped around it.',
            'While building InterviewIQ.AI, the real challenge was turning raw candidate resume PDFs and job specifications into contextual technical interview questions—predictably, securely, and fast.',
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
            { text: 'InterviewIQ.AI', url: '/?work=interviewiq' },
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
                'The same discipline carries over to live client portals like SSNLC.IN—hardening API auth routes, tightening CORS/CSP headers, and tuning CDN caching.',
              ],
          inlineLinks: [
            { text: 'SSNLC.IN', url: '/?work=ssnlc' },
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
                  'Software craftsmanship, clean backend architecture, and reliable production systems—from local prototype to self-hosted VPS.',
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
            'From Computer Engineering coursework in Pune to maintaining live institutional portals and self-hosted Linux infrastructure—here is how I approach full-stack engineering.',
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
            { text: 'SSNLC.IN', url: '/?work=ssnlc' },
          ],
          media: { tag: 'video', caption: 'SSNL.IN — NEXT.JS + EXPRESS + MONGODB', variant: 'hero-ui', accent: '#60aaff' },
        },
        {
          id: 'self-hosted-vps-and-devops',
          label: isFr ? 'VPS Linux & DevOps' : 'Self-hosted VPS & DevOps',
          heading: isFr ? 'VPS AUTO-HÉBERGÉS ET DEVOPS' : 'SELF-HOSTED VPS & DEVOPS',
          paragraphs: isFr
            ? [
                'J’auto-héberge des applications de production sur des serveurs Linux VPS avec Docker, le reverse proxy Traefik, des certificats SSL/TLS Let’s Encrypt automatisés et des pipelines GitHub Actions CI/CD.',
                'Gérer l’infrastructure de production de bout en bout — durcissement des routes d’authentification, ajustement des politiques CORS/CSP et mise en cache CDN — fait partie intégrante du travail.',
              ]
            : [
                'I self-host production applications on Linux VPS environments using Docker, Traefik reverse proxy, automated Let’s Encrypt SSL/TLS certificates, Caddy, and GitHub Actions CI/CD pipelines.',
                'Managing production infrastructure end-to-end—hardening API authentication routes, tightening CORS/CSP policies, and configuring asset delivery via CDN caching—is where code meets reality.',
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
            { text: 'KisanPool', url: '/?work=kisanpool' },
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
