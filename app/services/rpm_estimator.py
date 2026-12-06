COUNTRY_RPM_MULTIPLIER = {
    "US": 1.0,
    "UK": 0.80,
    "CA": 0.78,
    "DE": 0.70,
    "NL": 0.68,
    "FR": 0.60,
    "ES": 0.45,
}

INDUSTRY_BASE_RPM = {
    "insurance": (25.0, 45.0, 70.0),
    "personal finance": (20.0, 35.0, 55.0),
    "legal": (18.0, 32.0, 55.0),
    "b2b saas": (15.0, 28.0, 42.0),
    "real estate": (14.0, 25.0, 45.0),
}

DENSITY_FACTOR = {"light": 0.85, "standard": 1.0, "high": 1.2}


def model_rpm_scenarios(
    industry: str,
    country: str,
    monthly_pageviews: int,
    desktop_share: float,
    ad_density: str,
    calibrated_rpm: float | None = None,
) -> dict:
    geo_mult = COUNTRY_RPM_MULTIPLIER.get(country.upper(), 0.5)
    density_mult = DENSITY_FACTOR.get(ad_density.lower(), 1.0)
    device_mult = 0.90 + (desktop_share * 0.20)  # Desktop traffic yields slightly higher viewability

    if calibrated_rpm is not None:
        rpm_med = round(calibrated_rpm, 2)
        rpm_low = round(calibrated_rpm * 0.8, 2)
        rpm_high = round(calibrated_rpm * 1.25, 2)
        confidence = "High"
        evidence_source = "publisher_calibrated"
    else:
        base_low, base_med, base_high = INDUSTRY_BASE_RPM.get(industry.strip().lower(), (8.0, 15.0, 25.0))
        factor = geo_mult * density_mult * device_mult
        rpm_low = round(base_low * factor, 2)
        rpm_med = round(base_med * factor, 2)
        rpm_high = round(base_high * factor, 2)
        confidence = "Medium" if country.upper() in COUNTRY_RPM_MULTIPLIER else "Low"
        evidence_source = "modeled_estimate"

    return {
        "rpm_low": rpm_low,
        "rpm_medium": rpm_med,
        "rpm_high": rpm_high,
        "revenue_low": round((monthly_pageviews * rpm_low) / 1000.0, 2),
        "revenue_medium": round((monthly_pageviews * rpm_med) / 1000.0, 2),
        "revenue_high": round((monthly_pageviews * rpm_high) / 1000.0, 2),
        "confidence_level": confidence,
        "evidence_source": evidence_source,
        "assumptions": {
            "country": country.upper(),
            "geo_multiplier": geo_mult,
            "desktop_share": desktop_share,
            "ad_density": ad_density,
            "note": "Modeled scenario, not a guaranteed earning.",
        },
    }