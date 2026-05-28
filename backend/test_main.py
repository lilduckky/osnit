import pytest
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "osint_api"}

def test_search_endpoint():
    response = client.post("/api/search", json={"query": "testuser"})
    assert response.status_code == 200
    assert "result" in response.json()
