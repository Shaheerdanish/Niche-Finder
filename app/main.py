import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from slowapi.util import get_remote_address

from app.api.v1.competitors import router as competitors_router
from app.api.v1.countries import router as countries_router
from app.api.v1.integrations import router as integrations_router
from app.api.v1.intelligence import router as intelligence_router
from app.api.v1.keywords import router as keywords_router
from app.api.v1.niches import router as niches_router
from app.config import settings
from app.core.database import Base, engine
from app.models import competitor, integration, keyword, niche, problem, research, scoring  # noqa: F401

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.app_name, version="1.0.0")

# Rate limiting (protects Neon and free tiers)
limiter = Limiter(key_func=get_remote_address, default_limits=["60/minute"])
app.state.limiter = limiter
app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler,  # pyright: ignore[reportArgumentType]
)
app.add_middleware(SlowAPIMiddleware)

# CORS: allow localhost, explicit ALLOWED_ORIGINS, and your Pages/Workers/Vercel domains
allowed_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in allowed_origins if origin.strip()],
    allow_origin_regex=r"https://.*\.(pages\.dev|workers\.dev|vercel\.app|netlify\.app)",
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

app.include_router(niches_router, prefix="/api/v1")
app.include_router(countries_router, prefix="/api/v1")
app.include_router(keywords_router, prefix="/api/v1")
app.include_router(integrations_router, prefix="/api/v1")
app.include_router(competitors_router, prefix="/api/v1")
app.include_router(intelligence_router, prefix="/api/v1")


@app.get("/", tags=["Health"])
def root():
    return {"message": "Niche Finder API is running", "docs": "/docs"}


@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "ok"}
