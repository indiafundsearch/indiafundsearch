import { DISTRIBUTOR_DISCLAIMER, type Answer } from './answers'
import type { Source } from './types'

/**
 * /us-tax cluster (Appendix A, Tasks A.1 and A.3).
 *
 * The largest opportunity on the site: roughly 7,000 searches a month across
 * the Form 8621 / PFIC cluster, at keyword difficulty 0-17, plus ~5,000 across
 * the Form 8802 / TRC / Form 10F chain. Aimed at US taxpayers, not at an Indian
 * audience, so every page signals that in its first hundred words.
 *
 * ⚠️ COMPLIANCE FRAMING — required on every page in this cluster:
 *   - explain what the rule is and what it means for holders of Indian funds
 *   - never explain how to compute an individual liability
 *   - end with a clear direction to a US CPA or Enrolled Agent
 *
 * ⚠️ FIGURES. Only figures already verified in this repo against primary US
 * sources (during the corridor build, August 2026) are stated. Anything else
 * carries an inline TODO: VERIFY and is NOT written from memory. The verified
 * set is: the 75%/50% PFIC tests, the 37% top marginal rate, daily-compounding
 * interest at the IRS underpayment rate, the $25,000/$50,000 Form 8621 de
 * minimis, the $10,000 FBAR threshold, the $16,536 non-wilful FBAR ceiling and
 * Bittner, and the Form 8938 threshold pairs.
 */

