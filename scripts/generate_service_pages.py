#!/usr/bin/env python3
"""Generate high-intent service/location pages for DrMortgageUSA."""

from __future__ import annotations

import html
import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[1]
APPLY_URL = "https://home1st.my1003app.com/2018381/register"

COMMON_LINKS = [
    ("VA Loans Orlando", "/va-loans-orlando"),
    ("Orlando Mortgage Broker", "/orlando-mortgage-broker"),
    ("First-Time Buyer Orlando", "/first-time-homebuyer-orlando"),
    ("Refinance Florida", "/refinance-florida"),
    ("HELOC Orlando", "/heloc-orlando"),
]

RELATED_GUIDES = {
    'orlando-mortgage-broker': [
        ('Preapproval vs. prequalification in Florida', '/blog/mortgage-preapproval-vs-prequalification-florida'),
        ('Florida condo questionnaires and project review', '/blog/florida-condo-questionnaire-mortgage-buyers'),
        ('Self-employed borrower documentation checklist', '/blog/florida-self-employed-borrower-documentation-checklist'),
    ],
    'first-time-homebuyer-orlando': [
        ('Buying your first single-family home with a VA loan', '/va-loans-orlando'),
        ('Florida first-time homebuyer guide', '/blog/first-time-homebuyer-florida-2026'),
        ('Why preapproval is not the same as your buying budget', '/blog/why-preapproval-amount-not-real-homebuying-budget'),
        ('How seller concessions work in Florida', '/blog/how-seller-concessions-work-florida'),
    ],
    'refinance-florida': [
        ('Refinancing from FHA to conventional in Florida', '/blog/refinancing-out-of-fha-to-conventional-florida'),
        ('VA IRRRL refinance guide', '/blog/irrrl-va-streamline-refinance-florida-2026'),
        ('Home equity loan vs. cash-out refinance', '/blog/home-equity-loan-vs-cash-out-refinance-florida'),
    ],
    'heloc-orlando': [
        ('HELOC vs. home equity loan in Florida', '/blog/heloc-vs-home-equity-loan-florida-2026'),
        ('Home equity loan vs. cash-out refinance', '/blog/home-equity-loan-vs-cash-out-refinance-florida'),
        ('Try the HELOC payment calculator', '/heloc-calculator'),
    ],
}

DENNIS_SAME_AS = [
    "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/2018381",
    "https://myhome1st.com/dennis/",
    "https://www.google.com/maps?cid=3829412552217676351",
    "https://www.bing.com/maps?ss=ypid.YN215EB5A5FBD32023",
    "https://www.instagram.com/dr.mortgageusa/",
    "https://www.facebook.com/100084710485166",
    "https://www.linkedin.com/in/dennis-ross-87491257",
    "https://www.youtube.com/@Dr.MortgageUSA",
    "https://linktr.ee/dr.mortgageusa",
    "https://www.experience.com/reviews/dennis-14873595",
]

HOME1ST_SAME_AS = [
    "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/1418",
    "https://www.yelp.com/biz/home-1st-lending-lake-mary-2",
]

GREATER_ORLANDO_AREAS = [
    {"@type": "Place", "name": "Greater Orlando"},
    {"@type": "City", "name": "Orlando"},
    {"@type": "Place", "name": "Lake Nona"},
    {"@type": "City", "name": "Kissimmee"},
    {"@type": "City", "name": "Lake Mary"},
    {"@type": "City", "name": "Winter Park"},
    {"@type": "City", "name": "Sanford"},
    {"@type": "City", "name": "Altamonte Springs"},
    {"@type": "City", "name": "Oviedo"},
    {"@type": "AdministrativeArea", "name": "Central Florida"},
    {"@type": "State", "name": "Florida"},
]


