from fastapi import APIRouter

router = APIRouter(prefix="/countries", tags=["Countries"])

SUPPORTED_COUNTRIES = [
    {"code": "US", "name": "United States", "tier": "Primary", "language": "en", "currency": "USD"},
    {"code": "UK", "name": "United Kingdom", "tier": "Primary", "language": "en", "currency": "GBP"},
    {"code": "CA", "name": "Canada", "tier": "Primary", "language": "en", "currency": "CAD"},
    {"code": "DE", "name": "Germany", "tier": "Europe", "language": "de", "currency": "EUR"},
    {"code": "FR", "name": "France", "tier": "Europe", "language": "fr", "currency": "EUR"},
    {"code": "NL", "name": "Netherlands", "tier": "Europe", "language": "nl", "currency": "EUR"},
    {"code": "ES", "name": "Spain", "tier": "Europe", "language": "es", "currency": "EUR"},
]


@router.get("")
def list_countries():
    return SUPPORTED_COUNTRIES