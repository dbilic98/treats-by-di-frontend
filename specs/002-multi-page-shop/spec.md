# Feature Specification: Multi-Page Shop Navigation and Cart

**Feature Branch**: `002-multi-page-shop`

**Created**: 2026-12-10

**Status**: Draft — decisions resolved 2026-12-10

**Input**: User description: "Change the structure of the Treats by DI website so the individual
sections lead to separate pages. The hero remains on the homepage; 'View granola' leads to a page
with the complete offer; homepage sections become introductions. Homepage granola cards show only
photo, name, weight and 'Buy now'; the buy button leads to a shopping page with descriptions,
prices, quantity selection and add-to-cart. A separate cart page shows only selected products,
quantities, individual prices and the total, with quantity changes and removal, and an empty-cart
message with a way back to granolas. Keep the recipes visual teaser on the homepage but move the
recipes themselves to a separate page with photos, names, ingredients and preparation. Remove the
About content section from the homepage but keep the About link leading to a separate page. Use
private URLs, keep the existing visual identity, use the existing backend API without duplicating
granola data, do not invent content, do not process payments, checkouts or orders, keep existing
tests and add tests for navigation, cart and quantity selection. The site language is Croatian."

## Clarifications

### Session 2026-12-10

- **D1 — Language and URLs**: The site switches from Bosnian to Croatian (`lang="hr"`). URLs are
  `/` (home), `/granola`, `/košarica`, `/recepti`, `/o-nama`.
- **D2 — Homepage preview**: The homepage shows up to three available granolas, in the existing
  A–Z order. If fewer than three exist, it shows all available ones.
- **D3 — Shop pages**: "View granolas" and "Buy now" both lead to the single shared `/granola`
  page. "Buy now" scrolls to and highlights the chosen product.
- **D4 — Routing**: React Router is approved as a justified dependency.
- **D5 — Search and favourites**: Search remains on `/granola`; favourites are removed from this
  iteration.
- **D6 — Pending content**: Recipes and About use clearly marked template/pending states until the
  owner supplies approved Croatian content.
- **D7 — Quantity bounds**: One to 99 units per product.
- **D8 — Cart surface**: The slide-over drawer is replaced by the `/košarica` page. The header cart
  control opens that page.


## User Scenarios & Testing *(mandatory)*

### User Story 1 - Homepage introduces the shop and routes to its parts (Priority: P1)

A first-time shopper lands on the homepage and sees the existing hero and short introductions to
the granola offer and recipes. Every introduction leads to a real, private page instead of a
section of the same page.

**Why this priority**: The homepage is the entry point. If its calls to action do not reach distinct
pages, the rest of the restructure cannot be used.

**Independent Test**: Open the homepage and activate each call to action, confirming that each one
opens a distinct URL with its own content, and that the homepage shows previews rather than the
full catalog or full recipes.

**Acceptance Scenarios**:

1. **Given** the shopper is on the homepage, **When** they activate the hero call to action, **Then**
   the complete granola offer opens at its own address.
2. **Given** the shopper views the homepage granola preview, **Then** each card shows only the
   granola photo, name, weight and a "Buy now" action — no price and no description.
3. **Given** the shopper activates "Buy now" on a homepage granola card, **Then** the shopping page
   opens at its own address with the selected granola available there.
4. **Given** the shopper views the homepage recipes introduction, **Then** it shows the existing
   visual teaser and a call to action, but not the individual recipes.
5. **Given** the shopper activates the recipes call to action, **Then** the recipes page opens at its
   own address.
6. **Given** the shopper uses the main navigation, **Then** "About us" opens a separate page and no
   About content section is rendered on the homepage.

---

### User Story 2 - Browse the full offer and add products to the cart (Priority: P1)

A shopper opens the granola page, reads descriptions and prices, chooses how many of each granola
they want, and adds that quantity to the cart.

**Why this priority**: Buying is the core task this restructure enables. Without quantity selection
and add-to-cart, the separate cart page has nothing to show.

