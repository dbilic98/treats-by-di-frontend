# Phase 0 Research: Multi-Page Shop Navigation and Cart

**Feature**: `002-multi-page-shop` | **Date**: 2026-12-10

## R1 — Routing library

**Decision**: Use `react-router-dom` 7.x with `BrowserRouter`, `Routes` and `Route`.

**Rationale**: The feature needs real addresses, direct deep links, browser Back/Forward and a
not-found route. React Router is maintained, small after tree-shaking, and provides tested history,
link and focus-friendly primitives. It is the single new runtime dependency and is justified in
`plan.md` per the constitution.

**Alternatives considered**:
- In-house History API router: avoids the dependency but re-implements path matching, link
  handling, Back/Forward, not-found behavior and test utilities.
- Hash routing (`/#/granola`): no host rewrite needed, but produces ugly non-private-looking URLs
  and contradicts the requirement for separate private addresses.
- Multi-page Vite build: separate HTML entries would duplicate the React shell and still need
  client state for the cart; rejected as heavier.

## R2 — Route table and lazy loading

**Decision**: `/`, `/granola`, `/košarica`, `/recepti`, `/o-nama`, plus `*` for not-found. Load
every non-home page with `React.lazy` behind one `Suspense` fallback.

**Rationale**: The homepage is the most common entry point and should not download the cart,
recipes or about code. Route-level splitting keeps the router addition from inflating first paint.

**Alternatives considered**: eager imports (simpler, larger initial bundle); a single page with
sections (rejected by the requirement).

## R3 — Cart state

**Decision**: One `CartProvider` at the app root exposes `items`, `addItem(product, quantity)`,
`setQuantity`, `removeItem`, `clear`, `count` and `totalValue`. It persists to
`localStorage` under `treats-by-di.cart.v1` after every change.

**Rationale**: The header badge, product cards and cart page all read or write the cart across
routes. A provider keeps those values consistent; storage keeps them across reloads. The catalog
is not copied into the provider beyond the cart line snapshot.

**Alternatives considered**:
- Existing per-component `useCart` hook: works on remount but separate instances do not notify each
  other and the header badge can lag.
- Server cart: no API exists; out of scope.
- Session storage: lost when the tab closes; the owner asked the cart to persist between pages,
  and local storage gives the expected shop behavior.

## R4 — Cart item snapshot and validation

**Decision**: Store `id`, `name`, `priceValue`, `priceLabel`, `weightLabel`, `imageUrl` and
`quantity` per line. Validate every stored entry on read; drop invalid entries; clamp quantity to
1–99. Keep the existing key and shape where possible.

**Rationale**: There is no cart endpoint or checkout, so the cart must be self-contained. A
snapshot avoids a catalog re-fetch on the cart page and preserves what the shopper selected even if
the catalog changes. Validation prevents corrupt storage from crashing the page.

**Alternatives considered**: store only ids and re-fetch products (extra network, products can
disappear); store a server cart (does not exist).

## R5 — Add-to-cart flow and quantity

**Decision**: Each product card owns a local quantity (default 1, min 1, max 99). The add action
calls `addItem(product, quantity)` and then `navigate('/košarica')`. The cart page uses the same
stepper; decreasing from 1 removes the line.

**Rationale**: The owner explicitly wants the chosen quantity added and a redirect to the cart
page. One reusable stepper keeps the bounds and keyboard behavior consistent.

**Alternatives considered**: a global quantity store (unnecessary); a native number input (harder
to style and keep accessible); adding one unit always (contradicts the request).

## R6 — Highlighting the product from "Buy now"

**Decision**: Homepage "Buy now" links to `/granola#proizvod-<id>`. The granola page reads the hash,
scrolls the matching card into view, applies a temporary highlight class and moves focus to the
card's heading. Direct loads and Back/Forward with the hash work the same way.

**Rationale**: The hash is shareable, needs no extra state, survives reload and lets the browser
restore position. A query parameter would add parsing without benefit.

