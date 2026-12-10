# Contract: Catalog API (consumed)

**Feature**: `001-product-list` | **Owner**: `treats-by-di-backend` (separate repository)

The frontend consumes exactly one endpoint. This document records the contract it relies on so that
drift is caught in review. The backend remains the source of truth; the frontend MUST NOT call any
other catalog endpoint in this feature.

## Base URL

- Configured at build time via `VITE_API_BASE_URL` (for example `http://localhost:8080`).
- All paths below are relative to that origin.

## GET /api/v1/products

Returns every product that is currently available for sale. Unavailable products are not included.

### Request

```http
GET /api/v1/products
Accept: application/json
```

No authentication, no query parameters, no pagination.

### Success response — 200 OK

```http
Content-Type: application/json
```

```json
[
  {
    "id": 1,
    "name": "Granola s orasima",
    "description": "Zobene pahuljice, sjemenke lana, orasi, med, kokosovo ulje.",
    "price": 13.00,
    "packageWeight": 500,
    "available": true
  }
]
```

- Body is a JSON array, possibly empty.
- `price` is a JSON number in BAM with two decimals and no currency symbol.
- `packageWeight` is an integer number of grams.
- Order is unspecified; the frontend sorts by name.

### Error response — any non-2xx

```json
{
  "timestamp": "2026-12-08T10:15:30Z",
  "status": 500,
  "error": "Internal Server Error",
  "message": "Unexpected error",
  "path": "/api/v1/products",
  "errors": []
}
```

### Frontend handling matrix

| Condition | Frontend behaviour |
|-----------|--------------------|
| 200, valid array with >= 1 valid available product | render sorted grid |
| 200, empty array | empty state (FR-007) |
| 200, rows all dropped by validation | error state (FR-010) |
| non-2xx | error state with retry (FR-008) |
| network failure / timeout (10 s) | error state with retry (FR-008) |
| malformed JSON | error state with retry |
| CORS rejection | surfaces as network failure → error state with retry |

### Out-of-contract assumptions to verify with the backend

1. `GET /api/v1/products` requires no authentication.
2. CORS allows the frontend dev origin and the production origin.
3. `price` is serialized as a number (not a string) and keeps two decimals.
4. The response is a bare array (not an envelope such as `{ "items": [...] }`).

If any assumption is false, update this file and `research.md` before implementing; do not silently
adapt in component code.
