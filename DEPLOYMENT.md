# Deployment (internal)
- Keep private until founder authorisation. Default build is `noindex` and `robots.txt` disallows all.
- Env: `DATABASE_URL` (required), `NEXT_PUBLIC_SITE_URL`, `BIJAK_INDEXABLE` (default off).
- Steps: `npm ci && npx drizzle-kit push && npm run build && npm start`. Health: `GET /api/health`.
- Data tables: orders, enquiries, subscribers, affiliates, affiliate_commissions. Orders contain personal data; restrict DB access.
- Do not enable real payments, affiliate payouts or public indexing without approval. Do not purchase third-party services without authorisation.
- Before launch add: rate limiting on `/api/*`, bot protection, email provider, gateway webhooks, admin auth + audit log, backups, monitoring.
