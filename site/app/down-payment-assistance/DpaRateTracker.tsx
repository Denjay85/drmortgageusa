"use client";

import { useEffect, useState } from "react";
import { dpaRateSource, type DpaRateSnapshot } from "./dpa-rate-data";

type SheetResponse = {
  snapshot?: DpaRateSnapshot;
  status: "verified" | "last_verified" | "stale";
  refreshing: boolean;
  stale: boolean;
};

const offeringCounts = new Map([
  ["standard-bond", 3],
  ["standard-tba", 3],
  ["plus-tba", 6],
  ["heroes-bond", 3],
  ["heroes-tba", 3],
]);

function currentSheet(data: SheetResponse) {
  const sheet = data.snapshot;
  // The server checks age in Eastern time, including weekends and holidays.
  if (
    data.stale !== false ||
    !["verified", "last_verified"].includes(data.status) ||
    sheet?.source !== dpaRateSource || !sheet.asOf ||
    sheet.groups.length !== offeringCounts.size ||
    new Set(sheet.groups.map((group) => group.id)).size !== offeringCounts.size ||
    !sheet.groups.every((group) =>
      group.entries.length === offeringCounts.get(group.id) &&
      group.entries.every((entry) => entry.label && /^(?:\d+\.\d+%|N\/A)$/.test(entry.rate))
    )
  ) return null;
  return sheet;
}

export default function DpaRateTracker() {
  const [sheet, setSheet] = useState<DpaRateSnapshot | null>(null);
  const [status, setStatus] = useState("Checking the official rate sheet…");
  const [selected, setSelected] = useState("standard-bond");
  const active = sheet?.groups.find((group) => group.id === selected);
  const unavailable = "Rates are temporarily unavailable. Check the official sheet below.";

  useEffect(() => {
    const controller = new AbortController();
    let timer: number;
    let pending = false;
    async function refresh() {
      if (pending || document.hidden) return;
      window.clearTimeout(timer);
      pending = true;
      let delay = 60_000;
      try {
        const response = await fetch("/api/dpa-rates", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Rate sheet unavailable");
        const data: SheetResponse = await response.json();
        if (controller.signal.aborted) return;
        const next = currentSheet(data);
        setSheet(next);
        if (next) {
          const label = data.status === "verified" ? "Published" : "Last verified sheet";
          setStatus(label + " · " + next.asOf);
        } else {
          setStatus(data.refreshing ? "Checking the official rate sheet…" : unavailable);
        }
        // On a cold start the API launches a background refresh. Never show the stale seed.
        if (data.refreshing) delay = 3_000;
        else if (next && data.status === "verified") delay = 300_000;
      } catch {
        if (!controller.signal.aborted) {
          setSheet(null);
          setStatus(unavailable);
        }
      } finally {
        pending = false;
        if (!controller.signal.aborted) timer = window.setTimeout(refresh, delay);
      }
    }
    void refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const plus = selected === "plus-tba";
  return (
    <div className="dpa-rate-board" data-interaction="dpa-rate-board">
      <div className="dpa-rate-board-heading">
        <div>
          <p className="eyebrow">Florida Housing rate sheet</p>
          <h2>Compare first-mortgage <em>lock rates.</em></h2>
        </div>
        <span role="status">{status}</span>
      </div>
      <p className="dpa-source-note">
        Florida Housing Finance Corporation publishes these program rates without APRs.{" "}
        <strong>Home1st Lending quotes are separate.</strong>
      </p>
      {sheet && active && (
        <>
          <div className="dpa-rate-layout">
            <div className="dpa-rate-tabs" role="group" aria-label="Choose a program">
              {sheet.groups.map((group) => (
                <button
                  type="button"
                  key={group.id}
                  aria-pressed={group.id === selected}
                  aria-controls="dpa-rate-panel"
                  onClick={() => setSelected(group.id)}
                >
                  {group.label}<span aria-hidden="true">→</span>
                </button>
              ))}
            </div>
            <label className="dpa-program-select">
              Choose a program
              <select value={selected} onChange={(event) => setSelected(event.target.value)}>
                {sheet.groups.map((group) => (
                  <option key={group.id} value={group.id}>{group.label}</option>
                ))}
              </select>
            </label>
            <div className="dpa-rate-panel" id="dpa-rate-panel" aria-live="polite">
              <div className="dpa-rate-summary">
                <h3>{active.label}</h3>
                <span>{active.fico}</span>
              </div>
              <p>{plus ? "Freddie Mac HFA Advantage" : active.assistance}</p>
              <table aria-label={active.label + " first-mortgage lock rates"}>
                <thead>
                  <tr><th scope="col">{plus ? "Assistance" : "Loan type"}</th><th scope="col">Lock rate</th></tr>
                </thead>
                <tbody>
                  {active.entries.map((entry) => (
                    <tr key={entry.label + (entry.detail || "")}>
                      <th scope="row">{entry.label}{entry.detail && <small>{entry.detail}</small>}</th>
                      <td>{entry.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {active.entries.some((entry) => entry.detail) && <small>AMI means area median income.</small>}
            </div>
          </div>
          {sheet.heroesFunding && (
            <div className="dpa-rate-notice">
              <strong>Funding update</strong> {sheet.heroesFunding}
            </div>
          )}
        </>
      )}
      <a className="dpa-source-link" href={dpaRateSource}>
        View the official Florida Housing rate sheet <span aria-hidden="true">↗</span>
      </a>
      <p className="dpa-rate-disclosure">
        Program lock rates are not ordinary retail rate quotes and do not
        guarantee eligibility, approval, funds, or a lock. Rates may change
        during the day. Income, purchase price, property, first-time-buyer
        rules, loan type, participating lender requirements, and available
        funding still apply. County programs may not publish one daily
        first-mortgage rate.
      </p>
    </div>
  );
}