PAGES = [
    {
        "slug": "va-loans-orlando",
        "title": "VA Loans Orlando | Navy Veteran Dennis Ross",
        "description": "Buying a single-family home in Greater Orlando with a VA loan? Dennis Ross, NMLS 2018381, can help you compare payments, repairs and seller credits before you offer.",
        "eyebrow": "Orlando VA Loan Help",
        "hero_title": "VA Loans in Orlando Without the Confusion",
        "hero_lead": "Buying a single-family home in Greater Orlando with a VA loan? I’m Dennis Ross. Before you make an offer, let’s look at the monthly payment, the cash you’ll need and any repairs that could affect closing.",
        "form_heading": "Talk to Dennis before you make an offer",
        "form_text": "Still looking? We can start with your budget. Found a house? We can walk through the offer together.",
        "purchase_label": "I’m buying a single-family home in Greater Orlando with a VA loan. (Optional)",
        "segment": "veteran",
        "source": "service-page-va-loans-orlando",
        "primary_cta": ("Start My VA Review", "#request-review"),
        "secondary_cta": ("Call 850-346-8514", "tel:+18503468514"),
        "support_cta": ("Read the Florida VA Guide", "/blog/va-loan-guide-florida-veterans-2026"),
        "hero_stats": [("0% down", "For eligible buyers"), ("No PMI", "On VA purchase loans"), ("VA review", "COE, payment, and eligibility")],
        "sections": [
            {
                "title": "Why Orlando veterans use VA financing first",
                "body": "For many eligible buyers, VA financing is the strongest purchase loan on the board. You can often buy with no down payment, skip monthly mortgage insurance, and keep more cash for reserves, repairs, and moving costs.",
                "items": [
                    "Lower monthly payment pressure than comparable low-down-payment options",
                    "Flexible underwriting for strong borrowers who do not fit a perfect bank box",
                    "Better cash preservation when you are relocating or buying after service",
                    "Support with COE retrieval, entitlement questions, and seller strategy",
                ],
            },
            {
                "title": "Four questions to ask at the showing",
                "anchor": "va-showing-checklist",
                "review_link": "Talk through this house with Dennis",
                "body": "Say you’ve found a house you like, but the roof is older and the seller is offering a credit. Before you decide what to offer, ask:",
                "items": [
                    "When was the roof last repaired? Ask your agent for records and an inspector about its condition.",
                    "What would insurance cost on this house? Ask an insurer for a quote and any coverage conditions.",
                    "Are there signs of termite damage? Ask for any inspection reports, treatment records and repair invoices.",
                    "What will the seller fix before closing, and what credit are they offering separately? Let’s compare the timing and cash needed for each option.",
                ],
            },
        ],
        "trust_points": [
            ("Veteran-led guidance", "You are not getting generic VA talking points from someone who has never worn the uniform."),
            ("Real Orlando payment clarity", "Taxes, insurance, HOA, and concession strategy get discussed early, not after you are under contract."),
            ("Broker-level options", "Dennis can compare lenders and overlays instead of forcing every borrower into one bank product."),
        ],
        "trust_heading": "Why veterans trust Dennis",
        "cta_text": "Bring your service history, homebuying timeline, and target payment. Dennis can help identify the documents and VA-loan questions to resolve before you make an offer.",
        "area_intro": "I’m based in Lake Mary and help single-family homebuyers throughout Greater Orlando. If you’re choosing between a house in Kissimmee and one in Orlando’s Lake Nona community, the same price can mean two different monthly payments.",
        "area_comparison": "Start with a property tax estimate for each address. Use the county where the home is located, then compare insurance quotes and any HOA dues. Bring both listings and I’ll walk through the numbers with you.",
        "county_estimators": [
            ("Orange County: Orlando, Lake Nona and Winter Park", "https://taxestimator.ocpafl.org/Search.aspx"),
            ("Osceola County: Kissimmee", "https://search.property-appraiser.org/TaxEstimator"),
            ("Seminole County: Lake Mary, Sanford, Altamonte Springs and Oviedo", "https://taxestimator.scpafl.org/"),
        ],
        "official_resources": [
            ("VA home-loan eligibility and Certificate of Eligibility", "https://www.va.gov/housing-assistance/home-loans/eligibility/"),
            ("VA-backed purchase-loan benefits and requirements", "https://www.va.gov/housing-assistance/home-loans/loan-types/purchase-loan/"),
            ("VA entitlement and loan-limit guidance", "https://www.va.gov/housing-assistance/home-loans/loan-limits/"),
            ("VA home-buying process", "https://www.va.gov/housing-assistance/home-loans/home-buying-process/"),
        ],
        "schema_area_served": GREATER_ORLANDO_AREAS,
        "schema_service_name": "VA Home Loan Guidance in Greater Orlando",
        "schema_service_type": "VA home loan guidance",
        "breadcrumb_name": "VA Loans in Orlando",
        "process_points": [
            ("1", "Review eligibility and COE", "We confirm benefit status, service history, and whether you have full or partial entitlement."),
            ("2", "Build the real payment", "We run the numbers with Orlando-specific costs so you know what is comfortable, not just what is technically approvable."),
            ("3", "Issue a strong pre-approval", "You get a cleaner shopping plan, tighter expectations, and a faster path when the right house shows up."),
        ],
        "faqs": [
            ("Can I get a VA loan in Orlando with no down payment?", "Yes, if you are eligible and qualify with the lender. Many Orlando buyers use VA financing with zero down, but the payment still has to work with taxes, insurance, and HOA costs."),
            ("Does a VA appraisal replace a home inspection?", "No. The appraiser estimates the home’s value and checks VA minimum property requirements. A separate home inspection can help you spot defects. If the roof or another repair concerns you, ask your agent about inspection deadlines before you sign."),
            ("How do I start a VA pre-approval review for my first home?", "Start with your timeline, a comfortable monthly payment and the cash you want to keep in reserve. If you’re comparing houses in Winter Park and Sanford, bring the listings so we can compare taxes, insurance and any HOA dues for each home."),
            ("Can I use a VA loan more than once?", "Yes. Repeat use is possible, but entitlement and current loan status matter. Dennis can review whether you have full entitlement or need a more strategic structure."),
        ],
    },
    {
        "slug": "orlando-mortgage-broker",
        "title": "Orlando Mortgage Broker | Florida Home Loan Options | Dr.MortgageUSA",
        "description": "Looking for an Orlando mortgage broker? Compare VA, FHA, conventional, investor, and self-employed loan options with Dennis Ross at Dr.MortgageUSA.",
        "eyebrow": "DR. Mortgage USA  /  Florida",
        "scene": "palm",
        "hero_title": "Your Orlando mortgage broker.",
        "accent": "mortgage broker.",
        "hero_lead": "Bring your goals and the numbers you know. I’ll help you compare lenders, payments and closing costs for your next move in Orlando.",
        "schema_service_name": "An Orlando Mortgage Broker Who Shops the Options for You",
        "schema_service_type": "An Orlando Mortgage Broker Who Shops the Options for You",
        "breadcrumb_name": "An Orlando Mortgage Broker Who Shops the Options for You",
        "form_heading": "Get matched to the right Orlando loan path",
        "form_text": "Tell me what you are buying or refinancing and I will point you to the right next step.",
        "segment": "broker",
        "source": "service-page-orlando-mortgage-broker",
        "primary_cta": ("Compare My Options", "#request-review"),
        "secondary_cta": ("Call 850-346-8514", "tel:+18503468514"),
        "support_cta": ("See Orlando affordability guidance", "/blog/how-much-house-afford-orlando-2026"),
        "hero_stats": [("79+ lenders", "Broker-side access"), ("Purchase + refi", "Owner-occupied and investor"), ("Florida focused", "Orlando-based guidance")],
        "sections": [
            {
                "title": "Why use a broker instead of a bank",
                "body": "The right loan is not always the one with the lowest headline rate. A broker can compare lender overlays, cost structure, documentation rules, and niche program fit before you waste time on the wrong path.",
                "items": [
                    "VA, FHA, conventional, jumbo, bank-statement, DSCR, and other specialist options",
                    "Better fit for borrowers with self-employed, commission, or layered-income scenarios",
                    "More room to solve around credit, reserves, or property-type friction",
                    "One advisor helping you compare instead of restarting with multiple institutions",
                ],
            },
            {
                "title": "What Orlando buyers and homeowners usually need",
                "body": "Most people do not need more loan jargon. They need to know which path is realistic, which costs matter, and what will hold up when they find a property.",
                "items": [
                    "First-time buyer strategy with realistic payment targets",
                    "Veteran financing that uses the VA benefit well",
                    "Refinance guidance when FHA, conventional, cash-out, or IRRRL options overlap",
                    "Investor and self-employed structuring when tax returns do not tell the whole story",
                ],
            },
        ],
        "trust_points": [
            ("Strategy before paperwork", "The call starts with what you are trying to do, not with a generic application script."),
            ("Local relevance", "Orlando taxes, insurance, condos, and HOA realities get baked into the recommendation."),
            ("After you submit", "Dennis reviews what you are trying to do and follows up with the next practical step for your loan path."),
        ],
        "trust_heading": "Why borrowers trust Dennis",
        "cta_text": "Share what you are buying or refinancing, your timeline, and the payment questions you need answered. Dennis can narrow the loan and lender paths that fit the file.",
        "process_points": [
            ("1", "Clarify the goal", "Purchase, refinance, move-up, first home, HELOC, investment, or self-employed scenario."),
            ("2", "Match the lane", "Dennis narrows the lender and program set to what actually fits your file."),
            ("3", "Move with confidence", "You get a cleaner application path and fewer surprises once the deal is live."),
        ],
        "faqs": [
            ("What does an Orlando mortgage broker actually do?", "A mortgage broker compares loan options across multiple lenders and helps match borrowers to the best fit based on goals, credit, income structure, and property type."),
            ("Is a broker only for difficult files?", "No. A broker can help straightforward borrowers too, especially when comparing cost, lender speed, and program fit matters."),
            ("Can you help first-time buyers and veterans?", "Yes. Those are two of the clearest cases for working with a broker because program choice and explanation matter a lot."),
            ("Do you only work in Orlando?", "Dennis is licensed across Florida, but Orlando and Central Florida are a major focus because local payment realities change the right strategy."),
        ],
    },
    {
        "slug": "first-time-homebuyer-orlando",
        "schema_area_served": GREATER_ORLANDO_AREAS,
        "title": "First-Time Homebuyer Orlando | Loans and DPA",
        "description": "First-time homebuyer help in Orlando with low-down-payment loans, DPA guidance, and realistic payment planning. Speak with Dennis Ross at Dr.MortgageUSA.",
        "eyebrow": "First-time homebuyers",
        "scene": "palm",
        "hero_title": "Buying your first home in Orlando.",
        "accent": "Orlando.",
        "hero_lead": "I’m Dennis Ross, a Florida mortgage broker with Home1st Lending, LLC. Buying your first single-family home in Greater Orlando? Let’s compare monthly payments, cash to close and down payment options before you make an offer.",
        "schema_service_name": "First-Time Homebuyer Help for Orlando Buyers Who Want Clear Numbers",
        "schema_service_type": "First-Time Homebuyer Help for Orlando Buyers Who Want Clear Numbers",
        "breadcrumb_name": "First-Time Homebuyer Help for Orlando Buyers Who Want Clear Numbers",
        "form_heading": "See your first-time buyer options",
        "form_text": "Share your timeline and I will help you narrow the best starting point.",
        "segment": "first-time",
        "source": "service-page-first-time-homebuyer-orlando",
        "primary_cta": ("Check My Buying Options", "#request-review"),
        "secondary_cta": ("Call 850-346-8514", "tel:+18503468514"),
        "support_cta": ("Review Orlando DPA programs", "/dpa"),
        "hero_stats": [("3%-3.5% down", "Common first-home paths"), ("DPA guidance", "State + local options"), ("No fluff", "Real payment planning")],
        "sections": [
            {
                "title": "What first-time buyers in Orlando usually need most",
                "body": "First-time buyers rarely need more hype. They need a realistic budget, a clean pre-approval strategy, and a way to separate useful help from noise.",
                "items": [
                    "Payment clarity with taxes, insurance, and HOA included early",
                    "A decision on FHA vs conventional vs VA if eligible",
                    "Help understanding whether DPA helps or complicates the plan",
                    "A step-by-step path that does not assume you already know the process",
                ],
            },
            {
                "title": "Where buyers lose momentum",
                "body": "A lot of first-time buyers burn weeks because the website, lender, or ad got them excited before anyone showed the real numbers. That is fixable.",
                "items": [
                    "Shopping payment by home price instead of full monthly cost",
                    "Ignoring closing costs and reserve needs",
                    "Using broad internet averages instead of Orlando-specific estimates",
                    "Waiting too long to get pre-approved before touring homes seriously",
                ],
            },
        ],
        "trust_points": [
            ("DPA conversation included", "Dennis can help you think through whether Orlando-area assistance programs actually improve your position."),
            ("Educational but direct", "You get plain answers on payment, cash to close, credit, and whether a program actually fits your file."),
            ("After you submit", "Dennis reviews your scenario and follows up with the cleanest next step, not a generic application push."),
        ],
        "trust_heading": "Why buyers trust Dennis",
        "cta_text": "Comparing your first home in Kissimmee with one in Lake Nona? Bring both listings. I’ll help you compare estimated payments and cash to close for each address, anywhere in Greater Orlando.",
        "process_points": [
            ("1", "Set the comfort budget", "We start with a payment that fits life, not just lender max."),
            ("2", "Choose the loan lane", "FHA, conventional, VA, and assistance options get narrowed based on your actual file."),
            ("3", "Get pre-approved and shop", "You move into home search with clear expectations and cleaner leverage."),
        ],
        "faqs": [
            ("How much down payment do first-time buyers need in Orlando?", "It depends on loan type. Many first-time buyers start around 3% to 3.5% down, and some combine that with assistance programs when the math works."),
            ("Should I use down payment assistance?", "Sometimes yes, sometimes no. DPA can help with cash-to-close, but it can also affect rate, speed, and seller competitiveness. It should be reviewed as a strategy choice, not assumed."),
            ("What credit score do I need to buy my first home?", "Program rules vary, but many buyers become workable before they think they will. The bigger question is which loan type fits your score, debt, and cash position best."),
            ("How fast can a first-time buyer get pre-approved?", "A clean file can often move in a day or two once docs are in. If income or credit needs work, the better move is a game plan before trying to force a weak pre-approval."),
        ],
    },
    {
        "slug": "refinance-florida",
        "title": "Florida Refinance Options | Dennis Ross",
        "description": "Explore refinance options in Florida, including FHA-to-conventional, VA IRRRL, cash-out, and rate-term strategies. Get clear refinance guidance from Dr.MortgageUSA.",
        "eyebrow": "DR. Mortgage USA  /  Florida",
        "scene": "home",
        "hero_title": "Refinancing your Florida home.",
        "accent": "Florida home.",
        "hero_lead": "What do you want your refinance to do for you? Let’s compare your current loan with a new one and see how long it would take to earn back the closing costs.",
        "schema_service_name": "Refinance Options in Florida That Start With the Math",
        "schema_service_type": "Refinance Options in Florida That Start With the Math",
        "breadcrumb_name": "Refinance Options in Florida That Start With the Math",
        "form_heading": "Review my refinance options",
        "form_text": "Share your timeline and whether you want lower payment, cash out, or mortgage insurance relief.",
        "segment": "repeat-buyer",
        "source": "service-page-refinance-florida",
        "primary_cta": ("Run My Refinance Review", "#request-review"),
        "secondary_cta": ("Call 850-346-8514", "tel:+18503468514"),
        "support_cta": ("See FHA-to-conventional guidance", "/blog/refinancing-out-of-fha-to-conventional-florida"),
        "hero_stats": [("Rate-term", "Lower cost or shorter term"), ("Cash-out", "Use equity carefully"), ("VA + FHA", "Program-specific strategy")],
        "sections": [
            {
                "title": "The main refinance lanes",
                "body": "Not every refinance is about chasing rate. Sometimes the win is removing FHA mortgage insurance, changing term, accessing equity for the right reason, or simplifying debt.",
                "items": [
                    "Rate-term refinance for payment or term improvement",
                    "Cash-out refinance when the equity use is disciplined",
                    "FHA-to-conventional refinance to remove monthly MI",
                    "VA IRRRL or VA cash-out options for eligible veterans",
                ],
            },
            {
                "title": "What Florida homeowners need to watch",
                "body": "Florida refinance math is not just rate minus rate. Closing costs, break-even timing, insurance, escrow changes, and future plans all matter.",
                "items": [
                    "Break-even period relative to how long you expect to keep the loan",
                    "Whether cash-out solves a real balance-sheet problem or just moves debt around",
                    "How insurance and taxes affect the real monthly payment",
                    "Whether a HELOC is a better fit than a full refinance for the goal",
                ],
            },
        ],
        "trust_points": [
            ("Blunt refinance advice", "If the refinance does not make sense, the right move is to say that early."),
            ("Program-specific guidance", "VA, FHA, and conventional refinance lanes are not interchangeable."),
            ("After you submit", "Dennis reviews the refinance goal, rough break-even picture, and whether another option may be cleaner."),
        ],
        "trust_heading": "Why homeowners trust Dennis",
        "cta_text": "Share the current loan, the result you want, and how long you expect to keep the mortgage. Dennis can compare the refinance math with HELOC and do-nothing alternatives.",
        "process_points": [
            ("1", "Review the current loan", "Rate, term, balance, MI, and the real reason you are considering a refinance."),
            ("2", "Compare the right structures", "Dennis looks at refinance lanes against HELOC or do-nothing options when appropriate."),
            ("3", "Move only if the math wins", "You get a clear recommendation instead of refinancing for the sake of activity."),
        ],
        "faqs": [
            ("When does refinancing in Florida make sense?", "Usually when it lowers payment meaningfully, shortens term with a real long-term win, removes mortgage insurance, or accesses equity for a disciplined purpose."),
            ("Should I refinance out of FHA into conventional?", "Often yes when equity, credit, and pricing line up well enough to remove monthly mortgage insurance without getting punished elsewhere."),
            ("Is a cash-out refinance better than a HELOC?", "Not always. A HELOC can be cleaner when you want flexibility without replacing a good first mortgage. Dennis can compare both side by side."),
            ("Can veterans refinance with a VA option?", "Yes. Eligible homeowners may use VA streamline or cash-out paths depending on the goal and the current loan."),
        ],
    },
    {
        "slug": "heloc-orlando",
        "title": "HELOC Orlando | Home Equity Line of Credit Options | Dr.MortgageUSA",
        "description": "Need a HELOC in Orlando? Compare home equity line options, payment scenarios, and next steps with Dr.MortgageUSA. Clear guidance from Dennis Ross.",
        "eyebrow": "DR. Mortgage USA  /  Florida",
        "scene": "desk",
        "hero_title": "Home equity lines of credit in Orlando.",
        "accent": "Orlando.",
        "hero_lead": "Tell me what you’d like to do with your equity. We’ll look at the monthly payment, how it could change and whether a HELOC fits your plans.",
        "schema_service_name": "HELOC Options in Orlando Without the Runaround",
        "schema_service_type": "HELOC Options in Orlando Without the Runaround",
        "breadcrumb_name": "HELOC Options in Orlando Without the Runaround",
        "form_heading": "Talk through my HELOC options",
        "form_text": "Share what you want to use the equity for and Dennis will point you to the cleanest next move.",
        "segment": "repeat-buyer",
        "source": "service-page-heloc-orlando",
        "primary_cta": ("Check My HELOC Options", "#request-review"),
        "secondary_cta": ("Call 850-346-8514", "tel:+18503468514"),
        "support_cta": ("Use the HELOC calculator", "/heloc-calculator"),
        "hero_stats": [("Equity access", "Without replacing every loan"), ("Fast review", "Clear next-step guidance"), ("Orlando context", "Local payment realities matter")],
        "sections": [
            {
                "title": "When a HELOC makes sense",
                "body": "A HELOC can be strong when you need flexible access to equity and do not want to disturb a good first mortgage just to pull cash.",
                "items": [
                    "Renovation projects with phased draws or uncertain spend",
                    "Debt consolidation when the math is cleaner than consumer debt",
                    "Liquidity access for homeowners who want flexibility, not a full refinance",
                    "Situations where keeping a strong existing first mortgage matters",
                ],
            },
            {
                "title": "When it might not be the best fit",
                "body": "Sometimes the better answer is a home equity loan, cash-out refinance, or simply waiting. HELOCs should be matched to the actual use case, not sold as a default move.",
                "items": [
                    "If you want payment certainty and do not need a revolving line",
                    "If your first mortgage is weak enough that a full refinance could solve more problems",
                    "If the goal is debt relief but spending behavior has not changed",
                    "If property value, lien position, or credit profile makes the line expensive",
                ],
            },
        ],
        "trust_points": [
            ("Calculator plus guidance", "You can use the HELOC calculator, then ask Dennis to help interpret the payment and risk tradeoffs."),
            ("No equity hype", "The recommendation is about fit and risk, not just maximum draw amount."),
            ("After you submit", "Dennis reviews your goal and follows up on whether a HELOC, home equity loan, refinance, or waiting makes more sense."),
        ],
        "trust_heading": "Why homeowners trust Dennis",
        "cta_text": "Share how you plan to use the equity, how much flexibility you need, and the current first mortgage. Dennis can compare a HELOC with fixed-equity and refinance alternatives.",
        "process_points": [
            ("1", "Clarify the goal", "What the equity is for changes whether a HELOC is the right structure."),
            ("2", "Review equity and payment", "Dennis helps estimate access, rate range, and monthly effect."),
            ("3", "Choose the right tool", "Move forward with a HELOC only if it wins against the alternatives."),
        ],
        "faqs": [
            ("What is the difference between a HELOC and a home equity loan?", "A HELOC is a revolving line you can draw from as needed, while a home equity loan gives you a fixed lump sum with a fixed repayment structure."),
            ("Can I get a HELOC without refinancing my first mortgage?", "Yes. That is one of the main reasons homeowners choose a HELOC, especially when they already have a good first mortgage rate."),
            ("How do I know if a HELOC or cash-out refinance is better?", "The right answer depends on your current first mortgage, how much cash you need, how flexible the access should be, and how long you expect to carry the debt."),
            ("Do you also have a calculator?", "Yes. DrMortgageUSA already has a HELOC calculator, and this page is designed to turn that estimate into an actual next-step conversation."),
        ],
    },
]


