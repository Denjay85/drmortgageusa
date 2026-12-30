# Mortgage Escrow Waivers in Florida

## Release candidate, December 29, 2026

- Ordered item 86; pending until the exact public article, archive API, rendered archive and sitemap all match. Job `25c32367948c`, standing authorization checked in SOUL.md. Dedicated `automation/blog-index-publisher` branch, fetch/push origin `github.com/Denjay85/drmortgageusa`, target `main`.
- Starting HEAD, fetched `origin/main` and independent GitHub `main` matched at `9a0c730a61b8979c168194c3574093168e62e8c8` after a clean mandatory preflight and fast-forward check. The two later maintenance commits since the December 26 release are not articles. The prior receipt hashes matched. December 29 is the third New York calendar day after the December 26 publication. Candidate absent from other drafts, Git history, API and sitemap; candidate route returned HTTP 404 before release. The existing escrow shortage and insurance renewal articles address different decisions.
- Expected title: `Mortgage Escrow Waivers in Florida | Dr.MortgageUSA Blog`. Canonical: https://drmortgageusa.com/blog/mortgage-escrow-waiver-florida.
- Voice PASS: opens on the smaller payment a buyer sees, shows the line items to compare, and explains why an imminent bill requires a different budget than annual averaging. The Orlando resale example is illustrative, not a local market claim.
- Trigger-term compliance: PASS, no triggering number used. No rate, APR, payment amount, down payment, loan duration, savings promise, eligibility assurance or legal/tax advice. Fannie Mae example limited to its own guide. Educational brand and licensed mortgage company remain distinct; author Dennis Ross individual NMLS 2018381 and Home1st Lending, LLC company NMLS 1418. This check is not formal company approval.

## Primary sources checked December 29, 2026

1. [CFPB escrow account explainer](https://www.consumerfinance.gov/ask-cfpb/what-is-an-escrow-or-impound-account-en-140/), parsed (reviewed November 9, 2026). Servicer collects escrowed amounts and pays covered bills; direct-pay owners must budget for them.
2. [CFPB Loan Estimate explainer](https://www.consumerfinance.gov/owning-a-home/loan-estimate/), parsed. Projected Payments and amounts outside escrow on page one; page two closing-cost breakdown, upfront homeowners insurance and estimated cash to close. Comparison instructions do not quote a loan.
3. [Fannie Mae Selling Guide B2-1.5-04, Escrow Accounts](https://selling-guide.fanniemae.com/sel/b2-1.5-04/escrow-accounts), parsed (section dated April 1, 2020, retrieved from current official guide). Lenders may offer certain waivers subject to the guide and law; lender waiver policy cannot be based solely on loan-to-value and must consider ability to meet lump-sum obligations. No lender overlays, numeric thresholds or other programs represented.
4. [Florida Department of Revenue taxpayer guide](https://floridarevenue.com/property/Pages/Taxpayers.aspx), parsed. Annual tax bill cycle and assessed-value context for a new owner; no deadline, exemption or tax advice claimed.
5. [Orange County Tax Collector, Viewing and Paying Your Property Taxes](https://octaxcol.com/taxes/about-property-tax/paying-your-property-taxes/), parsed through official canonical after initial legacy URL returned 404. Confirms local parcel and bill verification. No fee, discount or dated deadline used.

## Release gates

- Initial deterministic draft checks: exact 56-character title, 155-character description, canonical and OG/Twitter metadata, valid BlogPosting schema and canonical person/company IDs, four source references, six internal links HTTP 200, disclosure and CTA, no banned punctuation or numerical trigger terms. Article draft SHA-256 `9f712bb8c8c01e2b86bbe5b3464d1747647a25c908568f79aa9e12ec24d342b7`.
- Prior article reconfirmed HTTP 200 with exact title and canonical, matching substantive body/schema, exact API and sitemap entries, and a visible heading and link in Puppeteer on the current `/blog` Latest guides surface. The first observer compared presentation markup and then targeted the retired `article h2` archive markup; those local probes were corrected to account for the site wrapper and `a.story`/`h3` card, then passed without changing the site.
- Release scope: new article, rebuilt index and sitemap, matching draft and this proof. No queue change before required live readback.
