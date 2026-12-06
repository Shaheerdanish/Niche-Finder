from datetime import datetime, timezone
from sqlalchemy import DateTime, Float, ForeignKey, Integer, String, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base


class Keyword(Base):
    __tablename__ = "keywords"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    niche_id: Mapped[int | None] = mapped_column(ForeignKey("niches.id", ondelete="SET NULL"), nullable=True, index=True)
    term: Mapped[str] = mapped_column(String(200), nullable=False, unique=True, index=True)
    search_intent: Mapped[str] = mapped_column(String(50), nullable=False, default="commercial")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )

    metrics = relationship("KeywordMetric", back_populates="keyword", cascade="all, delete-orphan")


class KeywordMetric(Base):
    __tablename__ = "keyword_metrics"
    __table_args__ = (UniqueConstraint("keyword_id", "country", name="uq_keyword_country"),)

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    keyword_id: Mapped[int] = mapped_column(ForeignKey("keywords.id", ondelete="CASCADE"), nullable=False, index=True)
    country: Mapped[str] = mapped_column(String(10), nullable=False, index=True)
    language: Mapped[str] = mapped_column(String(10), nullable=False, default="en")
    currency: Mapped[str] = mapped_column(String(10), nullable=False, default="USD")

    monthly_searches: Mapped[int | None] = mapped_column(Integer, nullable=True)
    trend_index: Mapped[int | None] = mapped_column(Integer, nullable=True)  # 0-100 relative (kept separate)
    cpc_low: Mapped[float | None] = mapped_column(Float, nullable=True)
    cpc_high: Mapped[float | None] = mapped_column(Float, nullable=True)

    ad_competition: Mapped[str | None] = mapped_column(String(20), nullable=True)  # Advertiser competition
    seo_difficulty: Mapped[int | None] = mapped_column(Integer, nullable=True)  # Organic ranking difficulty (0-100)

    provider: Mapped[str] = mapped_column(String(50), nullable=False, default="manual_import")
    metric_type: Mapped[str] = mapped_column(String(30), nullable=False, default="manual_import")
    collected_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )

    keyword = relationship("Keyword", back_populates="metrics")