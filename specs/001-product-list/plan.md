# Implementation Plan: Product List Landing Page

**Branch**: `001-product-list` | **Date**: 2026-12-08 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-product-list/spec.md`

## Summary

Build the Treats by DI landing page as a single-page React + TypeScript application served at the site
root. The page has four stacked sections — brand header, hero with a call-to-action, the products
section, and a trust strip — styled after the owner's design mockup. Product data comes
exclusively from the backend catalog (`GET /api/v1/products`) through one typed API client; the UI
sorts the available products alphabetically, formats prices as `13.00 KM`, and models loading,
empty, and error states explicitly with retry. Temporary product images are bundled with the
frontend and mapped to products by normalized name, with a neutral fallback. Hero copy is
owner-approved, factual, and held in one content module (no "handmade"/"homemade" claim until
approved). The trust strip is data-driven and shows only owner-verified messages — initially cash
on delivery as the single payment method — and is omitted entirely when that list is empty. All
hero and trust copy is in Bosnian (`lang="bs"`). Cart, favourites, search, recipes, and about
controls are intentionally not rendered.

## Technical Context

**Language/Version**: TypeScript 5.x (strict), React 19, Node.js 22 LTS

**Primary Dependencies**: React 19, React DOM 19, Vite 7 (dev server + build). No router, no state
management library, no UI kit, no CSS framework.

**Storage**: N/A (browser only; no client-side persistence)

**Testing**: Vitest + React Testing Library + `@testing-library/jest-dom`; `vitest-axe` for the
automated accessibility audit required by SC-007. API calls mocked at the client boundary.

**Target Platform**: Modern evergreen browsers (desktop + mobile web), static hosting

**Project Type**: Single-page web application (frontend-only)

**Performance Goals**: Complete available product list visible under 3 s on a typical mobile
connection (Fast 3G throttling, cold cache; SC-001); no layout shift when cards render; images
lazy-loaded with intrinsic dimensions

**Constraints**: Bosnian-language copy (`lang="bs"`); 320 px minimum viewport with no horizontal
scroll; WCAG 2.1 AA-level semantics and keyboard operation; zero runtime dependencies beyond React
and the catalog API

**Scale/Scope**: One page, four sections, six initial products; catalog assumed small (< 100
products); no pagination

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
|-----------|------|--------|
| I. API Contract First | All HTTP through one typed client; DTOs mirror the published contract; explicit handling of the standard error body | PASS |
| II. Component Architecture | Presentational components receive typed props; fetching/orchestration lives in a hook; no backend business rules duplicated | PASS |
| III. Strict TypeScript | Strict mode on; no `any`; discriminated union for load state | PASS |
| IV. State Management Discipline | Local hook state only; no global store; no duplicated server truth | PASS |
| V. Accessibility & Responsive | Semantic landmarks, skip link, keyboard-operable CTA with focus move, mobile-first grid, single money formatter | PASS |
| VI. Automated Testing | Vitest + RTL, behaviour-first tests, client-level mocking, axe audit | PASS |
| VII. Security | No secrets in the bundle; only `VITE_API_BASE_URL`; no raw HTML injection; no token logging | PASS |
| VIII. Performance | No heavy dependencies; lazy images with dimensions; no client-side router | PASS |
| IX. Readable, Low-Complexity | No router, no state library, no UI kit; small components; justified dependency list | PASS |
| X. Product Content Integrity | Products come only from the catalog API; temporary images are owner-supplied and mapped locally; hero copy and trust messages come only from approved content modules; no dead controls | PASS (see note) |

**Note on Principle X**: the mockup's product photos are bundled as temporary, owner-approved
presentation assets because the catalog exposes no images. They are mapped by product name in one
file, never synthesized, and replaced by a neutral fallback when missing. Hero copy is owner-approved
and factual (no "handmade"/"homemade" claim until approved), held in `src/content/heroCopy.ts`.
Trust-strip messages are never hard-coded into the component: they come from one owner-verified
content module that initially contains only cash on delivery, and the strip is not rendered when
that list is empty. Unverified design copy (card payments, nationwide delivery, small batches,
natural ingredients) is explicitly omitted.

**Post-Phase 1 re-check**: PASS — the design artifacts add no unapproved dependencies, no server
state duplication, and no invented product content or marketing claims. `vitest-axe` is a dev-only
dependency required to satisfy SC-007 and is justified in `research.md`.

## Project Structure

### Documentation (this feature)

```text
specs/001-product-list/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   ├── products-api.md  # Consumed catalog contract
│   └── page-ui.md       # Page sections, anchors, states, accessibility contract
├── checklists/
│   └── requirements.md
└── tasks.md             # Phase 2 output (/speckit.tasks — not created here)
```

### Source Code (repository root)

```text
public/
└── images/
    └── products/            # Owner-supplied temporary images + neutral placeholder

src/
├── main.tsx                 # Entry point
├── App.tsx                  # Page composition (header, hero, products, trust)
├── app/
│   └── styles/
│       ├── tokens.css       # Colors, spacing, typography tokens from the mockup
│       └── global.css       # Reset, base typography, layout primitives
├── components/
│   ├── layout/SiteHeader.tsx
│   ├── hero/Hero.tsx
│   ├── products/ProductsSection.tsx
│   ├── products/ProductCard.tsx
│   ├── feedback/LoadingState.tsx
│   ├── feedback/EmptyState.tsx
│   ├── feedback/ErrorState.tsx
│   └── trust/TrustStrip.tsx
├── content/
│   ├── trustMessages.ts     # Owner-verified messages only; empty list hides the strip
│   └── heroCopy.ts          # Owner-approved, factual Bosnian hero copy
├── features/products/
│   ├── api/client.ts        # fetch wrapper, base URL, error normalization
│   ├── api/getProducts.ts   # GET /api/v1/products
│   ├── api/types.ts         # ProductDto, ApiErrorBody
│   ├── useProducts.ts       # Load state machine + retry
│   ├── productImage.ts      # name → image mapping + fallback
│   └── productView.ts       # DTO → view model (money, weight, image, alt)
└── lib/
    ├── formatMoney.ts
    └── sortProducts.ts

tests are colocated: src/**/*.test.ts(x)
```

**Structure Decision**: Single frontend project (no backend code here; the backend is a separate
repository). Feature-first folders keep the catalog API, its types, and the hook together, while
generic components stay presentational. Tests live next to the code they cover to keep the tree
small for a one-page feature.

## Complexity Tracking

> No constitution violations. No complexity exceptions to justify.
