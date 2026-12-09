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
    # Strict missing-data policy: unknown inputs contribute 0 and are marked missing
    demand_norm = min(100.0, (monthly_searches / 20000) * 100.0) if monthly_searches is not None else 0.0
    demand_pts = (demand_norm / 100.0) * WEIGHTS["search_demand"]

    cpc_norm = min(100.0, (cpc_high / 8.0) * 100.0) if cpc_high is not None else 0.0
    cpc_pts = (cpc_norm / 100.0) * WEIGHTS["advertiser_value"]

    seo_norm = max(0.0, float(100 - seo_difficulty)) if seo_difficulty is not None else 0.0
    seo_pts = (seo_norm / 100.0) * WEIGHTS["seo_competitiveness"]

    sev_norm = min(100.0, (avg_problem_severity / 10.0) * 100.0) if avg_problem_severity is not None else 0.0
    problem_pts = (sev_norm / 100.0) * WEIGHTS["problem_severity"]

    trend_norm = min(100.0, float(trend_index)) if trend_index is not None else 0.0
    trend_pts = (trend_norm / 100.0) * WEIGHTS["growth_trends"]

    mon_norm = min(100.0, max(1, monetization_count) * 40.0)
    monetization_pts = (mon_norm / 100.0) * WEIGHTS["monetization_diversity"]

    geo_pts = TIER1_GEO_SCORES.get(country.upper(), 3.0)
    geo_norm = (geo_pts / WEIGHTS["geographic_opportunity"]) * 100.0

    total = round(demand_pts + cpc_pts + seo_pts + problem_pts + trend_pts + monetization_pts + geo_pts, 1)

    signals = [
        monthly_searches is not None,
        cpc_high is not None,
        seo_difficulty is not None,
        avg_problem_severity is not None,
        trend_index is not None,
        competitor_count > 0,
    ]
    confidence = round((sum(signals) / len(signals)) * 100.0, 1)

    explainability = [
        {
            "dimension": "Search Demand",
            "raw_input": monthly_searches,
            "normalized_score": round(demand_norm, 1),
            "weight": WEIGHTS["search_demand"],
            "contribution": round(demand_pts, 1),
            "source": "Keyword metrics" if monthly_searches is not None else "Missing (no score assigned)",
            "data_status": "observed" if monthly_searches is not None else "missing",
        },
        {
            "dimension": "Advertiser Value (CPC)",
            "raw_input": cpc_high,
            "normalized_score": round(cpc_norm, 1),
            "weight": WEIGHTS["advertiser_value"],
            "contribution": round(cpc_pts, 1),
            "source": "Keyword CPC" if cpc_high is not None else "Missing (no score assigned)",
            "data_status": "observed" if cpc_high is not None else "missing",
        },
        {
            "dimension": "SEO Competitiveness",
            "raw_input": seo_difficulty,
            "normalized_score": round(seo_norm, 1),
            "weight": WEIGHTS["seo_competitiveness"],
            "contribution": round(seo_pts, 1),
            "source": "SEO difficulty metric" if seo_difficulty is not None else "Missing (no score assigned)",
            "data_status": "observed" if seo_difficulty is not None else "missing",
        },
        {
            "dimension": "Problem Severity",
            "raw_input": round(avg_problem_severity, 1) if avg_problem_severity is not None else None,
            "normalized_score": round(sev_norm, 1),
            "weight": WEIGHTS["problem_severity"],
            "contribution": round(problem_pts, 1),
            "source": "Niche problem rubric" if avg_problem_severity is not None else "Missing",
            "data_status": "modeled" if avg_problem_severity is not None else "missing",
        },
        {
            "dimension": "Growth & Trends",
            "raw_input": trend_index,
            "normalized_score": round(trend_norm, 1),
            "weight": WEIGHTS["growth_trends"],
            "contribution": round(trend_pts, 1),
            "source": "Google Trends" if trend_index is not None else "Missing (no score assigned)",
            "data_status": "observed" if trend_index is not None else "missing",
        },
        {
            "dimension": "Monetization Diversity",
            "raw_input": monetization_count,
            "normalized_score": round(mon_norm, 1),
            "weight": WEIGHTS["monetization_diversity"],
            "contribution": round(monetization_pts, 1),
            "source": "Niche monetization tags",
            "data_status": "modeled",
        },
        {
            "dimension": "Geographic Opportunity",
            "raw_input": country.upper(),
            "normalized_score": round(geo_norm, 1),
            "weight": WEIGHTS["geographic_opportunity"],
            "contribution": round(geo_pts, 1),
            "source": "Tier-1 country index",
            "data_status": "observed",
        },
    ]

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
        "explainability": explainability,
    }
