# Treats by DI — frontend

Multi-page shop for the Treats by DI granola brand. The homepage introduces the
shop; the complete offer, cart, recipes and about page each have their own
private address. The site language is Croatian (`lang="hr"`). There is no
checkout or payment processing: cash on delivery is the only payment method
shown.

## Stack

- React 19 + TypeScript 5 (strict)
- Vite 7
- React Router 7 (`react-router-dom`)
- CSS Modules with shared design tokens
- Vitest + React Testing Library + `vitest-axe`
- No state library, UI kit or CSS framework

## Routes

| Address | Page |
|---------|------|
| `/` | Homepage: hero, up to three granola previews, recipes teaser |
| `/granola` | Complete offer with descriptions, prices, quantity and add-to-cart |
| `/košarica` | Cart page with quantities, removal, totals and empty state |
| `/recepti` | Recipes from one data source, with draft markers |
| `/o-nama` | About, currently a marked pending-content state |
| `*` | Not-found page with recovery links |

Both "Pogledaj granole" and "Kupi odmah" open `/granola`. A homepage "Kupi odmah"
link targets `/granola#proizvod-<id>` so the chosen product is scrolled to,
highlighted and focused.

## Requirements

- Node.js 22 LTS
- npm 10+
- The catalog API (`treats-by-di-backend`) running and reachable, or a local mock

## Setup

```bash
npm install
cp .env.example .env.local
```

`.env.local`:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

`VITE_API_BASE_URL` is public configuration. Never put secrets in `VITE_*`
variables; they are bundled into the browser build.

## Commands

```bash
npm run dev            # dev server at http://localhost:5173
npm test               # Vitest in watch mode
npm run test:run       # one test run
npm run test:coverage  # coverage report
npm run typecheck      # TypeScript check
npm run build          # type check + static build in dist/
npm run preview        # serve the production build
```

## Production hosting

The app uses history-based client routing. The production host must rewrite
unknown paths to `index.html` so direct links such as `/granola`, `/košarica`,
`/recepti` and `/o-nama` work on a cold load. `vite dev` and `vite preview`
already provide this fallback.

## Cart

- The cart is stored in the browser under `treats-by-di.cart.v1`.
- Add-to-cart uses the selected quantity (1–99), then opens `/košarica`.
- Quantities can be changed or the line removed on the cart page.
- The selection survives navigation and reload.
- The cart stores only a public snapshot of the selected product. There is no
  account, server cart, checkout, order submission or delivery calculation.

## Content policy

### Trust strip

The strip renders only entries from `src/content/trustMessages.ts`. Every entry
must be explicitly confirmed by the shop owner. Do not add card-payment claims;
cash on delivery is the only confirmed payment method. If the list is empty, the
strip is not rendered.

### Hero copy

Approved Croatian hero copy lives in `src/content/heroCopy.ts`. Do not change the
wording or add claims such as "handmade" or "homemade" without owner approval.

### Recipes and About

- `src/content/recipes.ts` is the single recipe source. Entries with
  `status: 'draft'` carry a visible "Predložak — čeka odobrenje" badge. Add an
  approved entry with `status: 'approved'` to publish it; no layout change is
  needed.
- `src/content/aboutContent.ts` exports `null` until the owner supplies approved
  Croatian text. `/o-nama` then shows a clearly marked pending state and only
  the already-verified trust messages.
- Never publish invented recipes, brand history, values or claims.

### Product images

The catalog API exposes no images. Temporary owner-supplied files live in
`public/images/products/` and are mapped by normalized product name in
`src/features/products/productImage.ts`. Unmapped or failed images fall back to
`public/images/products/placeholder.svg`.

## Project structure

```text
src/
├── App.tsx                     # providers, layout, route table
├── main.tsx                    # BrowserRouter entry point
├── app/
│   ├── router/                 # route map, titles, scroll/focus, not-found
│   └── styles/                 # tokens, global styles, shared page styles
├── pages/                      # Home, Granolas, Cart, Recipes, About
├── components/                 # layout, hero, home, products, cart, recipes
├── content/                    # approved copy and draft recipe/about sources
├── features/
│   ├── cart/                   # provider, storage, types
│   └── products/               # typed API client, mapping, useProducts hook
└── lib/                        # money formatting, sorting, normalization
```

## Accessibility

- One `<h1>` per page, semantic landmarks and a skip link to the main content
- Current navigation item marked with `aria-current="page"`
- Cart control's accessible name includes the item count
- Route changes update the document title, scroll position and focus
- Keyboard-operable quantity steppers, search, add, remove and navigation
- Visible focus styles and WCAG AA contrast targets
- Automated axe audits for every page plus empty and error catalog states
- Responsive layout from 320 px upward with no horizontal scroll

## Tests

The suite covers routing and deep entries, navigation and active state, the
homepage preview fields, quantity selection, add-to-cart redirect, cart totals,
removal and persistence, search, draft/pending content states, Croatian titles
and per-page accessibility audits.
