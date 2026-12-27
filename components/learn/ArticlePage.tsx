import Link from 'next/link'
import { RelatedReading } from '@/components/eeat/RelatedReading'
import { extraLinks } from '@/lib/content/crossLinks'
import { GuideToc, type TocSection } from '@/components/nri/GuideToc'
import type { Article } from '@/lib/content/types'
import { guideBySlug, guideReadingTime } from '@/lib/content/guides'
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'
import { JsonLd } from '@/components/shared/JsonLd'
import { AuthorByline } from '@/components/eeat/AuthorByline'
import { DisclosureLine } from '@/components/shared/DisclosureLine'
import { Disclosure } from '@/components/shared/Disclosure'

const slugify = (text: string) =>
  text.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)

/**
 * Standalone article page (P3-25) — gives the high-volume money keywords
 * (what-is-pms, what-is-aif, pms-vs-aif) their own indexable URL, with an
 * author byline (P3-26) and Article + Breadcrumb schema (P3-27).
 */
export function ArticlePage({ article }: { article: Article }) {
  const path = `/learn/${article.slug}`
  const description = article.sub

  // Give every <h2> in the authored body an id, and list them for the rail.
  const toc: TocSection[] = []
  const body = (guideBySlug(article.slug) ?? article.bodyHtml).replace(
    /<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g,
    (whole: string, attrs: string | undefined, inner: string) => {
      if (attrs && /\sid=/.test(attrs)) return whole
      const label = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim()
      const id = slugify(label) || `section-${toc.length + 1}`
      toc.push({ id, label })
      return `<h2${attrs ?? ''} id="${id}">${inner}</h2>`
    },
  )
  if (article.faqs) toc.push({ id: 'quick-answers', label: 'Questions people ask' })

  return (
    <article className="relative mx-auto max-w-[1180px] px-[22px] pt-13 pb-24 max-sm:pt-9">
      <JsonLd
        data={[
          articleJsonLd({ title: article.title, description, path }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Learn', path: '/learn' },
            { name: article.title, path },
          ]),
          faqJsonLd(path, article.faqs),
        ]}
      />

      <nav className="font-mono text-[12px] tracking-[0.1em] uppercase text-slate mb-8" aria-label="Breadcrumb">
        <Link href="/learn" className="hover:text-ink">Learn</Link>
        <span className="mx-2">/</span>
        <span className="text-bronze">{article.no}</span>
      </nav>

      <header className="mb-8 max-w-[820px]">
        <h1 className="font-sans font-bold text-[clamp(30px,4.5vw,44px)] tracking-[-0.01em] leading-[1.08]">
          {article.title}
        </h1>
        <p className="font-serif italic text-[19px] text-ink-soft mt-3">{article.sub}</p>
        {article.capsule && (
          <div className="mt-6 plot-card px-6 py-5 max-sm:px-5">
            <span className="corner corner-tl" /><span className="corner corner-tr" />
            <span className="corner corner-bl" /><span className="corner corner-br" />
            <span className="font-mono text-[12px] tracking-[0.18em] uppercase text-signal-ink font-semibold block mb-2">
              The short answer
            </span>
            <p className="font-sans text-[17.5px] leading-[1.5] text-ink">{article.capsule}</p>
          </div>
        )}
        <div className="mt-4 flex items-center gap-3 flex-wrap">
          <AuthorByline reviewed="September 2026" regulatoryAsAt="September 2026" />
          <span className="font-mono text-[12px] text-slate">
            · {guideReadingTime(article.slug) ?? article.min}
          </span>
        </div>
      </header>

      {/* The long-form guide where one exists, otherwise the short answer. The
          two are deliberately different content: /learn shows the summary, this
          page carries the depth, so the same copy isn't served at two URLs. */}
      {toc.length >= 3 && <GuideToc sections={toc} placement="margin" />}

      <div
        className="article-body max-w-[820px]"
        // In-house authored content from lib/content — not user input
        dangerouslySetInnerHTML={{ __html: body }}
      />

      {/* Visible FAQ. */}
      {article.faqs && (
        <section className="mt-14 max-w-[820px]">
          <h2 id="quick-answers" className="font-sans font-bold text-[clamp(20px,2.4vw,25px)] tracking-[-0.01em] leading-[1.2] mb-4 scroll-mt-32">
            Questions people ask
          </h2>
          <div className="grid gap-3">
            {article.faqs.map((f) => (
              <Disclosure
                key={f.q}
                title={<h3 className="font-sans font-semibold text-[17px] leading-snug text-ink">{f.q}</h3>}
              >
                <p className="text-[16.5px] text-ink-soft leading-[1.62]">{f.a}</p>
              </Disclosure>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <div className="mt-14 plot-card px-8 py-8 flex items-center justify-between gap-6 flex-wrap max-w-[860px] max-sm:px-5">
        <div>
          <p className="font-sans font-bold text-[20px]">Which structure fits your situation?</p>
          <p className="font-serif italic text-[15.5px] text-slate mt-1">
            Seven questions narrow thirteen structures to a shortlist.
          </p>
        </div>
        <Link
          href="/fit-finder"
          className="font-sans text-[14px] font-medium tracking-[0.08em] uppercase px-6 py-3 rounded-[3px] bg-ink text-white-warm border-[1.5px] border-ink hover:bg-bronze hover:border-bronze transition-colors"
        >
          Run the Fit Finder →
        </Link>
      </div>

      <RelatedReading links={extraLinks(path)} heading="Related questions" />

      <DisclosureLine />
    </article>
  )
}