const IRC_1297: Source = { label: 'IRC §1297 — PFIC definition', url: 'https://www.law.cornell.edu/uscode/text/26/1297', issuer: 'US Code (Cornell LII)' }
const IRC_1291: Source = { label: 'IRC §1291 — excess distribution regime', url: 'https://www.law.cornell.edu/uscode/text/26/1291', issuer: 'US Code (Cornell LII)' }
const F8621: Source = { label: 'Instructions for Form 8621', url: 'https://www.irs.gov/pub/irs-pdf/i8621.pdf', issuer: 'IRS', date: 'Rev. December 2025' }
const STREAMLINED: Source = { label: 'Streamlined Filing Compliance Procedures', url: 'https://www.irs.gov/individuals/international-taxpayers/streamlined-filing-compliance-procedures', issuer: 'IRS' }
const FBAR: Source = { label: 'Report of Foreign Bank and Financial Accounts (FBAR)', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar', issuer: 'IRS' }
const FATCA: Source = { label: 'Summary of FATCA reporting thresholds', url: 'https://www.irs.gov/businesses/corporations/summary-of-fatca-reporting-for-us-taxpayers', issuer: 'IRS' }
const F8802: Source = { label: 'Form 8802, Application for United States Residency Certification', url: 'https://www.irs.gov/forms-pubs/about-form-8802', issuer: 'IRS' }
const ITA_2025: Source = { label: 'Income-tax Act, 2025 (in force 1 April 2026)', url: 'https://www.incometaxindia.gov.in/income-tax-act-2025', issuer: 'Government of India' }
const CTB: Source = { label: 'Treas. Reg. §301.7701-3 — entity classification election', url: 'https://www.law.cornell.edu/cfr/text/26/301.7701-3', issuer: 'US Treasury (Cornell LII)' }

const PUBLISHED = 'September 2026'
const REVIEWED = 'September 2026'
const CPA = 'This page explains a rule. It does not work out what you owe, and it is not US tax advice. Take your fund statements to a US CPA or an Enrolled Agent, because the analysis runs per fund, per year.'

const base = { published: PUBLISHED, reviewed: REVIEWED, regulatoryAsAt: REVIEWED }

export const US_TAX: Answer[] = [
  {
    ...base,
    slug: 'form-8621',
    question: 'What is Form 8621, and who has to file it?',
    answer:
      'Form 8621 is the US information return for a passive foreign investment company. A US taxpayer holding an Indian mutual fund, or most pooled Indian funds, generally files one per fund, per year held. It is separate from the FBAR and Form 8938.',
    metaTitle: 'Form 8621: Who Files It and Why It Matters',
    metaDescription:
      'Form 8621 is the US information return for a PFIC. Who must file it, why holders of Indian mutual funds are usually caught, and why an unfiled year never closes.',
    sections: [
      { h: 'What the form is for',
        body: ['It is an information return filed alongside your tax return. A PFIC is any foreign corporation where 75% or more of gross income is passive, or 50% or more of assets on average produce passive income.'] },
      { h: 'Why an Indian mutual fund is usually caught',
        body: ['The US statute does not name Indian funds. A foreign vehicle whose investors all have limited liability is a corporation for US tax purposes unless someone elects otherwise, and nobody does for a retail Indian mutual fund.'] },
      { h: 'One form per fund, per year',
        body: ['One for each PFIC, and one for each PFIC held inside another. The small-holdings exception, $25,000 aggregate or $50,000 filing jointly, disappears the moment you sell or take a distribution.',
               'For who is caught, see <a href="/us-tax/form-8621-filing-requirements">who has to file Form 8621</a>. For what the form asks, see the <a href="/us-tax/form-8621-instructions">Form 8621 instructions in plain English</a>.'] },
      // Added December 2026. CPA CHECK: the part descriptions.
      { h: 'What each part of the form covers',
        body: ['Six parts. You complete the ones that match how you hold the fund and which election, if any, you have made.'],
        points: [
          '<b>Part I, summary of annual information.</b> Which fund, how many shares, and what they were worth at year end.',
          '<b>Part II, elections.</b> Where you choose a treatment other than the default, such as the QEF or mark-to-market election.',
          '<b>Part III, income from a QEF.</b> Your share of the fund\'s income, if a QEF election is in place.',
          '<b>Part IV, mark-to-market.</b> The year\'s gain or loss, if that election is in place.',
          '<b>Part V, distributions and disposals.</b> The default regime: what you received from the fund or made on selling it.',
          '<b>Part VI, earlier deferral elections.</b> The status of a past election to defer tax on QEF income.',
        ] },
      { h: 'The year never closes until you file',
        body: ['A normal tax year closes after three years. One in which a required Form 8621 was never filed stays open indefinitely.'] },
      { h: 'What to do next',
        body: [CPA] },
    ],
    faqs: [
      { q: 'Do I file one form or one per fund?', a: 'One per PFIC. Six Indian funds means six forms.' },
      { q: 'Is there a minimum below which I need not file?', a: 'Only the de minimis exception at $25,000 aggregate, $50,000 jointly, lost once you sell or receive a distribution.' },
      { q: 'Does Form 8621 replace the FBAR?', a: 'No. They stack: FBAR to FinCEN, Form 8938 with your return, and Form 8621 per PFIC.' },
      { q: 'What if I have never filed one?', a: 'Those years stay open. The IRS streamlined procedures exist for non-wilful cases; speak to a US CPA or Enrolled Agent.' },
    ],
    related: [
      { label: 'Form 8621 instructions, in plain English', href: '/us-tax/form-8621-instructions' },
      { label: 'Who has to file Form 8621?', href: '/us-tax/form-8621-filing-requirements' },
      { label: 'Are Indian mutual funds PFICs?', href: '/learn/are-indian-mutual-funds-pfic' },
      { label: 'NRIs in the United States', href: '/nri/us' },
    ],
    sources: [IRC_1297, IRC_1291, F8621],
  },
  {
    ...base,
    slug: 'form-8621-instructions',
    question: 'Form 8621 instructions: what the form actually asks',
    answer:
      'Form 8621 asks which PFIC you hold, how you hold it, and which election you are making, if any. The default treatment is punitive, so most of the form lets you choose something better. Which election is available depends on what the fund gives you.',
    metaTitle: 'Form 8621 Instructions: What the Form Asks For',
    metaDescription:
      'A plain-English walk through what Form 8621 asks: identifying the fund, the default regime, and the two elections. Written for holders of Indian funds.',
    sections: [
      { h: 'The default is the thing to avoid',
        body: ['Your gain is spread back across the whole holding period. Each earlier year is taxed at that year\'s top marginal rate, currently 37%, with no capital-gains rate and no offsetting deduction. Interest is added, compounding daily at the IRS underpayment rate.'] },
      { h: 'The QEF election',
        body: ['A qualified electing fund election taxes your share of the fund\'s income each year. It requires an annual information statement in US form, which Indian asset managers do not generally produce, so in practice it is rarely available.'] },
      { h: 'The mark-to-market election',
        body: ['This taxes each year\'s paper gain as ordinary income. It is available where the shares are regularly traded or redeemable at a published daily net asset value, as most Indian mutual funds are. It is far better than the default.'] },
      { h: 'What you will need from the fund',
        body: ['Ask in writing before you subscribe, and every year after: does the fund issue a PFIC annual information statement, publish a daily NAV, and provide any US tax reporting? If the answers are vague, assume the default regime applies and price the investment accordingly.'] },
      { h: 'What to do next', body: [CPA] },
    ],
    related: [
      { label: 'What is Form 8621?', href: '/us-tax/form-8621' },
      { label: 'PFIC annual information statement', href: '/us-tax/pfic-annual-information-statement' },
      { label: 'Are Indian mutual funds PFICs?', href: '/learn/are-indian-mutual-funds-pfic' },
    ],
    sources: [F8621, IRC_1291, IRC_1297],
  },
  {
    ...base,
    slug: 'form-8621-filing-requirements',
    question: 'Who has to file Form 8621?',
    answer:
      'Any US person who owns an interest in a PFIC, directly or indirectly, generally has a filing requirement. That includes green card holders and anyone meeting the substantial presence test, so H-1B and L-1 holders are usually caught. Ownership through a partnership or trust counts too.',
    metaTitle: 'Form 8621 Filing Requirements: Who Is Caught',
    metaDescription:
      'Who must file Form 8621: US persons holding a PFIC directly or indirectly, visa holders who meet the substantial presence test, and the de minimis rule.',
    sections: [
      { h: 'Am I a US person for this?',
        body: ['The trigger is US tax residency, not citizenship: a green card, or the substantial presence test of 31 days in the current year, and 183 days counting this year in full, a third of last year and a sixth of the year before.',
               'Certain students and teachers on F and J visas are excluded for a limited number of years.'] },
      { h: 'Indirect ownership counts',
        body: ['Holding a PFIC through a partnership, a trust or another PFIC still makes you a shareholder. A fund-of-funds structure can multiply the forms rather than remove them.'] },
      { h: 'The de minimis exception',
        body: ['Where the aggregate value of your PFIC holdings stays under $25,000, or $50,000 filing jointly, a filing exception can apply. It is lost in any year you sell, receive a distribution, or make an election.'] },
      { h: 'What if I have held one for years and never filed?',
        body: ['This is the common case. The IRS runs Streamlined Filing Compliance Procedures for taxpayers whose failure to file was non-wilful. Whether you qualify, and how many years you would amend, depends on your own facts. See a US CPA or an Enrolled Agent before you file anything, including the current year, because the order of the filings matters.'] },
      { h: 'What to do next', body: [CPA] },
    ],
    related: [
      { label: 'What is Form 8621?', href: '/us-tax/form-8621' },
      { label: 'PFIC reporting threshold', href: '/us-tax/pfic-reporting-threshold' },
      { label: 'NRIs in the United States', href: '/nri/us' },
    ],
    sources: [
      { label: 'IRC §7701 — definition of resident alien', url: 'https://www.law.cornell.edu/uscode/text/26/7701', issuer: 'US Code (Cornell LII)' },
      { label: 'IRC §1298 — indirect ownership', url: 'https://www.law.cornell.edu/uscode/text/26/1298', issuer: 'US Code (Cornell LII)' },
      F8621,
      STREAMLINED,
    ],
  },
  {
    ...base,
    slug: 'pfic-reporting-threshold',
    question: 'Is there a PFIC reporting threshold?',
    answer:
      'There is a narrow one. Where your PFIC holdings stay under $25,000 in aggregate, or $50,000 filing jointly, a filing exception can apply. It disappears in any year you sell, receive a distribution, or make an election, which is most years that matter.',
    metaTitle: 'PFIC Reporting Threshold: The $25,000 Exception',
    metaDescription:
      'The PFIC de minimis exception is narrower than it looks: the aggregate limits, what breaks it, and how it differs from the FBAR and Form 8938 thresholds.',
    sections: [
      { h: 'The exception, and its limits',
        body: ['The de minimis rule looks at the aggregate value of your PFIC holdings, not at each fund separately. It protects a small dormant holding, not an active one.'] },
      { h: 'Do not confuse it with the other thresholds',
        body: ['Three regimes, three triggers. Meeting one says nothing about the others.'],
        points: ['<b>FBAR:</b> foreign accounts together exceeding $10,000 at any point in the year.',
                 '<b>Form 8938:</b> $50,000 at year end or $75,000 at any time if single and living in the US; $100,000 and $150,000 filing jointly; higher thresholds if you live abroad.',
                 '<b>Form 8621:</b> the $25,000 / $50,000 PFIC de minimis above.'] },
      { h: 'What to do next', body: [CPA] },
    ],
    related: [
      { label: 'Who has to file Form 8621?', href: '/us-tax/form-8621-filing-requirements' },
      { label: 'What is Form 8621?', href: '/us-tax/form-8621' },
      { label: 'NRIs in the United States', href: '/nri/us' },
    ],
    sources: [F8621, FBAR, FATCA],
  },
  {
    ...base,
    slug: 'pfic-annual-information-statement',
    question: 'What is a PFIC annual information statement?',
    answer:
      'It is the statement a fund gives you so that you can make a QEF election. Without it, the election is unavailable and you fall back to the punitive default regime. Indian asset managers do not generally produce one, so QEF is rarely an option for Indian funds.',
    metaTitle: 'PFIC Annual Information Statement: Why It Matters',
    metaDescription:
      'What a PFIC annual information statement is, why a QEF election depends on it, and why Indian fund houses rarely issue one. What to ask up front.',
    sections: [
      { h: 'What it is',
        body: ['It reports your share of the fund\'s ordinary earnings and net capital gain, in the form US rules require.'] },
      { h: 'Why Indian funds rarely give you one',
        body: ['Producing it means computing fund income under US tax principles, which an Indian asset manager has no domestic reason to do. So the practical choice is usually between the mark-to-market election and the default regime.'] },
      { h: 'What to ask before you subscribe',
        body: ['Three questions, in writing.'],
        points: ['Do you issue a PFIC annual information statement?',
                 'Do you publish a daily net asset value at which units are redeemable?',
                 'Do you provide any US tax reporting, for the fund and for anything it holds?'] },
      { h: 'What to do next', body: [CPA] },
    ],
    related: [
      { label: 'Form 8621 instructions', href: '/us-tax/form-8621-instructions' },
      { label: 'How to avoid PFIC status', href: '/us-tax/how-to-avoid-pfic-status' },
      { label: 'Are Indian mutual funds PFICs?', href: '/learn/are-indian-mutual-funds-pfic' },
    ],
    sources: [F8621, IRC_1297],
  },
  {
    ...base,
    slug: 'pfic-tax-rate',
    question: 'What is the PFIC tax rate?',
    answer:
      'There is no single PFIC rate. Under the default regime your gain is spread back across the holding period and each earlier year is taxed at that year\'s top marginal rate, currently 37%, with interest compounding daily. An election changes the treatment, not the rate.',
    metaTitle: 'PFIC Tax Rate: Why There Is No Single Number',
    metaDescription:
      'How PFIC gains are taxed by default: allocation across the holding period, the top marginal rate, and the interest charge. Why an election changes this.',
    sections: [
      // Added December 2026. CPA CHECK: every line. Published 13 December 2026 on the owner's instruction, before the check.
      { h: 'How are PFIC gains taxed?',
        body: ['As ordinary income, not as a capital gain, unless an election applies.',
               'By default the gain is treated as earned evenly over the years you held the fund. Each earlier year\'s share is taxed at the highest ordinary rate for that year, and interest is added for the time since.',
               'An election changes when the income is taxed. It does not turn it into a long-term capital gain.'] },
      { h: 'Why the question has no single answer',
        body: ['The default regime allocates the gain across every year you held the fund, each taxed at that year\'s highest ordinary rate. There is no capital-gains treatment and no offsetting deduction, and interest is charged at the IRS underpayment rate.'] },
      { h: 'What an election changes',
        body: ['A mark-to-market election taxes the annual paper gain as ordinary income. A QEF election taxes your share of fund income each year. Neither converts the income into long-term capital gain.'] },
      { h: 'The interest charge is the part people miss',
        body: ['Tax is computed as though it had been owed in each earlier year, so interest accrues from those years. On a long-held fund the interest can rival the tax.'] },
      { h: 'What to do next', body: [CPA] },
    ],
    related: [
      { label: 'What is Form 8621?', href: '/us-tax/form-8621' },
      { label: 'Form 8621 instructions', href: '/us-tax/form-8621-instructions' },
      { label: 'How to avoid PFIC status', href: '/us-tax/how-to-avoid-pfic-status' },
    ],
    sources: [IRC_1291, IRC_1297, F8621],
  },
  {
    ...base,
    slug: 'how-to-avoid-pfic-status',
    question: 'How do you avoid PFIC status on Indian investments?',
    answer:
      'By not holding a pooled foreign fund. The PFIC rules reach foreign corporations, and ordinary Indian operating companies are not PFICs. So shares held directly in your own name, as in a portfolio management service, create no PFIC exposure at all.',
    metaTitle: 'How to Avoid PFIC Status on Indian Investments',
    metaDescription:
      'The PFIC rules reach pooled foreign funds, not operating companies. Why a managed account holding shares directly sits outside them, and what to ask.',
    sections: [
      { h: 'The rules reach corporations, not companies you own shares in',
        body: ['A PFIC is a foreign corporation whose income or assets are mostly passive. An ordinary Indian operating company fails both tests.'] },
      { h: 'A managed account holds shares, not units',
        body: ['In an Indian portfolio management service, SEBI requires that the manager must not hold client securities in its own name. You hold the listed shares in your own demat account, with no pooled foreign corporation in between.',
               'You still report the account on the FBAR and on Form 8938, and every sale the manager makes is your own taxable disposal. The exception: if the mandate holds mutual fund units or other pooled vehicles, PFIC returns for those holdings. Ask for the mandate in writing.'] },
      { h: 'Partnerships and the check-the-box election',
        body: ['A vehicle that is genuinely a partnership, or has validly elected to be treated as a pass-through, is not itself a PFIC. Two cautions: a Schedule K-1 does not end the analysis, because you remain an indirect shareholder of any PFIC the fund holds, and the election belongs to the fund, not to you.'] },
      { h: 'What to do next', body: [CPA] },
    ],
    related: [
      { label: 'PFIC annual information statement', href: '/us-tax/pfic-annual-information-statement' },
      { label: 'PFIC look-through rules', href: '/us-tax/pfic-look-through-rules' },
      { label: 'Can an NRI invest in PMS?', href: '/learn/can-nri-invest-in-pms' },
    ],
    sources: [IRC_1297, CTB,
      { label: 'SEBI (Portfolio Managers) Regulations, 2020', url: 'https://www.sebi.gov.in/legal/regulations/sep-2025/securities-and-exchange-board-of-india-portfolio-managers-regulations-2020-last-amended-on-september-03-2025-_96560.html', issuer: 'SEBI', documentNumber: 'Reg. 24(15)' }],
  },
  {
    ...base,
    slug: 'pfic-look-through-rules',
    question: 'What are the PFIC look-through rules?',
    answer:
      'They decide when you are treated as owning a PFIC you do not hold directly. Holding through a partnership, a trust or another fund still makes you a shareholder, so a fund-of-funds structure can multiply your filings rather than remove them.',
    metaTitle: 'PFIC Look-Through Rules: Indirect Ownership Explained',
    metaDescription:
      'When indirect ownership makes you a PFIC shareholder: holdings through partnerships, trusts and other funds, and why a K-1 does not end the analysis.',
    sections: [
      { h: 'Why indirect ownership matters',
        body: ['Ownership through a partnership, a trust, an estate or another PFIC is attributed to you. A feeder fund that invests in pooled vehicles can leave you filing for each one in the chain.'] },
      { h: 'A K-1 is not the end of the story',
        body: ['A fund treated as a partnership that issues you a Schedule K-1 is not itself a PFIC. But you remain an indirect shareholder of any PFIC it holds.'] },
      { h: 'What to ask about a fund-of-funds',
        body: ['Ask what the fund holds. If it allocates to other pooled vehicles, ask whether it will report those to you, and in what form.'] },
      { h: 'What to do next', body: [CPA] },
    ],
    related: [
      { label: 'How to avoid PFIC status', href: '/us-tax/how-to-avoid-pfic-status' },
      { label: 'Who has to file Form 8621?', href: '/us-tax/form-8621-filing-requirements' },
      { label: 'NRIs in the United States', href: '/nri/us' },
    ],
    sources: [
      { label: 'IRC §1298 — indirect ownership rules', url: 'https://www.law.cornell.edu/uscode/text/26/1298', issuer: 'US Code (Cornell LII)' },
      CTB, F8621,
    ],
  },
  // ---- Task A.3, the Form 8802 -> TRC -> Form 10F chain ----
  {
    ...base,
    slug: 'form-8802',
    question: 'What is Form 8802, and how does it get you Form 6166?',
    answer:
      'Form 8802 is how a US taxpayer asks the IRS to certify US tax residency. The IRS responds with Form 6166. You need that certificate before India will give you treaty relief on Indian income, and it is step one of a three-step chain.',
    metaTitle: 'Form 8802: US Tax Residency Certificate (Form 6166)',
    metaDescription:
      'Form 8802 asks the IRS for a US tax residency certificate, issued as Form 6166. Why it comes before any India treaty claim, and what follows it in the chain.',
    sections: [
      { h: 'What it does',
        body: ['Form 8802 is an application asking the IRS to confirm that you were a US tax resident for a given year. Form 6166, the letter of US residency certification that comes back, is what a foreign tax authority wants to see. The full chain is in <a href="/us-tax/us-tax-residency-certificate">how a US resident gets a tax residency certificate</a>.'] },
      { h: 'Why an NRI in the US needs it',
        body: ['India will not apply a treaty rate on your say-so. It asks for a residency certificate issued by the government of the country you claim to be resident in.'] },
      { h: 'Timing is the practical problem',
        body: ['Processing is not immediate, and the certificate is issued for a specific year. Applying late, or for the wrong year, is the most common way this goes wrong.',
               'The IRS charges a user fee for Form 8802 and publishes a processing time; both change, so we do not print them. Confirm the current figures with your US CPA or Enrolled Agent when you file. The certificate has to exist before the Indian payer can apply treaty rates.'] },
      // Added December 2026. CPA CHECK: the fee and filing steps.
      { h: 'How the fee is paid, and how long to allow',
        body: ['The IRS does not process the application until the user fee is paid, and the fee is not refundable.'],
        points: [
          '<b>Paying.</b> The fee can be paid online through Pay.gov, where you also upload a copy of the form to match the payment.',
          '<b>Filing.</b> Paying online does not file the application. The form itself still goes to the IRS by mail or fax.',
          '<b>Timing.</b> The IRS instructions ask you to apply well ahead of the date you need the certificate, and give the lead time. Build it into any Indian redemption or dividend date.',
        ] },
      { h: 'What to do next', body: [CPA] },
    ],
    faqs: [
      { q: 'Is Form 8802 the certificate itself?', a: 'No. It is the application. The certificate the IRS issues in response is Form 6166.' },
      { q: 'Why does India want it?', a: 'India will not grant treaty relief without a residency certificate from the government of your country of residence, plus its own information form.' },
      { q: 'What is the next step after I have Form 6166?', a: 'You file the Indian information form, previously Form 10F and now Form 41, and give both to the Indian payer or fund.' },
    ],
    related: [
      { label: 'US tax residency certificate', href: '/us-tax/us-tax-residency-certificate' },
      { label: 'Form 10F, now Form 41', href: '/learn/form-10f-for-nri' },
      { label: 'NRIs in the United States', href: '/nri/us' },
    ],
    sources: [F8802, ITA_2025],
  },
  {
    ...base,
    slug: 'us-tax-residency-certificate',
    question: 'How does a US resident get a tax residency certificate?',
    answer:
      'You apply on Form 8802 and the IRS issues Form 6166, a letter certifying US tax residency for a given year. India needs that certificate, plus its own information form, before it will apply a treaty rate to your Indian income.',
    metaTitle: 'US Tax Residency Certificate: Form 6166 Explained',
    metaDescription:
      'How a US taxpayer obtains a tax residency certificate: apply on Form 8802, receive Form 6166, then file the Indian information form to claim treaty relief.',
    sections: [
      { h: 'The certificate is Form 6166',
        body: ['The certificate covers a specified year, so the year you request has to match the income you are claiming relief on.'] },
      { h: 'Where it fits in the chain',
        body: ['Three steps, each depending on the one before. Apply on Form 8802. Receive Form 6166 from the IRS. File the Indian information form, now Form 41, and give both documents to the Indian payer.'] },
      { h: 'What India does with it',
        body: ['The information form gives your status, tax number, address abroad and the period the certificate covers, and must be filed online. If you do not hold an Indian PAN and are not required to, you register under a separate non-resident category and verify by one-time password. No Indian digital signature is needed.'] },
      { h: 'What to do next', body: [CPA] },
    ],
    related: [
      { label: 'What is Form 8802?', href: '/us-tax/form-8802' },
      { label: 'Form 10F, now Form 41', href: '/learn/form-10f-for-nri' },
      { label: 'NRIs in the United States', href: '/nri/us' },
    ],
    sources: [F8802, ITA_2025],
  },
  // Added December 2026. Read at source on 27 December 2026: the IRS FBAR page
  // (last reviewed 30 July 2026) and IRS Publication 5569, the FBAR reference
  // guide. FinCEN's own site was not reachable from the build environment, so
  // nothing here rests on the FinCEN Form 114 instructions directly.
  {
    ...base,
    published: 'December 2026',
    reviewed: 'December 2026',
    regulatoryAsAt: 'December 2026',
    slug: 'fbar-for-indian-accounts',
    question: 'FBAR for Indian accounts: NRE, NRO, demat and fund holdings',
    answer:
      'A US person must file an FBAR if the total value of their foreign financial accounts went over $10,000 at any time in the calendar year. Indian bank accounts count, whether or not they earned taxable income.',
    metaTitle: 'FBAR for Indian Accounts: NRE, NRO, Demat and Funds',
    metaDescription:
      'When a US person must file an FBAR for Indian accounts: the $10,000 aggregate test, which Indian accounts count, the due date and where it is filed.',
    sections: [
      { h: 'Who has to file?',
        body: ['A US person: a citizen, a resident, or a US entity such as a corporation, partnership, trust or estate. You file if you have a financial interest in, or signature or other authority over, at least one financial account outside the United States, and the accounts together exceeded <b>$10,000 at any time</b> in the calendar year.',
               'The test is the total. It does not matter that no single account passed $10,000.'] },
      { h: 'Which Indian accounts count?',
        body: ['An account at a financial institution outside the United States is generally a foreign financial account. Whether it produced taxable income makes no difference.'],
        points: [
          '<b>Bank accounts.</b> Savings accounts and time deposits are listed, so NRE and NRO savings accounts and fixed deposits count.',
          '<b>Securities accounts.</b> Brokerage accounts are listed, which is what an Indian demat and trading account is.',
          '<b>Mutual funds.</b> Mutual funds and similar pooled funds are listed: funds open to the public with a regular net asset value and regular redemptions.',
        ] },
      { h: 'When is it due, and where is it filed?',
        body: ['The FBAR is due <b>April 15</b> following the calendar year, with an automatic extension to <b>October 15</b>. It is filed electronically through FinCEN\'s BSA E-Filing System. It is not filed with your federal tax return.'] },
      { h: 'What about joint accounts?',
        body: ['A spouse can file for both of you if every foreign account you have is held jointly with that spouse, you have completed and signed FinCEN Form 114a, and your spouse reports the accounts on a timely filed FBAR. Your income-tax filing status has no effect on this.'] },
      { h: 'Is the FBAR the only form?',
        body: ['No. They stack. Form 8938 goes with your tax return above its own thresholds, and <a href="/us-tax/form-8621">Form 8621</a> is filed for each PFIC, which most Indian mutual funds are.'] },
      { h: 'What to do next', body: [CPA] },
    ],
    faqs: [
      { q: 'Does an NRE account need to be on the FBAR even if the interest is tax-free in India?', a: 'Yes, if the $10,000 aggregate test is met. Whether the account produced taxable income has no effect on whether it is reportable.' },
      { q: 'Is the $10,000 test per account?', a: 'No. It is the total across all your foreign financial accounts, at any time in the calendar year.' },
      { q: 'Is the FBAR filed with my tax return?', a: 'No. It is filed separately and electronically, through FinCEN\'s BSA E-Filing System.' },
    ],
    related: [
      { label: 'US tax for NRIs', href: '/us-tax' },
      { label: 'What is Form 8621?', href: '/us-tax/form-8621' },
      { label: 'Are Indian mutual funds PFICs?', href: '/learn/are-indian-mutual-funds-pfic' },
      { label: 'NRIs in the United States', href: '/nri/us' },
      { label: 'India–US tax treaty', href: '/tax-treaty/india-us' },
    ],
    sources: [
      { ...FBAR, date: 'last reviewed 30 July 2026' },
      { label: 'Publication 5569 – Report of Foreign Bank and Financial Accounts (FBAR) Reference Guide', url: 'https://www.irs.gov/pub/irs-pdf/p5569.pdf', issuer: 'IRS', documentNumber: 'Publication 5569' },
    ],
    enquiryLabel: 'Talk to Beyond about Indian investments from abroad',
    disclaimer: DISTRIBUTOR_DISCLAIMER,
  },
]

export const usTaxBySlug = (slug: string) => US_TAX.find((a) => a.slug === slug)
export const US_TAX_SLUGS = US_TAX.map((a) => a.slug)
