# StyleMate — PRD

## Architecture
- Frontend: React 19 + Tailwind + Shadcn + Sonner + lucide-react (Poppins + Inter)
- Backend: FastAPI + Motor (MongoDB)
- **Auth: NONE** — anonymous per-device session via `X-Session-Id` header (UUID in `localStorage.stylemate_session`)
- AI: Emergent LLM key → gemini-3-flash-preview (text) + gemini-3.1-flash-image-preview (image)
- Wardrobe images: base64 in Mongo

## Routes (current)
- `/` — Landing
- `/stylist` — AI Stylist form + outfit result
- `/wardrobe` — Wardrobe upload + manage
- `/chat` — Stylist chatbot
- `/saved` — Saved outfits
- `*` — catch-all → redirect to `/`

## Removed in this iteration
- All authentication (login, register, forgot/reset password, JWT, admin)
- User profile + onboarding
- Dashboard
- Protected routes / AuthContext
- Backend `/api/auth/*` and `/api/users/me` endpoints
- Deleted files: Login.jsx, Register.jsx, ForgotPassword.jsx, ResetPassword.jsx, Onboarding.jsx, Dashboard.jsx, Profile.jsx, AuthContext.jsx, ProtectedRoute.jsx, backend/auth.py

## How session works (no-auth design)
- On first page load, `crypto.randomUUID()` generates a session id, stored in `localStorage.stylemate_session`
- Axios interceptor sends `X-Session-Id` header on every API request
- Backend `get_session_id` dependency reads the header (8–128 char check) and uses it as `user_id` for all DB writes
- Saved outfits + wardrobe + chat persist per-device; clearing localStorage starts a fresh session

## Visual Design (unchanged)
- Friendly modern Indian e-comm aesthetic (Myntra/Ajio/Nykaa inspired)
- Palette: white + lavender #F3E8FF + soft purple + pastel pink, brand gradient #A855F7 → #EC4899
- Fonts: Poppins (display) + Inter (body)
- Hero: "Find Your Perfect Outfit with AI" + 9 emoji quick chips going directly to /stylist
- All landing sections retained (Hero, Features, How it Works, Reviews, FAQ, CTA, Footer)

## Testing (iteration 4 — auth removal)
- Backend: 19/19 pytest passed (health, removed-auth 404s, session header validation, per-session isolation, wardrobe CRUD, stylist AI)
- Frontend: 100% pass — all CTAs go directly to /stylist, deleted pages redirect to /, app-navbar has only 4 items, session UUID persists across reload

## Production
- Deployed to https://stylemate-luxury.emergent.host (user manages re-deploys)
- Preview env at https://stylemate-luxury.preview.emergentagent.com

## Notes / Defer-list
- Google Maps "Local Market" (needs API key)
- OpenWeather auto-fill (needs API key)
- Real shopping integrations beyond Myntra
- Admin panel removed by request
- No rate-limit on X-Session-Id — anyone with a known UUID can read that session's data. Acceptable for current MVP (intentional no-auth design); can add per-IP rate limit if abuse appears.
