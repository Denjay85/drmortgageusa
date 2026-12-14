import Link from "next/link";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

export const secureApplicationUrl =
  "https://home1st.my1003app.com/2018381/register";

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link prefetch={false} className="brand" href="/">
          <img alt="" src="/design/logo.webp" />
          <span>
            DR. Mortgage <b>USA</b>
            <small>DENNIS ROSS · NMLS #2018381</small>
          </span>
        </Link>
        <nav id="nav">
          <a className="mob" href="/get-started">
            Build my plan
          </a>
          <a href="/mortgage-options">Loans</a>
          <Link prefetch={false} href="/#rates">Rates</Link>
          <a href="/tools">Calculators</a>
          <a href="/dpa">Down payment help</a>
          <a href="/blog">Blog</a>
          <a href="/ask-dr-mortgage">Ask Dr. Mortgage</a>
          <a className="mob" href="tel:+18503468514">
            Call (850) 346-8514
          </a>
          <a className="mob" href="/about">
            About Dennis
          </a>
        </nav>
        <a
          aria-label="Call Dennis at 850 346 8514"
          className="call"
          href="tel:+18503468514"
        >
          <svg
            aria-hidden="true"
            className="lucide lucide-phone"
            fill="none"
            height="24"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {" "}
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>{" "}
          </svg>
          <span>(850) 346-8514</span>
        </a>
        <a className="planQuick" href="/get-started">
          Build my plan
        </a>
        <a
          className="btn apply"
          href="https://home1st.my1003app.com/2018381/register"
          rel="noopener"
          target="_blank"
        >
          Apply now{" "}
          <svg
            aria-hidden="true"
            className="lucide lucide-arrow-up-right"
            fill="none"
            height="24"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {" "}
            <path d="M7 7h10v10"></path> <path d="M7 17 17 7"></path>{" "}
          </svg>
        </a>
        <button
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Menu"
          id="menu"
        >
          <svg
            aria-hidden="true"
            className="lucide lucide-menu"
            fill="none"
            height="24"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {" "}
            <line x1="4" x2="20" y1="12" y2="12"></line>{" "}
            <line x1="4" x2="20" y1="6" y2="6"></line>{" "}
            <line x1="4" x2="20" y1="18" y2="18"></line>{" "}
          </svg>
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link prefetch={false} href="/" className="brand brand-light">
            <span className="brand-mark" aria-hidden="true">
              <Image
                src="/media/logo.webp"
                alt="DR. Mortgage USA logo"
                width={56}
                height={56}
                unoptimized
              />
            </span>
            <span>
              <strong>DR. Mortgage USA</strong>
              <small>Clear numbers. Human guidance.</small>
            </span>
          </Link>
          <p>
            Mortgage guidance for Florida buyers, homeowners, veterans, and
            investors without the call-center runaround.
          </p>
          <a className="footer-phone" href="tel:+18503468514">
            850-346-8514
          </a>
        </div>

        <div>
          <h2>Explore</h2>
          <a href="/va-loans-orlando">VA loans in Orlando</a>
          <a href="/mortgage-options">Mortgage options</a>
          <Link prefetch={false} href="/#rates">Mortgage rate trends</Link>
          <a href="/tools">Calculators & tools</a>
          <a href="/resources">Guides & updates</a>
          <a href="/dpa">Down payment assistance</a>
          <a href="/blog">Mortgage blog</a>
          <a href="/faq">Mortgage FAQ</a>
          <a href="/about">About Dennis</a>
        </div>

        <div>
          <h2>Next step</h2>
          <a href="/get-started">Build my mortgage plan</a>
          <a href="/contact">Book a conversation</a>
          <a href={secureApplicationUrl}>Secure application</a>
        </div>

        <div>
          <h2>Connect with Dennis</h2>
          <a rel="me" href="https://www.instagram.com/dr.mortgageusa/">
            Instagram
          </a>
          <a rel="me" href="https://www.facebook.com/100084710485166">
            Facebook
          </a>
          <a rel="me" href="https://www.linkedin.com/in/dennis-ross-87491257">
            LinkedIn
          </a>
          <a rel="me" href="https://www.youtube.com/@Dr.MortgageUSA">
            YouTube
          </a>
          <a rel="me" href="https://linktr.ee/dr.mortgageusa">
            Linktree
          </a>
          <a href="https://www.google.com/maps?cid=3829412552217676351">
            Google reviews
          </a>
        </div>

        <div>
          <h2>Important</h2>
          <a href="/legal#privacy">Privacy</a>
          <a href="/legal#terms">Terms</a>
          <a href="/legal#sms">SMS terms</a>
          <a href="/legal#accessibility">Accessibility</a>
          <a href="/legal#licensing">Licensing & disclosures</a>
        </div>
      </div>

      <div className="shell footer-disclosure">
        <p>
          Dennis Ross, Mortgage Loan Originator, NMLS #2018381. Licensed in
          Florida. Powered by Home 1st Lending, LLC, NMLS #1418. Equal Housing
          Opportunity. All loans are subject to credit and property approval.
          Programs, rates, and availability may change without notice.
        </p>
        <p>
          DR. Mortgage USA is Dennis Ross&apos;s professional brand and
          educational website. It is not a separate lender or mortgage company;
          mortgage loan origination is conducted through Home 1st Lending, LLC,
          NMLS #1418.
        </p>
        <p>© 2026 DR. Mortgage USA. All rights reserved.</p>
      </div>
    </footer>
  );
}

export function PageShell({
  children,
  home = false,
}: {
  children: ReactNode;
  home?: boolean;
}) {
  return (
    <div id="top" className={home ? "home" : "inner"}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </div>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`section-heading ${align === "center" ? "section-heading-center" : ""}`}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}

export function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="icon-badge" aria-hidden="true">
      {children}
    </span>
  );
}

export function PageHero({
  accent,
  scene,
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  accent?: string;
  scene?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className="page-hero"
      style={
        {
          "--scene": "url(/design/" + (scene || "home") + ".webp)",
        } as CSSProperties
      }
    >
      <div className="shell page-hero-inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>
          {title}
          {accent && (
            <>
              {" "}
              <em>{accent}</em>
            </>
          )}
        </h1>
        <p>{body}</p>
        {children ? <div className="hero-actions">{children}</div> : null}
      </div>
    </section>
  );
}

export function FinalCTA({
  title = "You do not need to have the loan figured out before we talk.",
  body = "Answer a few simple questions and I will help you find a clearer next step. No credit check is needed to start.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="final-cta">
      <div className="shell final-cta-inner">
        <div>
          <Eyebrow>Your next move</Eyebrow>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="final-cta-actions">
          <a className="button button-gold" href="/get-started">
            Build my mortgage plan
          </a>
          <a className="button button-outline-light" href="/contact">
            Book a conversation
          </a>
        </div>
      </div>
    </section>
  );
}
