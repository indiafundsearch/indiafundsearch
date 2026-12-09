/**
 * Site-wide configuration — IndiaFundSearch × Beyond.
 *
 * ⚠️ PLACEHOLDERS: the values marked TODO below must be replaced with real
 * details before production launch. Everything reads from this one file.
 */

export const SITE = {
  name: 'IndiaFundSearch',
  initiative: 'A Beyond Initiative',
  tagline: 'The Architecture of Alternatives',
  /**
   * Canonical production origin — hardcoded on purpose. This is the primary
   * domain (apex 301-redirects to www), so every canonical, og:url, og:image,
   * sitemap and robots URL must use it. It is NOT read from an env var: a wrong
   * NEXT_PUBLIC_SITE_URL (e.g. the *.vercel.app alias) previously leaked into
   * all SEO tags and split ranking signals. Change here if the domain ever moves.
   */
  url: 'https://www.indiafundsearch.com',
  /**
   * The operating company behind both brands. IndiaFundSearch and Beyond are
   * brands; this is the legal person a reader, or a regulator, needs named in
   * the privacy policy and the disclosures.
   *
   * SPELLING, for the record. The 2023 certificate of incorporation reads
   * "JSL WEALTH MANAGMENT PRIVATE LIMITED" — Managment, missing the second E.
   * The owner confirmed (2026-08-05) that the spelling was corrected in the
   * MCA records afterwards, so the site uses the corrected form. If anyone
   * later compares this against that original certificate and thinks it is a
   * typo on our side: it is not, it is the current registered name. The CIN
   * below identifies the entity unambiguously regardless of spelling.
   */
  legalEntity: 'JSL Wealth Management Private Limited',
  cin: 'U67110GJ2023PTC138431',
  registeredAddress: '136/137, Paradise Complex, Sayajigunj, Vadodara, Gujarat 390020, India',
  incorporated: '13 January 2023',
  /**
   * Two facts that were sitting only in the founder's LinkedIn headline and
   * nowhere on the site. For a reader deciding whether to hand over ₹50 lakh, a
   * 1992 lineage is the strongest trust signal the business owns, and being in
   * Gujarat is an asset rather than a footnote — GIFT City is in Gandhinagar.
   */
  lineage: 'Built on Jhaveri Securities Ltd, est. 1992',
  city: 'Vadodara',
  state: 'Gujarat',
  description:
    'Every SEBI-regulated alternative investment in India — PMS, AIF, SIF, REITs, private credit, GIFT City — explained the way a good advisor would across a table.',
} as const

export const CONTACT = {
  /** Desk WhatsApp (country code, no +) */
  whatsappNumber: '919898424577',
  whatsappMessage:
    "Hello team, I found IndiaFundSearch and I'm interested in GIFT City / global investing options. Could we set up a quick call?",
  /** Booking link — leave empty until a Calendly/Cal.com link exists; the
   *  "Book a conversation" CTAs hide themselves while this is blank. */
  /** WhatsApp opening line used on the UK tax pages. */
  whatsappMessageUk: "Hi, I'm UK-based and have a question about reporting funds.",
  calendlyUrl: '',
  /** Desk booking page (Google Calendar), supplied by the owner on 9 December
   *  2026. Used only by the "Book a 30-minute call" button on /contact and on
   *  the Fit Finder results. Kept apart from calendlyUrl so the footer and
   *  lead-email booking links stay off until the owner asks for them. */
  bookingUrl: 'https://calendar.app.google/udNjD2zzNfaSGLpF8',
  /** Desk email — also receives instant new-lead notifications. */
  email: 'hello@jslwealth.in',
} as const

