# StyleMate — PRD

## Architecture
- Frontend: React 19 + Tailwind + Shadcn + Sonner + lucide-react (Poppins + Inter fonts)
- Backend: FastAPI + Motor (MongoDB) — platform standard
- Auth: JWT (HS256, 7d) + bcrypt, localStorage + Authorization Bearer
- AI: Emergent LLM key → gemini-3-flash-preview (text) + gemini-3.1-flash-image-preview (image)
- Wardrobe images: base64 in Mongo (MVP scale)

## Visual Design (current, Feb 2026)
- **Aesthetic:** Friendly modern Indian e-comm (Myntra / Ajio / Nykaa inspired)
- **Palette:** White + lavender #F3E8FF + soft purple #E9D5FF + pastel pink #FCE7F3
- **Brand gradient:** #A855F7 → #EC4899 (purple → pink) used on CTAs and active states
- **Fonts:** Poppins (display/headings) + Inter (body)
- **Components:** rounded-full buttons, rounded-2xl/3xl cards, soft purple shadows, emoji-rich pills, colorful icon-headed sections
- **Animations:** card lift on hover, float for floating cards, fadeUp on scroll

## Implemented Features
### Landing (/)
- Hero: exact heading "Find Your Perfect Outfit with AI", subtitle as specified
- Large gradient "Generate Outfit" CTA + secondary "How it works"
- 9 emoji quick chips (Date ❤️, Office 💼, Wedding 👰, Party 🎉, College 🎓, Travel ✈️, Festival 🪔, Gym 💪, Casual 👕)
- Floating "Outfit Ready" + "AI Stylist" cards, social proof avatars + 5 stars
- 6 feature cards (Occasion, Weather, Body type, Skin tone, Budget, Wardrobe) with colored icon boxes + emojis
- 3-step How it Works with connecting line
- 3 review cards from Indian users (Bengaluru, Mumbai, Pune)
- 6-question FAQ accordion
- Big gradient CTA
- Friendly footer "Made with 💜 in India"

### Auth
- Login, Register, Forgot Password (mocked email → _dev_token), Reset Password
- All with purple/pink theme, rounded-2xl cards, lucide icons in inputs
- 3-step Onboarding after register

### App pages
- **Dashboard:** "Hi {name} 👋", gradient action cards, profile completion, 4 stat cards, saved outfits, recent generations grid
- **Stylist:** 8 colorful icon-headed sections (Gender, Occasion, Weather, Body type, Skin tone, Budget, Style, Colours) with emoji selection cards, sticky submit bar
- **Outfit Card:** Large image + occasion badge + confidence badge, all required fields (top, bottom, shoes, jewelry, hair, makeup, accessories, budget) with emoji labels, styling tips card, **Save** + **Buy Similar** (opens Myntra search) + Share + Delete + Regenerate-image
- **Wardrobe:** Image upload, 6 category cards with emojis, 8 filter pills (incl. favorites), grid with hover actions
- **Chat:** Gemini-powered chatbot with 5 emoji quick prompts, typing indicator
- **Profile:** Editable text fields + colorful selection cards for all profile attributes
- **AppNavbar:** Pill nav with gradient active state, mobile menu

## Testing (iteration 3 — frontend redesign)
- Backend: untouched, 30/30 still valid from iteration 2
- Frontend: ~97% pass. All flows working end-to-end. Fixed: budget pill testid collision (regex preserved digits).

## Deployment
- Passed deployment_agent health check (CORS via CORS_ORIGINS env, query limits, no hardcoded secrets, supervisor config OK)

## Defer-list (next iterations)
- Google Maps "Local Market" (needs API key)
- OpenWeather auto-fill (needs API key)
- Real shopping integrations beyond Myntra (Ajio/Amazon/Flipkart/Meesho)
- Admin panel
- Emergent Google Auth
- Object storage migration for outfit images
- Real email delivery
- Dark mode