**Independent Test**: Open the granola page directly, change a quantity, add the product, and
confirm that the cart receives exactly that quantity and that the shopper is taken to the cart.

**Acceptance Scenarios**:

1. **Given** the granola page is opened directly by its address, **When** the catalog responds,
   **Then** every available granola is shown with photo, name, description, weight and price.
2. **Given** a granola card, **Then** the shopper can choose a quantity of at least one.
3. **Given** the shopper chose a quantity of three and activated "Add to cart", **Then** exactly
   three units are added and the cart page opens.
4. **Given** the catalog is empty, **Then** the page explains that no products are available instead
   of showing fabricated cards.
5. **Given** the catalog cannot be reached, **Then** the page shows an error and a retry action.
6. **Given** products are shown, **Then** they remain in alphabetical order and prices keep the
   existing `13,00 KM` format.

---

### User Story 3 - Review and edit the cart (Priority: P1)

A shopper reviews the selected granolas on a dedicated cart page, changes quantities or removes an
item, and sees the total update. The selection survives navigation between pages.

**Why this priority**: The cart is where the shopper confirms the selection; it must be editable and
must not lose state when moving between the new pages.

**Independent Test**: Add two different granolas, navigate to another page and back, change one
quantity, remove the other item, and confirm the values persist and the total is correct.

**Acceptance Scenarios**:

1. **Given** the cart contains selected products, **When** the cart page opens, **Then** only those
   products are shown, with quantity, individual price and a total amount.
2. **Given** a cart line, **When** the shopper increases or decreases its quantity, **Then** the
   quantity and total update immediately.
3. **Given** a cart line with quantity one, **When** the shopper decreases it or removes the line,
   **Then** the product leaves the cart.
4. **Given** the cart is empty, **Then** the page explains that the cart is empty and offers a
   button that returns to the granola page.
5. **Given** the shopper navigates to another page and back, or reloads the browser, **Then** the
   selected products and quantities are still present.
6. **Given** the cart page, **Then** no payment, checkout or order action is shown.

---

### User Story 4 - Read recipes on a dedicated page (Priority: P2)

A shopper follows the recipes call to action from the homepage and reads the published recipes with
their photos, names, ingredients and preparation.

**Why this priority**: Recipes support the brand story but do not block the shopping path.

**Independent Test**: Open the recipes page directly and confirm that each published recipe shows a
photo, name, ingredients and preparation, and that adding a new entry to the recipe source makes it
appear without layout changes.

**Acceptance Scenarios**:

1. **Given** the recipes page, **Then** every published recipe shows its photo, name, ingredients
   and preparation.
2. **Given** no owner-approved recipes exist, **Then** the page shows an honest "content coming
   soon" state and no invented recipe.
3. **Given** a new recipe is added to the single recipe source, **Then** it appears on the page
   without changing the page structure.

---

### User Story 5 - Learn about the brand on a dedicated page (Priority: P3)

A shopper opens the About page from the navigation and reads owner-approved information about the
Treats by DI brand.

**Why this priority**: The brand page supports trust but is not required to browse or buy.

**Independent Test**: Open the About page directly from its URL and from the homepage navigation,
and confirm that it renders only approved brand content or a clearly marked pending-content state.

**Acceptance Scenarios**:

1. **Given** the main navigation, **When** the shopper activates "About us", **Then** the About page
   opens at its own address.
2. **Given** the About page, **Then** it shows only owner-approved brand information; if none is
   supplied, it shows a clearly marked pending-content message and no invented history, story or
   claims.

---

### Edge Cases

- A shopper opens a page address directly (deep link) or reloads it: the correct page is shown, not
  the homepage or an error.
- A shopper uses browser Back and Forward between pages: the correct page is restored and no stale
  page content is shown.
- A shopper opens an address that does not exist: a not-found page explains the problem and links
  back to the homepage or granola page.
- The homepage preview cannot load the catalog: it shows an honest loading/empty/error indication
  and does not break the rest of the homepage.
