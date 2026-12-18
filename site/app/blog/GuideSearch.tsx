"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { blogPosts } from "./posts";
import {
  buildIndex,
  search,
  excerpt,
  topics,
  personalRequest,
  type Guide,
} from "./search";
import "./guides.css";

const samples = ["VA refinance", "Closing costs", "Self-employed income"];
const photos: Record<string, string> = {
  "VA loans": "usa",
  Condos: "palm",
  Refinancing: "desk",
  Income: "meeting",
  Homeownership: "flag",
  Buying: "home",
};

function dateLabel(s: string, month = false) {
  const date = new Date(s + (month ? "-01" : "") + "T12:00:00Z");
  return isNaN(date.valueOf())
    ? ""
    : date.toLocaleDateString("en-US", {
        timeZone: "UTC",
        month: month ? "long" : "short",
        day: month ? undefined : "numeric",
        year: "numeric",
      });
}

function PassageText({ text, q }: { text: string; q: string }) {
  const { parts, from, to } = excerpt(text, q);
  return (
    <>
      {from > 0 && "…"}
      {parts.map(({ hit, value }, i) =>
        hit ? <mark key={i}>{value}</mark> : value,
      )}
      {to < text.length && "…"}
    </>
  );
}

type Result = ReturnType<typeof search>[number];
function ResultCard({ row, q }: { row: Result; q: string }) {
  const { post, hits, tags } = row;
  const [first, ...others] = hits;
  const link = post.url + (first ? "#" + first.id : "");
  const meta = (
    <small>
      {tags[1]} <span aria-hidden="true">·</span>{" "}
      <time dateTime={post.date}>{dateLabel(post.date)}</time>
    </small>
  );
  if (!q)
    return (
      <a className="story" href={link}>
        <Image
          unoptimized
          width={600}
          height={360}
          src={"/design/" + photos[tags[1]] + ".webp"}
          loading="lazy"
          alt=""
        />
        <div>
          {meta}
          <h3>{post.title}</h3>
          <span>Read the guide →</span>
        </div>
      </a>
    );
  return (
    <article className="gs-match">
      {meta}
      <h3>
        <a href={link}>{post.title}</a>
      </h3>
      {first?.heading && (
        <strong>
          <PassageText text={first.heading} q={q} />
        </strong>
      )}
      <p>
        <PassageText text={first?.text || post.description} q={q} />
      </p>
      <a className="gs-read" href={link}>
        {first ? "Read this section" : "Read the guide"} →
      </a>
      {others.length > 0 && (
        <details>
          <summary>More in this guide ({others.length})</summary>
          {others.map((p) => (
            <div key={p.id}>
              <a href={post.url + "#" + p.id}>
                {p.heading || "Read this passage"} ↗
              </a>
              <p>
                <PassageText text={p.text} q={q} />
              </p>
            </div>
          ))}
        </details>
      )}
    </article>
  );
}

