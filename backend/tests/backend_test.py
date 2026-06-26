"""StyleMate backend API tests.

Tests cover: health, auth (register/login/me/forgot/reset),
profile, stylist (recommend/history/save), wardrobe, chat, and protected routes.
"""
import os
import time
import uuid
import base64
import pytest
import requests

BASE_URL = os.environ.get(
    "REACT_APP_BACKEND_URL", "https://stylemate-luxury.preview.emergentagent.com"
).rstrip("/")

ADMIN_EMAIL = "admin@stylemate.ai"
ADMIN_PASSWORD = "admin123"

# Unique test user per run
TEST_EMAIL = f"test_{uuid.uuid4().hex[:8]}@stylemate.ai"
TEST_PASSWORD = "testpass123"
TEST_NAME = "TEST_User"

# Small 1x1 PNG base64
SMALL_PNG = (
    "data:image/png;base64,"
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
)


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_token(session):
    r = session.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    if r.status_code != 200:
        pytest.skip(f"Admin login failed: {r.status_code} {r.text}")
    return r.json()["token"]


@pytest.fixture(scope="session")
def admin_auth(admin_token):
    return {"Authorization": f"Bearer {admin_token}"}


# ---------- Health ----------
class TestHealth:
    def test_root(self, session):
        r = session.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        data = r.json()
        assert data["app"] == "StyleMate"
        assert data["status"] == "ok"


# ---------- Auth ----------
class TestAuth:
    def test_register_new_user(self, session):
        r = session.post(
            f"{BASE_URL}/api/auth/register",
            json={"email": TEST_EMAIL, "password": TEST_PASSWORD, "name": TEST_NAME},
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert "token" in data
        assert "user" in data
        assert data["user"]["email"] == TEST_EMAIL
        assert data["user"]["name"] == TEST_NAME
        assert "password_hash" not in data["user"]
        # Stash for later
        pytest.test_user_token = data["token"]
        pytest.test_user_id = data["user"]["id"]

    def test_register_duplicate_email(self, session):
        r = session.post(
            f"{BASE_URL}/api/auth/register",
            json={"email": TEST_EMAIL, "password": TEST_PASSWORD, "name": TEST_NAME},
        )
        assert r.status_code == 400

    def test_login_admin(self, session):
        r = session.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD},
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert "token" in data
        assert isinstance(data["token"], str) and len(data["token"]) > 20
        assert data["user"]["email"] == ADMIN_EMAIL

    def test_login_wrong_password(self, session):
        r = session.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": ADMIN_EMAIL, "password": "wrongpass"},
        )
        assert r.status_code == 401

    def test_me_with_token(self, session, admin_auth):
        r = session.get(f"{BASE_URL}/api/auth/me", headers=admin_auth)
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == ADMIN_EMAIL
        assert "password_hash" not in data

    def test_me_without_token(self, session):
        # use bare requests to avoid leftover headers
        r = requests.get(f"{BASE_URL}/api/auth/me")
        assert r.status_code == 401

    def test_forgot_and_reset_password(self, session):
        # Register a temp user (so we don't touch admin)
        email = f"reset_{uuid.uuid4().hex[:8]}@stylemate.ai"
        reg = session.post(
            f"{BASE_URL}/api/auth/register",
            json={"email": email, "password": "origpass1", "name": "Reset Test"},
        )
        assert reg.status_code == 200

        r = session.post(f"{BASE_URL}/api/auth/forgot-password", json={"email": email})
        assert r.status_code == 200
        body = r.json()
        assert "_dev_token" in body, f"Expected _dev_token in dev response, got {body}"
        token = body["_dev_token"]

        # Reset
        r2 = session.post(
            f"{BASE_URL}/api/auth/reset-password",
            json={"token": token, "password": "newpass1"},
        )
        assert r2.status_code == 200

        # Login with new password
        r3 = session.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": email, "password": "newpass1"},
        )
        assert r3.status_code == 200

        # Old password should fail
        r4 = session.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": email, "password": "origpass1"},
        )
        assert r4.status_code == 401


