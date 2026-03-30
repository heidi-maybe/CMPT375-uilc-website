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

> **Current Website Context:** The existing uilc.org site uses **Donorbox** (iframe embed) for donations and **Mailchimp** for newsletters (archive link only — no signup form exists on the current site). **UILC has confirmed they are switching to Bonterra for donation processing and Brevo for newsletter management on the new site.** This PRD documents the Bonterra and Brevo integrations accordingly.

---

## PRD: Bonterra — Donations & Newsletter Sourcing

**Team:** Support
**Effort Rating:** ⭐⭐⭐⭐ 4
**Status:** Draft
**Author:**
**Last Updated:** 2026-03-30

---

### 1. Overview

Bonterra (formerly EveryAction / Network for Good) is a nonprofit CRM (Customer Relationship Management) and fundraising platform. UILC is **migrating from Donorbox to Bonterra** for donation processing on the new website. The current uilc.org uses a Donorbox iframe embed — the new site will replace this with Bonterra's Embedded Giving widget.

This integration brings the donation experience directly into the UILC website using Bonterra's Embedded Giving API, which renders a secure donation widget within the `/donate` page. Additionally, a webhook listener automatically syncs new donors into the email newsletter list (managed by Brevo — see the Brevo PRD), so every donor is added to UILC's mailing list without manual intervention. This creates a seamless giving-to-engagement pipeline: donate on the website, automatically receive newsletters and event updates.

---

### 2. Goals & Non-Goals

**Goals:**
- Embed Bonterra's donation widget on the existing `/donate` page so visitors can give without leaving the UILC website
- Process donations securely through Bonterra's payment infrastructure (UILC never handles raw credit card data)
- Listen for Bonterra webhook events when a new donation is completed, and automatically add the donor's email to the Brevo newsletter list
- Provide visual confirmation to donors after a successful gift
- Track donation activity server-side for auditing (log donation events, not payment details)

**Non-Goals:**
- Building a custom payment form — Bonterra's embedded widget handles PCI-DSS compliance
- Replacing Bonterra's donor management features — the CRM remains Bonterra
- Syncing donation amounts or financial data to the newsletter platform — only contact info syncs
- Recurring donation management on the website — handled entirely within Bonterra

---

### 3. User Stories

> As a **community supporter**, I want to donate to UILC directly on their website so that I don't have to navigate to a separate platform or mail a check.

> As a **UILC fundraising coordinator**, I want every new donor to automatically receive our newsletter so that we can maintain engagement without manually adding email addresses to our mailing list.

> As a **UILC executive director**, I want donation processing to be PCI-compliant without our team having to manage credit card data so that we meet legal requirements without additional security burden.

> As a **developer maintaining this integration**, I want webhook events from Bonterra to be validated with a signature check so that fake webhook calls cannot add arbitrary emails to our newsletter list.

---

### 4. Technical Architecture

#### System Diagram (Data Flow)

**Donation Flow:**
1. Visitor navigates to `/donate`.
2. The page loads Bonterra's Embedded Giving JavaScript snippet, which renders a secure donation form (iframe/widget).
3. The donor enters payment information directly into Bonterra's widget. Credit card data never touches the UILC server.
4. Bonterra processes the payment and displays a confirmation within the widget.
5. Bonterra fires a webhook (`donation.completed`) to the UILC webhook endpoint.

**Newsletter Sync Flow:**
6. The webhook endpoint `POST /api/webhooks/bonterra` receives the event.
7. The endpoint validates the webhook signature to confirm it's from Bonterra.
8. The endpoint extracts the donor's email and name from the webhook payload.
9. The endpoint calls the Brevo API to add the contact to the newsletter list with a "donor" tag.
10. The endpoint returns a 200 to acknowledge receipt.

#### Data Flow Table

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Loads donate page | Browser → Next.js | Page request |
| 2 | Browser | Loads Bonterra widget | Browser → Bonterra CDN | Widget JS bundle |
| 3 | Donor | Enters payment info | Browser → Bonterra (iframe) | Card number, amount (never reaches UILC) |
| 4 | Bonterra | Processes payment | Bonterra internal | Payment data |
| 5 | Bonterra | Fires webhook | Bonterra → UILC API Route | Webhook payload (donor email, name, donation ID) |
| 6 | UILC API | Validates webhook | Next.js Server | Signature check |
| 7 | UILC API | Adds donor to newsletter | API Route → Brevo API | Email, name, "donor" tag |
| 8 | UILC API | Acknowledges webhook | API Route → Bonterra | HTTP 200 |

#### Client-Side vs. Server-Side Responsibilities

| Responsibility | Side | Rationale |
|----------------|------|-----------|
| Rendering the donation widget | **Client** | Bonterra's JS snippet runs in the browser |
| Payment data handling | **Bonterra (iframe)** | PCI-DSS: card data never touches UILC |
| Webhook reception & validation | **Server only** | Webhook secrets must stay server-side |
| Brevo newsletter sync | **Server only** | Brevo API key must stay server-side |
| Donation confirmation display | **Client** (via Bonterra widget) | Widget handles its own UI states |

#### Environment Variables

| Variable | Description |
|----------|-------------|
| `BONTERRA_FORM_ID` | The ID of the embedded giving form in Bonterra (used in the widget embed code) |
| `BONTERRA_WEBHOOK_SECRET` | Shared secret for validating webhook signatures from Bonterra |
| `BONTERRA_API_KEY` | API key for Bonterra's REST API (if querying donation data, optional) |
| `BREVO_API_KEY` | API key for Brevo (used by the webhook handler to add newsletter contacts) |
| `BREVO_DONOR_LIST_ID` | The Brevo contact list ID where new donors should be added |

