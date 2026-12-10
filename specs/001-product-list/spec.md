# Feature Specification: Product List Landing Page

**Feature Branch**: `001-product-list`

**Created**: 2026-12-08

**Status**: Implemented; homepage structure superseded by `002-multi-page-shop`

**Supersession note (2026-12-10)**: This feature introduced the single-page shop. The owner has
since requested separate pages for the granola offer, cart, recipes and about, and a switch of the
site language to Croatian (`lang="hr"`). Feature `002-multi-page-shop` supersedes the single-page
homepage structure, the slide-over cart, the homepage recipe cards, the homepage About section and
the Bosnian language requirement. The API client, product mapping, money formatting, sorting,
validation states, trust strip and accessibility work from this feature remain in use.

**Input**: User description: "Product list only" — clarified as the shopper-facing landing page that lists the granola products currently available for sale, without a product detail page. Expanded by the owner-supplied design reference (mockup) into a brand-led landing page: header, hero, product grid, and trust strip.

## Clarifications

### Session 2026-12-08

- Q: How should prices be formatted — decimal separator and thousands separator? → A: `13.00 KM` — dot decimal, no thousands separator.
- Q: In what order should the products appear in the list? → A: Alphabetical by product name (A–Z).
- Q: Is this product list the shop's landing page at the site root? → A: Yes — the list is the landing page at the site root.
- Q: How much of the design mockup is in v1? → A: Visually like the mockup — brand header, hero, product grid, and trust strip; no cart, favourites, search, or pages that do not exist yet.
- Q: How should product images be handled when the catalog has none? → A: Use images from the mockup as temporary bundled assets until real photos arrive.
- Q: Which trust-strip claims may the page show? → A: Only owner-verified messages from one content source; initially cash on delivery as the only payment method. No card-payment, nationwide-delivery, small-batch, or natural-ingredient claims. The strip stays data-driven so verified messages can be added later.

### Session 2026-12-09 — design revision

The owner supplied a new mockup and confirmed the following changes. They supersede the
2026-12-08 clarifications where they conflict.

- Q: Which mockup features are functional in this iteration? → A: Everything except payment and
  checkout. Search, favourites (browser-local), a browser-local cart, recipes, and an about section
  are in scope. There is no checkout, card payment, Monri integration, delivery-fee calculation, or
  order submission.
- Q: Which marketing claims are approved? → A: Domestic production in small batches, natural
  ingredients, and delivery across Bosnia and Herzegovina. Card payments remain unapproved; cash
  on delivery is the only payment method shown.
- Q: Which brand name? → A: Treats by DI, not "GRANOLA BOX".
- Q: Price format? → A: `13,00 KM` — comma decimal separator, no thousands separator.
- Q: Images and logo? → A: Use the neutral placeholder until the owner supplies real files; do not
  cut images from the mockup.
- Q: Hero copy? → A: The headline, supporting sentence, and CTA from the mockup are approved,
  excluding card-payment claims.


## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse available granola products (Priority: P1)

A shopper opens the Treats by DI shop and sees every granola product that is currently
available for sale, with enough information to decide whether anything interests them.

**Why this priority**: Showing what can be bought right now is the core value of the shop. Without
this page there is no storefront, so it must ship first and stand alone as a usable MVP.

**Independent Test**: Can be fully tested by opening the shop page against a catalog that contains
both available and unavailable products and confirming that only available products appear, each
with its image, name, description, price, and package weight.

**Acceptance Scenarios**:

1. **Given** the catalog contains one or more available products, **When** the shopper opens the
   landing page, **Then** each available product is shown with its name, description, price in BAM
   (KM), and package weight in grams.
2. **Given** the catalog contains products marked as unavailable, **When** the shopper opens the
   landing page, **Then** no unavailable product appears anywhere on the page.
3. **Given** a product's price is 13, **When** it is displayed, **Then** it is shown as 13,00 KM
   with two decimal places.
4. **Given** the product list is loading, **When** the shopper is waiting, **Then** a clear loading
   indication is shown instead of a blank page or incomplete product cards.

---

### User Story 2 - Understand the catalog state when nothing can be shown (Priority: P2)

