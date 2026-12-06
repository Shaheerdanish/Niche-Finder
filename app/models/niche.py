from datetime import datetime, timezone
from sqlalchemy import DateTime, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base


class Niche(Base):
    __tablename__ = "niches"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    project_id: Mapped[int | None] = mapped_column(ForeignKey("projects.id", ondelete="SET NULL"), nullable=True)
    name: Mapped[str] = mapped_column(String(150), nullable=False, index=True)
    industry: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    target_country: Mapped[str] = mapped_column(String(10), nullable=False, default="US")
    target_audience: Mapped[str] = mapped_column(String(200), nullable=False, default="General consumers")
    search_intent: Mapped[str] = mapped_column(String(50), nullable=False, default="commercial")
    monetization_type: Mapped[str] = mapped_column(String(100), nullable=False, default="display_ads")
    problem_statement: Mapped[str] = mapped_column(Text, nullable=False)
    source_type: Mapped[str] = mapped_column(String(30), nullable=False, default="rule_based")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )

    project = relationship("Project", back_populates="niches")
    problems = relationship("Problem", back_populates="niche", cascade="all, delete-orphan")