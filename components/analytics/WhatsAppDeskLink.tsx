'use client'

import { usePathname } from 'next/navigation'
import { whatsappHref, whatsappMessageFor } from '@/lib/constants'
import { TrackedContactLink } from '@/components/analytics/TrackedContactLink'

/** WhatsApp link whose opening line suits the page the visitor is on. */
export function WhatsAppDeskLink({
  placement,
  className,
  children,
}: {
  placement: 'footer'
  className?: string
  children: React.ReactNode
}) {
  const pathname = usePathname()
  return (
    <TrackedContactLink
      channel="whatsapp"
      placement={placement}
      href={whatsappHref(whatsappMessageFor(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </TrackedContactLink>
  )
}
