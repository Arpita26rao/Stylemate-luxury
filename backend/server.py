"""StyleMate FastAPI backend.

Routes are organized as inline groups under a single /api router.
"""
from dotenv import load_dotenv
from pathlib import Path
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import logging
from datetime import datetime, timezone, timedelta
from typing import List, Optional

from fastapi import FastAPI, APIRouter, Depends, HTTPException, Request, UploadFile, File, Form
from fastapi.responses import JSONResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field
from bson import ObjectId
import base64

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    generate_reset_token,
    serialize_user,
    get_current_user,
)
from ai_service import (
    generate_outfit_recommendation,
    generate_outfit_image,
    stylist_chat,
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

# ---------- Mongo ----------
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

# ---------- App ----------
app = FastAPI(title="StyleMate API")
app.state.db = db
api = APIRouter(prefix="/api")


# ====================================================================
# Pydantic models
# ====================================================================
class RegisterIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)
    name: str = Field(min_length=1)


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class ForgotPasswordIn(BaseModel):
    email: EmailStr


class ResetPasswordIn(BaseModel):
    token: str
    password: str = Field(min_length=6)


class ProfileIn(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    height_cm: Optional[float] = None
    weight_kg: Optional[float] = None
    skin_tone: Optional[str] = None
    body_type: Optional[str] = None
    preferred_style: Optional[str] = None
    favorite_colors: Optional[List[str]] = None
    budget: Optional[str] = None
    onboarding_complete: Optional[bool] = None


class StylistRequest(BaseModel):
    gender: str
    age: Optional[int] = None
    body_type: str
    skin_tone: str
    occasion: str
    weather: str
    budget: str
    favorite_colors: List[str] = []
    preferred_style: str
    generate_image: bool = True


class ChatIn(BaseModel):
    message: str
    session_id: Optional[str] = None


class WardrobeItemIn(BaseModel):
    name: str
    category: str  # top / bottom / footwear / accessory / outerwear / dress
    color: str
    image_data: str  # base64 data URL
    notes: Optional[str] = None


# ====================================================================
# AUTH ROUTES
# ====================================================================
@api.post("/auth/register")
async def register(payload: RegisterIn):
    email = payload.email.lower().strip()
    existing = await db.users.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=400, detail="An account with that email already exists")
    doc = {
        "email": email,
        "name": payload.name.strip(),
        "password_hash": hash_password(payload.password),
        "role": "user",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "profile": {},
        "onboarding_complete": False,
    }
    result = await db.users.insert_one(doc)
    doc["_id"] = result.inserted_id
    user = serialize_user(doc)
    token = create_access_token(user["id"], email)
    return {"token": token, "user": user}


@api.post("/auth/login")
async def login(payload: LoginIn):
    email = payload.email.lower().strip()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    serialized = serialize_user(user)
    token = create_access_token(serialized["id"], email)
    return {"token": token, "user": serialized}


@api.get("/auth/me")
async def me(current_user: dict = Depends(get_current_user)):
    return current_user


@api.post("/auth/forgot-password")
async def forgot_password(payload: ForgotPasswordIn):
    email = payload.email.lower().strip()
    user = await db.users.find_one({"email": email})
    # Always return success to avoid email enumeration; only create token if user exists.
    if user:
        token = generate_reset_token()
        await db.password_reset_tokens.insert_one({
            "token": token,
            "user_id": str(user["_id"]),
            "expires_at": datetime.now(timezone.utc) + timedelta(hours=1),
            "used": False,
            "created_at": datetime.now(timezone.utc),
        })
        # MOCKED email — return the reset token to the response for dev convenience
        logger.info(f"[FORGOT-PASSWORD] reset link for {email}: /reset-password?token={token}")
        return {"message": "If that email exists, a reset link has been sent.", "_dev_token": token}
    return {"message": "If that email exists, a reset link has been sent."}


