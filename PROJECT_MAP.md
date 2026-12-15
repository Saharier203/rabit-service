# Rabbit Service — Project Map (for AI agents)

> **Read this first.** This file tells you where everything lives so you do NOT need to scan the whole repo.
> Stack: **Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4**. Bengali-first (`bn` default) with EN toggle. Data is demo/local config (no DB in UI).

## Run / verify

```bash
npm install          # node_modules not committed
npm run dev          # next dev --turbopack
npm run typecheck    # tsc --noEmit
npm run lint         # eslint .
npm test             # vitest (src/lib/__tests__/core.test.ts)
npm run build        # next build
```

Scripts live in `package.json`. Styling: Tailwind v4 via `@tailwindcss/postcss` — **no tailwind.config**; theme/tokens are CSS vars in `src/app/globals.css`.

---

## Folder structure

```
src/
  app/
    layout.tsx            Root layout: fonts (Hind Siliguri body, Baloo Da 2 display, Poppins, Bricolage), ThemeProvider + I18nProvider, metadata
    globals.css           Tailwind import + CSS vars (colors) + .font-display, .rabbit-btn, .logo-brand-o, .hero-van*
    (public)/             Public site (wrapped by (public)/layout.tsx → Header + Footer + progress bars)
      layout.tsx          Header / Footer / RouteProgress / ScrollProgress shell
      page.tsx            HOMEPAGE (see "Homepage map" below)
      services/page.tsx         All-services listing (uses ServiceCard)
      services/[slug]/page.tsx  Service detail shell → components/services/ServiceDetailClient.tsx
      team/page.tsx             Team listing
      team/[id]/page.tsx        Team member profile → components/team/TeamMemberProfileClient.tsx
      about/page.tsx, contact/page.tsx, booking/page.tsx, track-booking/page.tsx
    admin/                /admin/login, /admin (protected) dashboard, bookings, booking detail
    technician/           /technician (portal), /technician/login, /technician/apply
    api/                  Route handlers: bookings, bookings/track, admin/bookings..., technician/*, auth/[...nextauth]
    sitemap.ts robots.ts not-found.tsx
  components/
    layout/   Header.tsx, Footer.tsx, RouteProgress.tsx, ScrollProgress.tsx
    home/     RabbitServiceHeroGraphic.tsx, PriceEstimator.tsx, HomeTeamSection.tsx, CoverageMapSection.tsx
              + LEGACY/unused: HeroCarBackground.tsx (+hero-car-background.css), QuickFilterBar.tsx, QuickCategoryStrip.tsx
    ui/       RabbitButton.tsx (RabbitButtonLink/RabbitButton), FaqAccordion.tsx, Toggles.tsx (Language/Appearance),
              SectionCta.tsx (LEGACY/unused), ServiceIcon.tsx (iconName → lucide map), StatusBadge.tsx, ModernSelect.tsx (only used by legacy QuickFilterBar)
    services/ ServiceCard.tsx (used by /services + detail related), ServiceDetailClient.tsx
    booking/  BookingWizard.tsx (big client wizard), TurnstileWidget.tsx
    admin/    AdminShell.tsx, AdminDashboardClient.tsx, AdminBookingsClient.tsx, AdminBookingDetailClient.tsx
    team/     TeamMemberProfileClient.tsx
    technician/ TechnicianPortalClient.tsx
  config/
    site.ts       SITE_CONFIG: contact (phone/WhatsApp/email/hours/coverageAreas), guarantee (7-day), demoNotice, isDemo
    services.ts   SERVICE_CATEGORIES (3), SERVICES (21 items), DEMO_TEAM_MEMBERS (6, RS-101…106), getServiceBySlug/getCategoryById
  lib/
    i18n/         context.tsx (useI18n: locale, t, pick), dictionaries.ts (bn/en strings)
    theme/        context.tsx (dark/light)
    numerals.ts   toBnDigits()
    phone.ts      normalizeBdPhone(), toEnglishDigits()
    env.ts, validation/booking.ts (zod schemas, CSV escape), security/booking-security.ts (tracking hash, rate limit)
    auth/ (next-auth + scrypt password), technician/ (store/session), google-sheets/repository.ts (bookings persistence)
  types/      booking.ts (PropertyType, BookingStatus, ServiceItem…), technician.ts
public/images/  logo-icon.jpeg (purple logo — see .logo-brand-o), service photos, solutions-*.jpg
```

