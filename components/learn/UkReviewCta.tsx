import Link from 'next/link'
import { DISCLOSURE, whatsappHref } from '@/lib/constants'
import { TrackedContactLink } from '@/components/analytics/TrackedContactLink'

/**
 * Call to action for the HMRC reporting-funds list, the page that takes most
 * of the site's search visits. Its readers are UK residents checking a fund
 * list, so the offer is specific to that: go through their own share classes
 * with the desk.
 *
 * DRAFT COPY, awaiting the owner's sign-off. It states what the call is and
 * is not; it promises no outcome, names no product and quotes no rate.
 */
export function UkReviewCta() {
  return (
    <section className="max-w-[860px] mt-12" aria-label="Book a UK NRI portfolio review">
      <div className="plot-card px-8 py-8 max-sm:px-5">
        <span className="corner corner-tl" /><span className="corner corner-tr" />
        <span className="corner corner-bl" /><span className="corner corner-br" />
        <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-bronze mb-2">
          For UK residents holding Indian funds
        </p>
        <h2 className="font-sans font-bold text-[clamp(20px,2.4vw,25px)] tracking-[-0.01em] leading-[1.2]">
          Book a UK NRI portfolio review
        </h2>
        <p className="text-[16.5px] text-ink-soft leading-[1.62] mt-3">
          Tell us which share classes you hold. On a call, the desk goes through each one with you
          against HMRC&rsquo;s current list: whether it is on the list, from what date, and what that
          means for the questions to take to your UK tax adviser.
        </p>
        <div className="flex gap-3 flex-wrap mt-5">
          <TrackedContactLink
            channel="whatsapp"
            placement="uk_review"
            href={whatsappHref(
              "Hello team, I'm a UK-resident NRI and I'd like to book a review of my Indian fund holdings against HMRC's reporting funds list.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[14px] font-medium tracking-[0.08em] uppercase px-6 py-3 rounded-[3px] bg-ink text-white-warm border-[1.5px] border-ink hover:bg-bronze hover:border-bronze transition-colors"
          >
            Book a review on WhatsApp →
          </TrackedContactLink>
          <Link
            href="/nri/uk#who-accepts"
            className="font-sans text-[14px] font-medium tracking-[0.08em] uppercase px-6 py-3 rounded-[3px] border-[1.5px] border-ink text-ink hover:bg-paper transition-colors"
          >
            Which houses accept UK investors
          </Link>
        </div>
        <p className="font-serif italic text-[14.5px] text-slate mt-4">
          {DISCLOSURE.short} We are a distributor, not a SEBI-registered investment adviser, and
          this is not UK tax advice.{' '}
          <Link href="/disclosures" className="text-bronze border-b border-bronze-soft">
            Full disclosures
          </Link>
        </p>
      </div>
    </section>
  )
}
