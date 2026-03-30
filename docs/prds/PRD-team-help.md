# Integration PRDs — Team Help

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

**Team:** Help
**Effort Rating:** ⭐⭐ 2
**Status:** Draft
**Author:**
**Last Updated:** 2026-03-30

---

### 1. Overview

The Utah Independent Living Center (UILC) operates a physical equipment loan program, lending mobility aids, hearing devices, ramps, and other assistive technology to community members. The current uilc.org website mentions the Loan Bank with operating hours but provides no way to browse available equipment online. Inventory tracking is planned to use Airtable — a cloud-based spreadsheet/database hybrid — as the source of truth.

This integration connects the UILC website to that Airtable base so visitors can browse available equipment directly on the site, and authenticated staff members can update loan statuses (e.g., mark an item as "checked out" or "returned") without leaving the website. This reduces the need for staff to context-switch between the website and Airtable, and gives the public real-time visibility into what's available.

> ⚠️ **Prerequisite:** The Airtable base must be set up by UILC staff or the project coordinator before development begins. See the "Questions for UILC" section at the end of this file for what to request.

---

### 2. Goals & Non-Goals

**Goals:**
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

#### Phase 1: Airtable Client Setup & Read-Only API Route (Days 1–2)

**Goal:** Create a server-side Airtable client module and an API route that returns equipment data.

**Step 1:** Install the Airtable SDK.

```bash
npm install airtable
npm install --save-dev @types/node
```

**Step 2:** Add environment variables to `.env.local` and `.env.example`.

```bash
# .env.example — add these lines (no values, just variable names)
AIRTABLE_API_KEY=
AIRTABLE_BASE_ID=
AIRTABLE_TABLE_NAME=
```

**Step 3:** Create the Airtable client module.

```typescript
// src/lib/airtable.ts
// Server-side only — never import this in a "use client" file.
// This module wraps the Airtable REST API for the Equipment Loan Bank.

import Airtable, { FieldSet, Records } from 'airtable';

// Represents one equipment item as it appears on the website.
// This type is decoupled from Airtable's raw field names so the
// rest of the app doesn't depend on Airtable's column naming.
export interface EquipmentRecord {
  id: string;
  name: string;
  category: string;
  available: boolean;
  condition: 'Good' | 'Fair' | 'Needs Repair';
  description: string;
  loanStatus: 'Available' | 'Checked Out' | 'Reserved';
  imageUrl?: string;
}

// Valid statuses that staff can set via the update endpoint.
// Using a union type prevents arbitrary strings from being sent to Airtable.
export type LoanStatus = 'Available' | 'Checked Out' | 'Reserved';

// Creates a scoped Airtable base client. Called per-request because
// Next.js API routes are stateless serverless functions.
function getBase() {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    throw new Error(
      'Missing AIRTABLE_API_KEY or AIRTABLE_BASE_ID. ' +
      'Check your .env.local file.'
    );
  }

  return new Airtable({ apiKey }).base(baseId);
}

// Returns the table name, defaulting to "Equipment" if not set.
function getTableName(): string {
  return process.env.AIRTABLE_TABLE_NAME || 'Equipment';
}

// Maps a raw Airtable record to our typed EquipmentRecord.
// This isolates the rest of the app from Airtable's field naming.
function mapRecord(record: { id: string; fields: FieldSet }): EquipmentRecord {
  return {
    id: record.id,
    name: (record.fields['Name'] as string) ?? 'Unknown',
    category: (record.fields['Category'] as string) ?? 'Uncategorized',
    available: (record.fields['Available'] as boolean) ?? false,
    condition: (record.fields['Condition'] as EquipmentRecord['condition']) ?? 'Good',
    description: (record.fields['Description'] as string) ?? '',
    loanStatus: (record.fields['Loan Status'] as LoanStatus) ?? 'Available',
    imageUrl: record.fields['Image URL'] as string | undefined,
  };
}

// Fetches all available equipment, sorted alphabetically.
// Returns an empty array on error so the UI can show a graceful empty state.
export async function getAvailableEquipment(): Promise<EquipmentRecord[]> {
  try {
    const base = getBase();
    const records: Records<FieldSet> = await base(getTableName())
      .select({
        filterByFormula: '{Available} = TRUE()',
        sort: [{ field: 'Name', direction: 'asc' }],
      })
      .all();

    return records.map(mapRecord);
  } catch (error) {
    console.error('[Airtable] Failed to fetch equipment:', error);
    return [];
  }
}

// Fetches ALL equipment (including checked-out items) for the staff view.
export async function getAllEquipment(): Promise<EquipmentRecord[]> {
  try {
    const base = getBase();
    const records = await base(getTableName())
      .select({ sort: [{ field: 'Name', direction: 'asc' }] })
      .all();

    return records.map(mapRecord);
  } catch (error) {
    console.error('[Airtable] Failed to fetch all equipment:', error);
    return [];
  }
}

// Updates the loan status of a single equipment record in Airtable.
// Returns the updated record, or null if the update failed.
export async function updateLoanStatus(
  recordId: string,
  status: LoanStatus
): Promise<EquipmentRecord | null> {
  try {
    const base = getBase();
    const updated = await base(getTableName()).update(recordId, {
      'Loan Status': status,
      'Available': status === 'Available',
    });

    return mapRecord({ id: updated.id, fields: updated.fields });
  } catch (error) {
    console.error('[Airtable] Failed to update loan status:', error);
    return null;
  }
}
```

**Step 4:** Create the GET API route.

```typescript
// app/api/equipment/route.ts
// Public API route — returns available equipment from Airtable.
// No authentication required for read access.

import { NextResponse } from 'next/server';
import { getAvailableEquipment } from '@/lib/airtable';

export async function GET() {
  try {
    const equipment = await getAvailableEquipment();

    // Cache for 60 seconds to reduce Airtable API calls.
    // stale-while-revalidate serves cached data while fetching fresh data in the background.
    return NextResponse.json(equipment, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });
  } catch (error) {
    console.error('[API /equipment] Unexpected error:', error);

    // Return a generic message — never leak internal error details to the client
    return NextResponse.json(
      { error: 'Unable to load equipment. Please try again later.' },
      { status: 500 }
    );
  }
}
```

> ⚠️ **Security note (OWASP A05 — Security Misconfiguration):** The `Cache-Control` header is set to `public` because this is non-sensitive data. If you add staff-only data to this endpoint later, switch to `private` or `no-store`.

---

#### Phase 2: Equipment List UI Component (Days 2–3)

**Goal:** Build the public-facing equipment listing page using existing shared components.

