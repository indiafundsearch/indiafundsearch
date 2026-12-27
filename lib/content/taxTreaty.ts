import { DISTRIBUTOR_DISCLAIMER, type Answer, type AnswerSection } from './answers'
import type { Source } from './types'

/**
 * /tax-treaty pages, added December 2026. One page per double taxation
 * agreement: what India may charge a resident of the other country, what the
 * home country does next, and how relief is claimed.
 *
 * WHAT WAS READ AT SOURCE, 27 December 2026. Keep this honest.
 *
 * Rates and capital-gains wording were read in each agreement's own text, on a
 * government host:
 *   - India–US: IRS copy (Articles 10, 11, 13).
 *   - India–UK: GOV.UK consolidated text, as amended in 2013 (Articles 11, 12, 14).
 *   - India–Singapore: IRAS consolidated text with the 2016 Protocol (Articles 10, 11, 13).
 *   - India–Hong Kong: IRD synthesised text (Articles 10, 11, 12, 13, 14).
 *   - India–Canada: Government of Canada treaty text (Articles 10, 11, 13).
 *
 * NOT read at source, and therefore NOT printed:
 *   - India–UAE dividend and interest rates. The UAE government sites did not
 *     respond on 27 December 2026 and no other official copy was reachable.
 *     That page states the capital-gains and residence position already
 *     verified for /nri/uae and leaves the rates out.
 *   - Germany and Australia: no official copy of either agreement, and neither
 *     country's tax authority, was reachable from the build environment. Those
 *     two pages are not built. See SEO-TWEAKS-DEC.md.
 *
 * Home-country positions restate what the /nri country guides already say,
 * with the sources those guides cite. India's own rates are in corridorsShared.
 *
 * Editorial rules as elsewhere: no Indian section numbers, no advice, no
 * scheme names. Every page ends with the distributor line.
 */

const PUBLISHED = 'December 2026'
const base = {
  published: PUBLISHED,
  reviewed: PUBLISHED,
  regulatoryAsAt: PUBLISHED,
  enquiryLabel: 'Talk to Beyond about Indian investments from abroad',
  disclaimer: DISTRIBUTOR_DISCLAIMER,
}

const ACT_2025: Source = {
  label: 'Income-tax Act, 2025, as enacted on 21 August 2025 (Indian Kanoon copy)',
  url: 'https://indiankanoon.org/doc/23042319/',
}
const FORM_41: Source = {
  label: 'Income-tax e-filing portal – Form 41 user manual (treaty-information form, online only)',
  url: 'https://www.incometax.gov.in/iec/foportal/newformpage/forms/form41-UM',
  issuer: 'Income Tax Department',
}

const INDIA_RATE =
  'India\'s own rate on dividends paid to a non-resident is 20%, before surcharge and cess. India applies the treaty rate or its own rate, whichever is lower for you.'

/** Shared: how relief is claimed in India. */
const howToClaim = (certificate: string): AnswerSection => ({
  h: 'How do you claim the treaty rate?',
  body: [
    `Three things. ${certificate} India's treaty-information form, <b>Form 41</b> (formerly Form 10F), filed online on the income-tax portal. And a PAN, or registration on the portal as a non-resident without one.`,
    'Tax is deducted when you are paid. If more was deducted than the treaty allows, it comes back only through an Indian tax return.',
  ],
})

/** Shared: the two common questions. */
const commonQuestions = (extra: string) => [
  {
    q: 'Does the treaty make Indian gains tax-free?',
    a: `Usually not. ${extra}`,
  },
  {
    q: 'Who checks my residency?',
    a: 'The Indian payer or fund. It asks for your residency certificate and Form 41 before it applies a lower treaty rate.',
  },
]