> ⚠️ **Verify with client:** Bonterra's Embedded Giving API access and webhook configuration must be set up in UILC's Bonterra admin panel. Request the form ID, webhook secret, and confirm which webhook events are available.

#### Security Considerations

> ⚠️ **Security note (PCI-DSS):** The UILC website **never** handles, transmits, or stores credit card data. All payment processing happens within Bonterra's embedded widget (an iframe). This keeps UILC outside PCI-DSS scope. Do not attempt to read payment data from the widget DOM or intercept form submissions.

> ⚠️ **Security note (OWASP A02 — Cryptographic Failures):** Webhook payloads must be validated using HMAC signature verification. Without this, an attacker could POST fake webhook events to add arbitrary emails to the newsletter or trigger false donation confirmations.

> ⚠️ **Security note (OWASP A08 — Software and Data Integrity Failures):** The Bonterra embed script must be loaded from Bonterra's official CDN. Use Subresource Integrity (SRI) hashes if available, and restrict script sources via Content-Security-Policy headers.

---

### 5. API Reference Summary

**Bonterra Embedded Giving API**

- **Documentation:** https://www.bonterra.com/resources (request developer docs from account manager; embedded giving docs may not be publicly listed)
- **Authentication:** Form ID embedded in the widget snippet; webhook secret for server validation
- **Rate Limits:** Not publicly documented

> ⚠️ **Verify with client:** Bonterra's developer documentation is not fully public. The following is based on their partner documentation and common nonprofit platform patterns. Request access to Bonterra's developer portal through UILC's account manager.

**Estimated Widget Embed:**

```html
<!-- Bonterra Embedded Giving Widget — loaded on the /donate page -->
<div id="bonterra-donation-widget" data-form-id="FORM_ID_HERE"></div>
<script src="https://embed.bonterra.com/giving.js" async></script>
```

**Estimated Webhook Payload — `donation.completed`:**

```json
{
  "event": "donation.completed",
  "timestamp": "2026-03-30T15:00:00Z",
  "signature": "sha256=abc123...",
  "data": {
    "donation_id": "don_20260330_001",
    "amount_cents": 5000,
    "currency": "USD",
    "donor": {
      "email": "supporter@example.com",
      "first_name": "Alex",
      "last_name": "Johnson"
    },
    "recurring": false,
    "campaign": "general-fund"
  }
}
```

**Brevo Contacts API** (used by the webhook handler)

- **Documentation:** https://developers.brevo.com/reference/createcontact
- **Authentication:** API key in `api-key` header
- **Rate Limits:** Free tier: 300 emails/day send limit; API calls: 60 requests/minute

**Brevo — Create Contact Endpoint:**

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/v3/contacts` | Add a new contact to a list with attributes and tags |

**Sample Request — Add Donor to Newsletter:**

```http
POST https://api.brevo.com/v3/contacts
api-key: xkeysib-XXXXXXXXXXXXX
Content-Type: application/json

{
  "email": "supporter@example.com",
  "attributes": {
    "FIRSTNAME": "Alex",
    "LASTNAME": "Johnson",
    "SOURCE": "donation"
  },
  "listIds": [12],
  "updateEnabled": true
}
```

**Sample Response:**

```json
{
  "id": 98765
}
```

> ℹ️ **Tip:** Setting `"updateEnabled": true` means if the contact already exists in Brevo, their attributes will be updated rather than throwing a duplicate error. This is important because a donor may already be on the newsletter list.

---

### 6. Implementation Guide

#### Phase 1: Bonterra Donation Widget Embed (Days 1–2)

**Goal:** Embed Bonterra's donation widget on the existing `/donate` page.

**Step 1:** Check the existing `/donate` page and understand its current structure.

```bash
# The donate page already exists at app/donate/page.tsx
# Read it first before modifying
```

**Step 2:** Create a client component that loads the Bonterra widget.

```typescript
// components/support/DonationWidget.tsx
'use client';

// Embeds the Bonterra donation form via their JavaScript SDK.
// The widget runs in an iframe — payment data never touches our server.

import { useEffect, useRef } from 'react';

interface DonationWidgetProps {
  // The form ID from Bonterra's admin panel.
  // Passed as a prop so it's configurable without code changes.
  formId: string;
}

export function DonationWidget({ formId }: DonationWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    // Guard against double-loading in React Strict Mode (dev only).
    // The Bonterra script attaches itself to the container element on load.
    if (scriptLoadedRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://embed.bonterra.com/giving.js';
    script.async = true;

    script.onerror = () => {
      console.error('[DonationWidget] Failed to load Bonterra embed script.');
    };

    // Append to the container so Bonterra's SDK can find the widget div
    containerRef.current?.appendChild(script);
    scriptLoadedRef.current = true;

    // Cleanup: remove the script if the component unmounts
    return () => {
      script.remove();
      scriptLoadedRef.current = false;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="bonterra-donation-widget"
      data-form-id={formId}
      role="region"
      aria-label="Donation form"
    >
      {/* Fallback content shown while the widget loads or if JS is disabled */}
      <noscript>
        <p>
          JavaScript is required to use the online donation form. You can also
          donate by calling <a href="tel:8014665900">(801) 466-5900</a>.
        </p>
      </noscript>
    </div>
  );
}
```

> ⚠️ **Security note:** The Bonterra embed script URL above is an estimate. Confirm the exact CDN URL with Bonterra or UILC's account manager. Loading scripts from unverified URLs is a supply chain attack vector.

**Step 3:** Update the `/donate` page to include the widget.

```typescript
// app/donate/page.tsx (modification — read existing file first)
// Add the DonationWidget component to the existing page layout.

import { Section } from '@/components/shared/Section';
import { DonationWidget } from '@/components/support/DonationWidget';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Donate | Utah Independent Living Center',
  description:
    'Support the Utah Independent Living Center with a tax-deductible donation. Your gift helps people with disabilities live independently.',
};