Path alias: `@/` → `src/` (see `tsconfig.json` / `vite`-style config in `next.config.ts`).

---

## Route map

| Route | File | Notes |
|---|---|---|
| `/` | `src/app/(public)/page.tsx` | Homepage — redesigned to Figma reference (see below) |
| `/services` | `(public)/services/page.tsx` | Filterable listing of all 21 `SERVICES` |
| `/services/[slug]` | `(public)/services/[slug]/page.tsx` → `ServiceDetailClient` | Tasks, price, duration, related services |
| `/team`, `/team/[id]` | `(public)/team/*` | From `DEMO_TEAM_MEMBERS` |
| `/about` (has `#guarantee`), `/contact` | `(public)/about|contact/page.tsx` | Guarantee terms rendered from `SITE_CONFIG.guarantee` |
| `/booking` | `(public)/booking/page.tsx` → `BookingWizard` | **Accepts `?service=<slug>&area=<English area>`** to preselect |
| `/track-booking` | `(public)/track-booking/page.tsx` | Track by booking ID + phone |
| `/admin/*`, `/technician/*` | `src/app/admin`, `src/app/technician` | Auth via next-auth / technician session; APIs under `src/app/api/*` |

---

## Homepage map — `src/app/(public)/page.tsx`

The homepage was rebuilt to match a Figma reference exactly (orange/teal, Bengali copy). Sections in render order; `page.tsx` is a client component and holds the section data arrays (`stats`, `serviceCards`, `steps`, `faqs`) plus the quick-booking state.

