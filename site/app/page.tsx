import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageShell } from "./site-components";
import BlogLibrary from "./blog/BlogLibrary";
import HomeInteractions from "./HomeInteractions";
import { homepageEntitySchema } from "./entity-schema";

export const metadata: Metadata = {
  title: "Orlando VA Loan and Florida Mortgage Broker",
  alternates: { canonical: "/" },
  description:
    "Dennis Ross, NMLS #2018381, is an Orlando-based Navy veteran and Florida mortgage broker helping veterans, buyers, and homeowners compare clear mortgage options.",
};

export default function Home() {
  return (
    <PageShell home>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageEntitySchema),
        }}
      />
      <section className="hero">
        <div className="wrap intro">
          <div className="heroCopy">
            <div className="eyebrow">
              <span className="stars">★ ★ ★</span> Navy veteran &nbsp; / &nbsp;
              Orlando, Florida
            </div>
            <h1>
              Your mortgage.
              <br />
              Your <em>game plan.</em>
            </h1>
            <p>
              Hey, I’m Dennis! You don’t have to be ready to buy a house to call
              me. If you’re looking at a listing thinking, “I wonder what that
              would cost me every month,” send it over. We’ll run the numbers
              together.
            </p>
            <div className="actions">
              <a className="btn" href="/get-started">
                Build my mortgage plan{" "}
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
              </a>
              <a className="outline" href="#numbers">
                <svg
                  aria-hidden="true"
                  className="lucide lucide-calculator"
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
                  <rect width="16" height="20" x="4" y="2" rx="2" />{" "}
                  <line x1="8" x2="16" y1="6" y2="6" />{" "}
                  <line x1="16" x2="16" y1="14" y2="18" />{" "}
                  <path d="M16 10h.01" /> <path d="M12 10h.01" />{" "}
                  <path d="M8 10h.01" /> <path d="M12 14h.01" />{" "}
                  <path d="M8 14h.01" /> <path d="M12 18h.01" />{" "}
                  <path d="M8 18h.01" />{" "}
                </svg>{" "}
                Run the numbers
              </a>
            </div>
            <div className="directApply">
              Ready to apply?{" "}
              <a
                href="https://home1st.my1003app.com/2018381/register"
                target="_blank"
                rel="noopener"
              >
                Open the secure application{" "}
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
            </div>
            <div className="micro">
              <svg
                aria-hidden="true"
                className="lucide lucide-shield-check"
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
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />{" "}
                <path d="m9 12 2 2 4-4" />{" "}
              </svg>{" "}
              No credit check to start <i></i> About 60 seconds
            </div>
          </div>
          <div className="player">
            <div className="usa" aria-hidden="true">
              USA
            </div>
            <img
              src="/design/ross.webp"
              alt="Dennis Ross smiling in his USA jersey"
              fetchPriority="high"
            />
            <a href="#dennis" className="signature">
              Dennis Ross<small>FLORIDA MORTGAGE BROKER</small>
            </a>
          </div>
        </div>
      </section>
      <section id="rates">
        <div className="wrap">
          <div className="line">
            <h2 className="ticker">
              <svg
                aria-hidden="true"
                className="lucide lucide-chart-no-axes-combined"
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
                <path d="M12 16v5" /> <path d="M16 14v7" />{" "}
                <path d="M20 10v11" />{" "}
                <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />{" "}
                <path d="M4 18v3" /> <path d="M8 14v7" />{" "}
              </svg>{" "}
              Mortgage rate trends
            </h2>
            <span id="asof" aria-live="polite"></span>
            <button className="watch" id="watch">
              <svg
                aria-hidden="true"
                className="lucide lucide-bell"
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
                <path d="M10.268 21a2 2 0 0 0 3.464 0" />{" "}
                <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />{" "}
              </svg>{" "}
              Request rate watch
            </button>
          </div>
          <div className="indices" id="indices"></div>
          <div className="marketnote">
            <span>
              National averages from{" "}
              <a href="https://www.mortgagenewsdaily.com/mortgage-rates/mnd">
                Mortgage News Daily ↗
              </a>{" "}
              · Change since the previous report in basis points (bps).
              <br />
              Mortgage News Daily publishes these averages without APRs. Home1st Lending quotes are separate.
            </span>
            <a href="/contact">
              Ask me for a rate and APR{" "}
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
          </div>
        </div>
      </section>
      <section className="wrap block" id="options">
        <div className="line">
          <h2>
            What’s your <em>next move?</em>
          </h2>
          <a href="/mortgage-options">
            All loan options{" "}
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
        </div>
        <div className="paths">
          <a
            href="/first-time-homebuyer-orlando"
            style={{ "--photo": "url(/design/palm.webp)" } as CSSProperties}
          >
            <svg
              aria-hidden="true"
              className="lucide lucide-house"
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
              <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />{" "}
              <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />{" "}
            </svg>
            <strong>Buy a home</strong>
            <span>First-time buyers in Orlando</span>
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
          <a
            href="/va-loans-orlando"
            style={{ "--photo": "url(/design/usa.webp)" } as CSSProperties}
          >
            <svg
              aria-hidden="true"
              className="lucide lucide-medal"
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
              <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />{" "}
              <path d="M11 12 5.12 2.2" /> <path d="m13 12 5.88-9.8" />{" "}
              <path d="M8 7h8" /> <circle cx="12" cy="17" r="5" />{" "}
              <path d="M12 18v-2h-.5" />{" "}
            </svg>
            <strong>VA loans</strong>
            <span>Orlando VA loan guide</span>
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
          <a
            href="/refinance-florida"
            style={{ "--photo": "url(/design/desk.webp)" } as CSSProperties}
          >
            <svg
              aria-hidden="true"
              className="lucide lucide-refresh-cw"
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
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />{" "}
              <path d="M21 3v5h-5" />{" "}
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />{" "}
              <path d="M8 16H3v5" />{" "}
            </svg>
            <strong>Refinance</strong>
            <span>Florida refinance options</span>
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
          <a
            href="/heloc-orlando"
            style={{ "--photo": "url(/design/home.webp)" } as CSSProperties}
          >
            <svg
              aria-hidden="true"
              className="lucide lucide-key-round"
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
              <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />{" "}
              <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />{" "}
            </svg>
            <strong>Home equity</strong>
            <span>Orlando HELOC guide</span>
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
          <a
            href="#dpa"
            style={{ "--photo": "url(/design/meeting.webp)" } as CSSProperties}
          >
            <svg
              aria-hidden="true"
              className="lucide lucide-hand-coins"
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
              <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />{" "}
              <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />{" "}
              <path d="m2 16 6 6" /> <circle cx="16" cy="9" r="2.9" />{" "}
              <circle cx="6" cy="5" r="3" />{" "}
            </svg>
            <strong>Get assistance</strong>
            <span>Down payment programs</span>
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
        </div>
        <div className="income">
          <div>
            <svg
              aria-hidden="true"
              className="lucide lucide-briefcase-business"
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
              <path d="M12 12h.01" />{" "}
              <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />{" "}
              <path d="M22 13a18.15 18.15 0 0 1-20 0" />{" "}
              <rect width="20" height="14" x="2" y="6" rx="2" />{" "}
            </svg>{" "}
            <strong>Self-employed or paid on commission?</strong>
          </div>
          <a href="/blog/florida-bank-statement-mortgage-loans-self-employed">
            Bank statement loans{" "}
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
          <a href="/blog/florida-self-employed-borrower-documentation-checklist">
            Income checklist{" "}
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
        </div>
      </section>
      <section id="numbers" className="block stripe">
        <div className="wrap">
          <div className="line">
            <div>
              <div className="eyebrow">
                <svg
                  aria-hidden="true"
                  className="lucide lucide-calculator"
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
                  <rect width="16" height="20" x="4" y="2" rx="2" />{" "}
                  <line x1="8" x2="16" y1="6" y2="6" />{" "}
                  <line x1="16" x2="16" y1="14" y2="18" />{" "}
                  <path d="M16 10h.01" /> <path d="M12 10h.01" />{" "}
                  <path d="M8 10h.01" /> <path d="M12 14h.01" />{" "}
                  <path d="M8 14h.01" /> <path d="M12 18h.01" />{" "}
                  <path d="M8 18h.01" />{" "}
                </svg>{" "}
                Mortgage calculators
              </div>
              <h2>
                See where your <em>money goes.</em>
              </h2>
            </div>
            <a href="/tools">
              All 10 calculators{" "}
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
          </div>
          <div className="tabs" id="modes">
            <button aria-pressed="true">Buy a home</button>
            <button aria-pressed="false">VA purchase</button>
            <button aria-pressed="false">FHA purchase</button>
            <button aria-pressed="false">Refinance</button>
            <button aria-pressed="false">Home equity</button>
          </div>
          <div className="grid calc">
            <div id="inputs"></div>
            <div className="estimate">
              <div className="eyebrow" id="metric"></div>
              <div id="total" aria-live="polite"></div>
              <div className="band"></div>
              <dl id="breakdown"></dl>
              <p className="fine" id="caution"></p>
              <button className="btn" id="review">
                Review my numbers with Dennis{" "}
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
            </div>
          </div>
          <div className="line bottom">
            <button id="keep">
              <svg
                aria-hidden="true"
                className="lucide lucide-bookmark"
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
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />{" "}
              </svg>{" "}
              Keep this scenario
            </button>
            <a href="/tools#affordability">Affordability</a>
            <a href="/tools#rent-buy">Rent vs. buy</a>
            <a href="/heloc-calculator">HELOC calculator</a>
            <a href="/tools#dscr">
              Investor tools{" "}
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
          </div>
          <div id="scenarios" aria-live="polite"></div>
        </div>
      </section>
      <section id="dpa" className="wrap block grid">
        <div>
          <div className="eyebrow">
            <svg
              aria-hidden="true"
              className="lucide lucide-map-pin"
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
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />{" "}
              <circle cx="12" cy="10" r="3" />{" "}
            </svg>{" "}
            Florida down payment assistance
          </div>
          <h2>
            Need help with <em>cash to close?</em>
          </h2>
          <p>
            Start with the location of the home. City, county and statewide
            programs have different rules, funding windows and repayment terms.
          </p>
          <div className="actions">
            <a className="btn" href="/dpa">
              Explore DPA programs{" "}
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
            <a
              className="link"
              href="https://www.ehousingplus.com/homeownership/florida-housing-finance-corporation/program-highlights/"
            >
              Florida Housing rate sheet{" "}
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
          </div>
        </div>
        <div className="finder">
          <label htmlFor="place">Where are you buying?</label>
          <select id="place">
            <option>Florida statewide</option>
            <option>City of Orlando</option>
            <option>Seminole County</option>
            <option>Osceola County</option>
            <option>Another Florida county</option>
          </select>
          <div id="program" aria-live="polite"></div>
          <div className="fine">
            Checked December 13, 2026. Verify funding and eligibility with the
            program.
          </div>
        </div>
      </section>
      <section id="va" className="feature">
        <div className="wrap block">
          <div className="eyebrow">
            <svg
              aria-hidden="true"
              className="lucide lucide-medal"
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
              <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />{" "}
              <path d="M11 12 5.12 2.2" /> <path d="m13 12 5.88-9.8" />{" "}
              <path d="M8 7h8" /> <circle cx="12" cy="17" r="5" />{" "}
              <path d="M12 18v-2h-.5" />{" "}
            </svg>{" "}
            From one veteran to another
          </div>
          <h2>
            Let’s put your <em>VA benefit</em>
            <br /> to work.
          </h2>
          <p>
            Buying in Orlando or using your VA loan again? We’ll go through your
            Certificate of Eligibility, available entitlement and the costs to
            plan for.
          </p>
          <div className="actions">
            <a className="btn" href="/va-loans-orlando">
              Explore Orlando VA loans{" "}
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
            <a
              className="link"
              href="/blog/va-loan-entitlement-more-than-once-florida"
            >
              Using your benefit again{" "}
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
          </div>
        </div>
      </section>
      <BlogLibrary />
      <section id="dennis" className="wrap block">
        <div className="grid">
          <div className="portrait">
            <img
              src="/design/dennis.webp"
              alt="Dennis Ross in his office"
              loading="lazy"
            />
          </div>
          <div>
            <div className="eyebrow">Your Orlando mortgage broker</div>
            <h2>
              Hi, I’m <em>Dennis.</em>
            </h2>
            <p>
              Between active duty and the Navy Reserve, I’ve got 16 years of
              combined military service. I also worked in social services. Both
              taught me to listen first.
            </p>
            <p>
              You can qualify for a house and still be uncomfortable with the
              payment. If you tell me, “Dennis, I don’t want to spend that
              much,” that’s where we start. It’s your money.
            </p>
            <div className="actions">
              <a className="btn" href="/contact">
                Book a conversation{" "}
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
              <a className="link" href="/about">
                My story{" "}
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
            </div>
            <div className="micro">
              <a href="https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/2018381">
                Verify NMLS #2018381
              </a>
              <i></i>
              <a href="https://www.google.com/maps?cid=3829412552217676351">
                Google reviews
              </a>
            </div>
          </div>
        </div>
        <div id="closings">
          <div className="line galhead">
            <h2>
              Closing day <em>in Florida.</em>
            </h2>
            <div>
              <button aria-label="Previous closing photos" id="prev">
                <svg
                  aria-hidden="true"
                  className="lucide lucide-arrow-left"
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
                  <path d="m12 19-7-7 7-7" /> <path d="M19 12H5" />{" "}
                </svg>
              </button>
              <button aria-label="Next closing photos" id="next">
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
            </div>
          </div>
          <div id="gallery">
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-11.webp"
                alt="Dennis and three others with a blue Just Closed key and a wrapped gift"
                style={{ objectPosition: "50% 18%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-03.webp"
                alt="Dennis celebrating in his white USA jersey behind a Welcome Home banner"
                style={{ objectPosition: "50% 35%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-02.webp"
                alt="Dennis in red and white stripes with a group posing around a blue Sold key"
                style={{ objectPosition: "50% 49%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-04.webp"
                alt="Four people celebrating with a wooden Just Closed key at Munizzi Law Firm"
                style={{ objectPosition: "50% 50%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-12.webp"
                alt="Dennis and a group holding a Got the Keys sign at Magnolia Closing Co."
                style={{ objectPosition: "50% 38%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-09.webp"
                alt="Closing day at Stewart Title with a Welcome Home key and a red heart sign"
                style={{ objectPosition: "50% 47%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-07.webp"
                alt="A new set of keys on display outside the closing office"
                style={{ objectPosition: "50% 26%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-06.webp"
                alt="Dennis and three others with a gold and white Just Closed sign"
                style={{ objectPosition: "50% 50%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-08.webp"
                alt="Three people celebrating with two brass keys at Bella Title and Escrow"
                style={{ objectPosition: "50% 46%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-05.webp"
                alt="Dennis in a navy USA jersey beside a couple holding a gold Sold key"
                style={{ objectPosition: "50% 34%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-10.webp"
                alt="Four people with a gold Sold key in front of the office windows"
                style={{ objectPosition: "50% 27%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-01.webp"
                alt="Dennis and three others posing with a large wooden key"
                style={{ objectPosition: "50% 50%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-13.webp"
                alt="A group holding a Sold key in the kitchen of a new home"
                style={{ objectPosition: "50% 24%" }}
                loading="lazy"
              />
            </button>
            <button type="button" aria-haspopup="dialog">
              <img
                src="/design/closing-day-14.webp"
                alt="Dennis in a Home1st Lending polo with a group holding a Just Closed key"
                style={{ objectPosition: "50% 16%" }}
                loading="lazy"
              />
            </button>
          </div>
        </div>
      </section>
      <section id="faq" className="block stripe">
        <div className="wrap grid">
          <div>
            <div className="eyebrow">Before you apply</div>
            <h2>
              Questions I hear <em>every week.</em>
            </h2>
            <a className="link" href="/faq">
              Browse mortgage FAQs{" "}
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
          </div>
          <div className="questions">
            <details>
              <summary>
                Can I start without a credit check?{" "}
                <svg
                  aria-hidden="true"
                  className="lucide lucide-plus"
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
                  <path d="M5 12h14" /> <path d="M12 5v14" />{" "}
                </svg>
              </summary>
              <p>
                Yes. Use the calculator or explore a plan without a credit pull.
                A formal preapproval is a separate step that generally requires
                authorization, a credit check and documents.
              </p>
              <a href="/get-started">
                Start a plan{" "}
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
            </details>
            <details>
              <summary>
                How much cash do I need to close in Florida?{" "}
                <svg
                  aria-hidden="true"
                  className="lucide lucide-plus"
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
                  <path d="M5 12h14" /> <path d="M12 5v14" />{" "}
                </svg>
              </summary>
              <p>
                Start with your down payment, closing costs, prepaid expenses
                and initial escrow. Subtract deposits and credits already
                counted toward closing. Your Loan Estimate shows an estimated
                cash-to-close figure on page 1.
              </p>
              <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">
                Read a Loan Estimate with the CFPB{" "}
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
            </details>
            <details>
              <summary>
                Can I use a VA home loan again?{" "}
                <svg
                  aria-hidden="true"
                  className="lucide lucide-plus"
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
                  <path d="M5 12h14" /> <path d="M12 5v14" />{" "}
                </svg>
              </summary>
              <p>
                Possibly. Whether you have remaining entitlement or can restore
                what you used depends on your previous loan and property. Check
                your Certificate of Eligibility before planning the next
                purchase.
              </p>
              <a href="https://www.va.gov/housing-assistance/home-loans/eligibility/">
                Check VA eligibility and restoration{" "}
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
            </details>
            <details>
              <summary>
                Why did my fixed-rate payment change?{" "}
                <svg
                  aria-hidden="true"
                  className="lucide lucide-plus"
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
                  <path d="M5 12h14" /> <path d="M12 5v14" />{" "}
                </svg>
              </summary>
              <p>
                Changes to taxes or insurance can change the escrow portion of
                your payment. Compare your annual escrow statement with last
                year’s to see what moved.
              </p>
              <a href="/blog/florida-escrow-shortage-payment-jump">
                Understand a Florida escrow shortage{" "}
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
            </details>
            <details>
              <summary>
                How do I compare refinance costs and savings?{" "}
                <svg
                  aria-hidden="true"
                  className="lucide lucide-plus"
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
                  <path d="M5 12h14" /> <path d="M12 5v14" />{" "}
                </svg>
              </summary>
              <p>
                For a rough break-even estimate, divide net upfront costs by
                monthly savings when savings are positive. Compare that time
                with how long you expect to keep the loan. Also check the new
                term and total interest.
              </p>
              <a href="/blog/refinance-break-even-florida">
                See a Florida refinance example{" "}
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
            </details>
          </div>
        </div>
      </section>
      <section className="wrap block closing">
        <div>
          <div className="eyebrow">Your mortgage plan</div>
          <h2>
            Where do we <em>start?</em>
          </h2>
        </div>
        <div className="steps">
          <a href="/get-started">
            <b>01</b> Tell me your goal
          </a>
          <a href="#numbers">
            <b>02</b> Compare the numbers
          </a>
          <a href="/contact">
            <b>03</b> Talk with Dennis
          </a>
        </div>
        <div className="actions">
          <a className="btn" href="/get-started">
            Build my mortgage plan{" "}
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
          </a>
          <a
            className="outline"
            href="https://home1st.my1003app.com/2018381/register"
          >
            Open secure application{" "}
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
        </div>
      </section>
      <dialog id="photoViewer" aria-label="Closing day photos">
        <div id="photoFrame"></div>
        <div className="photoNav">
          <button aria-label="Previous photo" id="photoBack">
            <svg
              aria-hidden="true"
              className="lucide lucide-arrow-left"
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
              <path d="m12 19-7-7 7-7" /> <path d="M19 12H5" />{" "}
            </svg>
          </button>
          <span id="photoCount" aria-live="polite"></span>
          <button aria-label="Next photo" id="photoForward">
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
          <button className="close" aria-label="Close photo" autoFocus>
            <svg
              aria-hidden="true"
              className="lucide lucide-x"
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
              <path d="M18 6 6 18" /> <path d="m6 6 12 12" />{" "}
            </svg>
          </button>
        </div>
      </dialog>
      <dialog id="alerts" aria-labelledby="alertTitle">
        <button className="close" aria-label="Close">
          <svg
            aria-hidden="true"
            className="lucide lucide-x"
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
            <path d="M18 6 6 18" /> <path d="m6 6 12 12" />{" "}
          </svg>
        </button>
        <div className="eyebrow">Rate Watch</div>
        <h2 id="alertTitle">What’s your target?</h2>
        <form method="post">
          <label>
            National index<select id="alertLoan" name="index"></select>
          </label>
          <label>
            My target is at or below (%)
            <input
              type="number"
              name="threshold"
              min=".01"
              max="25"
              step="any"
              placeholder="Enter your target"
              required
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="consent">
            <input type="checkbox" name="emailConsent" required /> Email me
            about this request.
          </label>
          <button className="btn">
            Request rate watch{" "}
            <svg
              aria-hidden="true"
              className="lucide lucide-bell"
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
              <path d="M10.268 21a2 2 0 0 0 3.464 0" />{" "}
              <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />{" "}
            </svg>
          </button>
        </form>
        <div id="notice" aria-live="polite"></div>
        <p className="fine">
          Dennis can follow up about your target. This request does not lock a
          rate. <a href="/privacy">Privacy policy</a>
        </p>
        <a className="link" href="/contact">
          Talk with Dennis about rates{" "}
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
      </dialog>
      <HomeInteractions />
    </PageShell>
  );
}