export default function DonatePage() {
  // The form ID comes from an environment variable so it can differ
  // between staging and production Bonterra accounts.
  const formId = process.env.NEXT_PUBLIC_BONTERRA_FORM_ID || '';

  return (
    <Section background="white">
      <h1 className="mb-4 text-3xl font-bold">Support Our Mission</h1>
      <p className="mb-8 max-w-2xl text-gray-700">
        Your donation helps the Utah Independent Living Center provide essential
        services to people with disabilities in Salt Lake, Tooele, and Summit
        counties. Every gift makes a difference — thank you for your generosity.
      </p>

      {formId ? (
        <DonationWidget formId={formId} />
      ) : (
        <p className="text-gray-600">
          Online donations are temporarily unavailable. Please call{' '}
          <a href="tel:8014665900" className="underline">
            (801) 466-5900
          </a>{' '}
          to make a gift.
        </p>
      )}

      <div className="mt-8 rounded border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
        <p>
          The Utah Independent Living Center is a 501(c)(3) nonprofit
          organization. Your donation is tax-deductible to the extent allowed
          by law.
        </p>
      </div>
    </Section>
  );
}
```

> ℹ️ **Tip:** `NEXT_PUBLIC_BONTERRA_FORM_ID` uses the `NEXT_PUBLIC_` prefix because it must be available in the client-side bundle (the widget renders in the browser). This is safe — the form ID is not a secret, it's a public identifier for the donation form.

---

#### Phase 2: Webhook Listener for Donor → Newsletter Sync (Days 2–3)

**Goal:** Create a webhook endpoint that receives Bonterra donation events and adds donors to the Brevo newsletter list.

**Step 1:** Create the Brevo API client module.

```typescript
// lib/brevo.ts
// Server-side only — wraps the Brevo REST API for contact management.
// Used by the Bonterra webhook handler and the newsletter signup form.

interface BrevoContact {
  email: string;
  firstName?: string;
  lastName?: string;
  source: string;
  listIds: number[];
}

// Adds a contact to a Brevo list. If the contact already exists, their
// attributes are updated (updateEnabled: true).
// Returns the contact ID on success, or null on failure.
export async function addBrevoContact(contact: BrevoContact): Promise<number | null> {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error('Missing BREVO_API_KEY environment variable.');
  }

  try {
    const response = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: contact.email,
        attributes: {
          FIRSTNAME: contact.firstName || '',
          LASTNAME: contact.lastName || '',
          SOURCE: contact.source,
        },
        listIds: contact.listIds,
        updateEnabled: true, // Update existing contacts rather than erroring on duplicates
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`[Brevo] Failed to add contact (${response.status}):`, errorBody);
      return null;
    }

    const result = await response.json();
    return result.id;
  } catch (error) {
    console.error('[Brevo] Error adding contact:', error);
    return null;
  }
}
```

**Step 2:** Create the webhook validation utility.

```typescript
// lib/webhook-validation.ts
// Validates webhook signatures to ensure requests are authentically from Bonterra.
// This prevents attackers from forging webhook calls.

import { createHmac, timingSafeEqual } from 'crypto';

// Validates an HMAC-SHA256 webhook signature.
// Returns true if the signature matches, false otherwise.
// Uses timing-safe comparison to prevent timing attacks.
export function validateWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  // The signature header typically looks like: "sha256=<hex digest>"
  const expectedPrefix = 'sha256=';
  if (!signature.startsWith(expectedPrefix)) {
    return false;
  }

  const receivedDigest = signature.slice(expectedPrefix.length);
  const computedDigest = createHmac('sha256', secret)
    .update(payload, 'utf-8')
    .digest('hex');

  // timingSafeEqual prevents timing attacks — always compare in constant time
  try {
    return timingSafeEqual(
      Buffer.from(receivedDigest, 'hex'),
      Buffer.from(computedDigest, 'hex')
    );
  } catch {
    // If buffers are different lengths, timingSafeEqual throws — that means mismatch
    return false;
  }
}
```

**Step 3:** Create the Bonterra webhook API route.

```typescript
// app/api/webhooks/bonterra/route.ts
// Receives webhook events from Bonterra when donations are completed.
// On donation.completed: adds the donor to the Brevo newsletter list.

import { NextRequest, NextResponse } from 'next/server';
import { validateWebhookSignature } from '@/lib/webhook-validation';
import { addBrevoContact } from '@/lib/brevo';

