from datetime import datetime, timezone
from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.orm import Session, joinedload
from app.core.database import get_db
from app.integrations.csv_importer import parse_keyword_csv
from app.models.keyword import Keyword, KeywordMetric
from app.schemas.keyword import KeywordRead, KeywordResearchRequest

router = APIRouter(prefix="/keywords", tags=["Keywords"])


def _upsert_keyword_metric(db: Session, data: dict, niche_id: int | None, provider: str, metric_type: str) -> Keyword:
    term = data["term"].strip().lower()
    kw = db.query(Keyword).filter(Keyword.term == term).first()
    if not kw:
        kw = Keyword(term=term, niche_id=niche_id, search_intent=data.get("search_intent", "commercial"))
        db.add(kw)
        db.flush()

    country = data["country"].upper()
    metric = (
        db.query(KeywordMetric)
        .filter(KeywordMetric.keyword_id == kw.id, KeywordMetric.country == country)
        .first()
    )
    if not metric:
        metric = KeywordMetric(keyword_id=kw.id, country=country)
        db.add(metric)

    metric.language = data.get("language", "en")
    metric.currency = data.get("currency", "USD").upper()
    metric.monthly_searches = data.get("monthly_searches")
    metric.trend_index = data.get("trend_index")
    metric.cpc_low = data.get("cpc_low")
    metric.cpc_high = data.get("cpc_high")
    metric.ad_competition = data.get("ad_competition")
    metric.seo_difficulty = data.get("seo_difficulty")
    metric.provider = provider
    metric.metric_type = metric_type
    metric.collected_at = datetime.now(timezone.utc)
    return kw


@router.post("/research", response_model=KeywordRead, status_code=201)
def add_keyword_research(payload: KeywordResearchRequest, db: Session = Depends(get_db)):
    kw = _upsert_keyword_metric(
        db=db,
        data=payload.model_dump(),
        niche_id=payload.niche_id,
        provider=payload.provider,
        metric_type="observed" if payload.monthly_searches is not None else "estimated",
    )
    db.commit()
    return db.query(Keyword).options(joinedload(Keyword.metrics)).filter(Keyword.id == kw.id).first()


@router.post("/import-csv")
async def import_keywords_csv(
    niche_id: int | None = None,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    content = await file.read()
    rows = parse_keyword_csv(content)
    imported_count = 0
    for row in rows:
        _upsert_keyword_metric(db=db, data=row, niche_id=niche_id, provider="csv_upload", metric_type="manual_import")
        imported_count += 1
    db.commit()
    return {"imported_rows": imported_count, "filename": file.filename}


@router.get("", response_model=list[KeywordRead])
def list_keywords(niche_id: int | None = None, country: str | None = None, db: Session = Depends(get_db)):
    query = db.query(Keyword).options(joinedload(Keyword.metrics))
    if niche_id is not None:
        query = query.filter(Keyword.niche_id == niche_id)
    if country:
        query = query.join(Keyword.metrics).filter(KeywordMetric.country == country.upper())
    return query.order_by(Keyword.id.desc()).all()