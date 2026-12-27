#!/usr/bin/env node
/**
 * Writes lib/content/lastmod.generated.json: the date each page last changed,
 * read from git history. The sitemap's <lastmod> and the Article schema's
 * dateModified both read that file.
 *
 * WHY A GENERATED FILE
 * Vercel builds from a shallow clone, so git history is not available at build
 * time. Run this locally, with full history, and commit the result:
 *
 *   npm run lastmod
 *
 * HOW A PAGE'S DATE IS FOUND
 * Most pages are one entry in a shared content file. For those, the date is the
 * newest line in that entry's own block (git blame), so editing one answer
 * does not move the date on its neighbours. Pages with their own
 * page.tsx use the last commit to that file and the files listed beside it.
 * Site-wide chrome (header, footer, styles) is deliberately not counted: a
 * footer tweak is not a change to seventy-seven pages.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim()

if (git('rev-parse', '--is-shallow-repository') === 'true') {
  console.error('This clone is shallow, so dates would be wrong. Run: git fetch --unshallow')
  process.exit(1)
}

const later = (...dates) => dates.filter(Boolean).sort().at(-1)

/**
 * Commits that edited page files without changing what a reader sees
 * (structured data, refactors). Add a commit here when it would otherwise
 * move a page's date for no visible reason.
 */
const NOT_CONTENT = [
  'a7ed1e8', // December 2026: sitemap dates and schema only
]
const counts = (hash) => !NOT_CONTENT.some((prefix) => hash.startsWith(prefix))

/** Last commit date (YYYY-MM-DD) touching any of these files or folders. */
const fileDate = (...paths) =>
  git('log', '--format=%H %cs', '--', ...paths)
    .split('\n')
    .map((line) => line.split(' '))
    .find(([hash]) => hash && counts(hash))?.[1]

/**
 * The newest line in lines start..end of a file: the date of the last commit
 * that added or changed text there. git blame, not `git log -L`, because -L
 * also counts an entry inserted next to the range, which moved the date of
 * the neighbouring page. The trade-off: a change that only deletes lines is
 * not seen.
 */
function rangeDate(file, start, end) {
  const out = git('blame', '--line-porcelain', `-L${start},${end}`, '--', file)
  let newest
  for (const line of out.split('\n')) {
    if (!line.startsWith('committer-time ')) continue
    const date = new Date(Number(line.slice(15)) * 1000).toISOString().slice(0, 10)
    if (!newest || date > newest) newest = date
  }
  return newest
}

