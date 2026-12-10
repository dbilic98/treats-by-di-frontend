# Quickstart: Product List Landing Page

**Feature**: `001-product-list` | **Date**: 2026-12-08

A run-and-verify guide for the landing page. It describes how to prove the feature works end to end;
it does not contain implementation code.

## Prerequisites

- Node.js 22 LTS and npm 10+
- The backend catalog running and reachable (separate repository), or a mock served locally
- The backend's CORS allowlist includes the frontend origin (see `research.md` R11)

## Setup

```bash
npm install
cp .env.example .env.local   # if the example exists; otherwise create .env.local
```

`.env.local`:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

Verify the catalog is reachable before starting the UI:

```bash
curl -s "$VITE_API_BASE_URL/api/v1/products" | head -40
```

Expected: a JSON array of available products with `id`, `name`, `description`, `price`,
`packageWeight`, and `available`.

## Temporary product images

Place the owner-supplied files in `public/images/products/` and map each one in
`src/features/products/productImage.ts`. Include a neutral `placeholder.svg`. Any product without a
mapping falls back to the placeholder; a broken image must never appear.

## Trust messages

The trust strip renders only entries from `src/content/trustMessages.ts`, and every entry must be
explicitly confirmed by the shop owner. The initial list contains cash on delivery only. Do not add
card-payment, delivery-coverage, small-batch, or natural-ingredient claims until confirmed. If the
list is empty, the strip is not rendered.

## Run

```bash
npm run dev      # dev server, landing page at /
npm test         # unit + component tests (Vitest, watch)
npm run test:coverage
npm run build    # static production build in dist/
npm run preview  # serve the production build locally
```

## Validation scenarios

Each scenario maps to a success criterion; all are performed in the browser unless marked automated.

### V1. Loaded landing page (SC-001, SC-002, SC-003, SC-009, SC-015)

1. Open `/` with a cold cache.
2. Confirm the header, hero, and products section render in that order, and that the trust strip
   appears only when the verified message list is non-empty.
3. Confirm the document language is `bs` and that hero and trust copy is Bosnian, with no
   "handmade"/"homemade" claim unless it appears in `src/content/heroCopy.ts`.
4. Confirm only available products appear, sorted alphabetically.
5. Confirm every price matches `^\d+\.\d{2} KM$` and every weight shows grams.
6. Confirm the page is usable at 320 px width with no horizontal scrolling.
7. Record the time from navigation until the complete available product list is visible under Fast
   3G throttling with a cold cache: it MUST be under 3 s (SC-001 verification).

### V2. Empty catalog (FR-007, SC-008)

Point `VITE_API_BASE_URL` at a mock returning `[]` (or stop seeding products), reload.
Expected: a distinct "no products available" message inside the products section, header and hero
still visible, no fabricated cards.

### V3. Backend failure and retry (SC-005, SC-006)

Stop the backend, reload.
Expected: an error message with a retry button within 5 s. Start the backend, activate retry.
Expected: the product grid appears without a full page reload.

### V4. Image fallback (SC-011)

Temporarily remove one mapped image file and reload.
Expected: the neutral placeholder appears for that product; no broken-image icon.

### V5. Hero call-to-action (SC-010)

Tab to the hero CTA, press Enter.
Expected: the page moves to the products section, focus lands on its heading, and no reload occurs.
Repeat with `prefers-reduced-motion: reduce` enabled to confirm motion is suppressed.

### V6. No dead controls and public catalog (SC-012, FR-014)

Scan the page for cart, favourites, search, recipes, or about controls.
Expected: none are rendered. Confirm no sign-in prompt appears and the catalog request carries no
`Authorization` header or credentials.

### V7. Trust-strip claims (SC-013, SC-014)

With the shipped content, confirm the strip shows only cash on delivery and contains no mention of
card payments, delivery coverage, small batches, or natural ingredients. Then temporarily empty
`verifiedTrustMessages` and reload: the strip must disappear entirely (no empty band, no
placeholders).

### V8. Accessibility audit (SC-007) — automated

Run `npm test`. The suite includes an axe audit for the loaded, empty, and error states and must report
zero critical violations. Also complete one keyboard-only pass: skip link → hero CTA → retry (in the
error state) → end of page.

## Definition of done for manual acceptance

- V1–V8 pass with the real backend on the happy path and with mocks for empty/error.
- `npm run build` succeeds with no TypeScript errors.
- No secrets or private URLs are present in the built bundle.
