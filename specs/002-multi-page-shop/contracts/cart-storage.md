# Cart Storage Contract

**Feature**: `002-multi-page-shop` | **Date**: 2026-12-10

The cart is browser-local. There is no server cart, account, checkout or payment.

## Key

`treats-by-di.cart.v1`

The version suffix allows a future schema change without misreading old data. Keep the existing key
so carts created by the current build survive the restructure when their entries are valid.

## Value

A JSON array of cart lines:

```json
[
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
```

## Validation on read

1. Missing key or empty value → `[]`.
2. Unparsable JSON → `[]`; do not throw.
3. Non-array JSON → `[]`.
4. Each entry must be an object with:
   - `id`: integer
   - `name`: non-empty string
   - `priceValue`: finite number `>= 0`
   - `priceLabel`: string
   - `weightLabel`: string
   - `imageUrl`: string
   - `quantity`: integer
5. Invalid entries are dropped individually; valid entries remain.
6. Quantities are clamped to `1..99`.
7. Duplicate ids are merged by summing quantities, clamped to 99.

## Write behavior

- Write the full array after every cart change.
- If storage is unavailable or the write fails (private mode, quota), ignore the failure; the
  in-memory cart continues to work for the visit.
- Never store tokens, personal data or anything beyond the public product snapshot.
- Writing must not block the UI or throw into the page.

## Derived values

- Item count: `sum(quantity)`.
- Total: `sum(priceValue * quantity)`.
- Never persist `count`, `total` or line totals; compute them from the items so they cannot drift.

## Cart operations

| Operation | Behavior |
|-----------|----------|
| Add | If the product id exists, increase quantity (clamped to 99); otherwise append a line with the requested quantity (clamped to 1–99) |
| Set quantity | If `<= 0`, remove the line; otherwise clamp to 99 and update |
| Remove | Delete the line by id |
| Clear | Write `[]` |
| Read on mount | Validate and load as above |

## Cross-tab behavior

Not required for this stage. The provider reads storage on mount and writes on change; another tab
opening later sees the latest saved cart. Live cross-tab synchronization is out of scope.

## Privacy and security

- The cart contains only public product data the shopper chose.
- No account, email, address or payment data is stored.
- Clearing browser storage clears the cart.