@api.post("/auth/reset-password")
async def reset_password(payload: ResetPasswordIn):
    record = await db.password_reset_tokens.find_one({"token": payload.token, "used": False})
    if not record:
        raise HTTPException(status_code=400, detail="Invalid or already-used reset token")
    expires_at = record["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < datetime.now(timezone.utc):
        raise HTTPException(status_code=400, detail="Reset token has expired")
    await db.users.update_one(
        {"_id": ObjectId(record["user_id"])},
        {"$set": {"password_hash": hash_password(payload.password)}},
    )
    await db.password_reset_tokens.update_one({"_id": record["_id"]}, {"$set": {"used": True}})
    return {"message": "Password updated successfully"}


# ====================================================================
# PROFILE ROUTES
# ====================================================================
@api.put("/users/me")
async def update_profile(payload: ProfileIn, current_user: dict = Depends(get_current_user)):
    update = {k: v for k, v in payload.model_dump().items() if v is not None}
    flat_profile = {}
    if "name" in update:
        await db.users.update_one({"_id": ObjectId(current_user["id"])}, {"$set": {"name": update.pop("name")}})
    if "onboarding_complete" in update:
        await db.users.update_one(
            {"_id": ObjectId(current_user["id"])},
            {"$set": {"onboarding_complete": update.pop("onboarding_complete")}},
        )
    for k, v in update.items():
        flat_profile[f"profile.{k}"] = v
    if flat_profile:
        await db.users.update_one({"_id": ObjectId(current_user["id"])}, {"$set": flat_profile})
    user = await db.users.find_one({"_id": ObjectId(current_user["id"])})
    return serialize_user(user)


# ====================================================================
# STYLIST ROUTES
# ====================================================================
@api.post("/stylist/recommend")
async def stylist_recommend(payload: StylistRequest, current_user: dict = Depends(get_current_user)):
    try:
        profile = payload.model_dump()
        profile["user_id"] = current_user["id"]
        recommendation = await generate_outfit_recommendation(profile)
    except Exception as e:
        logger.exception("Stylist recommend failed")
        err = str(e).lower()
        if "budget" in err and "exceed" in err:
            raise HTTPException(
                status_code=503,
                detail="The atelier is at capacity right now. Please try again in a moment, or top up your AI credits if you're the owner.",
            )
        raise HTTPException(status_code=500, detail=f"AI stylist error: {str(e)}")

    image_data_url = None
    image_error = None
    if payload.generate_image and recommendation.get("image_prompt"):
        try:
            image_data_url = await generate_outfit_image(
                recommendation["image_prompt"], session_id=f"img-{current_user['id']}"
            )
        except Exception as e:
            logger.exception("Image generation failed")
            image_error = str(e)
            image_data_url = None

    doc = {
        "user_id": current_user["id"],
        "request": payload.model_dump(),
        "recommendation": recommendation,
        "image_data": image_data_url,
        "image_error": image_error,
        "saved": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    result = await db.outfits.insert_one(doc)
    doc["id"] = str(result.inserted_id)
    doc.pop("_id", None)
    return doc


@api.post("/stylist/outfit/{outfit_id}/regenerate-image")
async def regenerate_image(outfit_id: str, current_user: dict = Depends(get_current_user)):
    """Retry image generation for an existing outfit (e.g., after a transient failure)."""
    outfit = await db.outfits.find_one({"_id": ObjectId(outfit_id), "user_id": current_user["id"]})
    if not outfit:
        raise HTTPException(status_code=404, detail="Outfit not found")
    image_prompt = (outfit.get("recommendation") or {}).get("image_prompt")
    if not image_prompt:
        raise HTTPException(status_code=400, detail="This outfit has no image prompt to regenerate from")
    try:
        image_data_url = await generate_outfit_image(
            image_prompt, session_id=f"img-retry-{current_user['id']}-{outfit_id}"
        )
    except Exception as e:
        logger.exception("Image regeneration failed")
        raise HTTPException(status_code=502, detail=f"Image generation failed: {str(e)}")
    await db.outfits.update_one(
        {"_id": ObjectId(outfit_id)},
        {"$set": {"image_data": image_data_url, "image_error": None}},
    )
    outfit["image_data"] = image_data_url
    outfit["image_error"] = None
    outfit["id"] = str(outfit.pop("_id"))
    return outfit


@api.get("/stylist/history")
async def stylist_history(current_user: dict = Depends(get_current_user)):
    cursor = db.outfits.find({"user_id": current_user["id"]}).sort("created_at", -1).limit(50)
    items = []
    async for doc in cursor:
        doc["id"] = str(doc.pop("_id"))
        items.append(doc)
    return items


@api.get("/stylist/saved")
async def stylist_saved(current_user: dict = Depends(get_current_user)):
    cursor = db.outfits.find({"user_id": current_user["id"], "saved": True}).sort("created_at", -1).limit(100)
    items = []
    async for doc in cursor:
        doc["id"] = str(doc.pop("_id"))
        items.append(doc)
    return items


@api.post("/stylist/outfit/{outfit_id}/save")
async def toggle_save(outfit_id: str, current_user: dict = Depends(get_current_user)):
    doc = await db.outfits.find_one({"_id": ObjectId(outfit_id), "user_id": current_user["id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="Outfit not found")
    new_state = not doc.get("saved", False)
    await db.outfits.update_one({"_id": ObjectId(outfit_id)}, {"$set": {"saved": new_state}})
    return {"saved": new_state}


@api.delete("/stylist/outfit/{outfit_id}")
async def delete_outfit(outfit_id: str, current_user: dict = Depends(get_current_user)):
    res = await db.outfits.delete_one({"_id": ObjectId(outfit_id), "user_id": current_user["id"]})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Outfit not found")
    return {"deleted": True}


# ====================================================================
# WARDROBE ROUTES
# ====================================================================
@api.post("/wardrobe")
async def add_wardrobe_item(payload: WardrobeItemIn, current_user: dict = Depends(get_current_user)):
    doc = {
        "user_id": current_user["id"],
        "name": payload.name,
        "category": payload.category,
        "color": payload.color,
        "image_data": payload.image_data,
        "notes": payload.notes,
        "favorite": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    result = await db.wardrobe.insert_one(doc)
    doc["id"] = str(result.inserted_id)
    doc.pop("_id", None)
    return doc


@api.get("/wardrobe")
async def list_wardrobe(current_user: dict = Depends(get_current_user)):
    cursor = db.wardrobe.find({"user_id": current_user["id"]}).sort("created_at", -1).limit(200)
    items = []
    async for doc in cursor:
        doc["id"] = str(doc.pop("_id"))
        items.append(doc)
    return items


@api.patch("/wardrobe/{item_id}/favorite")
async def toggle_wardrobe_favorite(item_id: str, current_user: dict = Depends(get_current_user)):
    doc = await db.wardrobe.find_one({"_id": ObjectId(item_id), "user_id": current_user["id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="Item not found")
    new_state = not doc.get("favorite", False)
    await db.wardrobe.update_one({"_id": ObjectId(item_id)}, {"$set": {"favorite": new_state}})
    return {"favorite": new_state}


@api.delete("/wardrobe/{item_id}")
async def delete_wardrobe_item(item_id: str, current_user: dict = Depends(get_current_user)):
    res = await db.wardrobe.delete_one({"_id": ObjectId(item_id), "user_id": current_user["id"]})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"deleted": True}


# ====================================================================
# CHATBOT ROUTES
# ====================================================================
@api.post("/chat")
async def chat_message(payload: ChatIn, current_user: dict = Depends(get_current_user)):
    session_id = payload.session_id or f"chat-{current_user['id']}"
    # Load recent history
    history_doc = await db.chats.find_one({"session_id": session_id, "user_id": current_user["id"]})
    history = history_doc["messages"] if history_doc else []

    try:
        reply = await stylist_chat(session_id, history, payload.message)
    except Exception as e:
        logger.exception("Chat failed")
        raise HTTPException(status_code=500, detail=f"Chat error: {str(e)}")

    history.append({"role": "user", "content": payload.message, "at": datetime.now(timezone.utc).isoformat()})
    history.append({"role": "assistant", "content": reply, "at": datetime.now(timezone.utc).isoformat()})

    await db.chats.update_one(
        {"session_id": session_id, "user_id": current_user["id"]},
        {"$set": {"messages": history, "updated_at": datetime.now(timezone.utc).isoformat()}},
        upsert=True,
    )
    return {"reply": reply, "session_id": session_id}


@api.get("/chat/history")
async def chat_history(current_user: dict = Depends(get_current_user)):
    session_id = f"chat-{current_user['id']}"
    doc = await db.chats.find_one({"session_id": session_id, "user_id": current_user["id"]})
    return {"session_id": session_id, "messages": doc["messages"] if doc else []}


# ====================================================================
# Health / root
# ====================================================================
@api.get("/")
async def root():
    return {"app": "StyleMate", "status": "ok"}


# ====================================================================
# Startup: seed admin, create indexes
# ====================================================================
@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.password_reset_tokens.create_index("expires_at", expireAfterSeconds=0)
    await db.outfits.create_index([("user_id", 1), ("created_at", -1)])
    await db.wardrobe.create_index([("user_id", 1), ("created_at", -1)])
    await db.chats.create_index([("user_id", 1), ("session_id", 1)])

    admin_email = os.environ.get("ADMIN_EMAIL", "admin@stylemate.ai")
    admin_password = os.environ.get("ADMIN_PASSWORD", "admin123")
    existing = await db.users.find_one({"email": admin_email})
    if not existing:
        await db.users.insert_one({
            "email": admin_email,
            "name": "Admin",
            "password_hash": hash_password(admin_password),
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "profile": {},
            "onboarding_complete": True,
        })
        logger.info(f"Seeded admin: {admin_email}")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}}
        )
        logger.info(f"Admin password updated: {admin_email}")


@app.on_event("shutdown")
async def shutdown():
    client.close()


# Include router
app.include_router(api)

# CORS — read from CORS_ORIGINS env var
cors_origins = os.environ.get("CORS_ORIGINS", "*")
if cors_origins == "*":
    allow_origins = ["*"]
else:
    allow_origins = [o.strip() for o in cors_origins.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
