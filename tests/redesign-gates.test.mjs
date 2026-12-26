import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))

function readRepoFile(relPath) {
  return readFileSync(new URL(`../${relPath}`, import.meta.url), 'utf8')
}

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()
}

function getChangedFiles() {
  const out = git(['diff', '--name-only', 'main'])
  return out ? out.split('\n').map((s) => s.trim()).filter(Boolean) : []
}

function extractCssRegions(source, relPath) {
  if (relPath.endsWith('.css')) return [source]
  const blocks = []
  const re = /<style\b[^>]*>([\s\S]*?)<\/style>/gi
  let m
  while ((m = re.exec(source)) !== null) {
    blocks.push(m[1])
  }
  return blocks
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
}

function extractReducedMotionBlocks(css) {
  const blocks = []
  const headerRe = /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)\s*\{/g
  let m
  while ((m = headerRe.exec(css)) !== null) {
    let depth = 1
    let idx = headerRe.lastIndex
    while (idx < css.length && depth > 0) {
      if (css[idx] === '{') depth += 1
      else if (css[idx] === '}') depth -= 1
      idx += 1
    }
    blocks.push(css.slice(headerRe.lastIndex, idx - 1))
  }
  return blocks.join('\n')
}

test('changed CSS and Vue files avoid transition: all, layout-property transitions, and scale(0) entry states', () => {
  const changedCssVue = getChangedFiles().filter((f) => f.endsWith('.css') || f.endsWith('.vue'))
  const targets = changedCssVue.length > 0
    ? changedCssVue
    : ['assets/css/site.css', 'assets/css/tokens.css', 'error.vue', 'components/HomeView.vue', 'components/SiteDock.vue']

  const layoutPropRe = /(?:^|[,\s])(width|height|top|left|margin(?:-[a-z]+)?|padding(?:-[a-z]+)?)\b/i

  for (const relPath of targets) {
    const cssBlocks = extractCssRegions(readRepoFile(relPath), relPath)
    for (const rawCss of cssBlocks) {
      const css = stripCssComments(rawCss)

      assert.doesNotMatch(
        css,
        /transition(?:-property)?\s*:[^;{}]*\ball\b/i,
        `${relPath} must not use transition: all`,
      )

      const transitions = [...css.matchAll(/transition(?:-property)?\s*:([^;{}]+)/gi)]
      for (const match of transitions) {
        assert.doesNotMatch(
          match[1],
          layoutPropRe,
          `${relPath} must not transition layout property in "${match[0].trim()}"`,
        )
      }

      assert.doesNotMatch(
        css,
        /\bscale(?:3d)?\(\s*0(?:\s*,\s*0(?:\s*,\s*0)?)?\s*\)/i,
        `${relPath} must not use scale(0) entry states`,
      )
    }
  }
})

test('SiteDock.vue and ShowcaseTiles.vue each contain exactly one scoped style block', () => {
  for (const relPath of ['components/SiteDock.vue', 'components/ShowcaseTiles.vue']) {
    const source = readRepoFile(relPath)
    const scopedBlocks = source.match(/<style\b[^>]*\bscoped\b[^>]*>/gi) ?? []
    assert.equal(scopedBlocks.length, 1, `${relPath} must have exactly one <style scoped> block`)
  }
})

