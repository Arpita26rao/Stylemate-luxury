# StyleMate — Product Requirements Document

## Original Problem Statement
Create a modern full-stack AI Fashion Assistant called StyleMate.
- Landing page (Navbar, Hero, Features, How it Works, Testimonials, FAQ, CTA, Footer)
- Auth: Sign Up, Login, Forgot Password, JWT, Protected Routes, MongoDB
- User Profile (age, gender, height, weight, skin tone, body type, style, colors, budget)
- AI Stylist with structured form + outfit recommendations + realistic image generation
- Outfit Result: name, colors, accessories, footwear, hair, makeup, jewelry, budget, tips, confidence, save, share
- My Wardrobe with uploads, favorites, categories
- AI Chatbot for fashion Q&A
- Dashboard (saved outfits, wardrobe, history, completion)
- Luxury UI (lavender / white / soft purple / pastel), responsive, animated

## Architecture
- **Frontend:** React 19 + Tailwind + Shadcn UI + Sonner + lucide-react (Playfair Display × Outfit fonts)
- **Backend:** FastAPI + Motor (MongoDB) — platform standard replacing Node/Express
- **Auth:** JWT (HS256, 7-day access token) + bcrypt, stored in `localStorage` and sent as `Authorization: Bearer`
- **AI:** Emergent LLM key → `gemini-3-flash-preview` (text) + `gemini-3.1-flash-image-preview` (images) via emergentintegrations
- **Image storage:** Base64 data URLs stored in MongoDB (simple MVP scale)

## What's Been Implemented (Feb 2026)
### Landing
- Glassmorphic Navbar (user-aware: shows "Open Atelier" or "Get Early Access")
- Editorial Hero with stats, press strip
- Bento Features (AI Styling, Try-On, Closet Intel, Personal Taste)
- Staggered How It Works with sticky image
- B&W testimonial carousel
- FAQ accordion (6 questions) + dark CTA section with hero image
- Footer with newsletter

### Auth & Profile
- /register → /onboarding (3-step quiz) → /dashboard
- /login, /forgot-password (mocked email — returns `_dev_token`), /reset-password
- Protected routes with loading state, JWT in localStorage + Authorization Bearer
- Admin seeded: admin@stylemate.ai / admin123
- /profile editor for name, age, gender, height, weight, body type, skin tone, style, colors, budget

### Core Features
- /dashboard: welcome, completion ring, quick actions, live stats (history/saved/wardrobe/colors), saved outfit list, recent history grid
- /stylist: form with 17 occasions, 5 weather seasons, 8 body types, 7 skin tones, 10 styles, 15 colors, 5 budget bands → generates outfit JSON + Nano Banana image (~20-40s)
- Outfit Card: name, description, top, bottom, footwear, jewelry, hair, makeup, accessories, budget, styling tips, confidence, save/share/delete
- /wardrobe: upload base64 images, name/category/color, favorite toggle, category + favorites filter
- /chat: Gemini-powered stylist chatbot with quick prompts, chat history per user
- Sonner toasts throughout

### Tested (iteration 1)
- Backend: 25/25 pytest tests passed (auth, profile, stylist with real Gemini + Nano Banana, wardrobe, chat, protected routes)
- Frontend: all critical flows passed (landing, register→onboarding, login, logout, protected route redirects, forgot/reset, AI stylist with image, wardrobe add+favorite+filter, chat, profile save)

## Prioritized Backlog
### P1 (next iterations)
- Google Maps local stores (occasion-aware nearby shops with ratings/distance)
- OpenWeather API (auto-fill weather field from user location)
- Online shopping affiliate links (Myntra/Ajio/Amazon/Flipkart/Meesho) — currently absent
- Emergent Google Auth one-click sign-in
- Object storage migration for wardrobe images (currently base64 in Mongo)
- Real email delivery for password reset (Resend)
- Dark mode toggle

### P2
- Admin panel (users, recommendations, blogs, categories, analytics)
- Editorial Journal / Blog
- Outfit collections / "looks" grouping
- Generate outfit combos from wardrobe-only items
- Social share images + referral

## Next Tasks
- Await user feedback / priority signal
- Add Google Maps, OpenWeather, shopping links as next sprint if requested
