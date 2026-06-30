"""StyleMate backend tests — no-auth, session-id based."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://stylemate-luxury.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


def _session():
    return f"sess-{uuid.uuid4().hex}"


@pytest.fixture
def sid():
    return _session()


@pytest.fixture
def headers(sid):
    return {"X-Session-Id": sid, "Content-Type": "application/json"}


# ---------- Health ----------
class TestHealth:
    def test_root(self):
        r = requests.get(f"{API}/")
        assert r.status_code == 200
        d = r.json()
        assert d.get("app") == "StyleMate"
        assert d.get("status") == "ok"
        assert d.get("auth") == "none"


# ---------- Auth endpoints removed ----------
class TestAuthRemoved:
    @pytest.mark.parametrize("path,method", [
        ("/auth/login", "post"),
        ("/auth/register", "post"),
        ("/auth/me", "get"),
        ("/auth/forgot-password", "post"),
        ("/auth/reset-password", "post"),
        ("/users/me", "get"),
    ])
    def test_auth_endpoints_404(self, path, method):
        fn = getattr(requests, method)
        kwargs = {"json": {}} if method == "post" else {}
        r = fn(f"{API}{path}", **kwargs)
        assert r.status_code == 404, f"{path} expected 404, got {r.status_code}"


# ---------- Session header required ----------
class TestSessionHeaderRequired:
    def test_history_missing_header(self):
        r = requests.get(f"{API}/stylist/history")
        assert r.status_code == 400
        assert "session" in r.json().get("detail", "").lower()

    def test_wardrobe_missing_header(self):
        r = requests.get(f"{API}/wardrobe")
        assert r.status_code == 400

    def test_chat_missing_header(self):
        r = requests.post(f"{API}/chat", json={"message": "hi"})
        assert r.status_code == 400

    def test_chat_history_missing_header(self):
        r = requests.get(f"{API}/chat/history")
        assert r.status_code == 400

    def test_invalid_short_sid(self):
        r = requests.get(f"{API}/wardrobe", headers={"X-Session-Id": "abc"})
        assert r.status_code == 400


# ---------- Session header accepted ----------
class TestSessionHeaderAccepted:
    def test_history_empty(self, headers):
        r = requests.get(f"{API}/stylist/history", headers=headers)
        assert r.status_code == 200
        assert r.json() == []

    def test_wardrobe_empty(self, headers):
        r = requests.get(f"{API}/wardrobe", headers=headers)
        assert r.status_code == 200
        assert r.json() == []

    def test_chat_history_empty(self, headers):
        r = requests.get(f"{API}/chat/history", headers=headers)
        assert r.status_code == 200
        d = r.json()
        assert "session_id" in d
        assert d.get("messages") == []

    def test_saved_empty(self, headers):
        r = requests.get(f"{API}/stylist/saved", headers=headers)
        assert r.status_code == 200
        assert r.json() == []


TINY_PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="


# ---------- Per-session isolation ----------
class TestSessionIsolation:
    def test_wardrobe_isolated(self):
        sid_a = _session()
        sid_b = _session()
        ha = {"X-Session-Id": sid_a, "Content-Type": "application/json"}
        hb = {"X-Session-Id": sid_b, "Content-Type": "application/json"}

        payload = {"name": "TEST_blue_tee", "category": "tops", "color": "blue", "image_data": TINY_PNG}
        r = requests.post(f"{API}/wardrobe", headers=ha, json=payload)
        assert r.status_code == 200
        created = r.json()
        item_id = created["id"]
        assert created["name"] == "TEST_blue_tee"
        assert created["user_id"] == sid_a

        ra = requests.get(f"{API}/wardrobe", headers=ha)
        assert ra.status_code == 200
        assert any(it["name"] == "TEST_blue_tee" for it in ra.json())

        rb = requests.get(f"{API}/wardrobe", headers=hb)
        assert rb.status_code == 200
        assert not any(it["name"] == "TEST_blue_tee" for it in rb.json())

        requests.delete(f"{API}/wardrobe/{item_id}", headers=ha)


# ---------- Wardrobe CRUD ----------
class TestWardrobeCRUD:
    def test_create_favorite_delete(self, headers):
        r = requests.post(f"{API}/wardrobe", headers=headers,
                          json={"name": "TEST_item", "category": "tops", "color": "red", "image_data": TINY_PNG})
        assert r.status_code == 200
        item_id = r.json()["id"]

        rf = requests.patch(f"{API}/wardrobe/{item_id}/favorite", headers=headers)
        assert rf.status_code == 200
        assert rf.json()["favorite"] is True

        rg = requests.get(f"{API}/wardrobe", headers=headers)
        match = [it for it in rg.json() if it["id"] == item_id]
        assert len(match) == 1
        assert match[0]["favorite"] is True

        rd = requests.delete(f"{API}/wardrobe/{item_id}", headers=headers)
        assert rd.status_code == 200
        assert rd.json()["deleted"] is True

        rg2 = requests.get(f"{API}/wardrobe", headers=headers)
        assert not any(it["id"] == item_id for it in rg2.json())


# ---------- Stylist AI gen ----------
class TestStylistAI:
    def test_recommend_with_session(self, headers):
        body = {
            "gender": "female", "age": 28, "body_type": "hourglass", "skin_tone": "medium",
            "occasion": "date night", "weather": "mild", "budget": "mid-range",
            "favorite_colors": ["black", "burgundy"], "preferred_style": "elegant",
            "generate_image": False,
        }
        r = requests.post(f"{API}/stylist/recommend", headers=headers, json=body, timeout=120)
        assert r.status_code in (200, 503), f"got {r.status_code}: {r.text[:200]}"
        if r.status_code == 200:
            d = r.json()
            assert "id" in d
            assert d.get("user_id") == headers["X-Session-Id"]
            assert "recommendation" in d
