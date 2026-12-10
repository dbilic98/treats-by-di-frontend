# Validation: Multi-Page Shop Navigation and Cart

**Feature**: `002-multi-page-shop` | **Date**: 2026-12-10

## Automated checks

| Check | Command | Result |
|-------|---------|--------|
| Strict TypeScript | `npm run typecheck` | Pass |
| Test suite | `npm run test:run` | Pass — 88 tests across 23 files |
| Production build | `npm run build` | Pass |
| Per-page accessibility | `src/test/a11y.test.tsx` | Pass — axe, zero violations |
| Bundle output | `vite build` | 280.38 kB JS (89.65 kB gzip) for the homepage shell; `/granola`, `/košarica`, `/recepti`, `/o-nama` and not-found stay in separate route chunks |

The axe audit runs on `/`, `/granola`, `/košarica`, `/recepti`, `/o-nama`,
unknown addresses, and the empty/error catalog states. Colour contrast is
disabled in jsdom because it has no layout engine; it is covered by the design
token review.

## Deep-link check (dev server)

Every private address returns `200` from the Vite dev server, confirming the
single-page fallback:

| Address | Status |
|---------|--------|
| `/` | 200 |
| `/granola` | 200 |
| `/košarica` | 200 |
| `/recepti` | 200 |
| `/o-nama` | 200 |
| `/nepostoji` | 200 (renders the not-found page) |

## Behaviour covered by tests

- Homepage shows the hero, up to three preview cards with only photo, name,
  weight and "Kupi odmah", and the recipes teaser without recipe cards.
- Preview cards expose no price or description.
- "Kupi odmah" targets `/granola#proizvod-<id>`; the granola page scrolls to,
  highlights and focuses the matching heading.
- The granola page lists every available product alphabetically with
  description, weight and price, and filters by name/description.
- Quantity starts at 1, can reach 99, and the chosen quantity is added to the
  cart.
- Adding redirects to `/košarica`; the cart shows only selected products with
  quantities, unit prices, line totals and the grand total.
- Quantity changes update the total; decreasing below one removes the line;
  removal and clearing work.
- The empty cart links back to `/granola`.
- The cart survives navigation and remounts through browser storage.
- Unknown addresses render the not-found page with recovery links.
- Croatian titles and `lang="hr"` are applied on every page; no "korpa" copy is
  rendered.
- Recipes and About show marked draft/pending states, never invented final
  content.
- No payment, card, checkout or order controls are rendered.

## Still requires owner or browser review

| Item | Why |
|------|-----|
| 320 px visual review of every page | jsdom cannot measure layout or overflow |
| Fast 3G cold-cache timing (SC-012) | needs browser throttling and network profiling |
| Keyboard-only walkthrough in a real browser | focus order is asserted in tests, but not visual focus rendering |
| Approved Croatian recipe and About text | owner content still pending; the pages are marked accordingly |
| Real product photos | placeholder remains until owner files are supplied |
