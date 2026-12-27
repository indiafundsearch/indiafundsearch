import { CONTACT } from '@/lib/constants'
import { BookCallButton } from '@/components/shared/BookCallButton'

interface BookCallBoxProps {
  placement: 'answer_page' | 'uk_review_top'
  /** One sentence saying what the call is for on this page. */
  text: string
  className?: string
}

/**
 * A one-line prompt with the "Book a 30-minute call" button. Used where a page
 * answers a question a reader may want to talk through. It states what the
 * call is; it promises no outcome. Renders nothing without a booking link.
 */
export function BookCallBox({ placement, text, className = '' }: BookCallBoxProps) {
  if (!CONTACT.bookingUrl) return null
  return (
    <div
      className={`max-w-[860px] border border-line bg-white-warm px-6 py-5 max-sm:px-5 flex flex-wrap items-center justify-between gap-4 ${className}`}
    >
      <p className="font-serif text-[17px] text-ink-soft max-w-[46ch]">{text}</p>
      <BookCallButton placement={placement} />
    </div>
  )
}
