# Integration PRDs — Team Support

> **Effort Rating Scale**
> | Rating | Description |
> |--------|-------------|
> | ⭐ 1   | Minimal setup. Read-only API, well-documented, low risk. Suitable for developers new to integrations. |
> | ⭐⭐ 2 | Simple CRUD or form POST. Requires API auth setup and basic error handling. |
> | ⭐⭐⭐ 3 | Moderate complexity. Involves server-side logic, data mapping, or third-party auth flow. |
> | ⭐⭐⭐⭐ 4 | High complexity. Webhooks, multi-step flows, CRM sync, or payment-adjacent work. Pair programming recommended. |
> | ⭐⭐⭐⭐⭐ 5 | Reserved for full OAuth flows, bi-directional syncs, or integrations with sparse documentation. Senior review required before merge. |

> **Instructor Note:** Integrations are assigned by team based on static page workload. Teams managing more static content pages have been assigned lower-effort integrations to balance sprint capacity.

> **Project Note:** This codebase currently has **no API routes, no authentication, and no database**. These PRDs include setup instructions for creating your first API routes using the Next.js App Router (`app/api/` convention). The project uses **Next.js 16**, **React 19**, **TypeScript (strict)**, **Tailwind CSS v4**, and the `@/` import alias. Reuse existing shared components from `components/shared/` (Input, Textarea, Select, Button, Card, Alert, etc.) wherever possible.

> **Current Website Context:** The existing UILC website (uilc.org) runs on Joomla with YOOtheme. The current Loan Bank section on the homepage mentions equipment loan availability with hours (8am–3:30pm) but has no online inventory browsing. The current referral form is a native Joomla form (YOO Essentials plugin) that emails staff — it does **not** POST to CIL Suite's API. CIL Suite is used separately via hosted intake forms at `secure.cilsuite.com`. These PRDs describe replacing both patterns with integrated solutions on the new Next.js site.

---

## PRD: Airtable — Equipment Loan Bank

**Team:** Support
**Effort Rating:** ⭐⭐ 2
**Status:** In Progress
**Author:**
**Last Updated:** 2026-04-15

---

### Implementation Status & Decisions (2026-04-15)

> This section documents what was actually built, decisions that changed the original spec, and remaining work.

#### Decisions Made

1. **Schema delivered and Airtable base instantiated.** The team delivered a full DDL (`docs/equipment-loan-ddl.docx.md`). The coordinator built the Airtable base with modifications:
   - **Checkouts + Loan History merged into one "Loans" table** (statuses: Active, Returned, Overdue, Lost). Eliminated redundancy and sync triggers between two tables.
   - **Added "Office" field** (SLC, Tooele) to Equipment for location tracking.
   - **Removed separate "Available" checkbox** — availability is derived from Status field (`Status = "Available"` means it shows on the public site).
   - **Condition values expanded:** New, Good, Fair, Poor, Broken (5 values).
   - **Status values expanded:** Available, Checked Out, Reserved, Maintenance, Decommissioned (5 values).
   - **Category values:** Mobility, Hearing, Vision, Daily Living, Communication, Ramps & Access, Other (7 values).
   - **Removed `equipment_name` from Loans** — Airtable Lookup fields handle this natively.

2. **Staff write operations descoped from the website.** Staff manage loans, holds, and borrowers through Airtable's own interface (forms, automations, views). No staff admin endpoints on the website.

3. **Airtable base includes automations, forms, and interfaces** set up via Airtable's AI agent — checkout/return/hold workflows are automated within Airtable.

#### Coordinator Setup — COMPLETE

- [x] Airtable base instantiated with 4 tables (Equipment, Borrowers, Loans, Holds)
- [x] Automations configured (checkout → mark unavailable, return → mark available, lost → decommission, hold fulfilled → reserve, hold cancelled → free)
- [x] Forms created (New Checkout, Place Hold, Add Equipment)
- [x] Interfaces created (Dashboard, All Inventory, Active Loans, Overdue, Pending Holds, Needs Attention)
- [x] Personal Access Token generated with `data.records:read` scope
- [x] Base ID and table name provided to team
- [x] `AIRTABLE_API_KEY`, `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE_NAME` configured in `.env.local`
- [x] Test data seeded (10 equipment items with mixed categories, conditions, offices, statuses)

#### Completed Work

| Item | File(s) | Status |
|------|---------|--------|
| Database schema design | `docs/equipment-loan-ddl.docx.md` | **Complete** |
| Airtable client library | `lib/airtable.ts` | **Complete** — typed records, category/status/condition enums |
| Public API route | `app/api/equipment/route.ts` | **Complete** — GET with 60s cache |
| Equipment listing page | `app/equipment-loans/page.tsx` | **Complete** — server-rendered grid |
| Equipment card component | `components/help/EquipmentCard.tsx` | **Complete** — condition badge colors, office label |