**Alternatives considered**: opening the top of the list (rejected by the owner); a modal product
detail (not requested); storing the target in router state (lost on reload).

## R7 — Homepage preview data

**Decision**: Reuse `useProducts()` and `sortProducts()`; take the first three available products.
Render a compact preview card with image, name, weight and a "Buy now" link. Show the existing
loading/empty/error feedback if the catalog is unavailable.

**Rationale**: No duplicate data source; the preview stays honest when the API fails. "Up to three"
handles catalogs with fewer products.

**Alternatives considered**: a separate preview endpoint (does not exist); hard-coded featured
products (violates content integrity); all products (owner chose three).

## R8 — Search on the granola page

**Decision**: Keep the existing normalized, diacritic-insensitive search, moved from the header to
the `/granola` page toolbar. Filter by name and description; show a result count and a clear
action; no search on other pages.

**Rationale**: Search is useful on the full offer and was explicitly kept. Moving it out of the
header avoids a control that would do nothing on recipes/about/cart pages.

## R9 — Recipes content and page

**Decision**: Define `Recipe` with `id`, `title`, `imageUrl`, `ingredients`, `preparation` and
`status`. One draft template entry is rendered with a visible "Predložak — čeka odobrenje" badge;
the page also documents where new entries go. No invented recipe is presented as final.

**Rationale**: The owner asked for a page that is easy to extend but forbade invented recipes.
A typed single source plus a marked template demonstrates the layout and data flow without
pretending to be approved content.

**Alternatives considered**: empty page (cannot verify layout); reuse the three generated recipes
(they were not owner-approved); CMS integration (out of scope).

## R10 — About content and page

**Decision**: `aboutContent.ts` exports `null` until the owner supplies approved Croatian text.
`/o-nama` renders a clearly marked pending-content panel, no invented history or claims, and keeps
the navigation link working.

**Rationale**: Content integrity outweighs having a full-looking page. The page still exists and is
testable.

**Alternatives considered**: reuse the generated About text (not approved); hide the page and
leave a dead nav link (worse UX).

## R11 — Page titles, focus and scroll on navigation

**Decision**: A small route manager sets the document title from a Croatian route map, scrolls to
the top on pathname change, moves focus to the page `<main>` (tabIndex -1), and exposes a polite
live region announcing the page name. Hash-only changes are handled by the highlight logic.

**Rationale**: Client-side routing does not reload the page, so without this the document title,
scroll position and screen-reader context go stale.

**Alternatives considered**: relying on browser defaults (wrong title and scroll); focusing the
`<h1>` directly (works, but `<main>` is a stable target on every page).

## R12 — Testing strategy

**Decision**: Mount `App` inside `MemoryRouter` with `initialEntries` for route tests. Mock
`getProducts()` at the module boundary. Add tests for: nav links and active state, direct route
rendering, not-found, homepage preview fields, add-to-cart with quantity and redirect, cart edit/
remove/empty/persistence, search, recipe/about pending states, Croatian `lang` and titles, and axe
audits for each page.

**Rationale**: Router tests stay deterministic and fast without a browser. Mocking at the client
boundary follows the constitution. Axe per page matches SC-008.

## R13 — Deep-link hosting

**Decision**: Document that production hosting must rewrite unknown paths to `index.html`. Vite
dev and preview already provide this fallback.

**Rationale**: `BrowserRouter` paths such as `/košarica` are client-side; a static host that returns
404 for them would break direct links. This is a deployment requirement, not code.

## R14 — Croatian language migration

**Decision**: Switch `lang` to `hr`, translate the visible copy, and use `/košarica` instead of
`/korpa`. Product names/descriptions remain API data. Approved claims (domestic production, natural
ingredients, cash on delivery, delivery across BiH) remain; card payment stays absent.

**Rationale**: The owner explicitly requested Croatian. Most existing copy is already valid
Croatian; the main changes are the cart noun and metadata. No new marketing claims are introduced.

**Alternatives considered**: keep Bosnian copy with Croatian URLs (mixed language, rejected);
English URLs (owner chose Croatian).