export default function GuideSearch({
  onAsk,
}: {
  onAsk?: (q: string) => void;
}) {
  const [posts, setPosts] = useState<Guide[]>(blogPosts);
  const [status, setStatus] = useState("loading");
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [month, setMonth] = useState("");
  const [limit, setLimit] = useState(12);
  const [retry, setRetry] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const compact = !!onAsk;
  const index = useMemo(() => buildIndex(posts), [posts]);
  const months = [
    ...new Set(posts.map((p) => p.date.slice(0, 7)).filter(Boolean)),
  ];
  const query = q.trim();
  const intent = /^["“]/.test(query) ? "" : personalRequest(query);
  const filtered = topic !== topics[0] || !!month;
  const rows = useMemo(
    () => search(index, query, topic, month),
    [index, query, topic, month],
  );
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/blog?passages=1", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw Error();
        return res.json();
      })
      .then(({ posts }: { posts: Guide[] }) => {
        const safe = posts.filter((p) => /^\/blog\/[a-z0-9-]+$/.test(p.url));
        if (!safe.length) throw Error();
        setPosts(safe);
        setStatus(safe.every((p) => p.passages?.length) ? "ready" : "partial");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("offline");
      });
    return () => controller.abort();
  }, [retry]);
  // Save state only on article navigation so Back can restore the result list.
  useEffect(() => {
    const previous = history.state?.guideSearch;
    if (
      previous &&
      previous.compact === compact &&
      Date.now() - previous.time < 900000
    ) {
      void Promise.resolve().then(() => {
        setQ(previous.q);
        setTopic(previous.topic);
        setMonth(previous.month);
        setLimit(previous.limit);
      });
    }
  }, [compact]);
  function remember(event: React.MouseEvent) {
    if (
      !(event.target instanceof Element) ||
      !event.target.closest('a[href^="/blog/"]')
    )
      return;
    history.replaceState(
      {
        ...history.state,
        guideSearch: { q, topic, month, limit, compact, time: Date.now() },
      },
      "",
    );
  }
  function reset(value = "") {
    if (history.state?.guideSearch)
      history.replaceState({ ...history.state, guideSearch: null }, "");
    setTopic(topics[0]);
    setMonth("");
    setQ(value);
    setLimit(12);
  }
  function showResults() {
    requestAnimationFrame(() =>
      results.current?.focus({ preventScroll: true }),
    );
    requestAnimationFrame(() =>
      results.current?.scrollIntoView({ block: "start" }),
    );
  }
  function prepareDraft() {
    try {
      if (query)
        sessionStorage.setItem(
          "guideDraft",
          JSON.stringify({ text: query, time: Date.now() }),
        );
      else sessionStorage.removeItem("guideDraft");
    } catch {
      /* The Ask page also works without storage. */
    }
  }
  const ask = onAsk ? (
    <button type="button" onClick={() => onAsk(query)}>
      Ask a question →
    </button>
  ) : (
    <a href="/ask-dr-mortgage" onClick={prepareDraft}>
      Ask Dr. Mortgage →
    </a>
  );
  return (
    <div className={"gs" + (compact ? " gs-mini" : "")} id="blog-library">
      <div className="gs-hero" id="ask">
        <div className="wrap">
          {!compact && (
            <Image
              unoptimized
              width={993}
              height={1322}
              className="gs-dennis"
              src="/design/podcast.webp"
              alt="Dennis Ross at his microphone"
            />
          )}
          <div className="gs-copy">
            {!compact ? (
              <>
                <div className="gs-kicker">DR. Mortgage USA Blog</div>
                <h1>
                  Ask <em>Dr. Mortgage</em>
                </h1>
                <p>
                  What’s on your mind? Search my guides and jump straight to the
                  part that answers your question.
                </p>
              </>
            ) : (
              <h2>Search my guides</h2>
            )}
            <form
              id="question"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                showResults();
              }}
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="10.5" cy="10.5" r="7.5" />
                <path d="m16 16 5 5" />
              </svg>
              <input
                id="query"
                ref={input}
                aria-label="Search mortgage guides"
                type="search"
                value={q}
                maxLength={220}
                autoComplete="off"
                onChange={(e) => {
                  setQ(e.target.value);
                  setLimit(12);
                }}
                placeholder="Can I use my VA loan twice?"
              />
              <button type="submit">Search</button>
            </form>
            {query && status !== "loading" && rows[0] ? (
              <div className="gs-first" onClickCapture={remember}>
                <span>Top match</span>
                <a
                  href={
                    rows[0].post.url +
                    (rows[0].hits[0] ? "#" + rows[0].hits[0].id : "")
                  }
                >
                  {rows[0].post.title} ↗
                </a>
              </div>
            ) : (
              <div className="gs-try">
                <span>Try</span>
                {samples.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      reset(s);
                      showResults();
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="wrap gs-results" id="blog" tabIndex={-1} ref={results}>
        <div className="gs-toolbar">
          <div role="group" aria-label="Filter by topic">
            {topics.map((t) => (
              <button
                key={t}
                aria-pressed={topic === t}
                onClick={() => {
                  setTopic(t);
                  setLimit(12);
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <select
            aria-label="Filter by month"
            value={month}
            onChange={(e) => {
              setMonth(e.target.value);
              setLimit(12);
            }}
          >
            <option value="">All dates</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {dateLabel(m, true)}
              </option>
            ))}
          </select>
        </div>
        <div className="gs-heading">
          <h2 aria-live="polite">
            {query
              ? "Search results"
              : filtered
                ? "Browse guides"
                : "Latest guides"}{" "}
            <small>
              {rows.length} {rows.length === 1 ? "guide" : "guides"}
            </small>
          </h2>
          {query || filtered ? (
            <button
              onClick={() => {
                reset();
                input.current?.focus();
              }}
            >
              Clear all ×
            </button>
          ) : (
            ask
          )}
        </div>
        {query && (
          <button
            className="gs-refine"
            onClick={() => {
              input.current?.focus();
              input.current?.select();
            }}
          >
            “{query}”<span>Edit search ↑</span>
          </button>
        )}
        {status === "loading" && query && (
          <p role="status">Checking the full articles…</p>
        )}
        {["offline", "partial"].includes(status) && (
          <p role="alert">
            Full text is unavailable for{" "}
            {status === "offline" ? "these saved listings" : "some guides"}.{" "}
            <button
              onClick={() => {
                setStatus("loading");
                setRetry(retry + 1);
              }}
            >
              Try again
            </button>
          </p>
        )}
        {!rows.length && status !== "loading" && (
          <div className="gs-empty">
            <h3>
              {intent === "rate"
                ? "Looking for today’s rate?"
                : intent === "qualification"
                  ? "Let’s talk through your numbers."
                  : filtered
                    ? "No matches with these filters."
                    : "I couldn’t find a close match."}
            </h3>
            {intent === "rate" ? (
              <p>
                Rates change. An older article can’t tell you what you’d get
                today.
              </p>
            ) : intent === "qualification" ? (
              <p>
                I’d want to look at your income, your debts and the payment
                you’re comfortable with. Give me a call and we can start there.
              </p>
            ) : filtered ? (
              <button onClick={() => reset(q)}>Search all guides →</button>
            ) : (
              <p>Try a shorter phrase or put exact words in quotes.</p>
            )}
            {/\brates?\b/i.test(query) && (
              <Link href="/#rates" prefetch={false}>
                See mortgage rate trends →
              </Link>
            )}
          </div>
        )}
        <div
          onClickCapture={remember}
          className={query ? "gs-list" : "gs-grid"}
        >
          {rows.slice(0, limit).map((row) => (
            <ResultCard key={row.post.url + "-" + query} row={row} q={query} />
          ))}
        </div>
        {rows.length > limit && (
          <button className="gs-more" onClick={() => setLimit(limit + 12)}>
            Show more guides ↓
          </button>
        )}
        <div className="gs-next">
          <span>Still have a question?</span> {ask}{" "}
          <a href="tel:+18503468514">Call Dennis</a>
        </div>
      </div>
    </div>
  );
}