A shopper opens the landing page and the product list cannot present products — either the catalog
is empty or it cannot be reached — and they get an honest explanation and a way to try again.

**Why this priority**: Trust matters more than polish. A shopper who sees a blank or broken page
leaves; a shopper who is told "no products are available right now" or "we could not load the
catalog, try again" knows what happened and can recover.

**Independent Test**: Can be fully tested by loading the page with an empty catalog and again with
an unreachable catalog service, confirming a distinct, user-friendly message in each case and that
retrying succeeds once the service returns.

**Acceptance Scenarios**:

1. **Given** the catalog contains no available products, **When** the shopper opens the landing
   page, **Then** an empty-state message explains that no products are available right now.
2. **Given** the catalog cannot be reached or responds with a failure, **When** the shopper opens
   the landing page, **Then** an error message explains that the catalog could not be loaded and
   offers a retry action.
3. **Given** the catalog was unreachable, **When** the shopper retries and the catalog is now
   available, **Then** the product list is shown without requiring a full page reload.
4. **Given** the catalog is empty or unreachable, **Then** the page never shows placeholder,
   fabricated, or partially filled product entries.

---

### User Story 3 - Get oriented on a brand-led landing page (Priority: P3)

A first-time shopper lands on the shop's landing page, immediately understands what Treats by DI sells,
and is guided down to the products, with reassurance about how the shop works.

**Why this priority**: Presentation and reassurance increase confidence and conversions, but the
page is already usable without them, so they come after the catalog itself.

**Independent Test**: Can be fully tested by opening the root page and confirming the header, hero
headline and call-to-action, and products section are present, that the trust strip appears only when
verified messages exist (FR-020a), and that the call-to-action moves the shopper to the products
using only the keyboard or a single click.

**Acceptance Scenarios**:

1. **Given** a shopper opens the root page, **When** the page finishes loading, **Then** they see
   the shop name, an owner-approved hero headline in Bosnian, and a call-to-action.
2. **Given** the shopper activates the hero call-to-action, **Then** the page moves to the
   products section without a full page reload.
3. **Given** the shopper reads the trust strip, **Then** it shows only messages confirmed by
   the shop owner — initially cash on delivery as the only payment method — and never presents
   unverified marketing claims.
4. **Given** no verified trust message exists, **Then** the trust strip is not rendered (FR-020a).
5. **Given** a control in the design has no working destination, **Then** it is not rendered on the
   page. (Revision 2026-12-09: search, favourites, the local cart, recipes, and about now have
   working destinations; card payment and checkout remain out of scope and are not shown.)

---

### Edge Cases

- The catalog returns an empty array: the page shows the empty state in the products section, not a
  blank area and not an error; the hero remains visible, and the trust strip remains visible only if
  verified messages exist.
- The catalog returns one or more rows but every row is invalid or unavailable: all rows are dropped
  and the page shows the error state, not the empty state (FR-010).
- Some returned rows are invalid but others are valid: the invalid rows are dropped and the valid
  products are still shown; the error state applies only if every returned row is dropped.
- The catalog service is slow to respond: the loading indication remains visible and the page does
  not flash empty content or show incomplete cards.
- The catalog service fails or times out: the error state replaces the loading state within the
  products section and the retry action is available.
- A product has no mapped image, or the image fails to load: a neutral fallback image is shown
  instead, never a broken-image icon or a fabricated product photo.
- A product has a very long name or description: text wraps without breaking the layout or hiding
  the price.
- A price has no decimal part or one decimal place (for example 13 or 13.5): it is still displayed
  with exactly two decimals (13,00, 13,50).
- A product carries a very large package weight or a price much higher than typical: both are
  displayed accurately and legibly.
- The catalog grows to many products: the page remains scrollable and usable without truncating the
  list.
- The page is viewed on a small phone screen: header, hero, cards, and trust strip stack and remain
  readable without horizontal scrolling.
- Availability changes on the server after the page was opened: the change is reflected on the next
  load or retry; the page never invents availability.
- No verified trust messages are configured: the trust strip is omitted (FR-020a).
- The design mockup shows card-payment and checkout elements; these are not approved and are not
  rendered. Approved claims (domestic production in small batches, natural ingredients, cash on
  delivery, delivery across Bosnia and Herzegovina) are rendered from the trust content source.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The page MUST list every product that is currently available for sale, ordered
  alphabetically by product name (A–Z, case-insensitive, using a stable comparison).
