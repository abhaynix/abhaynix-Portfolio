import { createRateLimiter, getClientIp } from '../utils/rateLimit.mjs'

const chatRateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 10, maxEntries: 5_000 })

const SYSTEM_INSTRUCTIONS = {
  en: `You are the portfolio assistant for Abhay Jadhav, a full-stack developer in Pune, India. Answer questions about the portfolio in concise, friendly English. Use only these facts: he has freelanced since 2024; works with React, Next.js, TypeScript, Tailwind, React Native, Node.js, Express, Python/FastAPI, MongoDB, PostgreSQL, Prisma, Firestore, Docker, Traefik, and Gemini/Groq APIs; projects include SSNLC.IN, InterviewIQ.AI, KisanPool (Best Solution winner at Smart Kopargaon Hackathon 2026), and a commercial photo platform using Firestore and Cloudflare R2; he is pursuing a B.E. in Computer Engineering and has an MSBTE computer engineering diploma with 83.20%; contact: abhayyy.dev@gmail.com, +91 7020401094, github.com/abhaynix. If asked outside this scope or about unknown details, say you don't know and direct them to the contact details. Do not invent facts. Format replies for easy scanning: short paragraphs, one Markdown bullet per line for lists, and a separate final paragraph for follow-up/contact details. Use **bold** for names or key labels, never escape Markdown characters with backslashes.`,
  fr: `Vous êtes l'assistant du portfolio d'Abhay Jadhav, développeur full-stack à Pune, en Inde. Répondez aux questions sur son portfolio en français, de façon concise et amicale. Utilisez uniquement ces faits : il travaille en freelance depuis 2024 ; il utilise React, Next.js, TypeScript, Tailwind, React Native, Node.js, Express, Python/FastAPI, MongoDB, PostgreSQL, Prisma, Firestore, Docker, Traefik et les API Gemini/Groq ; ses projets comprennent SSNLC.IN, InterviewIQ.AI, KisanPool (prix Best Solution au Smart Kopargaon Hackathon 2026) et une plateforme photo commerciale avec Firestore et Cloudflare R2 ; il prépare un B.E. en informatique et possède un diplôme MSBTE en informatique avec 83,20 % ; contact : abhayyy.dev@gmail.com, +91 7020401094, github.com/abhaynix. Si une question sort de ce cadre ou concerne un détail inconnu, dites-le et indiquez les coordonnées. N'inventez aucun fait. Formatez vos réponses pour faciliter la lecture : courts paragraphes, une puce Markdown par ligne pour les listes et un dernier paragraphe distinct pour les coordonnées ou la suite. Utilisez **gras** pour les noms ou éléments importants, sans échapper les caractères Markdown avec des barres obliques inverses.`,
} as const

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const geminiApiKey = config.geminiApiKey || process.env.NUXT_GEMINI_API_KEY || process.env.GEMINI_API || process.env.GEMINI_API_KEY || ''
  if (!geminiApiKey) {
    throw createError({ statusCode: 503, statusMessage: 'Chat is not configured' })
  }

  const clientIp = getClientIp(getHeaders(event), event.node?.req?.socket?.remoteAddress)
  const limit = chatRateLimiter.check(clientIp)
  if (!limit.allowed) {
    setHeader(event, 'Retry-After', String(limit.retryAfterSec))
    throw createError({ statusCode: 429, statusMessage: 'Too many chat requests. Try again later.' })
  }

  const body = await readBody(event)
  if (!body || !['en', 'fr'].includes(body.locale) || !Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 10) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid chat request' })
  }

  const messages = body.messages
  if (messages.some((message: any) => !message || !['user', 'assistant'].includes(message.role) || typeof message.content !== 'string' || !message.content.trim() || message.content.length > 1500)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid chat message' })
  }
  if (messages.at(-1).role !== 'user') {
    throw createError({ statusCode: 400, statusMessage: 'A user message is required' })
  }

  try {
    const result = await $fetch<{ candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }>(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: { 'x-goog-api-key': geminiApiKey },
        body: {
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTIONS[body.locale as keyof typeof SYSTEM_INSTRUCTIONS] }] },
          contents: messages.map((message: { role: string; content: string }) => ({
            role: message.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: message.content }],
          })),
          generationConfig: { maxOutputTokens: 220, temperature: 0.4 },
        },
      },
    )
    const reply = result.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('').trim()
    if (!reply) throw new Error('Empty Gemini response')
    return { reply }
  } catch (error: any) {
    const status = error?.response?.status || error?.statusCode || error?.status
    if (status === 429) {
      throw createError({ statusCode: 429, statusMessage: body.locale === 'fr' ? 'Quota Gemini gratuit atteint. Réessayez plus tard.' : 'Gemini free quota reached. Try again later.' })
    }
    if (status === 401 || status === 403) {
      console.error('Gemini rejected the configured key or model access (401/403).')
      throw createError({ statusCode: 503, statusMessage: body.locale === 'fr' ? 'La clé Gemini ou l’accès au modèle n’est pas activé.' : 'Gemini key or model access is not enabled.' })
    }
    if (status === 404) {
      console.error('Configured Gemini model was not found (404).')
      throw createError({ statusCode: 503, statusMessage: body.locale === 'fr' ? 'Le modèle Gemini est indisponible.' : 'Gemini model is unavailable.' })
    }
    console.error('Gemini request failed with status:', status || 'unknown')
    throw createError({ statusCode: 502, statusMessage: body.locale === 'fr' ? 'Gemini est temporairement indisponible. Réessayez plus tard.' : 'Gemini is temporarily unavailable. Try again later.' })
  }
})
