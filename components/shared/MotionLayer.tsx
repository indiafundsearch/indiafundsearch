'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Site-wide motion. The owner chose a mix (December 2026):
 *
 *   everywhere        quiet feedback on hover, press and opening an answer.
 *                     That part is pure CSS, keyed off html[data-motion].
 *   homepage and hubs the drawing set draws itself as you scroll: headings
 *                     wipe in, cards rise, corner marks set in, rules draw.
 *   long guides       nothing moves while you read, apart from a thin line at
 *                     the top showing how far through the page you are.
 *
 * Deliberately left out: any shimmer or nudge on call-to-action buttons.
 *
 * Content is never hidden without JavaScript. The "waiting to reveal" styles
 * apply only once this component has marked the page ready, anything already
 * on screen at that moment is left alone, and everything respects the
 * reduced-motion setting in globals.css.
 */

/** Short pages where a visitor forms an impression, not where they read at length. */
const HUBS = ['/', '/learn', '/nri', '/gift-city', '/tax', '/us-tax', '/uk-tax', '/about']

/** Pages with their own flow, where a progress line would be noise. */
const NO_PROGRESS = ['/fit-finder', '/contact', '/privacy', '/disclosures', '/studio']

const REVEAL = 'main h2, main .plot-card, main .dim, main .eyebrow, main table'

export function MotionLayer() {
  const pathname = usePathname()
  const isHub = HUBS.includes(pathname)
  const wantsProgress = !isHub && !NO_PROGRESS.some((p) => pathname.startsWith(p))
  const [progress, setProgress] = useState(0)

  // Hubs: reveal on scroll.
  useEffect(() => {
    if (!isHub) return
    const root = document.documentElement
    const targets = Array.from(document.querySelectorAll(REVEAL))
    // Two kinds of element are never animated and never hidden: whatever is
    // already on screen at load (no flicker), and anything inside a fold-out
    // answer, which is not on screen until opened and would otherwise sit
    // invisible waiting for a scroll that never comes.
    for (const el of targets) {
      if (el.closest('details') || el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('mv-in', 'mv-static')
      }
    }
    root.classList.add('mv-drawn', 'mv-ready')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('mv-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    for (const el of targets) if (!el.classList.contains('mv-in')) observer.observe(el)
    return () => {
      observer.disconnect()
      root.classList.remove('mv-drawn', 'mv-ready')
    }
  }, [isHub, pathname])

  // Long guides: reading progress.
  useEffect(() => {
    if (!wantsProgress) return
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      // Only on pages long enough for it to mean something.
      setProgress(max > window.innerHeight * 2 ? Math.min(1, window.scrollY / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [wantsProgress, pathname])

  if (!wantsProgress) return null
  return (
    <div aria-hidden className="fixed left-0 right-0 top-0 z-[55] h-[3px] pointer-events-none">
      <div className="h-full bg-signal origin-left" style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}
