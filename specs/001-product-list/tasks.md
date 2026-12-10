---

description: "Task list for the Treats by DI product list landing page"
---

# Tasks: Product List Landing Page

**Input**: Design documents from `/specs/001-product-list/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Included because the frontend constitution (Principle VI) requires automated Vitest + React Testing Library coverage; the spec itself did not request TDD.

**Organization**: Tasks are grouped by user story so each story is independently implementable and testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1 (P1), US2 (P2), US3 (P3)
- Every task includes an exact file path

## Path Conventions

Single-page frontend project at the repository root: `src/`, `public/`, config files at root. Tests are colocated as `src/**/*.test.ts(x)`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the React + TypeScript + Vite project and its supporting tooling.

- [X] T001 Scaffold the Vite React-TS app at the repository root: `package.json`, `tsconfig.json` (strict), `vite.config.ts`, and `index.html` with `<html lang="bs">`
- [X] T002 [P] Add and configure test tooling (Vitest, jsdom, React Testing Library, jest-dom, user-event, vitest-axe) in `vite.config.ts` and `src/test/setup.ts`
- [X] T003 [P] Create design tokens and global styles from the mockup palette/typography in `src/app/styles/tokens.css` and `src/app/styles/global.css`
- [X] T004 [P] Create `.env.example` with `VITE_API_BASE_URL` and a `.gitignore` covering `node_modules`, `dist`, and `.env.local`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared data layer, formatting, and page shell required by all stories.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T005 Define the catalog DTO types in `src/features/products/api/types.ts`, mirroring `data-model.md` §1 (`ProductDto.id`, `.name`, `.description`, `.price`, `.packageWeight`, `.available`) and `ApiErrorBody.timestamp`, `.status`, `.error`, `.message`, `.path`, `.errors` per `data-model.md` §4
- [X] T006 Implement the fetch wrapper in `src/features/products/api/client.ts`: unauthenticated `VITE_API_BASE_URL`, 10 s timeout with `AbortController`, JSON parsing, and failures normalized to `data-model.md` §4 `ApiErrorBody.message` with a user-safe fallback (`contracts/products-api.md`)
- [X] T007 Implement `getProducts` in `src/features/products/api/getProducts.ts` for `GET /api/v1/products` with `Accept: application/json`, and no credentials or `Authorization` header
- [X] T008 [P] Implement `formatMoney` in `src/lib/formatMoney.ts`, producing `data-model.md` §2 `ProductView.priceLabel` (dot decimal, exactly two decimals, no thousands separator, ` KM` suffix; FR-004 / SC-002)
- [X] T009 [P] Implement `sortProducts` in `src/lib/sortProducts.ts`: `localeCompare(name, "bs", { sensitivity: "base" })` on a copy (FR-001 / SC-009)
- [X] T010 Implement the image mapping and fallback that resolve `data-model.md` §2 `ProductView.imageUrl` and `.imageAlt` in `src/features/products/productImage.ts`, and create `public/images/products/placeholder.svg` (FR-019)
- [X] T011 Implement DTO-to-view mapping in `src/features/products/productView.ts`, producing `data-model.md` §2 `ProductView.name`, `.description`, `.priceLabel`, `.weightLabel`, `.imageUrl`, `.imageAlt`, and applying `data-model.md` §5 rules to `ProductDto.name`, `.description`, `.price`, `.packageWeight`, `.available`: drop invalid rows, keep valid ones (FR-003, FR-010)
- [X] T012 Implement the `useProducts` state machine in `src/features/products/useProducts.ts` using the `ProductsState` union and transitions from `data-model.md` §3, including retry, abort on unmount, and error only when rows were returned but none are valid (an empty array is the empty state) (FR-006, FR-008, FR-009, FR-010)
- [X] T013 [P] Create the verified trust content module in `src/content/trustMessages.ts` with only cash on delivery, typed by `data-model.md` §6 `TrustMessage.id`, `.label`, `.detail`, `.icon` (FR-020, FR-020a)
- [X] T014 Create the page shell in `src/App.tsx` and `src/main.tsx`: `<header>`, `<main>`, skip link, `lang="bs"`, and the landmark structure in `contracts/page-ui.md` (FR-013, FR-022)

**Checkpoint**: Foundation ready — user stories can now be implemented.

---

## Phase 3: User Story 1 - Browse available granola products (Priority: P1) 🎯 MVP

**Goal**: Render the alphabetically sorted grid of available products with image, name, description, formatted price, and weight, including a loading indication.

**Independent Test**: Open `/` against a catalog with available and unavailable products; only available products appear, sorted A–Z, each with image, name, description, `NN.NN KM` price, and `NNN g` weight; a loading state is shown while the request is pending.

### Tests for User Story 1

- [X] T015 [P] [US1] Test `formatMoney` cases (13, 13.5, 1250) for `ProductView.priceLabel` in `src/lib/formatMoney.test.ts`
- [X] T016 [P] [US1] Test `sortProducts` with unsorted input and Bosnian diacritics in `src/lib/sortProducts.test.ts`
- [X] T017 [P] [US1] Test `productView` mapping, rejection of invalid rows, and retention of valid rows alongside invalid ones in `src/features/products/productView.test.ts`
- [X] T018 [P] [US1] Test `ProductCard` renders `ProductView.name`, `.description`, `.priceLabel`, `.weightLabel`, `.imageUrl`, and `.imageAlt` in `src/components/products/ProductCard.test.tsx`
- [X] T019 [US1] Test `ProductsSection` loading and success states with a mocked `getProducts` in `src/components/products/ProductsSection.test.tsx`
- [X] T020 [P] [US1] Test the catalog is public: `getProducts` sends no `Authorization` header and no credentials in `src/features/products/api/getProducts.test.ts`

### Implementation for User Story 1

- [X] T021 [P] [US1] Build `src/components/products/ProductCard.tsx` from `data-model.md` §2 `ProductView.name`, `.description`, `.priceLabel`, `.weightLabel`, `.imageUrl`, and `.imageAlt` (lazy image with dimensions and `onError` fallback; not a link, no buttons)
- [X] T022 [P] [US1] Build `src/components/feedback/LoadingState.tsx` with `aria-busy` and polite status text
- [X] T023 [US1] Build the products section in `src/components/products/ProductsSection.tsx` with `id="granole"`, a focusable heading, and the responsive card grid (FR-012)
- [X] T024 [US1] Wire `useProducts` into the products section and mount it inside the page shell in `src/App.tsx`

**Checkpoint**: US1 is functional and independently testable — usable MVP storefront.

---

## Phase 4: User Story 2 - Understand the catalog state when nothing can be shown (Priority: P2)

**Goal**: Distinct empty and error states, with a working retry that recovers without a page reload.

**Independent Test**: Load `/` with an empty catalog → empty message inside the products section; stop the API → error message with retry; restore the API and retry → grid appears without reload.

### Tests for User Story 2

- [X] T025 [P] [US2] Extend `ProductsSection` tests for empty state, error state, retry recovery, and "invalid rows with no valid rows remaining" in `src/components/products/ProductsSection.test.tsx`

### Implementation for User Story 2

- [X] T026 [P] [US2] Build `src/components/feedback/EmptyState.tsx` with `role="status"` and distinct Bosnian copy (FR-007)
- [X] T027 [P] [US2] Build `src/components/feedback/ErrorState.tsx` with `role="alert"` and a keyboard-reachable retry button (FR-008)
- [X] T028 [US2] Integrate empty/error/retry rendering into `src/components/products/ProductsSection.tsx` without duplicating server data (FR-009, FR-010)

**Checkpoint**: US1 and US2 both work independently.

---

## Phase 5: User Story 3 - Get oriented on a brand-led landing page (Priority: P3)

**Goal**: Brand header, hero with approved copy and an anchor CTA that moves focus to the products heading, data-driven trust strip, and no dead controls.

**Independent Test**: Open `/`; header, hero, and products section render in order; the CTA reaches `#granole` and focuses its heading via keyboard; the trust strip shows only cash on delivery and disappears when the list is empty; no cart/favourites/search/recipes/about controls exist; the page is Bosnian with no unapproved claims.