/** Each entry in a content file: slug plus the lines it occupies. */
function entries(file, pattern) {
  const lines = readFileSync(file, 'utf8').split('\n')
  const starts = []
  lines.forEach((line, i) => {
    const m = line.match(pattern)
    if (m) starts.push({ slug: m[1], line: i + 1 })
  })
  // An entry runs from its opening brace to its closing line. The slug is not
  // always the first line of the entry, and the comment above the next entry
  // belongs to that next entry, so neither end is taken from the slug lines.
  const opens = (line) => /^ {2}\{\s*$/.test(line)
  const closes = (line) => /^ {2}\},?\s*$/.test(line) || /^`,\s*$/.test(line)
  return starts.map((s) => {
    let start = s.line
    for (let n = s.line - 1; n >= 0; n -= 1) {
      if (opens(lines[n])) { start = n + 1; break }
      if (closes(lines[n])) break
    }
    let end = lines.length
    for (let n = s.line - 1; n < lines.length; n += 1) {
      if (closes(lines[n])) { end = n + 1; break }
    }
    return { slug: s.slug, start, end }
  })
}

const SLUG = /^\s*slug:\s*['"]([a-z0-9-]+)['"]/
const GUIDE_KEY = /^\s*'([a-z0-9-]+)':\s*`/

const out = {}
const add = (path, date) => { if (date) out[path] = later(out[path], date) }

// ── Entries in shared content files ─────────────────────────────────────────
const GROUPS = [
  ['lib/content/answers.ts', '/learn', SLUG],
  ['lib/content/products.ts', '/learn', SLUG],
  ['lib/content/guides.ts', '/learn', GUIDE_KEY],
  ['lib/content/usTax.ts', '/us-tax', SLUG],
  ['lib/content/ukTax.ts', '/uk-tax', SLUG],
  ['lib/content/giftCity.ts', '/gift-city', SLUG],
  ['lib/content/taxTreaty.ts', '/tax-treaty', SLUG],
  ['lib/content/corridors.ts', '/nri', SLUG],
  ['lib/content/corridorsAsiaCanada.ts', '/nri', SLUG],
  ['lib/content/corridorsGulf.ts', '/nri', SLUG],
]
for (const [file, prefix, pattern] of GROUPS) {
  for (const e of entries(file, pattern)) add(`${prefix}/${e.slug}`, rangeDate(file, e.start, e.end))
}

// The three original country guides also take content from the augment file:
// a source list near the top (const US / UK / UAE) and an entry in AUGMENT.
{
  const file = 'lib/content/corridorsAugment.ts'
  const lines = readFileSync(file, 'utf8').split('\n')
  const at = (pattern) => lines.findIndex((l) => pattern.test(l)) + 1
  const blocks = [
    ['us', at(/^const US = \{/), at(/^const UK = \{/) - 1],
    ['uk', at(/^const UK = \{/), at(/^const UAE = \{/) - 1],
    ['uae', at(/^const UAE = \{/), at(/^export const AUGMENT/) - 1],
    ['us', at(/^  us: \{/), at(/^  uk: \{/) - 1],
    ['uk', at(/^  uk: \{/), at(/^  uae: \{/) - 1],
    ['uae', at(/^  uae: \{/), lines.length],
  ]
  for (const [slug, start, end] of blocks) {
    if (start > 0 && end >= start) add(`/nri/${slug}`, rangeDate(file, start, end))
  }
}

// The HMRC list page moves with the monthly extract and its own table.
add(
  '/uk-tax/hmrc-reporting-funds-list',
  fileDate('lib/content/hmrcIndiaFunds.ts', 'components/learn/HmrcFundTable.tsx', 'components/learn/UkReviewCta.tsx'),
)

// ── Pages with their own page.tsx ───────────────────────────────────────────
const STATIC = {
  '': ['app/page.tsx', 'components/spectrum', 'components/home'],
  '/learn': ['app/learn/page.tsx', 'lib/content/hubs.ts'],
  '/fit-finder': ['app/fit-finder', 'components/fit', 'lib/content/fitFinder.ts'],
  '/tax': ['app/tax/page.tsx', 'lib/content/tax.ts', 'components/tax'],
  '/gift-city': ['app/gift-city/page.tsx'],
  '/contact': ['app/contact/page.tsx', 'components/contact', 'lib/content/contactForm.ts'],
  '/nri': ['app/nri/page.tsx'],
  '/privacy': ['app/privacy/page.tsx'],
  '/disclosures': ['app/disclosures/page.tsx'],
  '/us-tax': ['app/us-tax/page.tsx'],
  '/uk-tax': ['app/uk-tax/page.tsx'],
  '/about': ['app/about/page.tsx', 'lib/content/authors.ts'],
  '/about/yash-jhaveri': ['app/about/[slug]/page.tsx', 'lib/content/authors.ts'],
  '/learn/us-nri-pfic': ['app/learn/us-nri-pfic/page.tsx'],
}
for (const [path, files] of Object.entries(STATIC)) {
  const existing = files.filter((f) => { try { return git('ls-files', '--', f) !== '' } catch { return false } })
  add(path, existing.length ? fileDate(...existing) : undefined)
}

// The legal pages print the company's registered name, which lives in the
// site constants. Count the commit that changed that name, and nothing else
// from that file.
const renamed = git('log', '-1', '--format=%cs', '-S', "legalEntity: 'JSL Wealth Private Limited'", '--', 'lib/constants.ts')
for (const path of ['/disclosures', '/privacy', '/about']) add(path, renamed)

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync('lib/content/lastmod.generated.json', JSON.stringify(sorted, null, 2) + '\n')
console.log(`Wrote ${Object.keys(sorted).length} pages to lib/content/lastmod.generated.json`)
