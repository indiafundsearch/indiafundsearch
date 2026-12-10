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
