# Phase 1 Data Model: Product List Landing Page

**Feature**: `001-product-list` | **Date**: 2026-12-08

This feature has no persistence. The "data model" describes the shapes the frontend consumes from
the catalog API, the view model it renders, and the page state machine.

## 1. Catalog DTO (consumed, not owned)

`ProductDto` mirrors the backend contract exactly (see `contracts/products-api.md`). Field names and
types MUST NOT drift from the API.

| Field | Type | Required | Rules |
|-------|------|----------|-------|
| `id` | number (Long) | yes | Positive integer; unique within a response |
| `name` | string | yes | Non-empty after trim |
| `description` | string | yes | Non-empty after trim; may be long |
| `price` | number | yes | Finite, `>= 0`, at most 2 decimals; BAM, no currency symbol |
| `packageWeight` | number | yes | Positive integer, grams |
| `available` | boolean | yes | Only `true` rows are returned by `GET /api/v1/products`, but the frontend still filters defensively |

Unknown extra fields are ignored. A row with a missing or invalid required field is dropped, and the
remaining valid rows are still rendered. If the API returns one or more rows but every row is
dropped, the page shows the error state (a data-integrity fault). An empty API array is the empty
state, not an error (FR-010).

## 2. View model

`ProductView` is what a card renders. Produced by `productView.ts` from a `ProductDto` plus the image
mapping.

| Field | Type | Derivation |
|-------|------|------------|
| `id` | number | From DTO |
| `name` | string | DTO `name`, trimmed |
| `description` | string | DTO `description`, trimmed |
| `priceLabel` | string | `formatMoney(price)` → `13.00 KM` |
| `weightLabel` | string | `` `${packageWeight} g` `` |
| `imageUrl` | string | `productImages[normalize(name)] ?? PLACEHOLDER_IMAGE` |
| `imageAlt` | string | Product name (never "image of…" filler) |

### Presentation image mapping (frontend-only)

`src/features/products/productImage.ts` exports a `Record<string, string>` keyed by
`normalize(name)`, where `normalize` lowercases, strips diacritics, collapses whitespace, and trims.
Values are absolute-from-root paths under `public/images/products/`.

```ts
// shape only — real keys are the owner-approved mockup assets
export const productImages: Record<string, string> = {
  "granola s bademima": "/images/products/granola-s-bademima.jpg",
  // ...
};
export const PLACEHOLDER_IMAGE = "/images/products/placeholder.svg";
```

An unmapped name or a failed load resolves to `PLACEHOLDER_IMAGE`. Images are presentation data and
MUST NOT be treated as catalog facts.

## 3. Page state machine

`ProductsState` is a discriminated union returned by `useProducts`:

```ts
type ProductsState =
  | { status: "loading" }
  | { status: "success"; products: ProductView[] }
  | { status: "empty" }
  | { status: "error"; message: string; canRetry: true };
```

Transitions:

| From | Event | To | Notes |
|------|-------|----|-------|
| initial | hook mounts | `loading` | One request on mount |
| `loading` | 200 with >= 1 valid product | `success` | Sorted A–Z; invalid rows are dropped and valid ones keep rendering |
| `loading` | 200 with an empty array (no rows returned) | `empty` | Distinct copy (FR-007) |
| `loading` | 200 with one or more rows, all dropped by validation | `error` | Data-integrity fault; normalized message (FR-008, FR-010) |
| `loading` | network failure, non-2xx, or invalid JSON | `error` | Normalized message (FR-008) |
| `empty` | shopper retries | `loading` | Manual refresh path |
| `error` | shopper retries | `loading` | Cleared message while retrying (FR-009) |
| `loading` | component unmounts | — | Request aborted; no state write |

There is no `success` with `products: []` and no `error` carrying products: the union makes those
states unrepresentable (Principle III).

## 4. API error body (consumed)

Errors from the backend follow the standard shape. The frontend reads `message` when present and
otherwise uses a generic, user-safe fallback; it never renders raw backend internals.

| Field | Type | Use in v1 |
|-------|------|-----------|
| `timestamp` | string (ISO 8601) | Ignored |
| `status` | number | Ignored for copy; used only for logging in dev |
| `error` | string | Ignored |
| `message` | string | Shown only if short and safe; otherwise fallback copy |
| `path` | string | Ignored |
| `errors` | array | Ignored (no field-level input) |

## 5. Validation rules (frontend, defensive)

Applied per row before building `ProductView`:

1. `typeof name === "string"` and `name.trim() !== ""`.
2. `typeof description === "string"` and `description.trim() !== ""`.
3. `Number.isFinite(price) && price >= 0`.
4. `Number.isInteger(packageWeight) && packageWeight > 0`.
5. `typeof available === "boolean"` and `available === true`.

A row failing any rule is dropped, and valid rows are still displayed. If dropping leaves zero
valid rows while the API returned one or more rows, the page shows the error state (a
data-integrity fault), not a silent empty state.

## 6. Verified trust message (frontend content, not catalog data)

The trust strip is content-driven. Messages live in one module, `src/content/trustMessages.ts`, and
are the only source the component may render.

```ts
type TrustMessage = {
  id: string;      // stable key, e.g. "payment-cash-on-delivery"
  label: string;   // short, factual, owner-confirmed statement
  detail?: string; // optional supporting line; must also be confirmed
  icon?: string;   // optional icon key from the shared icon set
};

export const verifiedTrustMessages: TrustMessage[] = [
  { id: "payment-cash-on-delivery", label: "Plaćanje pouzećem" },
];
```

Rules:

1. Every entry MUST be explicitly confirmed by the owner; the initial list contains cash on delivery
   only.
2. Card payments, delivery coverage, small batches, natural ingredients, and any other marketing
   claim MUST NOT be added until confirmed.
3. The component MUST NOT hard-code messages; it renders the list or nothing.
4. An empty list hides the strip entirely (no empty band, no placeholders).
5. Trust messages are not product data and never come from the catalog API.

## 7. Approved hero copy (frontend content, not catalog data)

Status: `TODO(owner-approval)` — no headline, supporting text, or CTA label is approved yet. Do not
invent or assume copy (including "handmade"/"homemade"); this item stays open until the owner
supplies the strings.

Hero text is owner-approved content, held in `src/content/heroCopy.ts`, never composed inline in a
component.

```ts
type HeroCopy = {
  headline: string;   // factual, owner-approved
  supporting: string; // factual, owner-approved
  ctaLabel: string;   // e.g. label leading to "#granole"
};
```

Rules:

1. All three strings MUST be owner-approved and written in Bosnian (FR-022).
2. Production or quality claims such as "handmade" or "homemade" MUST NOT appear until the owner
   approves them explicitly in this source (FR-017, SC-015).
3. Changing the copy is a content edit in one file; no component change is required.

## 8. Relationships

None. A product has no child entities in this feature; images are joined by name in the frontend
only. There is no cart, order, user, or favourite entity.