- The catalog contains unavailable products: they do not appear on the homepage preview or the
  granola page.
- A granola's name or description is long: cards wrap without hiding the quantity control or the
  add action.
- The cart holds a product whose price or availability later changes in the catalog: the cart keeps
  the values captured when the product was added, because there is no checkout or price
  revalidation in this stage.
- The browser blocks local storage: the cart still works for the current visit but does not survive
  a reload; the page does not crash.
- A quantity control reaches its minimum or maximum: the shopper cannot select zero or a negative
  quantity, and the maximum is clearly bounded.
- The cart is empty and the shopper adds nothing: the empty message and return button remain.
- A recipe or About entry is missing an approved photo or text: the page shows a clearly marked
  placeholder instead of invented content.
- The page is viewed at 320 px width: header, cards, quantity controls and cart remain usable with
  no horizontal scrolling.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST expose distinct, private addresses for the homepage (`/`), the complete
  granola offer (`/granola`), the cart (`/košarica`), recipes (`/recepti`), and about (`/o-nama`).
- **FR-002**: Every page MUST be reachable by direct address, browser reload, and browser
  Back/Forward, not only by in-page links.
- **FR-003**: The brand header MUST remain on every page, with navigation to the homepage, granola
  offer, recipes and about, a visible current-page indication, and a cart control that opens the
  cart page and shows the current item count.
- **FR-004**: The hero MUST remain only on the homepage. Its call to action MUST open the complete
  granola offer page.
- **FR-005**: The homepage granola preview MUST show only photo, name, weight and a "Buy now"
  action. It MUST NOT show price or description.
- **FR-006**: The homepage MUST show up to three available granolas in the existing A–Z order (all
  available ones if fewer than three). The "Buy now" action MUST open `/granola` scrolled to and
  highlighting the chosen product.
- **FR-007**: The granola offer page MUST list every available product from the catalog API with
  photo, name, description, weight, price, quantity selection and an add-to-cart action. It MUST
  NOT duplicate or hard-code product data in the frontend.
- **FR-008**: Each product MUST offer a quantity selection with a default of one, a minimum of one,
  and a maximum of 99. The chosen quantity MUST be the quantity added to the cart.
- **FR-009**: Activating add-to-cart MUST add the chosen quantity and then open the cart page.
- **FR-010**: The cart page MUST show only selected products, each with its quantity, individual
  price and the cart total. It MUST allow changing quantity and removing a product, and MUST update
  the total immediately.
- **FR-011**: When the cart is empty, the cart page MUST explain that it is empty and offer a button
  that returns to the granola offer page.
- **FR-012**: The cart MUST preserve selected products and quantities across navigation between
  pages and across a browser reload, without an account.
- **FR-013**: The recipes page MUST render every published recipe with photo, name, ingredients and
  preparation from a single data source, so new recipes can be added without changing the page
  structure.
- **FR-014**: The recipes page MUST NOT show invented recipes. Until owner-approved recipes exist,
  it MUST show a clearly marked pending-content state.
- **FR-015**: The About page MUST show only owner-approved brand information. Until it is supplied,
  it MUST show a clearly marked pending-content state and MUST NOT invent history, values or
  claims.
- **FR-016**: The homepage MUST keep the existing recipes visual teaser and its call to action, but
  MUST NOT render the individual recipes.
- **FR-017**: The homepage MUST NOT render an About content section; "About us" remains available
  through the main navigation.
- **FR-018**: The shopping page MUST show the existing loading, empty, error and retry states for
  the catalog. The homepage preview MUST degrade honestly when the catalog is unavailable.
- **FR-019**: Prices MUST keep the existing `13,00 KM` format from the shared formatting utility.
  Products MUST keep the existing alphabetical A–Z order.
- **FR-020**: The site MUST NOT show payment, card payment, checkout, order submission or delivery
  calculation actions at this stage.
