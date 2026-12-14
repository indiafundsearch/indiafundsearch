import type { Metadata } from 'next'
import { CONTACT, SITE } from './constants'
import { ARN_IS_PLACEHOLDER, PRIMARY_AUTHOR } from './content/authors'
import LASTMOD from './content/lastmod.generated.json'

/**
 * The date a page last changed, from git history (see scripts/lastmod.mjs).
 * Feeds the sitemap's lastmod and the Article schema's dateModified, so the
 * two can never disagree. Undefined for a path the generator did not cover.
 */
export function lastModified(path: string): string | undefined {
  const key = path === '/' ? '' : path
  return (LASTMOD as Record<string, string>)[key]
}

/** Named author + publisher for E-E-A-T (P3-26). */
export const AUTHOR = {
  name: 'Yash Jhaveri',
  role: 'Founder & CEO, Beyond · IndiaFundSearch',
  url: `${SITE.url}/about`,
} as const

/** Site-wide hreflang locales (P3-29). Every page points all of them at
 *  itself — self-referential and harmless. */
export const HREFLANG = ['en-IN', 'en-AE', 'en-US'] as const

/**
 * There is deliberately NO cross-page hreflang cluster on this site. An earlier
 * version declared /nri/us, /nri/uae and /nri/uk as en-US / en-AE / en-GB
 * alternates of /nri. That was wrong: hreflang says "these are the same page
 * for different regions", and those are three different pages about three
 * different tax systems. A reader in New Jersey researching the UAE treaty
 * should be able to land on the UAE page. Two months in, Search Console had
 * /nri/us and /nri/uae at "Crawled, currently not indexed" while /nri/uk was
 * indexed (November 2026). Every page now self-references only.
 */

/**
 * Static default share card (Phase 7, Task 7.1). The dynamic /og edge route
 * renders fine on a warm request but was failing to produce a WhatsApp preview
 * on first fetch, which is exactly when a link is pasted into a chat. A static
 * PNG has no cold start. Article-level pages opt back into the dynamic card,
 * where a per-page headline is worth the risk.
 */
const STATIC_OG = {
  url: '/og-default.png',
  width: 1200,
  height: 630,
  alt: 'IndiaFundSearch — every SEBI-regulated alternative in India, mapped',
}

/** Dynamic branded OG image via the /og route, titled per page. */
function ogImage(title: string, subtitle: string) {
  const q = new URLSearchParams({ title, subtitle: subtitle.slice(0, 120) })
  return {
    url: `/og?${q.toString()}`,
    width: 1200,
    height: 630,
    alt: title,
  }
}

interface PageMetaInput {
  title: string
  description: string
  /** path with leading slash, e.g. "/tax" */
  path: string
  /** override the OG image headline (defaults to `title`) */
  ogTitle?: string
  /** use the title verbatim (skip the "· IndiaFundSearch" template) */
  absoluteTitle?: boolean
  noindex?: boolean
  /** Article-level pages use the per-page dynamic card; everything else the static one. */
  dynamicOg?: boolean
  /**
   * Override the hreflang alternates — a map of locale to site-relative path.
   * Only for a page aimed at one market (the /us-tax and /uk-tax clusters).
   * Omit for ordinary pages, which get the self-referential site-wide set.
   */
  languages?: Record<string, string>
}

/**
 * Single source of per-route SEO metadata (P3-24, P3-29): fills openGraph and
 * twitter from the page's own title/description (no more identical cards), sets
 * a self-canonical, a per-page branded OG image, and hreflang alternates.
 */
export function pageMeta({
  title,
  description,
  path,
  ogTitle,
  absoluteTitle,
  noindex,
  dynamicOg,
  languages: languageOverride,
}: PageMetaInput): Metadata {
  const url = `${SITE.url}${path}`
  let languages: Record<string, string>
  if (languageOverride) {
    languages = Object.fromEntries(
      Object.entries(languageOverride).map(([locale, p]) => [locale, `${SITE.url}${p}`]),
    )
  } else {
    languages = { 'x-default': url }
    for (const lang of HREFLANG) languages[lang] = url
  }

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: 'website',
      locale: 'en_IN',
      images: [dynamicOg ? ogImage(ogTitle ?? title, description) : STATIC_OG],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [dynamicOg ? `/og?title=${encodeURIComponent(ogTitle ?? title)}` : STATIC_OG.url],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}

// ---------- JSON-LD builders (P3-27) ----------

/**
 * Entity building. Google has to work out that "IndiaFundSearch", "Beyond" and
 * "JSL Wealth" are one organisation, and that the byline author is a
 * real person attached to it. Left to itself it often does not. `sameAs` is the
 * standard way to say so: each URL is a corroborating profile Google already
 * knows, so the entity resolves instead of floating.
 *
 * Add more as they exist: Crunchbase, a Wikidata Q-ID, an MCA listing. Only
 * ever list profiles that genuinely belong to the entity; a wrong sameAs is
 * worse than none, so each one here has been opened and checked.
 */