// Expected shape of the Bonterra webhook payload.
// Update this when you receive actual webhook documentation.
interface BonterraDonationEvent {
  event: string;
  timestamp: string;
  data: {
    donation_id: string;
    amount_cents: number;
    currency: string;
    donor: {
      email: string;
      first_name: string;
      last_name: string;
    };
    recurring: boolean;
    campaign: string;
  };
}

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.BONTERRA_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('[Webhook] Missing BONTERRA_WEBHOOK_SECRET');
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
  }

  // Step 1: Read the raw body for signature validation.
  // We need the raw string, not the parsed JSON, to compute the HMAC.
  const rawBody = await request.text();
  const signature = request.headers.get('x-bonterra-signature') || '';

  // Step 2: Validate the webhook signature
  if (!validateWebhookSignature(rawBody, signature, webhookSecret)) {
    console.warn('[Webhook] Invalid signature — rejecting request');
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  // Step 3: Parse and process the event
  try {
    const event: BonterraDonationEvent = JSON.parse(rawBody);

    // Only process donation.completed events
    if (event.event !== 'donation.completed') {
      // Acknowledge other events without processing
      return NextResponse.json({ received: true });
    }

    const { donor } = event.data;

    // Step 4: Add donor to Brevo newsletter list
    const donorListId = Number(process.env.BREVO_DONOR_LIST_ID);
    if (!donorListId) {
      console.error('[Webhook] Missing BREVO_DONOR_LIST_ID');
      return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
    }

    const contactId = await addBrevoContact({
      email: donor.email,
      firstName: donor.first_name,
      lastName: donor.last_name,
      source: 'donation',
      listIds: [donorListId],
    });

    if (contactId !== null) {
      console.info(
        `[Webhook] Donor synced to newsletter: donation=${event.data.donation_id}, brevo_contact=${contactId}`
      );
    } else {
      // Log the failure but still acknowledge the webhook.
      // Brevo sync failure shouldn't cause Bonterra to retry the webhook.
      console.error(
        `[Webhook] Failed to sync donor to newsletter: donation=${event.data.donation_id}`
      );
    }

    // Always return 200 to acknowledge receipt — Bonterra may retry on non-200
    return NextResponse.json({ received: true, synced: contactId !== null });
  } catch (error) {
    console.error('[Webhook] Error processing Bonterra event:', error);
    return NextResponse.json({ error: 'Processing error' }, { status: 500 });
  }
}
```

> ⚠️ **Security note:** Webhook endpoints must be publicly accessible (no auth middleware). The signature validation replaces traditional authentication. Never skip signature validation, even in development — use a test secret instead.

---

#### Phase 3: Testing & Error Handling Polish (Day 3)

**Goal:** Test the webhook flow end-to-end and handle edge cases.

**Step 1:** Create a webhook testing utility for local development.

```typescript
// scripts/test-webhook.ts
// Run with: npx tsx scripts/test-webhook.ts
// Sends a simulated Bonterra webhook to the local dev server for testing.

import { createHmac } from 'crypto';

const WEBHOOK_URL = 'http://localhost:3000/api/webhooks/bonterra';
const WEBHOOK_SECRET = process.env.BONTERRA_WEBHOOK_SECRET || 'test-secret';

const payload = JSON.stringify({
  event: 'donation.completed',
  timestamp: new Date().toISOString(),
  data: {
    donation_id: 'don_test_001',
    amount_cents: 2500,
    currency: 'USD',
    donor: {
      email: 'test-donor@example.com',
      first_name: 'Test',
      last_name: 'Donor',
    },
    recurring: false,
    campaign: 'general-fund',
  },
});

const signature =
  'sha256=' +
  createHmac('sha256', WEBHOOK_SECRET).update(payload, 'utf-8').digest('hex');

async function sendTestWebhook() {
  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-bonterra-signature': signature,
    },
    body: payload,
  });

  console.log(`Status: ${response.status}`);
  console.log('Response:', await response.json());
}

sendTestWebhook().catch(console.error);
```

---

### 7. Testing Requirements

#### Unit Tests

- **`lib/webhook-validation.ts` — `validateWebhookSignature`:** Test with valid signature, invalid signature, malformed signature (missing `sha256=` prefix), empty string, and tampered payload.
- **`lib/brevo.ts` — `addBrevoContact`:** Mock `fetch`. Test successful creation (200), duplicate contact (409 — should succeed with `updateEnabled`), and API failure (500).

#### Integration Tests

- **`POST /api/webhooks/bonterra`:** Mock both `validateWebhookSignature` and `addBrevoContact`. Test: valid `donation.completed` event syncs donor. Test: invalid signature returns 401. Test: non-donation events return 200 without syncing. Test: Brevo failure still returns 200 (acknowledge webhook).

#### E2E Tests

- **Donate page loads widget:** Navigate to `/donate`, verify the donation widget container renders. (Cannot test the actual Bonterra iframe in E2E without Bonterra's staging environment.)
- **Fallback message:** When `NEXT_PUBLIC_BONTERRA_FORM_ID` is empty, verify the phone number fallback message appears.

#### Example Test File

```typescript
// __tests__/lib/webhook-validation.test.ts
import { describe, it, expect } from '@jest/globals';
import { createHmac } from 'crypto';
import { validateWebhookSignature } from '@/lib/webhook-validation';

const SECRET = 'test-webhook-secret-12345';

function signPayload(payload: string): string {
  const digest = createHmac('sha256', SECRET).update(payload, 'utf-8').digest('hex');
  return `sha256=${digest}`;
}

