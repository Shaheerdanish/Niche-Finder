import json
from datetime import datetime, timezone
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, get_db
from app.integrations.bing_webmaster import get_bing_status
from app.integrations.google_ads import get_google_ads_status
from app.integrations.google_trends import fetch_trend_score
from app.models.integration import ResearchJob
from app.models.keyword import Keyword, KeywordMetric

router = APIRouter(tags=["Integrations & Jobs"])


class TrendFetchRequest(BaseModel):
    keyword: str
    country: str = "US"


class BackgroundResearchRequest(BaseModel):
    keyword: str
    country: str = "US"


def _run_background_trend_job(job_id: int, keyword: str, country: str):
    db = SessionLocal()
    try:
        job = db.query(ResearchJob).filter(ResearchJob.id == job_id).first()
        if not job:
            return
        job.status = "running"
        db.commit()

        result = fetch_trend_score(keyword, country, db)
        job.status = "completed"
        job.result_summary = json.dumps(result)
        job.completed_at = datetime.now(timezone.utc)
        db.commit()
    except Exception as exc:
        job = db.query(ResearchJob).filter(ResearchJob.id == job_id).first()
        if job:
            job.status = "failed"
            job.error_message = str(exc)[:300]
            job.completed_at = datetime.now(timezone.utc)
            db.commit()
    finally:
        db.close()


@router.get("/sources")
def list_data_sources():
    return [
        {"provider": "google_trends", "configured": True, "mode": "free_cached"},
        {"provider": "csv_importer", "configured": True, "mode": "manual_import"},
        get_google_ads_status(),
        get_bing_status(),
    ]


@router.post("/trends/fetch")
def fetch_and_store_trend(payload: TrendFetchRequest, db: Session = Depends(get_db)):
    result = fetch_trend_score(payload.keyword, payload.country, db)
    if result.get("trend_index") is not None:
        kw = db.query(Keyword).filter(Keyword.term == payload.keyword.strip().lower()).first()
        if kw:
            metric = (
                db.query(KeywordMetric)
                .filter(KeywordMetric.keyword_id == kw.id, KeywordMetric.country == payload.country.upper())
                .first()
            )
            if metric:
                metric.trend_index = result["trend_index"]
                metric.collected_at = datetime.now(timezone.utc)
                db.commit()
    return result


@router.post("/jobs/research", status_code=202)
def queue_research_job(
    payload: BackgroundResearchRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    job = ResearchJob(
        job_type="trend_lookup",
        status="pending",
        target_country=payload.country.upper(),
        payload_json=payload.model_dump_json(),
    )
    db.add(job)
    db.commit()
    db.refresh(job)

    background_tasks.add_task(_run_background_trend_job, job.id, payload.keyword, payload.country)
    return {"job_id": job.id, "status": job.status}


@router.get("/jobs/{job_id}")
def get_job_status(job_id: int, db: Session = Depends(get_db)):
    job = db.query(ResearchJob).filter(ResearchJob.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return {
        "job_id": job.id,
        "job_type": job.job_type,
        "status": job.status,
        "target_country": job.target_country,
        "result_summary": json.loads(job.result_summary) if job.result_summary else None,
        "error_message": job.error_message,
        "created_at": job.created_at,
        "completed_at": job.completed_at,
    }