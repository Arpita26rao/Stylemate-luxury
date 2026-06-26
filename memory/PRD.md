# StyleMate — Product Requirements Document

## Original Problem Statement
Create a modern full-stack AI Fashion Assistant called StyleMate using React, Node.js, Express, and MongoDB. Use a luxury UI with white, lavender, soft purple, and pastel colors. The landing page should include: Navbar, Hero Section, Features, How it Works, Testimonials, Footer. Make it fully responsive.

## Architecture
- **Frontend:** React 19 + TailwindCSS + Shadcn UI + Sonner (toasts) + Framer Motion
- **Backend:** FastAPI + MongoDB (platform standard, replaced Node/Express)
- **Routing:** react-router-dom v7, single landing page at `/`
- **Design system:** Playfair Display (serif) + Outfit (sans), lavender/purple/cream luxury palette (#9D84B7, #7B5C9D, #FAF9FC, #1A1523)

## User Personas
- **The Quiet Connoisseur** — appreciates curated wardrobes, values restraint, dislikes algorithmic "shop more" UX.
- **The Time-Starved Professional** — wants morning-ready outfits without decision fatigue.
- **The Fashion Editor** — power user uploading wardrobe, judging AI suggestions.

## Core Requirements (Static)
1. Luxury, editorial landing page with sections: Navbar, Hero, Features, How it Works, Testimonials, Footer
2. Fully responsive (mobile-first)
3. White / lavender / soft purple / pastel color palette
4. AI Fashion Assistant brand positioning

## What's Been Implemented (Feb 2026)
- ✅ Glassmorphic fixed Navbar with mobile menu and scroll-state styling
- ✅ Editorial Hero with asymmetric layout, large serif H1, image overlap card, stat row, press strip
- ✅ Bento "Tetris" Features grid (4 capabilities: AI Styling, Virtual Try-On, Closet Intelligence, Personal Taste)
- ✅ Staggered "How it Works" with massive ghost numbers and sticky editorial image
- ✅ Testimonials carousel with prev/next, dot indicators, B&W portrait, Playfair italic quotes
- ✅ Dark luxury Footer with newsletter form (Sonner toast), 3 link columns, massive wordmark, socials
- ✅ Tasteful staggered fade-up animations, hover scale on imagery
- ✅ data-testid coverage on all interactive + key info elements

## Prioritized Backlog
### P0 (next iteration if user requests)
- Real AI fashion chat (Claude/Gemini via Emergent LLM key)
- User onboarding flow for "Tell us your story" step

### P1
- Virtual Try-On preview module (upload photo, render outfit)
- Closet upload + tagging (object storage integration)
- Members area / sign-in (JWT or Emergent Google Auth)

### P2
- Editorial Journal blog
- Daily outfit email digest
- Sharing/referral mechanics

## Next Tasks
- Await user feedback on initial design
- Wire AI chat or virtual try-on if requested