### Tests for User Story 3

- [X] T029 [P] [US3] Test the hero renders owner-approved Bosnian copy and that the CTA moves focus to the products heading in `src/components/hero/Hero.test.tsx`
- [X] T030 [P] [US3] Test `TrustStrip` renders only verified entries and renders nothing for an empty list in `src/components/trust/TrustStrip.test.tsx`
- [X] T031 [US3] Test page composition in `src/App.test.tsx`: section order, `lang="bs"`, no dead controls, no sign-in prompt or protected catalog call, and rendering at the root path (`/`) with no client-side router (SC-012, FR-014, FR-016, FR-022)

### Implementation for User Story 3

- [X] T032 [P] [US3] Create the owner-approved hero copy module in `src/content/heroCopy.ts` (factual Bosnian copy; no "handmade"/"homemade" claim; content remains `TODO(owner-approval)` until the owner supplies it) typed by `data-model.md` §7 `HeroCopy.headline`, `.supporting`, `.ctaLabel` (FR-017, SC-015)
- [X] T033 [P] [US3] Build `src/components/layout/SiteHeader.tsx` with the shop name only (no nav, search, cart)
- [X] T034 [P] [US3] Build `src/components/hero/Hero.tsx` using `src/content/heroCopy.ts`, with a real `#granole` anchor that scrolls and focuses the products heading, honouring `prefers-reduced-motion` (FR-018)
- [X] T035 [P] [US3] Build `src/components/trust/TrustStrip.tsx` that maps `src/content/trustMessages.ts` and returns `null` when empty (FR-020a, FR-021)
- [X] T036 [US3] Compose header, hero, products section, and trust strip in `src/App.tsx` in the required order (FR-017)