describe('validateWebhookSignature', () => {
  it('returns true for a valid signature', () => {
    const payload = '{"event":"donation.completed"}';
    const signature = signPayload(payload);
    expect(validateWebhookSignature(payload, signature, SECRET)).toBe(true);
  });

  it('returns false for a tampered payload', () => {
    const original = '{"event":"donation.completed"}';
    const tampered = '{"event":"donation.completed","hacked":true}';
    const signature = signPayload(original);
    expect(validateWebhookSignature(tampered, signature, SECRET)).toBe(false);
  });

  it('returns false for a missing sha256= prefix', () => {
    const payload = '{"event":"donation.completed"}';
    const rawDigest = createHmac('sha256', SECRET).update(payload).digest('hex');
    expect(validateWebhookSignature(payload, rawDigest, SECRET)).toBe(false);
  });

  it('returns false for an empty signature', () => {
    expect(validateWebhookSignature('{}', '', SECRET)).toBe(false);
  });
});
```

#### Mock Data Guidance

```typescript
// __tests__/fixtures/bonterra.ts
export const mockDonationEvent = {
  event: 'donation.completed',
  timestamp: '2026-03-30T15:00:00Z',
  data: {
    donation_id: 'don_test_001',
    amount_cents: 5000,
    currency: 'USD',
    donor: {
      email: 'test@example.com',
      first_name: 'Test',
      last_name: 'Donor',
    },
    recurring: false,
    campaign: 'general-fund',
  },
};

export const mockNonDonationEvent = {
  event: 'contact.updated',
  timestamp: '2026-03-30T15:00:00Z',
  data: { contact_id: 'con_001' },
};
```

---

### 8. Accessibility & Compliance Notes

- **Donation widget (iframe):** Bonterra's embedded widget runs in an iframe. Ensure the widget container has `role="region"` and an `aria-label="Donation form"` so screen readers can identify the purpose of the embedded content.
- **Noscript fallback:** If JavaScript is disabled, the widget won't load. Provide a `<noscript>` block with the office phone number as an alternative way to donate.
- **Color contrast:** Any text added around the widget (headings, descriptions, tax-deductible notice) must meet WCAG 2.1 AA 4.5:1 contrast ratio. The project's design tokens are pre-verified.
- **Keyboard navigation:** The iframe must be focusable (Bonterra handles internal keyboard navigation within their widget). Verify Tab reaches the iframe and Escape doesn't trap focus.
- **PCI-DSS compliance:** All credit card processing is handled by Bonterra within their iframe. The UILC website never receives, transmits, or stores cardholder data. This means UILC's PCI-DSS surface area is limited to ensuring the embed script is loaded from Bonterra's authentic CDN (no CDN substitution or man-in-the-middle). Document this in the project README for auditors.
- **PII in webhook data:** Donor names and emails pass through the webhook handler. This data is forwarded to Brevo and not stored locally. Do not log PII — log only the donation ID and sync status.

---

### 9. Definition of Done (DoD)

- [ ] All environment variables documented in `.env.example`
- [ ] No API keys committed to source control (verified via `git log` + `.gitignore`)
- [ ] Unit test coverage ≥ 80% on webhook validation and Brevo client functions
- [ ] Integration tests pass with mocked webhook payloads and Brevo API responses
- [ ] At least one E2E test covering the donate page rendering
- [ ] Accessible: donate page passes axe-core scan with zero critical violations
- [ ] Error states handled and user-facing messages are plain language
- [ ] Code reviewed by at least one other team member
- [ ] README updated with Bonterra + Brevo webhook setup steps
- [ ] Webhook signature validation tested with both valid and invalid signatures
- [ ] Bonterra embed script URL confirmed with UILC account manager
- [ ] PCI-DSS surface area documented (we never handle card data)
- [ ] Fallback donation method (phone number) displayed when widget unavailable

---

### 10. Resources & Further Reading

- [Bonterra Website](https://www.bonterra.com/) — Platform overview; request developer API docs through account manager
- [Brevo REST API — Contacts](https://developers.brevo.com/reference/createcontact) — Endpoint documentation for adding newsletter contacts
- [HMAC Webhook Validation (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/sign) — Background on HMAC signature verification
- [Node.js crypto.createHmac](https://nodejs.org/api/crypto.html#cryptocreatehmacsalgorithm-key-options) — Official Node.js docs for the HMAC function used in webhook validation
- [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) — How to create API routes for the webhook endpoint
- [PCI-DSS SAQ A Guide](https://www.pcisecuritystandards.org/document_library/) — Relevant PCI compliance questionnaire for merchants who fully outsource payment processing (Bonterra handles everything)

---
---

## PRD: Brevo (formerly Sendinblue) — Newsletter Submission Form

**Team:** Support
**Effort Rating:** ⭐⭐ 2
**Status:** Draft
**Author:**
**Last Updated:** 2026-03-30

---

### 1. Overview

Brevo (formerly Sendinblue) is an email marketing platform with a generous free tier and a well-documented REST API. UILC needs a way for website visitors to sign up for the organization's newsletter to receive updates about services, events, workshops, and community news.

This integration adds an email capture form to the Support pages (and optionally the footer or other high-visibility locations) that adds subscribers to a Brevo contact list. The form supports double opt-in (subscriber confirms via email), interest-area tagging (so UILC can segment newsletters by topic), and unsubscribe handling (managed by Brevo).

> ℹ️ **Migration context:** UILC is **switching from Mailchimp to Brevo**. The current uilc.org has NO newsletter signup form — only a "Read Newsletter" link to a Mailchimp archive. The new site will add a proper signup form for the first time, connected to Brevo. This is a net-new feature that the current website lacks entirely. Brevo's free tier offers unlimited contacts and 300 emails/day, which is more generous than Mailchimp's free tier (500 contacts).

---

### 2. Goals & Non-Goals

**Goals:**
- Provide a newsletter signup form on the UILC website that adds contacts to a Brevo list
- Implement double opt-in so subscribers confirm their email address before receiving newsletters
- Allow subscribers to select interest areas (e.g., "Events", "Services", "Advocacy") so UILC can send targeted content
- Handle duplicate submissions gracefully (update existing contact's interests rather than error)
- Provide clear success/error feedback to the user

**Non-Goals:**
- Building an email template editor or email sending interface — UILC creates campaigns in Brevo's dashboard
- Managing unsubscribes on the website — Brevo handles unsubscribe links in emails automatically
- Replacing Brevo with a custom email system
- Integrating Brevo transactional email (e.g., confirmation emails for other forms) — that's a separate future feature

---

### 3. User Stories

> As a **community member**, I want to sign up for the UILC newsletter so that I receive updates about services, events, and resources in my area.

> As a **UILC communications coordinator**, I want newsletter subscribers to select interest areas so that I can send targeted emails instead of one-size-fits-all blasts.

> As a **website visitor who already subscribed**, I want the form to handle my re-submission gracefully so that I don't see an error or get duplicate emails.

> As a **developer maintaining this integration**, I want the Brevo API key to be used only in server-side API routes so that it cannot be extracted from the browser bundle.

---

### 4. Technical Architecture

#### System Diagram (Data Flow)

1. Visitor sees the newsletter signup form on a Support page (or footer).
2. Visitor enters their email, optionally their name, and selects interest areas.
3. Browser sends `POST /api/newsletter/subscribe` with the form data.
4. The API route validates the email and sanitizes inputs.
5. The API route calls `POST https://api.brevo.com/v3/contacts` with the contact data, list IDs, and attributes.
6. Brevo creates the contact and (if double opt-in is configured in Brevo) sends a confirmation email.
7. The API route returns success to the browser. The form displays a confirmation message.

