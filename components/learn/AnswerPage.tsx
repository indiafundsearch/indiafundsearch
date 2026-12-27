import Link from 'next/link'
import { GuideToc, type TocSection } from '@/components/nri/GuideToc'
import type { Answer } from '@/lib/content/answers'
import { FIT_FINDER, SHEETS } from '@/lib/constants'
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'
import { TapTable } from '@/components/shared/TapTable'
import { BookCallBox } from '@/components/shared/BookCallBox'
import { JsonLd } from '@/components/shared/JsonLd'
import { AuthorByline } from '@/components/eeat/AuthorByline'
import { Sources } from '@/components/eeat/Sources'
import { RelatedReading } from '@/components/eeat/RelatedReading'
import { clusterSiblings, extraLinks } from '@/lib/content/crossLinks'
import { Disclosure } from '@/components/shared/Disclosure'
import { autoLink } from '@/lib/content/autoLink'
import { DisclosureLine } from '@/components/shared/DisclosureLine'

const slugify = (text: string) =>
  text.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)

/** Answer pages that offer a call, with the sentence shown beside the button. */
const BOOK_CALL_ON: Record<string, string> = {
  '/learn/hmrc-reporting-fund-status-india':
    'Hold an Indian fund from the UK and want to talk the reporting-status question through? Pick a slot with the desk.',
  '/gift-city/how-to-invest':
    'Want to talk through the route and the paperwork for your own case? Pick a slot with the desk.',
}

/** True only on the live site. Preview deployments and local builds are not. */
const IS_PRODUCTION = process.env.VERCEL_ENV === 'production'

/**
 * One question, one page. Deliberately not collapsible: these run about 600
 * words, and the whole point is that the answer is readable the moment the page
 * loads. The capsule under the H1 carries the answer on its own, before any
 * context, because that is the passage search and answer engines quote.
 */
