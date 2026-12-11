import type { Locale } from './types'
import type { FaqItem, HowToStepInput } from '../utils/seo'

export interface ServicesCopy {
  headings: {
    services: string
    work: string
    process: string
    stack: string
    faq: string
  }
  /** Direct-answer paragraphs shown under each question heading. */
  ledes: {
    services: string
    work: string
    process: string
    stack: string
  }
  processName: string
  processDescription: string
  processSteps: HowToStepInput[]
  faqs: FaqItem[]
}

export const SERVICES_COPY: Record<Locale, ServicesCopy> = {
  en: {
    headings: {
      services: 'What services do I offer?',
      work: 'What have I built?',
      process: 'How does a project work?',
      stack: 'Which technologies do I use?',
      faq: 'Frequently asked questions',
    },
    ledes: {
      services:
        'I offer three services: full-stack web development, AI integration and automation, and DevOps and infrastructure. In short, I build the web app, connect AI features to it, and set up the Linux servers that run it, so one person can own a project from the first sketch to a live deployment.',
      work:
        'I have shipped a live college portal (SSNLC.IN), an AI mock interview app (InterviewIQ.AI), a hackathon-winning produce transport app (KisanPool) and a self-hosted VPS stack. Each case study lists the stack, the deliverables and the technical highlights.',
      process:
        'Every project follows four steps: discover, plan, build and deploy. Requirements and user flows come first, then the stack and database schema, then small tested iterations, and finally server setup, deployment and handover documentation.',
      stack:
        'My stack is React, Next.js and TypeScript for the interface, Node.js, Express and FastAPI for APIs, MongoDB, PostgreSQL and Cloud Firestore for data, and Docker, Linux, Traefik and Caddy for infrastructure and deployment.',
    },
    processName: 'How a full-stack web project works with Abhay Jadhav',
    processDescription:
      'The four steps used on every project, from first requirements to a documented production deployment.',
    processSteps: [
      {
        title: 'Discover',
        description:
          'Review requirements and map out the user flows. We agree who uses the product, what each person needs to do, and what must work on day one. This keeps the first version small enough to finish and clear enough to test.',
      },
      {
        title: 'Plan',
        description:
          'Pick the stack, database schema, and rollout plan. I choose tools you can maintain, sketch the data model and the API, and list integrations such as payments or AI. You see the plan before the main build starts.',
      },
      {
        title: 'Build',
        description:
          'Write and test each piece in small iterations. Features land one at a time, so you can review working software instead of waiting for one big reveal. Input validation and authentication are built in from the start.',
      },
      {
        title: 'Deploy',
        description:
          'Configure the server, deploy, and hand over the docs. Hosting runs on Docker and a Linux VPS with HTTPS handled automatically, and releases can be automated with GitHub Actions. Written documentation keeps the setup easy to maintain.',
      },
    ],
    faqs: [
      {
        question: 'What does a full-stack developer build for clients?',
        answer:
          'A full-stack developer builds both sides of a web product: the interface people see, and the server, API and database behind it. I build web apps with React or Next.js, REST APIs with Node.js, Express or Python FastAPI, and data layers on MongoDB, PostgreSQL or Cloud Firestore, then deploy them so they stay online.',
      },
      {
        question: 'How much does a full-stack web app cost?',
        answer:
          'The cost depends on scope: the number of user roles, integrations such as payments or AI, and whether hosting and deployment are included. I do not publish a fixed price list. Send your requirements through the free audit or contact details and I will reply with an estimate based on the features you actually need.',
      },
      {
        question: 'Can a student freelancer host and deploy my app on a VPS?',
        answer:
          'Yes. I deploy containerized apps on Linux VPS servers with Docker and Docker Compose, put Traefik or Caddy in front with automatic Let’s Encrypt HTTPS, and automate releases with GitHub Actions. SSNLC.IN, a live college portal, is deployed this way, and I hand over documentation at the end of a project.',
      },
      {
        question: 'Can you add AI features like Gemini or Groq to an existing app?',
        answer:
          'Yes. I integrate Gemini and Groq language models into web apps for tasks such as reading PDFs, generating questions and extracting structured data. InterviewIQ.AI is an example: it reads a resume PDF and a job description, generates interview questions, and wraps every model call in strict server-side validation.',
      },
      {
        question: 'What is included in the free web and system audit?',
        answer:
          'Send a link to your website, web app or REST API and I review frontend performance, authentication, CORS and CSP headers, and caching, then reply with specific fixes. The audit form prepares an email draft that you review and send yourself, so nothing is submitted until you press Send in your email app.',
      },
      {
        question: 'Which technologies do you work with?',
        answer:
          'My main stack is React, Next.js and TypeScript on the frontend, Node.js, Express and Python FastAPI on the backend, MongoDB, PostgreSQL and Cloud Firestore for data, and Docker, Linux, Traefik and Caddy for infrastructure. I also use the Gemini and Groq APIs to add AI features to applications.',
      },
      {
        question: 'Where are you based and how can I contact you?',
        answer:
          'I am based in Pune, Maharashtra, India, and I freelance while completing a B.E. in Computer Engineering. You can reach me by email at abhayyy.dev@gmail.com, on GitHub at github.com/abhaynix or on LinkedIn, or you can start with the free audit form to describe your project.',
      },
    ],
  },
  fr: {
    headings: {
      services: 'Quels services est-ce que je propose ?',
      work: 'Qu’est-ce que j’ai construit ?',
      process: 'Comment se déroule un projet ?',
      stack: 'Quelles technologies j’utilise ?',
      faq: 'Questions fréquentes',
    },
    ledes: {
      services:
        'Je propose trois services : le développement web full-stack, l’intégration d’IA et l’automatisation, et le DevOps et l’infrastructure. En bref, je construis l’application web, j’y connecte des fonctionnalités IA et je configure les serveurs Linux qui l’hébergent, pour qu’une seule personne suive le projet de la première esquisse à la mise en ligne.',
      work:
        'J’ai livré un portail universitaire en production (SSNLC.IN), une application d’entretiens IA (InterviewIQ.AI), une application de transport partagé de produits primée en hackathon (KisanPool) et une infrastructure VPS auto-hébergée. Chaque étude de cas détaille la stack, les livrables et les points techniques clés.',
      process:
        'Chaque projet suit quatre étapes : découvrir, planifier, construire et déployer. Les besoins et les parcours utilisateurs viennent en premier, puis la stack et le schéma de base de données, puis de petites itérations testées, et enfin la configuration du serveur, le déploiement et la documentation.',
      stack:
        'Ma stack : React, Next.js et TypeScript pour l’interface, Node.js, Express et FastAPI pour les API, MongoDB, PostgreSQL et Cloud Firestore pour les données, et Docker, Linux, Traefik et Caddy pour l’infrastructure et le déploiement.',
    },
    processName: 'Comment se déroule un projet web full-stack avec Abhay Jadhav',
    processDescription:
      'Les quatre étapes suivies sur chaque projet, des premiers besoins jusqu’à un déploiement en production documenté.',
    processSteps: [
      {
        title: 'Découvrir',
        description:
          'Passer en revue les besoins et tracer les parcours utilisateurs. Nous définissons qui utilise le produit, ce que chacun doit pouvoir faire et ce qui doit fonctionner dès le premier jour. La première version reste ainsi assez petite pour être terminée et assez claire pour être testée.',
      },
      {
        title: 'Planifier',
        description:
          'Choisir la stack, le schéma de base de données et le plan de mise en œuvre. Je retiens des outils que vous pouvez maintenir, j’esquisse le modèle de données et l’API, et je liste les intégrations comme les paiements ou l’IA. Vous voyez le plan avant le début de la construction principale.',
      },
      {
        title: 'Construire',
        description:
          'Écrire et tester chaque module par petites itérations. Les fonctionnalités arrivent une par une : vous relisez un logiciel qui fonctionne au lieu d’attendre une grande révélation. La validation des entrées et l’authentification sont intégrées dès le départ.',
      },
      {
        title: 'Déployer',
        description:
          'Configurer le serveur, déployer et livrer la documentation. L’hébergement repose sur Docker et un VPS Linux avec HTTPS géré automatiquement, et les mises en production peuvent être automatisées avec GitHub Actions. Une documentation écrite facilite la maintenance.',
      },
    ],
    faqs: [
      {
        question: 'Que construit un développeur full-stack pour ses clients ?',
        answer:
          'Un développeur full-stack construit les deux faces d’un produit web : l’interface que voient les utilisateurs, et le serveur, l’API et la base de données derrière. Je réalise des applications avec React ou Next.js, des API REST avec Node.js, Express ou Python FastAPI, des bases MongoDB, PostgreSQL ou Cloud Firestore, puis je les déploie.',
      },
      {
        question: 'Combien coûte une application web full-stack ?',
        answer:
          'Le coût dépend du périmètre : nombre de rôles utilisateurs, intégrations comme les paiements ou l’IA, et inclusion ou non de l’hébergement et du déploiement. Je ne publie pas de grille de prix fixe. Envoyez vos besoins via l’audit gratuit ou mes coordonnées et je vous répondrai avec une estimation fondée sur les fonctionnalités réellement nécessaires.',
      },
      {
        question: 'Un freelance étudiant peut-il héberger et déployer mon application sur un VPS ?',
        answer:
          'Oui. Je déploie des applications conteneurisées sur des VPS Linux avec Docker et Docker Compose, derrière Traefik ou Caddy avec HTTPS Let’s Encrypt automatique, et j’automatise les mises en production avec GitHub Actions. SSNLC.IN, un portail universitaire en production, est déployé ainsi, et je livre la documentation en fin de projet.',
      },
      {
        question: 'Pouvez-vous ajouter des fonctionnalités IA comme Gemini ou Groq à une application existante ?',
        answer:
          'Oui. J’intègre les modèles Gemini et Groq dans des applications web pour lire des PDF, générer des questions ou extraire des données structurées. InterviewIQ.AI en est un exemple : il lit un CV en PDF et une fiche de poste, génère des questions d’entretien et protège chaque appel au modèle par une validation stricte côté serveur.',
      },
      {
        question: 'Que comprend l’audit web et système gratuit ?',
        answer:
          'Envoyez un lien vers votre site, application web ou API REST : j’analyse les performances frontend, l’authentification, les en-têtes CORS et CSP et la mise en cache, puis je vous réponds avec des correctifs précis. Le formulaire prépare un brouillon d’e-mail que vous relisez et envoyez vous-même : rien n’est transmis avant que vous appuyiez sur Envoyer.',
      },
      {
        question: 'Avec quelles technologies travaillez-vous ?',
        answer:
          'Ma stack principale : React, Next.js et TypeScript côté frontend, Node.js, Express et Python FastAPI côté backend, MongoDB, PostgreSQL et Cloud Firestore pour les données, et Docker, Linux, Traefik et Caddy pour l’infrastructure. J’utilise aussi les API Gemini et Groq pour ajouter des fonctionnalités IA aux applications.',
      },
      {
        question: 'Où êtes-vous basé et comment vous contacter ?',
        answer:
          'Je suis basé à Pune, dans le Maharashtra, en Inde, et je travaille en freelance en préparant un B.E. en génie informatique. Vous pouvez m’écrire à abhayyy.dev@gmail.com, me trouver sur GitHub (github.com/abhaynix) ou LinkedIn, ou commencer par le formulaire d’audit gratuit pour décrire votre projet.',
      },
    ],
  },
}
