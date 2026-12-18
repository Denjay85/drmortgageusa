// Read the actual Flask feed from stdin. Invoked by tests/test_guide_search.py.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildIndex, search } from "../app/blog/search.ts";

const posts = JSON.parse(readFileSync(0, "utf8"));
const index = buildIndex(posts);
const checks = [
  ["what is an irrrl", "irrrl-va-streamline", "What Is the IRRRL?"],
  ["va loan irrrl", "irrrl-va-streamline", "What Is the IRRRL?"],
  ["VA URL", "irrrl-va-streamline", "What Is the IRRRL?"],
  ["IRRL", "irrrl-va-streamline", "What Is the IRRRL?"],
  ["va refinance", "irrrl-va-streamline"],
  ["va loan refinance", "irrrl-va-streamline"],
  ["Refinance va loan", "irrrl-va-streamline"],
  [
    "how soon can i refinance my VA loan",
    "irrrl-va-streamline",
    "IRRRL Eligibility Requirements",
  ],
  ["can I use my VA loan a second time?", "va-loan-entitlement-more-than-once"],
  ["what is bonus entitlement", "va-loan-entitlement-more-than-once"],
  ["what is DTI", "debt-to-income-ratio"],
  [
    "how much does an appraisal cost?",
    "closing-costs-florida-explained",
    "Appraisal Fee",
  ],
  ["What if my appraisal comes in low?", "orlando-appraisal-gap-options"],
  ["can my parents help with my down payment?", "florida-mortgage-gift-funds"],
  ["cash to close", "florida-mortgage-reserves"],
  ["self-employed income", "florida-self-employed-borrower"],
  ["how much of my 1099 income will count", "how-to-qualify-mortgage-1099"],
  ["why did my mortgage payment go up", "florida-escrow-shortage"],
  ["condo reserves", "orlando-condo-dues"],
  ["solar lease", "leased-solar-panels"],
  ["refi break even", "refinance-break-even"],
  ["how do i get rid of PMI", "remove-pmi"],
  ["first time home buyer", "first-time-homebuyer"],
  ["can i buy a house with no money down", "buy-home-orlando-no-down-payment"],
  ["VA condo approval", "va-approved-condos"],
  ["should i buy points", "how-to-compare-mortgage-quotes"],
  ["can i use a VA loan to build a house?", "va-one-time-close-construction"],
  ["what is a loan estimate", "how-to-read-loan-estimate"],
];
for (const [query, slug, heading] of checks) {
  const first = search(index, query)[0];
  assert.ok(
    first?.post.url.startsWith("/blog/" + slug),
    query + " → " + first?.post.url,
  );
  if (heading) assert.equal(first.hits[0]?.heading, heading, query);
}
const followUps = [
  [
    "Will shopping around hurt my credit?",
    "mortgage-shopping-credit-inquiries",
  ],
  ["The seller wants to stay after closing", "orlando-seller-rent-back"],
  ["Can the seller pay my closing costs?", "how-seller-concessions"],
  ["Can my wife use my VA benefit if I die?", "va-loan-surviving-spouses"],
  ["Is it safe to wire money to the title company?", "mortgage-wire-fraud"],
];
for (const [query, slug] of followUps) {
  assert.ok(
    search(index, query)[0]?.post.url.startsWith("/blog/" + slug),
    query,
  );
}
for (const p of posts)
  assert.equal(search(index, p.title)[0]?.post.url, p.url, p.title);
const quoted = search(index, '"VA-to-VA refinance"');
assert.ok(quoted.length);
for (const { hits } of quoted)
  assert.ok(
    hits.every((p) => /va.to.va refinance/i.test(p.text + " " + p.heading)),
  );
for (const term of [
  "what are mortgage rates today",
  "Can you tell me what I qualify for?",
  "how can i find out what my rate is today",
  "how much will I qualify for",
  "crypto wallet",
  '"irrl"',
]) {
  assert.equal(search(index, term).length, 0, term);
}
assert.ok(search(index, "IRRRL", "Refinancing").length);
assert.ok(search(index, "IRRRL", "VA loans").length);
assert.equal(search(index, "IRRRL", "VA loans", "1999-03").length, 0);
console.log(
  checks.length +
    followUps.length +
    " buyer questions, " +
    posts.length +
    " titles.",
);
