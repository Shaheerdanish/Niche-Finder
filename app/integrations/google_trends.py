import json
from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session
from app.models.integration import ApiCache

COUNTRY_GEO_MAP = {
    "US": "US",
    "UK": "GB",
    "CA": "CA",
    "DE": "DE",
    "FR": "FR",
    "NL": "NL",
    "ES": "ES",
}


def fetch_trend_score(keyword: str, country: str, db: Session, ttl_hours: int = 24) -> dict:
    geo = COUNTRY_GEO_MAP.get(country.upper(), "US")
    cache_key = f"trends:{geo}:{keyword.strip().lower()}"
    now = datetime.now(timezone.utc)

    cached = db.query(ApiCache).filter(ApiCache.cache_key == cache_key).first()
    if cached and cached.expires_at > now:
        data = json.loads(cached.response_json)
        data["cached"] = True
        return data

    try:
        from pytrends.request import TrendReq

        pytrends = TrendReq(hl="en-US", tz=0, timeout=(5, 15))
        pytrends.build_payload([keyword], timeframe="today 3-m", geo=geo)
        df = pytrends.interest_over_time()

        if df.empty or keyword not in df.columns:
            result = {"keyword": keyword, "country": country.upper(), "trend_index": None, "status": "no_data"}
        else:
            latest_val = int(df[keyword].iloc[-1])
            result = {"keyword": keyword, "country": country.upper(), "trend_index": latest_val, "status": "ok"}
    except Exception as exc:
        return {
            "keyword": keyword,
            "country": country.upper(),
            "trend_index": None,
            "status": "rate_limited_or_unavailable",
            "detail": str(exc)[:200],
            "cached": False,
        }

    expires_at = now + timedelta(hours=ttl_hours)
    if cached:
        cached.response_json = json.dumps(result)
        cached.fetched_at = now
        cached.expires_at = expires_at
    else:
        db.add(
            ApiCache(
                cache_key=cache_key,
                provider="google_trends",
                response_json=json.dumps(result),
                fetched_at=now,
                expires_at=expires_at,
            )
        )
    db.commit()
    result["cached"] = False
    return result