def render_list(items: list[str], class_name: str) -> str:
    rendered = "".join(f"<li>{html.escape(item)}</li>" for item in items)
    return f'<ul class="{class_name}">{rendered}</ul>'


def render_service_section(section: dict) -> str:
    target = ''
    review = ''
    if section.get('anchor'):
        target = f' id="{html.escape(section["anchor"])}" tabindex="-1"'
    if section.get('review_link'):
        review = f'<a href="#request-review">{html.escape(section["review_link"])}</a>'
    return f"""
        <article class="section-card"{target}>
          <h2>{html.escape(section['title'])}</h2>
          <p>{html.escape(section['body'])}</p>
          {render_list(section['items'], 'checklist')}{review}
        </article>
        """


def render_link_list(items: list[tuple[str, str]], class_name: str) -> str:
    rendered = "".join(
        f'<li><a href="{html.escape(href, quote=True)}">{html.escape(label)}</a></li>'
        for label, href in items
    )
    return f'<ul class="{class_name}">{rendered}</ul>'


def render_cards(items: list[tuple[str, str]], class_name: str) -> str:
    return "".join(
        f"""
        <article class="{class_name}">
          <h3>{html.escape(title)}</h3>
          <p>{html.escape(text)}</p>
        </article>
        """
        for title, text in items
    )