// Public URL changed to /in/yashjhaveriwealth in September 2026; the old slug redirects.
const PERSON_PROFILES = ['https://www.linkedin.com/in/yashjhaveriwealth/']

// Organization carries no sameAs for now (December 2026). The company
// LinkedIn page still shows the company's earlier name; linking the two would
// tell Google they are one entity while the names disagree. Restore it once
// that page is renamed: https://www.linkedin.com/company/beyond-jsl/

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    // FinancialService rather than bare Organization (Phase 3, Task 3.1): it is
    // the specific type for a firm in this business and gives Google a clearer
    // entity to resolve.
    '@type': ['Organization', 'FinancialService'],
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: ['Beyond', SITE.legalEntity],
    legalName: SITE.legalEntity,
    url: SITE.url,
    description: SITE.description,
    logo: `${SITE.url}/og`,
    email: CONTACT.email,
    areaServed: 'IN',
    // The CIN identifies the entity unambiguously, independent of how the
    // trading name is written on any given page.
    identifier: SITE.cin,
    foundingDate: '2023-01-13',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '136/137, Paradise Complex, Sayajigunj',
      addressLocality: SITE.city,
      addressRegion: SITE.state,
      postalCode: '390020',
      addressCountry: 'IN',
    },
    knowsAbout: [
      'Portfolio Management Services',
      'Alternative Investment Funds',
      'Specialised Investment Funds',
      'GIFT City IFSC',
      'NRI investing in India',
    ],
    founder: { '@type': 'Person', '@id': `${SITE.url}/#person` },
  }
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: AUTHOR.name,
    jobTitle: 'Founder & CEO, Beyond',
    url: AUTHOR.url,
    sameAs: PERSON_PROFILES,
    worksFor: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalEntity,
      url: SITE.url,
    },
  }
}

/** Person schema for an author bio page (Phase 2, Task 2.2). */
export function authorJsonLd(a: {
  slug: string
  name: string
  role: string
  credential: string
  arn: string | null
  linkedInUrl: string
  expertise: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/about/${a.slug}#person`,
    name: a.name,
    jobTitle: a.role,
    description: a.credential,
    url: `${SITE.url}/about/${a.slug}`,
    sameAs: [a.linkedInUrl],
    knowsAbout: a.expertise,
    // ARN omitted while null or while it is the visible placeholder — a fake
    // identifier in schema is worse than none.
    ...(a.arn && !ARN_IS_PLACEHOLDER.test(a.arn) ? { identifier: a.arn } : {}),
    worksFor: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalEntity,
      url: SITE.url,
    },
  }
}

export function articleJsonLd(input: {
  title: string
  description: string
  path: string
  datePublished?: string
  dateModified?: string
}) {
  // The later of the date a page declares and the date git records for it.
  const modified = [input.dateModified, lastModified(input.path)].filter(Boolean).sort().at(-1)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    mainEntityOfPage: `${SITE.url}${input.path}`,
    // Reference the same Person and Organization nodes the site declares
    // elsewhere, rather than repeating loose name strings. That is what lets
    // Google join an article to its author and publisher as one graph.
    author: { '@type': 'Person', '@id': `${SITE.url}/about/${PRIMARY_AUTHOR.slug}#person`, name: PRIMARY_AUTHOR.name },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: { '@type': 'ImageObject', url: `${SITE.url}/og` },
    },
    ...(input.datePublished ? { datePublished: input.datePublished } : {}),
    ...(modified ? { dateModified: modified } : {}),
  }
}

/** The site itself, declared once on the home page. No SearchAction: the site
 *  has no search box, and claiming one would be false markup. */
export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    alternateName: `${SITE.name} · ${SITE.initiative}`,
    url: SITE.url,
    description: SITE.description,
    inLanguage: 'en-IN',
    publisher: { '@type': 'Organization', '@id': `${SITE.url}/#organization` },
  }
}

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * FAQPage, built only from questions and answers that are printed on the page.
 * Restored in December 2026 on the owner's instruction. Google no longer shows
 * FAQ rich results (ended 7 May 2026), so this earns no special search
 * listing; it is here as plain machine-readable Q&A. Returns null when there
 * is nothing to mark up, so a page never carries an empty FAQPage.
 */
export function faqJsonLd(path: string, items: { q: string; a: string | string[] }[] | undefined) {
  const entities = (items ?? [])
    .map((item) => ({
      q: plainText(item.q),
      a: plainText(Array.isArray(item.a) ? item.a.join(' ') : item.a),
    }))
    .filter((item) => item.q && item.a)
  if (entities.length === 0) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE.url}${path}#faq`,
    mainEntity: entities.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

/** trail: [{ name, path }] — last item is the current page. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    // Search Console labels a list without a name "Unnamed item". Every crumb
    // already had a name; this names the list itself after the current page.
    name: trail[trail.length - 1]?.name,
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE.url}${t.path}`,
    })),
  }
}

