import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Newsreader, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import { LeadGate } from '@/components/gate/LeadGate'
import { NextStep } from '@/components/layout/NextStep'
import { MobileActionBar } from '@/components/layout/MobileActionBar'
import { MotionLayer, type MotionVariant } from '@/components/shared/MotionLayer'

/** Motion language under trial. Unset means the site behaves as it does today. */
const RAW_MOTION = process.env.NEXT_PUBLIC_MOTION_VARIANT
const MOTION: MotionVariant | null =
  RAW_MOTION === 'quiet' || RAW_MOTION === 'drawn' || RAW_MOTION === 'guided' ? RAW_MOTION : null
import { JsonLd } from '@/components/shared/JsonLd'
import { organizationJsonLd, personJsonLd } from '@/lib/seo'
import { SITE } from '@/lib/constants'

const grotesk = Space_Grotesk({
  variable: '--font-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
})

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  weight: ['400', '500', '600'],
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'IndiaFundSearch: Indian Alternative Investments Mapped',
    // No brand suffix. On a zero-authority domain the brand buys nothing and
    // eats ~18 characters of Google's pixel budget, which was truncating 42 of
    // 49 titles. The four pages that should carry the brand (home, contact,
    // privacy, disclosures) write it into their own title string.
    template: '%s',
  },
  description: SITE.description,
  applicationName: SITE.name,
  // Per-route keyword targeting lives in each page's title/description/H1
  // (the real ranking signals) — the ignored meta-keywords tag is removed (P3-30).
  authors: [{ name: 'Yash Jhaveri', url: `${SITE.url}/about` }],
  openGraph: {
    title: 'IndiaFundSearch — The Architecture of Alternatives',
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        // Static, not the /og edge route: a cold edge render was failing to
        // produce a WhatsApp preview on first paste (Phase 7, Task 7.1).
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'IndiaFundSearch — The Architecture of Alternatives',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IndiaFundSearch — The Architecture of Alternatives',
    description: SITE.description,
    images: ['/og-default.png'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#f5f4ee',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      data-motion={MOTION ?? undefined}
      lang="en"
      className={`${grotesk.variable} ${newsreader.variable} ${plexMono.variable} h-full`}
    >
      <head>
        <JsonLd data={[organizationJsonLd(), personJsonLd()]} />
      </head>
      <body className="min-h-full flex flex-col">
        <VercelAnalytics />
        <GoogleAnalytics />
        <LeadGate />
        <Header />
        <main className="flex-1">{children}</main>
        <NextStep />
        <Footer />
        <MobileActionBar />
        {MOTION && <MotionLayer variant={MOTION} />}
      </body>
    </html>
  )
}
