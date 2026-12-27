import type { MetadataRoute } from 'next'
import { PRODUCTS } from '@/lib/content/products'
import { CORRIDORS } from '@/lib/content/corridors'
import { ANSWER_SLUGS } from '@/lib/content/answers'
import { AUTHORS } from '@/lib/content/authors'
import { US_TAX_SLUGS } from '@/lib/content/usTax'
import { UK_TAX_SLUGS } from '@/lib/content/ukTax'
import { GIFT_CITY_SLUGS } from '@/lib/content/giftCity'
import { TAX_TREATY_SLUGS } from '@/lib/content/taxTreaty'
import { SITE } from '@/lib/constants'
import { lastModified } from '@/lib/seo'

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/learn', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/fit-finder', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/tax', priority: 0.8, changeFrequency: 'monthly' },
  // /gift-city hub stays indexed (the SEO asset). The inbound/outbound fund
  // shelves are intentionally excluded — they are noindex, eligibility-gated
  // private-placement references (P0-5).
  { path: '/gift-city', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
  // NRI corridor hub — the corridor pages themselves are appended below.
  { path: '/nri', priority: 0.9, changeFrequency: 'monthly' },
  // Standalone money-keyword guides (P3-25)
  { path: '/learn/what-is-pms', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/learn/what-is-aif', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/learn/pms-vs-aif', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'monthly' },
  { path: '/disclosures', priority: 0.3, changeFrequency: 'monthly' },
  { path: '/us-tax', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/uk-tax', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/learn/us-nri-pfic', priority: 0.8, changeFrequency: 'monthly' },
  // NOTE: both /gift-city shelves are noindex by design and deliberately absent
  // (Phase 7, Task 7.3).
]

/**
 * Last-modified dates come from git history, one per page, through
 * lib/content/lastmod.generated.json (see scripts/lastmod.mjs). After changing
 * content, run `npm run lastmod` and commit the file. A date that never moves,
 * or one that is always "now", is one Google learns to ignore.
 */
const FALLBACK = '2026-09-10'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = SITE.url
  const d = (path: string) => new Date(`${lastModified(path) ?? FALLBACK}T00:00:00.000Z`)

  return [
    ...STATIC_ROUTES.map((entry) => ({
      url: `${siteUrl}${entry.path}`,
      lastModified: d(entry.path),
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    })),
    ...PRODUCTS.map((p) => ({
      url: `${siteUrl}/learn/${p.slug}`,
      lastModified: d(`/learn/${p.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...CORRIDORS.map((c) => ({
      url: `${siteUrl}/nri/${c.slug}`,
      lastModified: d(`/nri/${c.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    // Long-tail answer pages — one question each.
    ...AUTHORS.map((a) => ({
      url: `${siteUrl}/about/${a.slug}`,
      lastModified: d(`/about/${a.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
    ...US_TAX_SLUGS.map((slug) => ({
      url: `${siteUrl}/us-tax/${slug}`,
      lastModified: d(`/us-tax/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...TAX_TREATY_SLUGS.map((slug) => ({
      url: `${siteUrl}/tax-treaty/${slug}`,
      lastModified: d(`/tax-treaty/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...GIFT_CITY_SLUGS.map((slug) => ({
      url: `${siteUrl}/gift-city/${slug}`,
      lastModified: d(`/gift-city/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...UK_TAX_SLUGS.map((slug) => ({
      url: `${siteUrl}/uk-tax/${slug}`,
      lastModified: d(`/uk-tax/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...ANSWER_SLUGS.map((slug) => ({
      url: `${siteUrl}/learn/${slug}`,
      lastModified: d(`/learn/${slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