#### Data Flow Table

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Fills out newsletter form | Browser | Email, name, interest areas |
| 2 | Browser | Submits form | Browser → API Route | `POST` with form JSON |
| 3 | API Route | Validates and sanitizes | Next.js Server | Validation rules |
| 4 | API Route | Creates contact | API Route → Brevo API | Contact payload |
| 5 | Brevo | Creates contact, sends DOI email | Brevo internal | Confirmation email |
| 6 | API Route | Returns result | API Route → Browser | Success/error JSON |

#### Client-Side vs. Server-Side Responsibilities

| Responsibility | Side | Rationale |
|----------------|------|-----------|
| Form rendering and UX feedback | **Client** | Interactive form state |
| Email validation (format check) | **Both** | Client for UX; server for security |
| Brevo API call | **Server only** | API key must never reach the browser |
| Double opt-in email | **Brevo** | Handled by Brevo's built-in DOI flow |
| Unsubscribe handling | **Brevo** | Unsubscribe links in emails, managed by Brevo |

#### Environment Variables

| Variable | Description |
|----------|-------------|
| `BREVO_API_KEY` | API key for Brevo (same as used in Bonterra webhook handler) |
| `BREVO_NEWSLETTER_LIST_ID` | The Brevo contact list ID for general newsletter subscribers |

> ℹ️ **Tip:** The `BREVO_API_KEY` is shared between this integration and the Bonterra webhook handler. You only need one API key for both.

#### Security Considerations

> ⚠️ **Security note (OWASP A03 — Injection):** Validate email format server-side with a regex. Sanitize name fields by stripping HTML tags. Never pass raw user input to the Brevo API.

> ⚠️ **Security note:** Implement rate limiting on the subscribe endpoint. Without it, an attacker could use the form to add thousands of contacts to the Brevo list, consuming the free tier quota and potentially causing Brevo to flag the account.

> ⚠️ **Security note (OWASP A04 — Insecure Design):** Double opt-in (DOI) is critical. Without it, anyone can subscribe someone else's email address to the newsletter, which is a form of email harassment and violates CAN-SPAM. Configure DOI in Brevo's list settings.

---

### 5. API Reference Summary

**Brevo REST API**

- **Documentation:** https://developers.brevo.com/reference/createcontact
- **Authentication:** `api-key` header with the Brevo API key
- **Rate Limits:** 60 requests/minute on the free tier; 300 emails/day send limit (applies to DOI confirmation emails)
- **Free Tier:** Up to 300 emails/day, unlimited contacts

**Endpoints Used:**

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/v3/contacts` | Create or update a contact with attributes and list membership |
| `POST` | `/v3/contacts/doubleOptinConfirmation` | Send DOI confirmation (if not using Brevo's automatic DOI) |

**Sample Request — Create Newsletter Contact:**

```http
POST https://api.brevo.com/v3/contacts
api-key: xkeysib-XXXXXXXXXXXXX
Content-Type: application/json

{
  "email": "subscriber@example.com",
  "attributes": {
    "FIRSTNAME": "Maria",
    "LASTNAME": "Garcia",
    "INTERESTS": "events,services"
  },
  "listIds": [5],
  "updateEnabled": true
}
```

**Sample Response — Success:**

```json
{
  "id": 12345
}
```

**Sample Response — Duplicate (when `updateEnabled: true`):**

The contact is updated, and a 204 No Content is returned.

**Sample Response — Invalid Email:**

```json
{
  "code": "invalid_parameter",
  "message": "Invalid email address"
}
```

**Double Opt-In Request (if using the explicit DOI endpoint):**

```http
POST https://api.brevo.com/v3/contacts/doubleOptinConfirmation
api-key: xkeysib-XXXXXXXXXXXXX
Content-Type: application/json