def render_process(items: list[tuple[str, str, str]]) -> str:
    return "".join(
        f"""
        <article class="process-step">
          <div class="step-number">{html.escape(number)}</div>
          <h3>{html.escape(title)}</h3>
          <p>{html.escape(text)}</p>
        </article>
        """
        for number, title, text in items
    )


def faq_json(page: dict) -> str:
    return json.dumps(
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": question,
                    "acceptedAnswer": {"@type": "Answer", "text": answer},
                }
                for question, answer in page["faqs"]
            ],
        },
        ensure_ascii=False,
    )


def page_json(page: dict) -> str:
    area_served = page.get(
        "schema_area_served",
        [
            {"@type": "City", "name": "Orlando"},
            {"@type": "State", "name": "Florida"},
        ],
    )
    home1st = {
        "@type": "Organization",
        "@id": "https://myhome1st.com/#organization",
        "name": "Home1st Lending, LLC",
        "url": "https://myhome1st.com/",
        "identifier": {
            "@type": "PropertyValue",
            "propertyID": "NMLS",
            "value": "1418",
        },
        "sameAs": HOME1ST_SAME_AS,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "1130 Business Center Dr, Suite 1000",
            "addressLocality": "Lake Mary",
            "addressRegion": "FL",
            "postalCode": "32746",
            "addressCountry": "US",
        },
    }
    brand = {
        "@type": "Brand",
        "@id": "https://drmortgageusa.com/#brand",
        "name": "DR. Mortgage USA",
        "alternateName": ["DrMortgageUSA", "Dennis Ross, Dr.MortgageUSA"],
        "url": "https://drmortgageusa.com/",
        "description": "DR. Mortgage USA is the professional brand and educational website of Navy veteran Dennis Ross, individual NMLS 2018381, serving Greater Orlando and Florida through Home1st Lending, LLC, company NMLS 1418. It is not a separate lender or mortgage company.",
        "disambiguatingDescription": "The DR. Mortgage USA name on drmortgageusa.com identifies Dennis Ross and his Greater Orlando mortgage practice through Home1st Lending, LLC; it does not identify Dr. Mortgage, LLC or another separately licensed mortgage company.",
        "logo": {
            "@type": "ImageObject",
            "url": "https://drmortgageusa.com/media/logo.webp",
        },
        "image": "https://drmortgageusa.com/dennis-ross-headshot.png",
        "owner": {"@id": "https://drmortgageusa.com/about#dennis-ross"},
    }
    knows_about = [
        "VA home loans in Greater Orlando",
        "Florida mortgages",
        "FHA loans",
        "Down payment assistance",
        "Self-employed mortgage lending",
        "Home equity financing",
    ]
    if page["slug"] == "va-loans-orlando":
        knows_about.extend(
            ["VA entitlement", "VA funding fees", "VA appraisals"]
        )
    dennis = {
        "@type": "Person",
        "@id": "https://drmortgageusa.com/about#dennis-ross",
        "name": "Dennis Ross",
        "alternateName": ["DR. Mortgage USA", "DrMortgageUSA"],
        "jobTitle": "Mortgage Loan Originator and Mortgage Broker",
        "description": "Navy veteran and Florida mortgage broker helping Greater Orlando veterans, buyers, and homeowners understand VA and other mortgage options.",
        "disambiguatingDescription": "Dennis Ross, individual NMLS 2018381, is the Navy veteran behind the DR. Mortgage USA professional brand and website and originates mortgage loans through Home1st Lending, LLC, company NMLS 1418.",
        "url": "https://drmortgageusa.com/about",
        "image": "https://drmortgageusa.com/dennis-ross-headshot.png",
        "telephone": "+1-850-346-8514",
        "email": "dennis@drmortgageusa.com",
        "identifier": {
            "@type": "PropertyValue",
            "propertyID": "NMLS",
            "value": "2018381",
        },
        "brand": {"@id": "https://drmortgageusa.com/#brand"},
        "worksFor": {"@id": "https://myhome1st.com/#organization"},
        "sameAs": DENNIS_SAME_AS,
        "knowsAbout": knows_about,
    }
    graph = [
        {
            "@type": "Service",
            "@id": f"https://drmortgageusa.com/{page['slug']}#service",
            "name": page.get("schema_service_name", page["hero_title"]),
            "description": page["description"],
            "url": f"https://drmortgageusa.com/{page['slug']}",
            "areaServed": area_served,
            "serviceType": page.get("schema_service_type", page["hero_title"]),
            "provider": {"@id": "https://drmortgageusa.com/about#dennis-ross"},
            "brand": {"@id": "https://drmortgageusa.com/#brand"},
        },
        dennis,
        home1st,
        brand,
    ]

    graph.append(
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://drmortgageusa.com/"},
                {"@type": "ListItem", "position": 2, "name": page.get("breadcrumb_name", page["hero_title"]), "item": f"https://drmortgageusa.com/{page['slug']}"},
            ],
        }
    )
    return json.dumps(
        {"@context": "https://schema.org", "@graph": graph},
        ensure_ascii=False,
    )


