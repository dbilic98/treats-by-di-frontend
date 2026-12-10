# Contract: Page UI

**Feature**: `001-product-list` | **Route**: `/` (site root)

This is the UI contract for the single landing page: section order, anchors, rendered states, and
accessibility expectations. Implementation details live in `plan.md` and `tasks.md`.

## Section order (top to bottom)

1. **Site header** — shop name/wordmark only. No navigation links, search, cart, or favourites
   (FR-021).
2. **Hero** — display headline, one supporting sentence, and one primary call-to-action. Copy comes
   from `src/content/heroCopy.ts`, is owner-approved and in Bosnian; "handmade"/"homemade" or other
   production/quality claims MUST NOT appear until approved (FR-017, FR-022, SC-015).
3. **Products section** — section heading (`id="granole"`), optional one-line intro, and the product
   grid (or loading/empty/error state).
4. **Trust strip** — an optional, data-driven band fed by a single owner-verified message list
   (`src/content/trustMessages.ts`). It renders only when that list is non-empty; initially the only
   verified message is cash on delivery as the payment method. Card payments, nationwide delivery,
   small batches, and natural ingredients are NOT shown (FR-020, FR-020a).

## Anchors and navigation

| Element | Target | Behaviour |
|---------|--------|-----------|
| Hero CTA | `#granole` | Real anchor; on activation scrolls to and focuses the products heading; no full reload; honours `prefers-reduced-motion` |
| All other design controls | — | Not rendered (cart, favourites, search, recipes, about) |

## Product card contract

Each card renders, for an available product:

- product image (`alt` = product name; neutral fallback on missing/failed image)
- product name (heading level below the section heading)
- description
- price label formatted `NN.NN KM` (dot decimal, no thousands separator)
- weight label `NNN g`

Cards are not links and contain no buttons in v1 (FR-011).

## Rendered states (products section)

| State | Content | Required a11y |
|-------|---------|---------------|
| Loading | Busy indicator and short text | Container `aria-busy="true"`, status announced politely |
| Success | Sorted grid of cards; invalid rows are dropped while valid rows render | Grid list semantics; images with alt text |
| Empty | Distinct message that no products are available right now | `role="status"` |
| Error | Distinct message plus a retry button; shown when the request fails or every returned row is dropped by validation (an empty array is the empty state) | `role="alert"`; retry reachable by keyboard |

Header and hero remain visible in every state. The trust strip remains visible only when the
verified message list is non-empty.

## Trust strip contract

| Aspect | Requirement |
|--------|-------------|
| Source | `src/content/trustMessages.ts` — the single owner-verified list |
| Rendering | Data-driven; if the list is empty, `TrustStrip` renders nothing (no empty band) |
| Allowed now | Cash on delivery (payment method only) |
| Forbidden until confirmed | Card payments, delivery coverage (including "across Bosnia and Herzegovina"), small batches, natural ingredients, and any other marketing claim |
| Structure | Flexible item list (icon + short label, optional one-line detail) so verified messages can be added later without redesign |
| Claim language | Factual, specific Bosnian copy; no superlatives, no "coming soon", no implied availability |

## Accessibility contract

- One `<h1>`; sections use `<header>`, `<main>`, `<section>`, `<footer>` landmarks.
- Visible focus styles on every focusable element; skip link to `#granole` content.
- No keyboard traps; CTA focus move is reversible with normal scrolling.
- Colour contrast meets WCAG 2.1 AA for text and the primary CTA.
- Located text is Bosnian; the document declares `lang="bs"`.
- Automated axe audit reports zero critical issues in loaded, empty, and error states (SC-007).

## Out of scope (must not appear)

Product detail links, cart, checkout, favourites, shopper-controlled search/filter/sort controls,
pagination, recipes, about page, payments, login, and any control whose destination does not exist.
The automatic alphabetical A–Z ordering of products is required and is not an out-of-scope sort
control.
