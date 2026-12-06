from datetime import datetime
from pydantic import BaseModel, Field


class ScoreCalculateRequest(BaseModel):
    niche_id: int
    country: str = Field(default="US", min_length=2, max_length=10)


class ScoreRead(BaseModel):
    id: int
    niche_id: int
    country: str
    opportunity_score: float
    classification: str
    evidence_confidence: float
    breakdown: dict
    weights: dict
    calculated_at: datetime


class RevenueEstimateRequest(BaseModel):
    niche_id: int
    country: str = Field(default="US", min_length=2, max_length=10)
    monthly_pageviews: int = Field(default=50000, ge=1000)
    desktop_share: float = Field(default=0.55, ge=0.0, le=1.0)
    ad_density: str = Field(default="standard", examples=["light", "standard", "high"])
    calibrated_rpm: float | None = Field(default=None, ge=0.5)


class RevenueEstimateRead(BaseModel):
    id: int
    niche_id: int
    country: str
    monthly_pageviews: int
    rpm_low: float
    rpm_medium: float
    rpm_high: float
    revenue_low: float
    revenue_medium: float
    revenue_high: float
    confidence_level: str
    evidence_source: str
    assumptions: dict
    created_at: datetime