def render_page(page: dict) -> str:
    quicklink_parts = []
    for label, href in COMMON_LINKS:
        active_class = ' class="active"' if href == "/" + page["slug"] else ""
        quicklink_parts.append(f'<a href="{href}"{active_class}>{label}</a>')
    quicklinks = "".join(quicklink_parts)
    sections = "".join(render_service_section(section) for section in page["sections"])
    faq_cards = render_cards(page["faqs"], "faq-item")
    trust_cards = render_cards(page["trust_points"], "trust-card")
    process_cards = render_process(page["process_points"])
    purchase_field = ''
    if page.get("purchase_label"):
        purchase_field = (
            '<label class="checkbox-field"><input type="checkbox" name="propertyType" value="single-family">'
            f'<span>{html.escape(page["purchase_label"])}</span></label>\n              '
        )
    stat_cards = "".join(
        f'<div class="stat"><strong>{html.escape(stat)}</strong><span>{html.escape(text)}</span></div>'
        for stat, text in page["hero_stats"]
    )
    authority_section = ""
    related_section = ""
    if page['slug'] in RELATED_GUIDES:
        related_section = f"""
      <section class="section" aria-labelledby="related-guides-heading">
        <article class="section-card">
          <h2 id="related-guides-heading">Resources for your next mortgage decision</h2>
          <p>Explore the questions behind this mortgage path, then bring your scenario to Dennis for a review.</p>
          {render_link_list(RELATED_GUIDES[page['slug']], 'detail-list')}
        </article>
      </section>
"""
    if page.get("county_estimators") and page.get("official_resources"):
        authority_section = f"""
      <section class="section" id="greater-orlando-va-service-area">
        <div class="section-grid">
          <article class="section-card">
            <h2>VA loan guidance across Greater Orlando</h2>
            <p>{html.escape(page['area_intro'])}</p>
            <p>{html.escape(page['area_comparison'])}</p>
            <h3>County property tax estimators</h3>
            {render_link_list(page['county_estimators'], 'detail-list')}
          </article>
          <article class="section-card">
            <h2>Official VA and licensing sources</h2>
            <p>Use VA.gov for benefit rules and Dennis for help applying those rules to your documented loan scenario.</p>
            {render_link_list(page['official_resources'], 'detail-list')}
            <p class="source-note">Before you take VA advice from anyone, verify who you are talking to. You can confirm <a href="https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/2018381">Dennis Ross, NMLS 2018381</a>, view his <a href="https://myhome1st.com/dennis/">official Home1st Lending profile</a>, or <a href="https://www.google.com/maps?cid=3829412552217676351">read client reviews on Google</a>.</p>
            <p class="source-note">You can also view <a href="https://www.experience.com/reviews/dennis-14873595">Dennis's Experience.com profile</a>, which lists his VA Home Loan services and links to customer reviews.</p>
          </article>
        </div>
      </section>

      <section class="section" id="orlando-va-loan-guides">
        <article class="section-card">
          <h2>VA loan guides for Orlando and Florida buyers</h2>
          <p>Use these plain-language guides to answer the questions that most often affect a VA pre-approval, property review, contract, or closing plan.</p>
          <ul class="detail-list">
            <li><a href="/blog/va-loan-credit-score-requirements-florida-2026">VA loan credit score requirements in Florida</a></li>
            <li><a href="/blog/va-termite-inspection-requirements-florida-2026">VA termite inspection requirements in Florida</a></li>
            <li><a href="/blog/va-appraisal-repairs-florida-2026">VA appraisal repairs and closing timelines in Florida</a></li>
            <li><a href="/blog/va-loan-occupancy-requirements-florida-2026">VA occupancy requirements and common exceptions</a></li>
            <li><a href="/blog/va-loan-seller-concessions-florida">VA seller concessions for Florida homebuyers</a></li>
            <li><a href="/blog/va-minimum-property-requirements-florida-2026">VA minimum property requirements in Florida</a></li>
            <li><a href="/blog/va-loan-guide-florida-veterans-2026">Complete Florida VA loan guide for veterans</a></li>
          </ul>
          <p class="source-note">These guides provide general education. Dennis can help apply the rules to a documented scenario for a Greater Orlando or Florida property.</p>
        </article>
      </section>
"""

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{html.escape(page['title'])}</title>
  <meta name="description" content="{html.escape(page['description'])}">
  <meta name="author" content="Dennis Ross, NMLS #2018381">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="https://drmortgageusa.com/{page['slug']}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{html.escape(page['title'])}">
  <meta property="og:description" content="{html.escape(page['description'])}">
  <meta property="og:url" content="https://drmortgageusa.com/{page['slug']}">
  <meta property="og:locale" content="en_US">
  <meta property="og:image" content="https://drmortgageusa.com/dennis-ross-headshot.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{html.escape(page['title'])}">
  <meta name="twitter:description" content="{html.escape(page['description'])}">
  <meta name="twitter:image" content="https://drmortgageusa.com/dennis-ross-headshot.png">
  <link rel="icon" type="image/png" href="/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/landing-pages.css?v=20261008-1">
  <script type="application/ld+json">{page_json(page)}</script>
  <script type="application/ld+json">{faq_json(page)}</script>
  <script src="/assets/lead-context.js?v=20261008-1" defer></script>
  <script src="/assets/lead-forms.js?v=20261008-2" defer></script>
  <script src="/site-tracking.js?v=20260508-1" defer></script>
