# QA Report — producer self-assessment (no independent Sentinel verification)

## Executed
- `npx next typegen`, `tsc --noEmit`, `npm run build`: passed.
- Production server smoke test: 20 routes returned HTTP 200 (/, /shop, filtered shop, product page, learn, method, parents, guide, educators, partnerships, join, about, contact, collections, bundles, wishlist, checkout, privacy policy, robots, sitemap).
- API tests with curl: order creation (2× Standard 1 Math + Standard 1 combo bundle + promo → 15,835 sen, matching hand calculation, free shipping over RM150); enquiry accepted and recorded; invalid enquiry rejected with field errors; newsletter accepted.
- Price rounding: all 26 catalogue prices match the brief examples (RM47.41, 45.91, 44.91, 43.91, 42.42 for 5/8/10/12/15%).
- Cover artwork rasterised from server HTML for six titles and visually inspected (layout, typography, edition ribbon, mascots).

## NOT executed (do not treat as passed)
- No browser-driven tests: the sandbox lacks system libraries for headless Chromium, so no interaction tests (modal, reader page-turn, gestures, fullscreen, drag-and-count), no console-error capture, no hydration check, no screenshots. The requested screenshot set has **not** been produced.
- No keyboard/screen-reader audit, contrast audit, reduced-motion run, or tablet/phone layout run. Components were written for these (focus trap, Escape, aria, container queries, `prefers-reduced-motion` CSS) but are unverified.
- No Lighthouse/performance measurement.
- No cross-browser testing.

## Known gaps
- Animal classification activity not built; drag-and-count supports drag and tap.
- Reader page-turn animation is CSS/Framer 3D flip; unverified on Safari.
- Admin interface, customer accounts, digital downloads not implemented.
