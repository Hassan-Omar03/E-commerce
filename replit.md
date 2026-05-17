# LUXE Electronics

A cinematic luxury electronics e-commerce experience — a premium, presentation-heavy single-page app designed to feel like a billion-dollar tech brand launch event.

## Run & Operate

- `pnpm --filter @workspace/luxe-electronics run dev` — run the frontend (assigned port via workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (not yet used — frontend-only for now)
- Build: esbuild (CJS bundle for API)

## Where things live

- `artifacts/luxe-electronics/src/` — frontend React app
  - `components/` — Navbar, Hero, FeaturedProducts, Categories, etc.
  - `index.css` — global theme (matte black luxury palette)
- `artifacts/api-server/src/` — Express API server
- `lib/api-spec/openapi.yaml` — API contract source of truth
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod schemas

## Architecture decisions

- Presentation-first app — no backend calls on initial build; all data is static/mock in components
- Framer Motion used throughout for cinematic animations, scroll reveals, and the loading screen
- Custom cursor component renders globally over the entire app
- Single-page app — all sections stack vertically with scroll-triggered entrances
- Loading screen is a fixed overlay (z-50) that animates out after ~2.5s

## Product

A luxury electronics showcase site ("LUXE") featuring:
- Cinematic intro loading screen with logo animation
- Fullscreen hero with floating product carousel (iPhone 17 Pro, MacBook Pro, AirPods Pro, etc.)
- AI-generated product imagery
- Glassmorphism product cards with hover lift and glow
- Interactive category grid
- Special product showcase experience with dramatic transitions
- Customer reviews, brand logos, newsletter, and luxury footer

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Frontend uses `BASE_URL` from Vite for routing — don't hardcode `/` paths
- Framer Motion `useInView` is used for scroll-triggered animations in most sections
- Google Fonts imported via `@import` in `index.css`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