</head>
<body data-page-category="service" data-page-intent="{html.escape(page['segment'])}">
  <div class="shell">
    <header class="topbar">
      <div class="container topbar-inner">
        <a class="brand" href="/">
          <img src="/logo.png" alt="Dr.MortgageUSA logo" width="46" height="46">
          <span class="brand-copy">
            Dr.MortgageUSA
            <small>Dennis Ross | Orlando + Florida</small>
          </span>
        </a>
        <nav class="nav-links" aria-label="Primary">
          <a href="/">Home</a>
          <a href="/about">About Dennis</a>
          <a href="/dpa">DPA Programs</a>
          <a href="/heloc-calculator">HELOC Calculator</a>
          <a href="/blog">Blog</a>
          <a href="{APPLY_URL}" data-track="apply" data-content-category="{page['source']}">Apply Now</a>
        </nav>
      </div>
    </header>

    <main class="container">
      <section class="hero">
        <div class="quicklinks" aria-label="Popular service pages">
          {quicklinks}
        </div>

        <div class="hero-grid">
          <div class="hero-copy">
            <div class="eyebrow">{html.escape(page['eyebrow'])}</div>
            <h1>{html.escape(page['hero_title'])}</h1>
            <p class="lead">{html.escape(page['hero_lead'])}</p>
            <div class="hero-actions">
              <a class="button" href="{page['primary_cta'][1]}">{html.escape(page['primary_cta'][0])}</a>
              <a class="button-secondary" href="{page['secondary_cta'][1]}" data-track="call" data-content-category="{page['source']}">{html.escape(page['secondary_cta'][0])}</a>
            </div>
            <a href="{page['support_cta'][1]}" style="color: var(--gold-soft); text-decoration: none; font-weight: 700;">{html.escape(page['support_cta'][0])}</a>
            <div class="microproof">
              {stat_cards}
            </div>
          </div>

          <aside class="hero-card" id="request-review" tabindex="-1" aria-labelledby="review-heading">
            <h2 id="review-heading">{html.escape(page['form_heading'])}</h2>
            <p>{html.escape(page['form_text'])}</p>
            <form class="lead-form" method="post" action="/request-review" data-lead-form data-lead-handler="standalone" data-segment="{html.escape(page['segment'])}" data-source="{html.escape(page['source'])}" data-success-message="Your request was received. Dennis will follow up using the contact preferences you selected.">
              <div class="field-grid">
                <label class="field"><span>First name</span><input type="text" name="firstName" autocomplete="given-name" required></label>
                <label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" required></label>
              </div>
              <div class="field-grid">
                <label class="field"><span>Phone (optional)</span><input type="tel" name="phone" autocomplete="tel"></label>
                <label class="field"><span>Timeline (optional)</span><select name="timeline">
                  <option value="">Select a timeline</option>
                  <option value="asap">ASAP</option>
                  <option value="0-30">Within 30 days</option>
                  <option value="1-3 months">1-3 months</option>
                  <option value="3-6 months">3-6 months</option>
                  <option value="6+ months">6+ months</option>
                </select></label>
              </div>
              {purchase_field}<input type="hidden" name="segment" value="{html.escape(page['segment'])}">
              <input type="hidden" name="source" value="{html.escape(page['source'])}">
              <label class="checkbox-field"><input type="checkbox" name="emailConsent" required><span>I agree to receive a reply by email about this request and acknowledge the <a href="/privacy">Privacy Policy</a>.</span></label>
              <label class="checkbox-field"><input type="checkbox" name="callConsent"><span>Optional: Dennis may call me about this request.</span></label>
              <label class="checkbox-field"><input type="checkbox" name="smsConsent"><span>Optional: Dennis may text me about this request. Message and data rates may apply. Reply STOP to opt out.</span></label>
              <button class="button" type="submit">{html.escape(page['form_heading'])}</button>
              <p data-form-message role="status" aria-live="polite" tabindex="-1"></p>
              <p class="form-note">This requests a conversation, not a loan approval or completed application. Consent is not a condition of obtaining services. You can also <a href="tel:+18503468514">call 850-346-8514</a>.</p>
            </form>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="section-grid">
          {sections}
        </div>
      </section>

      <section class="trust">
        <h2>{html.escape(page.get('trust_heading', 'Why clients trust Dennis'))}</h2>
        <div class="trust-grid">
          {trust_cards}
        </div>
      </section>

      <section class="process">
        <h2>What happens next</h2>
        <div class="process-grid">
          {process_cards}
        </div>
      </section>

