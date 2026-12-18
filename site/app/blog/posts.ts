export type BlogCategory = "Buying" | "VA loans" | "Self-employed" | "Market strategy" | "Homeownership";

export type BlogPost = {
  title: string;
  description: string;
  date: string;
  category: BlogCategory;
  url: string;
};

// Complete fallback archive. The live endpoint refreshes this list in the browser.
export const blogPosts: BlogPost[] = [
  {
    "category": "Buying",
    "date": "2026-12-17",
    "description": "Buying an Orlando home with leased solar panels? Ask for the lease, payment schedule, transfer terms, and title filings before your lender reviews the house.",
    "title": "Buying With Leased Solar Panels in Orlando",
    "url": "/blog/leased-solar-panels-orlando-home-buyers"
  },
  {
    "category": "Buying",
    "date": "2026-12-14",
    "description": "Buying an Orlando condo? Learn what dues cover, how to compare the reserve balance and funding plan, and what to ask about repairs before you make an offer.",
    "title": "Orlando Condo Dues vs. Reserves",
    "url": "/blog/orlando-condo-dues-vs-reserves"
  },
  {
    "category": "Homeownership",
    "date": "2026-12-11",
    "description": "Learn how Florida homeowners can calculate refinance break-even, compare closing costs and monthly savings, and check the balance they would owe at a sale.",
    "title": "Refinance Break-Even in Florida",
    "url": "/blog/refinance-break-even-florida"
  },
  {
    "category": "Buying",
    "date": "2026-12-08",
    "description": "Selling a Florida home? Learn why your mortgage payoff quote can differ from your principal balance, what to ask your servicer, and when to request an update.",
    "title": "Mortgage Payoff vs. Balance in Florida",
    "url": "/blog/mortgage-payoff-vs-principal-balance-florida"
  },
  {
    "category": "Buying",
    "date": "2026-12-05",
    "description": "Closing Disclosure payment went up? Orlando buyers can compare it with the Loan Estimate and see whether taxes, insurance, or loan terms drove the change.",
    "title": "Why Your Closing Disclosure Payment Went Up",
    "url": "/blog/closing-disclosure-payment-increase-orlando"
  },
  {
    "category": "Homeownership",
    "date": "2026-11-20",
    "description": "Trying to remove PMI in Florida? Learn how Orlando homeowners can check the original value, ask for cancellation, and avoid ordering an appraisal too soon.",
    "title": "How to Remove PMI in Florida",
    "url": "/blog/remove-pmi-florida"
  },
  {
    "category": "Homeownership",
    "date": "2026-11-17",
    "description": "Mortgage servicing transfers in Florida: how Orlando homeowners can verify the next payment destination, review autopay, and keep records when servicers change.",
    "title": "Mortgage Servicing Transfers in Florida",
    "url": "/blog/mortgage-servicing-transfers-florida"
  },
  {
    "category": "Buying",
    "date": "2026-11-14",
    "description": "Expired mortgage preapprovals in Florida: what Orlando buyers should refresh, which changes to flag, and what to ask before using an old letter to make offers.",
    "title": "Expired Mortgage Preapprovals in Florida",
    "url": "/blog/expired-mortgage-preapprovals-florida"
  },
  {
    "category": "Buying",
    "date": "2026-11-11",
    "description": "Orlando seller rent-back agreements and mortgage occupancy: what Florida buyers should ask about move-in dates, lender review, insurance, and possession plans.",
    "title": "Orlando Seller Rent-Back and Mortgage Occupancy",
    "url": "/blog/orlando-seller-rent-back-mortgage-occupancy"
  },
  {
    "category": "Homeownership",
    "date": "2026-11-05",
    "description": "Florida home insurance renewal and mortgage escrow: Orlando homeowners can review coverage, payment timing, and servicer questions before switching policies.",
    "title": "Florida Home Insurance Renewal and Escrow",
    "url": "/blog/home-insurance-renewal-mortgage-escrow-florida"
  },
  {
    "category": "Homeownership",
    "date": "2026-11-02",
    "description": "Extra mortgage principal payments in Florida: Orlando homeowners can compare balance reduction, required payments, recast questions, and checks before paying.",
    "title": "Extra Mortgage Principal Payments in Florida",
    "url": "/blog/extra-mortgage-principal-payments-florida"
  },
  {
    "category": "Buying",
    "date": "2026-10-30",
    "description": "Mortgage wire fraud at Florida closings: learn what Orlando buyers should verify before sending closing funds, how to spot changes, and when to call the bank.",
    "title": "Mortgage Wire Fraud at Florida Closings",
    "url": "/blog/mortgage-wire-fraud-florida-closing"
  },
  {
    "category": "Buying",
    "date": "2026-10-27",
    "description": "First mortgage payment after closing in Florida: understand timing, prepaid interest, and an Orlando budget checklist before your first due date arrives.",
    "title": "First Mortgage Payment After Closing in Florida",
    "url": "/blog/first-mortgage-payment-after-closing-florida"
  },
  {
    "category": "Buying",
    "date": "2026-10-24",
    "description": "Mortgage shopping credit inquiries in Florida: learn how scoring windows work and plan your Orlando lender comparisons without assuming every pull is harmless.",
    "title": "Mortgage Shopping Credit Inquiries in Florida",
    "url": "/blog/mortgage-shopping-credit-inquiries-florida"
  },
  {
    "category": "Buying",
    "date": "2026-10-21",
    "description": "Comparing HOA vs non-HOA homes in Orlando? Check dues, maintenance, documents, and your full Florida housing budget before choosing a home or making an offer.",
    "title": "HOA vs Non-HOA Homes in Orlando: What to Check",
    "url": "/blog/hoa-vs-non-hoa-homes-orlando"
  },
  {
    "category": "Buying",
    "date": "2026-10-20",
    "description": "Explore conventional one-time close construction loans in Florida: land equity, builder approval, draw payments, and project planning with an Orlando broker.",
    "title": "Conventional One-Time Close Loans in Florida",
    "url": "/blog/conventional-one-time-close-construction-loan-florida"
  },
  {
    "category": "Buying",
    "date": "2026-10-18",
    "description": "Buying a Florida home before your current home sells? Review mortgage qualification, sale proceeds, and overlap planning with an Orlando loan officer first.",
    "title": "Buying Before Your Florida Home Sells",
    "url": "/blog/buying-florida-home-current-home-listed-not-sold"
  },
  {
    "category": "Buying",
    "date": "2026-10-15",
    "description": "Earnest money documentation for Florida homebuyers: learn what to save, how to review your closing credit, and what to ask your Orlando lender before paying.",
    "title": "Earnest Money Documentation for Florida Buyers",
    "url": "/blog/earnest-money-deposit-mortgage-documentation-florida"
  },
  {
    "category": "Buying",
    "date": "2026-10-12",
    "description": "Should you pay off your car before buying a home in Florida? Compare mortgage qualification, closing cash, and savings with a lender before you move money.",
    "title": "Pay Off Your Car Before Buying a Florida Home?",
    "url": "/blog/pay-off-car-before-buying-home-florida"
  },
  {
    "category": "Buying",
    "date": "2026-10-06",
    "description": "Learn how appraisal reconsideration of value works for Orlando homebuyers. Review evidence, lender steps, comparable sales, and closing risks in Florida.",
    "title": "Orlando Appraisal Reconsideration of Value",
    "url": "/blog/orlando-appraisal-reconsideration-of-value"
  },
  {
    "category": "Homeownership",
    "date": "2026-10-03",
    "description": "Compare a home equity loan vs cash-out refinance in Florida. Review costs, existing mortgage terms, cash received, and repayment risks for Orlando homeowners.",
    "title": "Florida Home Equity Loan vs Cash-Out Refinance",
    "url": "/blog/home-equity-loan-vs-cash-out-refinance-florida"
  },
  {
    "category": "Buying",
    "date": "2026-09-30",
    "description": "Use this Florida final walkthrough and mortgage closing checklist to review repairs, closing documents, wire safety, and key handoff before buying in Orlando.",
    "title": "Florida Final Walkthrough and Closing Checklist",
    "url": "/blog/florida-homebuyer-final-walkthrough-mortgage-closing-checklist"
  },
  {
    "category": "Buying",
    "date": "2026-09-27",
    "description": "Learn how large bank deposits can affect mortgage approval in Florida and Orlando, what documents lenders may request, and how to preserve a clean paper trail.",
    "title": "How Large Bank Deposits Affect Mortgage Approval in Florida",
    "url": "/blog/how-large-bank-deposits-affect-mortgage-approval-florida"
  },
  {
    "category": "Buying",
    "date": "2026-09-21",
    "description": "Learn when Florida and Orlando mortgage underwriters request a letter of explanation, what to include, what to attach, and which mistakes can delay review.",
    "title": "Mortgage Underwriting Letters of Explanation for Florida Homebuyers",
    "url": "/blog/mortgage-underwriting-letters-explanation-florida"
  },
  {
    "category": "Buying",
    "date": "2026-09-18",
    "description": "Conditional approval is not clear to close. Learn what Florida and Orlando mortgage buyers should document, avoid, and verify before signing at closing.",
    "title": "Conditional Approval vs Clear to Close in Florida: What Buyers Need to Know",
    "url": "/blog/conditional-approval-vs-clear-to-close-florida"
  },
  {
    "category": "VA loans",
    "date": "2026-09-15",
    "description": "Learn how a VA one-time close construction loan can help Central Florida veterans finance land and a new build through one coordinated mortgage closing.",
    "title": "VA One-Time Close Construction Loans in Florida: Build With One Closing",
    "url": "/blog/va-one-time-close-construction-loan-florida"
  },
  {
    "category": "Buying",
    "date": "2026-09-15",
    "description": "Florida condo rental restrictions can affect Orlando second-home and investment financing. Learn what lenders review before you buy or rent the unit today.",
    "title": "Florida Condo Rental Restrictions for Second Homes and Investments",
    "url": "/blog/florida-condo-rental-restrictions-second-home-investment-financing"
  },
  {
    "category": "Buying",
    "date": "2026-09-12",
    "description": "Florida condo master insurance deductibles can affect mortgage approval. Learn what Orlando buyers should verify before contract deadlines get tight now.",
    "title": "Florida Condo Master Insurance Deductibles and Mortgage Approval",
    "url": "/blog/florida-condo-master-insurance-deductibles-mortgage-approval"
  },
  {
    "category": "Buying",
    "date": "2026-09-09",
    "description": "Buying a Florida condo with pending litigation? Learn what Orlando mortgage lenders review, which documents matter, and why financing may be delayed today.",
    "title": "Buying a Florida Condo With Pending Litigation",
    "url": "/blog/buying-florida-condo-pending-litigation"
  },
  {
    "category": "Buying",
    "date": "2026-09-06",
    "description": "Florida condo questionnaire guide for mortgage buyers. Learn what Orlando lenders review, which documents matter, and how to prevent financing delays.",
    "title": "Florida Condo Questionnaire Explained for Mortgage Buyers",
    "url": "/blog/florida-condo-questionnaire-mortgage-buyers"
  },
  {
    "category": "VA loans",
    "date": "2026-09-03",
    "description": "Learn how to check VA-approved condos in Florida, read project search results, and spot documents Orlando veterans should verify before making an offer.",
    "title": "VA-Approved Condos in Florida: How Veterans Can Check a Project",
    "url": "/blog/va-approved-condos-florida-check-project"
  },
  {
    "category": "Buying",
    "date": "2026-08-31",
    "description": "FHA condo single-unit approval may open a path in unapproved projects. Learn what Orlando and Florida buyers should verify before making an offer in 2026.",
    "title": "FHA Condo Single-Unit Approval Basics for Florida Homebuyers",
    "url": "/blog/fha-condo-single-unit-approval-florida"
  },
  {
    "category": "Buying",
    "date": "2026-08-28",
    "description": "Florida condo special assessments can affect mortgage approval, cash to close, and project eligibility. Learn what Orlando buyers should verify before an offer.",
    "title": "Florida Condo Special Assessments and Mortgage Approval",
    "url": "/blog/florida-condo-special-assessments-mortgage-approval"
  },
  {
    "category": "Buying",
    "date": "2026-08-25",
    "description": "Florida bridge loan basics for move-up homebuyers: learn how short-term financing can bridge purchase and sale timing, plus costs, risks, and backup plans.",
    "title": "Florida Bridge Loan Basics for Move-Up Homebuyers",
    "url": "/blog/florida-bridge-loan-basics-move-up-homebuyers"
  },
  {
    "category": "Buying",
    "date": "2026-08-22",
    "description": "Asset depletion mortgage basics for Florida retirees: learn how eligible retirement assets may become qualifying income, plus limits, documents, and tradeoffs.",
    "title": "Asset Depletion Mortgage Basics for Florida Retirees",
    "url": "/blog/asset-depletion-mortgage-florida-retirees"
  },
  {
    "category": "Self-employed",
    "date": "2026-08-19",
    "description": "DSCR loans explained for Florida real estate investors: learn the formula, rental income rules, costs, qualification factors, risks, and questions to ask.",
    "title": "DSCR Loans Explained for Florida Real Estate Investors",
    "url": "/blog/dscr-loans-explained-florida-real-estate-investors"
  },
  {
    "category": "Buying",
    "date": "2026-08-19",
    "description": "Temporary 2-1 buydown basics for Orlando and Florida homebuyers, including payment steps, qualification, seller funding, risks, and questions to ask now.",
    "title": "Temporary 2-1 Buydown Basics for Orlando and Florida Homebuyers",
    "url": "/blog/temporary-2-1-buydown-orlando-florida-homebuyers"
  },
  {
    "category": "Buying",
    "date": "2026-08-13",
    "description": "Florida title insurance basics for Orlando homebuyers: learn about owner and lender policies, costs, coverage limits, and questions to ask before closing.",
    "title": "Florida Title Insurance and Lender Policy Basics for Homebuyers",
    "url": "/blog/florida-title-insurance-lender-policy-basics-homebuyers"
  },
  {
    "category": "Homeownership",
    "date": "2026-08-10",
    "description": "Compare mortgage recast vs refinance in Florida. Learn how each may change your payment, rate, term, costs, and approval needs before choosing a path.",
    "title": "Mortgage Recast vs Refinance in Florida",
    "url": "/blog/mortgage-recast-vs-refinance-florida"
  },
  {
    "category": "Buying",
    "date": "2026-08-07",
    "description": "Employment changes before mortgage closing can affect approval. Learn what Florida and Orlando buyers should report, document, and avoid before closing.",
    "title": "Employment Changes Before Mortgage Closing in Florida",
    "url": "/blog/employment-changes-before-mortgage-closing-florida"
  },
  {
    "category": "Homeownership",
    "date": "2026-08-04",
    "description": "Florida cash-out refinance closing costs explained. Learn what Orlando homeowners should budget for, compare, and verify before replacing their mortgage.",
    "title": "Florida Cash-Out Refinance Closing Cost Checklist",
    "url": "/blog/florida-cash-out-refinance-closing-cost-checklist"
  },
  {
    "category": "Buying",
    "date": "2026-08-01",
    "description": "Buying a Florida home with student loan debt? Learn how lenders review payments, DTI, repayment plans, documentation, and Orlando mortgage approval options.",
    "title": "Buying a Florida Home With Student Loan Debt",
    "url": "/blog/buying-florida-home-with-student-loan-debt"
  },
  {
    "category": "Buying",
    "date": "2026-07-29",
    "description": "Orlando appraisal gap options explained for Florida homebuyers, including price renegotiation, added cash, financing changes, seller credits, and exit rights.",
    "title": "Orlando Appraisal Gap Options When Home Value Is Low",
    "url": "/blog/orlando-appraisal-gap-options-low-home-value"
  },
  {
    "category": "Buying",
    "date": "2026-07-26",
    "description": "Florida co-borrower vs cosigner mortgage differences explained for Orlando homebuyers, including income, credit, ownership, liability, and approval risks.",
    "title": "Florida Co-Borrower vs Cosigner Mortgage Differences",
    "url": "/blog/florida-co-borrower-vs-cosigner-mortgage-differences"
  },
  {
    "category": "Buying",
    "date": "2026-07-23",
    "description": "Florida mortgage rate lock guide for Orlando buyers: learn when to lock, lock periods, extension costs, float-down options, and closing risks to avoid.",
    "title": "Florida Mortgage Rate Lock Guide for Orlando Buyers",
    "url": "/blog/florida-mortgage-rate-lock-guide-orlando-buyers"
  },
  {
    "category": "Self-employed",
    "date": "2026-07-20",
    "description": "Florida mortgage reserves explained for Orlando buyers and investors, including eligible assets, documentation, seasoning, and post-closing cash planning.",
    "title": "Florida Mortgage Reserves Explained for Buyers and Investors",
    "url": "/blog/florida-mortgage-reserves-buyers-investors"
  },
  {
    "category": "Self-employed",
    "date": "2026-07-17",
    "description": "Orlando short-term rental financing basics for Florida investors, including loan options, income review, reserves, insurance, zoning, and approval risks.",
    "title": "Orlando Short-Term Rental Financing Basics for Investors",
    "url": "/blog/orlando-short-term-rental-financing-basics-investors"
  },
  {
    "category": "Buying",
    "date": "2026-07-14",
    "description": "Buying a Florida home after divorce? Use this mortgage approval checklist for credit, income, debts, support, assets, title, and smart timing in Orlando.",
    "title": "Buying a Florida Home After Divorce: Mortgage Approval Checklist",
    "url": "/blog/buying-florida-home-after-divorce-mortgage-checklist"
  },
  {
    "category": "Buying",
    "date": "2026-07-11",
    "description": "Florida manufactured home mortgage rules explained for buyers, including land ownership, titles, foundations, age, inspections, insurance, and loan approval.",
    "title": "Florida Manufactured Home Mortgage Rules Buyers Should Know",
    "url": "/blog/florida-manufactured-home-mortgage-rules"
  },
  {
    "category": "Homeownership",
    "date": "2026-07-08",
    "description": "Orlando FHA 203k renovation loan basics for Florida buyers: how financing repairs works, contractors, escrow, timelines, appraisal rules, and approval risks.",
    "title": "Orlando FHA 203k Renovation Loan Basics for Buyers",
    "url": "/blog/orlando-fha-203k-renovation-loan-basics"
  },
  {
    "category": "Self-employed",
    "date": "2026-07-02",
    "description": "Florida bank statement mortgage loans for self-employed Orlando buyers: how they work, documents needed, risks, reserves, and questions to ask.",
    "title": "Florida Bank Statement Mortgage Loans for Self-Employed Borrowers",
    "url": "/blog/florida-bank-statement-mortgage-loans-self-employed"
  },
  {
    "category": "Self-employed",
    "date": "2026-06-29",
    "description": "Florida mortgage gift funds rules for Orlando buyers in 2026: who can give money, gift letters, bank statements, FHA, VA, and conventional rules.",
    "title": "Florida Mortgage Gift Funds Rules for Homebuyers",
    "url": "/blog/florida-mortgage-gift-funds-rules-2026"
  },
  {
    "category": "Self-employed",
    "date": "2026-06-26",
    "description": "Florida self-employed mortgage checklist for Orlando buyers in 2026: tax returns, bank statements, P&L, K-1s, income history, and lender documentation tips.",
    "title": "Florida Self-Employed Borrower Documentation Checklist",
    "url": "/blog/florida-self-employed-borrower-documentation-checklist"
  },
  {
    "category": "Market strategy",
    "date": "2026-06-23",
    "description": "Compare rate buydown vs price reduction for Florida buyers in 2026, including monthly payment, cash to close, seller credits, and Orlando mortgage strategy.",
    "title": "Rate Buydown vs Price Reduction for Florida Buyers",
    "url": "/blog/rate-buydown-vs-price-reduction-florida-buyers"
  },
  {
    "category": "Buying",
    "date": "2026-06-20",
    "description": "Florida condo financing red flags for 2026, including warrantable rules, HOA issues, insurance, reserves, litigation, and Orlando buyer checks before offers.",
    "title": "Condo Financing Red Flags in Florida",
    "url": "/blog/condo-financing-red-flags-florida-2026"
  },
  {
    "category": "VA loans",
    "date": "2026-06-17",
    "description": "VA residual income explained for Florida veterans buying in Orlando, including family size, region rules, debts, taxes, childcare, and what lenders review.",
    "title": "VA Residual Income Explained for Florida Veterans",
    "url": "/blog/va-residual-income-florida-veterans-2026"
  },
  {
    "category": "Homeownership",
    "date": "2026-06-14",
    "description": "Orlando move-up buyer strategy for Florida homeowners who need cash reserves, seller credits, payment control, and a mortgage plan before buying.",
    "title": "Orlando Move-Up Buyer Strategy: Keep Cash Without Overbuying",
    "url": "/blog/orlando-move-up-buyer-strategy-keeping-cash"
  },
  {
    "category": "Homeownership",
    "date": "2026-06-11",
    "description": "Florida escrow shortage guide for homeowners. Learn why mortgage payments jump after buying, how taxes and insurance affect escrow, and what to check.",
    "title": "Florida Escrow Shortage After Buying a Home: Why Payments Jump",
    "url": "/blog/florida-escrow-shortage-payment-jump"
  },
  {
    "category": "VA loans",
    "date": "2026-06-08",
    "description": "Florida veterans using VA loans should understand VA appraisal repairs, minimum property requirements, seller negotiations, insurance issues, and closing delays.",
    "title": "VA Appraisal Repairs in Florida: What Veterans Should Know Before Closing",
    "url": "/blog/va-appraisal-repairs-florida-2026"
  },
  {
    "category": "Market strategy",
    "date": "2026-06-05",
    "description": "Orlando new construction buyers should compare builder incentives, preferred lender credits, rate buydowns, closing costs, and total mortgage payment in 2026.",
    "title": "New Construction Builder Incentives in Orlando: What Buyers Should Check First",
    "url": "/blog/new-construction-builder-incentives-orlando-2026"
  },
  {
    "category": "Homeownership",
    "date": "2026-06-02",
    "description": "Florida homeowners insurance can affect mortgage approval, monthly payment, debt-to-income ratio, cash to close, and Orlando buyer affordability in 2026.",
    "title": "How Florida Homeowners Insurance Can Affect Your Mortgage Approval",
    "url": "/blog/florida-homeowners-insurance-mortgage-approval-2026"
  },
  {
    "category": "Buying",
    "date": "2026-05-30",
    "description": "Florida buyers should understand inspection waivers, repair limits, insurance issues, appraisal risk, and Orlando contract strategy before making an offer.",
    "title": "What Florida Buyers Should Know Before Waiving Inspections or Repairs",
    "url": "/blog/florida-buyers-waiving-inspections-repairs-2026"
  },
  {
    "category": "Buying",
    "date": "2026-05-27",
    "description": "Learn how to compare mortgage quotes in Florida, including APR, points, lender credits, fees, closing costs, and Orlando buyer mistakes to avoid in 2026.",
    "title": "How to Compare Mortgage Quotes: APR, Points, Lender Credits, and Fees",
    "url": "/blog/how-to-compare-mortgage-quotes-apr-points-lender-credits-fees"
  },
  {
    "category": "VA loans",
    "date": "2026-05-24",
    "description": "VA seller help can exceed 4% when structured correctly. Learn what counts toward the cap and build your Florida offer strategy with Dennis Ross, DrMortgageUSA.",
    "title": "VA Loan Seller Credits in Florida: Beyond 4%",
    "url": "/blog/va-loan-seller-concessions-florida"
  },
  {
    "category": "Buying",
    "date": "2026-05-22",
    "description": "Why your mortgage pre-approval amount is not your real homebuying budget in Orlando, Florida. Learn payment comfort, taxes, insurance, DTI, and cash to close.",
    "title": "Why Your Pre-Approval Amount Is Not Your Real Homebuying Budget",
    "url": "/blog/why-preapproval-amount-not-real-homebuying-budget"
  },
  {
    "category": "VA loans",
    "date": "2026-05-09",
    "description": "VA loan occupancy requirements in Florida for 2026. Learn the 60-day rule, spouse occupancy, PCS exceptions, and Orlando buyer mistakes to avoid today.",
    "title": "VA Loan Occupancy Requirements in Florida: 2026 Guide",
    "url": "/blog/va-loan-occupancy-requirements-florida-2026"
  },
  {
    "category": "Buying",
    "date": "2026-05-06",
    "description": "VA termite inspection requirements in Florida for 2026. Learn when wood-destroying insect reports are required and how Orlando VA buyers avoid delays.",
    "title": "VA Termite Inspection Requirements in Florida: 2026 Guide",
    "url": "/blog/va-termite-inspection-requirements-florida-2026"
  },
  {
    "category": "Buying",
    "date": "2026-05-03",
    "description": "VA minimum property requirements Florida guide for 2026. Learn what VA appraisers check, common repair issues, and how Orlando buyers can avoid delays.",
    "title": "VA Minimum Property Requirements in Florida: 2026 Guide",
    "url": "/blog/va-minimum-property-requirements-florida-2026"
  },
  {
    "category": "Buying",
    "date": "2026-04-24",
    "description": "Credit repair strategy for buying a home in Florida. Learn what hurts approval, how to raise scores, and what Orlando buyers should fix first in 2026.",
    "title": "Credit Repair Strategy for Buying a Home in Florida",
    "url": "/blog/credit-repair-strategy-buying-home-florida"
  },
  {
    "category": "Self-employed",
    "date": "2026-04-22",
    "description": "Investment property loans in Florida for 2026. Learn down payment requirements, rates, reserves, and what Orlando real estate investors need to qualify.",
    "title": "Investment Property Loans in Florida: 2026 Guide",
    "url": "/blog/investment-property-loans-florida-2026"
  },
  {
    "category": "Homeownership",
    "date": "2026-04-17",
    "description": "Florida homestead exemption guide for new homeowners. Learn how it lowers property taxes, when to file, and what Orlando buyers need to know in 2026.",
    "title": "Florida Homestead Exemption Guide for New Homeowners",
    "url": "/blog/florida-homestead-exemption-guide-new-homeowners"
  },
  {
    "category": "Homeownership",
    "date": "2026-04-14",
    "description": "Learn how property taxes work in Florida for new homebuyers, including reassessment, homestead impact, escrows, and what Orlando buyers should budget for in 2026.",
    "title": "How Property Taxes Work in Florida for New Homebuyers",
    "url": "/blog/how-property-taxes-work-florida-new-homebuyers"
  },
  {
    "category": "Buying",
    "date": "2026-04-11",
    "description": "Buying a condo in Florida? Learn how warrantable vs non-warrantable condo financing works, what Orlando buyers should watch, and how HOA rules can impact approval.",
    "title": "HOA and Condo Financing in Florida: Warrantable vs Non-Warrantable",
    "url": "/blog/hoa-condo-financing-florida-warrantable-vs-non-warrantable"
  },
  {
    "category": "Homeownership",
    "date": "2026-04-07",
    "description": "Thinking about refinancing out of FHA to conventional in Florida? Learn when it makes sense, how to remove mortgage insurance, and what Orlando homeowners need to qualify.",
    "title": "Refinancing Out of FHA to Conventional in Florida",
    "url": "/blog/refinancing-out-of-fha-to-conventional-florida"
  },
  {
    "category": "Buying",
    "date": "2026-03-30",
    "description": "Learn how debt-to-income ratio affects your mortgage approval in Florida. DTI limits for VA, FHA, and conventional loans, plus strategies to lower yours in Orlando.",
    "title": "Debt-to-Income Ratio Explained for Florida Homebuyers",
    "url": "/blog/debt-to-income-ratio-florida-homebuyers"
  },
  {
    "category": "VA loans",
    "date": "2026-03-24",
    "description": "Complete VA funding fee guide for 2026. Learn current rates, who qualifies for exemptions, how to finance it, and what it means for Florida veterans buying a home.",
    "title": "VA Funding Fee Guide 2026: Who Pays, Exemptions, and How It Works",
    "url": "/blog/va-funding-fee-guide-2026"
  },
  {
    "category": "Buying",
    "date": "2026-03-21",
    "description": "Complete breakdown of closing costs in Florida for 2026. Learn what buyers and sellers pay, typical amounts in Orlando, and how to reduce your out-of-pocket costs.",
    "title": "Closing Costs in Florida Explained: What You'll Actually Pay in 2026",
    "url": "/blog/closing-costs-florida-explained-2026"
  },
  {
    "category": "Buying",
    "date": "2026-03-18",
    "description": "Preapproval vs prequalification in Florida: learn the real difference, which one sellers and realtors require, and how to get a strong preapproval in Orlando.",
    "title": "Mortgage Preapproval vs Prequalification in Florida: What's the Difference?",
    "url": "/blog/mortgage-preapproval-vs-prequalification-florida"
  },
  {
    "category": "Buying",
    "date": "2026-03-17",
    "description": "How much house can you afford in Orlando? Calculate your home buying budget using income, debt, and down payment. Real affordability guidance for 2026 buyers.",
    "title": "How Much House Can You Afford in Orlando? 2026 Guide",
    "url": "/blog/how-much-house-afford-orlando-2026"
  },
  {
    "category": "Buying",
    "date": "2026-03-15",
    "description": "Complete guide to Florida mortgage closings in 2026. Learn what documents you'll sign, who attends, timeline, costs, and what to expect at your Orlando closing.",
    "title": "What Happens at a Mortgage Closing in Florida: Step-by-Step Guide 2026",
    "url": "/blog/what-happens-mortgage-closing-florida"
  },
  {
    "category": "VA loans",
    "date": "2026-03-12",
    "description": "Can you assume a VA loan in Florida? Learn who qualifies, how the process works, benefits and risks, and when VA assumption makes sense in Orlando.",
    "title": "VA Loan Assumability Guide for Florida: Everything You Need to Know in 2026",
    "url": "/blog/va-loan-assumability-guide-florida-2026"
  },
  {
    "category": "Self-employed",
    "date": "2026-03-10",
    "description": "Self-employed or 1099 contractor in Florida? Learn how lenders calculate your income, what documents you need, and which loan programs work best in Orlando.",
    "title": "How to Qualify for a Mortgage with 1099 Income in Florida",
    "url": "/blog/how-to-qualify-mortgage-1099-income-florida"
  },
  {
    "category": "Homeownership",
    "date": "2026-03-09",
    "description": "HELOC or home equity loan in Florida? Compare rates, fees, tax benefits, and payment structures. Learn which option works better for your situation in Orlando.",
    "title": "HELOC vs Home Equity Loan Florida: Which Is Better in 2026?",
    "url": "/blog/heloc-vs-home-equity-loan-florida-2026"
  },
  {
    "category": "VA loans",
    "date": "2026-03-03",
    "description": "What credit score do you need for a VA loan in Florida? The VA has no minimum, but lenders do. Learn the real numbers, how overlays work, and how to qualify in 2026.",
    "title": "VA Loan Credit Score Requirements in Florida (2026)",
    "url": "/blog/va-loan-credit-score-requirements-florida-2026"
  },
  {
    "category": "Buying",
    "date": "2026-03-03",
    "description": "Seller concessions let the seller pay your closing costs in Florida. Learn the limits for VA, FHA, and conventional loans, how to negotiate them, and when they make sense.",
    "title": "How Seller Concessions Work in Florida (2026 Guide)",
    "url": "/blog/how-seller-concessions-work-florida"
  },
  {
    "category": "Buying",
    "date": "2026-02-26",
    "description": "Compare Florida down payment assistance programs, repayment terms and local options. Find the official Florida Housing program sheet.",
    "title": "Down Payment Assistance Programs in Florida (2026) | Orlando Focus",
    "url": "/blog/down-payment-assistance-programs-florida-2026"
  },
  {
    "category": "VA loans",
    "date": "2026-02-22",
    "description": "Complete guide to the VA IRRRL (Interest Rate Reduction Refinance Loan) for Florida veterans in 2026. Requirements, costs, timeline, and when it makes sense to refinance.",
    "title": "IRRRL: VA Streamline Refinance Guide for Florida Veterans 2026",
    "url": "/blog/irrrl-va-streamline-refinance-florida-2026"
  },
  {
    "category": "Buying",
    "date": "2026-02-22",
    "description": "A clear, line-by-line guide to reading your Loan Estimate in Florida. Understand interest rates, closing costs, APR, and what to compare between lenders.",
    "title": "How to Read a Loan Estimate in Florida",
    "url": "/blog/how-to-read-loan-estimate-florida"
  },
  {
    "category": "VA loans",
    "date": "2026-02-22",
    "description": "Learn how Florida veterans can qualify for a VA loan after bankruptcy or foreclosure. Waiting periods, credit requirements, and steps to get approved explained.",
    "title": "VA Loan After Bankruptcy or Foreclosure in Florida",
    "url": "/blog/va-loan-after-bankruptcy-foreclosure-florida"
  },
  {
    "category": "Market strategy",
    "date": "2026-02-22",
    "description": "An in-depth look at the Orlando housing market in 2026. Home prices, inventory trends, interest rates, and what buyers and sellers should expect this year.",
    "title": "Orlando Housing Market Outlook 2026: What Buyers and Sellers Need to Know",
    "url": "/blog/orlando-housing-market-outlook-2026"
  },
  {
    "category": "VA loans",
    "date": "2026-02-22",
    "description": "Surviving spouses of veterans may qualify for VA home loan benefits in Florida. Learn who is eligible, what benefits apply, and how to apply for a Certificate of Eligibility.",
    "title": "VA Loan for Surviving Spouses in Florida: Eligibility and Benefits",
    "url": "/blog/va-loan-surviving-spouses-florida"
  },
  {
    "category": "VA loans",
    "date": "2026-02-21",
    "description": "Comparing VA loans and conventional loans for Orlando homebuyers in 2026. See which program saves more money based on your situation and eligibility.",
    "title": "VA Loan vs Conventional Loan in Orlando: Which Is Better in 2026?",
    "url": "/blog/va-loan-vs-conventional-orlando-2026"
  },
  {
    "category": "Buying",
    "date": "2026-02-21",
    "description": "You don't need 20% down to buy a home in Orlando. Here are the real programs available in 2026, who qualifies, and how to use them the right way.",
    "title": "How to Buy a Home in Orlando With No Down Payment in 2026",
    "url": "/blog/buy-home-orlando-no-down-payment-2026"
  },
  {
    "category": "VA loans",
    "date": "2026-02-21",
    "description": "Yes, you can use your VA loan benefit more than once. Learn how VA entitlement works, how to restore it, and how to use it again to buy a home in Florida.",
    "title": "Can You Use a VA Loan More Than Once in Florida?",
    "url": "/blog/va-loan-entitlement-more-than-once-florida"
  },
  {
    "category": "VA loans",
    "date": "2026-02-13",
    "description": "Complete guide to VA loans in Florida. Learn about 0% down payment, no PMI, eligibility requirements, and how to use your VA benefits to buy a home.",
    "title": "VA Loan Guide for Florida Veterans: Everything You Need to Know in 2026",
    "url": "/blog/va-loan-guide-florida-veterans-2026"
  },
  {
    "category": "Buying",
    "date": "2026-02-13",
    "description": "Step-by-step guide for first-time homebuyers in Florida. Learn about down payment assistance, loan options, credit requirements, and how to navigate the process.",
    "title": "First-Time Homebuyer Guide: How to Buy Your First Home in Florida (2026)",
    "url": "/blog/first-time-homebuyer-florida-2026"
  },
  {
    "category": "Buying",
    "date": "2026-02-13",
    "description": "Compare FHA and conventional loans side by side. Learn the differences in down payment, credit score requirements, mortgage insurance, and which is better for Florida homebuyers.",
    "title": "FHA vs. Conventional Loan in Florida: Which One Is Right for You?",
    "url": "/blog/fha-vs-conventional-loan-florida"
  }
];
