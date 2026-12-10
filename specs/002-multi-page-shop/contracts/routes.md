# Route and Page Contract

**Feature**: `002-multi-page-shop` | **Date**: 2026-12-10

## Routes

| Path | Page | Document title | Header nav label |
|------|------|----------------|------------------|
| `/` | Home | `Početna \| Treats by DI` | Naslovnica |
| `/granola` | Full granola offer | `Granole \| Treats by DI` | Granole |
| `/košarica` | Cart | `Košarica \| Treats by DI` | none (cart icon) |
| `/recepti` | Recipes | `Recepti \| Treats by DI` | Recepti |
| `/o-nama` | About | `O nama \| Treats by DI` | O nama |
| `*` | Not found | `Stranica nije pronađena \| Treats by DI` | none |

Rules:
- All routes are client-side; the host must rewrite unknown paths to `index.html`.
- The header, trust footer and visual tokens are shared by every route.
- The active navigation item reflects the current path.
- No route renders payment, card-payment, checkout or order controls.
- No route uses a modal as its primary content; cart content lives at `/košarica`.

## Shared layout

- Skip link to the main content, then header, `<main>` (focus target, `tabIndex={-1}`), footer.
- Header: brand link to `/`, primary navigation, cart button with accessible count
  (`Košarica, N proizvoda`) linking to `/košarica`.
- Footer: trust strip (owner-verified messages only) and copyright.
- Exactly one `<h1>` per page; sections use `<h2>`/`<h3>`.
- `lang="hr"` on the document.

## Home `/`

Composition, in order:
1. Hero (existing visual and approved Croatian copy). CTA is a link to `/granola`.
2. Granola preview: heading, up to three available products in A–Z order.
   Each card: image, name, weight, "Kupi odmah" link to `/granola#proizvod-<id>`.
   No price, no description, no quantity control, no favourite.
3. Recipes teaser: existing visual and CTA link to `/recepti`. No individual recipe cards.
4. Trust footer.

States:
- Catalog loading: loading indication in the preview area; hero and teaser remain.
- Empty: honest empty message; no cards.
- Error: error message + retry; hero and teaser remain.
- Fewer than three products: show all available.

## Granolas `/granola`

Composition:
1. Page heading and intro.
2. Search field (name/description, diacritic-insensitive), result count, clear action, no-results
   state.
3. Product grid: every available product with image, name, description, weight, price,
   quantity stepper (1–99) and "Dodaj u košaricu".
4. Loading/empty/error+retry states replace the grid honestly.

Behavior:
- Add action adds `quantity` and navigates to `/košarica`.
- Hash `#proizvod-<id>` scrolls the matching card into view, highlights it temporarily and moves
  focus to its heading. Unknown ids are ignored.
- Search state is local to the page; navigation away resets it (acceptable for this stage).
- Product data comes only from `GET /api/v1/products`.

## Cart `/košarica`

Composition:
1. Heading.
2. Populated: one line per selected product with image, name, weight, unit price, quantity stepper
   (1–99), line total, remove action; summary with item count and total.
3. Empty: message that the cart is empty and a button/link to `/granola`.
4. No payment, checkout or order action.

Behavior:
- Quantity changes and removal update the total immediately.
- Decreasing quantity below 1 removes the line.
- Cart values come from the provider/storage; the page does not re-fetch the catalog.
- Reloading or navigating away and back preserves the cart.

## Recipes `/recepti`

Composition:
1. Heading and short intro (Croatian, no invented claims).
2. One card per entry from `src/content/recipes.ts` with image, title, ingredients and preparation.
3. Draft entries show a visible "Predložak — čeka odobrenje" badge.
4. Empty source: pending-content panel.

Rules:
- No recipe is invented. Only owner-approved entries may lose the draft badge.
- New entries require no page-structure change.
- Recipe photos are owner-supplied or the neutral placeholder; no mockup crops.

## About `/o-nama`

Composition:
1. Heading.
2. Approved content if available; otherwise a clearly marked pending-content panel.
3. No invented history, values, certifications or delivery/payment claims beyond the approved
   trust messages.

## Not found `*`

- Explains that the page does not exist.
- Offers links to `/` and `/granola`.
- Keeps the header/footer so the shopper can recover.

## Navigation and accessibility contract

- Every route change: scroll to top, focus `<main>`, update document title, announce the page name
  through a polite live region.
- All links are real anchors with href values; no click-only divs.
- Keyboard: skip link, tab order, quantity steppers (buttons with accessible names), remove action,
  cart link, nav links.
- Active nav item uses `aria-current="page"`.
- Cart count is included in the cart control's accessible name, not only in a visual badge.
- Draft/pending states are conveyed with text, not color alone.
- Visible focus ring on every interactive element.
- 320 px width: no horizontal scroll; steppers and totals stay usable.

## Performance contract

- Homepage preview and `/granola` show complete content within 3 s on Fast 3G, cold cache.
- Non-home routes are lazily loaded.
- Product images use intrinsic dimensions and `loading="lazy"` except the hero.
- No hard-coded product data and no extra API calls per cart interaction.