{
  "email": "subscriber@example.com",
  "attributes": {
    "FIRSTNAME": "Maria"
  },
  "includeListIds": [5],
  "templateId": 1,
  "redirectionUrl": "https://uilc.org/support/newsletter-confirmed"
}
```

---

### 6. Implementation Guide

#### Phase 1: Newsletter Signup API Route (Day 1)

**Goal:** Create the server-side API route that adds contacts to Brevo.

**Step 1:** Define the form types.

```typescript
// lib/newsletter-types.ts
// Types shared between the newsletter form component and API route.

export const INTEREST_OPTIONS = [
  { value: 'events', label: 'Events & Workshops' },
  { value: 'services', label: 'Services & Programs' },
  { value: 'advocacy', label: 'Advocacy & Policy' },
  { value: 'volunteer', label: 'Volunteer Opportunities' },
  { value: 'general', label: 'General Updates' },
] as const;

export type InterestArea = typeof INTEREST_OPTIONS[number]['value'];

export interface NewsletterFormData {
  email: string;
  firstName?: string;
  lastName?: string;
  interests: InterestArea[];
}

export interface NewsletterSubmissionResult {
  success: boolean;
  message: string;
}
```

**Step 2:** Create the API route.

```typescript
// app/api/newsletter/subscribe/route.ts
// Adds a contact to the Brevo newsletter list.

import { NextRequest, NextResponse } from 'next/server';
import { addBrevoContact } from '@/lib/brevo';
import type { NewsletterFormData } from '@/lib/newsletter-types';