export function AnswerPage({
  answer: fullAnswer,
  children,
  basePath = '/learn',
  hubLabel = `Sheet ${SHEETS.fundamentals.no} — Learn`,
  hubHref = '/learn',
  /** Market signal in the first 100 words (Appendix A, Task A.7). */
  marketNote,
}: {
  answer: Answer
  /** Optional extra block rendered after the sections, before the sources. */
  children?: React.ReactNode
  /** URL prefix for this cluster, e.g. "/us-tax". */
  basePath?: string
  hubLabel?: string
  hubHref?: string
  marketNote?: string
}) {
  // Sections awaiting a CA check show on previews only, never in production.
  const answer = IS_PRODUCTION
    ? { ...fullAnswer, sections: fullAnswer.sections.filter((sec) => !sec.pendingCaCheck) }
    : fullAnswer
  const path = `${basePath}/${answer.slug}`

  // Contextual links, first mention only, never in the capsule (rule 5).
  const flat = answer.sections.flatMap((s) => [...s.body, ...(s.points ?? [])])
  const linked = autoLink(flat, path)
  // Re-shape the flat, linked list back into sections by running offset.
  const offsets = answer.sections.reduce<number[]>(
    (acc, s, i) => [...acc, acc[i] + s.body.length + (s.points?.length ?? 0)],
    [0],
  )
  const sections = answer.sections.map((s, i) => ({
    ...s,
    body: linked.slice(offsets[i], offsets[i] + s.body.length),
    points: s.points ? linked.slice(offsets[i] + s.body.length, offsets[i + 1]) : undefined,
  }))

  const related = [...answer.related, ...extraLinks(path, answer.related)]
  const siblings = clusterSiblings(basePath, answer.slug, related)

  const toc: TocSection[] = [
    ...sections.map((s) => ({ id: slugify(s.h), label: s.h.replace(/<[^>]+>/g, '') })),
    ...(answer.faqs ? [{ id: 'common-questions', label: 'Common questions' }] : []),
  ]

  return (
    <article className="relative mx-auto max-w-[1180px] px-[22px] pt-13 pb-24 max-sm:pt-9">
      <JsonLd
        data={[
          articleJsonLd({ title: answer.question, description: answer.answer, path }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: hubLabel.replace(/^Sheet \d+ — /, ''), path: hubHref },
            { name: answer.question, path },
          ]),
          faqJsonLd(path, answer.faqs),
        ]}
      />

      <nav className="font-mono text-[12px] tracking-[0.1em] uppercase text-slate mb-8" aria-label="Breadcrumb">
        <Link href={hubHref} className="hover:text-ink">{hubLabel}</Link>
      </nav>

      <header className="max-w-[820px]">
        <h1 className="font-sans font-bold text-[clamp(28px,4.2vw,42px)] tracking-[-0.01em] leading-[1.1]">
          {answer.question}
        </h1>

        {/* The answer, before any context. No links inside it. */}
        <div className="mt-6 plot-card px-6 py-5 max-sm:px-5">
          <span className="corner corner-tl" /><span className="corner corner-tr" />
          <span className="corner corner-bl" /><span className="corner corner-br" />
          <span className="font-mono text-[12px] tracking-[0.18em] uppercase text-signal-ink font-semibold block mb-2">
            The short answer
          </span>
          <p className="font-sans text-[17.5px] leading-[1.5] text-ink">{answer.answer}</p>
        </div>

        {marketNote && (
          <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-bronze mt-4">
            {marketNote}
          </p>
        )}

        <AuthorByline
          className="mt-6"
          published={answer.published}
          reviewed={answer.reviewed}
          regulatoryAsAt={answer.regulatoryAsAt}
        />
      </header>

      {toc.length >= 3 && <GuideToc sections={toc} placement="margin" />}

      <div className="max-w-[820px] article-body mt-4">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 id={slugify(s.h)}>{s.h}</h2>
            {s.body.map((p) => (
              <p key={p.slice(0, 40)} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            {s.table && (
              <div className="my-5">
                <TapTable
                  head={s.table.head}
                  rows={s.table.rows.map((row, index) => ({ key: `${index}-${row[0]}`, cells: row }))}
                  minWidth="md:min-w-0"
                  openFirst
                  openAll={s.table.head.length <= 2}
                />
              </div>
            )}
            {s.points && (
              <ul className="pts">
                {s.points.map((pt) => (
                  <li key={pt.slice(0, 40)} dangerouslySetInnerHTML={{ __html: pt }} />
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {children}

      {answer.enquiryLabel && (
        <div className="max-w-[860px] mt-12 border border-line bg-white-warm px-6 py-5 max-sm:px-5 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="inline-block font-sans text-[14px] font-medium tracking-[0.08em] uppercase px-6 py-3.5 rounded-[3px] border-[1.5px] border-bronze bg-bronze text-white-warm hover:bg-ink hover:border-ink transition-colors"
          >
            {answer.enquiryLabel} →
          </Link>
        </div>
      )}

      {BOOK_CALL_ON[path] && (
        <BookCallBox placement="answer_page" text={BOOK_CALL_ON[path]} className="mt-12" />
      )}

      {answer.faqs && (
        <section className="max-w-[820px] mt-12">
          <h2 id="common-questions" className="font-sans font-bold text-[clamp(20px,2.4vw,25px)] tracking-[-0.01em] mb-4 scroll-mt-32">
            Common questions
          </h2>
          <div className="grid gap-3">
            {answer.faqs.map((f) => (
              <Disclosure
                key={f.q}
                title={
                  <h3 className="font-sans font-semibold text-[16.5px] leading-snug text-ink">
                    {f.q}
                  </h3>
                }
              >
                <p className="text-[16px] text-ink-soft leading-[1.6]">{f.a}</p>
              </Disclosure>
            ))}
          </div>
        </section>
      )}

      <Sources sources={answer.sources} />

      <RelatedReading links={related} heading="Next questions" />
      <RelatedReading links={siblings} heading="More in this section" />

      {/* One CTA */}
      <div className="mt-14 plot-card px-8 py-8 flex items-center justify-between gap-6 flex-wrap max-w-[860px] max-sm:px-5">
        <div>
          <p className="font-sans font-bold text-[20px]">Not sure this applies to you?</p>
          <p className="font-serif italic text-[15.5px] text-slate mt-1 max-w-[460px]">
            Seven questions, {FIT_FINDER.durationShort}. It will tell you which structures fit, including when
            the answer is none of them yet.
          </p>
        </div>
        <Link
          href="/fit-finder"
          className="font-sans text-[14px] font-medium tracking-[0.08em] uppercase px-6 py-3 rounded-[3px] bg-ink text-white-warm border-[1.5px] border-ink hover:bg-bronze hover:border-bronze transition-colors shrink-0"
        >
          Run the Fit Finder →
        </Link>
      </div>

      {answer.disclaimer && (
        <p className="font-serif italic text-[14.5px] text-slate mt-8 max-w-[62ch]">{answer.disclaimer}</p>
      )}

      <DisclosureLine />
    </article>
  )
}