export const whatsappHref = (message: string = CONTACT.whatsappMessage) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`

/** The WhatsApp opening line that suits the page the visitor is on. */
export const whatsappMessageFor = (pathname: string): string =>
  pathname.startsWith('/uk-tax') || pathname === '/nri/uk'
    ? CONTACT.whatsappMessageUk
    : CONTACT.whatsappMessage

export const DISCLOSURE = {
  /**
   * The one line that appears on every page. The full text lives at
   * /disclosures — repeating ~60 words of legalese at the foot of all eleven
   * pages made the loudest element on each page a compliance block, which is
   * the opposite of the tone this site is going for. One quiet line plus a
   * link keeps the position visible without shouting it.
   */
  short: 'Education, not advice. We may earn referral fees when you invest through us.',
  /** Footer, every page. Added December 2026 on the owner's instruction. */
  regulatory:
    'Beyond is a distributor, not a SEBI-registered investment adviser. Investments are subject to market risks. No returns are assured.',
  commission:
    'Beyond may earn distribution or referral fees from product providers when you invest through us. This is disclosed before any transaction. Our education content is written independently of these arrangements.',
  education:
    'Content on this site is for education only and is not investment advice or an offer to sell any product. Past performance does not guarantee future results. Please consult your Chartered Accountant and read all scheme documents before investing.',
  tax: 'Tax rates summarised as of FY 2026–27. Actual liability depends on residency, treaty position and income mix — always confirm with your Chartered Accountant.',
} as const

export const GATE = {
  // 20s OTP lead popup — live (Resend configured in production). Set to false
  // to switch it off entirely without removing any gate code.
  enabled: true,
  /** seconds of visible on-page time before the popup appears */
  delaySeconds: 20,
  /**
   * The popup fires ONLY on these high-intent path prefixes (the GIFT City
   * section). All education (home, /learn, /tax, /fit-finder, /contact) stays
   * open so cold traffic and shared links are friction-free.
   */
  gatedPaths: ['/gift-city'] as string[],
  /**
   * Never popped — /studio (CMS), and the two fund shelves which already have
   * their own eligibility interstitial (no double-gating).
   */
  exemptPaths: ['/studio', '/gift-city/inbound', '/gift-city/outbound'] as string[],
  /** days a verified visitor stays ungated on this device */
  verifiedDays: 90,
} as const

/**
 * Fit Finder facts, stated once. The homepage said "3 minutes" while the tool
 * itself said "90 seconds" — two different promises for the same thing. Seven
 * questions that auto-advance on selection is about ninety seconds, so that is
 * the number everywhere.
 */
export const FIT_FINDER = {
  questions: 7,
  /** sentence-case, for prose */
  duration: 'about 90 seconds',
  /** for the mono micro-copy line */
  durationShort: '90 seconds',
} as const

export const NAV_LINKS = [
  { href: '/', label: 'The Spectrum', no: '01' },
  { href: '/learn', label: 'Learn', no: '02' },
  { href: '/fit-finder', label: 'Fit Finder', no: '03' },
  { href: '/tax', label: 'Taxation', no: '04' },
  {
    href: '/nri',
    label: 'NRI & GIFT City',
    no: '05',
    highlight: true,
    // Two sections share sheet 05. The parent links to the country guides;
    // both are one click away in the menu.
    children: [
      { href: '/nri', label: 'NRI country guides', note: 'Tax and access, by where you live' },
      { href: '/gift-city', label: 'GIFT City', note: 'The fund shelf, inbound and outbound' },
    ],
  },
  { href: '/contact', label: 'Talk to Us', no: '06' },
] as const

/**
 * Drawing-set sheet numbers — the SINGLE source of truth (P2-13). Every
 * "Sheet NN — …" eyebrow imports its number from here, so the sequence can
 * never drift (previously the homepage's Fit-Finder block said Sheet 03 while
 * /fit-finder said Sheet 04).
 */
export const SHEETS = {
  spectrum: { no: '01', title: 'Site Plan' },
  // Learn is one sheet (02); "First Principles" and "The Materials" are its two
  // sections — so the sheet numbers line up 1:1 with the six nav tabs.
  fundamentals: { no: '02', title: 'First Principles' },
  materials: { no: '02', title: 'Material Specifications' },
  fitFinder: { no: '03', title: 'Load Calculation' },
  tax: { no: '04', title: 'Compliance Schedule' },
  giftCity: { no: '05', title: 'GIFT City' },
  // The NRI corridor guides share sheet 05 with GIFT City — same audience,
  // same tab — exactly as "First Principles" and "The Materials" both sit on
  // 02. This keeps the six nav tabs and six sheet numbers aligned 1:1.
  nri: { no: '05', title: 'Corridors' },
  contact: { no: '06', title: 'Site Office' },
} as const

/**
 * Curation currency for both GIFT shelves (P2-20) — one field drives both so
 * they can't disagree. Keep `curatedAsOf` current when the desk reviews them.
 */
export const GIFT_SHELF = {
  // Bump monthly when the desk reviews the shelves (keeps "Reviewed monthly" honest).
  curatedAsOf: 'August 2026',
  reviewCadence: 'Reviewed monthly',
} as const
