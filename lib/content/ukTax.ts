import { DISTRIBUTOR_DISCLAIMER, type Answer } from './answers'
import type { Source } from './types'

/**
 * /uk-tax cluster (Appendix A, Task A.2) — the fastest win on the site.
 *
 * The existing /learn/hmrc-reporting-fund-status-india page already ranks at
 * position 26 with no backlinks, and six UK keywords totalling ~1,300 searches
 * a month all show keyword difficulty 0.
 *
 * CRITICAL INTENT NOTE. The two highest-volume terms want a LIST, not an
 * explanation. /uk-tax/hmrc-reporting-funds-list therefore leads with the
 * maintained table (see components/learn/HmrcFundTable.tsx), not with prose.
 *
 * The original /learn URL stays live and linked; it holds the only positional
 * equity this cluster has, and the brief is explicit that it must not be moved.
 */

const HMRC_LIST: Source = { label: 'Offshore funds: list of reporting funds', url: 'https://www.gov.uk/government/publications/offshore-funds-list-of-reporting-funds', issuer: 'HMRC', date: 'updated monthly' }
const IFM13412: Source = { label: 'IFM13412 — charge to tax on offshore income gains', url: 'https://www.gov.uk/hmrc-internal-manuals/investment-funds/ifm13412', issuer: 'HMRC', documentNumber: 'IFM13412' }
const IFM12220: Source = { label: 'IFM12220 — definition of an offshore fund', url: 'https://www.gov.uk/hmrc-internal-manuals/investment-funds/ifm12220', issuer: 'HMRC', documentNumber: 'IFM12220' }
const IFM12146: Source = { label: 'IFM12146 — UK investors in reporting funds', url: 'https://www.gov.uk/hmrc-internal-manuals/investment-funds/ifm12146', issuer: 'HMRC', documentNumber: 'IFM12146' }
const IFM13550: Source = { label: 'IFM13550 — losses on non-reporting funds', url: 'https://www.gov.uk/hmrc-internal-manuals/investment-funds/ifm13550', issuer: 'HMRC', documentNumber: 'IFM13550' }

const PUBLISHED = 'September 2026'
const REVIEWED = 'September 2026'
const base = { published: PUBLISHED, reviewed: REVIEWED, regulatoryAsAt: REVIEWED }

