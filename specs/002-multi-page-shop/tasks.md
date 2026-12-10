---
description: "Task list for the multi-page shop navigation and cart"
---

# Tasks: Multi-Page Shop Navigation and Cart

**Input**: Design documents from `/specs/002-multi-page-shop/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md), [decisions.md](./decisions.md)

**Tests**: Included because the frontend constitution (Principle VI) requires automated Vitest + React Testing Library coverage, and the owner explicitly asked to keep existing tests and add navigation, cart and quantity tests.

**Organization**: Tasks are grouped by user story. Each story builds on the shared router, layout and cart foundation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1–US5 map to the user stories in `spec.md`
- Every task includes an exact file path

## Path Conventions

Single frontend project at the repository root: `src/`, `public/`, config files at root. Tests are colocated as `src/**/*.test.ts(x)`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Add the justified router dependency, switch metadata and language, and prepare shared styles/tests.

- [X] T001 Install `react-router-dom@^7.18.7` and update `package.json` / `package-lock.json`; no other runtime dependency (plan.md, research.md R1)
- [X] T002 Update `index.html`: `<html lang="hr">`, Croatian title, meta description and theme color; keep the viewport tag
- [X] T003 [P] Extend `src/app/styles/global.css` with shared page, stepper, cart and preview primitives needed by the new pages, reusing `tokens.css` variables (no redesign)
- [X] T004 [P] Migrate existing visible copy to Croatian in `src/content/heroCopy.ts`, `src/content/trustMessages.ts`, `src/components/layout/SiteHeader.tsx`, `src/components/products/*`, `src/components/feedback/*`, `src/components/cart/*` and tests; "korpa" → "košarica"
- [X] T005 [P] Add a router-aware test render helper in `src/test/renderWithRouter.tsx` that wraps UI in `MemoryRouter` with configurable `initialEntries`
- [X] T006 [P] Update `src/test/setup.ts` to clear the cart key and any router state between tests (keep existing cleanup and localStorage reset)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Router shell, shared chrome, cart provider and quantity control required by every story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T007 Define `CartItem` and the cart operation types in `src/features/cart/types.ts` per `data-model.md` §CartItem
- [X] T008 Implement read/validate/write for `treats-by-di.cart.v1` in `src/features/cart/cartStorage.ts` per `contracts/cart-storage.md`: drop invalid entries, clamp 1–99, merge duplicates, ignore storage failures; add `src/features/cart/cartStorage.test.ts`
- [X] T009 Implement `CartProvider` and `useCart` in `src/features/cart/CartProvider.tsx` and `src/features/cart/useCart.ts` with `items`, `addItem(product, quantity)`, `setQuantity`, `removeItem`, `clear`, derived `count` and `totalValue`
- [X] T010 [P] Add `src/features/cart/useCart.test.tsx` covering add, merge, quantity clamp, removal, clear, derived total and persistence across remounts
- [X] T011 [P] Create the shared route/title map in `src/app/router/routes.ts`: `/`, `/granola`, `/košarica`, `/recepti`, `/o-nama`, `*`, Croatian page titles per `contracts/routes.md`
- [X] T012 [P] Implement `src/app/router/ScrollAndFocusManager.tsx`: scroll to top, focus `<main>` (tabIndex -1) and update the polite route announcement on pathname change; ignore hash-only changes
- [X] T013 [P] Implement `src/app/router/PageTitle.tsx` to set the Croatian document title from the route map
- [X] T014 [P] Implement `src/app/router/NotFoundPage.tsx` with recovery links to `/` and `/granola`, keeping header/footer
- [X] T015 Build `src/components/layout/SiteFooter.tsx` around the existing `TrustStrip` and copyright, shared by all pages
- [X] T016 Refactor `src/components/layout/SiteHeader.tsx`: `NavLink` navigation with `aria-current`, brand link to `/`, cart link to `/košarica` with accessible count, remove the header search panel and favourites; add `src/components/layout/SiteHeader.test.tsx`
- [X] T017 Build `src/components/products/QuantityStepper.tsx` (buttons with accessible names, min 1, max 99, labelled value) and `src/components/products/QuantityStepper.test.tsx`
- [X] T018 Compose the app shell in `src/App.tsx`: `CartProvider`, skip link, header, `<main>` with focus target, lazy `Routes`, footer, route manager; update `src/main.tsx` to wrap `App` in `BrowserRouter`
- [X] T019 Add a smoke test for the shell in `src/App.test.tsx`: header/footer on every route, skip link, `lang="hr"`, cart count, unknown route shows not-found

**Checkpoint**: Router, language, cart provider, shared chrome and quantity control are ready.

---

## Phase 3: User Story 1 - Homepage introduces the shop and routes to its parts (Priority: P1) 🎯 MVP

**Goal**: Keep the hero on `/`, show up to three granola previews with photo/name/weight/Buy now only, keep the recipes teaser without recipe cards, remove the About section, and link every CTA to a real page.

**Independent Test**: Open `/`; the hero CTA opens `/granola`; preview cards show no price/description; "Kupi odmah" opens `/granola` at the chosen product; the recipes CTA opens `/recepti`; no About section renders.

### Tests for User Story 1

- [X] T020 [P] [US1] Test the homepage preview in `src/components/home/GranolaPreview.test.tsx`: up to three products, image/name/weight only, no price/description, fewer-than-three case, empty/error states
- [X] T021 [P] [US1] Test `ProductPreviewCard` in `src/components/home/ProductPreviewCard.test.tsx`: fields, "Kupi odmah" link, `#proizvod-<id>` target, no buttons
- [X] T022 [P] [US1] Test the recipes teaser in `src/components/home/RecipesTeaser.test.tsx`: existing visual, CTA to `/recepti`, no recipe cards
- [X] T023 [US1] Test `HomePage` in `src/pages/HomePage.test.tsx`: hero + preview + teaser order, hero CTA href `/granola`, no About section, Croatian heading
- [X] T024 [US1] Extend `src/App.test.tsx` for `/`: active "Naslovnica", title `Početna | Treats by DI`, and navigation to each CTA route

### Implementation for User Story 1

- [X] T025 [P] [US1] Build `src/components/home/ProductPreviewCard.tsx` and its CSS module: photo, name, weight, "Kupi odmah" link; no price, description, favourite or quantity
- [X] T026 [P] [US1] Build `src/components/home/GranolaPreview.tsx`: `useProducts`, A–Z first three, loading/empty/error/retry, heading and link to `/granola`
- [X] T027 [P] [US1] Build `src/components/home/RecipesTeaser.tsx` from the existing recipes visual, with a link to `/recepti` and no recipe list
- [X] T028 [US1] Build `src/pages/HomePage.tsx`: existing `Hero`, `GranolaPreview`, `RecipesTeaser`; no About section
- [X] T029 [US1] Change `src/components/hero/Hero.tsx` CTA to a router link to `/granola` while keeping the existing visual and focus-friendly behavior; update `src/components/hero/Hero.test.tsx`
- [X] T030 [US1] Wire `/` to `HomePage` in `src/App.tsx` and remove the old in-page `ProductsSection`, `RecipesSection` and `AboutSection` composition from the homepage

**Checkpoint**: US1 works independently; the homepage is a genuine introduction.

---

## Phase 4: User Story 2 - Browse the full offer and add products to the cart (Priority: P1)

**Goal**: `/granola` shows every available product from the API with description, price, quantity and add-to-cart; search filters; add redirects to `/košarica`; "Buy now" highlights the chosen product.

**Independent Test**: Open `/granola` directly; all available products appear with full details; choose quantity 3, add, and land on `/košarica` with 3 units; search "orasi" filters correctly.

### Tests for User Story 2

- [X] T031 [P] [US2] Test `src/components/products/ProductCard.test.tsx`: full fields, quantity stepper, add callback with chosen quantity, no favourite, image fallback
- [X] T032 [P] [US2] Test `src/pages/GranolasPage.test.tsx`: all available products, A–Z, loading/empty/error/retry, search and no-results, Croatian title
- [X] T033 [P] [US2] Test add-to-cart redirect and quantity in `src/pages/GranolasPage.test.tsx`: choose 3 → cart contains 3 and route is `/košarica`
- [X] T034 [P] [US2] Test hash highlighting in `src/pages/GranolasPage.test.tsx`: `#proizvod-<id>` scrolls/highlights and focuses the matching heading; unknown id is ignored
- [X] T035 [US2] Test that `/granola` renders on direct entry and reload in `src/App.test.tsx` (route-aware render)

### Implementation for User Story 2

- [X] T036 [P] [US2] Refactor `src/components/products/ProductCard.tsx` for the full offer: image, name, description, weight, price, `QuantityStepper`, "Dodaj u košaricu"; remove favourite
- [X] T037 [P] [US2] Build `src/components/products/GranolaSearch.tsx` (labelled search, result count, clear action, no-results state) using `normalizeText`
- [X] T038 [US2] Build `src/pages/GranolasPage.tsx`: `useProducts`, search state, grid, add handler (`cart.addItem` then `navigate('/košarica')`), hash highlight/focus effect
- [X] T039 [US2] Extract or reuse the existing loading/empty/error/retry rendering in `src/components/products/ProductsState.tsx` and use it on `/granola` and the homepage preview
- [X] T040 [US2] Wire `/granola` to `GranolasPage` in `src/App.tsx` and remove the old `ProductsSection` from the homepage path
- [X] T041 [US2] Ensure the full offer keeps `formatMoney` output, A–Z order, availability filtering and the existing 10 s timeout/error handling

**Checkpoint**: US2 works independently; shopping is possible from `/granola`.

---

## Phase 5: User Story 3 - Review and edit the cart (Priority: P1)

**Goal**: `/košarica` shows only selected products with quantity, unit price, line totals and total; quantity changes and removal work; empty state links back; cart survives navigation and reload.

**Independent Test**: Add two products, navigate away and back, change one quantity, remove the other, reload the page; values persist and the total is correct.

### Tests for User Story 3

- [X] T042 [P] [US3] Test `src/pages/CartPage.test.tsx`: populated lines, quantity stepper, unit price, line total, grand total, removal
- [X] T043 [P] [US3] Test `src/pages/CartPage.test.tsx`: decreasing from 1 removes the line; maximum 99; no payment/checkout controls
- [X] T044 [P] [US3] Test `src/pages/CartPage.test.tsx`: empty state message and working link to `/granola`
- [X] T045 [P] [US3] Test cart persistence across route navigation and remount in `src/features/cart/CartProvider.test.tsx`
- [X] T046 [US3] Test the end-to-end add → cart flow in `src/App.test.tsx` using the router helper

### Implementation for User Story 3

- [X] T047 [P] [US3] Build `src/components/cart/CartLine.tsx` and CSS module: image, name, weight, unit price, `QuantityStepper`, line total, remove
- [X] T048 [P] [US3] Build `src/components/cart/CartSummary.tsx` with item count, total and no payment action
- [X] T049 [P] [US3] Build `src/components/cart/CartEmpty.tsx` with the empty message and a link/button to `/granola`
- [X] T050 [US3] Build `src/pages/CartPage.tsx`: provider data, line list, summary, empty state, Croatian title
- [X] T051 [US3] Wire `/košarica` to `CartPage` in `src/App.tsx`; remove `CartDrawer` and its open/close state from the shell
- [X] T052 [US3] Verify the header cart link/count updates immediately after add, quantity change, removal and clear

**Checkpoint**: US3 works independently; the cart is a real page and survives navigation.

---

## Phase 6: User Story 4 - Read recipes on a dedicated page (Priority: P2)

**Goal**: `/recepti` renders recipes from one source with photo, name, ingredients and preparation; draft content is clearly marked; adding an entry needs no layout change.

**Independent Test**: Open `/recepti` directly; the template recipe shows the four required parts with a visible draft marker; adding a second valid entry to the source makes it appear.

### Tests for User Story 4

- [X] T053 [P] [US4] Test `src/content/recipes.test.ts`: approved/draft entries have required fields; no empty required lists; ids unique
- [X] T054 [P] [US4] Test `src/components/recipes/RecipeCard.test.tsx`: image, title, ingredients, preparation, draft badge, image fallback
- [X] T055 [P] [US4] Test `src/pages/RecipesPage.test.tsx`: renders all entries, pending state for an empty source, Croatian title
- [X] T056 [US4] Test that the homepage teaser links to `/recepti` and that no recipe cards render on `/` in `src/App.test.tsx`

### Implementation for User Story 4

- [X] T057 [P] [US4] Create `src/content/recipes.ts` with the typed `Recipe` model, one clearly marked draft/template entry and a comment showing how to add approved entries
- [X] T058 [P] [US4] Build `src/components/recipes/RecipeCard.tsx` and CSS module with image, title, ingredients, preparation and draft badge
- [X] T059 [US4] Build `src/pages/RecipesPage.tsx` with the page intro, entry list and pending-content state
- [X] T060 [US4] Wire `/recepti` to `RecipesPage` in `src/App.tsx`; replace the old homepage `RecipesSection`

**Checkpoint**: US4 works independently; recipe content is honest and extensible.

---

## Phase 7: User Story 5 - Learn about the brand on a dedicated page (Priority: P3)

**Goal**: `/o-nama` is reachable from the nav and shows only approved brand content, or a clearly marked pending state.

**Independent Test**: Open `/o-nama` directly and from the header; the page opens and shows a pending-content panel, with no invented history or claims.

### Tests for User Story 5

- [X] T061 [P] [US5] Test `src/pages/AboutPage.test.tsx`: pending state by default, approved content when supplied, Croatian title
- [X] T062 [US5] Test the About nav link and active state in `src/components/layout/SiteHeader.test.tsx`

### Implementation for User Story 5

- [X] T063 [P] [US5] Create `src/content/aboutContent.ts` typed to `data-model.md` §AboutContent; export `null`/pending until approved Croatian text exists
- [X] T064 [US5] Build `src/pages/AboutPage.tsx` with the pending panel and an approved-content branch
- [X] T065 [US5] Wire `/o-nama` to `AboutPage` in `src/App.tsx`; remove the old homepage `AboutSection`

**Checkpoint**: All five stories work; every primary nav item has a real page.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsive behavior, content integrity, performance, documentation and end-to-end validation.

- [X] T066 [P] Update `src/test/a11y.test.tsx` to audit every route (`/`, `/granola`, `/košarica`, `/recepti`, `/o-nama`, not-found) with mocked catalog states (SC-008)
- [X] T067 [P] Add a content-integrity test in `src/test/content.test.ts`: no card-payment/checkout strings; recipes/about are draft/pending; no hard-coded product arrays in `src/`
- [X] T068 [P] Add a language test in `src/App.test.tsx`: `lang="hr"`, Croatian titles per route, no "korpa" in rendered copy, URLs use `/košarica` etc.
- [ ] T069 Verify 320 px and desktop layouts for every page; fix overflow, stepper and cart-line issues in `src/app/styles/global.css` and component CSS modules (SC-009)
- [ ] T070 Verify keyboard and focus behavior across route changes, steppers, search, add, remove and not-found recovery (SC-008)
- [ ] T071 Measure the complete `/granola` offer under Fast 3G cold cache against the 3 s ceiling; record the result in `specs/002-multi-page-shop/validation.md` (SC-012)
- [X] T072 [P] Update `README.md`: routes, Croatian language, cart behavior, content policy (recipes/about drafts), placeholder images, SPA deep-link hosting requirement, commands
- [X] T073 [P] Document the production rewrite/fallback requirement in `README.md` and `specs/002-multi-page-shop/quickstart.md` (FR-002, research.md R13)
- [X] T074 Remove obsolete components/files no longer used (`src/components/cart/CartDrawer.tsx`, homepage `ProductsSection` usage, `RecipesSection`, `AboutSection` if unused) and update imports
- [X] T075 Run `npm run typecheck`, `npm run test:run` and `npm run build`; confirm no secrets and no payment code in `dist/`
- [ ] T076 Execute `quickstart.md` V1–V10 and record results in `specs/002-multi-page-shop/validation.md`
- [X] T077 Review the final diff against the constitution: API-first, component boundaries, strict types, accessibility, testing, security, performance, content integrity

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup; blocks all stories.
- **US1 (Phase 3)**: After Foundation. Homepage only.
- **US2 (Phase 4)**: After Foundation. Uses the cart provider and quantity stepper.
- **US3 (Phase 5)**: After US2 in practice (needs the add flow), but its page tests can run once the provider exists.
- **US4 (Phase 6)**: After Foundation; independent of shopping.
- **US5 (Phase 7)**: After Foundation; independent of shopping.
- **Polish (Phase 8)**: After all desired stories.

### User Story Dependencies

- **US1 (P1)**: none beyond Foundation.
- **US2 (P1)**: needs `CartProvider` and `QuantityStepper` (Foundation); independent of US1.
- **US3 (P1)**: needs the provider and `QuantityStepper`; the add-to-cart flow comes from US2.
- **US4 (P2)**: none beyond Foundation.
- **US5 (P3)**: none beyond Foundation.

### Within Each User Story

- Tests before implementation.
- Content/model before components; components before page; page before route wiring.
- Reuse existing product client, mapping, money, sorting and normalization.

### Parallel Opportunities

- Setup: T003–T006 in parallel after T001–T002.
- Foundation: T010–T014 in parallel; T015–T017 in parallel after the provider; T018–T019 last.
- US1: T020–T022 in parallel; T025–T027 in parallel; T028–T030 sequential.
- US2: T031–T035 in parallel; T036–T037 in parallel; T038–T041 sequential.
- US3: T042–T045 in parallel; T047–T049 in parallel; T050–T052 sequential.
- US4: T053–T056 in parallel; T057–T058 in parallel; T059–T060 sequential.
- US5: T061–T062 in parallel; T063 then T064–T065.
- Polish: T066–T068 and T072–T073 in parallel.

---

## Parallel Example: User Story 2

```bash
Task: "Test ProductCard in src/components/products/ProductCard.test.tsx"
Task: "Test GranolasPage in src/pages/GranolasPage.test.tsx"
Task: "Test add-to-cart redirect and quantity in src/pages/GranolasPage.test.tsx"
Task: "Test hash highlighting in src/pages/GranolasPage.test.tsx"
```

```bash
Task: "Refactor ProductCard in src/components/products/ProductCard.tsx"
Task: "Build GranolaSearch in src/components/products/GranolaSearch.tsx"
```

---

## Implementation Strategy

### MVP First

1. Phase 1 → Phase 2.
2. US1 → homepage with real routes.
3. US2 → full offer with quantity and add.
4. US3 → cart page.
5. Validate the full browse → add → cart path.

### Incremental Delivery

1. Router + shared chrome + Croatian language.
2. Homepage introduction.
3. Full offer + search + quantity.
4. Cart page + persistence.
5. Recipes page.
6. About page.
7. Accessibility, performance and quickstart validation.

---

## Notes

- Keep existing tests where behavior is unchanged; update assertions for Croatian copy and the new routes.
- Do not duplicate granola data; the preview and full offer use `getProducts()` and `useProducts`.
- Do not add payment, checkout, order or delivery-calculation controls.
- Do not invent recipes or brand copy; keep the draft/pending markers visible.
- The production host must rewrite unknown paths to `index.html`.
- [P] tasks touch different files and have no incomplete dependency.
