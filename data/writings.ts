import type { Locale, WritingArticle } from './types'

// Publication dates come from the first commit that added each article to the repository
// (2026-12-02). `modified` is the date of the last substantive content update.
const PUBLISHED = '2026-12-02'
const MODIFIED = '2026-12-11'

export function getWritings(locale: Locale): Record<string, WritingArticle> {
  const isFr = locale === 'fr'

  return {
    'words-about-ai': {
      slug: 'words-about-ai',
      date: '2026',
      published: PUBLISHED,
      modified: MODIFIED,
      title: isFr ? 'L’IA et le savoir-faire backend' : 'AI integrations & backend craft',
      summary: isFr
        ? 'Une fonctionnalité IA fiable vient du backend qui entoure le modèle : valider les entrées, contraindre la sortie à un schéma, protéger les sessions et livrer le service dans un conteneur léger et reproductible.'
        : 'A reliable AI feature comes from the backend around the model: validate inputs, constrain the output to a schema, protect user sessions, and ship the service in a small, reproducible container.',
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
          heading: isFr ? 'Pourquoi le prompt ne suffit-il pas ?' : 'Why is the prompt not enough?',
          paragraphs: isFr
            ? [
                'Un prompt bien écrit améliore la qualité d’une réponse, mais il ne garantit ni son format, ni sa durée, ni la sécurité de ce qui l’entoure. Dans InterviewIQ.AI, chaque session commence par l’analyse du CV PDF et des exigences du poste. Sans validation stricte des entrées et sans structure de données claire en MongoDB, la moindre variation casse l’expérience.',
                'L’authentification Google OAuth avec gestion de session protège les parcours candidats, tandis que Node.js et Express orchestrent le traitement avant d’appeler les API Groq et Gemini. Le modèle devient ainsi un composant parmi d’autres, appelé avec des entrées contrôlées.',
              ]
            : [
                'A well-written prompt improves the quality of an answer, but it does not guarantee its format, its latency, or the safety of everything around it. In InterviewIQ.AI, every session begins by parsing a candidate’s resume PDF alongside the target job specification. Without strict server-side input validation and clean MongoDB models, edge-case payloads quickly break the flow.',
                'Google OAuth with proper session handling protects user state, while Node.js and Express orchestrate parsing before calling the Groq and Gemini APIs. The model becomes one component among others, called with controlled input.',
              ],
          inlineLinks: [
            { text: 'InterviewIQ.AI', url: isFr ? '/fr/work/interviewiq' : '/work/interviewiq' },
          ],
        },
        {
          id: 'structured-output',
          label: isFr ? 'Sortie structurée' : 'Structured output',
          heading: isFr
            ? 'Pourquoi contraindre la sortie du modèle à un schéma ?'
            : 'Why constrain model output to a schema?',
          paragraphs: isFr
            ? [
                'Un schéma de sortie est un contrat : au lieu de laisser le modèle répondre en texte libre que le code doit deviner, on lui demande du JSON conforme à une structure précise. Les documentations de Gemini et de Groq décrivent toutes deux cette fonction de sorties structurées, qui supprime une grande part de l’analyse fragile de chaînes de caractères.',
                'Pour une application d’entretiens, la structure naturelle est une liste de questions regroupées par tour. Le frontend peut alors afficher chaque question sans nettoyer le texte, et la base de données stocke des objets prévisibles.',
                'Un schéma réduit les sorties mal formées sans les éliminer. Le serveur doit donc relire le JSON reçu, vérifier les champs obligatoires et les longueurs, et rejeter ou régénérer une réponse invalide avant qu’elle n’atteigne l’utilisateur ou la base.',
              ]
            : [
                'An output schema is a contract. Instead of letting the model answer in free text that the code has to guess at, you ask for JSON that matches a defined structure. The Gemini and Groq documentation both describe this structured output feature, and it removes much of the brittle string parsing that makes LLM features fragile.',
                'For an interview app, the natural structure is a list of questions grouped by round. The frontend can then render each question without cleaning up text, and the database stores predictable objects.',
                'A schema reduces malformed output but does not eliminate it. The server should still re-read the JSON it receives, check required fields and lengths, and reject or regenerate an invalid response before it reaches the user or the database.',
              ],
        },
        {
          id: 'input-validation',
          label: isFr ? 'Validation des entrées' : 'Input validation',
          heading: isFr
            ? 'Que couvre une validation stricte côté serveur ?'
            : 'What does strict server-side validation cover?',
          paragraphs: isFr
            ? [
                'La validation côté serveur vérifie tout ce qui entre dans le système, quelle que soit la source. Les recommandations OWASP sur la validation des entrées insistent sur deux points : valider côté serveur, car les contrôles du navigateur ne sont qu’un confort, et préférer des listes de valeurs autorisées à des listes d’interdits.',
                'Pour une application qui reçoit un CV, cela signifie contrôler le type et la taille du fichier, extraire le texte, le tronquer à ce dont le modèle a besoin et limiter la longueur de la fiche de poste. Une entrée plus courte et mieux contrôlée donne aussi des réponses plus rapides et un coût d’appel plus faible.',
                'Le point d’accès de chat de ce portfolio en est un petit exemple : il accepte au plus 10 messages de 1 500 caractères, autorise 10 requêtes par minute et par adresse IP, et renvoie des erreurs 400 ou 429 explicites avant d’appeler l’API Gemini.',
              ]
            : [
                'Server-side validation checks everything that enters the system, whatever its source. The OWASP guidance on input validation stresses two points: validate on the server, because browser checks are only a convenience, and prefer allow-lists of acceptable values over deny-lists.',
                'For an app that accepts a resume, that means checking the file type and size, extracting the text, trimming it to what the model needs, and limiting the length of the job description. A shorter, better-controlled input also gives faster responses and a lower cost per call.',
                'The chat endpoint of this portfolio is a small example: it accepts at most 10 messages of 1,500 characters each, allows 10 requests per minute per IP address, and returns explicit 400 and 429 errors before it calls the Gemini API.',
              ],
        },
        {
          id: 'failure-handling',
          label: isFr ? 'Pannes et lenteurs' : 'Slow or failed calls',
          heading: isFr
            ? 'Que faire quand un appel au modèle est lent ou échoue ?'
            : 'What should happen when a model call is slow or fails?',
          paragraphs: isFr
            ? [
                'Un appel à un modèle est un appel réseau comme un autre : il peut dépasser un délai, être limité en débit ou renvoyer une erreur temporaire. Le backend doit définir un délai maximal, réessayer les erreurs temporaires avec une attente croissante et renvoyer au frontend une erreur claire plutôt qu’un écran figé.',
                'Utiliser deux fournisseurs, comme InterviewIQ.AI avec Groq et Gemini, rend aussi possible un repli sur le second lorsque le premier est indisponible. Dans tous les cas, l’utilisateur doit voir un état de chargement honnête et pouvoir relancer l’opération.',
              ]
            : [
                'A model call is a network call like any other: it can time out, hit a rate limit, or return a transient error. The backend should set a maximum wait, retry transient errors with a growing delay, and return a clear error to the frontend instead of a frozen screen.',
                'Using two providers, as InterviewIQ.AI does with Groq and Gemini, also makes it possible to fall back to the second when the first is unavailable. Either way, the user should see an honest loading state and be able to retry.',
              ],
        },
        {
          id: 'testing-ai-features',
          label: isFr ? 'Tester une fonction IA' : 'Testing AI features',
          heading: isFr
            ? 'Comment tester une fonctionnalité qui dépend d’un modèle ?'
            : 'How do you test a feature that depends on a model?',
          paragraphs: isFr
            ? [
                'On ne peut pas rendre un modèle déterministe, mais on peut rendre testable tout ce qui l’entoure. Le constructeur de prompt, l’analyseur de réponse et les validateurs restent de simples fonctions, couvertes par des entrées fixes : fichiers vides, texte trop long, JSON mal formé.',
                'L’appel réel à l’API est remplacé par un simulacre qui renvoie une réponse enregistrée : les tests s’exécutent en quelques millisecondes et ne consomment aucun quota. Quelques vérifications réelles, lancées à la demande, confirment ensuite que le fournisseur respecte toujours le schéma.',
              ]
            : [
                'You cannot make a model deterministic, but you can make everything around it testable. Keep the prompt builder, the response parser and the validators as plain functions, and cover them with fixed sample inputs, including empty files, oversized text and malformed JSON.',
                'Replace the real API call with a stub that returns a recorded response, so tests run in milliseconds and never spend quota. Then use a small number of live checks, run on demand, to confirm that the provider still honors the schema.',
              ],
        },
        {
          id: 'containerized-reliability',
          label: isFr ? 'Fiabilité et conteneurs' : 'Containerized reliability',
          heading: isFr
            ? 'Pourquoi utiliser des builds Docker multi-étapes ?'
            : 'Why use multi-stage Docker builds?',
          paragraphs: isFr
            ? [
                'Un build multi-étapes utilise une première étape pour installer les dépendances et compiler l’application, puis copie uniquement le résultat dans une image finale légère. La documentation Docker présente cette technique comme un moyen de réduire la taille des images et de laisser les outils de build hors de l’image déployée.',
                'Avec une base Alpine, l’image finale reste petite et identique entre le poste de développement et le VPS Linux. Une application IA doit se déployer de façon reproductible : ce qui fonctionne en local doit fonctionner de la même manière en production.',
                'La même rigueur s’applique aux projets clients en production comme SSNLC.IN : routes d’authentification durcies, politiques CORS/CSP propres et mise en cache CDN.',
              ]
            : [
                'A multi-stage build uses a first stage to install dependencies and compile the application, then copies only the result into a slim final image. The Docker documentation presents this technique as a way to shrink images and keep build tooling out of what you deploy.',
                'With an Alpine base, the final image stays small and identical between local development and the Linux VPS. AI-backed software still needs reproducible deployments: what works locally should behave the same way in production.',
                'The same discipline carries over to live client portals like SSNLC.IN, from hardening API auth routes and tightening CORS/CSP headers to tuning CDN caching.',
              ],
          inlineLinks: [
            { text: 'SSNLC.IN', url: isFr ? '/fr/work/ssnlc' : '/work/ssnlc' },
          ],
        },
        {
          id: 'craft-and-architecture',
          label: isFr ? 'Architecture propre' : 'Clean architecture',
          heading: isFr ? 'Quelle architecture garde un système fiable ?' : 'What keeps an AI system reliable?',
          paragraphs: isFr
            ? [
                'Que ce soit avec React, Next.js, Express ou Python (FastAPI), je cherche avant tout une architecture backend claire et des systèmes fiables en production : des entrées validées, des sorties contraintes, des erreurs gérées et un déploiement reproductible.',
              ]
            : [
                'Across React, Next.js, Express, and Python with FastAPI, I focus on clear backend structure and production systems that hold up under real traffic: validated inputs, constrained outputs, handled errors and a reproducible deployment.',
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
      references: [
        {
          title: isFr ? 'Gemini API : sorties structurées' : 'Gemini API: structured output',
          url: 'https://ai.google.dev/gemini-api/docs/structured-output',
        },
        {
          title: isFr ? 'GroqDocs : sorties structurées' : 'GroqDocs: structured outputs',
          url: 'https://console.groq.com/docs/structured-outputs',
        },
        {
          title: isFr ? 'OWASP : aide-mémoire sur la validation des entrées' : 'OWASP: Input Validation Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html',
        },
        {
          title: isFr ? 'Docker Docs : builds multi-étapes' : 'Docker Docs: multi-stage builds',
          url: 'https://docs.docker.com/build/building/multi-stage/',
        },
      ],
      next: {
        slug: 'portfolio-update',
        title: isFr ? 'Construire pour la production' : 'Shipping for production',
      },
    },
    'portfolio-update': {
      slug: 'portfolio-update',
      date: '2026',
      published: PUBLISHED,
      modified: MODIFIED,
      title: isFr ? 'Construire pour la production' : 'Shipping for production',
      summary: isFr
        ? 'Livrer en production, c’est maîtriser tout le chemin : un frontend Next.js, une API Express, une base de données, un reverse proxy avec HTTPS automatique et un pipeline qui déploie toujours de la même façon.'
        : 'Shipping for production means owning the whole path: a Next.js frontend, an Express API, a database, a reverse proxy with automatic HTTPS, and a pipeline that deploys the same way every time.',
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
          heading: isFr
            ? 'Que signifie maintenir un système en production ?'
            : 'What does it mean to maintain a live system?',
          paragraphs: isFr
            ? [
                'Concevoir et maintenir SSNLC.IN pour le SSNLC Law College m’a appris à gérer tout le cycle de vie d’un produit : frontend Next.js, API REST Express.js, MongoDB Atlas, workflow d’admissions en ligne et tableau de bord d’administration.',
                'Un site en production se maintient autant qu’il se construit : correctifs, contenus à jour, certificats valides, sauvegardes et surveillance. Les visiteurs ne voient que le résultat, mais chaque élément doit continuer à fonctionner après la livraison.',
                'En parallèle, j’ai développé une plateforme de gestion média sur mesure pour un photographe commercial en intégrant Cloud Firestore et le stockage objet Cloudflare R2.',
              ]
            : [
                'Engineering and maintaining SSNLC.IN for SSNLC Law College meant owning the entire lifecycle: Next.js frontend, Express.js REST API, MongoDB Atlas, an online admissions inquiry workflow, and an administrative dashboard.',
                'A live site is maintained as much as it is built: fixes, up-to-date content, valid certificates, backups and monitoring. Visitors only see the result, but every part has to keep working after delivery.',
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
          heading: isFr
            ? 'Comment héberger une application sur un VPS Linux ?'
            : 'How do you host an app on a Linux VPS?',
          paragraphs: isFr
            ? [
                'J’auto-héberge des applications de production sur des serveurs Linux VPS avec Docker, le reverse proxy Traefik, des certificats SSL/TLS Let’s Encrypt automatisés, Caddy et des pipelines GitHub Actions CI/CD.',
                'Le principe : chaque service tourne dans son conteneur, et un reverse proxy reçoit le trafic public, le dirige vers le bon conteneur et gère le HTTPS. La documentation de Traefik décrit des résolveurs de certificats ACME qui obtiennent et renouvellent les certificats Let’s Encrypt, et Caddy active le HTTPS automatiquement par défaut.',
                'Le résultat : aucune manipulation manuelle de certificats, et un nouveau service se publie en ajoutant quelques lignes de configuration plutôt qu’en reconfigurant le serveur.',
              ]
            : [
                'I self-host production applications on Linux VPS environments using Docker, Traefik reverse proxy, automated Let’s Encrypt SSL/TLS certificates, Caddy, and GitHub Actions CI/CD pipelines.',
                'The principle: each service runs in its own container, and a reverse proxy receives public traffic, routes it to the right container and handles HTTPS. The Traefik documentation describes ACME certificate resolvers that obtain and renew Let’s Encrypt certificates, and Caddy enables HTTPS automatically by default.',
                'The result is no manual certificate handling, and a new service goes live by adding a few lines of configuration rather than reconfiguring the server.',
              ],
          media: { tag: 'video', caption: 'DOCKER + TRAEFIK + CI/CD', variant: 'feature-grid', accent: '#34d399' },
        },
        {
          id: 'request-path',
          label: isFr ? 'Chemin d’une requête' : 'Request path',
          heading: isFr
            ? 'Que traverse une requête en production ?'
            : 'What does a request travel through in production?',
          paragraphs: isFr
            ? [
                'Sur SSNLC.IN, la requête d’un visiteur atteint d’abord le reverse proxy, qui termine le HTTPS et la transmet au conteneur Next.js. Les requêtes sous /api sont réécrites par Next.js vers le conteneur Express via le réseau Docker, et Express lit et écrit dans MongoDB Atlas, hébergé hors du VPS.',
                'Garder ce chemin court facilite le diagnostic. Une page lente relève du frontend ou du CDN, un formulaire en échec relève de l’API, un avertissement de certificat relève du proxy. Chaque couche a ses propres journaux : le débogage commence par la couche qui correspond au symptôme.',
              ]
            : [
                'On SSNLC.IN, a visitor’s request first reaches the reverse proxy, which terminates HTTPS and forwards it to the Next.js container. Requests under /api are rewritten by Next.js to the Express container over the Docker network, and Express reads and writes MongoDB Atlas, which is hosted outside the VPS.',
                'Keeping this path short makes problems easier to locate. A slow page is a frontend or CDN question, a failing form is an API question, and a certificate warning is a proxy question. Each layer has its own logs, so debugging starts at the layer that matches the symptom.',
              ],
        },
        {
          id: 'self-hosting-tradeoffs',
          label: isFr ? 'Compromis' : 'Trade-offs',
          heading: isFr
            ? 'Quels sont les compromis de l’auto-hébergement ?'
            : 'What are the trade-offs of self-hosting?',
          paragraphs: isFr
            ? [
                'L’auto-hébergement donne le contrôle total du runtime, du coût et de l’emplacement des données, et il apprend le fonctionnement de chaque couche. La contrepartie est la responsabilité : mises à jour du système, sauvegardes, surveillance et correctifs de sécurité vous incombent.',
                'Une plateforme managée supprime une grande partie de ce travail et peut être le meilleur choix pour une petite équipe sans temps d’exploitation. Le bon choix dépend de qui maintiendra le système après la mise en ligne.',
              ]
            : [
                'Self-hosting gives full control over the runtime, the cost and the data location, and it teaches how each layer works. The trade-off is responsibility: operating system updates, backups, monitoring and security patches are yours to handle.',
                'A managed platform removes much of that work and can be the better choice for a small team without operations time. The right choice depends on who will maintain the system after launch.',
              ],
        },
        {
          id: 'cors-and-csp',
          label: isFr ? 'CORS et CSP' : 'CORS and CSP',
          heading: isFr
            ? 'Que sont CORS et CSP, et pourquoi les configurer ?'
            : 'What are CORS and CSP, and why configure them?',
          paragraphs: isFr
            ? [
                'CORS (Cross-Origin Resource Sharing) définit quelles origines ont le droit d’appeler votre API depuis un navigateur. CSP (Content Security Policy) indique au navigateur quelles sources de scripts, de styles et d’images une page peut charger, ce qui limite l’impact d’une faille d’injection de script. La documentation MDN détaille les deux mécanismes.',
                'Gérer l’infrastructure de production de bout en bout (durcissement des routes d’authentification, ajustement des politiques CORS/CSP et mise en cache CDN pour les ressources statiques) fait partie intégrante du travail. Une politique trop large expose l’API ; une politique trop stricte casse le site : elle se règle donc par tests, pas par copier-coller.',
              ]
            : [
                'CORS (Cross-Origin Resource Sharing) defines which origins may call your API from a browser. CSP (Content Security Policy) tells the browser which sources of scripts, styles and images a page may load, which limits the damage from a script-injection flaw. The MDN documentation explains both mechanisms in detail.',
                'Managing production infrastructure end-to-end means hardening API auth routes, tightening CORS/CSP policies, and configuring CDN caching for static assets. A policy that is too broad exposes the API and one that is too strict breaks the site, so it is tuned by testing rather than copy-pasting.',
              ],
        },
        {
          id: 'ci-cd',
          label: isFr ? 'CI/CD' : 'CI/CD',
          heading: isFr
            ? 'Pourquoi automatiser les déploiements avec GitHub Actions ?'
            : 'Why automate deployments with GitHub Actions?',
          paragraphs: isFr
            ? [
                'Un déploiement manuel dépend de la mémoire de la personne qui le lance. Un workflow GitHub Actions décrit les étapes (construire, tester, publier) dans un fichier versionné avec le code, et les exécute de la même façon à chaque fois qu’un changement est poussé.',
                'L’intérêt est double : moins d’erreurs de manipulation, et un historique clair de ce qui a été déployé et quand. Combiné à Docker, le même artefact testé est celui qui part en production.',
              ]
            : [
                'A manual deployment depends on the memory of whoever runs it. A GitHub Actions workflow describes the steps (build, test, publish) in a file versioned alongside the code, and runs them the same way every time a change is pushed.',
                'The benefit is twofold: fewer handling mistakes, and a clear history of what was deployed and when. Combined with Docker, the same tested artifact is the one that goes to production.',
              ],
        },
        {
          id: 'launch-checklist',
          label: isFr ? 'Liste avant lancement' : 'Launch checklist',
          heading: isFr
            ? 'Que vérifier avant de mettre un site en production ?'
            : 'What should you check before going live?',
          paragraphs: isFr
            ? [
                'Une courte liste évite les oublis les plus coûteux : HTTPS valide avec renouvellement automatique, secrets stockés dans des variables d’environnement et jamais dans le dépôt, politiques CORS et CSP testées, sauvegardes de la base dont la restauration a été essayée, journaux consultables et une vérification de disponibilité externe.',
                'Il faut aussi prévoir le retour en arrière : savoir redéployer la version précédente en quelques minutes transforme une mise en production risquée en opération ordinaire.',
              ]
            : [
                'A short list prevents the most expensive oversights: valid HTTPS with automatic renewal, secrets kept in environment variables and never in the repository, CORS and CSP policies that have been tested, database backups whose restore has actually been tried, readable logs, and an external uptime check.',
                'Plan the way back as well: knowing how to redeploy the previous version within minutes turns a risky release into an ordinary operation.',
              ],
        },
        {
          id: 'social-impact-engineering',
          label: isFr ? 'KisanPool & Hackathon' : 'KisanPool & Hackathon',
          heading: isFr ? 'Qu’est-ce que KisanPool ?' : 'What is KisanPool?',
          paragraphs: isFr
            ? [
                'KisanPool est une application de transport partagé de produits pour les agriculteurs indiens. Elle associe la demande d’un agriculteur à un véhicule vérifié à proximité ayant de la place, partage le coût du trajet, suit le trajet en direct et verse automatiquement le transporteur à la livraison. Elle repose sur une application Expo, un backend Express avec Socket.io et MongoDB.',
                'Le projet a remporté le prix Best Solution (Transportation & Mobility) au Smart Kopargaon Hackathon 2026.',
              ]
            : [
                'KisanPool is a shared produce transport app for Indian farmers. It matches a farmer’s request to a nearby verified vehicle with spare capacity, splits the trip cost, tracks the trip live and pays the transporter automatically on delivery. It is built with an Expo app and an Express backend using Socket.io and MongoDB.',
                'It won Best Solution (Transportation & Mobility) at Smart Kopargaon Hackathon 2026.',
              ],
          inlineLinks: [
            { text: 'KisanPool', url: isFr ? '/fr/work/kisanpool' : '/work/kisanpool' },
          ],
          media: { tag: 'img', caption: 'System overview', variant: 'agent-sheet', accent: '#18181b' },
        },
      ],
      references: [
        {
          title: isFr ? 'Traefik : résolveurs de certificats ACME' : 'Traefik: ACME certificate resolvers',
          url: 'https://doc.traefik.io/traefik/reference/install-configuration/tls/certificate-resolvers/acme/',
        },
        {
          title: isFr ? 'Caddy : HTTPS automatique' : 'Caddy: Automatic HTTPS',
          url: 'https://caddyserver.com/docs/automatic-https',
        },
        {
          title: isFr ? 'MDN : CORS (partage de ressources entre origines)' : 'MDN: Cross-Origin Resource Sharing (CORS)',
          url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS',
        },
        {
          title: isFr ? 'MDN : Content Security Policy (CSP)' : 'MDN: Content Security Policy (CSP)',
          url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP',
        },
        {
          title: isFr ? 'Documentation GitHub Actions' : 'GitHub Actions documentation',
          url: 'https://docs.github.com/en/actions',
        },
      ],
      prev: {
        slug: 'words-about-ai',
        title: isFr ? 'L’IA et le savoir-faire backend' : 'AI integrations & backend craft',
      },
    },
  }
}
