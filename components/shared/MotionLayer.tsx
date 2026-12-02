'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export type MotionVariant = 'quiet' | 'drawn' | 'guided'

/** Elements that reveal as they scroll into view in the "drawn" language. */
const REVEAL = 'main h2, main .plot-card, main .dim, main .eyebrow, main table, main [data-reveal]'

/**
 * Site-wide motion, chosen at build time while the owner picks a language:
 *   quiet  — hover and press feedback, smoother open/close. Nothing on scroll.
 *   drawn  — quiet, plus the drawing-set idea made literal: rules draw across,
 *            registration marks set in, headings wipe in as you reach them.
 *   guided — quiet, plus motion that helps you along: a reading-progress line,
 *            and a single nudge on the main call to action.
 *
 * Content is never hidden without JavaScript: the "waiting to reveal" styles
 * apply only once this component has marked the page ready, and everything
 * respects the reduced-motion setting already in globals.css.
 */
export function MotionLayer({ variant }: { variant: MotionVariant }) {
  const pathname = usePathname()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (variant !== 'drawn') return
    const root = document.documentElement
    root.classList.add('mv-ready')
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
    document.querySelectorAll(REVEAL).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [variant, pathname])

  useEffect(() => {
    if (variant !== 'guided') return
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 600 ? Math.min(1, window.scrollY / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [variant, pathname])

  if (variant !== 'guided') return null
  return (
    <div aria-hidden className="fixed left-0 right-0 top-0 z-[55] h-[3px] pointer-events-none">
      <div className="h-full bg-signal origin-left" style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}
