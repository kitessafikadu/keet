# Kanke - find what's yours!

Ethiopian real estate marketplace with immersive 360°/VR tours, multilingual UI, and pricing in ETB. Built on Next.js 16 with Tailwind CSS, shadcn/Radix UI, and Vercel analytics.

## Features

- VR-ready property browsing with 360° scenes and a VR tour launcher
- Buyer/agent/seller profile flows, authentication pages, and dashboard views
- Trilingual experience via the i18n helpers and language switcher component
- Currency toggle with ETB defaults and formatting utilities
- Reusable UI kit (Radix/shadcn) for forms, dialogs, tables, menus, and toasts
- Analytics-ready via @vercel/analytics

## Tech Stack

- Next.js 16 (App Router), React 19
- Tailwind CSS 4, shadcn/Radix UI, clsx/cva
- Zustand and React Hook Form + Zod
- Three.js for VR/scene rendering, Embla for carousels, Recharts for charts

## Getting Started

Prereqs: Node 18+ and pnpm.

```bash
pnpm install
pnpm dev
```

App runs at http://localhost:3000.

## Scripts

- `pnpm dev` – start dev server
- `pnpm build` – production build
- `pnpm start` – serve built app
- `pnpm lint` – run ESLint

## Environment

Create a `.env.local` for any secrets (API keys, analytics tokens, etc.). Add values as needed; none are required for the static mock data shown in the repo.

## Project Structure (high level)

- app/ – routes, layouts, and pages
- components/ – shared UI (shadcn/Radix), VR, and utility components
- hooks/ – state and helper hooks
- lib/ – i18n, currency, auth, property/messaging types, and utilities
- public/ – static assets (images, placeholders, icons)

## Deployment

Standard Next.js 16 flow (e.g., Vercel). Build with `pnpm build` and deploy the `.next` output. Ensure env vars are configured in the target platform.
