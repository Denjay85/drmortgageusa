import type { BlogPost } from "./posts";

type Passage = { id: string; heading: string; text: string };
export type Guide = BlogPost & { passages?: Passage[] };

const stop = new Set(
  "a an the it its of is are was were i im my me your you our for by on or and how what whats to do does did this that from at have need can could will would should with in about get if want be as much when why where which who am has already start as soon goes going any using use know tell please help there work works guide guides explained florida orlando home homes mortgage mortgages loan loans 2026".split(
    " ",
  ),
);

const aliases: Record<string, string> = {
  refinancing: "refinance",
  refinanced: "refinance",
  refi: "refinance",
  refis: "refinance",
  irrl: "irrrl",
  irrrrl: "irrrl",
  irrr: "irrrl",
  veteran: "va",
  spouses: "spouse",
  wife: "spouse",
  husband: "spouse",
  wiring: "wire",
  wired: "wire",
  wires: "wire",
  concessions: "concession",
  veterans: "va",
  condos: "condo",
  condominium: "condo",
  condominiums: "condo",
  payments: "payment",
  fees: "fee",
  costs: "cost",
  charges: "fee",
  credits: "credit",
  scores: "score",
  parents: "gift",
  parent: "gift",
  gifts: "gift",
  gifted: "gift",
  mom: "gift",
  dad: "gift",
  reserves: "reserve",
  assessments: "assessment",
  panels: "panel",
  taxes: "tax",
  rates: "rate",
  inspections: "inspection",
  documents: "documentation",
  qualifications: "eligibility",
  qualify: "eligibility",
  requirements: "eligibility",
  eligible: "eligibility",
  qualifies: "eligibility",
  twice: "reuse",
  again: "reuse",
  leasing: "lease",
  leased: "lease",
  higher: "increase",
  jumped: "increase",
  jump: "increase",
  increased: "increase",
  appraisals: "appraisal",
  lenders: "lender",
  cosigner: "cosign",
  cosigning: "cosign",
  deposits: "deposit",
  inquiries: "inquiry",
  downpayment: "down",
  paycheck: "income",
  renewals: "renewal",
  renew: "renewal",
  docs: "documentation",
  paperwork: "documentation",
  funds: "fund",
  changes: "change",
  refinace: "refinance",
  refinane: "refinance",
  morgage: "mortgage",
  mortage: "mortgage",
};
export function plain(s: string) {
  return s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
function normalize(s: string) {
  return plain(s)
    .replace(/\bshopping around\b/g, "shopping")
    .replace(
      /\b(?:damage|hurt|lower|affect) (?:my |your )?credit\b/g,
      "credit inquiry",
    )
    .replace(
      /\b(?:stay|remain|live) (?:in the (?:home|house) )?after closing\b/g,
      "rent back",
    )
    .replace(/\b(?:seller|sellers) (?:wants|want|needs|need) to\b/g, "seller")
    .replace(
      /\bsellers? (?:pay|cover|paying|pays|covers) (?:my |the |our )?closing costs\b/g,
      "seller concession",
    )
    .replace(
      /\b(?:if i die|after i die|if i pass away|after my death)\b/g,
      "surviving",
    )
    .replace(
      /\b(?:before you send money|safe to wire(?: money| funds)?|wire money|wire funds|wiring money)\b(?: to (?:the )?title company)?/g,
      "wire fraud",
    )
    .replace(/\bfirst time home buyers?\b/g, "first time homebuyer")
    .replace(/\b(?:no money|nothing|zero money) down\b/g, "zero down")
    .replace(
      /\b(?:cash (?:will |do )?i need to close|cash do i bring to closing)\b/g,
      "cash to close",
    )
    .replace(/\b(?:goes|went|going|go) up\b/g, "increase")
    .replace(
      /\b(?:how soon|how long (?:do i have to |must i )?wait)\b(?=.*\b(?:refinance|refi|irrrl)\b)/g,
      "",
    )
    .replace(/\b(?:moving|move) (?:out|after|before)\b/g, "occupancy")
    .replace(/\b(?:house|houses)\b/g, "home")
    .replace(
      /\b(?:va (?:url|earl)|i r r r l|interest rate reduction (?:refinance )?loan)\b/g,
      "va irrrl",
    )
    .replace(/\b(?:second time|more than once|another va|re use)\b/g, (m) =>
      m === "another va" ? "reuse va" : "reuse",
    )
    .replace(
      /\b(?:job change|chang(?:e|ing|ed) jobs?|switch(?:ing)? jobs?)\b/g,
      "employment change",
    )
    .replace(
      /\b(?:self employed|work for myself|own (?:a|my) business)\b/g,
      "selfemployed",
    )
    .replace(/\b(?:private mortgage insurance)\b/g, "pmi")
    .replace(/\b(?:down payment assistance)\b/g, "dpa")
    .replace(/\b(?:debt to income(?: ratio)?)\b/g, "dti")
    .replace(/\b(?:break even|breakeven)\b/g, "breakeven")
    .replace(/\b(?:pre approval|preapproved|preapprovals)\b/g, "preapproval")
    .replace(/\b(?:co signer|co sign)\b/g, "cosign")
    .replace(/\b(?:cash to close|bring to closing)\b/g, "cashtoclose")
    .replace(/\b(?:no|zero|0) down(?: payment)?\b/g, "zerodown")
    .replace(/\b(?:get rid of|drop|cancel) pmi\b/g, "remove pmi")
    .replace(
      /\b(?:how much (?:is|does) (?:an? )?appraisal|appraisal (?:fee|cost))\b/g,
      "appraisal fee",
    );
}
function tokens(s: string) {
  return normalize(s)
    .split(" ")
    .map((w) => (Object.hasOwn(aliases, w) ? aliases[w] : w))
    .filter((w) => w && !stop.has(w));
}

export const topics = [
  "All topics",
  "Buying",
  "VA loans",
  "Refinancing",
  "Condos",
  "Income",
  "Homeownership",
];
function subjects(post: Guide) {
  const words = plain(post.title + " " + post.url);
  const tags = ["All topics"];
  if (/\b(va|irrrl|veterans)\b/.test(words)) tags.push("VA loans");
  if (/refinanc|irrrl|recast|cash out/.test(words)) tags.push("Refinancing");
  if (/condo/.test(words)) tags.push("Condos");
  if (
    /income|self employed|bank statement|1099|employment|asset depletion|dscr/.test(
      words,
    )
  )
    tags.push("Income");
  if (
    /escrow|payoff|insurance|pmi|servicing|principal|payment|equity|homestead|taxes/.test(
      words,
    ) ||
    post.category === "Homeownership"
  )
    tags.push("Homeownership");
  if (
    tags.length === 1 ||
    post.category === "Buying" ||
    /buy|closing|down payment|approval|appraisal|condo/.test(words)
  )
    tags.push("Buying");
  return tags;
}

function field(value: string) {
  return { text: plain(value), words: new Set(tokens(value)) };
}
export function buildIndex(posts: Guide[]) {
  const counts = new Map<string, number>();
  const entries = posts.map((post) => {
    const title = field(post.title),
      intro = field(post.description);
    const sections = (post.passages || []).map((p) => ({
      p,
      heading: field(p.heading),
      body: field(p.text),
    }));
    const all = new Set([
      ...title.words,
      ...intro.words,
      ...sections.flatMap((s) => [...s.heading.words, ...s.body.words]),
    ]);
    for (const w of all) counts.set(w, (counts.get(w) || 0) + 1);
    return { post, title, intro, sections, all, tags: subjects(post) };
  });
  return { entries, counts };
}

// An article cannot quote a current rate or determine an individual approval.
export function personalRequest(input: string) {
  const text = plain(input);
  if (
    /\brates?\b/.test(text) &&
    /\b(todays?|right now|current|live)\b/.test(text) &&
    !/\b(lock|locked|compare|lower)\b/.test(text)
  )
    return "rate";
  if (
    /\b(?:do|will|would|can) i qualify for (?:an? )?(?:fha|va|conventional|usda)(?: loan)?$/.test(
      text,
    )
  )
    return "qualification";
  if (
    /\bhow much (?:can|will|do|would|could) i (?:borrow|qualify for|afford)\b/.test(
      text,
    ) ||
    /\b(?:what i qualify for|(?:do|can|will|would) i qualify)$/.test(text)
  )
    return "qualification";
  return "";
}

export function search(
  index: ReturnType<typeof buildIndex>,
  query: string,
  topic = "All topics",
  month = "",
) {
  const phrase = plain(query);
  // Unfinished words act like Find on Page while a reader is typing.
  const partial =
    /^[a-z]{4,}$/.test(phrase) && !index.counts.has(tokens(query)[0]);
  const exact = /^["“].+["”]$/.test(query.trim()) || partial;
  if (!exact && personalRequest(phrase)) return [];
  const comparing = !exact && /\b(?:vs|versus)\b/.test(phrase);
  let words = [...new Set(tokens(query))];
  // A fee is the wording in many guides for what a buyer calls a cost.
  if (words.includes("appraisal"))
    words = words.map((w) => (w === "cost" ? "fee" : w));
  if (comparing) words = words.filter((w) => w !== "vs" && w !== "versus");
  const timing =
    /\b(?:how soon|how long|wait|seasoning)\b/.test(phrase) &&
    words.some((w) => w === "irrrl" || w === "refinance");
  const concept = words.filter((w) => w !== "va").join(" ");
  // Rare terms such as IRRRL should carry more weight than common words like payment.
  const weights = words.map(
    (w) =>
      1 +
      Math.log((index.entries.length + 1) / ((index.counts.get(w) || 0) + 1)),
  );
  const total = weights.reduce((a, b) => a + b, 0);
  const literal =
    exact ||
    !words.length ||
    phrase.includes(" ") ||
    !index.counts.has(words[0]);
  const matches = (s: string) =>
    exact
      ? s.includes(phrase)
      : literal && (" " + s + " ").includes(" " + phrase + " ");
  const score = (f: ReturnType<typeof field>) =>
    words.reduce((n, w, i) => n + (f.words.has(w) ? weights[i] : 0), 0);
  const results = [];
  for (const { post, title, intro, sections, all, tags } of index.entries) {
    if (!tags.includes(topic) || !post.date.startsWith(month)) continue;
    if (!phrase) {
      results.push({ post, tags, score: 0, hits: [] as Passage[] });
      continue;
    }
    const coverage = words.reduce(
      (n, w, i) => n + (all.has(w) ? weights[i] : 0),
      0,
    );
    if (
      comparing &&
      !words.every((w) => title.words.has(w)) &&
      !sections.some((s) => matches(s.heading.text) || matches(s.body.text))
    )
      continue;
    const titleHit = matches(title.text);
    const directTitle =
      title.text === phrase ||
      title.text.startsWith(phrase + " ") ||
      title.text.startsWith(phrase.replace(/s$/, "") + " ");
    if (
      total &&
      coverage < total * 0.56 &&
      !titleHit &&
      !exact &&
      !matches(intro.text) &&
      !sections.some(
        ({ body, heading }) => matches(body.text) || matches(heading.text),
      )
    )
      continue;
    // Rank each passage with its heading. Avoid stitching different sections together.
    const hits = [];
    for (const { p, heading, body } of sections) {
      if (
        !exact &&
        /^(sources|references|ready to|how to get started)/.test(heading.text)
      )
        continue;
      const direct = matches(body.text),
        label = matches(heading.text);
      if ((exact || !total) && !direct && !label) continue;
      const b = score(body),
        h = score(heading);
      const timeRule =
        timing &&
        /\b(?:seasoning|days since|days after|monthly payments)\b/.test(
          body.text,
        ) &&
        title.words.has("refinance");
      if (!b && !h && !direct && !label && !timeRule) continue;
      if (
        !exact &&
        total &&
        b + h < total * 0.5 &&
        !direct &&
        !label &&
        !timeRule
      )
        continue;
      const definition = /^what (is|are) /.test(heading.text) && b === total;
      const explains =
        concept &&
        !body.text.includes(concept + " is not ") &&
        (body.text.startsWith(concept + " is ") ||
          body.text.startsWith("the " + concept + " is ") ||
          (concept === "cashtoclose" &&
            body.text.includes("cash to close is the ")));
      const relevance =
        b * 2 +
        h * 1.65 +
        (timeRule ? total * 5 : 0) +
        (explains ? 12 : 0) +
        (definition ? 2 : 0) +
        (!p.heading && b === total && score(title) === total && !timing
          ? 1
          : 0) +
        (b === total && !p.heading ? 2 : 0) +
        (h === total && heading.words.size <= words.length + 1 ? 5 : 0) +
        (direct ? 4 : 0) +
        (label ? 5 : 0) +
        (p.text.length > 72 && p.text.length < 480 ? 0.6 : 0) +
        (/^what (is|are) /.test(heading.text) && /^what (is|are) /.test(phrase)
          ? 3
          : 0);
      hits.push({ p, relevance, literal: direct || label });
    }
    const verbatim = hits.some((hit) => hit.literal);
    if (
      total &&
      coverage < total * 0.56 &&
      !titleHit &&
      !exact &&
      !verbatim &&
      !matches(intro.text)
    )
      continue;
    if ((exact || !total) && !hits.length && !titleHit && !matches(intro.text))
      continue;
    hits.sort((a, b) => b.relevance - a.relevance);
    const best = hits[0]?.relevance || 0;
    const value =
      (words.length === 1 && title.text.startsWith(words[0] + " loan guide")
        ? 10
        : 0) +
      score(title) * 3.4 +
      score(intro) * 0.85 +
      best +
      coverage * 1.6 +
      (titleHit ? 6 : 0) +
      (directTitle ? 4 : 0);
    if (total && !exact && !titleHit && !verbatim && value < total * 3.7)
      continue;
    results.push({
      post,
      tags,
      score: value,
      hits: hits.slice(0, 4).map((hit) => hit.p),
    });
  }
  return results.sort((a, b) => b.score - a.score);
}

// Keep excerpts verbatim. Limit the preview to the neighborhood of the match.
export function excerpt(text: string, query: string) {
  const wanted = new Set(tokens(query));
  const pattern = /"|“|”/g;
  const phrase = query.replace(pattern, "").trim();
  const literal = text.toLowerCase().indexOf(phrase.toLowerCase());
  const spans = Array.from(text.matchAll(/[a-z0-9]+(?:[’'][a-z]+)?/gi))
    .filter((m) => tokens(m[0]).some((w) => wanted.has(w)))
    .map((m) => [m.index!, m.index! + m[0].length]);
  if (literal >= 0 && phrase.length)
    spans.push([literal, literal + phrase.length]);
  spans.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const focus = literal >= 0 ? literal : (spans[0]?.[0] ?? 0);
  const from =
    text.length > 420 && focus > 250
      ? text.lastIndexOf(" ", focus - 110) + 1
      : 0;
  const end =
    text.length > from + 420
      ? text.indexOf(" ", Math.max(from + 370, focus + phrase.length))
      : -1;
  const to = end < 0 ? text.length : end;
  const parts = [];
  let pos = from;
  for (const [left, right] of spans) {
    if (left < pos || right > to) continue;
    parts.push(
      { value: text.slice(pos, left), hit: false },
      { value: text.slice(left, right), hit: true },
    );
    pos = right;
  }
  parts.push({ value: text.slice(pos, to), hit: false });
  return { parts, from, to };
}
