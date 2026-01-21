# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Savify is an AI-powered financial companion platform designed for young adults and students. It features goal-oriented savings, automated savings (round-up purchases), expense tracking with AI insights, gamification/rewards, and expense splitting functionality (Savify Split).

**Live Site:** savify.ca

## Repository Structure

This is a monorepo with separate frontend and backend:

```
/savify
├── /frontend          # Next.js 15.5.4 App Router application
├── /backend           # Node.js/Express REST API with MongoDB
└── README.md          # Project documentation
```

The primary development focus is on the **frontend** directory.

## Frontend Development Commands

Navigate to `/frontend` directory for all frontend work:

```bash
cd frontend
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm start        # Start production server
```

## Frontend Architecture

### Tech Stack
- **Framework:** Next.js 15.5.4 with App Router (file-based routing)
- **UI Library:** React 18.3 with TypeScript 5.9.3
- **Styling:** Tailwind CSS 3.4.19 with custom brand theme
- **Animations:** Framer Motion 12.27.0 (installed but underutilized)
- **Icons:** Lucide React 0.554.0

### App Router Structure

The frontend uses Next.js App Router (`/app` directory):

- **`/app/page.tsx`** - Main landing page with hero, features, calculator, FAQ
- **`/app/layout.tsx`** - Root layout, metadata, Poppins font configuration
- **`/app/auth/login/page.tsx`** - Login page
- **`/app/auth/signup/page.tsx`** - Signup page
- **`/app/pricing/pricingPage.tsx`** - Pricing page (minimal implementation)

### Component Organization

**Reusable Components (`/components`):**
- `Navbar.tsx` - Top navigation with logo, auth links
- `HeroSection.tsx` - Hero section with CTA and animated phone mockup
- `Features.tsx` - Feature cards (Save/Split/Score)
- `Footer.tsx` - Footer with contact info and social links
- `/ui/` - UI primitives (button, toast, tooltip, sonner)

**Inline Components in `page.tsx`:**
- `FeatureSlideshow` - Auto-rotating feature showcase (3 slides, 5s intervals)
- `WhySavifyMarquee` - Infinite scrolling marquee text
- `SavingsCalculator` - Interactive financial calculator with SVG chart
- `FAQ` - Accordion-style FAQ section

### Styling System

All styling uses **Tailwind CSS** with a custom brand theme defined in `tailwind.config.js`:

**Brand Colors:**
- `brand.indigo` - #120052 (primary dark)
- `brand.blue` - #233b56
- `brand.cyan` - #4adeed (accent)
- `grayblue.1` - #515e90, `grayblue.2` - #6270a1
- `lightgray.1-3` - Neutral grays
- `pastel.orange` - #fab96d, `pastel.yellow` - #fefefa

**Custom Gradients:**
- `bg-brand-gradient` - Radial gradient (circle at 0% 0%, #857ba1, #082e49)

### Current Animation Approach

- CSS keyframes for marquee scrolling and float effects
- Tailwind transitions for hover states
- Framer Motion is installed but barely used
- Opportunity to leverage Framer Motion more extensively

### Static Assets

Located in `/public/images/`:
- Feature slideshow images: `Button1.png`, `Button2.png`, `Button3.png`
- `phone-mockup.png` - Hero section phone mockup
- `logo-savify-*.png` - Brand logos
- Social icons: `icon-instagram.png`, `icon-linkedin.png`, `icon-email.png`

## Backend Context (Reference Only)

The backend is a Node.js/Express REST API with:
- **Database:** MongoDB (Atlas planned)
- **Authentication:** JWT tokens, bcrypt password hashing
- **Main Entry:** `server.js`
- **Start Command:** `npm start` (runs on port 5000)

**API Endpoints:**
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/users` - Fetch all users
- `POST /api/email/subscribe` - Email subscription

Frontend auth forms are ready for backend integration but not currently connected.

## Key Development Notes

### Current Branch
Working on `frontend-design` branch (active development). Main branch is `main`.

### Recent Development Focus
- Component reorganization and refactoring
- Layout and spacing fixes
- Added calculator, slideshow, marquee, and feature cards
- FAQ section implementation

### Planned Frontend Enhancements
The project is being revamped to include **3D elements** using:
- Three.js (or React Three Fiber)
- GSAP (GreenSock Animation Platform)
- Other 3D frontend tools

**Integration Opportunities:**
- 3D phone model in hero section
- 3D animated backgrounds/particles
- Interactive 3D charts for calculator
- Animated feature cards with 3D transforms
- Canvas-based visual effects

### Configuration Files

- **`next.config.ts`** - Minimal Next.js configuration (ready for expansion)
- **`tsconfig.json`** - Strict TypeScript with `@/*` path alias
- **`tailwind.config.js`** - Extended theme with brand colors
- **`postcss.config.js`** - Tailwind + Autoprefixer
- **`eslint.config.mjs`** - Next.js core web vitals rules

### Fonts
Uses **Poppins** from Google Fonts (configured in `app/layout.tsx`)

## Deployment

**Platform:** Vercel with auto-deploy from GitHub
**Domain:** savify.ca (custom domain via Vercel DNS)

Push to `main` branch triggers automatic deployment.

## Contact & Resources

- **Email:** business@savify.com
- **LinkedIn:** https://www.linkedin.com/company/106143653/admin/dashboard/
- **Instagram:** @savify.official
