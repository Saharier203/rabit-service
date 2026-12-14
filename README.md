# Rabbit Service — Home Maintenance & Property Solutions

A production-oriented, bilingual (**Bangla / English**) web platform for **Rabbit Service** built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Auth.js (NextAuth v5)**, and **Google Sheets**.

---

## Key Features

- **Bilingual (`bn` / `en`) & Theme System (`light` / `dark`)**
  - Full Bangla and English UI dictionaries with persistent client preferences.
  - Custom `Hind Siliguri`, `Poppins`, and `Bricolage Grotesque` typography via `next/font/google`.
- **Service Catalogue & Property Solutions**
  - 21 services across 3 categories (*Home Repair & Care*, *Property Maintenance & Support*, *New Construction & Installation*).
  - Searchable and filterable `/services` catalogue, SSG-rendered `/services/[slug]` detail pages, `/solutions`, `/about`, `/team`, `/team/[id]`, and `/contact`.
- **3-Step Online Booking & Protected Tracking**
  - Guided 3-step booking flow (`/booking`) with Bengali/English phone normalization, idempotency protection, honeypot + Cloudflare Turnstile spam protection, and rate limiting.
  - Cryptographically unique Booking IDs (`RS-XXXXXX`) and HMAC-SHA256-protected `/track-booking` status timeline (`Booking ID + Mobile Number`).
- **Google Sheets Operational Backend**
  - Server-only Google Sheets adapter (`Bookings` and `BookingTimeline` tabs) with targeted row lookups and automatic `.data/bookings.json` fallback in local development.
- **Protected Admin Portal (`/admin`)**
  - Auth.js session & `scrypt` password verification (`scripts/hash-password.mjs`), brute-force rate limiting, and fail-closed `ADMIN_ALLOWED_EMAILS` guard.
  - SaaS-style dashboard, paginated/searchable bookings list, and status-update workflow with enforced transition rules.

---

## Tech Stack

- **Framework:** Next.js 15.5 (App Router, Turbopack dev)
- **Language:** TypeScript (strict)
- **UI & Motion:** React 19, Tailwind CSS v4, Framer Motion, Lucide Icons
- **Validation & Security:** Zod, Node `crypto` (`scrypt` + `HMAC-SHA256`), Cloudflare Turnstile, Upstash Redis (`@upstash/ratelimit`)
- **Database:** Google Sheets API (`googleapis`)
- **Testing & Quality:** Vitest, ESLint (`eslint-config-next`), TypeScript (`tsc --noEmit`)

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local` and fill in your values:
```bash
cp .env.example .env.local
```

Generate an admin `scrypt` password hash:
```bash
node scripts/hash-password.mjs "YOUR_STRONG_PASSWORD"
```

> **Note:** In local development (`NODE_ENV !== "production"`), bookings fall back to `.data/bookings.json` when Google Sheets variables are not set. In production, all required variables in `.env.example` must be configured.

### 3. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js dev server with Turbopack |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run test` | Run Vitest unit tests |

---

## Project Structure

```text
src/
  app/
    (public)/          # Public pages (Home, Services, Solutions, Team, About, Contact, Booking, Track)
    admin/
      (protected)/     # Auth-guarded Admin Dashboard, Bookings List, Booking Detail
      login/           # Admin Login
    api/               # Server-side route handlers (bookings, tracking, admin, auth)
  components/          # Reusable UI, layout, booking, service, team, and admin components
  config/              # Site configuration (SITE_CONFIG) and canonical service catalogue
  lib/
    auth/              # Auth.js configuration & scrypt password verification
    google-sheets/     # Server-only Google Sheets & local dev store repository
    i18n/              # Bilingual (bn/en) dictionaries & context
    security/          # Rate limiting (Upstash/in-memory), IP extraction, Booking ID & HMAC helpers
    validation/        # Zod schemas & CSV formula-injection escaping
    env.ts             # Zod environment variable validation
    phone.ts           # Bengali/English digit & BD phone normalization
  types/               # Shared TypeScript types & booking status transition rules
```

---

## Pre-Launch Checklist

Before deploying to production, complete every item in [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) (replace demo contact details, pricing, team profiles, and set `SITE_CONFIG.isDemo = false`).
