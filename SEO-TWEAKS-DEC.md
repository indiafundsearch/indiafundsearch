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
