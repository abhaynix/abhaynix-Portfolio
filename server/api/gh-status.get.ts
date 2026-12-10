import { GH_USER, pickRepo, shapeStatus } from '../../utils/ghStatus.mjs'

type GhStatus = { repo: string; message: string; at: string; url: string }

const TTL_MS = 5 * 60_000
const RETRY_MS = 60_000
const STALE_OK_MS = 60 * 60_000

let cache: { at: number; data: GhStatus | null } | null = null
let inflight: Promise<GhStatus | null> | null = null

function github<T>(path: string) {
  const headers: Record<string, string> = {
    accept: 'application/vnd.github+json',
    'user-agent': 'abhaynix-portfolio',
    'x-github-api-version': '2022-11-28',
  }
  // Optional. Public repos work without it; a token only raises the rate limit.
  const token = process.env.GITHUB_TOKEN
  if (token) headers.authorization = `Bearer ${token}`
  return $fetch<T>(`https://api.github.com${path}`, { headers, timeout: 4000 })
}

async function load(): Promise<GhStatus | null> {
  // /users/{user}/repos lists public repositories only.
  const repos = await github<unknown>(
    `/users/${GH_USER}/repos?type=owner&sort=pushed&direction=desc&per_page=10`,
  )
  const repo = pickRepo(repos)
  if (!repo) return null
  const commits = await github<any[]>(`/repos/${GH_USER}/${repo.name}/commits?per_page=1`)
  return shapeStatus(repo, Array.isArray(commits) ? commits[0] : null)
}

export default defineEventHandler(async (event) => {
  setHeader(event, 'cache-control', 'public, s-maxage=300, stale-while-revalidate=600')

  const now = Date.now()
  if (cache && now - cache.at < TTL_MS) return cache.data

  inflight ??= load().finally(() => {
    inflight = null
  })

  try {
    const data = await inflight
    cache = { at: Date.now(), data }
    return data
  } catch {
    // Keep serving the last good value for up to an hour, retry upstream in 60 s.
    const stale = cache && now - cache.at < STALE_OK_MS ? cache.data : null
    cache = { at: Date.now() - TTL_MS + RETRY_MS, data: stale }
    return stale
  }
})
