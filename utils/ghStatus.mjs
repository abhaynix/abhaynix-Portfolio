// Pure helpers for the /about "gh status" line. Shared by the server route
// (server/api/gh-status.get.ts) and the client (components/AboutView.vue).

export const GH_USER = 'abhaynix'

const REPO_NAME = /^[\w.-]{1,100}$/
const GITHUB_URL = /^https:\/\/github\.com\//

/**
 * First line of a commit message, control characters removed, whitespace
 * collapsed, truncated. Commit messages are untrusted text.
 *
 * @param {unknown} message
 * @param {number} [max]
 * @returns {string}
 */
export function cleanMessage(message, max = 72) {
  const firstLine = String(message ?? '').split('\n')[0]
  const text = firstLine
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!text) return ''
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text
}

/**
 * Most recently pushed public, non-fork, non-archived repository.
 * Input is the array from GET /users/{user}/repos?sort=pushed.
 *
 * @param {unknown} repos
 * @returns {{ name: string, html_url?: string } | null}
 */
export function pickRepo(repos) {
  if (!Array.isArray(repos)) return null
  const repo = repos.find(
    (r) =>
      r &&
      typeof r.name === 'string' &&
      REPO_NAME.test(r.name) &&
      !r.private &&
      !r.fork &&
      !r.archived &&
      !r.disabled,
  )
  return repo || null
}

/**
 * Build the public payload from one repo and its latest commit.
 * Returns null when anything needed is missing, so the UI shows nothing.
 *
 * @param {{ name: string, html_url?: string } | null} repo
 * @param {any} commit item from GET /repos/{user}/{repo}/commits
 * @returns {{ repo: string, message: string, at: string, url: string } | null}
 */
export function shapeStatus(repo, commit) {
  if (!repo) return null
  const iso = commit?.commit?.committer?.date || commit?.commit?.author?.date
  const message = cleanMessage(commit?.commit?.message)
  if (!iso || !message || Number.isNaN(Date.parse(iso))) return null

  const candidate = typeof commit?.html_url === 'string' ? commit.html_url : repo.html_url
  const url = typeof candidate === 'string' && GITHUB_URL.test(candidate)
    ? candidate
    : `https://github.com/${GH_USER}`

  return { repo: repo.name, message, at: new Date(iso).toISOString(), url }
}

/**
 * Relative time. After 30 days it switches to a date, so a quiet repo reads
 * "on 12 Nov 2026" and not "47d ago".
 *
 * @param {string} iso
 * @param {number} nowMs
 * @param {'en' | 'fr'} [locale]
 * @returns {string}
 */
export function formatAgo(iso, nowMs, locale = 'en') {
  const fr = locale === 'fr'
  const diff = Math.max(0, nowMs - Date.parse(iso))
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return fr ? 'à l’instant' : 'just now'
  if (minutes < 60) return fr ? `il y a ${minutes} min` : `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return fr ? `il y a ${hours} h` : `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return fr ? `il y a ${days} j` : `${days}d ago`
  const date = new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(iso))
  return fr ? `le ${date}` : `on ${date}`
}