{authority_section}
{related_section}

      <section class="faq">
        <h2>Frequently asked questions</h2>
        <div class="faq-grid">
          {faq_cards}
        </div>
      </section>

      <section class="cta-band">
        <h2 style="margin-top: 0;">Ready for the next step?</h2>
        <p>{html.escape(page.get('cta_text', 'Share your goal and timeline so Dennis can identify the right next step.'))}</p>
        <div class="hero-actions" style="margin-bottom: 0;">
          <a class="button" href="#request-review">Request a review</a>
          <a class="button-secondary" href="tel:+18503468514" data-track="call" data-content-category="{page['source']}">Call Dennis</a>
        </div>
        <p class="form-note">Ready to complete the application? <a href="{APPLY_URL}" data-track="apply" data-content-category="{page['source']}">Open the secure mortgage application</a>.</p>
      </section>
    </main>

    <footer class="footer">
      <div class="container">
        <strong style="display: block; margin-bottom: 6px;">Dr.MortgageUSA | Dennis Ross | NMLS #2018381</strong>
        <div>Licensed in Florida | Powered by Home1st Lending, LLC NMLS #1418</div>
        <div>DR. Mortgage USA is Dennis Ross's professional brand and educational website, not a separate lender or mortgage company.</div>
        <div>1130 Business Center Dr, Suite 1000, Lake Mary, FL 32746</div>
        <div class="footer-links">
          <a href="/">Home</a>
          <a href="/about">About Dennis</a>
          <a href="/va-loans-orlando">VA Loans Orlando</a>
          <a href="/blog">Blog</a>
          <a href="/dpa">DPA Programs</a>
          <a href="/heloc-calculator">HELOC Calculator</a>
          <a href="https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/2018381">Verify NMLS 2018381</a>
          <a href="https://myhome1st.com/dennis/">Home1st Lending Profile</a>
          <a rel="me" href="https://www.google.com/maps?cid=3829412552217676351">Google Business Profile</a>
          <a href="tel:+18503468514">850-346-8514</a>
        </div>
      </div>
    </footer>
  </div>
</body>
</html>
"""


def main() -> None:
    for page in PAGES:
        output_path = BASE_DIR / f"{page['slug']}.html"
        output_path.write_text(render_page(page), encoding="utf-8")
        print(f"Wrote {output_path.name}")

    # The redesigned VA route and legacy fallback share one content/schema source.
    va_page = next(page for page in PAGES if page['slug'] == 'va-loans-orlando')
    content_path = BASE_DIR / 'site/app/va-loans-orlando/content.json'
    content_path.parent.mkdir(parents=True, exist_ok=True)
    content_path.write_text(json.dumps({
        'page': va_page,
        'schema': json.loads(page_json(va_page)),
        'faqSchema': json.loads(faq_json(va_page)),
    }, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f"Wrote {content_path.relative_to(BASE_DIR)}")


if __name__ == "__main__":
    main()
