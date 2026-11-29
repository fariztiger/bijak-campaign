# Feature Status (internal)
Classes: FO fully operational · LF locally functional · SB sandbox · PX pending external integration · PV pending independent verification · PC pending commercial approval

| Feature | Class | Notes |
|---|---|---|
| Catalogue, search, filters, sorting, URL-driven filters | FO | Highest Rated / Popularity omitted: no genuine data |
| Product modal, gallery, zoom, deep link `?p=`, `/product/[slug]` | FO | Reviews section omitted: no genuine reviews |
| Book reader (all 26 titles, `?read=`) | FO | 9 sample pages; honest "sample pages" wording |
| 17 interactive activities | FO | Animal classification activity not built |
| Cart, wishlist, language (EN/BM), persistence | LF | localStorage; hydrated client-side |
| Checkout + order confirmation | SB | Recomputed on server, stored in Postgres, always `simulated=true` |
| Payment (FPX, DuitNow QR, cards, TnG) | PX | Method selection only; no gateway, no card data |
| Enquiries | FO / PX | Stored in DB (`recorded`); email/CRM hand-off not configured (`notified:false`); offline fallback saved on device and labelled as such |
| Newsletter | LF | Stored in DB; no email service |
| Affiliate attribution | SB | Capture + simulated commission rows; dashboards/reporting/reversals pending |
| Admin / product management | PX | Not built; schema ready. Must add auth, authorization, audit log before use |
| Digital entitlements, secure downloads | PX | Not built |
| Presentation mode | LF | Shift+P / A / F |
| Bilingual BM/EN | PV | Written natively, needs Malay-speaker review |
| Educational content accuracy | PV | Self-checked; needs independent subject review |
