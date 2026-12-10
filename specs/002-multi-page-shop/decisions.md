# Decisions: Multi-Page Shop Navigation and Cart

**Feature**: `002-multi-page-shop` | **Created**: 2026-12-10 | **Decisions resolved**: 2026-12-10

This document records what changes from the current build and the decisions confirmed by the owner
before implementation. The specification (`spec.md`) reflects these answers.

## What changes

| Area | Current build | New structure |
|------|---------------|---------------|
| Language | Bosnian (`lang="bs"`) | Croatian (`lang="hr"`), Croatian copy and URLs |
| Addresses | One page at `/` with sections | Separate pages: `/`, `/granola`, `/košarica`, `/recepti`, `/o-nama` |
| Hero | On the homepage | Stays on the homepage; its CTA opens `/granola` |
| Homepage granolas | Full cards with description, price, favourites, add-to-cart | Up to three preview cards with photo, name, weight and "Buy now" only |
| Granola offer | Same grid as the homepage | Dedicated `/granola` page with photo, name, description, weight, price, quantity selector and add-to-cart |
| Add to cart | Adds one unit and opens a drawer | Adds the chosen quantity and opens `/košarica` |
| Cart | Slide-over drawer | Dedicated `/košarica` page with quantity changes, removal, total and empty state |
| Recipes | Three invented recipe cards on the homepage | Visual teaser on the homepage; dedicated `/recepti` page fed by one data source |
| About | Content section on the homepage | Link stays in the navigation; content moves to `/o-nama` |
| Search/favourites | Search and favourites on the product grid | Search stays on `/granola`; favourites are removed |
| Cart persistence | Browser storage | Kept; selection survives navigation and reload |
| Payments | None | None; still no checkout, card payment, order submission or delivery calculation |

## Resolved decisions

| ID | Decision | Answer |
|----|----------|--------|
| D1 | Site language and URL slugs | Croatian (`lang="hr"`) with `/granola`, `/košarica`, `/recepti`, `/o-nama` |
| D2 | Homepage granola preview size | Up to three available granolas, A–Z |
| D3 | One shop page or two | One shared `/granola` page; "Buy now" highlights the chosen product |
| D4 | Routing technology | React Router as a justified dependency |
| D5 | Search and favourites | Keep search on `/granola`; remove favourites from this iteration |
| D6 | Pending recipes/about content | Clearly marked template/pending states; no invented final content |
| D7 | Quantity bounds | 1–99 units per product |
| D8 | Cart surface | Remove the drawer; the header cart control opens `/košarica` |

## Defaults already documented (change only if you disagree)

- "View granolas" and "Buy now" both open `/granola`; the product page is not a separate view.
- The cart stores a snapshot of name, price, weight and image; no checkout or price revalidation.
- The cart is local to one browser; there is no account or cross-device sync.
- The production host must rewrite unknown paths to `index.html` so direct deep links work.
- The existing visual identity, decorative illustrations and placeholder product image are reused.
- No payment, checkout, order or delivery-calculation controls are rendered.

## Technical notes for the plan stage

- Deep links require the host to rewrite unknown paths to `index.html`. Vite already does this in
  development and preview; the production host needs the same rule.
- Each page needs its own Croatian document title and a focus/scroll reset on navigation.
- Routes should be lazily loaded so the homepage does not download the cart and recipe pages up
  front, per the constitution's performance principle.
- The cart should become a single app-level provider backed by browser storage, so every page sees
  the same live values without prop drilling.
- Product data for both the preview and the offer page comes from the existing `getProducts()`
  client and `useProducts` hook; no second copy of the catalog is introduced.
- Existing Bosnian strings are translated to Croatian. The main visible change is "korpa" →
  "košarica"; approved claims and product names stay unchanged.
- The existing placeholder image policy stays: no owner photos yet, no images cut from the mockup.
