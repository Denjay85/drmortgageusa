import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "../site-components";
import PathFinder from "./PathFinder";

export const metadata: Metadata = {
  title: "Build My Mortgage Plan",
  alternates: { canonical: "/get-started" },
  description:
    "Answer a few simple questions and see the likely Florida mortgage conversation to have next.",
};

export default function GetStartedPage() {
  return (
    <PageShell>
      <section className="planner">
        <div className="shell planGrid">
          <aside className="planIntro">
            <Link prefetch={false} href="/" className="returnHome">
              ← Home
            </Link>
            <div className="eyebrow">A note from Dennis</div>
            <h2>
              What’s your <em>next move?</em>
            </h2>
            <p>
              You don’t need to pick a loan yet. Tell me what you’re planning
              and I’ll show you where I’d start.
            </p>
            <ul className="check-list">
              <li>No credit check to start</li>
              <li>No Social Security number or bank details</li>
              <li>You choose how I can reach you</li>
            </ul>
            <div className="byline">
              <img alt="" src="/design/dennis.webp" />
              <div>
                <strong>Dennis Ross</strong>
                <small>Navy veteran · NMLS #2018381</small>
              </div>
            </div>
          </aside>
          <div className="planBody">
            <PathFinder />
            <div className="planFoot">
              Ready to apply?{" "}
              <a
                href="https://home1st.my1003app.com/2018381/register"
                target="_blank"
                rel="noopener"
              >
                Open the secure application ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