- **FR-002**: The page MUST NOT display products that are marked unavailable.
- **FR-003**: Each listed product MUST show its image, name, description, price, and package weight.
- **FR-004**: Prices MUST be displayed in BAM (KM) with exactly two decimal places, a comma as the
  decimal separator, no thousands separator, and the KM currency indicator, using one consistent
  format across all products (for example `1250,00 KM`).
- **FR-005**: Package weight MUST be displayed in grams with a clear unit label.
- **FR-006**: The page MUST show a loading indication while product data is being retrieved.
- **FR-007**: The page MUST show a distinct empty-state message when there are no available
  products, and this state MUST be visually and textually different from the error state.
- **FR-008**: The page MUST show a distinct error message with a retry action when product data
  cannot be retrieved.
- **FR-009**: Retrying MUST attempt to retrieve the catalog again and, on success, replace the
  error state with the product list.
- **FR-010**: The page MUST NOT display fabricated, placeholder, or partially filled product
  information. Invalid product rows MUST be dropped while valid rows are still displayed. The error
  state MUST be shown only when no valid products remain and the response contained invalid rows.
- **FR-011**: Each product entry MUST allow the shopper to mark it as a favourite and to add it to
  the browser-local cart. Favouriting MUST NOT require an account and MUST persist across reloads in
  the same browser.
- **FR-012**: The page MUST be usable on mobile and desktop screen sizes without horizontal
  scrolling.
- **FR-013**: All page content and any interactive controls MUST be operable by keyboard and
  announced meaningfully to assistive technologies.
- **FR-014**: The page MUST NOT require the shopper to sign in or provide personal information to
  view the product list.
- **FR-015**: Checkout, payments (including card payments and Monri), delivery-fee calculation,
  order submission, user accounts, product detail pages, separate navigable routes, pagination, and
  shopper-controlled sorting are out of scope. The alphabetical A–Z ordering required by FR-001 is
  applied automatically.
- **FR-016**: The product landing page MUST be shown at the site root address, without requiring
  the shopper to navigate from another page.
- **FR-017**: The page MUST present, in this order, a brand header with the shop name, a hero
  section with a headline, a short supporting description and a call-to-action, the products
  section, a recipes section, an about section, and a trust strip (rendered only when verified
  messages exist, per FR-020a). All hero copy MUST be owner-approved and factual.
- **FR-018**: The hero call-to-action MUST move the shopper to the products section without a full
  page reload and MUST be operable from the keyboard.
- **FR-019**: Each product card MUST show a product image sourced from temporary bundled image
  assets mapped to products by the frontend, with a neutral fallback when no image is mapped or the
  image fails to load. Until the owner supplies real photos, every product resolves to the neutral
  placeholder; images cut from the mockup MUST NOT be used. Images MUST have a text alternative
  that names the product.
- **FR-020**: The trust strip MUST render only messages from a single owner-verified content
  source and MUST NOT present any unverified marketing claim. Approved claims are domestic
  production in small batches, natural ingredients, cash on delivery, and delivery across Bosnia
  and Herzegovina. Card payments (including Monri) are not approved and MUST NOT be shown.
- **FR-020a**: The trust strip MUST remain data-driven so verified messages can be added or
  removed later without redesigning the page. It MUST NOT render at all when the verified message
  list is empty, and it MUST NOT display placeholder, "coming soon", or implied claims. This
  requirement is the canonical rule for the strip's visibility in every state.
- **FR-021**: Controls from the design that have no working destination MUST NOT be rendered (for
  example card payment, checkout, and order submission in this iteration).
- **FR-022**: The document MUST declare the Bosnian language (`lang="bs"`), and all page copy MUST
  be written in Bosnian.
- **FR-023**: The header MUST offer a search control that filters the product grid by product name
  and description. The filter MUST ignore case and diacritics. When the query matches no products,
  the page MUST explain this and offer to clear the search.
