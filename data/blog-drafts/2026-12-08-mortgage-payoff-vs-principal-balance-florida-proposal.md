# Mortgage Payoff vs. Balance in Florida

## December 8, 2026 prepush release proof

- Queue 80, `mortgage-payoff-vs-principal-balance-florida`. Dennis's standing authorization was reaffirmed December 5. The dedicated branch `automation/blog-index-publisher` started clean and fast-forwarded; HEAD, fetched origin/main and independently observed GitHub `refs/heads/main` all matched `3d169264db1582abec04e0b2cc9a4d414688fc05`. December 8 in America/New_York is three calendar days after the December 5 verified release. Item 79 was reconciled in both queues and independently verified again in the public article, JSON-LD, API, rendered archive and sitemap. Item 80 showed no Git history at the exact path, HTTP 404, no matching API or sitemap entry and no rendered archive card before release. No complete item 80 draft was found.
- Exact page title: `Mortgage Payoff vs. Balance in Florida | Dr.MortgageUSA Blog`. Canonical: https://drmortgageusa.com/blog/mortgage-payoff-vs-principal-balance-florida. Release source and both drafts SHA-256: `6a132207b419bf6759567814306da1483f1447288071293225e1692c947d7b36`.
- Dennis voice review PASS: leads with the mistake a seller could make, then gives the payoff date, document and closing-agent questions. Trigger-term compliance: PASS, no triggering number used. The federal response window is a procedural deadline, not a period of repayment. No quote, eligibility claim, fabricated figure, guarantee, or legal or tax advice. Verified single BlogPosting with Dennis Ross and NMLS 2018381, distinct DrMortgageUSA brand and canonical Home1st Lending, LLC organization NMLS 1418, disclosures and a non-guaranteed contact CTA. Title 60 characters and description 158. Deterministic checks passed for metadata, dates, internal anchors, prohibited spelling and punctuation, schema, and exact hashes. Both related posts and the contact route returned HTTP 200.

## Primary sources checked December 8, 2026

- [CFPB, payoff amount versus current balance](https://www.consumerfinance.gov/ask-cfpb/what-is-a-payoff-amount-and-is-it-the-same-as-my-current-balance-en-205/), parsed: accrued interest through the relevant date and possible unpaid charges. Source last reviewed August 28, 2026.
- [CFPB, Regulation Z 12 CFR 1026.36(c)(3) and official interpretation](https://www.consumerfinance.gov/rules-policy/regulations/1026/36/#c-3), current text parsed: accurate payoff as of a specified date, general written-request deadline, express exceptions, and servicer verification/request procedures.
- [CFPB, Regulation X 12 CFR 1024.34(b)](https://www.consumerfinance.gov/rules-policy/regulations/1024/34/#b), current text parsed: remaining escrow generally refunded; official interpretation allows netting. Article doesn't promise a refund, quote a refund timeline or advise subtracting escrow manually.
- [FBI Internet Crime Complaint Center, Business Email Compromise](https://www.ic3.gov/CrimeInfo/BEC), parsed: verify changed payment details through a separate channel. An archived CFPB article and an obsolete 404 route were excluded as sources.

## Dedicated checkout gates

- `python3 update_blog.py`: found 94 articles. Diff contains exactly one additional generated archive card and one additional sitemap entry.
- `PYTHONDONTWRITEBYTECODE=1 uv run --no-project --python 3.11 --with-requirements requirements.txt python3 -m unittest discover -s tests -p 'test_*.py'`: exit 0, 120 run, 12 skipped.
- `node --test tests/*.test.cjs`: exit 0, 64 passed, 0 skipped. `npm --prefix site test`: build succeeded, exit 0, 18 passed, 0 skipped. Restored 45 tracked and removed 12 untracked site build outputs, all proven same-run by empty site diff before build. No lockfile or dependency changes. `git diff --check` passed.
- Exact release allowlist: `blog_posts/mortgage-payoff-vs-principal-balance-florida.html`, `blog_posts/index.html`, `sitemap.xml`, `data/blog-drafts/2026-12-08-mortgage-payoff-vs-principal-balance-florida.html`, this companion proof and `data/blog-automation.md`. Queue stays unchecked, pending live verification.

## Live readback at 19:33:01 EST, December 8, 2026

- Exact approved standalone push advanced GitHub `main` from `3d169264db1582abec04e0b2cc9a4d414688fc05` to `17cd889aa67f029cd166d0fe1cadf2fc3894ab31`, changing only the six paths above. Local HEAD, fetched `origin/main`, and independently read remote `refs/heads/main` matched; worktree clean.
- Article HTTP 200 on the fourth bounded propagation attempt; the first three returned 404. Exact title: `Mortgage Payoff vs. Balance in Florida | Dr.MortgageUSA Blog`. Exact canonical: `https://drmortgageusa.com/blog/mortgage-payoff-vs-principal-balance-florida`. Live article prose HTML and BlogPosting match the committed source. Public wrapper SHA-256: `cd2714531504540f50a3bfa27ff497b6c925c02f3036c61ffb2fe32281b5acb2`.
- Cache-busted `/api/blog` HTTP 200, 94 posts. Exactly one matching entry: title `Mortgage Payoff vs. Balance in Florida`; URL `/blog/mortgage-payoff-vs-principal-balance-florida`; category `Buying`; date `2026-12-08`; exact 158-character description matches the source metadata.
- Playwright/Chrome rendered `/blog` HTTP 200. Exactly one matching article card with visible h2 `Mortgage Payoff vs. Balance in Florida` and visible href `/blog/mortgage-payoff-vs-principal-balance-florida`. The browser also fetched the archive API successfully.
- `/sitemap.xml` HTTP 200, one exact canonical entry with `lastmod` `2026-12-08`.
- Only after these readbacks, item 80 was marked published in both queue files; item 81 remains unchecked. No optional indexing notifications submitted: no supported IndexNow script found, ordinary BlogPosting is outside the Google Indexing API scope, and the published sitemap was verified. No repeat article push.
