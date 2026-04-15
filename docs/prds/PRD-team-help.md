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

> **Current Website Context:** The existing uilc.org site uses **Donorbox** (iframe embed) for donations and **Mailchimp** for newsletters (archive link only — no signup form exists on the current site). **UILC is switching to Bonterra for both donation processing and newsletter/email management on the new site.** Bonterra's Fundraising & Engagement platform (formerly EveryAction) includes built-in email marketing tools, eliminating the need for a separate newsletter service.

---

## PRD: Bonterra — Donations & Newsletter

**Team:** Help
**Effort Rating:** ⭐⭐ 2 (reduced — embed approach eliminated most custom work)
**Status:** In Progress
**Author:**
**Last Updated:** 2026-04-15

---

### Implementation Status & Decisions (2026-04-15)

> This section documents what was actually built, decisions that changed the original spec, and remaining work.

#### Decisions Made

1. **Newsletter uses Bonterra's native embed, not a custom API integration.** UILC provided an embed code from Network for Good (Bonterra): `https://uilc.dm.networkforgood.com/forms/296952?iframe=1`. This eliminated the need for Brevo, custom API routes, webhook handlers, and all newsletter-related env vars. The original Brevo integration code was removed.

2. **No API keys needed for newsletter.** The embed handles form rendering, validation, and subscriber management entirely within Bonterra's iframe.

3. **Donation widget component exists but is not yet wired in.** `components/support/DonationWidget.tsx` is built and ready — it needs a Bonterra form ID from UILC staff and needs to be added to the `/donate` page.

4. **Webhook and CRM tagging are descoped for now.** The webhook handler (`POST /api/webhooks/bonterra`) and automatic donor CRM tagging described in the original spec have not been built. Staff can manage donor lists directly in Bonterra's dashboard. This can be revisited as a stretch goal.

#### Completed Work

| Item | File(s) | Status |
|------|---------|--------|
| Newsletter signup page | `app/get-involved/newsletter/page.tsx` | **Complete** |
| Newsletter form embed | `components/support/NewsletterForm.tsx` | **Complete** |
| Newsletter redirect from old URL | `app/about/newsletter/page.tsx` → redirects to `/get-involved/newsletter` | **Complete** |
| Donation widget component | `components/support/DonationWidget.tsx` | **Built, not wired in** |
| Brevo integration removed | `lib/brevo.ts`, `lib/newsletter-types.ts`, `app/api/newsletter/` | **Removed** |

#### Remaining Work

- [ ] **Get Bonterra donation form ID from UILC staff** — needed for `NEXT_PUBLIC_BONTERRA_FORM_ID`
- [ ] **Wire DonationWidget into `/donate` page** — replace the placeholder with the widget, pass the form ID
- [ ] **Test donation widget end-to-end** — verify the Bonterra iframe loads, accepts a test donation, and shows confirmation
- [ ] **Test newsletter signup** — verify form on `/get-involved/newsletter` submits to Bonterra successfully
- [ ] **Decide on webhook handler (stretch goal)** — if UILC wants automatic donor tagging, build `POST /api/webhooks/bonterra`

#### Environment Variables

| Variable | Needed? | Status |
|----------|---------|--------|
| `NEXT_PUBLIC_BONTERRA_FORM_ID` | Yes (donation widget only) | **Not yet provided by UILC** |
| `BREVO_API_KEY` | No — removed | **N/A** |
| `BREVO_NEWSLETTER_LIST_ID` | No — removed | **N/A** |
| `BONTERRA_WEBHOOK_SECRET` | Only if webhook is built (stretch) | **Not needed now** |
| `BONTERRA_API_KEY` | Only if webhook is built (stretch) | **Not needed now** |

---

> **Original spec preserved below for reference.** Some sections no longer apply due to the decisions above.

---

### 1. Overview

Bonterra (formerly EveryAction / Network for Good) is a nonprofit CRM and fundraising platform. UILC is **migrating from Donorbox to Bonterra** for donation processing on the new website. The current uilc.org uses a Donorbox iframe embed — the new site will replace this with Bonterra's Embedded Giving widget.

Bonterra's Fundraising & Engagement platform also includes **built-in email marketing and newsletter tools**, replacing the need for a separate service like Mailchimp or Brevo. Donors processed through Bonterra are automatically added to the CRM as contacts and can be enrolled in email lists directly within Bonterra. The new site will also add a **newsletter signup form** — a net-new feature that the current uilc.org lacks entirely — which submits subscribers to Bonterra's contact/supporter API.

