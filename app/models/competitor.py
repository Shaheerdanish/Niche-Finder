from datetime import datetime, timezone
from sqlalchemy import DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base


class Competitor(Base):
    __tablename__ = "competitors"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    niche_id: Mapped[int] = mapped_column(ForeignKey("niches.id", ondelete="CASCADE"), nullable=False, index=True)
    domain: Mapped[str] = mapped_column(String(200), nullable=False, index=True)
    country: Mapped[str] = mapped_column(String(10), nullable=False, default="US")
    data_origin: Mapped[str] = mapped_column(String(30), nullable=False, default="observed")
    collected_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )

    pages = relationship("CompetitorPage", back_populates="competitor", cascade="all, delete-orphan")


class CompetitorPage(Base):
    __tablename__ = "competitor_pages"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    competitor_id: Mapped[int] = mapped_column(ForeignKey("competitors.id", ondelete="CASCADE"), nullable=False, index=True)
    url: Mapped[str] = mapped_column(String(500), nullable=False)
    page_title: Mapped[str | None] = mapped_column(String(300), nullable=True)
    content_topic: Mapped[str | None] = mapped_column(String(200), nullable=True)
    search_intent_coverage: Mapped[str] = mapped_column(String(50), nullable=False, default="informational")
    has_interactive_tool: Mapped[int] = mapped_column(Integer, nullable=False, default=0)  # 0=No, 1=Yes
    content_gaps_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    gap_source: Mapped[str] = mapped_column(String(40), nullable=False, default="rule_based_suggestion")
    collected_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )

    competitor = relationship("Competitor", back_populates="pages")