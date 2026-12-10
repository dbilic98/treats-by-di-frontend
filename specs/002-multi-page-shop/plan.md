# Implementation Plan: Multi-Page Shop Navigation and Cart

**Branch**: `002-multi-page-shop` | **Date**: 2026-12-10 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-multi-page-shop/spec.md`

## Summary

Restructure the existing single-page Treats by DI storefront into a small multi-page shop with
private addresses. The homepage keeps the hero and becomes an introduction: up to three granola
preview cards (photo, name, weight, "Buy now" only), the existing recipes visual teaser, and the
trust strip. The complete offer moves to `/granola`, where every available product from the existing
catalog API is shown with photo, name, description, weight, price, a 1–99 quantity selector and
add-to-cart. Adding a product opens `/košarica`, a dedicated cart page with quantity changes,
removal, totals and an empty state. Recipes move to `/recepti`; About moves to `/o-nama`; unknown
addresses render a not-found page. The header, footer and visual identity stay consistent across
pages. The site language changes from Bosnian to Croatian (`lang="hr"`), including URL slugs and
all user-facing copy. React Router is added as the one justified runtime dependency. The cart
becomes an app-level provider backed by browser storage so it survives navigation and reloads. No
payment, checkout, order submission or delivery calculation is implemented.

## Technical Context

**Language/Version**: TypeScript 5.9 (strict), React 19.3, Node.js 22 LTS

**Primary Dependencies**: React 19, React DOM 19, Vite 7, `react-router-dom` 7.x (new, justified:
private URLs, deep links, Back/Forward, not-found routing, nested layout). No state library, UI kit
or CSS framework.

**Storage**: `localStorage` for the cart under the existing versioned key
`treats-by-di.cart.v1`; no server-side cart, account or order storage.

**Testing**: Vitest + React Testing Library + `@testing-library/jest-dom`; `vitest-axe` for
per-page accessibility audits. Routing tested with `MemoryRouter` and `initialEntries`. API calls
mocked at the client boundary.

**Target Platform**: Modern evergreen browsers (desktop + mobile web), static hosting with a
single-page-application fallback (unknown paths rewrite to `index.html`).

**Project Type**: Frontend-only single-page application with client-side routing.

**Performance Goals**: Complete `/granola` offer visible within 3 seconds on Fast 3G with a cold
cache (SC-012). Route-level lazy loading keeps the homepage bundle small; images keep intrinsic
dimensions and lazy loading.

**Constraints**: Croatian language (`lang="hr"`) and Croatian copy; 320 px minimum with no
horizontal scroll; WCAG 2.1 AA semantics and keyboard operation; no payment/checkout/order
controls; no invented product, recipe or brand content; existing design tokens and CSS Modules
reused.

**Scale/Scope**: Five primary pages plus not-found, six initial products, one browser-local cart;
catalog assumed small (< 100 products); no pagination.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
|-----------|------|--------|
| I. API Contract First | Reuse the existing typed `getProducts()` client and DTOs; no new endpoints or fields; no product data copied into the frontend | PASS |
| II. Component Architecture | Pages compose presentational cards, cart lines and feedback components; data fetching stays in `useProducts`; cart logic lives in one provider | PASS |
| III. Strict TypeScript | Strict mode on; typed route/page props, `CartItem`, `Recipe`, `AboutContent`; no `any`; load and content states modeled explicitly | PASS |
| IV. State Management Discipline | Cart is a genuinely cross-cutting concern shared by header, product page and cart page; one justified `CartProvider` backed by storage. No global copy of the catalog | PASS (justified) |
| V. Accessibility & Responsive | Persistent landmarks, skip link, current-page indication, focus/scroll reset per route, page titles, keyboard steppers, 320 px layouts, single money formatter | PASS |
| VI. Automated Testing | Vitest + RTL; existing tests adapted; new tests for routing, quantity, add-to-cart and cart persistence; axe on every page | PASS |
| VII. Security | No secrets; only `VITE_API_BASE_URL`; cart stores public product data only; no raw HTML injection | PASS |
| VIII. Performance | Router adds runtime weight; offset with route-level `React.lazy`, small components and lazy images. Dependency justified below | PASS (justified) |
| IX. Readable, Low-Complexity | One router, one cart provider, one data source per content type; no duplicated shop pages; small page components | PASS |
| X. Product Content Integrity | Products only from the API; recipes/about use clearly marked draft states until owner approval; no invented final content | PASS (see note) |

**Router justification (Principle VIII / Technical Constraints)**: The owner requires private
addresses per section, direct deep links, browser Back/Forward and a not-found route. A maintained
router provides these correctly; an in-house History API router was rejected because it carries
more edge-case and accessibility risk for no meaningful bundle saving. `react-router-dom` 7 tree-
shakes to the used surface, and every page except the homepage is lazily loaded. This is the
written justification required by the constitution.

**Cart provider justification (Principle IV)**: The cart is read by the header badge, written by
product cards and edited on a separate page. Passing it through props across routes would couple
every page to the cart. One provider is the smallest state that makes the cross-page values
consistent; the catalog itself is not copied into it, and cart items store only the public fields
the cart must display.

**Note on Principle X**: Recipes and About have no owner-approved Croatian content yet. They will
render clearly labelled draft/pending states, never invented final recipes, history or claims. The
existing generated recipe and About text is not reused as if it were approved. Product photos stay
on the neutral placeholder until the owner supplies files.

**Post-Phase 1 re-check**: PASS — the design adds one justified dependency, one justified
cross-cutting provider, no server-state duplication, no payment path and no invented content.

## Project Structure

### Documentation (this feature)

```text
specs/002-multi-page-shop/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── decisions.md         # Owner decisions and change record
├── contracts/
│   ├── routes.md        # Route, page, navigation and accessibility contract
│   └── cart-storage.md  # Browser cart persistence contract
├── checklists/
│   └── requirements.md
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── main.tsx                       # BrowserRouter + App
├── App.tsx                        # Providers, layout, route table
├── app/
│   ├── router/
│   │   ├── ScrollAndFocusManager.tsx  # Scroll to top, focus main, announce route
│   │   ├── PageTitle.tsx              # Croatian document titles per route
│   │   └── NotFoundPage.tsx
│   └── styles/                    # Existing tokens.css and global.css (extended only)
├── pages/
│   ├── HomePage.tsx               # Hero, 3-card preview, recipes teaser
│   ├── GranolasPage.tsx           # Full offer, search, quantity, add-to-cart
│   ├── CartPage.tsx               # Cart lines, totals, empty state
│   ├── RecipesPage.tsx            # Recipe data source + draft state
│   └── AboutPage.tsx              # Approved content or pending state
├── components/
│   ├── layout/SiteHeader.tsx      # Nav, active page, cart count
│   ├── layout/SiteFooter.tsx      # Trust strip + copyright
│   ├── hero/Hero.tsx              # Homepage only, CTA link to /granola
│   ├── home/GranolaPreview.tsx    # Up to 3 cards: photo, name, weight, Buy now
│   ├── home/RecipesTeaser.tsx     # Existing visual, no recipe cards
│   ├── products/ProductCard.tsx   # Full offer card with QuantityStepper + add
│   ├── products/QuantityStepper.tsx
│   ├── products/ProductsState.tsx # Loading/empty/error/retry wrapper
│   ├── cart/CartLine.tsx
│   ├── cart/CartEmpty.tsx
│   ├── recipes/RecipeCard.tsx
│   ├── feedback/LoadingState.tsx
│   ├── feedback/EmptyState.tsx
│   ├── feedback/ErrorState.tsx
│   └── trust/TrustStrip.tsx
├── content/
│   ├── heroCopy.ts                # Croatian approved hero copy
│   ├── trustMessages.ts           # Croatian verified messages
│   ├── recipes.ts                 # Typed source; marked draft entries only
│   └── aboutContent.ts            # null/pending until approved
├── features/
│   ├── cart/
│   │   ├── CartProvider.tsx       # Context + storage sync
│   │   ├── cartStorage.ts         # Read/write/validate versioned key
│   │   ├── types.ts               # CartItem
│   │   └── useCart.ts             # Typed consumer hook
│   └── products/                  # Existing client, mapping, sorting, useProducts
└── lib/
    ├── formatMoney.ts             # Unchanged `13,00 KM`
    ├── sortProducts.ts            # Unchanged A–Z
    └── normalizeText.ts           # Unchanged search normalization
