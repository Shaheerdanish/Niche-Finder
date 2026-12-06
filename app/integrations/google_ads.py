import os


def get_google_ads_status() -> dict:
    has_token = bool(os.getenv("GOOGLE_ADS_DEVELOPER_TOKEN"))
    return {
        "provider": "google_ads_keyword_planner",
        "configured": has_token,
        "mode": "api" if has_token else "csv_fallback",
        "note": "Ready for API queries" if has_token else "Set GOOGLE_ADS_DEVELOPER_TOKEN or use /api/v1/keywords/import-csv.",
    }