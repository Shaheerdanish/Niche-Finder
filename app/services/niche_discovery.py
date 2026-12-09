COUNTRY_CONTEXT = {
    "US": {"currency": "USD", "tax_term": "IRS 1099 & State Tax", "entity": "US LLC", "property_tax": "Closing Costs & PMI"},
    "UK": {"currency": "GBP", "tax_term": "HMRC Self-Assessment & IR35", "entity": "UK Ltd", "property_tax": "Stamp Duty (SDLT)"},
    "CA": {"currency": "CAD", "tax_term": "CRA & GST/HST", "entity": "Canadian Corp", "property_tax": "Land Transfer Tax"},
    "DE": {"currency": "EUR", "tax_term": "Kleinunternehmer & Umsatzsteuer", "entity": "GmbH / UG", "property_tax": "Grunderwerbsteuer"},
    "FR": {"currency": "EUR", "tax_term": "Auto-Entrepreneur & TVA", "entity": "SASU / EURL", "property_tax": "Frais de Notaire"},
    "NL": {"currency": "EUR", "tax_term": "ZZP & BTW", "entity": "Dutch BV", "property_tax": "Overdrachtsbelasting"},
    "ES": {"currency": "EUR", "tax_term": "Autonomo & IVA", "entity": "SL Company", "property_tax": "ITP Property Tax"},
}


def generate_niche_ideas(
    industry: str,
    target_country: str,
    business_model: str | None = None,
    search_intent: str | None = None,
    min_severity: int | None = None,
) -> list[dict]:
    ind_clean = industry.strip()
    key = ind_clean.lower()
    country = target_country.strip().upper()
    ctx = COUNTRY_CONTEXT.get(
        country,
        {"currency": "USD", "tax_term": f"{country} Local Tax", "entity": f"{country} Business", "property_tax": "Closing Fees"},
    )

    blueprints = {
        "personal finance": [
            {
                "name": f"{country} Freelance Net Income & {ctx['tax_term']} Calculator",
                "target_audience": f"{country} freelancers & remote contractors",
                "search_intent": "tool_calculator",
                "monetization_type": "display_ads, finance_affiliate",
                "problem_title": f"Unclear take-home pay under {ctx['tax_term']}",
                "problem_statement": f"Remote workers in {country} struggle to estimate net {ctx['currency']} income after platform fees and {ctx['tax_term']}.",
                "potential_solution": f"Interactive {country} Take-Home Pay & {ctx['tax_term']} Simulator",
                "severity_score": 9,
            },
            {
                "name": f"{country} Debt Payoff & Refinance Break-Even Tool",
                "target_audience": f"{country} households with credit or student loans",
                "search_intent": "tool_calculator",
                "monetization_type": "display_ads, lending_affiliate",
                "problem_title": "Hard to compare loan payoff timelines",
                "problem_statement": f"Borrowers in {country} cannot easily calculate total {ctx['currency']} interest saved across repayment plans.",
                "potential_solution": f"{country} Debt Snowball vs. Avalanche Calculator",
                "severity_score": 8,
            },
        ],
        "real estate": [
            {
                "name": f"{country} {ctx['property_tax']} & Mortgage Affordability Calculator",
                "target_audience": f"{country} first-time homebuyers",
                "search_intent": "commercial",
                "monetization_type": "display_ads, mortgage_lead_gen",
                "problem_title": f"Hidden {ctx['property_tax']} surprises",
                "problem_statement": f"Buyers in {country} underestimate {ctx['property_tax']} and monthly {ctx['currency']} ownership costs.",
                "potential_solution": f"All-In {country} Mortgage & {ctx['property_tax']} Estimator",
                "severity_score": 9,
            },
        ],
        "legal": [
            {
                "name": f"{ctx['entity']} Formation Cost & Compliance Checklist",
                "target_audience": f"Founders registering a {ctx['entity']}",
                "search_intent": "commercial",
                "monetization_type": "display_ads, formation_affiliate",
                "problem_title": f"Confusing {ctx['entity']} filing fees and deadlines",
                "problem_statement": f"New founders in {country} lack a clear {ctx['currency']} cost breakdown for forming and maintaining a {ctx['entity']}.",
                "potential_solution": f"Step-by-Step {ctx['entity']} Cost & Filing Calendar Tool",
                "severity_score": 9,
            },
        ],
        "b2b saas": [
            {
                "name": f"{country} Multi-Currency Invoice & {ctx['tax_term']} Generator",
                "target_audience": f"{country} agencies and B2B consultants",
                "search_intent": "transactional",
                "monetization_type": "display_ads, saas_affiliate",
                "problem_title": f"Compliant {ctx['currency']} invoicing errors",
                "problem_statement": f"Small agencies in {country} struggle with compliant {ctx['tax_term']} invoice formatting for international clients.",
                "potential_solution": f"Free {country} {ctx['currency']} Invoice & Tax Template Generator",
                "severity_score": 8,
            },
        ],
    }

    templates = blueprints.get(key)
    if not templates:
        templates = [
            {
                "name": f"{country} {ind_clean.title()} Cost & ROI Calculator ({ctx['currency']})",
                "target_audience": f"{country} buyers researching {ind_clean}",
                "search_intent": "commercial",
                "monetization_type": "display_ads, affiliate",
                "problem_title": f"No transparent {country} pricing calculator for {ind_clean}",
                "problem_statement": f"Users in {country} struggle to estimate real {ctx['currency']} costs and compare {ind_clean} providers.",
                "potential_solution": f"Interactive {country} {ind_clean.title()} Cost & Comparison Tool",
                "severity_score": 8,
            },
            {
                "name": f"{country} {ind_clean.title()} Provider Comparison & Checklist",
                "target_audience": f"{country} consumers & SMBs comparing {ind_clean}",
                "search_intent": "commercial",
                "monetization_type": "display_ads, lead_gen",
                "problem_title": f"Hard to compare {ind_clean} options under {country} rules",
                "problem_statement": f"Shoppers in {country} waste hours comparing hidden fees and local rules across {ind_clean} services.",
                "potential_solution": f"{country} {ind_clean.title()} Side-by-Side Fee & Feature Finder",
                "severity_score": 7,
            },
        ]

    filtered = templates
    if business_model:
        bm = business_model.strip().lower()
        matches = [t for t in filtered if bm in t["monetization_type"].lower()]
        if matches:
            filtered = matches
    if search_intent:
        si = search_intent.strip().lower()
        matches = [t for t in filtered if t["search_intent"].lower() == si]
        if matches:
            filtered = matches
    if min_severity is not None:
        matches = [t for t in filtered if t["severity_score"] >= min_severity]
        if matches:
            filtered = matches

    return [{**item, "industry": ind_clean, "target_country": country} for item in filtered]
