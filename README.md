# BIJAK Production — Educational Storefront

Learn Smarter. Think Deeper. Build the Future. A STRATA Agentic initiative.

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand · React Hook Form + Zod · Drizzle ORM + PostgreSQL · Lucide.

## Run
```
npm install
npx drizzle-kit push      # creates orders, enquiries, subscribers, affiliates tables
npm run build && npm start
```
`DATABASE_URL` is read from `.env`. Set `BIJAK_INDEXABLE=true` only for an approved public deployment (default: noindex + robots disallow).

## What is in here
- `src/data/` — structured catalogue (26 titles, 8 editions, 6 bundles), bilingual educational content per level (`content.ts`), integer-sen pricing in `src/lib/pricing.ts`.
- `src/components/art/` — original SVG mascots, programmatic book covers (typography is live SVG text), CSS-3D book mockups, educational diagrams. No external image URLs.
- `src/components/reader/` — interactive book reader (9 sample pages per title, double-page desktop, single-page mobile, page-turn, thumbnails, zoom, fullscreen, swipe).
- `src/components/activities/` — 17 working activities (kindergarten → secondary, maths + science).
- `src/app/api/` — `orders` (server-side price validation, simulated), `enquiries`, `newsletter`, `health`.
- Pages: `/`, `/shop`, `/product/[slug]`, `/collections`, `/bundles`, `/learn`, `/method`, `/parents`, `/parents/guide`, `/educators`, `/partnerships`, `/join`, `/about`, `/contact`, `/policies/*`, `/wishlist`, `/checkout`, `/order/[ref]`.

## Private presentation mode (keyboard, no visible badge)
`Shift+P` presentation view (hides top strip, masks personal data, silences toasts) · `Shift+A` pause/resume animation · `Shift+F` fullscreen. `?present=1` also enables it. Simulated-order disclosures are never hidden.

## Affiliate readiness
`?ref=CODE&utm_campaign=NAME` is stored client-side and sent with the order. The server looks the code up in the `affiliates` table (commission basis points live only there) and writes a `simulated` row in `affiliate_commissions`. Nothing is payable.
