from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_and_countries():
    assert client.get("/health").status_code == 200
    res = client.get("/api/v1/countries")
    assert res.status_code == 200
    codes = {c["code"] for c in res.json()}
    assert {"US", "UK", "CA", "DE"}.issubset(codes)


def test_discover_and_score_flow():
    disc = client.post(
        "/api/v1/niches/discover",
        json={"industry": "Personal Finance", "target_country": "UK"},
    )
    assert disc.status_code == 201
    niche_id = disc.json()[0]["id"]

    score = client.post(
        "/api/v1/scores/calculate",
        json={"niche_id": niche_id, "country": "UK"},
    )
    assert score.status_code == 201
    assert 0 <= score.json()["opportunity_score"] <= 100