#### Equipment Inventory & Display Decisions (2026-04-19)

UILC provided the full equipment inventory list. Key decisions from Heather:

- **Default quantity:** 10 of each item for now (interim until real counts are available)
- **Out-of-stock messaging:** Instead of "Out of Stock", display **"Contact us to check availability"**
- **Images:** Use generic stock images of each item type. **Do not use images with people in them.**
- **Hold/reservation window:** 5 days (changed from the originally proposed 24 hours)
- **Loan Bank hours:** 8:30am–3:30pm (confirmed)
- **Powerchair:** Display as "Please call us for availability" — no standard inventory count

**Actual equipment categories from UILC** (differs from original planned categories):
- Wheelchairs (16", 18", 20", 22", 24")
- Walkers (4-wheel, 4-wheel foldable, bariatric)
- Crutches (4'6"–5'7", 5'3"–6'7")
- Mobility & Transport (adult stroller, powerchair)
- Bathroom & Bathing Equipment (transfer bench, bedside commode, bariatric commode, bath rail, bathtub bar, bathtub bar dual level)
- Bed & Positioning Aids (bed cane, arm plate)
- Bariatric Equipment (bariatric wheelchair 24")

> Full item descriptions with details are available in the project docs / team chat. Each item includes a description that should be displayed on the equipment card.

#### Remaining Work

- [ ] **Add category filter UI** to `/equipment-loans` page — filter by Wheelchairs, Walkers, Crutches, Mobility & Transport, Bathroom & Bathing, Bed & Positioning, Bariatric
- [ ] **Add office location filter** (SLC / Tooele) to equipment page
- [ ] **Populate real equipment data** in Airtable — use UILC's provided inventory list with 10 units per item as default quantity
- [ ] **Source stock images** for each equipment item — no people in images
- [ ] **Implement "Contact us to check availability" messaging** — replace any "Out of Stock" labels
- [ ] **Test with real Airtable data** — verify images display correctly (Airtable attachment URLs), condition badges show correct colors
- [ ] **Verify Airtable automations** — test that creating a Loan marks equipment as Checked Out, returning marks it Available, etc.
- [ ] **Mobile responsiveness testing** on equipment cards grid
- [ ] **Accessibility audit** on equipment listing page (axe-core scan)

#### Environment Variables

| Variable | Status |
|----------|--------|
| `AIRTABLE_API_KEY` | **Configured** — `data.records:read` scope |
| `AIRTABLE_BASE_ID` | **Configured** — `app2ZX6tVZQLFOMK7` |
| `AIRTABLE_TABLE_NAME` | **Configured** — `Equipment` |

---

> **Original spec preserved below for reference.** The staff write endpoints and admin interface sections are descoped — staff use Airtable directly.

---

### 1. Overview

The Utah Independent Living Center (UILC) operates a physical equipment loan program, lending mobility aids, hearing devices, ramps, and other assistive technology to community members. The current uilc.org website mentions the Loan Bank with operating hours but provides no way to browse available equipment online. Inventory tracking is planned to use Airtable — a cloud-based spreadsheet/database hybrid — as the source of truth.

This integration connects the UILC website to that Airtable base so visitors can browse available equipment directly on the site, and authenticated staff members can update loan statuses (e.g., mark an item as "checked out" or "returned") without leaving the website. This reduces the need for staff to context-switch between the website and Airtable, and gives the public real-time visibility into what's available.

> ⚠️ **Prerequisite:** The Airtable base will be instantiated by the project coordinator (Lauren) based on the team's schema design. **Your first deliverable is the database schema** — see the "Airtable Schema Design" section below.

---

### 📋 Coordinator Setup (Lauren)

- [ ] Instantiate the Airtable base from the team's submitted schema design
- [ ] Generate a Personal Access Token at [airtable.com/create/tokens](https://airtable.com/create/tokens)
- [ ] Provide the Base ID (starts with `app`) and table name(s) to the team
- [ ] Add `AIRTABLE_API_KEY`, `AIRTABLE_BASE_ID`, and `AIRTABLE_TABLE_NAME` to the deployment environment variables

---

### 1a. Airtable Schema Design (Team Deliverable)

Before writing any integration code, the Support team must design the Airtable database schema for the Equipment Loan Bank. This is a critical first step — the schema determines the table structure, field names, field types, and relationships that the API integration will depend on.

**What to deliver:**
- A document (markdown, spreadsheet, or diagram) describing the proposed table(s), fields, field types, and any lookup/linked-record relationships
- Consider what fields are needed for the public-facing equipment listing vs. internal staff tracking
- Think about: equipment categories, availability status values, condition tracking, loan history, borrower info, images, etc.
- Include any views or filters that would be useful (e.g., "Available Items" view, "Checked Out" view)

**Guidelines:**
- Use Airtable's field types appropriately (Single Select for status, Attachment for images, Date for loan dates, etc.)
- Keep the schema simple enough to be maintainable by non-technical UILC staff
- Consider what data the website needs to display vs. what stays internal to Airtable
- Review the [Airtable field types documentation](https://airtable.com/developers/web/api/field-model) for available options

> ℹ️ **Process:** Once the schema design is complete, submit it to Lauren (the project coordinator) for review. Lauren will create the Airtable base and tables according to your design, then provide the team with the Base ID and table name(s) needed for the environment variables. You can begin coding the API integration in parallel using mock data that matches your proposed schema.

---

### 2. Goals & Non-Goals

**Goals:**
- Design the Airtable database schema for the Equipment Loan Bank and submit it to the project coordinator for instantiation
- Display a searchable, filterable list of available equipment on the public `/equipment-loans` page
- Allow authenticated staff to update the loan status of equipment records from an admin interface
- Ensure the equipment list stays in sync with Airtable as the source of truth (no local database copy)
- Provide a responsive, accessible UI that works on mobile devices (many users browse on phones)
- Handle Airtable API errors gracefully so the page never shows a broken state to users

**Non-Goals:**
- Building a full equipment management CRUD interface (Airtable remains the admin tool for adding/removing items)
- Implementing user authentication for the public side — only staff actions require auth
- Replacing Airtable with a local database — Airtable is the source of truth and will remain so

---

### 3. User Stories

> As a **community member**, I want to browse available assistive equipment on the UILC website so that I can find what I need without calling the office.

> As a **UILC staff member**, I want to update an equipment item's loan status (available, checked out, reserved) from the website so that I don't have to switch to Airtable every time someone borrows or returns something.

> As a **developer maintaining this integration**, I want all Airtable API calls to go through server-side API routes with proper error handling so that API keys are never exposed and failures are logged for debugging.

> As a **community member with a disability**, I want the equipment listing to be fully keyboard-navigable and screen-reader accessible so that I can use it regardless of how I interact with websites.

---

### 4. Technical Architecture

#### System Diagram (Data Flow)

1. A visitor loads the `/equipment-loans` page in their browser.
2. The page component (server component) calls the internal Next.js API route `GET /api/equipment`.
3. The API route calls the Airtable REST API with the server-side API key, requesting all records from the "Equipment" table where `Available = TRUE()` (or all records for the staff view).
4. Airtable returns JSON records. The API route maps them to a typed `EquipmentRecord` shape and returns them to the page.
5. The page renders the equipment list using existing shared components (Card, Badge, etc.).
6. For staff updates: an authenticated staff member clicks "Update Status" on an item. The browser sends a `PATCH /api/equipment/[id]` request to the API route.
7. The API route validates the request, checks staff authentication, then sends a `PATCH` to the Airtable REST API to update the record.
8. Airtable confirms the update. The API route returns the updated record to the browser, which refreshes the display.

#### Data Flow Table

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Loads equipment page | Browser → Next.js | Page request |
| 2 | Next.js Server | Fetches equipment list | API Route → Airtable API | `GET` with filter formula |
| 3 | Airtable | Returns records | Airtable API → API Route | JSON array of equipment records |
| 4 | Next.js Server | Maps & returns data | API Route → Browser | Typed `EquipmentRecord[]` |
| 5 | Staff Member | Updates loan status | Browser → API Route | `PATCH` with `{ status: "Checked Out" }` |
| 6 | API Route | Validates & forwards | API Route → Airtable API | `PATCH` with field updates |
| 7 | Airtable | Confirms update | Airtable API → API Route | Updated record JSON |

#### Client-Side vs. Server-Side Responsibilities

| Responsibility | Side | Rationale |
|----------------|------|-----------|
| Airtable API calls | **Server only** | API key must never reach the browser |
| Equipment list rendering | **Client** | Interactive filtering and search |
| Status update form submission | **Client → Server** | Client sends user intent; server validates and forwards |
| Input validation/sanitization | **Server** | Never trust client-side validation alone |
| Error logging | **Server** | Full error details logged server-side; generic message to client |

#### Environment Variables

| Variable | Description |
|----------|-------------|
| `AIRTABLE_API_KEY` | Personal access token for Airtable API (generate at airtable.com/create/tokens) |
| `AIRTABLE_BASE_ID` | The ID of the Airtable base containing the Equipment table (starts with `app`) |
| `AIRTABLE_TABLE_NAME` | Name of the equipment table in Airtable (default: `"Equipment"`) |

#### Security Considerations

> ⚠️ **Security note:** The Airtable API key grants read/write access to the entire base. Store it exclusively in `.env.local` and verify it is listed in `.gitignore`. Never import the Airtable client library in a file that uses `"use client"`.

> ⚠️ **Security note:** For the staff update endpoint (`PATCH`), implement authentication before this goes to production. At minimum, use a shared secret or session token to verify the caller is staff. Without auth, anyone could update equipment statuses.

> ⚠️ **Security note (OWASP A01 — Broken Access Control):** The `PATCH` endpoint must verify that the caller is authorized to modify records. Do not rely on obscurity (hiding the endpoint) as a security measure.

---

### 5. API Reference Summary

**Airtable REST API**

- **Documentation:** https://airtable.com/developers/web/api/introduction
- **Authentication:** Bearer token in `Authorization` header
- **Rate Limits:** 5 requests per second per base (documented at https://airtable.com/developers/web/api/rate-limits)

**Endpoints Used:**

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/v0/{baseId}/{tableName}` | List records from a table, with optional `filterByFormula` and `sort` params |
| `PATCH` | `/v0/{baseId}/{tableName}/{recordId}` | Update specific fields on a single record |

**Sample Request — List Equipment:**

```http
GET https://api.airtable.com/v0/appXXXXXXXXXX/Equipment?filterByFormula={Available}=TRUE()&sort[0][field]=Name&sort[0][direction]=asc
Authorization: Bearer pat.XXXXXXXXXXXXX
```

**Sample Response — List Equipment:**

```json
{
  "records": [
    {
      "id": "recABC123",
      "fields": {
        "Name": "Standard Wheelchair",
        "Category": "Mobility",
        "Available": true,
        "Condition": "Good",
        "Description": "Adult standard wheelchair, adjustable footrests",
        "Image URL": "https://dl.airtableusercontent.com/example.jpg"
      },
      "createdTime": "2025-01-15T10:30:00.000Z"
    }
  ],
  "offset": "itrXXXXXX"
}
```

**Sample Request — Update Loan Status:**

```http
PATCH https://api.airtable.com/v0/appXXXXXXXXXX/Equipment/recABC123
Authorization: Bearer pat.XXXXXXXXXXXXX
Content-Type: application/json

{
  "fields": {
    "Available": false,
    "Loan Status": "Checked Out",
    "Borrower Name": "Jane Doe",
    "Checkout Date": "2026-03-30"
  }
}
```

**Sample Response — Update:**

```json
{
  "id": "recABC123",
  "fields": {
    "Name": "Standard Wheelchair",
    "Category": "Mobility",
    "Available": false,
    "Loan Status": "Checked Out",
    "Borrower Name": "Jane Doe",
    "Checkout Date": "2026-03-30",
    "Condition": "Good"
  },
  "createdTime": "2025-01-15T10:30:00.000Z"
}
```

---

### 6. Implementation Guide

#### Phase 1: Schema Design & Airtable Client Setup (Days 1–2)

**Goal:** Design the database schema, install the SDK, and create the server-side Airtable client module.

**What to do:**

1. **Design the schema** — Complete the deliverable described in Section 1a above. Submit it to Lauren before proceeding.
2. **Install the Airtable SDK:**

```bash
npm install airtable
npm install --save-dev @types/node
```

3. **Add environment variables** to `.env.local` and `.env.example`:

```bash
# .env.example — add these lines (no values, just variable names)
AIRTABLE_API_KEY=
AIRTABLE_BASE_ID=
AIRTABLE_TABLE_NAME=
```

4. **Create `src/lib/airtable.ts`** — This is a server-side-only module. It should contain:
   - An `EquipmentRecord` interface that defines the typed shape of an equipment item as used by the rest of the app (decoupled from Airtable's raw field names)
   - A `LoanStatus` union type for valid status values (e.g., `'Available' | 'Checked Out' | 'Reserved'`)
   - A private `getBase()` function that reads env vars and returns an Airtable base client (throw a clear error if env vars are missing)
   - A private `mapRecord()` function that maps raw Airtable field objects to your `EquipmentRecord` type (handle missing/null fields with sensible defaults)
   - An exported `getAvailableEquipment()` async function that fetches records where `Available = TRUE()`, sorted by name, and returns `EquipmentRecord[]` (return empty array on error, log the error server-side)
   - An exported `getAllEquipment()` async function for the staff view (all records, regardless of availability)
   - An exported `updateLoanStatus(recordId, status)` async function that patches a record's loan status and availability fields, returning the updated record or null on failure

**Reference documentation:**
- [Airtable.js SDK usage](https://www.npmjs.com/package/airtable) — see the "Usage" section for `base(tableName).select()` and `.update()` patterns
- [Airtable REST API: List Records](https://airtable.com/developers/web/api/list-records) — `filterByFormula` and `sort` parameter syntax
- [Airtable REST API: Update Record](https://airtable.com/developers/web/api/update-record) — PATCH request format

> ⚠️ **Important:** Never import `src/lib/airtable.ts` in any file that uses `"use client"`. This module contains your API key access and must stay server-side only.

---

#### Phase 2: Read-Only API Route & Equipment Page (Days 2–3)

**Goal:** Create the public GET endpoint and the equipment listing page.

**What to do:**

1. **Create `app/api/equipment/route.ts`** — A GET route handler that:
   - Calls `getAvailableEquipment()` from your Airtable module
   - Returns the array as JSON
   - Sets `Cache-Control: public, s-maxage=60, stale-while-revalidate=120` to reduce Airtable API load
   - Catches errors and returns a 500 with a generic user-friendly message (never leak internal error details)

2. **Create an `EquipmentCard` component** (e.g., `components/help/EquipmentCard.tsx`) — A `"use client"` presentational component that:
   - Receives an `EquipmentRecord` as a prop
   - Uses the existing `Card` and `Badge` shared components from `components/shared/`
   - Displays the equipment image (with descriptive alt text), name, category, condition badge, and description
   - Look at `components/shared/Card.tsx` and `components/shared/Badge.tsx` for available props and variants

3. **Create the equipment listing page** at `app/equipment-loans/page.tsx` — A server component that:
   - Fetches data from your `/api/equipment` route (use `fetch()` with `next: { revalidate: 60 }`)
   - Renders equipment items in a responsive grid using your `EquipmentCard`
   - Shows an empty state using the shared `Alert` component when no equipment is available
   - Includes page metadata (`title`, `description`) for SEO
   - Provides contact info (phone number) as a fallback

**Reference patterns in the codebase:**
- Look at `components/shared/` for existing Card, Badge, Alert, and Section components
- Look at existing pages in `app/` for the standard page structure and metadata pattern

> ℹ️ **Tip:** Check if `app/equipment-loans/` already exists as a placeholder before creating it — you may need to update rather than overwrite.

> ⚠️ **Security note (OWASP A05 — Security Misconfiguration):** The `Cache-Control` header is set to `public` because this is non-sensitive data. If you add staff-only data to this endpoint later, switch to `private` or `no-store`.

---

#### Phase 3: Staff Update Endpoint (Day 3)

**Goal:** Create an API route that allows staff to update equipment loan statuses.

**What to do:**

1. **Create `app/api/equipment/[id]/route.ts`** — A PATCH route handler that:
   - Extracts the `id` from the dynamic route params
   - Parses the JSON request body and validates that `status` is one of the allowed `LoanStatus` values (reject anything else with a 400)
   - Validates that the record ID starts with `rec` (Airtable's ID format) — reject invalid IDs with a 400
   - Calls `updateLoanStatus()` from your Airtable module
   - Returns the updated record on success, or a 502 if the Airtable update failed
   - Catches unexpected errors and returns a 500 with a generic message

2. **Add an `// TODO: Add authentication` comment** at the top of the handler — this endpoint must not ship to production without access control, but auth implementation is outside the scope of this sprint.

**Reference documentation:**
- [Next.js Dynamic Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers#dynamic-route-segments) — how to access `params` in route handlers
- [Next.js 16 params are Promises](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) — remember to `await params` before destructuring

> ⚠️ **Security note (OWASP A01 — Broken Access Control):** This endpoint currently has no authentication. Before deploying, add at minimum a staff API key check or integrate NextAuth.js session validation. Never ship a write endpoint without access control.

> ⚠️ **Security note (OWASP A03 — Injection):** Always validate the `id` parameter format before passing it to the Airtable API.

---

#### Phase 4: Testing (Day 4)

**Goal:** Write unit, integration, and E2E tests.

**Testing framework setup:**

```bash
# Install Jest and React Testing Library
npm install --save-dev jest @jest/globals ts-jest @types/jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom

# Install Playwright for E2E
npm install --save-dev @playwright/test
npx playwright install
```

**What to test:**

**Unit tests:**
- `lib/airtable.ts` — `mapRecord` helper: test that raw Airtable field objects are correctly mapped to `EquipmentRecord` types. Test with missing fields, null values, and unexpected data.
- `lib/airtable.ts` — `getAvailableEquipment`: mock the Airtable SDK, verify it calls `select` with the correct filter formula, verify it returns an empty array when the API throws.
- Input validation in the PATCH route: test that invalid statuses are rejected with 400, invalid record IDs are rejected with 400.

**Integration tests:**
- `GET /api/equipment`: mock the Airtable SDK's `.select().all()` method. Assert the response includes correctly shaped JSON. Assert 500 is returned when Airtable is unreachable.
- `PATCH /api/equipment/[id]`: mock `updateLoanStatus`. Assert valid updates return 200. Assert invalid IDs return 400. Assert missing status returns 400.

**E2E tests:**
- Navigate to `/equipment-loans`, verify equipment cards render with correct content, verify the empty state message appears when no items are available.

**Mock data guidance:**
- Create a `__tests__/fixtures/equipment.ts` file with synthetic Airtable records (2-3 items with varied categories, conditions, and availability). Use fake record IDs starting with `rec`. Never use real user data or API keys in tests.

---

### 7. Accessibility & Compliance Notes

- **Equipment listing page:** All Card components must have proper heading hierarchy (`<h3>` inside the card, under the page's `<h1>`). Images must have descriptive `alt` text including the equipment name.
- **Filter/search controls:** If a search or filter UI is added, inputs must have associated `<label>` elements. Use the existing `Input` shared component, which handles `aria-invalid` and `aria-describedby` for error states.
- **Badge component:** Badges conveying condition information must not rely on color alone. The text label ("Good", "Fair", "Needs Repair") already provides this, but verify it with a screen reader.
- **Empty state:** The "no equipment available" message uses the Alert component, which has proper `role="alert"` semantics.
- **Keyboard navigation:** Ensure all interactive elements (links, buttons, form fields) are reachable via Tab and activatable via Enter/Space.
- **WCAG 2.1 AA color contrast:** Verify all text meets 4.5:1 contrast ratio. The project's design tokens have been pre-verified, but custom styles must be checked.
- **PII handling:** The staff update endpoint may handle borrower names. Minimize PII storage — the website only sends status updates, and borrower details remain in Airtable only.

---

### 8. Definition of Done (DoD)

- [ ] Airtable database schema designed and submitted to project coordinator for review and instantiation
- [ ] All environment variables documented in `.env.example`
- [ ] No API keys committed to source control (verified via `git log` + `.gitignore`)
- [ ] Unit test coverage ≥ 80% on `lib/airtable.ts` utility functions
- [ ] Integration tests pass with mocked Airtable API responses
- [ ] At least one E2E test covering the equipment listing page happy path
- [ ] Accessible: equipment listing page passes axe-core scan with zero critical violations
- [ ] Error states handled and user-facing messages are plain language
- [ ] Code reviewed by at least one other team member
- [ ] README updated with Airtable integration setup steps
- [ ] Equipment images have descriptive alt text
- [ ] Staff update endpoint validates input and returns appropriate HTTP status codes
- [ ] Cache-Control headers set on the GET endpoint to reduce Airtable API load

---

### 9. Resources & Further Reading

- [Airtable REST API Documentation](https://airtable.com/developers/web/api/introduction) — Complete API reference including field types, formula syntax, and pagination
- [Airtable Personal Access Tokens](https://airtable.com/create/tokens) — Where staff will generate the API token needed for `.env.local`
- [Airtable.js SDK (npm)](https://www.npmjs.com/package/airtable) — The official Node.js SDK used in this integration
- [Next.js Route Handlers Documentation](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) — How API routes work in the App Router (this project uses Next.js 16)
- [WCAG 2.1 AA Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/?currentsidebar=%23col_customize&levels=aaa) — Accessibility requirements for all form fields and interactive elements
- [Airtable Rate Limits](https://airtable.com/developers/web/api/rate-limits) — 5 requests/second per base; important for understanding caching strategy

---
---

## PRD: CIL Suite — Intake Form Embed

**Team:** Support
**Effort Rating:** ⭐⭐ 2 (reduced — iframe embed, no custom API work)
**Status:** In Progress
**Author:**
**Last Updated:** 2026-04-19

---

### Implementation Status & Decisions (2026-04-19)

> This section documents decisions confirmed with UILC.

#### Decisions Made

1. **Option A confirmed — iframe embed on its own dedicated page.** UILC confirmed the CIL Suite self-intake forms should be embedded via iframe on a standalone page. No custom form, no API integration. Bare minimum approach.

2. **Two separate intake form URLs provided by UILC:**
   - **EEP Self-Intake:** `https://secure.cilsuite.com/external/self_intake_welcome.php?key=VXZYZnQ1WDNVbGM3aXk3dW4zYXRmemIwZlFZeGswN050NDkwUitnSWYwQWxNQjMwL2NlNHNRPT0=`
   - **IL Self-Intake:** `https://secure.cilsuite.com/external/self_intake_welcome.php?key=QUdqbm01MXJwQ3A3aW9UamEzS0U0YmswUnB4WHQwQWdZNmYwdXVuV3IwOVRLUUwwMXd1Z3FBPT0=`

3. **Agency referral form is descoped.** The separate agency referral form (for professionals referring clients) from the current uilc.org is not being rebuilt. The CIL Suite self-intake forms handle both self-referrals and can be used by agencies.

4. **Option B (custom form → CIL Suite API) is eliminated.** CIL Suite does not expose a public REST API for external submissions. The iframe embed is the only viable integration path.

#### Coordinator Setup — COMPLETE

- [x] Confirmed iframe embed approach with UILC
- [x] Obtained both intake form URLs from UILC
- [x] `NEXT_PUBLIC_CILSUITE_INTAKE_URL` to be set in deployment env vars

---

### 1. Overview

CIL Suite is a case management platform purpose-built for Centers for Independent Living. It tracks consumer (client) records, referrals, service plans, and outcome data.

UILC uses CIL Suite's hosted self-intake forms — multi-step form wizards hosted at `secure.cilsuite.com` that write directly into the CIL Suite database. The new website embeds these forms in an iframe on a dedicated page so visitors can complete intake without leaving the site. CIL Suite handles all validation, submission, and data storage internally.

---

### 📋 Coordinator Setup (Lauren) — COMPLETE

- [x] Confirmed iframe embed approach with UILC (Option A — bare minimum, own page)
- [x] Obtained both CIL Suite self-intake URLs from UILC
- [ ] Add `NEXT_PUBLIC_CILSUITE_INTAKE_URL` to deployment environment variables

---

### 2. Goals & Non-Goals

**Goals:**
- Embed CIL Suite's self-intake forms on a dedicated page so visitors can complete intake without leaving the UILC website
- Ensure referral data reaches CIL Suite's database via the embedded form
- Provide a responsive, accessible page wrapper around the CIL Suite iframe
- Include a fallback link to open the form directly for users who cannot use the iframe

**Non-Goals:**
- Building a custom referral form — CIL Suite's embedded form handles everything
- Building an agency referral form — descoped
- Building any API integration with CIL Suite — no REST API is available
- Querying or displaying existing consumer records from CIL Suite on the website
- Handling anti-spam — CIL Suite's form handles its own validation and spam prevention

---

### 3. User Stories

> As a **community member or family member**, I want to submit a self-intake form on the UILC website so that I don't have to call during business hours or navigate to a separate system.

> As a **UILC intake coordinator**, I want online intakes to go directly into CIL Suite so that I can process them without manual data entry.

---

### 4. Technical Architecture

#### System Diagram (Iframe Embed)

1. Visitor navigates to the intake page (e.g., `/help/referral` or `/request-services`).
2. The page displays both CIL Suite intake forms (EEP and IL) with descriptions so visitors can choose the appropriate one.
3. The visitor selects and interacts with the relevant CIL Suite form within the iframe.
4. CIL Suite handles all validation, submission, and data storage internally.
5. The surrounding page provides context, instructions, and UILC branding.

#### Data Flow Table

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Loads intake page | Browser → Next.js | Page request |
| 2 | Browser | Loads CIL Suite form in iframe | Browser → CIL Suite | Iframe src with key parameter |
| 3 | Visitor | Fills out and submits form | Browser (iframe) → CIL Suite | Form data (handled entirely by CIL Suite) |
| 4 | CIL Suite | Processes intake | CIL Suite internal | Consumer/referral record created |

#### Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_CILSUITE_EEP_INTAKE_URL` | EEP Self-Intake form URL |
| `NEXT_PUBLIC_CILSUITE_IL_INTAKE_URL` | IL Self-Intake form URL |

#### Security Considerations

> ⚠️ **Security note:** The iframe `sandbox` attribute must be set to `"allow-forms allow-scripts allow-same-origin allow-popups"`. Do NOT add `allow-top-navigation` — this prevents the iframe from redirecting the parent page.

> ⚠️ **Security note:** CIL Suite intake forms collect PII including names, contact information, and disability-related information. All data is handled entirely by CIL Suite within their iframe over HTTPS. The UILC website never sees, transmits, or stores this data.

---

### 5. API Reference Summary

**No APIs are used.** CIL Suite forms are embedded via iframe. The key parameter in each URL identifies the organization and program.

- **EEP Self-Intake URL:** `https://secure.cilsuite.com/external/self_intake_welcome.php?key=VXZYZnQ1WDNVbGM3aXk3dW4zYXRmemIwZlFZeGswN050NDkwUitnSWYwQWxNQjMwL2NlNHNRPT0=`
- **IL Self-Intake URL:** `https://secure.cilsuite.com/external/self_intake_welcome.php?key=QUdqbm01MXJwQ3A3aW9UamEzS0U0YmswUnB4WHQwQWdZNmYwdXVuV3IwOVRLUUwwMXd1Z3FBPT0=`
- **Technology:** Bootstrap CSS, jQuery, multi-step form wizard with built-in validation
- **Accessibility features:** Built-in font size selector and high-contrast themes

> ℹ️ The CIL Suite hosted form has its own accessibility features (font sizing, color themes) that may differ from the UILC website's design system. The iframe approach means visitors will see CIL Suite's styling inside the frame.

---

### 6. Implementation Guide

#### Phase 1: CIL Suite Iframe Embed & Intake Page (Day 1)

**Goal:** Embed the CIL Suite self-intake forms on a dedicated page on the new UILC website.

**What to do:**

1. **Add the environment variables** to `.env.example` and `.env.local`:

```bash
# .env.example
NEXT_PUBLIC_CILSUITE_EEP_INTAKE_URL=
NEXT_PUBLIC_CILSUITE_IL_INTAKE_URL=
```

```bash
# .env.local
NEXT_PUBLIC_CILSUITE_EEP_INTAKE_URL=https://secure.cilsuite.com/external/self_intake_welcome.php?key=VXZYZnQ1WDNVbGM3aXk3dW4zYXRmemIwZlFZeGswN050NDkwUitnSWYwQWxNQjMwL2NlNHNRPT0=
NEXT_PUBLIC_CILSUITE_IL_INTAKE_URL=https://secure.cilsuite.com/external/self_intake_welcome.php?key=QUdqbm01MXJwQ3A3aW9UamEzS0U0YmswUnB4WHQwQWdZNmYwdXVuV3IwOVRLUUwwMXd1Z3FBPT0=
```

2. **Create a `CilSuiteIntakeForm` wrapper component** (e.g., `components/help/CilSuiteIntakeForm.tsx`) — A `"use client"` component that:
   - Accepts `intakeUrl` (string) and `title` (string, for accessibility) as props
   - Renders a responsive `<iframe>` with the intake URL as `src`
   - Sets the `sandbox` attribute to `"allow-forms allow-scripts allow-same-origin allow-popups"`
   - Sets `loading="lazy"` for performance
   - Includes an accessible `title` attribute and `aria-label` on the iframe
   - Provides a fallback paragraph below the iframe with a direct link to open the form in a new tab, plus the UILC phone number for people who cannot use the embedded form

3. **Create the intake page** at its own dedicated route — A server component that:
   - Reads both intake URLs from the environment
   - Renders a heading, introductory paragraph explaining the two form types (EEP vs IL)
   - Renders the `CilSuiteIntakeForm` component for each form, or a graceful fallback message with phone contact if the env vars are not set
   - Includes page metadata (`title`, `description`) for SEO

**Reference patterns in the codebase:**
- Look at `components/shared/Section.tsx` for the page section wrapper
- Look at existing pages in `app/` for the standard page structure and metadata pattern

---

#### Phase 2: Testing (Day 2)

**Goal:** Verify the embedded forms load and are accessible.

**E2E tests:**
- Navigate to the intake page, verify both iframe containers render
- Verify iframes have correct `sandbox` attributes
- Verify fallback links are present below each iframe
- Verify the page is responsive on mobile viewports
- Run axe-core accessibility scan

---

### 7. Accessibility & Compliance Notes

- **Iframe title:** Each iframe must have a descriptive `title` attribute (e.g., "EEP Self-Intake Form", "IL Self-Intake Form") for screen readers.
- **Fallback links:** Below each iframe, provide a direct link to open the form in a new tab for users who cannot interact with the iframe.
- **Phone fallback:** Include the UILC office phone number `(801) 466-5900` as an alternative for users who cannot complete the online form.
- **Keyboard navigation:** Verify Tab reaches the iframes and Escape doesn't trap focus.
- **PII handling:** All PII is handled by CIL Suite within their iframe. The UILC website never sees or stores this data.

---

### 8. Definition of Done (DoD)

- [ ] Intake page created with both CIL Suite forms embedded via iframe
- [ ] Environment variables documented in `.env.example`
- [ ] Iframes have correct `sandbox` attributes (`allow-forms allow-scripts allow-same-origin allow-popups`)
- [ ] Fallback links provided for each form (open in new tab)
- [ ] Phone number fallback displayed
- [ ] At least one E2E test covering the intake page rendering
- [ ] Accessible: intake page passes axe-core scan with zero critical violations
- [ ] Code reviewed by at least one other team member
- [ ] Mobile responsiveness verified

---

### 9. Resources & Further Reading

- [CIL Suite Website](https://www.cilsuite.com/) — The case management platform
- [MDN: iframe sandbox attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#sandbox) — Reference for understanding iframe security restrictions
- [WCAG 2.1 AA Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/) — Accessibility requirements
