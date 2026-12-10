# Validation Report: Product List Landing Page

**Date**: 2026-12-09 | **Feature**: `001-product-list`

Results of running `quickstart.md` V1–V8 against the implementation on 2026-12-08/09.

## Environment

- Node.js 22.17.0, npm 10.9.2
- Chromium app browser, jsdom for automated tests
- Local mock of `GET /api/v1/products` returning six available products with the approved
  names, descriptions, and prices; modes: valid, empty, HTTP 500
- Production build in `dist/`, served through a local throttling proxy for V1
  (1.6 Mbit/s downlink, 150 ms RTT, `Cache-Control: no-store`, cold cache)

## Results

| Scenario | Result | Evidence |
|----------|--------|----------|
| V1 loaded page | PASS (hero pending U1) | 6 cards, A–Z order, `NN.NN KM`, `500 g`, `lang="bs"`; 320 px iframe reported `scrollWidth = clientWidth = 320` and zero overflowing elements; complete list (6 cards, 6 images loaded) visible **1694 ms** after navigation start with a cold cache under simulated Fast 3G, against the 3000 ms ceiling (SC-001) |
| V2 empty catalog | PASS | `role="status"` with "Trenutno nema dostupnih proizvoda."; no alert, no fabricated cards |
| V3 failure and retry | PASS | HTTP 500 → `role="alert"` with backend message + retry; activating retry by keyboard after restoring the API rendered all 6 cards without a page reload |
| V4 image fallback | PASS | Temporary mapping to a missing file resolved to `/images/products/placeholder.svg` (`naturalWidth = 400`), no broken-image icon; mapping reverted |
| V5 hero CTA | BLOCKED by U1 | Hero renders nothing because `approvedHeroCopy` is `null`. CTA behaviour (anchor, scroll, focus move, reduced motion) is covered by `src/components/hero/Hero.test.tsx` with a test-only fixture |
| V6 no dead controls / public catalog | PASS | No navigation, cart, favourites, search, recipes, about, or sign-in elements; catalog requests carry no `Authorization` or `Cookie` header and use `credentials: "omit"` |
| V7 trust-strip claims | PASS | Only "Plaćanje pouzećem"; temporarily emptying `verifiedTrustMessages` removed the strip entirely (no empty band); source reverted |
| V8 accessibility | PASS (hero step pending U1) | 30 automated tests pass, including axe audits for loaded/empty/error with zero critical violations; keyboard pass verified skip link focus at 3 px outline and keyboard retry; hero CTA keyboard step awaits approved copy |

## Build

- `npm run build` passes (`tsc --noEmit` + Vite production build).
- `dist/` contains no secret-like values; the only environment-derived URL is the documented
  public default `http://localhost:8080`. No `VITE_*` secrets are bundled.
- Bundle: `230.09 kB` JavaScript (`72.24 kB` gzip), `6.23 kB` CSS (`2.00 kB` gzip).

## Outstanding

1. **U1 — owner-approved hero copy**: headline, supporting sentence, and CTA label must be supplied
   by the owner. `src/content/heroCopy.ts` exports `null` and deliberately renders no hero.
2. **T038 — owner product photos**: no owner image files exist yet; all cards use the neutral
   placeholder. Images must not be fabricated.
3. **Backend CORS**: the backend origin allowlist must include the frontend origin (external repo).
4. The V1 timing was measured with network throttling; Chrome 4× CPU throttling was not applied.
