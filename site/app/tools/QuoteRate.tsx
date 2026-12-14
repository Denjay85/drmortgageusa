import { useState } from "react";

export function useQuoteRate() {
  const [input, setInput] = useState("");
  const value = Number(input);
  const valid =
    input.trim() !== "" && Number.isFinite(value) && value > 0 && value <= 100;
  return { input, setInput, valid, value: valid ? value : Number.NaN };
}

export function QuoteRate({
  quote,
  label = "Your interest rate (%)",
  variable = false,
}: {
  quote: ReturnType<typeof useQuoteRate>;
  label?: string;
  variable?: boolean;
}) {
  return (
    <div className="quoteFields">
      <label className="field">
        <span>{label}</span>
        <input
          type="number"
          required
          inputMode="decimal"
          autoComplete="off"
          min="0.000001"
          max="100"
          step="any"
          placeholder="Enter your rate"
          value={quote.input}
          data-quote-rate=""
          onChange={(e) => quote.setInput(e.currentTarget.value)}
        />
      </label>
      <label className="field">
        <span>APR from your quote (%)</span>
        <input
          type="number"
          inputMode="decimal"
          autoComplete="off"
          min="0"
          step="any"
          placeholder="Optional"
          data-quote-apr=""
        />
      </label>
      <small>
        {quote.input && !quote.valid
          ? "Enter a positive rate up to 100%."
          : variable
            ? "Use the variable rate from your HELOC disclosure. Your payment can change. APR is for reference only."
            : "Use the interest rate for the payment. The annual percentage rate (APR) is for comparison only."}
      </small>
    </div>
  );
}
export function AwaitingRate({ multiple = false }: { multiple?: boolean }) {
  return (
    <section className="studio-result awaiting" aria-live="polite">
      <div className="eyebrow">Your estimate</div>
      <h3>
        {multiple
          ? "Enter both rates to compare payments."
          : "Enter your rate to see the numbers."}
      </h3>
      <p>
        {multiple
          ? "Use your current loan statement and the new quote."
          : "If you have a Loan Estimate, your interest rate is on page 1. You’ll find the APR on page 3."}
      </p>
      <a href="/contact">Don’t have a quote yet? Ask Dennis ↗</a>
    </section>
  );
}
