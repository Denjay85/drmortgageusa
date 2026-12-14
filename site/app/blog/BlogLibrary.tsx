"use client";
import { useState, useEffect } from "react";
import { blogPosts, type BlogPost } from "./posts";
const pictures = {
  Buying: "palm",
  "VA loans": "usa",
  Refinance: "home",
  Homeowners: "desk",
  Income: "meeting",
};
function category(slug: string): keyof typeof pictures {
  if (/\bva\b|veteran|irrrl/.test(slug)) return "VA loans";
  if (
    /income|self-employed|employment|bank-statement|dscr|asset-depletion/.test(
      slug,
    )
  )
    return "Income";
  if (/refinance|cash-out|recast/.test(slug)) return "Refinance";
  if (
    /escrow|insurance|pmi|servicing|payoff|home-equity|heloc|principal|mortgage-payment/.test(
      slug,
    )
  )
    return "Homeowners";
  return "Buying";
}
function format(date: string, monthOnly = false) {
  const d = new Date(date + "T12:00:00Z");
  return isNaN(d.valueOf())
    ? "Undated"
    : d.toLocaleDateString("en-US", {
        timeZone: "UTC",
        month: "long",
        year: "numeric",
        day: monthOnly ? undefined : "numeric",
      });
}
function terms(q: string) {
  return q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(
      (w) =>
        w.length > 1 &&
        !"in to for this does what how my will and or of the can is on an use do who are me with why if would could want make should much need your you have"
          .split(" ")
          .includes(w),
    );
}
export default function BlogLibrary({ full = false }: { full?: boolean }) {
  const [posts, setPosts] = useState(blogPosts);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/blog", { cache: "no-store", signal: controller.signal })
      .then((r) => r.json())
      .then(({ posts }: { posts: BlogPost[] }) => {
        const safe = posts.filter((p) => /^\/blog\/[\w-]+$/.test(p.url));
        if (safe.length) setPosts(safe);
      })
      .catch(() => {
        /* Keep the exported library available offline. */
      });
    return () => controller.abort();
  }, []);
  const size = full ? 12 : 3,
    Title = full ? "h1" : "h2";
  const [limit, setLimit] = useState(size),
    [filter, setFilter] = useState("Latest"),
    [month, setMonth] = useState(""),
    [q, setQ] = useState("");
  const [question, setQuestion] = useState(""),
    [draft, setDraft] = useState("");
  const matches = posts.filter(
    (p) =>
      (filter === "Latest" || filter === category(p.url)) &&
      (!month || format(p.date, true) === month) &&
      terms(q).every((t) =>
        [p.title, p.description, p.url, category(p.url)]
          .join(" ")
          .toLowerCase()
          .includes(t),
      ),
  );
  const preferred = /\bva\b.*(twice|reuse|again|second|more than once)/i.test(
    question,
  )
    ? "va-loan-entitlement-more-than-once-florida"
    : /cash to close|closing costs/i.test(question)
      ? "closing-costs-florida-explained-2026"
      : /escrow/i.test(question)
        ? "florida-escrow-shortage-payment-jump"
        : "";
  const answers = posts
    .map((p) => ({
      ...p,
      score:
        preferred && p.url.endsWith(preferred)
          ? 100
          : terms(question).reduce(
              (s, t) =>
                s +
                (p.title.toLowerCase().includes(t)
                  ? 3
                  : p.description.toLowerCase().includes(t)
                    ? 1
                    : 0),
              0,
            ),
    }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const ask = (
    <section id="ask" className="wrap block">
      <div className="askbox">
        <div>
          <div className="eyebrow">
            <svg
              aria-hidden="true"
              className="lucide lucide-messages-square"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {" "}
              <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />{" "}
              <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />{" "}
            </svg>{" "}
            From Dennis’s guide library
          </div>
          <h2>
            Ask <em>Dr. Mortgage</em>
          </h2>
          <p>What’s the mortgage question you keep coming back to?</p>
          <form
            id="question"
            onSubmit={(e) => {
              e.preventDefault();
              setQuestion(draft);
            }}
          >
            <input
              type="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Mortgage question"
              placeholder="Can I use my VA loan twice?"
              required
              maxLength={220}
            />
            <button className="btn" aria-label="Find an answer">
              <svg
                aria-hidden="true"
                className="lucide lucide-arrow-right"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {" "}
                <path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />{" "}
              </svg>
            </button>
          </form>
          <div
            id="prompts"
            onClick={(e) => {
              if (e.target instanceof HTMLButtonElement) {
                setDraft(e.target.innerText);
                setQuestion(e.target.innerText);
              }
            }}
            className="tabs"
          >
            <button>Cash to close</button>
            <button>Self-employed income</button>
            <button>VA loan reuse</button>
            <button>Escrow</button>
          </div>
          <a className="link" href="/ask-dr-mortgage">
            Open Ask Dr. Mortgage{" "}
            <svg
              aria-hidden="true"
              className="lucide lucide-arrow-up-right"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {" "}
              <path d="M7 7h10v10" /> <path d="M7 17 17 7" />{" "}
            </svg>
          </a>
          <div id="answer" aria-live="polite">
            {question && (
              <>
                <p>
                  {answers.length
                    ? "Related guides from my library"
                    : "Try “VA loan reuse” or “escrow”, or open Ask Dr. Mortgage above."}
                </p>
                {answers.map((row) => (
                  <a key={row.url} href={row.url}>
                    {row.title} ↗
                  </a>
                ))}
              </>
            )}
          </div>
        </div>
        <figure className="podcast">
          <svg
            width="0"
            height="0"
            aria-hidden="true"
            style={{ position: "absolute" }}
          >
            <defs>
              <filter id="softEdge" colorInterpolationFilters="sRGB">
                <feGaussianBlur
                  in="SourceAlpha"
                  stdDeviation="1.4"
                  result="soft"
                />
                <feComponentTransfer in="soft" result="trim">
                  <feFuncA type="linear" slope="2.6" intercept="-1.56" />
                </feComponentTransfer>
                <feComposite in="SourceGraphic" in2="trim" operator="in" />
              </filter>
            </defs>
          </svg>
          <img
            src="/design/podcast.webp"
            alt="Dennis Ross at the microphone in his USA soccer jersey"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
  const archive = (
    <section id="blog" className="stripe block">
      <div className="wrap">
        <div className="line">
          <div>
            <div className="eyebrow">The DR. Mortgage USA blog</div>
            <Title>
              Florida mortgage <em>insights.</em>
            </Title>
          </div>
          {full ? (
            <a href="/ask-dr-mortgage">Ask a question ↗</a>
          ) : (
            <a href="/blog">Visit the blog ↗</a>
          )}
        </div>
        <div className="line filters">
          <div className="tabs" id="cats">
            {["Latest", ...Object.keys(pictures)].map((label) => (
              <button
                key={label}
                aria-pressed={filter === label}
                onClick={() => {
                  setFilter(label);
                  setLimit(size);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {full && (
            <select
              className="months"
              aria-label="Filter by month"
              value={month}
              onChange={(e) => {
                setMonth(e.target.value);
                setLimit(size);
              }}
            >
              <option value="">All dates</option>
              {Array.from(new Set(posts.map((p) => format(p.date, true)))).map(
                (date) => (
                  <option key={date}>{date}</option>
                ),
              )}
            </select>
          )}
          <div className="search">
            <svg
              aria-hidden="true"
              className="lucide lucide-search"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {" "}
              <circle cx="11" cy="11" r="8" /> <path d="m21 21-4.3-4.3" />{" "}
            </svg>
            <input
              id="query"
              type="search"
              placeholder={"Search " + posts.length + " guides"}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setLimit(size);
              }}
              aria-label="Search the blog"
            />
          </div>
        </div>
        <div id="articles">
          {matches.slice(0, limit).map((post, i) => {
            const topic = category(post.url);
            return (
              <a className="story" href={post.url} key={post.url}>
                {i < 3 && (
                  <img
                    loading="lazy"
                    alt=""
                    src={
                      "/design/" +
                      (i === 2 ? "meeting" : pictures[topic]) +
                      ".webp"
                    }
                  />
                )}
                <div>
                  <small>
                    {topic} &nbsp; / &nbsp; {format(post.date)}
                  </small>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <span>Read guide ↗</span>
                </div>
              </a>
            );
          })}
        </div>
        <div className="line bottom">
          <span id="count" aria-live="polite">
            {matches.length
              ? "Showing " +
                Math.min(matches.length, limit) +
                " of " +
                matches.length +
                " guides"
              : "No matches. Try fewer words or choose Latest."}
          </span>
          <button
            id="more"
            hidden={matches.length <= limit}
            onClick={() => setLimit(limit + (full ? 12 : 6))}
          >
            More articles +
          </button>
        </div>
      </div>
    </section>
  );
  return full ? (
    <>
      <div id="blog-library">{archive}</div>
      {ask}
    </>
  ) : (
    <>
      {ask}
      {archive}
    </>
  );
}
