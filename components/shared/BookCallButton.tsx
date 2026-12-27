import { CONTACT } from '@/lib/constants'
import { TrackedContactLink } from '@/components/analytics/TrackedContactLink'

interface BookCallButtonProps {
  placement: 'contact_page' | 'fit_results' | 'uk_review' | 'uk_review_top' | 'next_step' | 'home' | 'answer_page'
  /** `outline` where the button sits beside another primary action. */
  variant?: 'solid' | 'outline'
  className?: string
}

const VARIANT = {
  solid: 'px-6 py-3.5 border-bronze bg-bronze text-white-warm hover:bg-ink hover:border-ink',
  outline: 'px-6 py-3 border-ink text-ink hover:bg-paper',
} as const

/**
 * "Book a 30-minute call". Opens the desk's booking page in a new tab and
 * records a `contact_click`. A click is interest, not a booked meeting.
 * Renders nothing while no booking link is configured.
 */
export function BookCallButton({ placement, variant = 'solid', className = '' }: BookCallButtonProps) {
  if (!CONTACT.bookingUrl) return null
  return (
    <TrackedContactLink
      channel="booking"
      placement={placement}
      href={CONTACT.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block font-sans text-[14px] font-medium tracking-[0.08em] uppercase rounded-[3px] border-[1.5px] transition-colors ${VARIANT[variant]} ${className}`}
    >
      Book a 30-minute call →
    </TrackedContactLink>
  )
}
