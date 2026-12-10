<!--
Sync Impact Report
- Version change: (none) -> 1.0.0 (initial adoption)
- List of modified principles: none (initial adoption)
- Added sections: "Core Principles" (I-X), "Technical Constraints & Stack (Frontend Only)",
  "Development Workflow & Delivery Discipline", "Governance"
- Removed sections: none
- Follow-up TODOs: none
-->
# Treats by DI Frontend Constitution

## Core Principles

### I. API Contract First (Typed Client)
The frontend MUST treat the backend REST API as the single contract for data. All HTTP access MUST
go through a dedicated, typed API/client layer rather than ad-hoc `fetch` calls scattered across
components. Request and response shapes MUST be explicitly typed and MUST mirror the published API
contract; the frontend MUST NOT invent endpoints, query parameters, fields, or status-code
behaviors. Error responses (including the backend's standard error shape with `timestamp`, `status`,
`error`, `message`, `path`, and `errors`) MUST be handled explicitly and surfaced as user-safe
messages.

### II. Component Architecture and Separation of Concerns
UI MUST be built from small, composable, single-responsibility components. Presentational
components MUST focus on rendering and MUST receive data and callbacks via typed props; data
fetching, orchestration, and reusable logic MUST live in hooks or a dedicated state/API layer.
Business rules MUST NOT be duplicated from the backend into the UI; the frontend renders and
collects input, it does not re-implement catalog, pricing, or availability rules.

### III. Type Safety and Strict TypeScript
TypeScript MUST be used with strict compiler settings enabled. The `any` type MUST NOT be
introduced without an explicit, documented justification. API models, component props, hook
returns, and async states MUST be explicitly typed. UI states that are mutually exclusive (for
example idle, loading, empty, error, success) SHOULD be modeled as discriminated unions so invalid
states are unrepresentable.

### IV. State Management Discipline
State MUST be kept as local as possible. Server-derived data MUST be owned by the data-fetching
layer and MUST NOT be copied into long-lived global state that can drift from the server. Global
state MUST be introduced only for genuinely cross-cutting concerns and MUST be justified. Derived
values MUST be computed rather than duplicated. Loading, empty, and error states MUST always be
represented explicitly in the UI.

### V. Accessibility and Responsive Experience
Every user-facing view MUST use semantic HTML, be fully keyboard-operable, and provide accessible
names and focus behavior for interactive elements. Color MUST NOT be the only means of conveying
information. Layouts MUST be responsive and usable on mobile viewports, since most shoppers are
expected to browse on phones. Monetary values MUST be displayed in BAM (KM) with two decimal
places and no hard-coded currency assumptions outside a single formatting utility.

### VI. Automated Testing (Vitest + React Testing Library)
Automated tests MUST use Vitest with React Testing Library (or an explicitly approved equivalent)
and MUST test behavior from the user's perspective rather than implementation details. Critical
paths (browsing products, product detail, rendering of prices and availability, and error/empty
states) MUST be covered proportionally to risk. Tests MUST be deterministic and MUST NOT depend on
uncontrolled live network calls; API calls MUST be mocked or stubbed at the client boundary.

### VII. Security and Sensitive Data Protection
Secrets, credentials, and private keys MUST NOT be committed to source control or bundled into
client code; only values that are safe to expose publicly may reach the browser. The frontend MUST
treat all API data and user input as untrusted, MUST NOT inject untrusted content as raw HTML, and
MUST NOT log tokens or unnecessary personal data. Authentication and authorization decisions are
enforced by the backend; the frontend MUST NOT assume that hiding UI is a security control.

### VIII. Performance and Bundle Discipline
The application MUST stay fast on modest mobile connections. New runtime dependencies MUST be
justified by a clear need, and large dependencies MUST be avoided or code-split. Routes and heavy
views SHOULD be lazily loaded. Images and other assets MUST be sized and served appropriately.
Performance regressions in core browsing paths MUST be treated as defects.

### IX. Readable, Maintainable, Low-Complexity Code
Code MUST remain readable and maintainable. Unnecessary complexity and premature abstraction MUST
be avoided (YAGNI). File and component naming, folder structure, and boundaries MUST be clear and
consistent. Important technical decisions MUST be explainable in beginner-friendly language during
review and handoff.

### X. Product Content Integrity
The frontend MUST NOT invent product information, prices, ingredients, allergens, delivery
conditions, or availability. All product content MUST come from the backend API or from explicitly
approved fixtures used for tests and local development. Missing or unavailable data MUST be
represented honestly (for example an empty catalog or "currently unavailable") rather than being
filled with placeholder products or fabricated claims.

## Technical Constraints & Stack (Frontend Only)

This constitution governs frontend development only. The backend (Java, Spring Boot, MySQL) is a
separate repository and MUST NOT be modified from this project.

- Language: TypeScript with React.
- Build tooling: Vite.
- Testing: Vitest with React Testing Library (or an explicitly approved equivalent).
- Data access: HTTP REST against the backend API (versioned under `/api/v1`), through a typed client
  layer.
- Currency: BAM (KM), formatted with two decimal places via a single shared formatting utility.
- The frontend MUST NOT introduce additional technologies, frameworks, or dependencies without
  explaining why they are needed. This includes state managers, UI kits, CSS frameworks, routers,
  and analytics libraries beyond agreed scope.
- Backend business logic MUST NOT be reimplemented in the frontend. The frontend consumes the API
  contract; it does not own catalog, pricing, availability, or order rules.
- Environment-specific configuration MUST be provided via environment variables that are safe to
  expose to the browser; secrets MUST NOT be included.

## Development Workflow & Delivery Discipline

- Work incrementally, one feature at a time. Do not generate the entire application at once.
- Before implementing a feature, create its specification, implementation plan, and tasks (per the
  project's Spec Kit workflow) and obtain agreement on scope for that stage.
- Implement only the tasks agreed for the current stage. Do not modify unrelated parts of the
  application.
- Explain important technical decisions in beginner-friendly language.
- Do not introduce additional technologies or dependencies without explaining why they are needed.
- Ask for clarification when an important requirement is unclear.
- Do not invent product information, prices, ingredients, allergens, or delivery conditions.
- Reviews MUST verify compliance with this constitution, including component boundaries, type
  safety, API-layer usage, accessibility, testing expectations, and security practices.

## Governance

This constitution supersedes local practices when they conflict for this frontend repository.
Amendments MUST be documented in this file with a version bump and an updated `Last Amended`
date. Any amendment MUST include a clear rationale and, for breaking governance changes, a
migration or communication plan.

Versioning policy:
- MAJOR: Backward-incompatible governance or principle removals/redefinitions.
- MINOR: New principle/section added or materially expanded guidance.
- PATCH: Clarifications, wording, typo fixes, non-semantic refinements.

Compliance review expectations:
- Reviewers MUST verify changes against the current constitution during review.
- Complexity or policy exceptions MUST be justified in writing and tied to a follow-up plan when
  appropriate.

**Version**: 1.0.0 | **Ratified**: 2026-12-08 | **Last Amended**: 2026-12-08
