# ATHLEVA — Complete AI-Powered Sports Ecosystem

**Tagline:** *Discover. Compete. Learn. Achieve.*

ATHLEVA is a full-stack sports technology platform connecting **Students**, **Coaches**, **Event Organisers**, and **Administrators**.

## Features Included
- **Animated SVG Splash Screen** (`client/index.html`) — Pure HTML/CSS/JS intro with `sessionStorage`, `prefers-reduced-motion`, and Skip button.
- **Role-Based Authentication & Real OTP** — Student, Coach, Organiser, and Admin portals with JWT, bcryptjs, and Email/SMS OTP verification.
- **Sports Catalogue** — Outdoor, Indoor, and E-Sports with search & filters.
- **Event Management & Animated Winner Podium** — Organisers publish events, manage registrations, export CSVs, and publish locked, audit-logged Gold/Silver/Bronze results.
- **Sport-Specific Verified Leaderboards** — Backend-enforced coach scoping (a Cricket coach can only access Cricket athletes) + privacy-safe contact requests with Minor Guardian Consent.
- **Government Sports Scheme Finder & Eligibility Checker** — Verified official MYAS / SAI / Khelo India / Tamil Nadu SDAT schemes + TNEA College Counselling Code lookup.
- **Interactive Indoor Practice Centre** — Playable **Chess vs. AI** (`chess.js`) and physics-based **Carrom** (HTML5 Canvas).
- **One-Click PDF Sports Resume Builder** — Downloadable ATHLEVA-branded PDF via `jsPDF`.
- **AI Sports Assistant & Geospatial Nearby Events** — Powered by Gemini API and MongoDB `2dsphere` queries.

## Quick Local Setup

### 1. Backend (`server/`)
```bash
cd server
cp .env.example .env
# Add your MONGODB_URI in .env
npm install
npm run seed   # Seeds initial sports, verified schemes, and sample TNEA colleges
npm run dev
```

### 2. Frontend (`client/`)
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

## One-Click Cloud Deployment
- **Database:** MongoDB Atlas (Free M0 Tier)
- **Backend API:** Render (`render.yaml` included)
- **Frontend Web App:** Vercel (`client/vercel.json` included)