export const UK_TAX: Answer[] = [
  {
    ...base,
    // Moves with HMRC's monthly file: extract refreshed from the 4 Nov 2026 list.
    reviewed: 'December 2026',
    regulatoryAsAt: 'December 2026',
    slug: 'hmrc-reporting-funds-list',
    question: 'HMRC reporting funds list: which Indian funds are on it',
    answer:
      'HMRC publishes the list of approved offshore reporting funds monthly. As at 7 December 2026, 19 India-domiciled or GIFT City parent funds held status across 71 share classes. The table below is the India-exposed extract, dated, with the method stated.',
    metaTitle: 'HMRC List of Reporting Funds: Indian Funds Extract',
    metaDescription:
      'The India-exposed extract of HMRC\'s approved reporting funds list: 19 parent funds across 71 share classes, dated, with the method and three cautions.',
    sections: [
      { h: 'What this list is',
        body: ['HMRC keeps a register of offshore funds approved as reporting funds. A UK investor in a listed fund is taxed on disposal as a capital gain; in an unlisted one, as income. The full file runs to more than 126,000 share-class rows across every jurisdiction.'] },
      { h: 'Three cautions before you read the table',
        body: [],
        points: ['<b>Status belongs to a share class</b>, not to a fund. Finding the fund name is not the check.',
                 '<b>Status runs from a date.</b> Most Indian entries begin only in April 2025, so a longer-held holding may have been non-reporting for part of its life.',
                 '<b>Status can cease.</b> One GIFT City class came off the list on 31 March 2026.'] },
      { h: 'How to check your own holding',
        body: ['Search HMRC\'s published file for your exact share class, not the fund name, and check the dates it covers, before you subscribe and again before you sell.'] },
      { h: 'Reproducing this table',
        body: ['This extract may be reproduced with attribution and a link to this page. The data is HMRC\'s, published monthly; our extract states its file date.'] },
    ],
    faqs: [
      { q: 'How often does HMRC update the list?', a: 'Monthly. Our extract names the file date it was parsed from.' },
      { q: 'Are GIFT City funds on the list?', a: 'Six of the nineteen India-exposed parent funds in the current extract are GIFT City or IFSC funds.' },
      { q: 'Does a fund on the list stay on it?', a: 'Not necessarily. Status can cease, as one GIFT City share class did on 31 March 2026.' },
      { q: 'Can I rely on this table?', a: 'Treat it as a signpost to HMRC\'s own file, not a substitute. Always confirm your exact share class against the current HMRC publication.' },
    ],
    related: [
      { label: 'UK reporting fund status explained', href: '/uk-tax/uk-reporting-fund-status' },
      { label: 'Why HMRC reporting fund status matters for Indian funds', href: '/learn/hmrc-reporting-fund-status-india' },
      { label: 'Reporting vs non-reporting funds', href: '/uk-tax/reporting-vs-non-reporting-funds' },
      { label: 'Offshore reporting funds', href: '/uk-tax/offshore-reporting-funds' },
      { label: 'NRIs in the United Kingdom', href: '/nri/uk' },
    ],
    sources: [HMRC_LIST, IFM13412, IFM12220],
  },
  {
    ...base,
    slug: 'uk-reporting-fund-status',
    question: 'What is UK reporting fund status?',
    answer:
      'It is a status HMRC grants to an offshore fund that agrees to report its income to UK investors each year, whether or not it distributes that income. With it, your gain on sale is a capital gain. Without it, the gain is charged to income tax.',
    metaTitle: 'UK Reporting Fund Status: What It Means for You',
    metaDescription:
      'What HMRC reporting fund status is, what a fund must do to hold it, and what changes for a UK investor on disposal when a fund has it and when it does not.',
    sections: [
      { h: 'What the status is',
        body: ['The fund undertakes to report its income annually in a form HMRC prescribes. In return, UK investors are taxed on disposal under the capital gains rules.'] },
      { h: 'What you take on when a fund has it',
        body: ['You must declare the fund\'s reported income each year, including excess reported income the fund did not distribute. In an accumulating fund that means tax on money you have not received.'] },
      { h: 'What it does not cover',
        body: ['Status attaches to a share class from a stated date. It does not reach back before that date, and it can be withdrawn.'] },
      { h: 'Where to check', body: ['HMRC publishes the approved list monthly. Our India-exposed extract is on the reporting funds list page.'] },
    ],
    related: [
      { label: 'HMRC reporting funds list: Indian funds', href: '/uk-tax/hmrc-reporting-funds-list' },
      { label: 'Reporting vs non-reporting funds', href: '/uk-tax/reporting-vs-non-reporting-funds' },
      { label: 'NRIs in the United Kingdom', href: '/nri/uk' },
    ],
    sources: [IFM12146, IFM12220, HMRC_LIST],
  },
  {
    ...base,
    slug: 'offshore-reporting-funds',
    question: 'What counts as an offshore fund for HMRC?',
    answer:
      'Broadly, a non-UK body corporate, property held on trust, or an arrangement creating rights in the nature of co-ownership. If your holding is inside one of those and it lacks reporting status, your gain on disposal is taxed as income rather than as a capital gain.',
    metaTitle: 'HMRC Offshore Reporting Funds: What Counts',
    metaDescription:
      'How HMRC defines an offshore fund, what falls inside and outside the rules, and why a discretionary managed account is treated differently.',
    sections: [
      { h: 'The definition',
        body: ['Most pooled Indian vehicles fall inside one of the three descriptions the offshore fund rules use.'] },
      { h: 'What sits outside',
        body: ['A discretionary managed account is not a fund. In an Indian portfolio management service, SEBI requires that the manager must not hold client securities in its own name, so you hold the shares directly, pooled with nobody.',
               'On that basis the offshore fund rules should not apply and your gains should be capital gains. Two caveats: HMRC has published no guidance on managed accounts, so this is a well-supported reading rather than settled law, and it turns on how your mandate is constituted.'] },
      { h: 'The administrative trade',
        body: ['If the offshore fund rules do not apply, every trade your manager makes is your own UK disposal, needing share-pooling treatment and a sterling conversion. Ask whether the manager provides UK-basis reporting.'] },
    ],
    related: [
      { label: 'UK reporting fund status', href: '/uk-tax/uk-reporting-fund-status' },
      { label: 'HMRC reporting funds list: Indian funds', href: '/uk-tax/hmrc-reporting-funds-list' },
      { label: 'Can an NRI invest in PMS?', href: '/learn/can-nri-invest-in-pms' },
    ],
    sources: [IFM12220, IFM13412],
  },
  {
    ...base,
    slug: 'reporting-vs-non-reporting-funds',
    question: 'Reporting vs non-reporting funds: what actually changes',
    answer:
      'The rate and the character of the charge. A reporting fund gives you capital gains treatment on disposal, plus an annual duty to declare reported income. A non-reporting fund produces an offshore income gain, charged to income tax with no annual exempt amount.',
    metaTitle: 'Reporting vs Non-Reporting Funds: The Real Difference',
    metaDescription:
      'What changes between a reporting and a non-reporting offshore fund: the character of the charge on disposal, the allowances you keep, and loss relief.',
    sections: [
      { h: 'Side by side',
        body: ['The difference shows up on disposal, and it is not marginal.'],
        points: ['<b>Reporting:</b> capital gains treatment on disposal, plus annual tax on reported income, including amounts not paid out.',
                 '<b>Non-reporting:</b> an offshore income gain, charged to income tax at your marginal rate.',
                 '<b>Annual exempt amount:</b> available against a capital gain, not an offshore income gain.',
                 '<b>Allowances:</b> the dividend and savings allowances do not apply to an offshore income gain.',
                 '<b>Losses:</b> asymmetric. No loss arises for offshore income gain purposes, and a capital loss cannot be set against the income charge.'] },
      { h: 'Why the loss point matters most',
        body: ['A gain on one holding and a loss on another do not offset: the gain is charged as income and the loss is a capital loss.'] },
      { h: 'What to do about it',
        body: ['Check the status of your exact share class before you buy and again before you sell, starting with our India-exposed extract of HMRC\'s list.'] },
    ],
    related: [
      { label: 'HMRC reporting funds list: Indian funds', href: '/uk-tax/hmrc-reporting-funds-list' },
      { label: 'UK reporting fund status', href: '/uk-tax/uk-reporting-fund-status' },
      { label: 'NRIs in the United Kingdom', href: '/nri/uk' },
    ],
    sources: [IFM13412, IFM13550, IFM12146],
  },
  // Added December 2026. Read at source on 27 December 2026: HMRC Investment
  // Funds Manual IFM13222 and IFM12536, which set out regulation 94 of the
  // Offshore Funds (Tax) Regulations 2009.
  {
    ...base,
    published: 'December 2026',
    reviewed: 'December 2026',
    regulatoryAsAt: 'December 2026',
    slug: 'excess-reportable-income',
    question: 'Excess reportable income: what it is, and why you pay tax on money you never received',
    answer:
      'When a reporting fund keeps more income than it pays out, HMRC treats the extra as if it had been paid to you. You report it on your tax return each year even though no cash arrived.',
    metaTitle: 'Excess Reportable Income: Tax on Money Not Received',
    metaDescription:
      'What excess reportable income is, when a reporting fund investor is treated as receiving it, and where to find the figure. For UK holders of Indian funds.',
    sections: [
      { h: 'How does it work?',
        body: ['A reporting fund must report its income to investors for each period, whether or not it distributes it. The <b>excess</b> is the reported income less what was actually paid out.'],
        points: [
          '<b>An opaque fund.</b> The excess is treated as an additional distribution to investors, in proportion to their rights.',
          '<b>A transparent fund</b>, such as some unit trusts. The excess is treated as additional income of the investors.',
        ] },
      { h: 'When are you treated as receiving it?',
        body: ['On the <b>fund distribution date</b>: six months after the last day of the fund\'s reporting period. It is attributed to investors holding an interest at the end of that period.'] },
      { h: 'Where do you find the figure?',
        body: ['Each reporting fund makes a report to its investors for every reporting period. It shows what was distributed and the excess reported. Start with the fund\'s own report, and check the share class on <a href="/uk-tax/hmrc-reporting-funds-list">HMRC\'s list of reporting funds</a>.',
               'If the report arrives late, HMRC\'s guidance says a taxpayer should already have included a best estimate, and may need to amend the return once the figure is known.'] },
      { h: 'Does this apply to Indian funds?',
        body: ['Only to share classes with reporting fund status. A fund without it produces no excess reportable income; its gain is taxed as income on sale instead. See <a href="/uk-tax/reporting-vs-non-reporting-funds">reporting against non-reporting funds</a>.'] },
      { h: 'What to do next',
        body: ['This page explains a rule. It does not work out what you owe, and it is not UK tax advice. Take the fund\'s investor report to a UK tax adviser.'] },
    ],
    faqs: [
      { q: 'Do I pay tax on excess reportable income even if the fund paid me nothing?', a: 'Yes. The excess is treated as if it had been paid to you, so it is reported each year whether or not any cash arrived.' },
      { q: 'When is excess reportable income treated as received?', a: 'On the fund distribution date, which is six months after the last day of the fund\'s reporting period.' },
      { q: 'Does a non-reporting fund have excess reportable income?', a: 'No. Only a reporting fund reports income to investors. A non-reporting fund\'s gain is taxed as income when you sell.' },
    ],
    related: [
      { label: 'UK tax for NRIs', href: '/uk-tax' },
      { label: 'UK reporting fund status explained', href: '/uk-tax/uk-reporting-fund-status' },
      { label: 'Why HMRC reporting fund status matters for Indian funds', href: '/learn/hmrc-reporting-fund-status-india' },
      { label: 'NRIs in the United Kingdom', href: '/nri/uk' },
      { label: 'India–UK tax treaty', href: '/tax-treaty/india-uk' },
    ],
    sources: [
      { label: 'Offshore Funds (Tax) Regulations 2009, regulation 94', url: 'https://www.legislation.gov.uk/uksi/2009/3001/regulation/94', issuer: 'UK legislation' },
      { label: 'IFM13222 – participants in reporting funds: income not distributed', url: 'https://www.gov.uk/hmrc-internal-manuals/investment-funds/ifm13222', issuer: 'HMRC', documentNumber: 'IFM13222' },
      { label: 'IFM12536 – reportable income from other reporting funds', url: 'https://www.gov.uk/hmrc-internal-manuals/investment-funds/ifm12536', issuer: 'HMRC', documentNumber: 'IFM12536' },
      HMRC_LIST,
    ],
    enquiryLabel: 'Talk to Beyond about Indian investments from abroad',
    disclaimer: DISTRIBUTOR_DISCLAIMER,
  },
]

export const ukTaxBySlug = (slug: string) => UK_TAX.find((a) => a.slug === slug)
export const UK_TAX_SLUGS = UK_TAX.map((a) => a.slug)
