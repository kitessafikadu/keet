# Keet

> find what's yours

Ethiopian real estate marketplace with immersive 360°/VR tours, multilingual UI, and pricing in ETB. Built with a Next.js 16 frontend (`web/`) and an Express + Prisma + PostgreSQL backend (`backend/`).

## Features

- VR-ready property browsing with 360° scenes and a VR tour launcher
- Buyer, agent, seller, and admin flows with JWT authentication and role-based dashboards
- Real-time buyer–seller/agent messaging and saved property management
- Trilingual experience (English, Amharic, Afaan Oromoo) via i18n helpers and language switcher
- Admin portal for analytics, user verification/management, property moderation, and platform settings
- Reusable UI kit (Radix/shadcn) for forms, dialogs, tables, menus, and toasts

## Tech Stack

- **Frontend (`web/`)**: Next.js 16 (App Router), React 19, Tailwind CSS 4, shadcn/Radix UI, Zustand, Three.js, Recharts
- **Backend (`backend/`)**: Express, TypeScript, Prisma ORM, PostgreSQL, JWT, bcryptjs, Multer

## Getting Started

Prereqs: Node 18+, pnpm, and PostgreSQL.

### 1. Backend (`backend/`)

```bash
cd backend
pnpm install
# Configure DATABASE_URL, JWT_SECRET, and Cloudinary credentials in backend/.env:
# CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
pnpm prisma:generate
npx prisma db push
pnpm dev
```

Backend runs at `http://localhost:5000`.

### 2. Frontend (`web/`)

```bash
cd web
pnpm install
pnpm dev
```

Web app runs at `http://localhost:3000` and proxies `/api-backend/*` to `http://localhost:5000/*`.

## Project Structure

- `backend/` – Express API server, Prisma schema (`prisma/schema.prisma`), controllers, middleware, and file uploads
- `web/app/` – Next.js App Router pages, admin portal, profiles, property details, and API routes
- `web/components/` – Shared UI (shadcn/Radix), VR scene viewer, and messaging components
- `web/hooks/` – Auth, language, and utility hooks
- `web/lib/` – i18n, currency formatting, auth/property/messaging types, and utilities
