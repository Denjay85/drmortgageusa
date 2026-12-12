# Refinance Break-Even in Florida

## December 11, 2026 prepush release proof

- Queue item 81. Standing authorization confirmed in SOUL.md. Dedicated branch `automation/blog-index-publisher`, verified origin `github.com/Denjay85/drmortgageusa`, target `main`. Clean fetched base, local HEAD, origin/main and GitHub refs/heads/main all matched `3efd7c6165f6859e057f08b4c75a414dd23894e9`.
- Item 79 (Closing Disclosure) and item 80 (mortgage payoff) were already reconciled in both queues. December 11 was three calendar days after the December 8 publication in America/New_York. Latest verified public API entry was the December 8 payoff guide; its article, visible archive card and sitemap entry were present. No staged refinance break-even draft, article history, pre-existing exact public route (404), similar API title, exact sitemap entry or rendered archive card was found before release.
- Exact page title: `Refinance Break-Even in Florida | Dr.MortgageUSA Blog`. Canonical: https://drmortgageusa.com/blog/refinance-break-even-florida. Release source and matching draft copies SHA-256: `e99d776fc738da3960e2a7375d3591eb69b3697d34284dd881ffecd153c0bcd7`.
- Dennis voice PASS: leads with the month a homeowner might leave, then shows the cost, cash flow and payoff checks. Trigger-term compliance PASS, no triggering numbers used. No quoted rates, payments, repayment periods, unsupported product terms, forecasts or guarantees. Disclosures and non-guaranteed contact CTA checked. Title length 53, description 155. Exact metadata, BlogPosting identity, Home1st Lending, LLC NMLS 1418, Dennis Ross NMLS 2018381, distinct DrMortgageUSA brand, links, dates, banned spelling/punctuation and article hashes passed. Related articles and contact route returned HTTP 200; the payoff link targets the December 8 publication.

## Primary sources checked December 11, 2026

- [Freddie Mac, Understanding the costs of refinancing](https://myhome.freddiemac.com/refinancing/costs-of-refinancing), parsed: origination and third-party costs, points and financed costs. No generalized cost range carried into the article.
- [CFPB, No-cost or no-closing-cost loans](https://www.consumerfinance.gov/ask-cfpb/is-there-such-a-thing-as-a-no-cost-or-no-closing-loan-or-refinancing-en-141/), parsed: credits may come with a higher rate, and financed costs increase the loan amount.
- [CFPB, Loan Estimate Explainer](https://www.consumerfinance.gov/owning-a-home/loan-estimate/), parsed: principal and interest, mortgage insurance, escrow, loan costs, credits and cash to close. [CFPB, Compare Loan Estimates](https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/), parsed as corroboration: compare lender charges, taxes, insurance, prepaid items and initial escrow separately.
- [CFPB, Regulation X 12 CFR 1024.34(b)](https://www.consumerfinance.gov/rules-policy/regulations/1024/34/#b), current text parsed: remaining escrow may be refunded, netted or credited subject to applicable rules. No timing or refund promised.
- [Freddie Mac, Planning to refinance](https://myhome.freddiemac.com/refinancing/planning-to-refinance), parsed: costs divided by monthly savings is a quick check, not a fit for a cash-out or shorter-term comparison. [Freddie Mac, When Is the Right Time to Refinance?](https://myhome.freddiemac.com/blog/refinancing/when-right-time-refinance), parsed as corroboration: term changes and time in the home. Broken alternate Freddie Mac routes and off-topic CFPB redirects were excluded.
- [CFPB, Regulation Z 12 CFR 1026.24](https://www.consumerfinance.gov/rules-policy/regulations/1026/24/#d), checked for advertising triggers, not cited as borrower guidance.

## Dedicated checkout gates

- `TZ=America/New_York python3 update_blog.py` added exactly one card and one sitemap entry. `git diff --check` passed.
- `PYTHONDONTWRITEBYTECODE=1 uv run --no-project --python 3.11 --with-requirements requirements.txt python3 -m unittest discover -s tests -p 'test_*.py'`: exit 0, 120 run, 12 skipped.
- `node --test tests/*.test.cjs`: exit 0, 64 passed, 0 skipped. `npm --prefix site test`: build and tests exit 0, 18 passed, 0 skipped. Restored only 45 same-run tracked and removed only 12 same-run untracked `site/dist/` build outputs after proving a clean pre-test `site` scope. No dependency or lockfile changes.
- Approved release paths: `blog_posts/refinance-break-even-florida.html`, `blog_posts/index.html`, `sitemap.xml`, `data/blog-drafts/2026-12-11-refinance-break-even-florida.html`, this matching proof, and `data/blog-automation.md`. Item 81 remains explicitly pending until successful live verification.

## Live readback at 19:41:53 EST, December 11, 2026

- The exact approved standalone push advanced GitHub `main` from `3efd7c6165f6859e057f08b4c75a414dd23894e9` to release commit `59e5abb95abee947b84934b2f237255bcd602ae9`, with only the six approved paths above. Clean local HEAD, fetched origin/main and independently observed GitHub refs/heads/main all matched the release SHA.
- Article HTTP 200 on attempt five after four propagation 404s. Bare canonical also returned HTTP 200 without redirect. Exact title: `Refinance Break-Even in Florida | Dr.MortgageUSA Blog`. Exact canonical: https://drmortgageusa.com/blog/refinance-break-even-florida. Live article prose and BlogPosting match the committed source. Live wrapper SHA-256: `4908152e0b4840717a8fa2c8dde24b94a10f6e88c140d42dcb363cbeb816f56f`.
- Cache-busted `/api/blog` HTTP 200, 95 posts. Exactly one matching entry: title `Refinance Break-Even in Florida`; URL `/blog/refinance-break-even-florida`; category `Homeownership`; date `2026-12-11`; exact 155-character description.
- Playwright and Chrome rendered `/blog` HTTP 200 with 95 cards. Exactly one matching visible card with h2 `Refinance Break-Even in Florida` and visible link `/blog/refinance-break-even-florida`. The browser's own archive API request returned HTTP 200 and the matching entry.
- `/sitemap.xml` HTTP 200, one exact canonical entry with `lastmod` `2026-12-11`. Structured readback: `data/blog-drafts/2026-12-11-refinance-break-even-florida-live.json` in the workspace.
- No optional indexing notification sent. No existing IndexNow notifier was found. Google Indexing API does not support ordinary BlogPosting pages. The optional Search Console sitemap resubmission script passes a bearer token in the local process argument list, so it was not used. The public sitemap already contains the exact article.
- Both queues were eligible to mark item 81 published only after this readback. Item 82 remains unchecked.
