# Visit Tuzla

A tourism guide web app for Tuzla, Bosnia and Herzegovina. Discover restaurants, cafes, hotels, and more — with an interactive map, real-time flight info, and multilingual support.

**Live app:** https://visit-tuzla-app.netlify.app/map

---

## What It Does

| Feature | Description |
|---|---|
| **Interactive Map** | Browse establishments by category, filter by price/rating, and get directions |
| **Airport Info** | Live arrivals & departures for Tuzla International Airport |
| **Get Around** | Currency converter, emergency numbers, and common tourist phrases with audio |
| **User Accounts** | Register, log in, leave reviews, rate places, and manage your profile |
| **Admin Dashboard** | Add and manage establishments, view ratings, and manage users |
| **Multilingual** | Full support for English, German, and Bosnian |
| **Dark Mode** | Toggle between light and dark themes |

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 14 (App Router) + TypeScript |
| **Styling** | Tailwind CSS + Radix UI + shadcn/ui |
| **Maps** | Leaflet + React Leaflet + Leaflet Routing Machine |
| **Database** | Supabase (PostgreSQL + Storage) |
| **Auth** | NextAuth.js + Supabase Auth |
| **Animations** | Framer Motion |
| **i18n** | i18next (EN, DE, BS) |
| **Analytics** | Plausible |
| **Testing** | Cypress (E2E) |
| **Deployment** | Netlify |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v20+
- [pnpm](https://pnpm.io/) (install with `npm i -g pnpm`)

### Installation

```bash
# 1. Clone the repo
git clone <repo-url>
cd visit-tuzla

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
# Create a .env.local file in the root (see below)

# 4. Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file in the root of the project:

```env
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SUPABASE_URL="your_supabase_url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your_supabase_anon_key"
NEXTAUTH_SECRET="your_nextauth_secret"
NEXTAUTH_URL="http://localhost:3000"
```

You can get the Supabase values from your [Supabase project dashboard](https://supabase.com/dashboard).

---

## Project Structure

```
src/
├── app/                  # Pages and API routes (Next.js App Router)
│   ├── map/              # Interactive map page
│   ├── airport/          # Flight information page
│   ├── get-around/       # Currency, phrases, and emergency numbers
│   ├── dashboard/        # Admin panel
│   └── api/              # API endpoints (establishments, flights, auth)
├── components/           # Reusable UI components
├── context/              # React contexts (language, theme)
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
└── utils/                # Supabase clients, auth config, helpers
```

---

## Available Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Start production server
pnpm lint       # Run ESLint
pnpm cypress    # Open Cypress test runner
```

---

## Deployment

The app is deployed on **Netlify** and configured via `netlify.toml`. The CI/CD pipeline handles:

- Automatic builds on push
- Cypress E2E tests before merging to QA
- Manual promotion to production from the `main` branch

---

## Team

This project was built as a coding scholarship project by a student team.

---

## License

This project is for educational purposes as part of a coding scholarship program.
