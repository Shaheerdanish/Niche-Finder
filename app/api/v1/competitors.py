import json
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session, joinedload
from app.core.database import get_db
from app.models.competitor import Competitor, CompetitorPage
from app.schemas.competitor import CompetitorAnalyzeRequest, CompetitorPageRead, CompetitorRead
from app.services.competitor_analysis import identify_content_gaps

router = APIRouter(prefix="/competitors", tags=["Competitors"])


def _serialize_competitor(comp: Competitor) -> CompetitorRead:
    pages = [
        CompetitorPageRead(
            id=p.id,
            url=p.url,
            page_title=p.page_title,
            content_topic=p.content_topic,
            search_intent_coverage=p.search_intent_coverage,
            has_interactive_tool=p.has_interactive_tool,
            content_gaps=json.loads(p.content_gaps_json),
            gap_source=p.gap_source,
            collected_at=p.collected_at,
        )
        for p in comp.pages
    ]
    return CompetitorRead(
        id=comp.id,
        niche_id=comp.niche_id,
        domain=comp.domain,
        country=comp.country,
        data_origin=comp.data_origin,
        collected_at=comp.collected_at,
        pages=pages,
    )


@router.post("/analyze", response_model=CompetitorRead, status_code=201)
def analyze_competitor(payload: CompetitorAnalyzeRequest, db: Session = Depends(get_db)):
    comp = Competitor(
        niche_id=payload.niche_id,
        domain=payload.domain.strip().lower(),
        country=payload.country.upper(),
        data_origin="observed",
    )
    db.add(comp)
    db.flush()

    for page_in in payload.observed_pages:
        gaps = identify_content_gaps(
            page_title=page_in.page_title,
            content_topic=page_in.content_topic,
            has_interactive_tool=page_in.has_interactive_tool,
            country=payload.country,
        )
        db.add(
            CompetitorPage(
                competitor_id=comp.id,
                url=page_in.url,
                page_title=page_in.page_title,
                content_topic=page_in.content_topic,
                search_intent_coverage=page_in.search_intent_coverage,
                has_interactive_tool=1 if page_in.has_interactive_tool else 0,
                content_gaps_json=json.dumps(gaps),
                gap_source="rule_based_suggestion",
            )
        )

    db.commit()
    saved = db.query(Competitor).options(joinedload(Competitor.pages)).filter(Competitor.id == comp.id).first()
    if saved is None:
        raise RuntimeError("Saved competitor could not be retrieved")
    return _serialize_competitor(saved)


@router.get("", response_model=list[CompetitorRead])
def list_competitors(niche_id: int | None = None, country: str | None = None, db: Session = Depends(get_db)):
    query = db.query(Competitor).options(joinedload(Competitor.pages))
    if niche_id is not None:
        query = query.filter(Competitor.niche_id == niche_id)
    if country:
        query = query.filter(Competitor.country == country.upper())
    return [_serialize_competitor(c) for c in query.order_by(Competitor.id.desc()).all()]