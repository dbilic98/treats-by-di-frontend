# Phase 0 Research: Product List Landing Page

**Feature**: `001-product-list` | **Date**: 2026-12-08

All `NEEDS CLARIFICATION` items from the plan's Technical Context are resolved below. Each entry
records the decision, the rationale, and what was rejected.

## R1. Application stack and build tooling

- **Decision**: React 19 + TypeScript 5.x (strict) built with Vite 7, targeting Node.js 22 LTS for
  local development and static output for hosting.
- **Rationale**: Fixed by the frontend constitution (React + TypeScript + Vite) and already the
  project standard. Vite gives a fast dev server and a dependency-free static build suitable for a
  single page.
- **Alternatives considered**: Next.js (rejected: adds routing/SSR machinery the spec does not
  need); Create React App (rejected: unmaintained); plain HTML/JS (rejected: violates the
  constitution's TypeScript rule).

## R2. Styling approach

- **Decision**: CSS Modules for component styles plus a shared `tokens.css` of custom properties
  (colors, spacing, typography) derived from the mockup. Global reset in `global.css`.
- **Rationale**: The mockup is a bespoke brand design, and CSS Modules give scoped, zero-runtime
  styling with no additional dependency. Design tokens keep the cream/brown palette and spacing
  consistent without a framework.
- **Alternatives considered**: Tailwind CSS (rejected for v1: new build-time dependency plus a
  utility vocabulary the team does not use yet); styled-components (rejected: runtime cost and
  extra dependency); a component library (rejected: fights the custom visual design and bloats the
  bundle, violating Principle VIII).

## R3. Data access layer

- **Decision**: One typed client module using native `fetch` with `AbortController`, a configurable
  base URL from `VITE_API_BASE_URL`, and error normalization into a discriminated result. The
  feature exposes a single call, `getProducts()`, for `GET /api/v1/products`.
- **Rationale**: Satisfies Principle I (contract first, one client) and Principle IX (simplicity)
  without adding a data-fetching library for one endpoint. Native `fetch` is available in every
  target browser.
- **Alternatives considered**: TanStack Query (rejected for v1: caching, retries, and devtools are
  not needed for a single read and would add a dependency); Axios (rejected: no benefit over
  `fetch` here); GraphQL (rejected: the backend is REST).

## R4. Loading, empty, and error state modeling

- **Decision**: A discriminated union `{ status: 'loading' } | { status: 'success', products } |
  { status: 'empty' } | { status: 'error', message, canRetry }` produced by a `useProducts` hook.
- **Rationale**: Principle III recommends unions so invalid combinations (for example "error with
  products") cannot exist; Principle IV keeps the state local to the page.
- **Alternatives considered**: Separate `isLoading`/`error`/`data` booleans (rejected: allows
  contradictory states); a global store (rejected: nothing else consumes the data).

## R5. Money formatting

- **Decision**: Format with `Intl.NumberFormat('en-US', { minimumFractionDigits: 2,
  maximumFractionDigits: 2 })` and append ` KM`, in one shared `formatMoney` helper.
- **Rationale**: Locks the dot decimal separator and absence of thousands separators required by
  FR-004, independent of the visitor's locale. A single helper satisfies the constitution's
  "one shared formatting utility" rule.
- **Alternatives considered**: Locale-aware formatting (rejected: would produce `13,00` for Bosnian
  visitors, contradicting the clarified decision); manual string concatenation (rejected: repeated
  rounding bugs).

## R6. Ordering

- **Decision**: Sort a copy of the received list by `name.localeCompare(name, 'bs',
  { sensitivity: 'base' })`, with the original order preserved as a tie-breaker.
- **Rationale**: FR-001/SC-009 require deterministic alphabetical order regardless of the catalog's
  unspecified order; `'bs'` collation handles Bosnian diacritics (č, ć, š, ž, đ) correctly while
  `sensitivity: 'base'` prevents case from affecting comparisons.
- **Alternatives considered**: Relying on the API order (rejected: not guaranteed); sorting in the
  backend (rejected: backend contract is fixed and out of scope).

## R7. Temporary product images

- **Decision**: Bundle owner-supplied images under `public/images/products/` and map them to
  products in `src/features/products/productImage.ts` by a normalized product name. Unknown or
  failed images resolve to `public/images/products/placeholder.svg`. `<img>` uses
  `loading="lazy"`, explicit `width`/`height`, `alt` = product name, and an `onError` fallback.
- **Rationale**: The catalog API exposes no image field (confirmed in the backend spec), so images
  must be a frontend presentation concern. A single mapping file keeps temporary data visible and
  easy to replace, and FR-019/SC-011 require a neutral fallback rather than a broken image.
- **Alternatives considered**: Extending the backend API with image fields (rejected: separate
  repository and out of scope); embedding remote stock photos (rejected: fabricated product
  content, Principle X); CSS background images (rejected: no `alt`, worse accessibility).

## R8. Hero call-to-action behaviour

- **Decision**: The CTA is a real anchor to the products section (`href="#granole"`), enhanced so
  activation moves focus to the section heading (`tabindex="-1"`) and respects
  `prefers-reduced-motion` for smooth scrolling.
- **Rationale**: FR-018/SC-010 require keyboard operability and no page reload. A real anchor works
  without JavaScript or routing, and moving focus keeps keyboard and screen-reader users oriented.
- **Alternatives considered**: A `<button>` that calls `scrollIntoView` (rejected: behaves like a
  link but loses link semantics and history); adding a router just for the CTA (rejected: no
  second page exists).

## R9. Fonts

- **Decision**: Use a system font stack — a serif stack for display headings and the platform UI
  sans for body text. No webfont downloads.
- **Rationale**: Matches the mockup's serif-display feel closely enough for v1 while avoiding an
  external font service (privacy, extra requests, CLS) and an added dependency. A brand webfont can
  be self-hosted later.
- **Alternatives considered**: Google Fonts `<link>` (rejected: third-party request and privacy
  concerns); `@fontsource` packages (deferred: worth adding once the brand font is chosen).

## R10. Testing strategy

- **Decision**: Vitest + React Testing Library with user-event. Mock `getProducts` at the module
  boundary (`vi.mock` or injected client) rather than intercepting the network. Tests cover: the
  success grid, alphabetical order, price/weight formatting, empty state, error + retry recovery,
  image fallback, CTA focus behaviour, and an axe audit of the loaded/empty/error states.
- **Rationale**: Satisfies Principle VI and SC-007. Mocking the client keeps tests deterministic
  and fast without adding a service-worker or network-mocking library.
- **Alternatives considered**: MSW (rejected: extra runtime-ish dependency for one endpoint);
  Playwright E2E (deferred: valuable later, unnecessary for a single page's first release).

## R11. Configuration and CORS

- **Decision**: Read the API origin from `VITE_API_BASE_URL` at build time, defaulting to
  `http://localhost:8080` for local development.
- **Rationale**: Principle VII forbids secrets in the bundle; a base URL is public configuration.
  The backend must allow the frontend origin via CORS — an integration prerequisite rather than a
  frontend implementation task.
- **Alternatives considered**: Hardcoding the URL (rejected: breaks across environments); a dev
  proxy that hides the origin (rejected: diverges from production behaviour, though it can be used
  as a temporary local workaround if the backend CORS allowlist is not ready).

## R12. Deployment shape

- **Decision**: Produce a static build (`dist/`) served by any static host; no server-side rendering.
- **Rationale**: The page is fully client-rendered from a public API, and the constitution does not
  require SSR. Static hosting is the cheapest and simplest delivery for a one-page storefront.
- **Alternatives considered**: SSR/SSG (rejected for v1: added infrastructure for no measured SEO
  requirement); containerized Node server (rejected: unnecessary).

## R13. Trust-strip content governance

- **Decision**: The trust strip renders items from a single module,
  `src/content/trustMessages.ts`. The initial list contains one entry — cash on delivery as the
  payment method. `TrustStrip` returns nothing when the list is empty. Unverified design copy (card
  payments, delivery coverage, small batches, natural ingredients) is never added to that list or
  hard-coded in the component.
- **Rationale**: FR-020/FR-020a and SC-013/SC-014 require that no unverified claim reaches the page
  while keeping the visual structure ready for verified messages later. One module makes the
  approved content reviewable in a single diff.
- **Alternatives considered**: Keeping the mockup's four claims (rejected: unverified marketing, and
  card payment is not currently available); a CMS or feature flag service (rejected for v1: new
  dependency and no content workflow yet); removing the strip permanently (rejected: the owner wants
  the structure retained for verified messages).

## Open integration dependency

The backend's CORS allowlist must include the frontend dev origin and the production origin before
end-to-end validation. This is tracked here and in `quickstart.md`; it does not block implementation
because the API client is testable with mocks.