This creates a unified giving-to-engagement pipeline: donate on the website or sign up for the newsletter, and the contact lands in the same CRM for email outreach, event invitations, and fundraising campaigns.

---

### 2. Goals & Non-Goals

**Goals:**
- Embed Bonterra's donation widget on the existing `/donate` page so visitors can give without leaving the UILC website
- Process donations securely through Bonterra's payment infrastructure (UILC never handles raw credit card data)
- Listen for Bonterra webhook events when a donation is completed, and tag/enroll the donor in Bonterra's email lists via the CRM
- Provide a newsletter signup form that adds subscribers to Bonterra's contact/supporter database via their API
- Provide visual confirmation to donors after a successful gift
- Track donation activity server-side for auditing (log donation events, not payment details)

**Non-Goals:**
- Building a custom payment form — Bonterra's embedded widget handles PCI-DSS compliance
- Replacing Bonterra's donor management features — the CRM remains Bonterra
- Syncing donation amounts or financial data elsewhere — financial data stays in Bonterra
- Recurring donation management on the website — handled entirely within Bonterra
- Building an email template editor or email sending interface — UILC creates campaigns in Bonterra's dashboard
- Managing unsubscribes on the website — Bonterra handles unsubscribe links in emails automatically

---

### 3. User Stories

> As a **community supporter**, I want to donate to UILC directly on their website so that I don't have to navigate to a separate platform or mail a check.

> As a **community member**, I want to sign up for the UILC newsletter so that I receive updates about services, events, and resources in my area.

> As a **UILC fundraising coordinator**, I want every new donor to automatically be added to our email lists so that we can maintain engagement without manually adding email addresses.

> As a **UILC communications coordinator**, I want newsletter subscribers to be added to our Bonterra CRM so that all contacts are in one system for outreach and reporting.

> As a **UILC executive director**, I want donation processing to be PCI-compliant without our team having to manage credit card data so that we meet legal requirements without additional security burden.

> As a **developer maintaining this integration**, I want webhook events from Bonterra to be validated with a signature check so that fake webhook calls cannot create arbitrary contacts in the CRM.

---

### 4. Technical Architecture

#### System Diagram (Data Flow)

**Donation Flow:**
1. Visitor navigates to `/donate`.
2. The page loads Bonterra's Embedded Giving JavaScript snippet, which renders a secure donation form (iframe/widget).
3. The donor enters payment information directly into Bonterra's widget. Credit card data never touches the UILC server.
4. Bonterra processes the payment and displays a confirmation within the widget.
5. Bonterra fires a webhook (`donation.completed`) to the UILC webhook endpoint.

**Webhook → CRM Tagging Flow:**
6. The webhook endpoint `POST /api/webhooks/bonterra` receives the event.
7. The endpoint validates the webhook signature to confirm it's from Bonterra.
8. The endpoint extracts the donor's email and name from the webhook payload.
9. The endpoint calls Bonterra's contact/supporter API to tag the donor (e.g., add to a "donors" email list or apply a "donated" tag within Bonterra's CRM).
10. The endpoint returns a 200 to acknowledge receipt.

**Newsletter Signup Flow:**
11. Visitor fills out the newsletter signup form on the website.
12. Browser sends `POST /api/newsletter/subscribe` with the form data.
13. The API route validates the email, sanitizes inputs, and checks the honeypot field.
14. The API route calls Bonterra's contact/supporter API to add the subscriber to the newsletter list/segment.
15. The API route returns success to the browser. The form displays a confirmation message.
16. If double opt-in is configured in Bonterra, the subscriber receives a confirmation email.

#### Data Flow Table

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Loads donate page | Browser → Next.js | Page request |
| 2 | Browser | Loads Bonterra widget | Browser → Bonterra CDN | Widget JS bundle |
| 3 | Donor | Enters payment info | Browser → Bonterra (iframe) | Card number, amount (never reaches UILC) |
| 4 | Bonterra | Processes payment | Bonterra internal | Payment data |
| 5 | Bonterra | Fires webhook | Bonterra → UILC API Route | Webhook payload (donor email, name, donation ID) |
| 6 | UILC API | Validates webhook | Next.js Server | Signature check |
| 7 | UILC API | Tags donor in CRM | API Route → Bonterra API | Contact tag / list enrollment |
| 8 | UILC API | Acknowledges webhook | API Route → Bonterra | HTTP 200 |
| 9 | Visitor | Submits newsletter form | Browser → API Route | Email, name |
| 10 | UILC API | Adds subscriber to Bonterra | API Route → Bonterra API | Contact payload |