```

**Structure Decision**: Pages live under `pages/`, shared chrome under `components/layout/`, and
feature logic stays in `features/`. Content that needs owner approval is isolated in `content/` so
draft status is visible in one place. The existing product API, mapping, money and sorting modules
are reused unchanged. `App.tsx` owns the route table so tests can mount it inside `MemoryRouter`.

## Language migration

- `index.html`: `lang="hr"`, Croatian title and meta description.
- `App`/layout: set `document.documentElement.lang = 'hr'`.
- Copy inventory: "korpa" → "košarica" (header label, drawer/page headings, clear action, empty
  state, add confirmation); keep already-Croatian labels such as "Naslovnica", "Granole",
  "Recepti", "O nama", "Plaćanje pouzećem", "Dostava diljem BiH", "Domaća proizvodnja",
  "Prirodni sastojci", "Dodaj u košaricu", "Pretraži proizvode".
- Page titles: `Početna`, `Granole`, `Košarica`, `Recepti`, `O nama`, `Stranica nije pronađena`,
  each suffixed with `| Treats by DI`.
- Product names and descriptions come from the API and are not translated by the frontend.
- Tests that assert `lang="bs"` or "korpa" are updated to Croatian expectations.

## Complexity Tracking

| Violation / addition | Why needed | Simpler alternative rejected |
|----------------------|------------|------------------------------|
| `react-router-dom` dependency | Private URLs, deep links, Back/Forward and not-found routing are explicit requirements | In-house History API router: more code, more edge cases, weaker maintenance |
| App-level cart provider | Header, product page and cart page must see the same live cart across routes | Prop drilling through every page; separate hook instances can drift |
| Route-level lazy loading | Keeps the router addition from inflating the initial homepage payload | Loading all pages up front: simpler but slower first paint |

No other complexity exceptions. No backend changes. No payment integration.