**Step 1:** Create the equipment card component.

```typescript
// components/help/EquipmentCard.tsx
'use client';

// Displays a single equipment item using the shared Card and Badge components.
// This is a presentational component — it receives data as props, no API calls.

import { Card } from '@/components/shared/Card';
import { Badge } from '@/components/shared/Badge';
import type { EquipmentRecord } from '@/lib/airtable';

interface EquipmentCardProps {
  item: EquipmentRecord;
}

export function EquipmentCard({ item }: EquipmentCardProps) {
  // Map condition to badge variant for visual distinction.
  const conditionVariant = {
    'Good': 'default' as const,
    'Fair': 'default' as const,
    'Needs Repair': 'default' as const,
  };

  return (
    <Card variant="bordered" className="flex flex-col gap-3 p-4">
      {item.imageUrl && (
        <img
          src={item.imageUrl}
          alt={`Photo of ${item.name}`}
          className="h-48 w-full rounded object-cover"
        />
      )}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <Badge variant={conditionVariant[item.condition]}>
          {item.condition}
        </Badge>
      </div>
      <p className="text-sm text-gray-600">{item.category}</p>
      {item.description && (
        <p className="text-sm">{item.description}</p>
      )}
    </Card>
  );
}
```

**Step 2:** Create the equipment list page component.

```typescript
// app/equipment-loans/page.tsx
// Public equipment listing page. Fetches data from the internal API route
// on the server side (this is a Server Component by default in Next.js App Router).

import { Section } from '@/components/shared/Section';
import { Alert } from '@/components/shared/Alert';
import { EquipmentCard } from '@/components/help/EquipmentCard';
import type { EquipmentRecord } from '@/lib/airtable';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Equipment Loan Bank | Utah Independent Living Center',
  description:
    'Browse assistive equipment available for loan from the Utah Independent Living Center.',
};

// Fetch equipment data server-side. This runs at request time (dynamic rendering)
// because the data changes when staff update loan statuses.
async function fetchEquipment(): Promise<EquipmentRecord[]> {
  try {
    // Use absolute URL in server components. NEXT_PUBLIC_BASE_URL should be set,
    // but we fall back to localhost for local development.
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/equipment`, {
      next: { revalidate: 60 }, // ISR: revalidate every 60 seconds
    });

    if (!res.ok) {
      throw new Error(`Equipment API returned ${res.status}`);
    }

    return res.json();
  } catch (error) {
    console.error('[EquipmentLoans] Failed to fetch:', error);
    return [];
  }
}

