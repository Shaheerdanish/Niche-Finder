from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class KeywordMetricRead(BaseModel):
    id: int
    country: str
    language: str
    currency: str
    monthly_searches: int | None
    trend_index: int | None
    cpc_low: float | None
    cpc_high: float | None
    ad_competition: str | None
    seo_difficulty: int | None
    provider: str
    metric_type: str
    collected_at: datetime
    model_config = ConfigDict(from_attributes=True)


class KeywordResearchRequest(BaseModel):
    term: str = Field(..., min_length=2, max_length=200)
    niche_id: int | None = None
    country: str = Field(default="US", min_length=2, max_length=10)
    language: str = Field(default="en", max_length=10)
    currency: str = Field(default="USD", max_length=10)
    search_intent: str = "commercial"
    monthly_searches: int | None = Field(default=None, ge=0)
    trend_index: int | None = Field(default=None, ge=0, le=100)
    cpc_low: float | None = Field(default=None, ge=0)
    cpc_high: float | None = Field(default=None, ge=0)
    ad_competition: str | None = None
    seo_difficulty: int | None = Field(default=None, ge=0, le=100)
    provider: str = "manual_entry"


class KeywordRead(BaseModel):
    id: int
    niche_id: int | None
    term: str
    search_intent: str
    metrics: list[KeywordMetricRead] = []
    model_config = ConfigDict(from_attributes=True)