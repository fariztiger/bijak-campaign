# Commercial Readiness (internal)
Status: **private presentation / staging only. Not approved for public launch or real orders.**

Blocking items before real commercial operation (founder authorisation required):
1. Confirm which titles are existing, approved BIJAK publications; replace storefront availability labels. See PRODUCT-AVAILABILITY.json.
2. Approve RM49.90 retail price and the 5–15% promotions; approve bundle discounts (18–25%), shipping (RM8 / RM12, free over RM150) and promo code BIJAKWELCOME. All are placeholders in `src/lib/pricing.ts` / `src/data/catalogue.ts`.
3. Integrate and verify a Malaysian payment gateway; add webhooks, order status, refunds. Never accept card data in this app.
4. Wire transactional email (order, enquiry, digital access) and an enquiry inbox.
5. Provide real policies (refund, terms, privacy, PDPA) reviewed by counsel; current copy is neutral and avoids specific promises.
6. Page counts, paper specs, ISBNs: not shown because not supplied.
7. Admin console with authentication, authorization, validation and audit logging.
8. Affiliate programme terms, commission tiers, fraud rules, dashboards. None are activated.
9. Independent educational review (maths/science accuracy, BM language review).
10. Set `BIJAK_INDEXABLE=true` only after approval.

Not claimed anywhere: reviews, testimonials, sales figures, bestseller rankings, Ministry approval, guaranteed results, validated framework, partner institutions, celebrity endorsement.