export default async function EquipmentLoansPage() {
  const equipment = await fetchEquipment();

  return (
    <Section background="white">
      <h1 className="mb-4 text-3xl font-bold">Equipment Loan Bank</h1>
      <p className="mb-8 max-w-2xl text-gray-700">
        The UILC maintains a library of assistive equipment available for loan to
        community members. Browse available items below, then call us at{' '}
        <a href="tel:8014665900" className="underline">
          (801) 466-5900
        </a>{' '}
        to arrange a loan.
      </p>

      {equipment.length === 0 ? (
        <Alert variant="info">
          No equipment is currently available. Please check back later or call our
          office for assistance.
        </Alert>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </Section>
  );
}
```

> ℹ️ **Tip:** The `app/equipment-loans/` route already exists in the codebase as a placeholder. Check its current contents before creating this file — you may need to update it rather than overwrite it.

---

#### Phase 3: Staff Loan Status Update Endpoint (Day 3)

**Goal:** Create an API route that allows staff to update equipment loan statuses.

**Step 1:** Create the PATCH API route.

```typescript
// app/api/equipment/[id]/route.ts
// Staff-only endpoint for updating equipment loan status.
// TODO: Add proper authentication before deploying to production.

import { NextRequest, NextResponse } from 'next/server';
import { updateLoanStatus, type LoanStatus } from '@/lib/airtable';

// Whitelist of allowed status values. Reject anything not in this list
// to prevent arbitrary data from being sent to Airtable.
const VALID_STATUSES: LoanStatus[] = ['Available', 'Checked Out', 'Reserved'];

interface UpdateRequestBody {
  status: LoanStatus;
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Parse and validate the request body
    const body: UpdateRequestBody = await request.json();

    if (!body.status || !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}` },
        { status: 400 }
      );
    }

    // Validate the record ID format (Airtable IDs start with "rec")
    if (!id.startsWith('rec')) {
      return NextResponse.json(
        { error: 'Invalid equipment ID format.' },
        { status: 400 }
      );
    }

    const updated = await updateLoanStatus(id, body.status);

    if (!updated) {
      return NextResponse.json(
        { error: 'Failed to update equipment status. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('[API PATCH /equipment/[id]]', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
```

> ⚠️ **Security note (OWASP A01 — Broken Access Control):** This endpoint currently has no authentication. Before deploying, add at minimum a staff API key check or integrate NextAuth.js session validation. Never ship a write endpoint without access control.

> ⚠️ **Security note (OWASP A03 — Injection):** The `id` parameter is validated to match Airtable's `rec` prefix format. Always validate path parameters before passing them to external APIs.

---

### 7. Testing Requirements

> ℹ️ **Note:** This project does not currently have Jest or Playwright installed. You will need to set up the testing framework first.

**Testing Framework Setup:**

```bash
# Install Jest and React Testing Library
npm install --save-dev jest @jest/globals ts-jest @types/jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom

# Install Playwright for E2E
npm install --save-dev @playwright/test
npx playwright install
```

#### Unit Tests

- **`lib/airtable.ts` — `mapRecord` helper:** Test that raw Airtable field objects are correctly mapped to `EquipmentRecord` types. Test with missing fields, null values, and unexpected data.
- **`lib/airtable.ts` — `getAvailableEquipment`:** Mock the Airtable SDK. Verify it calls `select` with the correct filter formula. Verify it returns an empty array when the API throws.
- **Input validation in the PATCH route:** Test that invalid statuses are rejected with 400.

#### Integration Tests

- **`GET /api/equipment`:** Mock the Airtable SDK's `.select().all()` method. Assert the response includes correctly shaped JSON. Assert 500 is returned when Airtable is unreachable.
- **`PATCH /api/equipment/[id]`:** Mock `updateLoanStatus`. Assert valid updates return 200. Assert invalid IDs return 400. Assert missing status returns 400.

#### E2E Tests

- **Equipment listing page:** Navigate to `/equipment-loans`, verify equipment cards render, verify the empty state message appears when no items are available.

#### Example Test File

```typescript
// __tests__/lib/airtable.test.ts
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// Mock the airtable module before importing our code.
// This prevents any real API calls during testing.
jest.mock('airtable', () => {
  const mockAll = jest.fn();
  const mockSelect = jest.fn(() => ({ all: mockAll }));
  const mockBase = jest.fn(() => jest.fn(() => ({ select: mockSelect, update: jest.fn() })));
  return {
    __esModule: true,
    default: jest.fn(() => ({ base: mockBase })),
    mockSelect,
    mockAll,
  };
});

// Set required env vars before importing the module under test
process.env.AIRTABLE_API_KEY = 'test-key';
process.env.AIRTABLE_BASE_ID = 'test-base';

describe('getAvailableEquipment', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns an empty array when Airtable API throws', async () => {
    // Dynamic import so the mock is in place first
    const { getAvailableEquipment } = await import('@/lib/airtable');
    const airtable = await import('airtable');

    // Force the mock to reject
    (airtable as Record<string, jest.Mock>).mockAll.mockRejectedValueOnce(
      new Error('Network error')
    );

    const result = await getAvailableEquipment();

    // The function should catch the error and return empty, not throw
    expect(result).toEqual([]);
  });
});
```

#### Mock Data Guidance

Create a `__tests__/fixtures/equipment.ts` file with synthetic Airtable records:

```typescript
// __tests__/fixtures/equipment.ts
// Synthetic test data — never use real user data or API keys in tests.

export const mockAirtableRecords = [
  {
    id: 'recTEST001',
    fields: {
      'Name': 'Standard Wheelchair',
      'Category': 'Mobility',
      'Available': true,
      'Condition': 'Good',
      'Description': 'Adult standard wheelchair',
      'Loan Status': 'Available',
      'Image URL': 'https://example.com/wheelchair.jpg',
    },
    createdTime: '2025-01-15T10:30:00.000Z',
  },
  {
    id: 'recTEST002',
    fields: {
      'Name': 'Hearing Aid Set',
      'Category': 'Hearing',
      'Available': false,
      'Condition': 'Fair',
      'Description': 'Behind-the-ear hearing aid pair',
      'Loan Status': 'Checked Out',
    },
    createdTime: '2025-02-20T14:00:00.000Z',
  },
];
```

---

### 8. Accessibility & Compliance Notes

- **Equipment listing page:** All Card components must have proper heading hierarchy (`<h3>` inside the card, under the page's `<h1>`). Images must have descriptive `alt` text including the equipment name.
- **Filter/search controls:** If a search or filter UI is added, inputs must have associated `<label>` elements. Use the existing `Input` shared component, which handles `aria-invalid` and `aria-describedby` for error states.
- **Badge component:** Badges conveying condition information must not rely on color alone. The text label ("Good", "Fair", "Needs Repair") already provides this, but verify it with a screen reader.
- **Empty state:** The "no equipment available" message uses the Alert component, which has proper `role="alert"` semantics.
- **Keyboard navigation:** Ensure all interactive elements (links, buttons, form fields) are reachable via Tab and activatable via Enter/Space.
- **WCAG 2.1 AA color contrast:** Verify all text meets 4.5:1 contrast ratio. The project's design tokens have been pre-verified, but custom styles must be checked.
- **PII handling:** The staff update endpoint may handle borrower names. Minimize PII storage — the website only sends status updates, and borrower details remain in Airtable only.

---

### 9. Definition of Done (DoD)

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

### 10. Resources & Further Reading

- [Airtable REST API Documentation](https://airtable.com/developers/web/api/introduction) — Complete API reference including field types, formula syntax, and pagination
- [Airtable Personal Access Tokens](https://airtable.com/create/tokens) — Where staff will generate the API token needed for `.env.local`
- [Airtable.js SDK (npm)](https://www.npmjs.com/package/airtable) — The official Node.js SDK used in this integration
- [Next.js Route Handlers Documentation](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) — How API routes work in the App Router (this project uses Next.js 16)
- [WCAG 2.1 AA Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/?currentsidebar=%23col_customize&levels=aaa) — Accessibility requirements for all form fields and interactive elements
- [Airtable Rate Limits](https://airtable.com/developers/web/api/rate-limits) — 5 requests/second per base; important for understanding caching strategy

---
---

## PRD: CIL Suite — Referral Form Integration

**Team:** Help
**Effort Rating:** ⭐⭐⭐ 3
**Status:** Draft
**Author:**
**Last Updated:** 2026-03-30

---

### 1. Overview

CIL Suite is a case management platform purpose-built for Centers for Independent Living. It tracks consumer (client) records, referrals, service plans, and outcome data.

> ℹ️ **Current State on uilc.org:** UILC currently has **two separate referral/intake paths**:
> 1. **Agency Referral Form** at `/en/resources/referral` — a native Joomla form (YOO Essentials plugin) that collects referrer info, person-being-referred info, and services requested. This form emails staff but does NOT connect to CIL Suite.
> 2. **CIL Suite Self-Intake Forms** — hosted externally at `secure.cilsuite.com/external/self_intake_welcome.php` with a key-based URL. These are CIL Suite's own forms (multi-step wizard) that write directly into the CIL Suite database. UILC currently links out to these.
>
> **Key decision:** This integration can take one of two approaches:
> - **Option A (Recommended — Effort ⭐⭐):** Embed the existing CIL Suite self-intake form in an iframe on the new website, matching the site's look and feel around it. This is simpler, leverages CIL Suite's own validation, and guarantees data goes directly into their system.
> - **Option B (Effort ⭐⭐⭐):** Build a custom referral form with the new site's shared components and POST to CIL Suite's API (if available). This provides a fully native UX but requires API access that may not exist.
>
> **This PRD documents both approaches.** Confirm with UILC which path they prefer.

This integration replaces the current referral workflow with one that lives on the new UILC website, either by embedding CIL Suite's hosted form or by building a native form that submits directly to CIL Suite. Either approach eliminates the need for visitors to navigate to a separate system.

#### Current Referral Form Fields (from uilc.org)

The existing agency referral form at `/en/resources/referral` collects:

**Section 1 — Person/Agency Referring:**
- Name* (text)
- Associated Agency (text)
- Phone Number (tel)
- Email Address (email)

**Section 2 — Person Being Referred:**
- Name* (text)
- Address (text)
- Phone Number (tel)
- Email Address (email)

**Section 3 — Service Selection:**
- Referring For* (checkboxes): IL Skills Classes, IL Skills Training (1-On-1), Information, Loan Equipment, Advocacy, Peer Support, Transition: Youth, Transition: Nursing Home, Assistive Technology, Other
- If Selected Other, Please Explain (textarea)
- Any Additional Information (textarea)

**Anti-spam:** Cloudflare Turnstile CAPTCHA

The CIL Suite self-intake form (separate system) offers service selection:
- Life Skills Training
- Summer Program (youth ages 16–22)
- Information and Referral

---

### 2. Goals & Non-Goals

**Goals:**
- Allow community members and referring professionals to submit referrals/intake forms directly from the UILC website without navigating to a separate system
- Ensure referral data reaches CIL Suite's database (either via embedded form or API)
- Match the service categories offered on the current referral form (IL Skills, Advocacy, Peer Support, Assistive Technology, etc.)
- Provide an accessible, mobile-friendly experience
- Include anti-spam protection (Cloudflare Turnstile or equivalent)

**Non-Goals:**
- Building a full case management interface — CIL Suite handles case tracking, we only submit referrals
- Querying or displaying existing consumer records from CIL Suite on the website
- Handling file uploads (medical records, documentation) in this version — those continue through existing channels
- Implementing user accounts for people submitting referrals — the form is anonymous/public

---

### 3. User Stories

> As a **community member or family member**, I want to submit a referral for disability services online so that I don't have to call during business hours or fill out a paper form.

> As a **UILC intake coordinator**, I want online referrals to appear in CIL Suite automatically so that I can process them faster without manual data entry.

> As a **referring professional** (social worker, doctor, case manager), I want to submit a referral on behalf of a client with a structured form so that the required information is captured completely the first time.

> As a **developer maintaining this integration**, I want the form submission pipeline to have clear error handling and logging so that when CIL Suite is unavailable or rejects data, I can diagnose the problem from server logs.

---

### 4. Technical Architecture

#### Option A: Iframe Embed (Recommended)

**System Diagram:**
1. Visitor navigates to the referral page (e.g., `/help/referral`).
2. The page renders CIL Suite's hosted self-intake form in a responsive iframe.
3. The visitor interacts directly with CIL Suite's form within the iframe.
4. CIL Suite handles all validation, submission, and data storage internally.
5. The surrounding page provides context, instructions, and UILC branding.

**Data Flow Table — Option A:**

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Loads referral page | Browser → Next.js | Page request |
| 2 | Browser | Loads CIL Suite form in iframe | Browser → CIL Suite | Iframe src with key parameter |
| 3 | Visitor | Fills out and submits form | Browser (iframe) → CIL Suite | Form data (handled entirely by CIL Suite) |
| 4 | CIL Suite | Processes intake | CIL Suite internal | Consumer/referral record created |

**Environment Variables — Option A:**

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_CILSUITE_INTAKE_URL` | The full CIL Suite self-intake URL with key (e.g., `https://secure.cilsuite.com/external/self_intake_welcome.php?key=...`) |

> ℹ️ **Why this is simpler:** No API key management, no server-side code, no data mapping. CIL Suite handles everything. The UILC staff already have a working intake URL: `https://secure.cilsuite.com/external/self_intake_welcome.php?key=VXZYZnQ1WDNVbGM3aXk3dW4zYXRmemIwZlFZeGswN050NDkwUitnSWYwQWxNQjMwL2NlNHNRPT0=`

---

#### Option B: Custom Form → CIL Suite API

**System Diagram:**
1. Visitor navigates to the referral form page.
2. The form is a client component using the existing shared form components.
3. On submission, the browser sends `POST /api/referral` to the Next.js API route.
4. The API route validates, sanitizes, and maps data to CIL Suite's expected format.
5. The API route POSTs to CIL Suite's REST API.
6. The form shows success/error feedback.

**Data Flow Table — Option B:**

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Fills out referral form | Browser | Form field values |
| 2 | Browser | Submits form | Browser → API Route | `POST` with form JSON body |
| 3 | API Route | Validates & maps data | Next.js Server | Mapped referral payload |
| 4 | API Route | POSTs referral | API Route → CIL Suite API | CIL Suite referral payload |
| 5 | CIL Suite | Creates referral record | CIL Suite | New referral ID |
| 6 | API Route | Returns result | API Route → Browser | Success/error JSON |

**Environment Variables — Option B:**

| Variable | Description |
|----------|-------------|
| `CILSUITE_API_URL` | Base URL of the CIL Suite REST API (e.g., `https://api.cilsuite.com/v1`) |
| `CILSUITE_API_KEY` | API key or bearer token for authenticating with CIL Suite |
| `CILSUITE_ORG_ID` | Organization identifier in CIL Suite (used in API requests to scope to UILC) |

> ⚠️ **Verify with client:** CIL Suite's REST API documentation is not publicly available. Option B requires UILC to request API access from CIL Suite. If CIL Suite does not offer a REST API for external submissions, **Option A (iframe) is the only viable path.**

---

#### Shared: Client-Side vs. Server-Side Responsibilities

| Responsibility | Option A (Iframe) | Option B (Custom Form) |
|----------------|-------------------|------------------------|
| Form rendering | CIL Suite (iframe) | **Client** (shared components) |
| Input validation | CIL Suite | **Server** (API route) |
| Data storage | CIL Suite | CIL Suite (via API) |
| API key management | None needed | **Server only** |
| Error handling | CIL Suite | **Both** client + server |

#### Security Considerations

> ⚠️ **Security note (OWASP A03 — Injection):** All form fields must be sanitized server-side. Strip HTML tags from text inputs. Validate email and phone formats with regex. Never pass raw user input directly to the external API payload.

> ⚠️ **Security note (OWASP A04 — Insecure Design):** Implement rate limiting on the referral submission endpoint to prevent spam. Consider adding a CAPTCHA (e.g., hCaptcha, which is more accessible than reCAPTCHA) or honeypot field.

> ⚠️ **Security note:** Referral forms collect PII (Personal Identifiable Information) including names, contact information, and potentially disability-related information. This data is classified as sensitive. Transmit over HTTPS only (Vercel handles this). Do not log PII in plaintext — log only the referral ID and success/failure status.

---

### 5. API Reference Summary

#### Option A: CIL Suite Hosted Form (No API Needed)

- **URL Pattern:** `https://secure.cilsuite.com/external/self_intake_welcome.php?key={BASE64_KEY}`
- **Known working URL:** `https://secure.cilsuite.com/external/self_intake_welcome.php?key=VXZYZnQ1WDNVbGM3aXk3dW4zYXRmemIwZlFZeGswN050NDkwUitnSWYwQWxNQjMwL2NlNHNRPT0=`
- **Authentication:** None — the key parameter in the URL identifies the organization and program
- **Technology:** Bootstrap CSS, jQuery, multi-step form wizard with built-in validation
- **Accessibility features:** Built-in font size selector and high-contrast themes

> ℹ️ The CIL Suite hosted form has its own accessibility features (font sizing, color themes) that may differ from the UILC website's design system. The iframe approach means visitors will see CIL Suite's styling inside the frame.

#### Option B: CIL Suite REST API (If Available)

- **Documentation:** Not publicly available. Must be requested from CIL Suite support (https://www.cilsuite.com/).
- **Authentication:** Unknown — likely API key in a header (confirm with CIL Suite)
- **Rate Limits:** Unknown

> ⚠️ **Verify with client:** CIL Suite may not expose a REST API for external referral submissions. Their primary integration pattern appears to be hosted forms with key-based URLs. **Before committing to Option B, UILC must confirm with CIL Suite that a submission API exists and request documentation.** If no API is available, use Option A.

**Estimated Endpoints (Option B only — unconfirmed):**

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/v1/referrals` | Create a new referral record |

**Estimated Request (Option B only — unconfirmed):**

```http
POST https://api.cilsuite.com/v1/referrals
Authorization: Bearer ck_XXXXXXXXXXXXX
Content-Type: application/json

{
  "organization_id": "org_uilc_001",
  "referral": {
    "consumer": {
      "first_name": "Jane",
      "last_name": "Doe",
      "email": "jane.doe@example.com",
      "phone": "801-555-0123"
    },
    "referral_source": "website",
    "referral_type": "self",
    "services_requested": ["il_skills_classes", "assistive_technology"],
    "notes": "Interested in assistive technology options.",
    "submitted_at": "2026-03-30T14:30:00Z"
  }
}
```

---

### 6. Implementation Guide

### Option A: Iframe Embed (Recommended — 1–2 days)

#### Phase 1: CIL Suite Iframe Embed (Day 1)

**Goal:** Embed the CIL Suite self-intake form in a page on the new UILC website.

**Step 1:** Create the iframe wrapper component.

```typescript
// components/help/CilSuiteIntakeForm.tsx
'use client';

// Embeds CIL Suite's hosted self-intake form in a responsive iframe.
// CIL Suite handles all form logic, validation, and data submission.
// We just provide the wrapper and surrounding context on the UILC website.

interface CilSuiteIntakeFormProps {
  // The full URL of the CIL Suite intake form, including the key parameter.
  intakeUrl: string;
  // Title for accessibility (screen readers identify the iframe by this)
  title?: string;
}

export function CilSuiteIntakeForm({
  intakeUrl,
  title = 'Service Intake Form',
}: CilSuiteIntakeFormProps) {
  return (
    <div className="w-full">
      <iframe
        src={intakeUrl}
        title={title}
        className="min-h-[800px] w-full rounded border-0"
        // Allow the form inside the iframe to submit
        sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
        loading="lazy"
        aria-label={title}
      />
      {/* Fallback for users who can't use the iframe */}
      <p className="mt-4 text-sm text-gray-600">
        Having trouble with the form above?{' '}
        <a
          href={intakeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Open it in a new window
        </a>{' '}
        or call us at{' '}
        <a href="tel:8014665565" className="underline">
          (801) 466-5565
        </a>
        .
      </p>
    </div>
  );
}
```

> ⚠️ **Security note:** The `sandbox` attribute restricts what the iframe can do. `allow-forms` and `allow-scripts` are required for the form to work. `allow-same-origin` is needed for CIL Suite's cookies/sessions. Do not add `allow-top-navigation` — this prevents the iframe from redirecting the parent page.

**Step 2:** Create the referral page.

```typescript
// app/help/referral/page.tsx
// (or wherever the Help team's referral page should live)

import { Section } from '@/components/shared/Section';
import { CilSuiteIntakeForm } from '@/components/help/CilSuiteIntakeForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request Services | Utah Independent Living Center',
  description:
    'Submit a referral for disability services from the Utah Independent Living Center.',
};

export default function ReferralPage() {
  const intakeUrl = process.env.NEXT_PUBLIC_CILSUITE_INTAKE_URL || '';

  return (
    <Section background="white">
      <h1 className="mb-4 text-3xl font-bold">Request Services</h1>
      <p className="mb-2 max-w-2xl text-gray-700">
        Use the form below to request services from the Utah Independent Living
        Center. You can refer yourself, a family member, or a client. We serve
        Salt Lake, Tooele, and Summit counties.
      </p>
      <p className="mb-8 max-w-2xl text-gray-700">
        A staff member will follow up within 2 business days. For immediate
        assistance, call{' '}
        <a href="tel:8014665565" className="underline">
          (801) 466-5565
        </a>{' '}
        or contact Kathy Self at{' '}
        <a href="mailto:kself@uilc.org" className="underline">
          kself@uilc.org
        </a>
        .
      </p>

      {intakeUrl ? (
        <CilSuiteIntakeForm intakeUrl={intakeUrl} title="UILC Service Intake Form" />
      ) : (
        <p className="text-gray-600">
          The online intake form is temporarily unavailable. Please call{' '}
          <a href="tel:8014665565" className="underline">(801) 466-5565</a>{' '}
          to request services.
        </p>
      )}
    </Section>
  );
}
```

**Step 3:** Add the environment variable.

```bash
# .env.example — add this line
NEXT_PUBLIC_CILSUITE_INTAKE_URL=
```

```bash
# .env.local — set the actual URL
NEXT_PUBLIC_CILSUITE_INTAKE_URL=https://secure.cilsuite.com/external/self_intake_welcome.php?key=VXZYZnQ1WDNVbGM3aXk3dW4zYXRmemIwZlFZeGswN050NDkwUitnSWYwQWxNQjMwL2NlNHNRPT0=
```

#### Phase 2: Agency Referral Form (Days 1–2)

**Goal:** Build a separate agency referral form for professionals referring clients (matching the current uilc.org form at `/en/resources/referral`). This form collects referring agency info AND person-being-referred info, then submits to a Next.js API route.

> ℹ️ **Why a separate form?** CIL Suite's hosted intake form is for self-referrals (the person requesting services fills it out themselves). The agency referral form is for professionals (social workers, doctors, case managers) referring someone else. These are different workflows with different fields.

**Step 1:** Define types matching the current referral form fields.

```typescript
// lib/referral-types.ts
// Types for the agency referral form.
// Field names match the current uilc.org referral form structure.

export const SERVICE_OPTIONS = [
  { value: 'il_skills_classes', label: 'IL Skills Classes' },
  { value: 'il_skills_training', label: 'IL Skills Training (1-On-1)' },
  { value: 'information', label: 'Information' },
  { value: 'loan_equipment', label: 'Loan Equipment' },
  { value: 'advocacy', label: 'Advocacy' },
  { value: 'peer_support', label: 'Peer Support' },
  { value: 'transition_youth', label: 'Transition: Youth' },
  { value: 'transition_nursing_home', label: 'Transition: Nursing Home' },
  { value: 'assistive_technology', label: 'Assistive Technology' },
  { value: 'other', label: 'Other' },
] as const;

export type ServiceType = typeof SERVICE_OPTIONS[number]['value'];

export interface AgencyReferralFormData {
  // Section 1: Person/Agency Referring
  referrerName: string;
  agency: string;
  referrerPhone: string;
  referrerEmail: string;
  // Section 2: Person Being Referred
  consumerName: string;
  consumerAddress: string;
  consumerPhone: string;
  consumerEmail: string;
  // Section 3: Services
  servicesRequested: ServiceType[];
  otherExplanation: string;
  additionalInfo: string;
}

export interface ReferralFormErrors {
  [field: string]: string;
}

export interface ReferralSubmissionResult {
  success: boolean;
  message: string;
  errors?: ReferralFormErrors;
}
```

> ℹ️ **Note:** The agency referral form submits to a Next.js API route that can either (a) forward to CIL Suite's API if available, or (b) send a notification email to UILC staff (matching the current Joomla form behavior). Confirm with UILC which approach they want.

---

### Option B: Fully Custom Form → CIL Suite API (Only if API is available)

> ⚠️ **Only proceed with Option B if UILC confirms CIL Suite provides a REST API for external referral submissions.** If no API exists, use Option A above.

#### Phase 1: Custom Referral Form UI (Days 1–2)

**Goal:** Build the referral intake form using existing shared components.

**Step 1:** Define the form data types.

```typescript
// lib/referral-types.ts
// Type definitions for the referral form.
// These types are shared between the form component and the API route.

// The services UILC offers — these should match CIL Suite's service codes.
// Update this list when UILC confirms their exact service categories.
export const SERVICE_OPTIONS = [
  { value: 'independent_living_skills', label: 'Independent Living Skills' },
  { value: 'assistive_technology', label: 'Assistive Technology' },
  { value: 'housing_assistance', label: 'Housing Assistance' },
  { value: 'advocacy', label: 'Advocacy' },
  { value: 'peer_support', label: 'Peer Support' },
  { value: 'youth_transition', label: 'Youth Transition' },
  { value: 'other', label: 'Other' },
] as const;

export type ServiceType = typeof SERVICE_OPTIONS[number]['value'];

export interface ReferralFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  county: string;
  preferredContactMethod: 'email' | 'phone' | 'either';
  referralType: 'self' | 'family' | 'professional' | 'other';
  servicesRequested: ServiceType[];
  notes: string;
}

// Field-level validation errors returned by the server.
export interface ReferralFormErrors {
  [field: string]: string;
}

export interface ReferralSubmissionResult {
  success: boolean;
  referralId?: string;
  message: string;
  errors?: ReferralFormErrors;
}
```

**Step 2:** Build the referral form component.

```typescript
// components/help/ReferralForm.tsx
'use client';

// Referral intake form using shared Input, Select, and Textarea components.
// Client component because it manages form state and handles submission.

import { useState, type FormEvent } from 'react';
import { Input } from '@/components/shared/Input';
import { Textarea } from '@/components/shared/Textarea';
import { Select } from '@/components/shared/Select';
import { Button } from '@/components/shared/Button';
import { Alert } from '@/components/shared/Alert';
import {
  SERVICE_OPTIONS,
  type ReferralFormData,
  type ReferralSubmissionResult,
  type ReferralFormErrors,
} from '@/lib/referral-types';

// Counties served by UILC — imported from the existing constants file.
import { COUNTIES_SERVED } from '@/lib/constants';

const INITIAL_FORM_STATE: ReferralFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  county: '',
  preferredContactMethod: 'either',
  referralType: 'self',
  servicesRequested: [],
  notes: '',
};

export function ReferralForm() {
  const [formData, setFormData] = useState<ReferralFormData>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<ReferralFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ReferralSubmissionResult | null>(null);

  // Generic field update handler. Works for text inputs and selects.
  function updateField(field: keyof ReferralFormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear the error for this field when the user starts fixing it
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setResult(null);

    try {
      const response = await fetch('/api/referral', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data: ReferralSubmissionResult = await response.json();

      if (!response.ok && data.errors) {
        // Server returned field-level validation errors — display them
        setErrors(data.errors);
      }

      setResult(data);

      if (data.success) {
        // Reset form on successful submission
        setFormData(INITIAL_FORM_STATE);
      }
    } catch {
      setResult({
        success: false,
        message: 'Unable to submit your referral. Please try again or call us at (801) 466-5900.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  // If already submitted successfully, show confirmation instead of the form.
  if (result?.success) {
    return (
      <Alert variant="success">
        <p className="font-semibold">Referral submitted successfully!</p>
        <p>{result.message}</p>
      </Alert>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-2xl flex-col gap-6">
      {result && !result.success && (
        <Alert variant="error">{result.message}</Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="First Name"
          required
          value={formData.firstName}
          onChange={(e) => updateField('firstName', e.target.value)}
          error={errors.firstName}
        />
        <Input
          label="Last Name"
          required
          value={formData.lastName}
          onChange={(e) => updateField('lastName', e.target.value)}
          error={errors.lastName}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => updateField('email', e.target.value)}
          error={errors.email}
        />
        <Input
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          error={errors.phone}
        />
      </div>

      <Select
        label="County"
        required
        options={COUNTIES_SERVED.map((c) => ({ value: c, label: c }))}
        value={formData.county}
        onChange={(e) => updateField('county', e.target.value)}
        error={errors.county}
      />

      <Select
        label="How would you prefer to be contacted?"
        options={[
          { value: 'either', label: 'No preference' },
          { value: 'email', label: 'Email' },
          { value: 'phone', label: 'Phone' },
        ]}
        value={formData.preferredContactMethod}
        onChange={(e) => updateField('preferredContactMethod', e.target.value)}
      />

      <Select
        label="Who is this referral for?"
        options={[
          { value: 'self', label: 'Myself' },
          { value: 'family', label: 'A family member' },
          { value: 'professional', label: 'A client (I am a referring professional)' },
          { value: 'other', label: 'Other' },
        ]}
        value={formData.referralType}
        onChange={(e) => updateField('referralType', e.target.value)}
      />

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 font-medium">
          Services Requested <span className="text-red-600">*</span>
        </legend>
        {errors.servicesRequested && (
          <p className="text-sm text-red-600" role="alert">
            {errors.servicesRequested}
          </p>
        )}
        <div className="grid gap-2 sm:grid-cols-2">
          {SERVICE_OPTIONS.map((service) => (
            <label key={service.value} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.servicesRequested.includes(service.value)}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    servicesRequested: e.target.checked
                      ? [...prev.servicesRequested, service.value]
                      : prev.servicesRequested.filter((s) => s !== service.value),
                  }));
                }}
              />
              {service.label}
            </label>
          ))}
        </div>
      </fieldset>

      <Textarea
        label="Additional Notes"
        rows={4}
        value={formData.notes}
        onChange={(e) => updateField('notes', e.target.value)}
        error={errors.notes}
      />

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Referral'}
      </Button>
    </form>
  );
}
```

---

#### Phase 2: Server-Side Validation & API Route (Days 2–3)

**Goal:** Create the API route that validates form data and submits it to CIL Suite.

**Step 1:** Create the validation and CIL Suite client module.

```typescript
// lib/cilsuite.ts
// Server-side only — handles validation and CIL Suite API communication.
// Never import this in a "use client" file.

import type { ReferralFormData, ReferralFormErrors } from '@/lib/referral-types';

// Validates referral form data. Returns an object of field-level errors.
// An empty object means validation passed.
export function validateReferralData(data: ReferralFormData): ReferralFormErrors {
  const errors: ReferralFormErrors = {};

  if (!data.firstName?.trim()) {
    errors.firstName = 'First name is required.';
  }
  if (!data.lastName?.trim()) {
    errors.lastName = 'Last name is required.';
  }

  // At least one contact method is required
  const hasEmail = data.email?.trim();
  const hasPhone = data.phone?.trim();
  if (!hasEmail && !hasPhone) {
    errors.email = 'Please provide either an email address or phone number.';
    errors.phone = 'Please provide either an email address or phone number.';
  }

  // Validate email format if provided
  if (hasEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  // Validate phone format if provided (US format, flexible)
  if (hasPhone && !/^[\d\s().+-]{7,20}$/.test(data.phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!data.county?.trim()) {
    errors.county = 'County is required.';
  }

  if (!data.servicesRequested || data.servicesRequested.length === 0) {
    errors.servicesRequested = 'Please select at least one service.';
  }

  return errors;
}

// Strips HTML tags from a string to prevent XSS/injection.
function sanitize(input: string): string {
  return input.replace(/<[^>]*>/g, '').trim();
}

// Sanitizes all string fields in the referral data.
export function sanitizeReferralData(data: ReferralFormData): ReferralFormData {
  return {
    ...data,
    firstName: sanitize(data.firstName),
    lastName: sanitize(data.lastName),
    email: sanitize(data.email),
    phone: sanitize(data.phone),
    county: sanitize(data.county),
    notes: sanitize(data.notes),
  };
}

// Maps our form data to the payload format CIL Suite expects.
// UPDATE THIS FUNCTION when you receive actual CIL Suite API documentation.
function mapToCilSuitePayload(data: ReferralFormData): Record<string, unknown> {
  return {
    organization_id: process.env.CILSUITE_ORG_ID,
    referral: {
      consumer: {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email || undefined,
        phone: data.phone || undefined,
        county: data.county,
        preferred_contact_method: data.preferredContactMethod,
      },
      referral_source: 'website',
      referral_type: data.referralType,
      services_requested: data.servicesRequested,
      notes: data.notes || undefined,
      submitted_at: new Date().toISOString(),
    },
  };
}

// Submits a referral to CIL Suite. Returns the referral ID on success.
// Throws an error with a descriptive message on failure.
export async function submitReferralToCilSuite(
  data: ReferralFormData
): Promise<{ referralId: string }> {
  const apiUrl = process.env.CILSUITE_API_URL;
  const apiKey = process.env.CILSUITE_API_KEY;

  if (!apiUrl || !apiKey) {
    throw new Error('Missing CILSUITE_API_URL or CILSUITE_API_KEY environment variables.');
  }

  const payload = mapToCilSuitePayload(data);

  const response = await fetch(`${apiUrl}/referrals`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    // Log the full error for debugging, but don't expose it to the client
    const errorBody = await response.text();
    console.error(
      `[CIL Suite] Referral submission failed (${response.status}):`,
      errorBody
    );
    throw new Error(`CIL Suite API returned status ${response.status}`);
  }

  const result = await response.json();

  // Log the referral ID (NOT the PII) for audit trail
  console.info(`[CIL Suite] Referral created: ${result.id}`);

  return { referralId: result.id };
}
```

**Step 2:** Create the API route.

```typescript
// app/api/referral/route.ts
// Receives referral form submissions, validates, and forwards to CIL Suite.

import { NextRequest, NextResponse } from 'next/server';
import type { ReferralFormData } from '@/lib/referral-types';
import {
  validateReferralData,
  sanitizeReferralData,
  submitReferralToCilSuite,
} from '@/lib/cilsuite';

export async function POST(request: NextRequest) {
  try {
    const rawData: ReferralFormData = await request.json();

    // Step 1: Sanitize all string inputs (strip HTML tags)
    const data = sanitizeReferralData(rawData);

    // Step 2: Validate all fields server-side
    const errors = validateReferralData(data);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please fix the errors below and try again.',
          errors,
        },
        { status: 400 }
      );
    }

    // Step 3: Submit to CIL Suite
    const { referralId } = await submitReferralToCilSuite(data);

    return NextResponse.json({
      success: true,
      referralId,
      message:
        'Your referral has been received. A UILC staff member will contact you within 2 business days.',
    });
  } catch (error) {
    console.error('[API /referral] Submission error:', error);

    return NextResponse.json(
      {
        success: false,
        message:
          'We were unable to submit your referral at this time. Please try again later or call us at (801) 466-5900.',
      },
      { status: 500 }
    );
  }
}
```

> ⚠️ **Security note (OWASP A07 — Identification and Authentication Failures):** This endpoint is public (no auth required) because community members need to submit referrals. Implement rate limiting to prevent abuse. Consider adding a honeypot field (a hidden form field that bots fill in but humans don't) as a lightweight anti-spam measure.

---

#### Phase 3: Referral Form Page & Polish (Day 3)

**Goal:** Create the page that hosts the referral form and wire it into navigation.

```typescript
// app/help/referral/page.tsx
// (or app/programs/referral/page.tsx — choose based on team's route structure)

import { Section } from '@/components/shared/Section';
import { ReferralForm } from '@/components/help/ReferralForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Referral Form | Utah Independent Living Center',
  description:
    'Submit a referral for disability services from the Utah Independent Living Center. Self-referrals and professional referrals welcome.',
};

export default function ReferralPage() {
  return (
    <Section background="white">
      <h1 className="mb-4 text-3xl font-bold">Request Services</h1>
      <p className="mb-8 max-w-2xl text-gray-700">
        Use this form to request services from the Utah Independent Living
        Center. You can refer yourself, a family member, or a client. We serve
        Salt Lake, Tooele, and Summit counties. A staff member will follow up
        within 2 business days.
      </p>
      <ReferralForm />
    </Section>
  );
}
```

---

### 7. Testing Requirements

#### Unit Tests

- **`lib/cilsuite.ts` — `validateReferralData`:** Test all validation rules: missing required fields, invalid email, invalid phone, no services selected, and a valid submission. Test edge cases: extra-long strings, special characters.
- **`lib/cilsuite.ts` — `sanitizeReferralData`:** Test that HTML tags are stripped. Test that clean input is unchanged.
- **`lib/cilsuite.ts` — `mapToCilSuitePayload`:** (if exported for testing) Verify the output matches CIL Suite's expected format.

#### Integration Tests

- **`POST /api/referral`:** Mock `submitReferralToCilSuite`. Test: valid submission returns 200 with `success: true`. Test: validation errors return 400 with field-level errors. Test: CIL Suite failure returns 500 with user-friendly message.

#### E2E Tests

- **Referral form happy path:** Navigate to the referral page, fill out all required fields, submit, verify the success message appears.
- **Validation errors:** Submit an empty form, verify error messages appear on required fields.

#### Example Test File

```typescript
// __tests__/lib/cilsuite.test.ts
import { describe, it, expect } from '@jest/globals';
import { validateReferralData } from '@/lib/cilsuite';
import type { ReferralFormData } from '@/lib/referral-types';

const validReferral: ReferralFormData = {
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane@example.com',
  phone: '801-555-0123',
  county: 'Salt Lake',
  preferredContactMethod: 'email',
  referralType: 'self',
  servicesRequested: ['independent_living_skills'],
  notes: '',
};

describe('validateReferralData', () => {
  it('returns no errors for valid data', () => {
    const errors = validateReferralData(validReferral);
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it('requires at least one contact method', () => {
    const errors = validateReferralData({
      ...validReferral,
      email: '',
      phone: '',
    });
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
  });

  it('requires at least one service selected', () => {
    const errors = validateReferralData({
      ...validReferral,
      servicesRequested: [],
    });
    expect(errors.servicesRequested).toBeDefined();
  });

  it('validates email format', () => {
    const errors = validateReferralData({
      ...validReferral,
      email: 'not-an-email',
    });
    expect(errors.email).toBeDefined();
  });
});
```

#### Mock Data Guidance

For integration tests that mock the CIL Suite API response:

```typescript
// __tests__/fixtures/cilsuite.ts
export const mockCilSuiteSuccessResponse = {
  id: 'ref_test_001',
  status: 'received',
  created_at: '2026-03-30T14:30:01Z',
  message: 'Referral received successfully.',
};

export const mockCilSuiteErrorResponse = {
  error: 'validation_error',
  message: 'Missing required field: first_name',
};
```

---

### 8. Accessibility & Compliance Notes

- **Form fields:** All inputs must use the shared `Input`, `Select`, and `Textarea` components, which already handle `<label>` association, `aria-invalid`, and `aria-describedby` for error messages.
- **Checkbox group (services):** The `<fieldset>` with `<legend>` pattern is used to group the checkboxes. Each checkbox has an associated `<label>`. This meets WCAG 2.1 AA grouping requirements.
- **Error messages:** Error text is linked to fields via `aria-describedby` (handled by shared components). Errors should also be announced to screen readers via `role="alert"` on the error container.
- **Submit button:** Disabled state must be communicated to screen readers (`aria-disabled` or native `disabled`). The "Submitting..." text change provides visual feedback; add `aria-live="polite"` to the button region for screen reader feedback.
- **Keyboard navigation:** All form fields must be reachable via Tab in a logical order. The submit button must be activatable via Enter.
- **PII handling:** The referral form collects sensitive personal information including names, contact details, and service needs (which may imply disability status). Data minimization: only collect fields that CIL Suite requires. Do not store form data locally — it passes through the API route to CIL Suite and is not retained. HTTPS (handled by Vercel) encrypts data in transit.

> ⚠️ **Security note:** Disability-related information is considered sensitive health information. Ensure no form data is logged in plaintext server-side. Log only the referral ID and submission status.

---

### 9. Definition of Done (DoD)

- [ ] All environment variables documented in `.env.example`
- [ ] No API keys committed to source control (verified via `git log` + `.gitignore`)
- [ ] Unit test coverage ≥ 80% on `lib/cilsuite.ts` validation and sanitization functions
- [ ] Integration tests pass with mocked CIL Suite API responses
- [ ] At least one E2E test covering the referral form happy path (fill out, submit, see confirmation)
- [ ] Accessible: referral form passes axe-core scan with zero critical violations
- [ ] Error states handled and user-facing messages are plain language (no technical jargon)
- [ ] Code reviewed by at least one other team member
- [ ] README updated with CIL Suite integration setup steps
- [ ] Form data is sanitized server-side (HTML stripped, validated)
- [ ] Rate limiting or anti-spam measure (honeypot) implemented on the referral endpoint
- [ ] CIL Suite API field mapping confirmed with UILC staff
- [ ] No PII logged in plaintext in server logs

---

### 10. Resources & Further Reading

- [CIL Suite Website](https://www.cilsuite.com/) — The case management platform; contact them directly for API documentation
- [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) — How to create API endpoints in the App Router
- [Next.js Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations) — Alternative to API routes for form submissions (consider for future refactor)
- [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) — Best practices for server-side validation
- [WCAG 2.1 Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/) — W3C tutorial on creating accessible forms
- [MDN: Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation) — Good primer on HTML5 validation attributes and patterns
- [hCaptcha Accessibility](https://www.hcaptcha.com/accessibility) — Accessible CAPTCHA option if anti-spam becomes necessary
