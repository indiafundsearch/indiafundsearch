# SEO page tweaks – December 2026 (preview branch `main-nh6ccz`)

Eleven small changes approved by the owner on 9 December 2026. Preview only
until merged.

## For CA check before merging

No new rate or rule was introduced: each line below restates something already
on the live site. They are listed because they now appear in new places.

| Page | New section | Claims to confirm |
|---|---|---|
| `/nri/oman` | "How is an Oman-resident NRI taxed on Indian investments today?" | 12.5% above ₹1.25 lakh over twelve months; 20% within twelve months; surcharge and cess extra; tax deducted at payment; Oman has no personal income tax in force until the start of 2028; dividend cap 12.5% in the 1997 text |
| `/learn/can-nri-invest-in-aif` | "How is an NRI taxed on an AIF?" | Category I and II pass income through, tax deducted on distributions; Category III generally settles tax inside the fund; treaty rate needs a residency certificate and the online form |
| `/learn/pms-vs-aif` | "Which is more tax efficient?" | Gains held under twelve months taxed at the higher short-term rate; Category I and II pass-through; Category III typically at the maximum marginal rate |
| `/gift-city/how-to-invest` | "Do you need to open a GIFT City account?" | That a fund subscription needs no GIFT City bank account for an NRI or a resident; that a foreign-currency account with a bank's GIFT City unit is a separate product |

## Title and link changes (no tax content)

- `/us-tax/form-8802`: "Form 6166" in the title and H1; inline link to `/us-tax/us-tax-residency-certificate`.
- `/us-tax/form-8621`: inline links to the filing-requirements and instructions pages.
- `/uk-tax/hmrc-reporting-funds-list`: title now "HMRC List of Reporting Funds: Indian Funds Extract".
- `/nri/oman`: title now "Mutual Funds for NRIs in Oman: Tax and the 2028 Change".
- `/learn/what-is-aif`: first line states the full form.
- `/nri/qatar`: linked from the UAE, Oman, Kuwait and Bahrain guides (Saudi Arabia and the `/nri` hub already linked it).

## Added 10 December 2026

| Page | Change | Claims to confirm |
|---|---|---|
| `/learn/aif-categories-explained` | New section "How is a Category III AIF taxed?" **Hidden on the live site until the CA clears it** (flag `pendingCaCheck` in `lib/content/answers.ts`; shows on previews only) | (1) A Category III AIF is typically taxed inside the fund at the maximum marginal rate. (2) The investor receives a post-tax NAV. (3) The treatment is scheme-specific and depends on how the fund's trust is set up and on the kind of income |
| `/us-tax/form-8621` | Search description now opens "Form 8621 is the US information return for a PFIC." The page's first line already answered the question | None new |
| `/learn/aif-minimum-investment` | Title now "AIF Minimum Investment: ₹1 Crore, and Who Is Exempt" | None new |

To publish the Category III section after the CA check: delete the line `pendingCaCheck: true,` and merge.

## Added 13 December 2026

Seven tweaks approved by the owner. Preview only until merged.

| Page | Change | Claims to confirm | Who | Source read |
|---|---|---|---|---|
| `/learn/what-is-pms` | First line states the full form, Portfolio Management Service | None | – | – |
| `/us-tax/form-8621` | New section "What each part of the form covers" | The six part titles and what each is for (Part I summary; II elections; III QEF income; IV mark-to-market; V distributions and disposals under the default regime; VI status of earlier deferral elections) | CPA | IRS Instructions for Form 8621, Rev. December 2025, read 13 December 2026 |
| `/us-tax/pfic-tax-rate` | New opening section "How are PFIC gains taxed?" **Hidden on the live site until the CPA clears it** (flag `pendingCaCheck` in `lib/content/usTax.ts`) | (1) Ordinary income, not capital gain, unless an election applies. (2) By default the gain is spread evenly over the holding period, each earlier year taxed at that year's highest ordinary rate, with interest. (3) An election changes timing and does not produce long-term capital gain | CPA | Restates the page's existing text; no figure quoted |
| `/us-tax/form-8802` | New section "How the fee is paid, and how long to allow" | (1) Not processed until the user fee is paid; fee non-refundable. (2) Payable online through Pay.gov, with a copy of the form uploaded. (3) The form is still filed by mail or fax. (4) The IRS asks applicants to apply ahead and states a lead time | CPA | IRS Instructions for Form 8802, Rev. October 2026, read 13 December 2026. No amounts or day counts printed |
| `/nri/kuwait` | New answer "Can I start a SIP in an Indian mutual fund from Kuwait?" | (1) A SIP runs from an NRE or NRO account once records show non-resident status. (2) Each instalment has its own cost and its own twelve-month holding period. (3) Acceptance of a Kuwait resident is each fund house's decision | CA | **Not read at source.** General position, consistent with the site's NRE/NRO page |
| `/gift-city/funds-list` | Title "GIFT City Funds in India: The List by Category"; H1 "GIFT City funds in India: what is available?" | None | – | – |
| `/learn/aif-minimum-investment` | New section "Is the minimum lower for a credit or debt AIF?" | ₹1 crore applies to every category and strategy; no lower minimum for credit or debt funds; same exceptions (employees and directors at ₹25 lakh, accredited investors exempt) | CA | SEBI (Alternative Investment Funds) Regulations, 2012, **regulation 10(c)**, as last amended 14 July 2026, read on sebi.gov.in 13 December 2026 |