**Checkpoint**: All three stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility assurance, assets, documentation, and end-to-end validation.

- [X] T037 [P] Add axe audits for loaded, empty, and error states in `src/test/a11y.test.tsx` (SC-007)
- [ ] T038 [P] Add only the owner-supplied product image files to `public/images/products/` and register them in the existing mapping in `src/features/products/productImage.ts`; do not recreate `placeholder.svg` or the mapping created in T010 (SC-011)
- [X] T039 [P] Write `README.md` with stack, environment variables, run/test/build commands, the trust-content policy, and the hero-copy approval policy
- [X] T040 Verify 320 px layout, focus visibility, and text/CTA contrast; fix any issues in `src/app/styles/global.css` and `src/components/**/*.css` (SC-004, FR-012, FR-013)
- [X] T041 Add a guard test that every trust message and hero string comes from `src/content/` and that forbidden claims ("handmade", "homemade", card payments, nationwide delivery) are absent in `src/App.test.tsx` (SC-013, SC-014, SC-015)
- [X] T042 Run `npm run build` and a TypeScript type check; confirm no secrets or private URLs in `dist/`, per Constitution Principle VII
- [ ] T043 Execute `quickstart.md` V1–V8; for V1, record the measured time until the complete available product list is visible with a cold cache under Fast 3G throttling against the 3 s SC-001 ceiling

---

## Remaining owner inputs

- **U1 (hero copy)**: `src/content/heroCopy.ts` intentionally exports `null`, so the hero renders
  nothing in production until the owner supplies a factual Bosnian headline, supporting sentence,
  and CTA label. No copy was invented. Once supplied, replace the `null` export and re-run the suite.
- **T038 (product images)**: no owner-supplied product photos exist yet; only `placeholder.svg` is
  present, so every card currently uses the neutral placeholder. Do not fabricate product images.
- **External integration**: the backend must allowlist the frontend origin in its CORS config; this
  repository cannot change the backend.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Setup — blocks all user stories.
- **US1 (Phase 3)**: After Foundational. No story dependencies.
- **US2 (Phase 4)**: After Foundational; integrates into the products section from US1, but is independently testable via mocked API states.
- **US3 (Phase 5)**: After Foundational; composes the shell and needs the products section to exist for the CTA target, so it follows US1 in practice.
- **Polish (Phase 6)**: After all desired stories.

### User Story Dependencies

- **US1 (P1)**: none beyond Foundation.
- **US2 (P2)**: extends US1's products section; no data-model changes.
- **US3 (P3)**: extends the page shell; CTA target is US1's products heading.

### Within Each User Story

- Tests before implementation (constitution Principle VI).
- Utilities/models before components; components before section integration; section before page composition.

### Parallel Opportunities

- Setup: T002, T003, T004 in parallel after T001.
- Foundation: T008, T009, T013 in parallel; T005–T007 sequential; T010–T012 depend on T005–T009.
- US1: T015–T018 and T020 in parallel; T021 and T022 in parallel; T023 then T024.
- US2: T026 and T027 in parallel, then T028.
- US3: T029–T031 in parallel once US1 exists; T032–T035 in parallel; T036 last.
- Polish: T037, T038, T039 in parallel.

---

## Parallel Example: User Story 1

```bash
Task: "Test formatMoney cases in src/lib/formatMoney.test.ts"
Task: "Test sortProducts in src/lib/sortProducts.test.ts"
Task: "Test productView mapping in src/features/products/productView.test.ts"
Task: "Test ProductCard in src/components/products/ProductCard.test.tsx"
Task: "Test unauthenticated getProducts in src/features/products/api/getProducts.test.ts"
```

```bash
Task: "Build ProductCard in src/components/products/ProductCard.tsx"
Task: "Build LoadingState in src/components/feedback/LoadingState.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Phase 1 → Phase 2 → Phase 3 (US1).
2. Validate with a real catalog and with mocks for unavailable products.
3. Deploy/demo the storefront grid.

### Incremental Delivery

1. Setup + Foundational → data layer and shell ready.
2. US1 → product grid (MVP).
3. US2 → empty/error resilience.
4. US3 → brand header, hero with approved copy, verified trust strip.
5. Polish → accessibility audit, assets, docs, quickstart validation.

### Parallel Team Strategy

- One developer: run phases sequentially T001 → T043.
- Two developers: after Phase 2, Developer A takes US1+US2 (products), Developer B takes US3 (layout/trust) once the products section exists; Polish is shared.

---

## Notes

- [P] tasks touch different files and have no incomplete dependencies.
- [Story] labels map tasks to spec user stories for traceability.
- Trust content is limited to `src/content/trustMessages.ts`; add nothing there without owner confirmation (FR-020).
- Hero copy is limited to `src/content/heroCopy.ts`; no "handmade"/"homemade" claim until approved (FR-017).
- Do not introduce routing, a state library, a UI kit, a CSS framework, or linting/formatting dependencies (research.md R2, R3).