export const TAX_TREATY: Answer[] = [
  // ──────────────────────────────────────────────────────────────── US ──
  {
    ...base,
    slug: 'india-us',
    question: 'India–US tax treaty (DTAA): what it means for your Indian investments',
    answer:
      'The India–US treaty caps the tax India can take on dividends and interest paid to a US resident, but it leaves capital gains on Indian shares and fund units to each country\'s own law. For most US taxpayers, the bigger question is what the US charges afterwards.',
    metaTitle: 'India–US Tax Treaty (DTAA): Your Indian Investments',
    metaDescription:
      'What the India–US tax treaty caps on dividends and interest, why it does not reduce Indian tax on gains, and what the US charges afterwards. For US taxpayers.',
    sections: [
      {
        h: 'What are the treaty rates on income from India?',
        body: ['These are ceilings on what India may charge a US resident.', INDIA_RATE],
        table: {
          head: ['Income', 'Treaty ceiling'],
          rows: [
            ['Dividends: a company owning at least 10% of the voting stock of the company paying', '15%'],
            ['Dividends: everyone else, including an individual investor', '25%'],
            ['Interest: loans from a bank or similar financial institution', '10%'],
            ['Interest: all other cases', '15%'],
          ],
        },
      },
      {
        h: 'What does that mean for an individual?',
        body: [
          'Little, on dividends. An individual falls under the 25% ceiling, which is above India\'s own 20%. So India\'s rate applies, and the treaty does not lower it.',
        ],
      },
      {
        h: 'What about capital gains on shares and fund units?',
        body: [
          'The treaty does not help. Its gains article says each country may tax capital gains under its own domestic law. India taxes your gain at its ordinary rates, whether you hold shares or fund units.',
        ],
      },
      {
        h: 'How does the US tax it?',
        body: [
          'The US taxes its citizens and residents on worldwide income, and the treaty provides for a credit against US tax for Indian tax paid.',
          'The structure matters more than the treaty. Indian mutual funds and most pooled Indian vehicles are usually <b>PFICs</b>, with a punitive default regime. A PMS holds shares directly in your own demat account, and ordinary operating companies are not PFICs: see <a href="/us-tax/how-to-avoid-pfic-status">how to avoid PFIC status</a>.',
        ],
      },
      howToClaim(
        'A US residency certificate: you apply on <a href="/us-tax/form-8802">Form 8802</a> and the IRS issues Form 6166.',
      ),
      {
        h: 'What do you report in the US?',
        body: [],
        points: [
          '<b>FBAR</b>, if your foreign financial accounts together exceeded $10,000 at any time in the year: see <a href="/us-tax/fbar-for-indian-accounts">FBAR for Indian accounts</a>.',
          '<b>Form 8938</b>, above its own thresholds.',
          '<b>Form 8621</b>, one for each PFIC, each year.',
        ],
      },
      {
        h: 'What to do next',
        body: [
          'This page explains the treaty. It does not work out what you owe, and it is not US tax advice. Take your holdings to a US CPA or an Enrolled Agent before you invest, not after.',
        ],
      },
    ],
    faqs: commonQuestions(
      'The India–US treaty leaves gains to each country\'s own law, so India taxes them at its ordinary rates.',
    ),
    related: [
      { label: 'NRIs in the United States', href: '/nri/us' },
      { label: 'US tax for NRIs', href: '/us-tax' },
      { label: 'Are Indian mutual funds PFICs?', href: '/learn/are-indian-mutual-funds-pfic' },
      { label: 'How GIFT City funds are taxed', href: '/gift-city/taxation' },
    ],
    sources: [
      { label: 'India–US tax treaty – Articles 10, 11, 13 and 25', url: 'https://www.irs.gov/pub/irs-trty/india.pdf', issuer: 'IRS' },
      { label: 'Instructions for Form 8802', url: 'https://www.irs.gov/pub/irs-pdf/i8802.pdf', issuer: 'IRS', date: 'Rev. October 2026' },
      { label: 'Instructions for Form 8621', url: 'https://www.irs.gov/pub/irs-pdf/i8621.pdf', issuer: 'IRS', date: 'Rev. December 2025' },
      ACT_2025,
      FORM_41,
    ],
  },

  // ───────────────────────────────────────────────────────── SINGAPORE ──
  {
    ...base,
    slug: 'india-singapore',
    question: 'India–Singapore DTAA: shares, fund units and the 2017 change',
    answer:
      'The India–Singapore treaty sets lower Indian rates on dividends and interest, and since the 2016 protocol India can tax gains on shares bought on or after 1 April 2017. How fund units are treated is a separate question, and tribunals have looked at it.',
    metaTitle: 'India–Singapore DTAA: Shares, Fund Units and 2017',
    metaDescription:
      'The India–Singapore tax treaty rates on dividends and interest, the 1 April 2017 change for shares, and where mutual fund units fall under the treaty.',
    sections: [
      {
        h: 'What are the treaty rates on income from India?',
        body: ['These are ceilings on what India may charge a Singapore resident.', INDIA_RATE],
        table: {
          head: ['Income', 'Treaty ceiling'],
          rows: [
            ['Dividends: a company owning at least 25% of the shares of the company paying', '10%'],
            ['Dividends: everyone else, including an individual investor', '15%'],
            ['Interest: loans from a bank or similar financial institution', '10%'],
            ['Interest: all other cases', '15%'],
          ],
        },
      },
      {
        h: 'What about capital gains on shares and fund units?',
        body: ['It depends on what you hold and when you bought it.'],
        points: [
          '<b>Shares bought on or after 1 April 2017.</b> India may tax the gain.',
          '<b>Shares bought before 1 April 2017.</b> Taxable in Singapore only. A separate anti-abuse article applies to this paragraph.',
          '<b>Mutual fund units.</b> These fall under the residual paragraph, which leaves gains to the country where the seller lives. Tribunals have read that as Singapore only. No High Court ruling was found, and the tax officer took the opposite view in the leading case.',
        ],
      },
      {
        h: 'How does Singapore tax it?',
        body: [
          'Singapore does not generally tax gains on shares and financial instruments. So whatever India charges is often the final tax.',
        ],
      },
      howToClaim('A Certificate of Residence from the Inland Revenue Authority of Singapore.'),
      {
        h: 'What to do next',
        body: [
          'The fund-unit position rests on tribunal decisions, not on a settled rule. Put it to a cross-border tax adviser before you rely on it. The detail is in our <a href="/nri/singapore">guide for NRIs in Singapore</a>.',
        ],
      },
    ],
    faqs: commonQuestions(
      'Under the India–Singapore treaty India may tax gains on shares bought on or after 1 April 2017. The position on fund units rests on tribunal decisions.',
    ),
    related: [
      { label: 'NRIs in Singapore', href: '/nri/singapore' },
      { label: 'India\'s tax schedule for residents and NRIs', href: '/tax' },
      { label: 'Form 10F, now Form 41', href: '/learn/form-10f-for-nri' },
      { label: 'GIFT City fund or Indian mutual fund, for an NRI', href: '/learn/gift-city-vs-mutual-fund-for-nri' },
    ],
    sources: [
      {
        label: 'India–Singapore tax agreement, consolidated text with the 2016 Protocol – Articles 10, 11 and 13',
        url: 'https://www.iras.gov.sg/media/docs/default-source/dtas/protocol-amending-singapore-india-dta-(ratified)(mli)(1-oct-2019).pdf',
        issuer: 'IRAS',
      },
      {
        label: 'IRAS – gains from sale of property, shares and financial instruments',
        url: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/what-is-taxable-what-is-not/gains-from-sale-of-property-shares-and-financial-instruments',
        issuer: 'IRAS',
      },
      {
        label: 'IRAS – apply for a Certificate of Residence',
        url: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/apply-for-certificate-of-residence',
        issuer: 'IRAS',
      },
      ACT_2025,
      FORM_41,
    ],
  },

  // ──────────────────────────────────────────────────────────────── UK ──
  {
    ...base,
    slug: 'india-uk',
    question: 'India–UK DTAA: dividends, gains and the reporting fund question',
    answer:
      'The India–UK treaty lowers India\'s rate on dividends and interest, and leaves gains to each country\'s own law. For a UK resident holding Indian funds, HMRC reporting fund status often matters more than the treaty, because it decides whether a gain is taxed as income or as a gain.',
    metaTitle: 'India–UK DTAA: Dividends, Gains and Reporting Funds',
    metaDescription:
      'The India–UK tax treaty rates on dividends and interest, why gains are left to each country, and why HMRC reporting fund status matters more for Indian funds.',
    sections: [
      {
        h: 'What are the treaty rates on income from India?',
        body: ['These are ceilings on what India may charge a UK resident.', INDIA_RATE],
        table: {
          head: ['Income', 'Treaty ceiling'],
          rows: [
            ['Dividends: the general case, including an individual investor', '10%'],
            ['Dividends: paid out of income from immovable property by an investment vehicle whose property income is tax-exempt', '15%'],
            ['Interest: paid to a bank', '10%'],
            ['Interest: all other cases', '15%'],
          ],
        },
      },
      {
        h: 'What about capital gains on shares and fund units?',
        body: [
          'The treaty does not reduce them. Its gains article says each country may tax capital gains under its own domestic law. India taxes first, at its ordinary rates, and the treaty provides for credit in the UK.',
        ],
      },
      {
        h: 'How does the UK tax it?',
        body: [
          'For a fund, the deciding question is whether your share class holds <b>HMRC reporting fund status</b>. A gain on a non-reporting offshore fund is taxed as income, at up to 45%. With reporting status it is a capital gain.',
          'A PMS is not a fund. You hold the shares directly, so the offshore fund rules should not apply: see <a href="/uk-tax/reporting-vs-non-reporting-funds">reporting against non-reporting funds</a>.',
        ],
      },
      howToClaim('A certificate of residence from HMRC.'),
      {
        h: 'What do you report in the UK?',
        body: [],
        points: [
          'Indian dividends and gains on your Self Assessment return, with a claim for credit for Indian tax.',
          'For a reporting fund, <a href="/uk-tax/excess-reportable-income">excess reportable income</a> each year, whether or not it was paid to you. Check the share class on <a href="/uk-tax/hmrc-reporting-funds-list">HMRC\'s list</a>.',
        ],
      },
      {
        h: 'What to do next',
        body: [
          'This page explains the treaty. It is not UK tax advice. Take your holdings, by share class, to a UK tax adviser before you invest.',
        ],
      },
    ],
    faqs: commonQuestions(
      'The India–UK treaty leaves gains to each country\'s own law, so India taxes them at its ordinary rates and the UK gives credit.',
    ),
    related: [
      { label: 'NRIs in the United Kingdom', href: '/nri/uk' },
      { label: 'UK tax for NRIs', href: '/uk-tax' },
      { label: 'UK reporting fund status explained', href: '/uk-tax/uk-reporting-fund-status' },
      { label: 'Why HMRC reporting fund status matters for Indian funds', href: '/learn/hmrc-reporting-fund-status-india' },
    ],
    sources: [
      {
        label: 'UK–India double taxation agreement, as amended in 2013 – Articles 11, 12, 14 and 24',
        url: 'https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/736294/1993_India_-_UK_Double_Taxation_Agreement__as_amended_in_2013_-_in_force.pdf',
        issuer: 'HMRC',
      },
      { label: 'Offshore funds: list of reporting funds', url: 'https://www.gov.uk/government/publications/offshore-funds-list-of-reporting-funds', issuer: 'HMRC', date: 'updated monthly' },
      { label: 'IFM13412 – charge to tax on offshore income gains', url: 'https://www.gov.uk/hmrc-internal-manuals/investment-funds/ifm13412', issuer: 'HMRC', documentNumber: 'IFM13412' },
      { label: 'Apply for a certificate of residence', url: 'https://www.gov.uk/guidance/get-a-certificate-of-residence', issuer: 'HMRC' },
      ACT_2025,
      FORM_41,
    ],
  },

  // ─────────────────────────────────────────────────────────────── UAE ──
  {
    ...base,
    slug: 'india-uae',
    question: 'India–UAE DTAA: TRC, the 183-day test and your Indian investments',
    answer:
      'India keeps the right to tax gains on shares of Indian companies held by a UAE resident. Because the UAE charges no personal tax on investment income, the treaty is about reducing Indian tax, not about a credit at home. Relief needs a residency certificate and 183 days in the UAE in the calendar year.',
    metaTitle: 'India–UAE DTAA: TRC, the 183-Day Test and Your Funds',
    metaDescription:
      'What the India–UAE tax treaty does for a UAE resident with Indian investments: gains on shares and fund units, the 183-day residence test and the TRC.',
    sections: [
      {
        h: 'What about capital gains on shares and fund units?',
        body: ['A PMS and a mutual fund sit under different treaty articles.'],
        points: [
          '<b>Shares of an Indian company</b>, including those held through a PMS in your own name. India may tax the gain. The treaty does not exempt you.',
          '<b>Mutual fund units.</b> Units of a trust, not shares of a company. They are argued to fall under the residual article, taxable only where you are resident. That reading rests on tribunal decisions and is contested by the tax department.',
          '<b>AIF units.</b> Do not assume the mutual fund answer carries across. Category I and II income passes through, and Category III is taxed inside the fund.',
        ],
      },
      {
        h: 'How does the UAE tax it?',
        body: [
          'The UAE charges an individual no tax on personal investment income. So Indian tax is usually the final cost, and there is nothing at home to credit it against.',
        ],
      },
      {
        h: 'Who counts as a UAE resident under the treaty?',
        body: [
          'The treaty sets its own test: present in the UAE for at least <b>183 days in the calendar year</b>. The UAE\'s easier 90-day domestic route does not, on its own, meet it. See <a href="/learn/tax-residency-certificate-uae">how a UAE resident gets a TRC</a>.',
        ],
      },
      howToClaim(
        'A tax residency certificate from the UAE Federal Tax Authority, applied for through its EmaraTax portal.',
      ),
      {
        h: 'What to do next',
        body: [
          'The fund-unit position is argued, not settled. Put it to a cross-border tax adviser before you rely on it. The detail is in our <a href="/nri/uae">guide for NRIs in the UAE</a>.',
        ],
      },
    ],
    faqs: commonQuestions(
      'Under the India–UAE treaty India may tax gains on shares of Indian companies. The position on fund units rests on tribunal decisions and is contested.',
    ),
    related: [
      { label: 'NRIs in the UAE', href: '/nri/uae' },
      { label: 'How a UAE resident gets a TRC', href: '/learn/tax-residency-certificate-uae' },
      { label: 'Form 10F, now Form 41', href: '/learn/form-10f-for-nri' },
      { label: 'GIFT City: what it is and who it is for', href: '/gift-city' },
    ],
    sources: [
      { label: 'UAE Cabinet Decision No. 49 of 2023 – personal investment income', url: 'https://mof.gov.ae/wp-content/uploads/2023/05/Cabinet-Decision-No.-49-of-2023.pdf', issuer: 'UAE Ministry of Finance' },
      { label: 'UAE Cabinet Decision No. 85 of 2022 – tax residency', url: 'https://tax.gov.ae/Datafolder/Files/Legislation/Corporate%20Tax/Cabinet%20Decision%2085%20of%202022%20-%20For%20publishing.pdf', issuer: 'UAE Federal Tax Authority' },
      { label: 'UAE Federal Tax Authority – tax certificates', url: 'https://tax.gov.ae/en/services/issuance.of.tax.certificates.aspx', issuer: 'UAE Federal Tax Authority' },
      { label: 'DCIT v. K.E. Faizal, ITAT Cochin, ITA 423/Coch/2018 (8 July 2019)', url: 'https://indiankanoon.org/doc/16452218/' },
      ACT_2025,
      FORM_41,
    ],
  },

  // ──────────────────────────────────────────────────────────── CANADA ──
  {
    ...base,
    slug: 'india-canada',
    question: 'India–Canada DTAA: what a Canadian resident pays on Indian investments',
    answer:
      'The India–Canada treaty caps India\'s rate on dividends and interest, and lets both countries tax gains. Canada then taxes worldwide income and gives a credit for the Indian tax. For an individual, the treaty lowers India\'s rate on interest, not on dividends or gains.',
    metaTitle: 'India–Canada DTAA: Tax on Your Indian Investments',
    metaDescription:
      'The India–Canada tax treaty rates on dividends and interest, why both countries may tax gains, and how Canada credits Indian tax. For Canadian residents.',
    sections: [
      {
        h: 'What are the treaty rates on income from India?',
        body: ['These are ceilings on what India may charge a Canadian resident.', INDIA_RATE],
        table: {
          head: ['Income', 'Treaty ceiling'],
          rows: [
            ['Dividends: a company controlling at least 10% of the voting power in the company paying', '15%'],
            ['Dividends: everyone else, including an individual investor', '25%'],
            ['Interest: the general case', '15%'],
          ],
        },
      },
      {
        h: 'What does that mean for an individual?',
        body: [
          'On dividends, little. An individual falls under the 25% ceiling, which is above India\'s own 20%. So India\'s rate applies.',
        ],
      },
      {
        h: 'What about capital gains on shares and fund units?',
        body: [
          'The treaty says gains on property may be taxed in both countries. India taxes the gain at its ordinary rates, on shares and fund units alike.',
        ],
      },
      {
        h: 'How does Canada tax it?',
        body: [
          'Canada taxes residents on worldwide income. One half of a capital gain is taxable, and the foreign tax credit is limited to the lower of the Indian tax paid and the Canadian tax on that Indian income.',
          'Fund units need a second look. Canada\'s <b>offshore investment fund property</b> rule can add an amount to your income each year, whether or not the fund paid you anything. See our <a href="/nri/canada">guide for NRIs in Canada</a>.',
        ],
      },
      howToClaim('A residency certificate from the Canadian tax authority.'),
      {
        h: 'What do you report in Canada?',
        body: [
          '<b>Form T1135</b>, once the cost of your specified foreign property passes CAD 100,000. That is a reporting threshold, not a tax threshold.',
        ],
      },
      {
        h: 'What to do next',
        body: [
          'This page explains the treaty. It is not Canadian tax advice. Take your holdings to a cross-border tax adviser before you invest.',
        ],
      },
    ],
    faqs: commonQuestions(
      'The India–Canada treaty lets both countries tax gains, so India taxes them at its ordinary rates and Canada gives credit.',
    ),
    related: [
      { label: 'NRIs in Canada', href: '/nri/canada' },
      { label: 'India\'s tax schedule for residents and NRIs', href: '/tax' },
      { label: 'Form 10F, now Form 41', href: '/learn/form-10f-for-nri' },
    ],
    sources: [
      { label: 'Canada–India tax agreement (1996) – Articles 10, 11 and 13', url: 'https://www.treaty-accord.gc.ca/text-texte.aspx?lang=eng&id=102409', issuer: 'Government of Canada' },
      { label: 'Income Tax Act (Canada) s.94.1 – offshore investment fund property', url: 'https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-94.1.html', issuer: 'Government of Canada' },
      { label: 'CRA – questions and answers about Form T1135', url: 'https://www.canada.ca/en/revenue-agency/services/tax/international-non-residents/information-been-moved/foreign-reporting/questions-answers-about-form-t1135.html', issuer: 'Canada Revenue Agency' },
      { label: 'CRA – line 40500, federal foreign tax credit', url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40500-federal-foreign-tax-credit.html', issuer: 'Canada Revenue Agency' },
      ACT_2025,
      FORM_41,
    ],
  },

  // ───────────────────────────────────────────────────────── HONG KONG ──
  {
    ...base,
    slug: 'india-hong-kong',
    question: 'India–Hong Kong DTAA: the 5% dividend rate and your Indian investments',
    answer:
      'The India–Hong Kong agreement caps India\'s tax on dividends paid to a Hong Kong resident at 5% and on interest at 10%. It does not reduce Indian tax on gains. Hong Kong\'s own rules for individuals then decide whether anything more is due there.',
    metaTitle: 'India–Hong Kong DTAA: The 5% Dividend Rate',
    metaDescription:
      'The India–Hong Kong tax agreement: 5% on dividends, 10% on interest, why India still taxes gains on shares and fund units, and how to claim the rate.',
    sections: [
      {
        h: 'What are the treaty rates on income from India?',
        body: ['These are ceilings on what India may charge a Hong Kong resident.', INDIA_RATE],
        table: {
          head: ['Income', 'Treaty ceiling'],
          rows: [
            ['Dividends', '5%'],
            ['Interest', '10%'],
            ['Royalties', '10%'],
            ['Fees for technical services', '10%'],
          ],
        },
      },
      {
        h: 'What about capital gains on shares and fund units?',
        body: [
          'India keeps both. The agreement lets India tax gains on shares of an Indian company, and says gains on any other property may be taxed by each side under its own law. So fund units are taxed in India too, at ordinary rates.',
          'This is where Hong Kong differs from Singapore and the UAE. Their treaties leave gains on other property to the country where the seller lives. Hong Kong\'s does not.',
        ],
      },
      {
        h: 'How does Hong Kong tax it?',
        body: [
          'Hong Kong taxes on a territorial basis. Profits from the sale of capital assets are excluded from profits tax, and foreign investment income is not taxed merely because you bring it into Hong Kong. Someone carrying on a trade in securities is in a different position from an investor.',
        ],
      },
      howToClaim(
        'A Certificate of Resident Status from the Inland Revenue Department, on Form IR1314B for individuals.',
      ),
      {
        h: 'What to do next',
        body: [
          'The 5% rate is not applied by default. You claim it. The detail is in our <a href="/nri/hong-kong">guide for NRIs in Hong Kong</a>.',
        ],
      },
    ],
    faqs: commonQuestions(
      'The India–Hong Kong agreement lets India tax gains on shares and on other property, so both shares and fund units are taxed in India at ordinary rates.',
    ),
    related: [
      { label: 'NRIs in Hong Kong', href: '/nri/hong-kong' },
      { label: 'India\'s tax schedule for residents and NRIs', href: '/tax' },
      { label: 'Form 10F, now Form 41', href: '/learn/form-10f-for-nri' },
    ],
    sources: [
      { label: 'India–Hong Kong tax agreement (signed 19 March 2018), synthesised text – Articles 10 to 14', url: 'https://www.ird.gov.hk/eng/pdf/Synthesised_Text_HKSAR_India.pdf', issuer: 'Inland Revenue Department, Hong Kong' },
      { label: 'IRD – Certificate of Resident Status', url: 'https://www.ird.gov.hk/eng/tax/dta_cor.htm', issuer: 'Inland Revenue Department, Hong Kong' },
      { label: 'IRD – A Brief Guide to Taxes Administered (2023–24)', url: 'https://www.ird.gov.hk/eng/pdf/2024/BriefGuide20232024.pdf', issuer: 'Inland Revenue Department, Hong Kong' },
      ACT_2025,
      FORM_41,
    ],
  },
]

export const taxTreatyBySlug = (slug: string) => TAX_TREATY.find((a) => a.slug === slug)
export const TAX_TREATY_SLUGS = TAX_TREATY.map((a) => a.slug)

/** The /nri guide that pairs with each treaty page, for links both ways. */
export const TREATY_GUIDE: Record<string, string> = {
  'india-us': 'us',
  'india-singapore': 'singapore',
  'india-uk': 'uk',
  'india-uae': 'uae',
  'india-canada': 'canada',
  'india-hong-kong': 'hong-kong',
}
