# Keet — End-to-End Project Assessment

> **Scope**: Full-stack assessment of `keet` (`backend/` Express + Prisma + PostgreSQL/Neon + Cloudinary; `web/` Next.js 16 + Tailwind CSS + Zustand + Three.js), covering current capabilities, technical/security limitations, UX gaps, and a prioritized improvement roadmap.

---

## 1. Current State Summary

### What Works Today
- **Authentication & Role Routing**: JWT signup/login (`POST /auth/signup`, `POST /auth/login`), profile updates (`PUT /auth/profile`), and role-aware navigation across `buyer`, `seller`, `agent`, and `admin`.
- **Property Marketplace**: Listing creation with Cloudinary image uploads (`POST /upload`), browsing with location/type/listing_type/price/bedroom filters (`/browse`), property & rental detail pages (`/property/[id]`, `/rental/[id]`), view counter increments, and saved properties (`POST/GET /saved-properties`).
- **Multi-Role Dashboard & Admin Portal**: Unified interactive `/dashboard` for all roles (saved homes, listing status/publish management, analytics, unread message counts, profile editor) plus `/admin` (analytics, user verification/deletion, property moderation, persisted `PlatformSettings`).
- **Real-Time Messaging**: Authenticated `GET/POST/DELETE /messages`, bulk mark-as-read (`PATCH /messages/conversation/:propertyId/:otherUserId/read`), and live SSE streaming (`GET /messages/stream`) with a 15s sync fallback.

---

## 2. Functional Limitations & Technical Issues

### Security & Authorization
1. **Unprotected Property Mutation Routes (`P0`)**
   - `POST /properties`, `PUT /properties/:id`, and `DELETE /properties/:id` in `backend/src/routes/property.routes.ts` do not currently enforce `authenticateToken` or verify that `req.user.id === property.seller_id` (or `admin` role).
   - **Fix**: Add `authenticateToken` to `POST`, `PUT`, and `DELETE` routes and enforce ownership/admin checks in `property.controller.ts`.
2. **Client-Only Admin Guard (`P1`)**
   - `web/app/admin/layout.tsx` checks `user` from Zustand `localStorage` on the client. While `/admin/*` backend endpoints are protected by `authenticateToken` + `requireAdmin`, the Next.js routes themselves render client-side before redirecting.
   - **Fix**: Store the JWT in an `HttpOnly` cookie (or mirror role in a signed cookie) and enforce route protection in Next.js middleware/proxy.
3. **No Email Verification or Password Reset (`P1`)**
   - `auth.controller.ts` sets `verified: true` on signup and there is no `/auth/forgot-password` or `/auth/reset-password` flow.
   - **Fix**: Integrate an email provider (using the SMTP settings already stored in `PlatformSettings`) for verification tokens and password resets.

### Core Functionality Gaps
4. **Checkout & Payments Are UI-Only (`P0`)**
   - `web/components/checkout-payment-ui.tsx` renders Telebirr, CBE Birr, Card, and PayPal tabs and calculates a 5% booking fee, but has no backend booking/order table or payment gateway integration.
   - **Fix**: Add `Booking` / `Transaction` models to `prisma/schema.prisma`, create `/payments` endpoints, and integrate a local Ethiopian gateway (e.g., Chapa, Telebirr, or SantimPay).
5. **VR Tours Are Procedural, Not Property-Specific (`P1`)**
   - `web/components/vr-scene.tsx` renders a generic WebGL scene rather than loading per-property 360° equirectangular images or 3D models from `Property.vr_tour_url` / `Property.vr_model_url`.
   - `web/app/property/add/page.tsx` does not yet expose inputs or uploads for `vr_tour_url` / `vr_model_url`.
   - **Fix**: Update `VRScene` to accept `vrTourUrl` / `vrModelUrl` and render 360° equirectangular textures in Three.js, and add VR media fields to the Add/Edit Property forms.
6. **No Property Edit Flow (`P1`)**
   - Sellers and agents can create, publish/unpublish, change status (`active`/`sold`/`rented`), and delete listings, but cannot edit a listing's title, description, price, or photos after creation.
   - **Fix**: Add `/property/[id]/edit` reusing the form from `/property/add`.