// Simple email validation regex — catches the most obvious invalid formats.
// Not exhaustive, but Brevo will do its own validation as well.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const data: NewsletterFormData = await request.json();

    // Validate email
    if (!data.email || !EMAIL_REGEX.test(data.email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // Sanitize inputs — strip HTML tags
    const sanitizedEmail = data.email.trim().toLowerCase();
    const firstName = data.firstName?.replace(/<[^>]*>/g, '').trim() || '';
    const lastName = data.lastName?.replace(/<[^>]*>/g, '').trim() || '';

    const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID);
    if (!listId) {
      console.error('[Newsletter] Missing BREVO_NEWSLETTER_LIST_ID');
      return NextResponse.json(
        { success: false, message: 'Newsletter signup is temporarily unavailable.' },
        { status: 500 }
      );
    }

    // Build interest tags as a comma-separated string for Brevo attributes
    const interests = data.interests?.join(',') || 'general';

    const contactId = await addBrevoContact({
      email: sanitizedEmail,
      firstName,
      lastName,
      source: 'website-newsletter',
      listIds: [listId],
    });

    if (contactId === null) {
      return NextResponse.json(
        {
          success: false,
          message: 'We were unable to subscribe you at this time. Please try again later.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        'Thanks for subscribing! Check your email to confirm your subscription.',
    });
  } catch (error) {
    console.error('[Newsletter API] Error:', error);
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
```

> ℹ️ **Tip:** This route reuses the `addBrevoContact` function from `lib/brevo.ts` (created in the Bonterra PRD). If you're implementing this before the Bonterra integration, create `lib/brevo.ts` first — the code is in the Bonterra PRD Phase 2.

---

#### Phase 2: Newsletter Signup Form Component (Days 1–2)

**Goal:** Build the client-side form using existing shared components.

```typescript
// components/support/NewsletterForm.tsx
'use client';

// Newsletter signup form. Can be placed on any page — the Support landing
// page, the footer, or a dedicated newsletter page.

import { useState, type FormEvent } from 'react';
import { Input } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';
import { Alert } from '@/components/shared/Alert';
import {
  INTEREST_OPTIONS,
  type NewsletterFormData,
  type NewsletterSubmissionResult,
  type InterestArea,
} from '@/lib/newsletter-types';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [interests, setInterests] = useState<InterestArea[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<NewsletterSubmissionResult | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setResult(null);

    const formData: NewsletterFormData = {
      email,
      firstName: firstName || undefined,
      interests: interests.length > 0 ? interests : ['general'],
    };

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data: NewsletterSubmissionResult = await response.json();
      setResult(data);

      if (data.success) {
        // Clear the form on success
        setEmail('');
        setFirstName('');
        setInterests([]);
      }
    } catch {
      setResult({
        success: false,
        message: 'Unable to connect. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (result?.success) {
    return (
      <Alert variant="success">
        <p className="font-semibold">You&apos;re signed up!</p>
        <p>{result.message}</p>
      </Alert>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-4">
      {result && !result.success && (
        <Alert variant="error">{result.message}</Alert>
      )}

      <Input
        label="Email Address"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your.email@example.com"
      />

      <Input
        label="First Name (optional)"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium">
          I&apos;m interested in (optional):
        </legend>
        <div className="flex flex-wrap gap-3">
          {INTEREST_OPTIONS.map((option) => (
            <label key={option.value} className="flex items-center gap-1.5 text-sm">
              <input
                type="checkbox"
                checked={interests.includes(option.value)}
                onChange={(e) => {
                  setInterests((prev) =>
                    e.target.checked
                      ? [...prev, option.value]
                      : prev.filter((i) => i !== option.value)
                  );
                }}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? 'Subscribing...' : 'Subscribe'}
      </Button>

      <p className="text-xs text-gray-500">
        We respect your privacy. Unsubscribe at any time via the link in any email.
      </p>
    </form>
  );
}
```

---

#### Phase 3: Page Integration & Double Opt-In Configuration (Day 2)

**Goal:** Add the form to the appropriate pages and configure DOI in Brevo.

**Step 1:** Add the newsletter form to a Support page.

```typescript
// Example: adding to the existing support page or a dedicated newsletter page
// app/about/newsletter/page.tsx (or app/support/newsletter/page.tsx)

import { Section } from '@/components/shared/Section';
import { NewsletterForm } from '@/components/support/NewsletterForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Newsletter | Utah Independent Living Center',
  description:
    'Subscribe to the UILC newsletter for updates on services, events, workshops, and advocacy.',
};

export default function NewsletterPage() {
  return (
    <Section background="white">
      <h1 className="mb-4 text-3xl font-bold">Stay Connected</h1>
      <p className="mb-8 max-w-2xl text-gray-700">
        Sign up for our newsletter to receive updates about UILC services,
        upcoming events, workshops, and advocacy efforts in Salt Lake, Tooele,
        and Summit counties.
      </p>
      <NewsletterForm />
    </Section>
  );
}
```

**Step 2:** Configure double opt-in in Brevo (non-code task).

> ℹ️ **Important:** Double opt-in must be configured in Brevo's dashboard, not in code. Steps:
> 1. Log into Brevo → Contacts → Lists → Select the newsletter list
> 2. Enable "Double opt-in" for the list
> 3. Customize the confirmation email template
> 4. Set the redirect URL after confirmation (e.g., `https://uilc.org/support/newsletter-confirmed`)
>
> This is a configuration task that UILC staff with Brevo admin access must complete.

---

### 7. Testing Requirements

#### Unit Tests

- **Email validation:** Test the API route's email validation with valid emails, invalid formats, empty strings, and strings with HTML injection attempts.
- **Sanitization:** Test that HTML tags are stripped from name fields.

#### Integration Tests

- **`POST /api/newsletter/subscribe`:** Mock `addBrevoContact`. Test: valid email returns success. Test: invalid email returns 400. Test: Brevo failure returns 502. Test: missing list ID returns 500.

#### E2E Tests

- **Newsletter signup happy path:** Navigate to the newsletter page, enter an email, submit, verify the success message.
- **Validation error:** Submit an empty email, verify the error.

#### Example Test File

```typescript
// __tests__/api/newsletter-subscribe.test.ts
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// Mock the brevo module
jest.mock('@/lib/brevo', () => ({
  addBrevoContact: jest.fn(),
}));

// Set required env vars
process.env.BREVO_API_KEY = 'test-key';
process.env.BREVO_NEWSLETTER_LIST_ID = '5';

describe('POST /api/newsletter/subscribe', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('rejects an invalid email with 400', async () => {
    // Import the route handler dynamically to ensure mocks are in place
    const { POST } = await import('@/app/api/newsletter/subscribe/route');
    const { addBrevoContact } = await import('@/lib/brevo');

    const request = new Request('http://localhost/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-valid', interests: [] }),
    });

    // Cast to NextRequest type for the handler
    const response = await POST(request as Parameters<typeof POST>[0]);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.success).toBe(false);
    expect(addBrevoContact).not.toHaveBeenCalled();
  });
});
```

---

### 8. Accessibility & Compliance Notes

- **Form fields:** Use the shared `Input` component, which handles `<label>` association and ARIA attributes for errors.
- **Checkbox group:** Wrap interest checkboxes in a `<fieldset>` with `<legend>`. Each checkbox has an associated `<label>`.
- **Success message:** The success Alert component uses `role="alert"`, which announces to screen readers automatically.
- **Keyboard navigation:** All form elements are natively focusable. Submit via Enter key works because of the `<form>` element.
- **Privacy:** Include a brief privacy note ("Unsubscribe at any time") near the form. Brevo handles CAN-SPAM compliance by including unsubscribe links in all emails.
- **Data minimization:** Only collect what's needed — email is required, name and interests are optional. Do not collect phone numbers, addresses, or any other data for newsletter signup.

---

### 9. Definition of Done (DoD)

- [ ] All environment variables documented in `.env.example`
- [ ] No API keys committed to source control (verified via `git log` + `.gitignore`)
- [ ] Unit test coverage ≥ 80% on newsletter API route validation logic
- [ ] Integration tests pass with mocked Brevo API responses
- [ ] At least one E2E test covering newsletter signup happy path
- [ ] Accessible: newsletter form passes axe-core scan with zero critical violations
- [ ] Error states handled and user-facing messages are plain language
- [ ] Code reviewed by at least one other team member
- [ ] README updated with Brevo newsletter setup steps
- [ ] Double opt-in configured in Brevo's dashboard (non-code task)
- [ ] Duplicate email submissions handled gracefully (update, don't error)
- [ ] Privacy notice displayed near the form

---

### 10. Resources & Further Reading

- [Brevo REST API Documentation](https://developers.brevo.com/reference/getting-started-1) — Complete API reference including contacts, lists, and campaigns
- [Brevo Create Contact Endpoint](https://developers.brevo.com/reference/createcontact) — The specific endpoint used in this integration
- [Brevo Double Opt-In Guide](https://help.brevo.com/hc/en-us/articles/209465165) — How to configure DOI in Brevo's dashboard
- [Brevo Free Tier Limits](https://www.brevo.com/pricing/) — 300 emails/day, unlimited contacts, 60 API calls/minute
- [CAN-SPAM Act Compliance Guide (FTC)](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) — Legal requirements for commercial email in the US
- [WCAG 2.1 Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/) — Accessible form patterns for labels, groups, and errors