To publish the PFIC section after the CPA check: delete its `pendingCaCheck: true,` line and merge.

## Status change, 13 December 2026

The owner instructed that both hidden sections go live without waiting for review:

- `/us-tax/pfic-tax-rate`, "How are PFIC gains taxed?" – **live, NOT yet checked by a CPA.**
- `/learn/aif-categories-explained`, "How is a Category III AIF taxed?" – **live, NOT yet checked by a CA.**

The notes above saying these are hidden on the live site no longer apply. The claims to confirm are unchanged and remain listed above. The `pendingCaCheck` flag still exists in the code for future use; no section currently carries it.

## Copy fixes, 13 December 2026

- `/uk-tax/hmrc-reporting-funds-list`: the method note printed the August file's row count (1,24,141). It now prints the 4 November 2026 file's count, 1,25,908, from the single constant `HMRC_FILE_ROWS`. The intro's "more than 125,000" was already right and is unchanged.
- `/gift-city`: "A currency hedge that pays" is now "A currency hedge"; the LRS limit reads "US $250,000 per person per financial year".

## Preview batch, 27 December 2026

On the preview branch only. Three parts: 24 page fixes, a second booking box on the HMRC list page, and eight new pages (six treaty pages, FBAR, excess reportable income). Germany and Australia treaty pages were not built: see "Not built".

### Page fixes – what was skipped, and why

| # | Request | Outcome |
|---|---|---|
| 7 | `/learn/what-is-aif`: full form in the opening line | Opening line already had it (9 December). Added to the search description |
| 10 | `/learn/what-is-pms`: full form in the first line | Already there (13 December). "What is PMS?" added to the first line and the search description |
| 13 | `/us-tax/form-8621`: what happens if the form is not filed | **Skipped.** The page already has "The year never closes until you file" and the question "What if I have never filed one?", both pointing to a CPA |
| 14 | `/learn/tax-residency-certificate-uae`: 183-day rule first | Done by reordering existing sentences. **Not re-checked against UAE government sources today**: tax.gov.ae did not respond on 27 December 2026. The page's sources were read when it was written |
| 4 | HMRC list: check against the latest file | Done. HMRC's file published 7 December 2026 (20261204_Master-Weblist, 1,26,677 share-class rows) was parsed. The India rows are identical to November's: 19 parent funds, 71 share classes, 6 GIFT City or IFSC. Dates on the page now read 7 December 2026 |

All other fixes were made as asked.

### For CA check – Indian tax and regulation

| Page | Line | Basis |
|---|---|---|
| `/tax`, new box "How debt and credit AIFs are taxed" | Most private credit and debt AIFs are Category II and pass-through; interest is taxed at slab rate; the fund deducts tax before paying; gains follow the underlying asset; a Category III debt strategy is typically taxed inside the fund | Restates the schedule already on `/tax`. No new rate |
| `/learn/what-is-aif`, "How an AIF works" | Private placement; ₹1 crore commitment; drawdowns; units, NAV and reports; exits over years or exit windows; pass-through for Categories I and II, fund-level for Category III | Restates the rest of the same page |
| `/learn/pms-vs-mutual-fund`, table | Mutual fund: an expense ratio taken inside the fund; tax paid on redemption. PMS: a flat fee or a lower fee plus profit share; tax paid each year on each sale | The tax rows restate the page. **The mutual fund "expense ratio" line is general knowledge, not read at source** |
| All six treaty pages | "India's own rate on dividends paid to a non-resident is 20%, before surcharge and cess. India applies the treaty rate or its own rate, whichever is lower." | 20%: Income-tax Act, 2025 as enacted (Indian Kanoon copy), as already used on the `/nri` guides. "Whichever is lower": **not read at source**; supplied by the SEO desk |
| All six treaty pages | Claiming relief needs a residency certificate, Form 41 (formerly Form 10F) filed online, and a PAN or non-resident registration; over-deducted tax comes back only through an Indian return | Income-tax e-filing portal, Form 41 user manual, as already used on the site |

### For CA check – treaty rates (read at source on 27 December 2026)

Every figure below was read in the agreement's own text on a government website.

