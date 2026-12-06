import csv
import io
import json
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session, joinedload
from app.core.database import get_db
from app.models.competitor import Competitor
from app.models.keyword import Keyword, KeywordMetric
from app.models.niche import Niche
from app.models.scoring import NicheScore, RevenueEstimate
from app.schemas.scoring import (
    RevenueEstimateRead,
    RevenueEstimateRequest,
    ScoreCalculateRequest,
    ScoreRead,
)
from app.services.rpm_estimator import model_rpm_scenarios
from app.services.scoring_engine import calculate_niche_score

router = APIRouter(tags=["Scoring, Revenue & Reports"])


def _safe_csv_cell(value: object) -> str:
    text = str(value)
    return f"'{text}" if text.startswith(("=", "+", "-", "@")) else text


@router.post("/scores/calculate", response_model=ScoreRead, status_code=201)
def calculate_score(payload: ScoreCalculateRequest, db: Session = Depends(get_db)):
    niche = db.query(Niche).options(joinedload(Niche.problems)).filter(Niche.id == payload.niche_id).first()
    if not niche:
        raise HTTPException(status_code=404, detail="Niche not found")

    country = payload.country.upper()
    metrics = (
        db.query(KeywordMetric)
        .join(Keyword)
        .filter(Keyword.niche_id == niche.id, KeywordMetric.country == country)
        .all()
    )

    searches = max((m.monthly_searches for m in metrics if m.monthly_searches is not None), default=None)
    cpc = max((m.cpc_high for m in metrics if m.cpc_high is not None), default=None)
    seo_diff = min((m.seo_difficulty for m in metrics if m.seo_difficulty is not None), default=None)
    trend = max((m.trend_index for m in metrics if m.trend_index is not None), default=None)
    avg_sev = (
        sum(p.severity_score for p in niche.problems) / len(niche.problems)
        if niche.problems
        else None
    )
    comp_count = db.query(Competitor).filter(Competitor.niche_id == niche.id, Competitor.country == country).count()
    monetization_count = len([m for m in niche.monetization_type.split(",") if m.strip()])

    result = calculate_niche_score(searches, cpc, seo_diff, avg_sev, trend, monetization_count, country, comp_count)

    score_row = NicheScore(
        niche_id=niche.id,
        country=country,
        opportunity_score=result["opportunity_score"],
        classification=result["classification"],
        evidence_confidence=result["evidence_confidence"],
        breakdown_json=json.dumps(result["breakdown"]),
        weights_json=json.dumps(result["weights"]),
    )
    db.add(score_row)
    db.commit()
    db.refresh(score_row)

    return ScoreRead(
        id=score_row.id,
        niche_id=score_row.niche_id,
        country=score_row.country,
        opportunity_score=score_row.opportunity_score,
        classification=score_row.classification,
        evidence_confidence=score_row.evidence_confidence,
        breakdown=result["breakdown"],
        weights=result["weights"],
        calculated_at=score_row.calculated_at,
    )


@router.post("/revenue/estimate", response_model=RevenueEstimateRead, status_code=201)
def estimate_revenue(payload: RevenueEstimateRequest, db: Session = Depends(get_db)):
    niche = db.query(Niche).filter(Niche.id == payload.niche_id).first()
    if not niche:
        raise HTTPException(status_code=404, detail="Niche not found")

    modeled = model_rpm_scenarios(
        industry=niche.industry,
        country=payload.country,
        monthly_pageviews=payload.monthly_pageviews,
        desktop_share=payload.desktop_share,
        ad_density=payload.ad_density,
        calibrated_rpm=payload.calibrated_rpm,
    )

    row = RevenueEstimate(
        niche_id=niche.id,
        country=payload.country.upper(),
        monthly_pageviews=payload.monthly_pageviews,
        rpm_low=modeled["rpm_low"],
        rpm_medium=modeled["rpm_medium"],
        rpm_high=modeled["rpm_high"],
        revenue_low=modeled["revenue_low"],
        revenue_medium=modeled["revenue_medium"],
        revenue_high=modeled["revenue_high"],
        confidence_level=modeled["confidence_level"],
        evidence_source=modeled["evidence_source"],
        assumptions_json=json.dumps(modeled["assumptions"]),
    )
    db.add(row)
    db.commit()
    db.refresh(row)

    return RevenueEstimateRead(
        id=row.id,
        niche_id=row.niche_id,
        country=row.country,
        monthly_pageviews=row.monthly_pageviews,
        rpm_low=row.rpm_low,
        rpm_medium=row.rpm_medium,
        rpm_high=row.rpm_high,
        revenue_low=row.revenue_low,
        revenue_medium=row.revenue_medium,
        revenue_high=row.revenue_high,
        confidence_level=row.confidence_level,
        evidence_source=row.evidence_source,
        assumptions=modeled["assumptions"],
        created_at=row.created_at,
    )


@router.get("/reports/{niche_id}")
def get_niche_report(niche_id: int, db: Session = Depends(get_db)):
    niche = db.query(Niche).options(joinedload(Niche.problems)).filter(Niche.id == niche_id).first()
    if not niche:
        raise HTTPException(status_code=404, detail="Niche not found")
    latest_score = db.query(NicheScore).filter(NicheScore.niche_id == niche_id).order_by(NicheScore.id.desc()).first()
    latest_rev = db.query(RevenueEstimate).filter(RevenueEstimate.niche_id == niche_id).order_by(RevenueEstimate.id.desc()).first()
    return {
        "niche": {"id": niche.id, "name": niche.name, "industry": niche.industry, "country": niche.target_country},
        "latest_score": {
            "opportunity_score": latest_score.opportunity_score,
            "classification": latest_score.classification,
            "evidence_confidence": latest_score.evidence_confidence,
        } if latest_score else None,
        "latest_revenue_estimate": {
            "monthly_pageviews": latest_rev.monthly_pageviews,
            "rpm_medium": latest_rev.rpm_medium,
            "revenue_medium": latest_rev.revenue_medium,
            "evidence_source": latest_rev.evidence_source,
        } if latest_rev else None,
    }


@router.get("/reports/{niche_id}/export")
def export_niche_csv(niche_id: int, db: Session = Depends(get_db)):
    report = get_niche_report(niche_id, db)
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow([
        "Niche ID",
        "Name",
        "Industry",
        "Country",
        "Opportunity Score",
        "Confidence",
        "Est. Medium RPM ($)",
        "Est. Monthly Revenue ($)",
    ])
    score = report["latest_score"] or {}
    rev = report["latest_revenue_estimate"] or {}
    writer.writerow([
        report["niche"]["id"],
        _safe_csv_cell(report["niche"]["name"]),
        _safe_csv_cell(report["niche"]["industry"]),
        _safe_csv_cell(report["niche"]["country"]),
        score.get("opportunity_score", "N/A"),
        score.get("evidence_confidence", "N/A"),
        rev.get("rpm_medium", "N/A"),
        rev.get("revenue_medium", "N/A"),
    ])
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=niche_{niche_id}_report.csv"},
    )