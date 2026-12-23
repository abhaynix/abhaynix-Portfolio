import { fromGraphql, fromHtml } from '../../utils/ghContributions.mjs'
import { GH_USER } from '../../utils/ghStatus.mjs'

type Contributions = { total: number; days: Array<{ date: string; level: number }> }

const TTL_MS = 60 * 60_000
const RETRY_MS = 60_000

let cache: { at: number; data: Contributions | null } | null = null

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays { date contributionLevel } } }
    }
  }
}`

async function load(): Promise<Contributions | null> {
  const token = process.env.GITHUB_TOKEN
  if (token) {
    try {
      const data = fromGraphql(await $fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: { authorization: `Bearer ${token}`, 'user-agent': 'abhaynix-portfolio' },
        body: { query: QUERY, variables: { login: GH_USER } },
        timeout: 4000,
      }))
      if (data) return data
    } catch {
      // A bad or expired token should not hide the graph; fall through to the public page.
    }
  }
  return fromHtml(await $fetch<string>(`https://github.com/users/${GH_USER}/contributions`, {
    headers: { 'user-agent': 'abhaynix-portfolio', 'x-requested-with': 'XMLHttpRequest', 'accept-language': 'en' },
    responseType: 'text',
    timeout: 6000,
  }))
}

export default defineEventHandler(async (event) => {
  const now = Date.now()
  if (!cache || now - cache.at >= TTL_MS) {
    const previous = cache?.data ?? null
    const data = await load().catch(() => null)
    // On failure keep the last good graph and retry in a minute.
    cache = data ? { at: now, data } : { at: now - TTL_MS + RETRY_MS, data: previous }
  }
  setHeader(event, 'cache-control', cache.data ? 'public, s-maxage=3600, stale-while-revalidate=86400' : 'no-store')
  return cache.data
})
