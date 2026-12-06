import os


def get_bing_status() -> dict:
    has_key = bool(os.getenv("BING_WEBMASTER_API_KEY"))
    return {
        "provider": "bing_webmaster",
        "configured": has_key,
        "mode": "api" if has_key else "csv_fallback",
        "note": "Ready for API queries" if has_key else "Set BING_WEBMASTER_API_KEY or use /api/v1/keywords/import-csv.",
    }