7. **No Server-Side Pagination or Sorting (`P1`)**
   - `GET /properties` returns all matching rows in one payload, and price/bedroom filtering in `/browse` happens client-side.
   - **Fix**: Add `page`, `limit`, `minPrice`, `maxPrice`, `minBedrooms`, and `sort` (`newest`, `price_asc`, `price_desc`, `views`) query params to `getAllProperties`.
8. **Single-Instance SSE & Free-Tier Sleep (`P2`)**
   - `sseClients` in `backend/src/controllers/message.controller.ts` is stored in-memory; horizontal scaling across multiple backend instances would require Redis pub/sub or a managed WebSocket service.
9. **TypeScript Build Ignore Flag (`P1`)**
   - `web/next.config.mjs` still has `typescript: { ignoreBuildErrors: true }`. Although `tsc --noEmit` currently passes, removing this flag ensures Vercel builds never mask type regressions.
10. **No Automated Test Suite (`P2`)**
    - Neither `backend/` nor `web/` has unit, integration, or E2E tests.

---

## 3. UX Limitations & Improvements

1. **Native Browser `alert()` and `confirm()` Calls (`P1`)**
   - Multiple pages (`admin/properties`, `admin/users`, `dashboard`, `profile/*`, `property/[id]`, `property/add`, `messages-view`) use blocking `window.alert()` / `window.confirm()`.
   - **Improvement**: Replace with `sonner` toast notifications and Radix `AlertDialog` confirmation modals (both are already installed in `web/`).
2. **Mobile Navigation (`P1`)**
   - `web/components/navbar.tsx` hides text labels (`hidden sm:inline` / `hidden md:inline`) and omits `Sign Up` on small screens without a mobile drawer/menu.
   - **Improvement**: Add a responsive `Sheet` mobile menu containing all navigation links (`Browse`, `Dashboard`, `Add Property`, `Chat`, `Profile`, `Login`/`Sign Up`, `Logout`).
3. **Incomplete i18n Coverage (`P1`)**
   - Newer pages (`/dashboard`, `/admin/*`, `/property/add`, error/404 pages, and form labels) contain hardcoded English strings instead of using `t(key, language)` from `web/lib/i18n.ts` (English, Amharic, Afaan Oromoo).
   - **Improvement**: Audit and move all user-facing strings into `web/lib/i18n.ts`.
4. **Public Profile vs. Private Dashboard Overlap (`P2`)**
   - `/profile/{buyer,seller,agent}/[id]` currently acts as a private dashboard (requiring `useAuth()`), which overlaps with `/dashboard`.
   - **Improvement**: Make `/profile/[role]/[id]` a true public profile (viewing an agent's or seller's public listings, bio, and contact button) and keep `/dashboard` as the authenticated management workspace.
5. **Image Optimization (`P2`)**
   - `web/next.config.mjs` sets `images: { unoptimized: true }`.
   - **Improvement**: Leverage Cloudinary URL transformations (`f_auto,q_auto,w_800`) on property cards and galleries to reduce bandwidth on mobile networks.
6. **Property Map / Geolocation (`P2`)**
   - `Property.latitude` and `Property.longitude` exist in `prisma/schema.prisma`, but no map picker or interactive neighborhood map is rendered in `/property/add`, `/browse`, or `/property/[id]`.

---

## 4. Prioritized Action Plan

| Priority | Item | Area |
| :--- | :--- | :--- |
| **P0** | Add `authenticateToken` + ownership/admin checks to property `POST`/`PUT`/`DELETE` | Security / Backend |
| **P0** | Implement `Booking` model + payment gateway integration (Chapa / Telebirr) | Core Functionality |
| **P1** | Replace `alert()`/`confirm()` with `sonner` toasts and `AlertDialog` | UX / Frontend |
| **P1** | Add `/property/[id]/edit` page and `vr_tour_url` media support in `VRScene` | Functionality / VR |
| **P1** | Add server-side pagination, filtering, and sorting to `GET /properties` | Performance / Backend |
| **P1** | Add mobile navigation drawer (`Sheet`) and complete Amharic/Oromoo i18n keys | UX / Frontend |
| **P1** | Remove `ignoreBuildErrors: true` from `web/next.config.mjs` | Reliability |
| **P2** | Separate public `/profile/[role]/[id]` from private `/dashboard` | UX / Architecture |
| **P2** | Add map view using `latitude`/`longitude` and Cloudinary image transforms | UX / Performance |
| **P2** | Add automated API & E2E tests (Vitest + Playwright) | Quality |
