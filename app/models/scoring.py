from datetime import datetime, timezone
from sqlalchemy import DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column
from app.core.database import Base


class NicheScore(Base):
    __tablename__ = "niche_scores"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    niche_id: Mapped[int] = mapped_column(ForeignKey("niches.id", ondelete="CASCADE"), nullable=False, index=True)
    country: Mapped[str] = mapped_column(String(10), nullable=False, default="US")
    opportunity_score: Mapped[float] = mapped_column(Float, nullable=False)
    classification: Mapped[str] = mapped_column(String(40), nullable=False)
    evidence_confidence: Mapped[float] = mapped_column(Float, nullable=False)
    breakdown_json: Mapped[str] = mapped_column(Text, nullable=False)
    weights_json: Mapped[str] = mapped_column(Text, nullable=False)
    calculated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )


class RevenueEstimate(Base):
    __tablename__ = "revenue_estimates"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    niche_id: Mapped[int] = mapped_column(ForeignKey("niches.id", ondelete="CASCADE"), nullable=False, index=True)
    country: Mapped[str] = mapped_column(String(10), nullable=False, default="US")
    monthly_pageviews: Mapped[int] = mapped_column(Integer, nullable=False)
    rpm_low: Mapped[float] = mapped_column(Float, nullable=False)
    rpm_medium: Mapped[float] = mapped_column(Float, nullable=False)
    rpm_high: Mapped[float] = mapped_column(Float, nullable=False)
    revenue_low: Mapped[float] = mapped_column(Float, nullable=False)
    revenue_medium: Mapped[float] = mapped_column(Float, nullable=False)
    revenue_high: Mapped[float] = mapped_column(Float, nullable=False)
    confidence_level: Mapped[str] = mapped_column(String(20), nullable=False)
    evidence_source: Mapped[str] = mapped_column(String(50), nullable=False, default="modeled_estimate")
    assumptions_json: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )