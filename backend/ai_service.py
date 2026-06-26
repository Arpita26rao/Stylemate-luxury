"""AI service: outfit recommendation + chatbot + image generation."""
import os
import json
import base64
import logging
from emergentintegrations.llm.chat import LlmChat, UserMessage

logger = logging.getLogger(__name__)

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY", "")
TEXT_MODEL = "gemini-3-flash-preview"
IMAGE_MODEL = "gemini-3.1-flash-image-preview"

STYLIST_SYSTEM = """You are StyleMate — a luxury AI fashion stylist trained on editorial fashion, runway shows, and personal styling. You give thoughtful, considered outfit recommendations like a high-end personal stylist.

You will receive structured input about a person (gender, age, body type, skin tone, occasion, weather, budget, favorite colors, preferred style).

You MUST respond with a SINGLE valid JSON object (no markdown fences, no commentary). The JSON must have EXACTLY these keys:

{
  "outfit_name": "short evocative name (e.g., 'Soft Power Suit')",
  "description": "2-sentence overall vision",
  "primary_colors": ["color 1", "color 2", "color 3"],
  "top": "specific top piece description",
  "bottom": "specific bottom piece description",
  "footwear": "specific shoes",
  "accessories": ["accessory 1", "accessory 2", "accessory 3"],
  "jewelry": "watch/jewelry recommendation",
  "hairstyle": "suggested hairstyle",
  "makeup": "suggested makeup (or 'N/A' if not applicable)",
  "styling_tips": ["tip 1", "tip 2", "tip 3"],
  "estimated_budget": "INR amount range like '₹3,500 – ₹7,000'",
  "confidence_score": 92,
  "image_prompt": "Detailed photorealistic prompt for a luxury fashion photographer. Include the model's silhouette (matching body type), every garment with color, the footwear, the lighting, the background, and the camera style. End with: 'editorial photoshoot, 85mm lens, soft natural light, magazine quality, photorealistic, hyper detailed.'"
}

Confidence score is an integer 70-99 reflecting fit-to-request. Keep all strings concise and editorial. No emojis."""


CHAT_SYSTEM = """You are StyleMate — a warm, knowledgeable luxury AI fashion stylist. Give concise, considered, editorial-quality fashion advice. 2-4 short paragraphs max. Speak like a trusted personal stylist: confident, specific, never generic. Use occasional fashion vocabulary (silhouette, palette, drape, tailoring) but stay accessible. No emojis. Always give an actionable suggestion."""


async def generate_outfit_recommendation(profile: dict) -> dict:
    """Generate a structured outfit JSON from a stylist profile."""
    user_prompt = f"""Generate a single outfit recommendation for this person:

Gender: {profile.get('gender', 'unspecified')}
Age: {profile.get('age', 'unspecified')}
Body Type: {profile.get('body_type', 'unspecified')}
Skin Tone: {profile.get('skin_tone', 'unspecified')}
Occasion: {profile.get('occasion', 'unspecified')}
Weather/Season: {profile.get('weather', 'unspecified')}
Budget: {profile.get('budget', 'unspecified')}
Favorite Colors: {', '.join(profile.get('favorite_colors', [])) or 'open'}
Preferred Style: {profile.get('preferred_style', 'unspecified')}

Return ONLY the JSON object specified in the system message."""

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f"stylist-{profile.get('user_id', 'anon')}",
        system_message=STYLIST_SYSTEM,
    ).with_model("gemini", TEXT_MODEL)

    response = await chat.send_message(UserMessage(text=user_prompt))
    raw = response.strip() if isinstance(response, str) else str(response)

    # Strip possible markdown code fences
    if raw.startswith("```"):
        raw = raw.strip("`")
        if raw.startswith("json"):
            raw = raw[4:]
        raw = raw.strip()
    # Find first { and last }
    start = raw.find("{")
    end = raw.rfind("}")
    if start != -1 and end != -1:
        raw = raw[start : end + 1]

    try:
        data = json.loads(raw)
    except json.JSONDecodeError as e:
        logger.error(f"Failed to parse stylist JSON: {e} | raw: {raw[:300]}")
        raise ValueError("Stylist did not return valid JSON")
    return data


async def generate_outfit_image(image_prompt: str, session_id: str = "stylist-img", retries: int = 2) -> str:
    """Generate a fashion image and return as base64 data URL. Retries on transient failures."""
    last_err = None
    for attempt in range(retries + 1):
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"{session_id}-{attempt}",
                system_message="You are a luxury fashion photographer.",
            ).with_model("gemini", IMAGE_MODEL).with_params(modalities=["image", "text"])

            msg = UserMessage(text=image_prompt)
            _text, images = await chat.send_message_multimodal_response(msg)
            if not images:
                raise ValueError("No image returned by model")
            img = images[0]
            data_url = f"data:{img['mime_type']};base64,{img['data']}"
            logger.info(f"Image generated successfully on attempt {attempt + 1} (size={len(img['data'])} chars)")
            return data_url
        except Exception as e:
            last_err = e
            logger.warning(f"Image gen attempt {attempt + 1} failed: {e}")
    raise RuntimeError(f"Image generation failed after {retries + 1} attempts: {last_err}")


async def stylist_chat(session_id: str, history: list, user_message: str) -> str:
    """Single-turn chat response. Pass prior history as context in system message."""
    history_text = ""
    if history:
        recent = history[-6:]
        history_text = "\n\nRecent conversation:\n" + "\n".join(
            f"{'User' if m['role'] == 'user' else 'StyleMate'}: {m['content']}" for m in recent
        )

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=session_id,
        system_message=CHAT_SYSTEM + history_text,
    ).with_model("gemini", TEXT_MODEL)

    response = await chat.send_message(UserMessage(text=user_message))
    return response if isinstance(response, str) else str(response)
