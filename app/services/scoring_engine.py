WEIGHTS = {
    "search_demand": 20,
    "advertiser_value": 20,
    "seo_competitiveness": 20,
    "problem_severity": 15,
    "growth_trends": 10,
    "monetization_diversity": 10,
    "geographic_opportunity": 5,
}

TIER1_GEO_SCORES = {"US": 5.0, "UK": 4.5, "CA": 4.2, "DE": 4.0, "NL": 3.8, "FR": 3.6, "ES": 3.2}


def classify_score(score: float) -> str:
    if score >= 80:
        return "Excellent opportunity"
    if score >= 65:
        return "Strong opportunity"
    if score >= 50:
        return "Moderate opportunity"
    if score >= 35:
        return "Weak opportunity"
    return "Poor opportunity"


def calculate_niche_score(
    monthly_searches: int | None,
    cpc_high: float | None,
    seo_difficulty: int | None,
    avg_problem_severity: float | None,
    trend_index: int | None,
    monetization_count: int,
    country: str,
    competitor_count: int,
) -> dict:
    # 1. Search demand (0-20)
    demand_pts = min(20.0, (monthly_searches / 20000) * 20.0) if monthly_searches is not None else 6.0

    # 2. Advertiser value / CPC (0-20)
    cpc_pts = min(20.0, (cpc_high / 8.0) * 20.0) if cpc_high is not None else 6.0

    # 3. SEO competitiveness: higher score = easier to rank (0-20)
    seo_pts = max(0.0, ((100 - seo_difficulty) / 100.0) * 20.0) if seo_difficulty is not None else 10.0

    # 4. Problem severity (0-15)
    problem_pts = min(15.0, ((avg_problem_severity or 6.0) / 10.0) * 15.0)

    # 5. Growth and trends (0-10)
    trend_pts = min(10.0, (trend_index / 100.0) * 10.0) if trend_index is not None else 4.0

    # 6. Monetization diversity (0-10)
    monetization_pts = min(10.0, max(1, monetization_count) * 4.0)

    # 7. Geographic opportunity (0-5)
    geo_pts = TIER1_GEO_SCORES.get(country.upper(), 3.0)

    total = round(demand_pts + cpc_pts + seo_pts + problem_pts + trend_pts + monetization_pts + geo_pts, 1)

    # Evidence Confidence (0-100): measures how much real data backs the score
    signals = [
        monthly_searches is not None,
        cpc_high is not None,
        seo_difficulty is not None,
        avg_problem_severity is not None,
        trend_index is not None,
        competitor_count > 0,
    ]
    confidence = round((sum(signals) / len(signals)) * 100.0, 1)

    return {
        "opportunity_score": total,
        "classification": classify_score(total),
        "evidence_confidence": confidence,
        "breakdown": {
            "search_demand": round(demand_pts, 1),
            "advertiser_value": round(cpc_pts, 1),
            "seo_competitiveness": round(seo_pts, 1),
            "problem_severity": round(problem_pts, 1),
            "growth_trends": round(trend_pts, 1),
            "monetization_diversity": round(monetization_pts, 1),
            "geographic_opportunity": round(geo_pts, 1),
        },
        "weights": WEIGHTS,
    }