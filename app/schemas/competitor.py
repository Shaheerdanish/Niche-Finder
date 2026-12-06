from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class ObservedPageInput(BaseModel):
    url: str = Field(..., examples=["https://example.com/freelance-tax-guide"])
    page_title: str | None = None
    content_topic: str | None = None
    search_intent_coverage: str = "informational"
    has_interactive_tool: bool = False


class CompetitorAnalyzeRequest(BaseModel):
    niche_id: int
    domain: str = Field(..., examples=["example.com"])
    country: str = Field(default="US", min_length=2, max_length=10)
    observed_pages: list[ObservedPageInput] = []


class CompetitorPageRead(BaseModel):
    id: int
    url: str
    page_title: str | None
    content_topic: str | None
    search_intent_coverage: str
    has_interactive_tool: int
    content_gaps: list[str]
    gap_source: str
    collected_at: datetime


class CompetitorRead(BaseModel):
    id: int
    niche_id: int
    domain: str
    country: str
    data_origin: str
    collected_at: datetime
    pages: list[CompetitorPageRead] = []
    model_config = ConfigDict(from_attributes=True)