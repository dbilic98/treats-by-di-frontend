# Quickstart: Multi-Page Shop Navigation and Cart

**Feature**: `002-multi-page-shop` | **Date**: 2026-12-10

## Prerequisites

- Node.js 22 LTS, npm 10+
- Catalog API reachable at `http://localhost:8080` (or set `VITE_API_BASE_URL`)
- The MySQL container and backend from `../treats-by-di-backend` running if testing live data
- No payment or checkout service is needed; none is used

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:5173/`.

## Automated checks

```bash
npm run typecheck
npm run test:run
npm run build
```

Expected: strict TypeScript passes, all tests pass, production build succeeds.

## Manual validation

### V1 — Routes and deep links

Visit each address directly in a fresh tab and reload it:

| Address | Expected |
|---------|----------|
| `/` | Hero, three granola previews, recipes teaser, trust footer |
| `/granola` | Full offer with descriptions, prices, quantity, add-to-cart |
| `/košarica` | Cart or empty state |
| `/recepti` | Recipe page with marked draft/template content |
| `/o-nama` | About page with marked pending state |
| `/nepostoji` | Not-found page with recovery links |

Also use browser Back and Forward between pages; the correct page, title and scroll position must
be restored.

### V2 — Language

- Document language is `hr`.
- All visible UI copy is Croatian.
- URLs use `/granola`, `/košarica`, `/recepti`, `/o-nama`.
- Page titles are Croatian and change per route.

### V3 — Homepage preview

- Exactly up to three granola cards are shown.
- Each card shows image, name, weight and "Kupi odmah" only.
- No price and no description appears on a preview card.
- If the catalog has fewer than three products, all available ones are shown.
- "Kupi odmah" opens `/granola`, scrolls to the chosen product and highlights it.

### V4 — Granola page

- Every available product appears once, A–Z, with image, name, description, weight and price.
- Unavailable products do not appear.
- Quantity starts at 1 and can be raised to 99 but not beyond.
- Search filters by name and description, ignores case and diacritics, and shows a no-results
  state with a clear action.
- Loading, empty and error states are distinct; retry works after the API returns.

### V5 — Add to cart

1. Set a product quantity to 3.
2. Activate "Dodaj u košaricu".
3. Confirm the cart page opens and contains exactly 3 units of that product.
4. Add the same product again with quantity 2; confirm the quantity becomes 5 (clamped at 99).

### V6 — Cart page

- Only selected products appear, with quantity, unit price and total.
- Increasing/decreasing quantity updates the total immediately; decreasing from 1 removes the line.
- Remove deletes the line.
- Empty cart shows a message and a working link back to `/granola`.
- No payment, checkout or order button appears anywhere.

### V7 — Persistence

Add products, navigate to `/recepti`, then to `/košarica`; the selection is unchanged. Reload the
browser; the selection is still there. Clear browser storage; the cart is empty and the page does
not crash.

### V8 — Recipes and About pending content

- `/recepti` shows the page layout with a visible "Predložak — čeka odobrenje" marker and no
  invented recipe presented as final.
- `/o-nama` shows a visible pending-content state and no invented brand history or claims.
- Adding a valid entry to `src/content/recipes.ts` makes it appear without layout changes.

### V9 — Responsive and accessibility

- At 320 px, every page has no horizontal scroll; steppers, totals and nav remain usable.
- Keyboard-only: skip link, nav, search, steppers, add-to-cart, cart link and remove are operable.
- Focus is visible; the current nav item is announced; the cart control's accessible name includes
  the count.
- The page title, `<main>` focus and scroll reset happen on every route change.
- Run an automated axe audit on every page; zero critical issues.

### V10 — Performance

On a cold cache with Fast 3G throttling, the complete `/granola` offer (all cards and images) must
be visible within 3 seconds.

## Production hosting

The app uses history-based client routing. Configure the host to rewrite unknown paths to
`index.html` so `/granola`, `/košarica`, `/recepti` and `/o-nama` work on direct load. `vite
preview` already does this locally.

## Scope reminders

- No checkout, card payment, Monri integration, order submission or delivery calculation.
- No invented products, recipes or brand copy.
- Product data comes only from the backend catalog.
- Product photos remain the neutral placeholder until the owner supplies real files.
