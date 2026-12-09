from app.models.niche import Niche
from app.services.niche_discovery import COUNTRY_CONTEXT


def build_niche_evidence(niche: Niche) -> dict:
    country = (niche.target_country or "US").upper()
    has_country_rules = country in COUNTRY_CONTEXT
    problem_count = len(niche.problems or [])
    is_rule_based = niche.source_type == "rule_based"

    items = [
        {
            "dimension": "Target Market Localization",
            "status": "observed" if has_country_rules else "modeled",
            "source": "Country context rules (tax/currency/entity)" if has_country_rules else "Fallback market template",
            "detail": f"Isolated to {country} ({COUNTRY_CONTEXT[country]['currency']})" if has_country_rules else f"Generic {country} market assumptions",
        },
        {
            "dimension": "Problem & Tool Opportunity",
            "status": "modeled" if is_rule_based else "observed",
            "source": "Rule-based discovery blueprint" if is_rule_based else "Manual user input",
            "detail": f"{problem_count} problem statement(s) linked; illustrative candidate until validated with keyword/competitor data.",
        },
        {
            "dimension": "Search Volume & CPC",
            "status": "missing",
            "source": "Not imported yet",
            "detail": "Import a Google Keyword Planner CSV or run keyword research to replace missing demand data.",
        },
        {
            "dimension": "Competitor Gap Data",
            "status": "missing",
            "source": "Not analyzed yet",
            "detail": "Run competitor analysis for this niche to observe ranking URLs and missing calculators.",
        },
    ]

    summary = {
        "observed": sum(1 for i in items if i["status"] == "observed"),
        "imported": sum(1 for i in items if i["status"] == "imported"),
        "modeled": sum(1 for i in items if i["status"] == "modeled"),
        "missing": sum(1 for i in items if i["status"] == "missing"),
    }

    return {
        "niche_id": niche.id,
        "niche_name": niche.name,
        "target_country": country,
        "summary": summary,
        "items": items,
    }
