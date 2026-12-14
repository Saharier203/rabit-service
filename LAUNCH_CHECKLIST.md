# Launch Checklist — Rabbit Service

Before deploying to production, replace every placeholder/demo item listed below with verified client-approved business data and production secrets.

## 1. Switch Off Demo Mode
- [ ] In `src/config/site.ts`: set `SITE_CONFIG.isDemo = false` and `SITE_CONFIG.contact.isDemo = false` once real data is populated.

## 2. Official Business & Contact Details (`src/config/site.ts`)
- [ ] Replace `contact.phoneDisplay`, `contact.phoneHref`, and `contact.whatsappHref` (`01712-345678`) with the official business phone and WhatsApp number.
- [ ] Replace `contact.email` (`info@rabbitservice.bd`) with the official support email.
- [ ] Replace `contact.address` (`Rampura, Dhaka-1219 (Demo Office Address)`) with the verified office address.
- [ ] Confirm `contact.hours` and `contact.coverageAreas` with the business owner.
- [ ] Confirm final wording of `guarantee` (5-Day Free Service Guarantee & Terms).

## 3. Brand Assets (`Public/images/`)
- [ ] Replace `Public/images/logo-icon.jpeg`, `logo-lockup.jpeg`, and `logo-mark.jpeg` with the client's final selected logo in SVG or transparent PNG format.
- [ ] Replace generated editorial photos (`hero-ac-service.jpg`, `service-electrical-plumbing.jpg`, `service-interior-renovation.jpg`, `solutions-commercial.jpg`) with real client-approved photography if desired.

## 4. Service Catalogue & Pricing (`src/config/services.ts`)
- [ ] Confirm all 21 services in `SERVICES` and their Bangla/English titles and task lists.
- [ ] Replace `demoStartingPriceBdt` and `demoDuration` on each service with verified pricing/estimates (or remove if pricing is quote-only).
- [ ] Replace `DEMO_TEAM_MEMBERS` (`RS-101`..`RS-106`) with verified technician profiles, areas, and real photos.

## 5. Production Environment Variables (`.env.local` / Host Secret Manager)
- [ ] `AUTH_SECRET`: generate with `npx auth secret` or `openssl rand -base64 32`.
- [ ] `AUTH_TRUST_HOST`: set `"true"` only if behind a trusted proxy/Vercel.
- [ ] `ADMIN_ALLOWED_EMAILS`: comma-separated list of authorized admin emails.
- [ ] `ADMIN_PASSWORD_HASH`: generate via `node scripts/hash-password.mjs "YOUR_STRONG_PASSWORD"`.
- [ ] `TRACKING_SECRET_PEPPER`: strong random secret string.
- [ ] `GOOGLE_SHEETS_SPREADSHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`: production Google Sheet with `Bookings` and `BookingTimeline` tabs shared with the service account.
- [ ] `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`: recommended for distributed rate limiting in production.
- [ ] `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY`: **required in production** for Cloudflare Turnstile spam protection on `/booking`.
- [ ] `NEXT_PUBLIC_SITE_URL`: production URL (e.g., `https://rabbitservice.bd`) for `metadataBase`, `sitemap.xml`, and `robots.txt`.