import { ANSWERS } from './answers'
import { CORRIDORS } from './corridors'
import { GIFT_CITY } from './giftCity'
import { PRODUCTS } from './products'
import { UK_TAX } from './ukTax'
import { US_TAX } from './usTax'
import { TAX_TREATY, TREATY_GUIDE } from './taxTreaty'

/**
 * Extra internal links, added December 2026.
 *
 * Search Console showed 21 pages not indexed. A crawl of the site found the
 * common factor: each had links from only two to five other pages, against a
 * site median of six. These are hand-picked additions from pages Google
 * already indexes and visits. Every pair is one a reader would plausibly
 * follow; nothing is linked only to move a number.
 *
 * Paths only. Labels are looked up from the content itself, so a renamed page
 * never leaves a stale label here.
 */
const EXTRA: Record<string, string[]> = {
  '/uk-tax/hmrc-reporting-funds-list': ['/learn/gift-city-vs-mutual-fund-for-nri', '/gift-city/eligibility'],
  '/gift-city/funds-list': ['/learn/gift-city-global-usd', '/learn/gift-city-vs-mutual-fund-for-nri', '/learn/tax-residency-certificate-uae'],
  '/learn/can-nri-invest-in-aif': ['/learn/angel-vc-funds', '/learn/gift-city-vs-mutual-fund-for-nri', '/learn/sif-minimum-investment'],
  '/learn/can-nri-invest-in-pms': ['/learn/pms-vs-mutual-fund', '/learn/tax-residency-certificate-uae', '/nri/singapore'],
  '/learn/tax-residency-certificate-uae': ['/nri/saudi-arabia', '/nri/bahrain'],
  '/nri/us': ['/nri/canada', '/us-tax/pfic-reporting-threshold'],
  '/nri/uae': ['/nri/saudi-arabia', '/nri/bahrain', '/learn/gift-city-global-usd'],
  '/nri/uk': ['/uk-tax/uk-reporting-fund-status', '/nri/singapore'],
  '/learn/aif-minimum-investment': ['/learn/sif-minimum-investment', '/learn/angel-vc-funds'],
  '/learn/pms-minimum-investment': ['/learn/sif-minimum-investment', '/learn/pms-vs-mutual-fund'],
  '/learn/aif-categories-explained': ['/learn/angel-vc-funds', '/learn/reits-invits'],
  '/learn/pms-fees-explained': ['/learn/sif-minimum-investment'],
  '/learn/nre-vs-nro-account': ['/learn/tax-residency-certificate-uae', '/learn/gift-city-global-usd'],
  '/learn/nri-repatriation-limit': ['/learn/gift-city-global-usd', '/gift-city/for-resident-indians'],
  '/learn/form-10f-for-nri': ['/us-tax/us-tax-residency-certificate', '/learn/gift-city-minimum-investment'],
  '/learn/are-indian-mutual-funds-pfic': ['/us-tax/pfic-reporting-threshold', '/us-tax/form-8621-filing-requirements', '/us-tax/form-8621-instructions', '/nri/canada'],
  '/learn/which-amcs-accept-us-nri': ['/us-tax/form-8621-instructions', '/us-tax/us-tax-residency-certificate'],
  '/learn/hmrc-reporting-fund-status-india': ['/uk-tax/uk-reporting-fund-status', '/uk-tax/offshore-reporting-funds'],
  '/learn/gift-city-minimum-investment': ['/learn/gift-city-global-usd', '/gift-city/eligibility'],
  '/learn/what-is-pms': ['/learn/pms-vs-mutual-fund', '/learn/sif-minimum-investment'],
  '/learn/what-is-aif': ['/learn/angel-vc-funds', '/learn/sif-minimum-investment'],
  '/learn/pms-vs-aif': ['/learn/pms-vs-mutual-fund', '/learn/sif-minimum-investment'],
  '/learn/mutual-funds': ['/learn/pms-vs-mutual-fund', '/learn/reits-invits'],
  '/learn/long-short-sif': ['/learn/sif-minimum-investment'],
  '/learn/private-equity-funds': ['/learn/angel-vc-funds'],
  '/learn/fd-plus-structured-debt': ['/learn/reits-invits'],
}

/** Clusters whose pages should all know about each other. */
const CLUSTERS: Record<string, { slug: string; question: string }[]> = {
  '/us-tax': US_TAX,
  '/uk-tax': UK_TAX,
  '/gift-city': GIFT_CITY,
  '/tax-treaty': TAX_TREATY,
}

/** Each country guide links to its treaty page; the treaty page links back in its own related list. */
for (const [treaty, guide] of Object.entries(TREATY_GUIDE)) {
  EXTRA[`/nri/${guide}`] = [...(EXTRA[`/nri/${guide}`] ?? []), `/tax-treaty/${treaty}`]
}

export interface CrossLink {
  label: string
  href: string
}

function labelFor(href: string): string | null {
  const [, section, slug] = href.split('/')
  if (section === 'learn') {
    const answer = ANSWERS.find((a) => a.slug === slug)
    if (answer) return answer.question
    const product = PRODUCTS.find((p) => p.slug === slug)
    if (product) return product.name
  }
  if (section === 'nri') {
    const corridor = CORRIDORS.find((c) => c.slug === slug)
    return corridor ? `NRIs in ${corridor.label}` : null
  }
  const cluster = CLUSTERS[`/${section}`]
  return cluster?.find((a) => a.slug === slug)?.question ?? null
}

/** Hand-picked additions for a page, minus anything it already links to. */
export function extraLinks(path: string, already: { href: string }[] = []): CrossLink[] {
  const have = new Set(already.map((l) => l.href))
  return (EXTRA[path] ?? [])
    .filter((href) => !have.has(href))
    .flatMap((href) => {
      const label = labelFor(href)
      return label ? [{ label, href }] : []
    })
}

/** The other pages in the same cluster, minus anything already linked. */
export function clusterSiblings(basePath: string, slug: string, already: { href: string }[] = []): CrossLink[] {
  const have = new Set(already.map((l) => l.href))
  return (CLUSTERS[basePath] ?? [])
    .filter((a) => a.slug !== slug)
    .map((a) => ({ label: a.question, href: `${basePath}/${a.slug}` }))
    .filter((l) => !have.has(l.href))
}