- **FR-024**: The local cart MUST let the shopper add a product, change item quantities, remove an
  item, and clear the cart. It MUST show the item count and a formatted total. It MUST persist in
  the browser. It MUST NOT submit an order or process a payment.
- **FR-025**: The page MUST include a recipes section with breakfast-serving suggestions and an
  about section describing the shop. Their navigation links MUST point to sections that exist.
- **FR-026**: The cart drawer MUST trap neither keyboard focus outside the page nor leave the page
  in a locked state after closing; it MUST close with Escape and return focus to the control that
  opened it.

### Key Entities

- **Product (catalog item)**: A granola product offered by Treats by DI. For display, it has a
  name, a description, a price in BAM (KM), a package weight in grams, and an availability state.
  Only products with an availability state of available appear on this page.
- **Product presentation image (frontend-only)**: A temporary image asset bundled with the frontend
  and mapped to a product for display purposes. It is not part of the catalog data and carries no
  claim about ingredients or packaging beyond the owner-approved mockup.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The complete available product list is visible within 3 seconds of opening the page,
  measured on a typical mobile connection (Fast 3G throttling with a cold cache).
- **SC-002**: 100% of displayed prices show exactly two decimal places, a dot decimal separator, no
  thousands separator, and the KM indicator.
- **SC-003**: Zero unavailable products are displayed across 100% of page loads.
- **SC-004**: A shopper can identify a product's name, price, and package weight without leaving or
  scrolling horizontally on the page, at any screen width from 320 pixels upward.
- **SC-005**: When the catalog cannot be loaded, 100% of attempts show an error message and a retry
  action within 5 seconds of the failure.
- **SC-006**: After a successful retry following a failure, the shopper sees the product list
  without reloading the page.
- **SC-007**: An automated accessibility audit reports zero critical issues on the page in its
  loaded, empty, and error states.
- **SC-008**: The page never displays placeholder or fabricated products: 100% of displayed
  entries correspond to real available products in the catalog.
- **SC-009**: Products appear in alphabetical order by name on 100% of page loads, regardless of
  the order in which the catalog returns them.
- **SC-010**: In 100% of attempts, activating the hero call-to-action reaches the product list
  section, including when using only the keyboard.
- **SC-011**: 100% of product cards show either a mapped image or the neutral fallback; no broken
  images are shown.
- **SC-012**: Zero rendered controls lead to a missing destination (search, favourites, cart,
  recipes, and about links all work); no card-payment or checkout control is rendered.
- **SC-013**: 100% of trust-strip messages come from the owner-verified content list; zero
  unverified marketing claims (card payments, Monri, checkout) appear.
- **SC-014**: When the verified message list is empty, the trust strip is not rendered (zero empty
  bands or placeholder claims).
- **SC-015**: 100% of hero and trust-strip copy comes from the approved content sources and is
  written in Bosnian; zero unapproved claims (for example card payments) appear.

## Assumptions

- Hero copy is owner-approved and factual (approved 2026-12-09 from the supplied mockup, excluding
  card-payment claims).
- The shop operates in Bosnia and Herzegovina, so the page language is Bosnian (`lang="bs"`).
- The backend catalog service already exists and exposes the available granola products; the
  frontend consumes it and does not own product data.
- Currency is BAM, displayed as "KM", because the shop operates in Bosnia and Herzegovina.
- The catalog is small enough that a single page listing all available products is sufficient, so
  pagination and infinite scrolling are not needed initially.
- Product images are not part of the catalog data today; the owner will supply individual files,
  and until then the frontend shows the neutral placeholder. Images cut from the mockup are not
  used. The frontend maps files to products and falls back to the placeholder when one is missing.
- Product entries open no detail page; a product detail page will be specified separately.
- Shoppers can search, favourite, and build a browser-local cart without an account. No order,
  checkout, or payment behavior is included.
- Approved business claims are limited to those the owner has confirmed: domestic production in
  small batches, natural ingredients, cash on delivery, and delivery across Bosnia and Herzegovina.
  Card payments and checkout are NOT confirmed and MUST NOT be shown until the owner adds them.
- Shoppers have a browser capable of running the shop application and a network connection to the
  catalog service; offline browsing is out of scope.
- Each page load or retry reflects the catalog's current availability; no client-side availability
  caching is required.