test('HomeView.vue passes :inert to SiteDock, drops bindPointerSpotlight, and uses transform/opacity only in onIntroRevealed', () => {
  const home = readRepoFile('components/HomeView.vue')
  assert.match(home, /<SiteDock\b[^>]*:inert=/, 'HomeView.vue must pass :inert to <SiteDock>')
  assert.doesNotMatch(home, /\bbindPointerSpotlight\b/, 'HomeView.vue must not reference bindPointerSpotlight')

  const fnMatch = home.match(/function\s+onIntroRevealed\s*\(\s*\)\s*\{([\s\S]*?)\n\}/)
  assert.ok(fnMatch, 'HomeView.vue must define onIntroRevealed()')
  const fnBody = fnMatch[1]
  assert.doesNotMatch(fnBody, /\bfilter\s*:|\bblur\s*\(/i, 'onIntroRevealed must not animate filter or blur')
})

test('tokens.css and site.css guard motion classes under prefers-reduced-motion: reduce', () => {
  const tokensCss = stripCssComments(readRepoFile('assets/css/tokens.css'))
  const siteCss = stripCssComments(readRepoFile('assets/css/site.css'))
  const reducedBlocks = `${extractReducedMotionBlocks(tokensCss)}\n${extractReducedMotionBlocks(siteCss)}`

  const requiredSelectors = [
    '.t-press',
    '.t-collapse',
    '.t-reveal',
    '.t-shake',
    '.t-spin',
    '.t-beam',
    '.t-page-enter-active',
    '.t-page-leave-active',
  ]

  for (const selector of requiredSelectors) {
    assert.ok(
      reducedBlocks.includes(selector),
      `prefers-reduced-motion: reduce must cover ${selector}`,
    )
  }
})

test('utils/motion.ts does not export dead createEntranceContext or bindPointerSpotlight', () => {
  const motion = readRepoFile('utils/motion.ts')
  assert.doesNotMatch(motion, /\bcreateEntranceContext\b/)
  assert.doesNotMatch(motion, /\bbindPointerSpotlight\b/)
})

test('three case visualizers derive locale and labels reactively via computed', () => {
  const caseFiles = readdirSync(new URL('../components/three/cases', import.meta.url))
    .filter((f) => f.endsWith('.vue') && f !== 'SceneFrame.vue')
    .sort()

  assert.ok(caseFiles.length >= 4, 'expected 3D case visualizer components')
  for (const file of caseFiles) {
    const source = readRepoFile(`components/three/cases/${file}`)
    assert.doesNotMatch(
      source,
      /\bconst\s+fr\s*=\s*props\.locale\s*===\s*['"]fr['"]/,
      `${file} must not capture props.locale in a static const fr`,
    )
    assert.match(source, /\bconst\s+fr\s*=\s*computed\s*\(/, `${file} must compute fr reactively`)
    assert.match(source, /\bconst\s+labels\s*=\s*computed\b/, `${file} must compute labels reactively`)
  }
})

test('skills stay untracked and protected directories/files have zero modifications against main', () => {
  const trackedSkills = git(['ls-files', '.skills'])
  assert.equal(trackedSkills, '', '.skills/ must remain untracked')

  const changed = getChangedFiles()
  const protectedPrefixes = [
    'data/',
    'pages/',
    'server/',
    'app.vue',
    'components/LunarIntro.vue',
    'components/LunarMoon.vue',
  ]

  for (const relPath of changed) {
    for (const prefix of protectedPrefixes) {
      assert.ok(
        relPath !== prefix && !relPath.startsWith(prefix),
        `protected path ${relPath} must not be modified`,
      )
    }
  }
})

test('modified source files and regression test contain zero AI attribution strings', () => {
  const attributionPattern = new RegExp(
    [
      'co-authored' + '-by',
      'generated\\s+' + 'by\\s+ai',
      '\\bclau' + 'de\\b',
      '\\banthr' + 'opic\\b',
      '\\bchat' + 'gpt\\b',
    ].join('|'),
    'i',
  )
  const modelWord = 'gem' + 'ini'
  const productModelPattern = new RegExp(`\\b${modelWord}\\b`, 'i')
  const allowedProductContext = new RegExp(
    `(?:google\\s+${modelWord}\\s+api|${modelWord}\\s+api|api\\s+${modelWord}|groq\\s*(?:[·&,]|&amp;)\\s*${modelWord}|${modelWord}\\s*(?:[·&,]|&amp;)\\s*groq|\\[\\s*'${modelWord}')`,
    'i',
  )

  const filesToScan = [...new Set([...getChangedFiles(), 'tests/redesign-gates.test.mjs'])]
  for (const relPath of filesToScan) {
    const content = readRepoFile(relPath)
    assert.doesNotMatch(content, attributionPattern, `${relPath} must contain zero AI attribution strings`)

    const lines = content.split('\n')
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i]
      if (!productModelPattern.test(line)) continue
      const isComment = /^\s*(?:\/\/|\/\*|\*|<!--)/.test(line)
      assert.ok(
        !isComment && allowedProductContext.test(line),
        `${relPath}:${i + 1} unexpected model reference: ${line.trim()}`,
      )
    }
  }
})

function collectSourceFiles(entries) {
  const results = []
  for (const rel of entries) {
    const abs = new URL(`../${rel}`, import.meta.url)
    const st = statSync(abs)
    if (st.isDirectory()) {
      for (const child of readdirSync(abs)) {
        results.push(...collectSourceFiles([`${rel}/${child}`]))
      }
    } else if (/\.(css|vue|ts|js|mjs)$/.test(rel)) {
      results.push(rel)
    }
  }
  return results
}

test('ProjectCards.vue calls Flip.killFlipsOf before activeFlip = null without calling activeFlip?.kill() ahead of Flip.killFlipsOf', () => {
  const projectCards = readRepoFile('components/ProjectCards.vue')
  assert.doesNotMatch(
    projectCards,
    /activeFlip\?\.kill\(\)[\s\S]*?Flip\.killFlipsOf/,
    'ProjectCards.vue must not call activeFlip?.kill() ahead of Flip.killFlipsOf',
  )
  assert.match(
    projectCards,
    /Flip\.killFlipsOf\(cards\)\s*\n\s*activeFlip\s*=\s*null/,
    'ProjectCards.vue watch handler must call Flip.killFlipsOf(cards) immediately before clearing activeFlip = null',
  )
  assert.match(
    projectCards,
    /onBeforeUnmount\([\s\S]*?Flip\.killFlipsOf\(cards\)[\s\S]*?activeFlip\s*=\s*null/,
    'ProjectCards.vue onBeforeUnmount must call Flip.killFlipsOf(cards) before clearing activeFlip = null',
  )
})

test('utils/motion.ts stops Lenis immediately when lenisPaused is already true at boot', () => {
  const motion = readRepoFile('utils/motion.ts')
  assert.match(
    motion,
    /if\s*\(\s*lenisPaused\s*\)\s*\{[\s\S]*?lenisInstance\.stop\(\)/,
    'utils/motion.ts must call lenisInstance.stop() when lenisPaused is true after instantiation',
  )
})

test('removed unused tokens, classes, and fallback props stay absent from source files', () => {
  const forbiddenSymbols = [
    '--ease-spring',
    '--duration-modal',
    '--distance-reveal',
    'surface-interactive',
    'mailtoFallbackHref',
  ]
  const sourceFiles = collectSourceFiles(['assets', 'components', 'composables', 'utils', 'error.vue'])
  for (const relPath of sourceFiles) {
    const content = readRepoFile(relPath)
    for (const symbol of forbiddenSymbols) {
      assert.ok(!content.includes(symbol), `${relPath} must not contain unused symbol ${symbol}`)
    }
  }
})

test('SiteDock.vue restores focus to askBtnRef and contactBtnRef on close or Escape', () => {
  const dock = readRepoFile('components/SiteDock.vue')
  assert.match(dock, /ref="askBtnRef"/, 'SiteDock.vue must bind askBtnRef to the Ask toggle button')
  assert.match(dock, /ref="contactBtnRef"/, 'SiteDock.vue must bind contactBtnRef to the Contact toggle button')
  assert.match(dock, /askBtnRef\.value\?\.focus\(/, 'SiteDock.vue must restore focus via askBtnRef')
  assert.match(dock, /contactBtnRef\.value\?\.focus\(/, 'SiteDock.vue must restore focus via contactBtnRef')
})