# ---------- Profile ----------
class TestProfile:
    def test_update_profile_and_verify(self, session, admin_auth):
        payload = {
            "name": "Admin Updated",
            "age": 28,
            "gender": "female",
            "skin_tone": "Medium",
            "body_type": "Athletic",
            "preferred_style": "Minimalist",
            "favorite_colors": ["Black", "White"],
            "budget": "₹5,000 – ₹10,000",
        }
        r = session.put(f"{BASE_URL}/api/users/me", json=payload, headers=admin_auth)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == "Admin Updated"
        assert data["profile"]["age"] == 28
        assert data["profile"]["gender"] == "female"

        # Verify with /me
        r2 = session.get(f"{BASE_URL}/api/auth/me", headers=admin_auth)
        assert r2.status_code == 200
        d2 = r2.json()
        assert d2["name"] == "Admin Updated"
        assert d2["profile"]["preferred_style"] == "Minimalist"
        assert d2["profile"]["favorite_colors"] == ["Black", "White"]


# ---------- Stylist ----------
class TestStylist:
    outfit_id = None

    def test_recommend_outfit(self, session, admin_auth):
        payload = {
            "gender": "female",
            "age": 28,
            "body_type": "Athletic",
            "skin_tone": "Medium",
            "occasion": "Office",
            "weather": "Summer",
            "budget": "₹5,000 – ₹10,000",
            "favorite_colors": ["Black", "Beige"],
            "preferred_style": "Minimalist",
            "generate_image": True,
        }
        r = session.post(
            f"{BASE_URL}/api/stylist/recommend",
            json=payload, headers=admin_auth, timeout=120,
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data
        rec = data["recommendation"]
        # Validate required keys
        for k in ["outfit_name", "description", "primary_colors", "top", "bottom",
                  "footwear", "accessories", "jewelry", "hairstyle", "makeup",
                  "styling_tips", "estimated_budget", "confidence_score"]:
            assert k in rec, f"Missing key in recommendation: {k}"
        # Image — acceptable to be null but if present must be data URL
        if data.get("image_data"):
            assert data["image_data"].startswith("data:image/"), "image_data should be data URL"
        TestStylist.outfit_id = data["id"]

    def test_history_includes_outfit(self, session, admin_auth):
        assert TestStylist.outfit_id, "Skipping: no outfit created"
        r = session.get(f"{BASE_URL}/api/stylist/history", headers=admin_auth)
        assert r.status_code == 200
        items = r.json()
        assert any(i["id"] == TestStylist.outfit_id for i in items)

    def test_save_outfit(self, session, admin_auth):
        assert TestStylist.outfit_id
        r = session.post(
            f"{BASE_URL}/api/stylist/outfit/{TestStylist.outfit_id}/save",
            headers=admin_auth,
        )
        assert r.status_code == 200
        assert r.json()["saved"] is True

        r2 = session.get(f"{BASE_URL}/api/stylist/saved", headers=admin_auth)
        assert r2.status_code == 200
        items = r2.json()
        assert any(i["id"] == TestStylist.outfit_id for i in items)

    # --- Image generation (new) ---
    def test_recommend_returns_image_or_error_field(self, session, admin_auth):
        """Recommend MUST include image_data + image_error fields (one may be null)."""
        payload = {
            "gender": "female", "age": 28, "body_type": "Athletic",
            "skin_tone": "Medium", "occasion": "Office", "weather": "Summer",
            "budget": "₹5,000 – ₹10,000", "favorite_colors": ["Lavender", "Ivory"],
            "preferred_style": "Minimalist", "generate_image": True,
        }
        r = session.post(
            f"{BASE_URL}/api/stylist/recommend",
            json=payload, headers=admin_auth, timeout=180,
        )
        assert r.status_code == 200, r.text
        data = r.json()
        # Both fields must exist (even if image_data is None when image_error set)
        assert "image_data" in data, "Response missing image_data field"
        assert "image_error" in data, "Response missing image_error field"
        # Mutually exclusive: success => image_data set, error => image_data null
        if data["image_data"]:
            assert data["image_data"].startswith("data:image/"), "image_data must be a data URL"
            assert len(data["image_data"]) > 10000, f"image_data too short: {len(data['image_data'])}"
            assert data["image_error"] is None
            TestStylist.outfit_with_image_id = data["id"]
        else:
            # acceptable fallback: image gen failed but recommendation still returned
            assert data["image_error"], "If image_data is null, image_error must be set"

    def test_regenerate_image_endpoint(self, session, admin_auth):
        """Regenerate-image endpoint should return updated outfit with new image_data."""
        outfit_id = getattr(TestStylist, "outfit_with_image_id", None) or TestStylist.outfit_id
        assert outfit_id, "No outfit_id available for regenerate test"
        r = session.post(
            f"{BASE_URL}/api/stylist/outfit/{outfit_id}/regenerate-image",
            headers=admin_auth, timeout=180,
        )
        # 200 on success, 502 if image gen fails after retries
        assert r.status_code in (200, 502), r.text
        if r.status_code == 200:
            data = r.json()
            assert data.get("image_data"), "regenerate must set image_data on success"
            assert data["image_data"].startswith("data:image/")
            assert data.get("image_error") is None
            assert data.get("id") == outfit_id

    def test_regenerate_image_invalid_id(self, session, admin_auth):
        """Regenerate with a non-existent (but valid ObjectId) returns 404."""
        fake_id = "507f1f77bcf86cd799439011"
        r = session.post(
            f"{BASE_URL}/api/stylist/outfit/{fake_id}/regenerate-image",
            headers=admin_auth,
        )
        assert r.status_code == 404, r.text

    def test_regenerate_image_requires_auth(self, session):
        outfit_id = getattr(TestStylist, "outfit_with_image_id", None) or TestStylist.outfit_id or "507f1f77bcf86cd799439011"
        r = requests.post(f"{BASE_URL}/api/stylist/outfit/{outfit_id}/regenerate-image")
        assert r.status_code == 401


# ---------- Wardrobe ----------
class TestWardrobe:
    item_id = None

    def test_add_item(self, session, admin_auth):
        payload = {
            "name": "TEST_White Tee",
            "category": "top",
            "color": "White",
            "image_data": SMALL_PNG,
            "notes": "Soft cotton",
        }
        r = session.post(f"{BASE_URL}/api/wardrobe", json=payload, headers=admin_auth)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == "TEST_White Tee"
        assert data["category"] == "top"
        assert data["favorite"] is False
        assert "id" in data
        TestWardrobe.item_id = data["id"]

    def test_list_items(self, session, admin_auth):
        r = session.get(f"{BASE_URL}/api/wardrobe", headers=admin_auth)
        assert r.status_code == 200
        items = r.json()
        assert any(i["id"] == TestWardrobe.item_id for i in items)

    def test_toggle_favorite(self, session, admin_auth):
        assert TestWardrobe.item_id
        r = session.patch(
            f"{BASE_URL}/api/wardrobe/{TestWardrobe.item_id}/favorite",
            headers=admin_auth,
        )
        assert r.status_code == 200
        assert r.json()["favorite"] is True


# ---------- Chat ----------
class TestChat:
    def test_chat_message(self, session, admin_auth):
        r = session.post(
            f"{BASE_URL}/api/chat",
            json={"message": "What should I wear to a sunset wedding in Goa?"},
            headers=admin_auth, timeout=60,
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert "reply" in data
        assert isinstance(data["reply"], str) and len(data["reply"]) > 10
        assert "session_id" in data

    def test_chat_history(self, session, admin_auth):
        r = session.get(f"{BASE_URL}/api/chat/history", headers=admin_auth)
        assert r.status_code == 200
        data = r.json()
        assert "messages" in data
        assert len(data["messages"]) >= 2  # at least one user + one assistant


# ---------- Protected routes (no auth) ----------
class TestProtected:
    @pytest.mark.parametrize("method,path,body", [
        ("PUT", "/api/users/me", {"name": "x"}),
        ("POST", "/api/stylist/recommend", {"gender": "x", "body_type": "x", "skin_tone": "x", "occasion": "x", "weather": "x", "budget": "x", "preferred_style": "x"}),
        ("POST", "/api/stylist/outfit/507f1f77bcf86cd799439011/regenerate-image", None),
        ("GET", "/api/stylist/history", None),
        ("GET", "/api/stylist/saved", None),
        ("POST", "/api/wardrobe", {"name": "x", "category": "top", "color": "x", "image_data": "x"}),
        ("GET", "/api/wardrobe", None),
        ("POST", "/api/chat", {"message": "hi"}),
        ("GET", "/api/chat/history", None),
    ])
    def test_endpoint_requires_auth(self, method, path, body):
        # Use bare requests to avoid leftover headers
        r = requests.request(method, f"{BASE_URL}{path}", json=body)
        assert r.status_code == 401, f"{method} {path} should require auth, got {r.status_code}"