| # | Section (bn) | Where | Data / wiring |
|---|---|---|---|
| 0 | Demo bar `ডেমো: নাম, নম্বর ও দাম নমুনা` | `Header.tsx` (above sticky header, teal `#0F4C5C`) | Hardcoded ref text in `Header.tsx` via `pick()` (homepage scope only; global `demoNotice` unchanged) |
| 0b | Sticky header | `components/layout/Header.tsx` | Logo, nav (হোম/সার্ভিস/আমাদের টিম/আমাদের সম্পর্কে/যোগাযোগ/বুকিং ট্র্যাক), Language+Appearance toggles, orange `কল করুন` tel button, mobile drawer |
| 1 | Hero `মাত্র ২ ঘণ্টায়…` + truck graphic + trust row | `page.tsx` + `components/home/RabbitServiceHeroGraphic.tsx` | Orange phone CTA → `SITE_CONFIG.contact.phoneHref`; teal CTA → `/booking`; gradient white 55% → orange-50 55% |
| 1b | Quick booking bar `দ্রুত বুকিং / কী কাজ দরকার?` (horizontal) | `page.tsx` (form, `useRouter`) | Row on lg: title + service select + area select + search button spanning container width; stacks on mobile. Service from `SERVICES` (chipLabel), area from local `REF_AREAS` → pushes `/booking?service=&area=` |
| 2 | Stats strip (২ ঘণ্টা / ৭ দিন / ১০০% / আগেই) | `page.tsx` `stats[]` | Icons: Clock, ShieldCheck, BadgeCheck, Tag |
| 3 | Services grid (6 cards) | `page.tsx` `serviceCards[]` | Fixed ref titles/descriptions/prices; each links to a real `/services/<slug>` (ইনস্টলেশন card → `/services?category=new-construction-installation`) |
| 4 | How it works (4 steps, peach bg) | `page.tsx` `steps[]` | Number circles ০১–০৪, orange→peach gradient connector |
| 5 | 7-day guarantee (teal bg, giant `৭`) | `page.tsx` (`GUARANTEE_SUMMARY` local constant) | Button → `/about#guarantee`. NOTE: rest of site still says 5-day (`SITE_CONFIG.guarantee`) until a global change is approved |
| 6 | Price estimator `দাম আন্দাজ` | `components/home/PriceEstimator.tsx` | Service select (all `SERVICES`) + task select (that service's `tasks`); price = service `demoStartingPriceBdt`; default `electrical-servicing` (= ৳৩৫০, matches ref) |
| 7 | Team `যাঁদের হাতে আপনার ঘর` | `components/home/HomeTeamSection.tsx` | First 4 of `DEMO_TEAM_MEMBERS`; teal header cards, verified pill, profile → `/team/<id>`, verify → tel |
| 8 | Coverage / map `ঢাকার কাছেই আছি` | `components/home/CoverageMapSection.tsx` | Real Google Maps iframe per selected area; chips from local `REF_AREAS` (ref order); bottom bar shows selected area. মতিঝিল is not in global config areas, so booking preselect falls back to “other” |
| 9 | Reviews placeholder `আসল গ্রাহকদের মতামত শীঘ্রই যুক্ত হবে` | `page.tsx` | No fake reviews (per ref copy); button → `/contact` |
| 10 | FAQ (8 questions) | `components/ui/FaqAccordion.tsx` + `faqs[]` in `page.tsx` | Simple border-b rows, orange chevron; Q1 answer is ref-exact; Q3 answer = local `GUARANTEE_SUMMARY` in `page.tsx` |
| 11 | CTA (orange bg) | `page.tsx` | `কল করুন` (white, tel) + `হোয়াটসঅ্যাপ` (teal, `whatsappHref`) |
| — | Footer + floating WhatsApp | `components/layout/Footer.tsx` | Ref footer (dark `#15181E`, 4 cols, `© ২০২৬ … Biswas IT Firm`); green WhatsApp float; mobile sticky Call/Book bar (hidden once `#home-hero` scrolls past — keep `id="home-hero"` on hero!) |

**Known ref-vs-data discrepancies kept intentionally (homepage follows the ref):**
- রং ও পেইন্টিং card price **৳৮০০** (ref) vs `interior-exterior-wall-painting` config price ৳২,৮০০ on its detail page.
- Team card RS-104 experience **১২ বছর** (ref) vs config `experienceYears: 11`; homepage overrides via `REFERENCE_EXPERIENCE` in `HomeTeamSection.tsx`. Areas on cards = first 2 of config `areas` string.
- Guarantee: homepage shows **7 days** (local `GUARANTEE_SUMMARY` in `page.tsx`); the rest of the site still shows 5 days from `SITE_CONFIG.guarantee` — intentional for now (homepage-only scope). Unify globally only when approved.

---

## Component catalog (quick lookup)

| File | Purpose / key props |
|---|---|
| `layout/Header.tsx` | Demo bar + sticky nav + logo (`.logo-brand-o`) + toggles + call CTA + mobile drawer |
| `layout/Footer.tsx` | Ref dark footer + WhatsApp float + mobile sticky bar; exports `Footer` |
| `home/RabbitServiceHeroGraphic.tsx` | Hero illustration: house (orange roof, teal door/window) + clock badge “২ ঘণ্টা” + animated truck (slides 50px L↔R, 4s loop, own `<style>` keyframes); SVG 420×275, fluid/responsive (`aspect-[420/275] max-w-[420px]`); props `className`, `hoursLabel` |
| `home/PriceEstimator.tsx` | Interactive estimator card (no props; internal state) |
| `home/HomeTeamSection.tsx` | 4 team cards (see overrides above) |
| `home/CoverageMapSection.tsx` | Map iframe + area chips, internal `selectedIndex` state |
| `ui/FaqAccordion.tsx` | `{items: FaqItem[]}` rows accordion, first open by default |
| `ui/RabbitButton.tsx` | `RabbitButtonLink`/`RabbitButton` — `.rabbit-btn` is now orange gradient; props `href/icon/variant/className` |
| `ui/Toggles.tsx` | `LanguageToggle` (বাং/EN), `AppearanceToggle` (sun/moon) |
| `ui/ServiceIcon.tsx` | `{name, className}` — maps `iconName` strings in config → lucide icons |
| `services/ServiceCard.tsx` | `{service: ServiceItem}` card used on listing/detail pages (NOT homepage) |
| `booking/BookingWizard.tsx` | Multi-step booking; reads `?service=` / `?area=` via `useSearchParams` |
| `admin/*`, `technician/*`, `team/TeamMemberProfileClient.tsx` | Portal/profile clients — see folder listing above |

**Legacy/unused after redesign (do not wire into homepage):** `home/HeroCarBackground.tsx` (+ `.css`), `home/QuickFilterBar.tsx`, `home/QuickCategoryStrip.tsx`, `ui/SectionCta.tsx`, `ui/ModernSelect.tsx` (only used by legacy QuickFilterBar).

---

## Config & data — where copy/prices live

- `src/config/site.ts` → `SITE_CONFIG`: `contact.phoneDisplay/phoneHref/whatsappHref/email/hours/address/coverageAreas` (10 areas incl. হাজী), `guarantee {title, summary, terms}` (**5-day** — homepage overrides locally, see above), `demoNotice`, `isDemo: true` (contact info is demo — `01712-345678`). Homepage ref areas/guarantee are local constants in `page.tsx` / `CoverageMapSection.tsx`, NOT from this config.
- `src/config/services.ts` → `SERVICE_CATEGORIES` (3), `SERVICES` (21; fields: `slug, categoryId, image, title/chipLabel/shortDescription (LocalizedText), tasks[], demoStartingPriceBdt, demoDuration, iconName, popular`), `DEMO_TEAM_MEMBERS` (6).
- Localized text type: `LocalizedText = { bn: string; en: string }` in `src/types/booking.ts`; render with `pick()` from `useI18n()` (or `t` dictionary keys in `src/lib/i18n/dictionaries.ts`).
- Bengali digits: use `toBnDigits()` (`src/lib/numerals.ts`) when locale is `bn`; money strings in config already contain Bengali digits (e.g. `৳৩৫০`) — convert for EN display (see `PriceEstimator`).

## Design tokens (reference)

- Colors (exact Tailwind palette from Figma export): `orange-500` (hover `orange-600`), `cyan-900` (hover `cyan-950`), peach bg `orange-50/80` (80% tint), light teal `sky-100`, border `stone-200`, ink `zinc-900`, muted `gray-600`, peach chip `red-100/80`, verified `green-800`/`green-100`. Homepage logo is `public/images/logo-icon-orange.png` (pixel-recolored to exact `orange-500` #FF6900; header/footer only — admin/technician keep purple `logo-icon.jpeg`). Quick-booking card is absolute-overlap on lg with hero `lg:pb-[190px]` so it never covers the hero buttons.
- Fonts: headings `Baloo Da 2` via `.font-display` (var `--font-baloo-da`), body `Hind Siliguri` (default body font). Loaded in `src/app/layout.tsx`.
- Layout: container `max-w-[1180px] px-4 sm:px-6`; section padding typically `py-[88px]`; eyebrow = 17px bold orange `tracking-[0.04em]`; H2 = Baloo 40px/45px extrabold ink.
- Logo asset is purple-on-white → class `.logo-brand-o` hue-rotates it orange (in `globals.css`); apply to logo `<Image>`s.
- CSS vars mirror tokens: `--brand-primary: #ff5a1f; --border-color: #ece6e0; --text-primary: #15181e; --text-muted: #5a6470` etc. Note: many older inner pages still use purple `#5B14E6` literals — homepage/header/footer use explicit ref hexes.

## Conventions & gotchas

- Most interactive components are `"use client"` (i18n/theme hooks). Homepage sections with state/accordion/router must stay client-side.
- Default locale is `bn` (`I18nProvider`); always provide EN via `pick({bn, en})` for new copy.
- Keep `id="home-hero"` on the hero `<section>` — `Footer`’s mobile sticky bar observes it.
- Booking preselection: link format `/booking?service=<slug>&area=<English area name>` (area must match `coverageAreas[].en`, e.g. `Rampura`).
- Tests: `src/lib/__tests__/core.test.ts` covers phone normalization, zod schemas, tracking-secret hashing, rate limit, scrypt passwords, status transitions — run `npm test` after touching `lib/` or `types/`.
- Demo mode: `SITE_CONFIG.isDemo` — names/prices/phones shown are samples (see demo bar). Don’t “fix” demo data unless asked.
