# Phase 1 Data Model: Multi-Page Shop Navigation and Cart

**Feature**: `002-multi-page-shop` | **Date**: 2026-12-10

This feature adds no backend entities. It reuses the existing catalog `Product` contract and adds
client-side display, cart and content models.

## Route

| Field | Type | Notes |
|-------|------|-------|
| `path` | `/` \| `/granola` \| `/košarica` \| `/recepti` \| `/o-nama` \| `*` | Private address |
| `pageTitle` | string | Croatian document title suffix `| Treats by DI` |
| `navLabel` | string \| null | Header label; `null` for not-found |
| `lazy` | boolean | Every page except the homepage is lazily loaded |

Invariants:
- Each primary path is unique and directly loadable.
- `/` is the only page that renders the hero and the homepage preview.
- `*` renders the not-found page, never a blank screen.

## Product (existing, unchanged)

Source: `GET /api/v1/products`, bare array. Fields used by the frontend:
`id: number`, `name: string`, `description: string`, `price: number`, `packageWeight: number`,
`available: boolean`.

Mapping to `ProductView` (existing):
`id`, `name`, `description`, `priceValue`, `priceLabel`, `weightLabel`, `imageUrl`, `imageAlt`.

Rules:
- Only `available === true` products with a non-empty name and valid price are shown.
- Order is A–Z by name using `localeCompare('bs', { sensitivity: 'base' })`; the comparison locale
  is an implementation detail and may be adjusted for Croatian without changing the visible order.
- Money uses the existing `formatMoney()` → `13,00 KM`.
- Product data is never hard-coded in the frontend.

Usage:
- Homepage preview: `imageUrl`, `name`, `weightLabel`, `id` only.
- `/granola`: all `ProductView` fields plus quantity and add action.
- Cart: a snapshot of `id`, `name`, `priceValue`, `priceLabel`, `weightLabel`, `imageUrl`.

## CartItem

| Field | Type | Rules |
|-------|------|-------|
| `id` | number | Integer, matches the catalog product id |
| `name` | string | Non-empty snapshot |
| `priceValue` | number | Finite, >= 0 |
| `priceLabel` | string | Preformatted `NN,NN KM` snapshot |
| `weightLabel` | string | Preformatted weight snapshot |
| `imageUrl` | string | Snapshot or placeholder |
| `quantity` | number | Integer, 1–99 |

Invariants:
- One line per product id; adding an existing product increases its quantity, clamped to 99.
- `quantity` below 1 removes the line.
- The cart total is derived: `sum(priceValue * quantity)`, never stored.
- The item count is derived: `sum(quantity)`.
- The cart persists under `treats-by-di.cart.v1`; invalid stored entries are dropped.

## Recipe

| Field | Type | Rules |
|-------|------|-------|
| `id` | string | Stable slug |
| `title` | string | Display name |
| `imageUrl` | string | Owner photo or placeholder |
| `imageAlt` | string | Describes the dish; empty only if decorative |
| `ingredients` | string[] | Non-empty list |
| `preparation` | string[] | Ordered steps |
| `status` | `'approved' \| 'draft'` | Only `approved` may be presented as final |

Rules:
- The page renders entries from `src/content/recipes.ts` only.
- Draft entries carry a visible "Predložak — čeka odobrenje" badge.
- If the list is empty, the page shows a pending-content state.
- Adding an entry to the source is the only step needed to publish it; no page-structure change.

## AboutContent

| Field | Type | Rules |
|-------|------|-------|
| `status` | `'approved' \| 'pending'` | Current default: `pending` |
| `heading` | string | Croatian heading |
| `paragraphs` | string[] | Only owner-approved text |
| `values` | string[] | Only owner-approved claims |

Rules:
- `aboutContent.ts` exports `null` or a pending marker until the owner supplies approved Croatian
  text.
- `/o-nama` never renders invented history, values or claims.

## UI state models

### Catalog load state (existing)
`{ status: 'loading' } | { status: 'success'; products: ProductView[] } |
{ status: 'empty' } | { status: 'error'; message: string }`

### Page state
- `GranolasPage`: catalog state, search query, filtered products, selected quantity per product.
- `HomePage`: catalog state for the preview (first three), no quantity controls.
- `CartPage`: cart items, derived count and total, empty vs populated.
- `RecipesPage`: approved entries, draft entries, empty state.
- `AboutPage`: approved content vs pending state.

### Navigation state
- Current pathname and hash from the router.
- Hash `#proizvod-<id>` requests scroll + temporary highlight on `/granola`.
- Page title and focus target derive from the current pathname.

## Storage schema

```json
{
  "key": "treats-by-di.cart.v1",
  "value": [
    {
      "id": 1,
      "name": "Granola s bademima",
      "priceValue": 14,
      "priceLabel": "14,00 KM",
      "weightLabel": "500 g",
      "imageUrl": "/images/products/placeholder.svg",
      "quantity": 2
    }
  ]
}
```

Read behavior:
- Missing or unparsable value → empty cart.
- Non-array value → empty cart.
- Invalid entries are dropped individually; valid entries remain.
- Quantities are clamped to 1–99 on read.
- Storage write failures are ignored; the in-memory cart still works for the visit.
