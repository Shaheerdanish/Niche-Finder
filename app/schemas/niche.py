from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class ProblemRead(BaseModel):
    id: int
    problem_title: str
    description: str
    potential_solution: str
    severity_score: int
    model_config = ConfigDict(from_attributes=True)


class NicheCreate(BaseModel):
    project_id: int | None = None
    name: str = Field(..., min_length=2, max_length=150)
    industry: str = Field(..., min_length=2, max_length=100)
    target_country: str = Field(default="US", min_length=2, max_length=10)
    target_audience: str = "General consumers"
    search_intent: str = "commercial"
    monetization_type: str = "display_ads"
    problem_statement: str = Field(..., min_length=5)


class NicheRead(NicheCreate):
    id: int
    source_type: str
    created_at: datetime
    problems: list[ProblemRead] = []
    model_config = ConfigDict(from_attributes=True)


class NicheDiscoverRequest(BaseModel):
    industry: str = Field(..., examples=["Personal Finance", "B2B SaaS", "Insurance", "Legal"])
    target_country: str = Field(default="US", examples=["US", "UK", "CA", "DE", "FR", "NL", "ES"])
    project_id: int | None = None


class ProjectCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=150)
    description: str | None = None


class ProjectRead(ProjectCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)