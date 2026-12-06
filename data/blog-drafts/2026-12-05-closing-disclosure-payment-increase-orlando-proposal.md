# Why Your Closing Disclosure Payment Went Up

## December 5, 2026 prepush proof

- Queue 79, `closing-disclosure-payment-increase-orlando`. Dennis's August 19 standing authorization was reaffirmed December 5 in SOUL.md. Dedicated branch `automation/blog-index-publisher` started clean at `53b0308fe5a1ffc6fe8874f0b23d49110e37e665`, equal to fetched `origin/main` and independently observed remote `main`. No earlier article release found: the exact public URL returned 404, API lacked the slug, isolated rendered archive had zero matching links, and Git history contained no release at the article path.
- Reused the hash-verified December 2 candidate with refreshed publication and source access dates. Release source SHA-256: `639ad9944220bb6568599c965c2aa876ae96de9fb0031d989a435baf6e762daf`. Exact page title: `Why Your Closing Disclosure Payment Went Up | Dr.MortgageUSA Blog`. Canonical: https://drmortgageusa.com/blog/closing-disclosure-payment-increase-orlando.
- Review PASS: Dennis's direct, buyer-facing comparison of payment lines and practical lender questions. Trigger-term compliance: PASS, no triggering number used. No actual quote, numeric payment scenario, eligibility claim, guarantee or legal/tax advice. Valid BlogPosting JSON-LD, Dennis Ross NMLS 2018381, separate DrMortgageUSA brand and Home1st Lending, LLC NMLS 1418, disclosure and non-guaranteed contact CTA. Title 65 characters and description 154. OG/Twitter, dates, exact anchors, punctuation, prohibited spellings, and copy equality validated. Two related articles and contact route HTTP 200.

## Primary sources, accessed and parsed December 5, 2026

- [CFPB Closing Disclosure explainer](https://www.consumerfinance.gov/owning-a-home/closing-disclosure/): compare with the latest Loan Estimate, check what is paid outside escrow, separate projected monthly payment and upfront costs.
- [CFPB sample Loan Estimate](https://files.consumerfinance.gov/f/201311_cfpb_kbyo_loan-estimate.pdf): page 1 projected-payment columns and components.
- [CFPB sample Closing Disclosure](https://files.consumerfinance.gov/f/201311_cfpb_kbyo_closing-disclosure.pdf): pages 1 to 3, monthly components, Prepaids, Initial Escrow Payment at Closing, and Calculating Cash to Close. No example pricing copied.
- [CFPB principal and interest versus total monthly payment](https://www.consumerfinance.gov/ask-cfpb/on-a-mortgage-whats-the-difference-between-my-principal-and-interest-payment-and-my-total-monthly-payment-en-1941/): escrow, mortgage insurance and separate association dues. Source displayed last reviewed November 20, 2026.

## Dedicated checkout gates

- `python3 update_blog.py`: 93 articles; single exact generated archive link and sitemap entry. Other sitemap changes are the generator's date refresh for the home, archive and static entries.
- `PYTHONDONTWRITEBYTECODE=1 uv run --no-project --python 3.11 --with-requirements requirements.txt python -B -m unittest discover -s tests -p 'test_*.py'`: exit 0, 120 run, 12 skipped.
- `node --test tests/*.test.cjs`: exit 0, 64 passed, 0 skipped. `npm --prefix site test`: exit 0, build and 18 passed, 0 skipped. Only proven test-created build artifacts were restored/removed; no dependency or lockfile changes. `git diff --check` and deterministic article validation passed.
- Allowlist: `blog_posts/closing-disclosure-payment-increase-orlando.html`, `blog_posts/index.html`, `sitemap.xml`, `data/blog-drafts/2026-12-05-closing-disclosure-payment-increase-orlando.html`, this companion proof, and `data/blog-automation.md`. Queue status remains unchecked and explicitly pending until live verification.

## December 5, 2026 published release reconciliation

- Release commit `fa34d2ebdc06e2ca8b24e5d9848b9b0f3f440686` was already on GitHub `main` at run start. Dedicated publisher HEAD and fetched `origin/main` agreed. The release commit has exactly the six allowlisted paths above and passed `git diff HEAD^ HEAD --check`. No second article release was generated or submitted.
- Public article HTTP 200. Exact title: `Why Your Closing Disclosure Payment Went Up | Dr.MortgageUSA Blog`. Exact canonical: `https://drmortgageusa.com/blog/closing-disclosure-payment-increase-orlando`. Source SHA-256: `639ad9944220bb6568599c965c2aa876ae96de9fb0031d989a435baf6e762daf`. Public wrapper differs from release source, but exact article prose and JSON-LD match; fetched HTTP body SHA-256: `cb5a216adb46b3f3e62f753dcb549651e583e7ebe7dff8c23c41a320f6ed2e49`.
- Cache-busted `/api/blog` HTTP 200: 93 posts, exactly one matching entry: `Why Your Closing Disclosure Payment Went Up`, `/blog/closing-disclosure-payment-increase-orlando`, `Buying`, `2026-12-05`. Isolated Playwright readback of `/blog` HTTP 200: exactly one visible article card with that exact heading and visible link. Public `/sitemap.xml` HTTP 200: one exact canonical entry, `lastmod` `2026-12-05`.
- Same-run source checks: both CFPB explainers and both CFPB sample forms above parsed again. Same-run full Python site suite via the isolated command above: exit 0, 120 run, 12 skipped. Deterministic metadata, CTA, disclosure, internal links, spelling, punctuation, structured identity, article hash and draft equality passed. Shared site chrome is unchanged and outside release scope.
- Queue 79 reconciled after live verification. Three-calendar-day cadence: next topic not due before December 8, 2026 (America/New_York). Optional indexing not attempted during reconciliation; the live sitemap exposes the page.
