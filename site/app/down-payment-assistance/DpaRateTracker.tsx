export default function DpaRateTracker() {
  return (
    <div className="dpa-rate-board" data-interaction="dpa-rate-board">
      <div className="dpa-rate-board-heading">
        <div>
          <p className="eyebrow">Florida program rate sheet</p>
          <h2>Check Florida’s current program rates.</h2>
          <p>
            Use the official Florida Housing rate sheet to compare programs,
            then bring your questions to Dennis.
          </p>
        </div>
      </div>
      <div className="dpa-rate-notice" role="status">
        <a href="https://www.ehousingplus.com/homeownership/florida-housing-finance-corporation/program-highlights/">
          View the official Florida Housing rate sheet
        </a>
      </div>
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