| Page | Dividends | Interest | Capital gains | Source read |
|---|---|---|---|---|
| `/tax-treaty/india-us` | 15% (company with at least 10% of voting stock); 25% otherwise | 10% (bank or similar institution loans); 15% otherwise | Each country under its own law | IRS copy of the treaty, Articles 10, 11, 13; credit, Article 25 |
| `/tax-treaty/india-singapore` | 10% (company with at least 25% of shares); 15% otherwise | 10% (bank or similar); 15% otherwise | Shares bought on or after 1 April 2017: India may tax. Earlier shares: Singapore only. Fund units: residual paragraph, tribunal readings | IRAS consolidated text with the 2016 Protocol, Articles 10, 11, 13 |
| `/tax-treaty/india-uk` | 10% general; 15% for dividends from tax-exempt property investment vehicles | 15% general; 10% to a bank | Each country under its own law | GOV.UK text as amended in 2013, Articles 11, 12, 14; credit, Article 24 |
| `/tax-treaty/india-canada` | 15% (company controlling at least 10% of voting power); 25% otherwise | 15% | May be taxed in both countries | Government of Canada treaty text, Articles 10, 11, 13 |
| `/tax-treaty/india-hong-kong` | 5% | 10% (royalties 10%, fees for technical services 10%) | India may tax shares; other property taxed by each side under its own law | Hong Kong IRD synthesised text, Articles 10 to 14 |
| `/tax-treaty/india-uae` | **Not printed** | **Not printed** | India may tax gains on Indian company shares; fund units argued under the residual article (tribunal level, contested) | Gains and residence as already verified for `/nri/uae`. Rates: see below |

Two differences from the SEO desk's notes, both on the treaty text:
- **Canada, gains:** the note said the treaty lets India tax gains on shares of Indian companies. The text says gains on any property "may be taxed in both Contracting States". The page follows the text.
- **US and Canada, dividends:** an individual falls under the 25% ceiling, which is above India's own 20%, so the treaty does not lower an individual's dividend rate. The pages say so.

### For CPA or home-country adviser check

| Page | Line | Source read |
|---|---|---|
| `/us-tax/fbar-for-indian-accounts` | $10,000 aggregate at any time in the calendar year; US persons with a financial interest or signature authority; bank accounts, securities accounts and mutual funds are financial accounts; due April 15 with automatic extension to October 15; filed on FinCEN's BSA E-Filing System, not with the tax return; spouse exception with Form 114a | IRS FBAR page (last reviewed 30 July 2026) and IRS Publication 5569. **FinCEN's own instructions were not reachable**, so the demat and fund lines rest on the IRS guide's list of account types |
| `/us-tax/fbar-for-indian-accounts` | "NRE and NRO savings accounts and fixed deposits count"; "an Indian demat and trading account" is a securities account | **My reading** of the IRS account categories, not an IRS statement about Indian accounts |
| `/uk-tax/excess-reportable-income` | Excess of reported income over distributions is treated as an additional distribution (opaque fund) or additional income (transparent fund); treated as made on the fund distribution date, six months after the reporting period ends, to holders at period end; late reports: best estimate, then amend | Offshore Funds (Tax) Regulations 2009, regulation 94, on legislation.gov.uk; HMRC IFM13222 and IFM12536 |
| `/tax-treaty/india-us` | US taxes citizens and residents on worldwide income; credit for Indian tax; pooled Indian funds usually PFICs; FBAR, Form 8938, Form 8621 | Treaty Article 25; otherwise restates the `/us-tax` pages |
| `/tax-treaty/india-uk` | Non-reporting fund gain taxed as income at up to 45%; PMS outside the offshore fund rules; certificate of residence from HMRC | Restates `/nri/uk` and `/uk-tax`; certificate: GOV.UK guidance page |
| `/tax-treaty/india-canada` | Worldwide income; half of a capital gain taxable; foreign tax credit limited to the lower of Indian tax and Canadian tax on that income; offshore investment fund property rule; Form T1135 above CAD 100,000 | Restates `/nri/canada`. **The name of the Canadian residency certificate was not confirmed**: canada.ca did not respond, so the page says "a residency certificate from the Canadian tax authority" |
| `/tax-treaty/india-singapore` | Singapore does not generally tax gains on shares and financial instruments; IRAS Certificate of Residence | Restates `/nri/singapore` |
| `/tax-treaty/india-hong-kong` | Territorial basis; capital gains excluded from profits tax; Certificate of Resident Status on Form IR1314B | Restates `/nri/hong-kong` |
| `/tax-treaty/india-uae` | No UAE tax on an individual's personal investment income; 183 days in the calendar year for treaty residence; TRC from the Federal Tax Authority through EmaraTax | Restates `/nri/uae` and the UAE TRC page |

### Not built, or left out

| Item | Why |
|---|---|
| `/tax-treaty/india-germany` | No official copy of the agreement and no German government source was reachable from the build environment (the Bundesfinanzministerium site is not on its allowed list). The desk's 10% / 10% rates could not be checked, so nothing was built |
| `/tax-treaty/india-australia` | Same: the ATO, the Australian Treasury and AustLII are not on the allowed list. The desk's 15% / 15% rates could not be checked |
| India–UAE dividend and interest rates | tax.gov.ae and mof.gov.ae did not return the agreement text on 27 December 2026. The desk's 10% and 5% / 12.5% figures are therefore not on the page |
| India's "Tax Rates – DTAA v. Income-tax Act" table | incometaxindia.gov.in refuses automated readers. It was not used for any figure |