#### Client-Side vs. Server-Side Responsibilities

| Responsibility | Side | Rationale |
|----------------|------|-----------|
| Rendering the donation widget | **Client** | Bonterra's JS snippet runs in the browser |
| Payment data handling | **Bonterra (iframe)** | PCI-DSS: card data never touches UILC |
| Webhook reception & validation | **Server only** | Webhook secrets must stay server-side |
| Bonterra CRM contact tagging (webhook) | **Server only** | Bonterra API key must stay server-side |
| Newsletter form rendering and UX feedback | **Client** | Interactive form state |
| Newsletter subscribe API call to Bonterra | **Server only** | API key must never reach the browser |
| Donation confirmation display | **Client** (via Bonterra widget) | Widget handles its own UI states |
| Double opt-in email | **Bonterra** | Handled by Bonterra's built-in DOI flow |
| Unsubscribe handling | **Bonterra** | Unsubscribe links in emails, managed by Bonterra |

#### Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_BONTERRA_FORM_ID` | The ID of the embedded giving form in Bonterra (used in the widget embed code; `NEXT_PUBLIC_` prefix because it's needed client-side — this is not a secret) |
| `BONTERRA_WEBHOOK_SECRET` | Shared secret for validating webhook signatures from Bonterra |
| `BONTERRA_API_KEY` | API key for Bonterra's contact/supporter REST API (used by webhook handler and newsletter subscribe route) |
| `BONTERRA_NEWSLETTER_LIST_ID` | The Bonterra list or segment ID where newsletter subscribers should be added |
| `BONTERRA_DONOR_LIST_ID` | The Bonterra list or segment ID where donors should be tagged/enrolled via webhook |

`.env.example` lines:

```
# Bonterra — Donations & Newsletter
NEXT_PUBLIC_BONTERRA_FORM_ID=           # Embedded Giving form ID (public, not secret)
BONTERRA_WEBHOOK_SECRET=                # Webhook HMAC signature secret
BONTERRA_API_KEY=                       # API key for contact/supporter management
BONTERRA_NEWSLETTER_LIST_ID=            # List/segment ID for newsletter subscribers
BONTERRA_DONOR_LIST_ID=                 # List/segment ID for donor tagging
```

> ⚠️ **Verify with client:** Bonterra's Embedded Giving API access and webhook configuration must be set up in UILC's Bonterra admin panel. Request the form ID, webhook secret, and confirm which webhook events are available.

#### Security Considerations

> ⚠️ **Security note (PCI-DSS):** The UILC website **never** handles, transmits, or stores credit card data. All payment processing happens within Bonterra's embedded widget (an iframe). This keeps UILC outside PCI-DSS scope. Do not attempt to read payment data from the widget DOM or intercept form submissions.

> ⚠️ **Security note (OWASP A02 — Cryptographic Failures):** Webhook payloads must be validated using HMAC signature verification. Without this, an attacker could POST fake webhook events to create arbitrary contacts or trigger false donation confirmations.

> ⚠️ **Security note (OWASP A08 — Software and Data Integrity Failures):** The Bonterra embed script must be loaded from Bonterra's official CDN. Use Subresource Integrity (SRI) hashes if available, and restrict script sources via Content-Security-Policy headers.

> ⚠️ **Security note (OWASP A03 — Injection):** Validate email format server-side with a regex. Sanitize name fields by stripping HTML tags. Never pass raw user input to the Bonterra API.

> ⚠️ **Security note:** Implement rate limiting on the newsletter subscribe endpoint. Without it, an attacker could use the form to create thousands of contacts in Bonterra, potentially causing issues with the account.