- **FR-021**: The visual identity (colors, typography, spacing, existing stylesheets) MUST be kept,
  and every page MUST be responsive from 320 px upward with no horizontal scrolling.
- **FR-022**: Every page MUST use the Croatian language declaration (`lang="hr"`) and Croatian
  copy, semantic landmarks, keyboard-operable controls, visible focus, and an accessible page title
  that reflects the current page.
- **FR-023**: Navigating between pages MUST move keyboard focus and scroll position to the start of
  the new page in a predictable way, and MUST announce the page change to assistive technology.
- **FR-024**: An unknown address MUST render a not-found page with a link back to the homepage or
  granola page, not a blank screen.
- **FR-025**: The site MUST NOT invent product information, prices, descriptions, recipes or brand
  content. Missing content MUST be shown as a clearly marked temporary state.

### Key Entities

- **Page**: A distinct address with one purpose (homepage, granola offer, cart, recipes, about, not
  found). It shares the brand header and visual identity with the other pages.
- **Product**: A granola offered by Treats by DI, received from the catalog API with name,
  description, price, package weight and availability. The homepage preview uses only photo, name
  and weight; the offer page uses all fields.
- **Cart item**: A product the shopper selected, with a captured name, price, weight, image and
  quantity. It belongs to one browser and persists without an account.
- **Recipe**: Owner-approved content with photo, name, ingredients and preparation. Recipes come
  from one data source; none are invented.
- **About content**: Owner-approved brand information; pending until supplied.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the five primary pages (homepage, granola offer, cart, recipes, about) are
  reachable by direct address, reload, and in-app navigation, and each has a unique address.
- **SC-002**: On 100% of homepage granola preview cards, no price and no description is visible.
- **SC-003**: Adding a product with a chosen quantity results in exactly that many units in the
  cart in 100% of attempts, and the cart page opens immediately afterwards.
- **SC-004**: 100% of cart selections survive navigating away and back, and survive a page reload.
- **SC-005**: An empty cart always shows an explanation and a working return-to-granolas action.
- **SC-006**: 0 payment, card-payment, checkout or order-submission controls are rendered.
- **SC-007**: 0 product records are hard-coded in the frontend; 100% of product data comes from the
  catalog API.
- **SC-008**: 100% of pages pass an automated accessibility audit with zero critical issues, and all
  interactive elements are reachable by keyboard.
- **SC-009**: 100% of pages are usable at 320 px width with no horizontal scrolling.
- **SC-010**: 0 invented recipes or brand claims are shown; pending content is clearly marked.
- **SC-011**: A shopper can reach any primary page from any other primary page in one navigation
  action.
- **SC-012**: The complete granola offer is visible within 3 seconds on a simulated Fast 3G
  connection with a cold cache.
- **SC-013**: 100% of pages declare Croatian (`lang="hr"`), carry Croatian page titles and copy, and
  use the Croatian URLs `/granola`, `/košarica`, `/recepti`, `/o-nama`.

## Assumptions

- The "shopping page" described with "Buy now" and the "page with all granolas" described with
  "View granolas" are the same page at `/granola` (confirmed 2026-12-10).
- The site language is Croatian (`lang="hr"`); existing Bosnian copy is translated or adapted
  without changing its approved meaning.
- The homepage granola preview and the granola offer page both read the same catalog API; no
  product list is duplicated in frontend code.
- A cart stores a snapshot of the selected product's name, price, weight and image, because the
  catalog API does not expose a cart or order endpoint and no checkout exists.
- The cart is local to one browser; there is no account, cross-device sync, or server-side cart.
- Recipe and About content will be supplied by the owner later. Until then, the pages use clearly
  marked pending-content states.
- The existing decorative illustrations, placeholder product image, colors, typography and CSS
  Modules are reused rather than redesigned.
- The hosting environment can serve the single-page application for direct deep links (a rewrite or
  fallback to the entry document is required).
- Existing tests remain valid where their behavior is unchanged; tests that assert the old
  section-based homepage will be updated to assert the new page structure.
