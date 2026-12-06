import csv
import io
from fastapi import HTTPException

REQUIRED_COLUMNS = {"keyword", "country"}


def parse_keyword_csv(file_bytes: bytes) -> list[dict]:
    if len(file_bytes) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="CSV file exceeds 5 MB limit.")

    try:
        text = file_bytes.decode("utf-8-sig")
    except UnicodeDecodeError:
        raise HTTPException(status_code=400, detail="CSV must be UTF-8 encoded.")

    reader = csv.DictReader(io.StringIO(text))
    if not reader.fieldnames:
        raise HTTPException(status_code=400, detail="CSV file is empty.")

    headers = {h.strip().lower() for h in reader.fieldnames}
    if not REQUIRED_COLUMNS.issubset(headers):
        raise HTTPException(
            status_code=400,
            detail=f"CSV must contain columns: {', '.join(sorted(REQUIRED_COLUMNS))}",
        )

    rows: list[dict] = []
    for raw in reader:
        norm = {k.strip().lower(): (v.strip() if v else "") for k, v in raw.items() if k}
        term = norm.get("keyword", "")
        country = norm.get("country", "").upper()
        if not term or not country:
            continue

        def to_int(val: str) -> int | None:
            return int(float(val)) if val else None

        def to_float(val: str) -> float | None:
            return float(val) if val else None

        rows.append(
            {
                "term": term.lower(),
                "country": country,
                "language": norm.get("language") or "en",
                "currency": (norm.get("currency") or "USD").upper(),
                "monthly_searches": to_int(norm.get("monthly_searches", "")),
                "trend_index": to_int(norm.get("trend_index", "")),
                "cpc_low": to_float(norm.get("cpc_low", "")),
                "cpc_high": to_float(norm.get("cpc_high", "")),
                "ad_competition": norm.get("ad_competition") or None,
                "seo_difficulty": to_int(norm.get("seo_difficulty", "")),
                "search_intent": norm.get("search_intent") or "commercial",
            }
        )
    return rows