> ⚠️ **Security note (OWASP A04 — Insecure Design):** Double opt-in (DOI) is critical for the newsletter. Without it, anyone can subscribe someone else's email address, which is a form of email harassment and violates CAN-SPAM. Configure DOI in Bonterra's email settings.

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
  "timestamp": "2026-04-06T15:00:00Z",
  "signature": "sha256=abc123...",
  "data": {
    "donation_id": "don_20260406_001",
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

**Bonterra Contact/Supporter API** (used by webhook handler and newsletter subscribe route)

- **Documentation:** Request from Bonterra account manager (EveryAction/VAN API documentation)
- **Authentication:** API key in request header (confirm exact header name with Bonterra docs)
- **Rate Limits:** Varies by tier — confirm with account manager

**Estimated Request — Add/Update Contact in Bonterra:**

```http
POST https://api.bonterra.com/v1/contacts
Authorization: Bearer BONTERRA_API_KEY_HERE
Content-Type: application/json

{
  "email": "subscriber@example.com",
  "first_name": "Maria",
  "last_name": "Garcia",
  "source": "website-newsletter",
  "list_ids": ["LIST_ID_HERE"],
  "tags": ["newsletter-subscriber"]
}
```

**Estimated Response — Success:**

```json
{
  "id": "con_98765",
  "email": "subscriber@example.com",
  "created": true
}
```

**Estimated Request — Tag Donor via Webhook Handler:**

```http
POST https://api.bonterra.com/v1/contacts
Authorization: Bearer BONTERRA_API_KEY_HERE
Content-Type: application/json

{
  "email": "supporter@example.com",
  "first_name": "Alex",
  "last_name": "Johnson",
  "source": "donation",
  "list_ids": ["DONOR_LIST_ID_HERE"],
  "tags": ["donor"]
}
```

> ⚠️ **Important:** The exact Bonterra API endpoints, request format, and authentication method will depend on which Bonterra product UILC is on (EveryAction, Network for Good, etc.). The examples above are estimates. Adapt once you have access to the actual developer documentation.

---

### 6. Implementation Guide

> **Approach note:** This guide tells you WHAT to build and WHERE to look, not HOW to write every line. You are expected to read the referenced documentation, explore existing patterns in the codebase, and write your own implementation.

---

#### Phase 1: Bonterra Donation Widget Embed (Days 1–2)

**Goal:** Embed Bonterra's donation widget on the existing `/donate` page.

**What to build:**
- A client component (e.g., `components/support/DonationWidget.tsx`) that dynamically loads Bonterra's embed script and renders the widget container.
- Update the existing `/donate` page (`app/donate/page.tsx`) to include your widget component.

**Guidance:**
1. **Start by reading the existing `/donate` page** — open `app/donate/page.tsx` and understand its current layout and structure before modifying anything.
2. **Create a client component** (`'use client'` directive) that uses `useEffect` and `useRef` to dynamically create a `<script>` element pointing to Bonterra's embed CDN URL. The script should load `async`. Guard against double-loading in React Strict Mode (dev mode calls `useEffect` twice).
3. **The widget container div** needs `data-form-id` set to the form ID from the environment variable. See the estimated embed HTML in the API Reference Summary above.
4. **Environment variable:** Use `NEXT_PUBLIC_BONTERRA_FORM_ID` — the `NEXT_PUBLIC_` prefix is required because this value must be available in the client-side bundle. This is safe; the form ID is a public identifier, not a secret.
5. **Fallback:** If the form ID env var is missing, display a message with the UILC office phone number `(801) 466-5900` as an alternative way to donate. Also include a `<noscript>` block for users without JavaScript.
6. **Accessibility:** Add `role="region"` and `aria-label="Donation form"` to the widget container.

**Reference:**
- Read Bonterra's Embedded Giving documentation (request from account manager)
- Look at how the existing page components in `app/` are structured
- React `useEffect` cleanup pattern for script removal on unmount

---

#### Phase 2: Webhook Listener for Donation Events (Days 2–3)

**Goal:** Create a webhook endpoint that receives Bonterra donation events and tags/enrolls donors in Bonterra's email lists.

**What to build:**
- A webhook validation utility (e.g., `lib/webhook-validation.ts`) that performs HMAC-SHA256 signature verification.
- A Bonterra API client utility (e.g., `lib/bonterra.ts`) that wraps calls to Bonterra's contact/supporter API.
- An API route at `app/api/webhooks/bonterra/route.ts` that handles incoming `POST` requests.

**Guidance:**
1. **Webhook signature validation:** Bonterra will send a signature header (likely `x-bonterra-signature` — confirm with docs) in the format `sha256=<hex digest>`. You need to:
   - Read the raw request body as a string (not parsed JSON) for signature computation.
   - Compute an HMAC-SHA256 digest using the raw body and the `BONTERRA_WEBHOOK_SECRET`.
   - Compare the computed digest with the received signature using a **timing-safe comparison** to prevent timing attacks.
   - See: [Node.js `crypto.createHmac`](https://nodejs.org/api/crypto.html#cryptocreatehmacsalgorithm-key-options) and `crypto.timingSafeEqual`.
2. **Route handler structure:** Export an `async function POST(request: NextRequest)` from the route file. See: [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers).
3. **Event processing:** Only process `donation.completed` events. Acknowledge all other event types with a `200` without processing them.
4. **CRM tagging:** After validating the webhook, extract the donor's email/name and call Bonterra's contact/supporter API to tag the donor or add them to the donor email list. Since Bonterra is the CRM AND the email platform, this is an internal Bonterra API call — you're telling Bonterra to add a tag or list enrollment to a contact that already exists from the donation.
5. **Error handling:** If the Bonterra API call to tag the donor fails, log the error but still return `200` to acknowledge the webhook. You don't want Bonterra retrying webhooks due to a tagging failure.
6. **Logging:** Log the donation ID and sync status. Do NOT log PII (donor name, email) — only the donation ID.

**Reference:**
- [Next.js Route Handlers docs](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Node.js crypto module](https://nodejs.org/api/crypto.html)
- Bonterra developer documentation (request access through account manager)

> ⚠️ **Security note:** Webhook endpoints must be publicly accessible (no auth middleware). The signature validation replaces traditional authentication. Never skip signature validation, even in development — use a test secret instead.

---

#### Phase 3: Newsletter Signup Form (Days 3–4)

**Goal:** Build a newsletter signup form that adds subscribers to Bonterra's contact database.

**What to build:**
- An API route at `app/api/newsletter/subscribe/route.ts` that validates input and calls Bonterra's contact/supporter API.
- A client form component (e.g., `components/support/NewsletterForm.tsx`) that collects email, optional name, and optional interest areas.
- A page to host the form (or integrate it into an existing Support page).

**Guidance:**
1. **API route:** The `POST` handler should:
   - Parse the JSON body (email, optional firstName/lastName, optional interests).
   - Validate the email format server-side with a regex. Don't rely solely on client-side validation.
   - Sanitize name fields by stripping HTML tags.
   - Check for a honeypot field (a hidden form field that bots fill but humans don't). If the honeypot has a value, return a `200` with a fake success message (don't reveal to the bot that it was caught).
   - Call Bonterra's contact/supporter API to create or update the contact with the newsletter list/segment ID from `BONTERRA_NEWSLETTER_LIST_ID`.
   - Return a JSON response indicating success or failure with a user-friendly message.
2. **Form component:** Use existing shared components from `components/shared/` — look for `Input`, `Button`, and `Alert` components. Build the form as a `'use client'` component with `useState` for form state and submission status. Use `fetch` to call your API route. Show a success message (use the `Alert` component) on success, and clear the form. Show an error message on failure.
3. **Interest areas (optional):** You can include checkboxes for interest areas like "Events & Workshops", "Services & Programs", "Advocacy & Policy", etc. These can be passed as tags or attributes to Bonterra's API so UILC can segment their email lists.
4. **Rate limiting:** Implement basic rate limiting on the subscribe endpoint. A simple approach is an in-memory counter per IP with a short window (e.g., 5 requests per minute). For production, consider a more robust solution.
5. **Double opt-in:** This is configured in Bonterra's dashboard, not in code. Your API route just adds the contact — Bonterra handles sending the confirmation email if DOI is enabled.

**Reference:**
- Look at `components/shared/` for existing `Input`, `Button`, `Alert`, and other form components — reuse these
- [Next.js Route Handlers docs](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [CAN-SPAM Act Compliance Guide (FTC)](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)

---

#### Phase 4: Testing (Day 4)

**Goal:** Verify all integration points work correctly.

**Guidance:**
1. **Local webhook testing:** Write a small script (e.g., `scripts/test-webhook.ts`) that sends a simulated Bonterra webhook payload to your local dev server. The script should compute a valid HMAC signature using a test secret and send it in the appropriate header. Run with `npx tsx scripts/test-webhook.ts`.
2. **Unit tests, integration tests, and E2E tests:** See the Testing Requirements section below for what to cover.
3. **Manual testing:** Load the `/donate` page and verify the widget container renders (you may not be able to test the actual Bonterra iframe without their staging environment). Test the newsletter form end-to-end with the Bonterra API (or mock it if you don't have API access yet).

**Reference:**
- Check the project's existing test setup (look for `jest.config.*` or `vitest.config.*` in the project root)
- [Next.js Testing docs](https://nextjs.org/docs/app/building-your-application/testing)

---

### 📋 Coordinator Setup (Lauren)

> **This section lists setup tasks that must be completed outside the codebase.** These require admin access to UILC's Bonterra account and the project's deployment environment. Complete these before or early in the sprint so the team isn't blocked.

- [ ] **Confirm Bonterra product tier:** Verify that UILC is on the **Fundraising & Engagement** (formerly EveryAction) tier, which includes built-in email marketing tools. If they are on a lower tier (e.g., Network for Good basic), email tools may not be available and an alternative newsletter approach would be needed.
- [ ] **Get Bonterra Embedded Giving form ID:** Log into UILC's Bonterra admin panel → Fundraising → Embedded Giving → copy the form ID for the donation widget.
- [ ] **Get webhook secret from Bonterra:** In the Bonterra admin panel, configure a webhook endpoint pointing to the deployed site's `/api/webhooks/bonterra` URL. Copy the webhook signing secret.
- [ ] **Request access to Bonterra's developer documentation:** Bonterra's API docs are not fully public. Contact UILC's Bonterra account manager to request developer portal access for the team. The team needs docs for: Embedded Giving, webhooks, and the contact/supporter API.
- [ ] **Confirm Bonterra embed script CDN URL:** Verify the exact URL for Bonterra's Embedded Giving JavaScript file (estimated as `https://embed.bonterra.com/giving.js` — may differ).
- [ ] **Get Bonterra API key:** Request an API key for Bonterra's contact/supporter management API. This is used by both the webhook handler (to tag donors) and the newsletter subscribe route (to add subscribers).
- [ ] **Get newsletter list/segment ID:** In Bonterra's email tools, identify or create the list/segment where new newsletter subscribers should be added. Copy the ID.
- [ ] **Get donor list/segment ID:** Identify or create the list/segment (or tag) in Bonterra for tagging donors who give through the website. Copy the ID.
- [ ] **Configure double opt-in:** In Bonterra's email settings, enable double opt-in for the newsletter list so subscribers confirm via email before receiving newsletters.
- [ ] **Add environment variables to deployment:** Add all five env vars (`NEXT_PUBLIC_BONTERRA_FORM_ID`, `BONTERRA_WEBHOOK_SECRET`, `BONTERRA_API_KEY`, `BONTERRA_NEWSLETTER_LIST_ID`, `BONTERRA_DONOR_LIST_ID`) to the deployment environment (Vercel, Railway, etc.). Provide test values for local development in the team's shared secrets channel.

---

### 7. Testing Requirements

#### Unit Tests

- **Webhook signature validation:** Test with a valid signature, an invalid signature, a malformed signature (missing `sha256=` prefix), an empty string, and a tampered payload (signature computed from different body). Verify timing-safe comparison is used.
- **Email validation in newsletter route:** Test with valid emails, invalid formats (no `@`, no domain, double `@`), empty strings, and strings with HTML injection attempts (`<script>` tags in name fields).
- **Bonterra API client:** Mock `fetch`. Test successful contact creation, duplicate contact handling (should update, not error), API failure responses (500, 429 rate limit), and missing API key.
- **Honeypot check:** Test that requests with a filled honeypot field return a fake success without calling the Bonterra API.

#### Integration Tests

- **`POST /api/webhooks/bonterra`:** Mock both the signature validation utility and the Bonterra API client. Test: valid `donation.completed` event tags donor successfully. Test: invalid signature returns 401. Test: non-donation events return 200 without processing. Test: Bonterra API failure still returns 200 (acknowledge webhook). Test: missing webhook secret returns 500.
- **`POST /api/newsletter/subscribe`:** Mock the Bonterra API client. Test: valid email and name returns success. Test: invalid email returns 400. Test: Bonterra API failure returns 502. Test: missing list ID env var returns 500.

#### E2E Tests

- **Donate page loads widget:** Navigate to `/donate`, verify the donation widget container renders with the correct `data-form-id` attribute. (Cannot test the actual Bonterra iframe in E2E without Bonterra's staging environment.)
- **Fallback message:** When `NEXT_PUBLIC_BONTERRA_FORM_ID` is empty, verify the phone number fallback message appears.
- **Newsletter signup happy path:** Navigate to the newsletter page, enter an email, submit, verify the success message displays.
- **Newsletter validation error:** Submit an empty or invalid email, verify the error message displays.

---

### 8. Accessibility & Compliance Notes

- **Donation widget (iframe):** Bonterra's embedded widget runs in an iframe. Ensure the widget container has `role="region"` and an `aria-label="Donation form"` so screen readers can identify the purpose of the embedded content.
- **Noscript fallback:** If JavaScript is disabled, the widget won't load. Provide a `<noscript>` block with the office phone number as an alternative way to donate.
- **Color contrast:** Any text added around the widget or form (headings, descriptions, tax-deductible notice) must meet WCAG 2.1 AA 4.5:1 contrast ratio. The project's design tokens are pre-verified.
- **Keyboard navigation:** The iframe must be focusable (Bonterra handles internal keyboard navigation within their widget). Verify Tab reaches the iframe and Escape doesn't trap focus. All newsletter form elements must be natively focusable and submittable via Enter.
- **Newsletter form fields:** Use the shared `Input` component, which handles `<label>` association and ARIA attributes for errors. Wrap interest checkboxes in a `<fieldset>` with a `<legend>`. Each checkbox needs an associated `<label>`.
- **Success/error messages:** Use the `Alert` component with appropriate `role="alert"` so screen readers announce state changes automatically.
- **PCI-DSS compliance:** All credit card processing is handled by Bonterra within their iframe. The UILC website never receives, transmits, or stores cardholder data. Document this in the project README for auditors.
- **PII in webhook data:** Donor names and emails pass through the webhook handler. This data is forwarded to Bonterra's API and not stored locally. Do not log PII — log only the donation ID and sync status.
- **Data minimization:** For the newsletter form, only collect what's needed — email is required, name and interests are optional. Do not collect phone numbers, addresses, or any other data for newsletter signup.
- **Privacy notice:** Include a brief privacy note ("Unsubscribe at any time") near the newsletter form. Bonterra handles CAN-SPAM compliance by including unsubscribe links in all emails.

---

### 9. Definition of Done (DoD)

- [ ] All environment variables documented in `.env.example`
- [ ] No API keys committed to source control (verified via `git log` + `.gitignore`)
- [ ] Unit test coverage ≥ 80% on webhook validation, Bonterra API client, and newsletter route validation logic
- [ ] Integration tests pass with mocked webhook payloads and Bonterra API responses
- [ ] At least one E2E test covering the donate page rendering
- [ ] At least one E2E test covering the newsletter signup happy path
- [ ] Accessible: donate page and newsletter form pass axe-core scan with zero critical violations
- [ ] Error states handled and user-facing messages are plain language
- [ ] Code reviewed by at least one other team member
- [ ] README updated with Bonterra integration setup steps (donation widget + webhook + newsletter)
- [ ] Webhook signature validation tested with both valid and invalid signatures
- [ ] Bonterra embed script URL confirmed with UILC account manager
- [ ] PCI-DSS surface area documented (we never handle card data)
- [ ] Fallback donation method (phone number) displayed when widget unavailable
- [ ] Newsletter form includes honeypot spam protection
- [ ] Double opt-in configured in Bonterra's dashboard (non-code task — coordinator)
- [ ] Duplicate email submissions handled gracefully (update, don't error)
- [ ] Privacy notice displayed near the newsletter form

---

### 10. Resources & Further Reading

- [Bonterra Website](https://www.bonterra.com/) — Platform overview; request developer API docs through account manager
- [Bonterra Fundraising & Engagement](https://www.bonterra.com/solutions/fundraising-and-engagement/) — Product page for the platform tier that includes email marketing
- [HMAC Webhook Validation (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/sign) — Background on HMAC signature verification
- [Node.js crypto.createHmac](https://nodejs.org/api/crypto.html#cryptocreatehmacsalgorithm-key-options) — Official Node.js docs for the HMAC function used in webhook validation
- [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) — How to create API routes for the webhook and newsletter endpoints
- [Next.js Testing](https://nextjs.org/docs/app/building-your-application/testing) — Testing setup for Next.js applications
- [PCI-DSS SAQ A Guide](https://www.pcisecuritystandards.org/document_library/) — Relevant PCI compliance questionnaire for merchants who fully outsource payment processing
- [CAN-SPAM Act Compliance Guide (FTC)](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) — Legal requirements for commercial email in the US
- [WCAG 2.1 Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/) — Accessible form patterns for labels, groups, and errors
