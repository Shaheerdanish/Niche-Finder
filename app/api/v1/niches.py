from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from app.core.database import get_db
from app.models.niche import Niche
from app.models.problem import Problem
from app.models.research import Project
from app.schemas.niche import (
    NicheCreate,
    NicheDiscoverRequest,
    NicheRead,
    ProjectCreate,
    ProjectRead,
)
from app.services.evidence_engine import build_niche_evidence
from app.services.niche_discovery import generate_niche_ideas

router = APIRouter(tags=["Niches & Projects"])


@router.post("/projects", response_model=ProjectRead, status_code=201)
def create_project(payload: ProjectCreate, db: Session = Depends(get_db)):
    project = Project(**payload.model_dump())
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.get("/projects", response_model=list[ProjectRead])
def list_projects(db: Session = Depends(get_db)):
    return db.query(Project).order_by(Project.id.desc()).all()


@router.post("/niches/discover", response_model=list[NicheRead], status_code=201)
def discover_niches(payload: NicheDiscoverRequest, db: Session = Depends(get_db)):
    ideas = generate_niche_ideas(
        payload.industry,
        payload.target_country,
        business_model=getattr(payload, "business_model", None),
        search_intent=getattr(payload, "search_intent", None),
        min_severity=getattr(payload, "min_severity", None),
    )
    saved_niches: list[Niche] = []

    for idea in ideas:
        niche = Niche(
            project_id=payload.project_id,
            name=idea["name"],
            industry=idea["industry"],
            target_country=idea["target_country"],
            target_audience=idea["target_audience"],
            search_intent=idea["search_intent"],
            monetization_type=idea["monetization_type"],
            problem_statement=idea["problem_statement"],
            source_type="rule_based",
        )
        db.add(niche)
        db.flush()

        problem = Problem(
            niche_id=niche.id,
            problem_title=idea["problem_title"],
            description=idea["problem_statement"],
            potential_solution=idea["potential_solution"],
            severity_score=idea["severity_score"],
        )
        db.add(problem)
        saved_niches.append(niche)

    db.commit()
    ids = [n.id for n in saved_niches]
    return (
        db.query(Niche)
        .options(joinedload(Niche.problems))
        .filter(Niche.id.in_(ids))
        .all()
    )


@router.post("/niches", response_model=NicheRead, status_code=201)
def create_niche(payload: NicheCreate, db: Session = Depends(get_db)):
    data = payload.model_dump()
    data["target_country"] = data["target_country"].upper()
    niche = Niche(**data, source_type="manual")
    db.add(niche)
    db.commit()
    db.refresh(niche)
    return niche


@router.get("/niches", response_model=list[NicheRead])
def list_niches(
    country: str | None = None,
    business_model: str | None = None,
    search_intent: str | None = None,
    min_severity: int | None = Query(default=None, ge=1, le=10),
    db: Session = Depends(get_db),
):
    query = db.query(Niche).options(joinedload(Niche.problems))
    if country:
        query = query.filter(Niche.target_country == country.upper())
    if business_model:
        query = query.filter(Niche.monetization_type.ilike(f"%{business_model.strip()}%"))
    if search_intent:
        query = query.filter(Niche.search_intent == search_intent.strip())
    if min_severity is not None:
        query = query.filter(Niche.problems.any(Problem.severity_score >= min_severity))
    return query.order_by(Niche.id.desc()).all()


@router.get("/niches/{niche_id}", response_model=NicheRead)
def get_niche(niche_id: int, db: Session = Depends(get_db)):
    niche = (
        db.query(Niche)
        .options(joinedload(Niche.problems))
        .filter(Niche.id == niche_id)
        .first()
    )
    if not niche:
        raise HTTPException(status_code=404, detail="Niche not found")
    return niche


@router.get("/niches/{niche_id}/evidence", response_model=None)
def get_niche_evidence(niche_id: int, db: Session = Depends(get_db)):
    niche = (
        db.query(Niche)
        .options(joinedload(Niche.problems))
        .filter(Niche.id == niche_id)
        .first()
    )
    if not niche:
        raise HTTPException(status_code=404, detail="Niche not found")
    return build_niche_evidence(niche)
