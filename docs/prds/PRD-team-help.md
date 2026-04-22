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

> **Current Website Context:** The existing uilc.org site uses **Donorbox** (iframe embed) for donations and **Mailchimp** for newsletters (archive link only — no signup form exists on the current site). **UILC has moved to Bonterra/Network for Good for both donations and newsletter.** The new site links out to Network for Good's hosted donation page and embeds Bonterra's newsletter signup form via iframe. No custom API integrations, webhooks, or API keys are needed — both are handled entirely by the third-party platforms.

---

## PRD: Bonterra — Donations & Newsletter

**Team:** Help
**Effort Rating:** ⭐⭐ 2 (reduced — embed approach eliminated most custom work)
**Status:** In Progress
**Author:**
**Last Updated:** 2026-04-15

---

### Implementation Status & Decisions (2026-04-19)

> This section documents what was actually built, decisions that changed the original spec, and remaining work.

#### Decisions Made

1. **Newsletter uses Bonterra's native embed, not a custom API integration.** UILC provided an embed code from Network for Good (Bonterra): `https://uilc.dm.networkforgood.com/forms/296952?iframe=1`. This eliminated the need for Brevo, custom API routes, webhook handlers, and all newsletter-related env vars. The original Brevo integration code was removed.

2. **No API keys needed for newsletter.** The embed handles form rendering, validation, and subscriber management entirely within Bonterra's iframe.

3. **Donations use a link-out to Network for Good's hosted donation page, not an embedded widget.** UILC provided their donation page URL: `https://uilc.networkforgood.com/projects/264990-utah-independent-living-center`. The `/donate` page will feature a prominent "Donate" button that opens this URL in a new tab. This is standard practice for nonprofit donation flows — the donor completes the transaction on Network for Good's secure, hosted page. The original Bonterra Embedded Giving widget approach (form ID, embed script, etc.) has been **eliminated**. The `DonationWidget.tsx` component is no longer needed and should be removed.

4. **Donation and newsletter are separate flows.** The donation page (Network for Good) and the newsletter signup (Bonterra embed) are independent forms. There is no automatic "donate and subscribe" pipeline from the website side. If UILC wants donors auto-enrolled in the newsletter, that is a Bonterra/Network for Good backend configuration — not a website integration.

5. **Webhook and CRM tagging are fully descoped.** No webhook handler, no API keys, no CRM tagging from the website. Staff manage donor lists and newsletter subscribers directly in Bonterra's dashboard.

#### Completed Work

| Item | File(s) | Status |
|------|---------|--------|
| Newsletter signup page | `app/get-involved/newsletter/page.tsx` | **Complete** |
| Newsletter form embed | `components/support/NewsletterForm.tsx` | **Complete** |
| Newsletter redirect from old URL | `app/about/newsletter/page.tsx` → redirects to `/get-involved/newsletter` | **Complete** |
| Brevo integration removed | `lib/brevo.ts`, `lib/newsletter-types.ts`, `app/api/newsletter/` | **Removed** |

#### Remaining Work

- [ ] **Update `/donate` page with link-out button** — add a prominent "Donate" button linking to `https://uilc.networkforgood.com/projects/264990-utah-independent-living-center` (opens in new tab). Include donation page statement copy from UILC (pending from Heather).
- [ ] **Remove `DonationWidget.tsx`** — `components/support/DonationWidget.tsx` is no longer needed since we are linking out instead of embedding.
- [ ] **Test newsletter signup** — verify form on `/get-involved/newsletter` submits to Bonterra successfully
- [ ] **Add donation page content** — Heather (UILC) to provide a donation statement/copy for the page (pending)

#### Environment Variables

| Variable | Needed? | Status |
|----------|---------|--------|
| `NEXT_PUBLIC_BONTERRA_FORM_ID` | **No — removed** | Link-out approach eliminates this |
| `BREVO_API_KEY` | No — removed | **N/A** |
| `BREVO_NEWSLETTER_LIST_ID` | No — removed | **N/A** |
| `BONTERRA_WEBHOOK_SECRET` | No — removed | **N/A** |
| `BONTERRA_API_KEY` | No — removed | **N/A** |

---

---

### 1. Overview

Bonterra (formerly EveryAction / Network for Good) is a nonprofit CRM and fundraising platform. UILC has **migrated from Donorbox to Network for Good (Bonterra)** for donation processing.

**Donations:** The new site links out to UILC's Network for Good hosted donation page (`https://uilc.networkforgood.com/projects/264990-utah-independent-living-center`). Visitors click a "Donate" button, complete the donation on Network for Good's secure page, and return. No embed widget, no API keys, no webhooks needed on our end.

**Newsletter:** The new site embeds Bonterra's newsletter signup form via iframe (`https://uilc.dm.networkforgood.com/forms/296952?iframe=1`). This is a net-new feature — the current uilc.org has no newsletter signup form. The embed handles all form rendering, validation, and subscriber management.

Both flows are fully managed by Bonterra/Network for Good. The website's role is simply to link to the donation page and embed the newsletter form — no server-side integration code is needed.

---

### 2. Goals & Non-Goals

**Goals:**
- Provide a clear, prominent "Donate" button on the `/donate` page that links out to UILC's Network for Good donation page
- Provide context and a donation statement on the `/donate` page to encourage giving
- Embed Bonterra's newsletter signup form on the newsletter page so visitors can subscribe without leaving the site
- Provide a `<noscript>` fallback with the UILC phone number for users who cannot use the embedded form

**Non-Goals:**
- Embedding a donation form on the site — donations are handled entirely on Network for Good's hosted page
- Building webhook handlers, API integrations, or CRM tagging — staff manage this in Bonterra's dashboard
- Processing or handling any payment data — all payment processing happens on Network for Good
- Building an email template editor or email sending interface — UILC creates campaigns in Bonterra's dashboard
- Managing unsubscribes on the website — Bonterra handles unsubscribe links in emails automatically
- Automatically enrolling donors in the newsletter — this is a Bonterra backend configuration, not a website feature

---

### 3. User Stories

> As a **community supporter**, I want to find a clear way to donate on the UILC website so that I can contribute without searching for a donation link.

> As a **community member**, I want to sign up for the UILC newsletter so that I receive updates about services, events, and resources in my area.

> As a **UILC communications coordinator**, I want newsletter subscribers to be added to our Bonterra CRM so that all contacts are in one system for outreach and reporting.

---

### 4. Technical Architecture

#### System Diagram (Data Flow)

**Donation Flow (Link-Out):**
1. Visitor navigates to `/donate`.
2. The page displays a donation statement and a prominent "Donate" button.
3. Clicking the button opens `https://uilc.networkforgood.com/projects/264990-utah-independent-living-center` in a new tab.
4. The donor completes the donation entirely on Network for Good's hosted page. No data flows back to the UILC website.

**Newsletter Signup Flow (Iframe Embed):**
1. Visitor navigates to the newsletter page.
2. The page renders Bonterra's newsletter signup form in an iframe (`https://uilc.dm.networkforgood.com/forms/296952?iframe=1`).
3. The visitor enters their name and email directly in the Bonterra iframe.
4. Bonterra handles form validation, submission, and subscriber management internally.

#### Data Flow Table

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Loads donate page | Browser → Next.js | Page request |
| 2 | Visitor | Clicks "Donate" button | Browser | Opens Network for Good URL in new tab |
| 3 | Donor | Completes donation | Browser → Network for Good | Payment data (never touches UILC) |
| 4 | Visitor | Loads newsletter page | Browser → Next.js | Page request |
| 5 | Visitor | Fills out newsletter form | Browser (iframe) → Bonterra | Name, email (handled by Bonterra) |

#### Environment Variables

**None required.** Both the donation URL and newsletter embed URL are hardcoded (they are public URLs, not secrets). No API keys, webhook secrets, or form IDs are needed.

#### Security Considerations

> ⚠️ **Security note (PCI-DSS):** The UILC website **never** handles, transmits, or stores credit card data. All payment processing happens on Network for Good's hosted page. The website only links to it. This keeps UILC entirely outside PCI-DSS scope.

> ⚠️ **Security note:** The newsletter iframe loads from `uilc.dm.networkforgood.com`. Ensure Content-Security-Policy headers allow this origin in `frame-src`.

> ⚠️ **Security note:** The donation link opens in a new tab (`target="_blank"`). Include `rel="noopener noreferrer"` on the link to prevent reverse tabnapping.

---

### 5. API Reference Summary

**No APIs are used in this integration.** Both the donation and newsletter flows are handled entirely by third-party hosted pages/forms.

- **Donation page (Network for Good):** `https://uilc.networkforgood.com/projects/264990-utah-independent-living-center` — linked to, not embedded
- **Newsletter signup form (Bonterra):** `https://uilc.dm.networkforgood.com/forms/296952?iframe=1` — embedded via iframe

---

### 6. Implementation Guide

> **Approach note:** This integration is minimal — no API routes, no server-side code, no environment variables. The work is purely frontend: updating the donate page with a link-out button and ensuring the newsletter embed is working.

---

#### Phase 1: Donate Page — Link-Out Button (Day 1)

**Goal:** Update the `/donate` page with a prominent link to Network for Good's hosted donation page.

**What to do:**
1. **Read the existing `/donate` page** — open `app/donate/page.tsx` and understand its current layout.
2. **Remove `DonationWidget.tsx`** — delete `components/support/DonationWidget.tsx` and any imports of it. This component was built for the embed approach which is no longer used.
3. **Add a "Donate" button/link** that opens `https://uilc.networkforgood.com/projects/264990-utah-independent-living-center` in a new tab. Use `target="_blank"` and `rel="noopener noreferrer"`. Style it prominently using the existing `Button` shared component.
4. **Add donation context copy** — include a brief statement about what donations support (pending from UILC — use placeholder text for now). The Network for Good page itself has preset amounts ($10, $25, $50, $75, $100 + custom), recurring donation options, and honor/memorial giving.
5. **Add a `<noscript>` fallback** with the UILC office phone number `(801) 466-5900` as an alternative way to donate.
6. **Accessibility:** Ensure the link has clear, descriptive text (e.g., "Donate to UILC via Network for Good — opens in a new tab"). Add `aria-label` if the visible text is just "Donate".

---

#### Phase 2: Newsletter Embed Verification (Day 1)

**Goal:** Verify the existing newsletter signup embed is working correctly.

**What to do:**
1. **Test the newsletter page** at `/get-involved/newsletter` — verify the Bonterra iframe loads and the form is functional.
2. **Verify the iframe URL** matches: `https://uilc.dm.networkforgood.com/forms/296952?iframe=1`
3. **Test on mobile** — verify the iframe is responsive and usable on smaller viewports.
4. **Check Content-Security-Policy** — ensure `frame-src` allows `uilc.dm.networkforgood.com`.

---

#### Phase 3: Testing (Day 2)

**Goal:** Verify the donation link and newsletter embed work correctly.

**What to test:**

**E2E tests:**
- Navigate to `/donate`, verify the "Donate" button is visible and links to the correct Network for Good URL.
- Verify the link opens in a new tab (`target="_blank"`) and has `rel="noopener noreferrer"`.
- Navigate to `/get-involved/newsletter`, verify the Bonterra iframe loads.
- Verify the `<noscript>` fallback message appears when JavaScript is disabled (if testable).

---

### 📋 Coordinator Setup (Lauren) — COMPLETE

> No coordinator setup is needed for this integration. Both the donation URL and newsletter embed URL are public and hardcoded. No API keys, environment variables, or third-party account configuration is required.

- [x] **Donation URL obtained from UILC:** `https://uilc.networkforgood.com/projects/264990-utah-independent-living-center`
- [x] **Newsletter embed code obtained from UILC:** `https://uilc.dm.networkforgood.com/forms/296952?iframe=1`
- [ ] **Donation page statement copy from UILC** — pending from Heather (content, not a blocker for development)

---

### 7. Testing Requirements

#### E2E Tests

- **Donate page renders correctly:** Navigate to `/donate`, verify the "Donate" button is present with the correct href to the Network for Good URL.
- **Donate link attributes:** Verify the link has `target="_blank"` and `rel="noopener noreferrer"`.
- **Newsletter page loads iframe:** Navigate to `/get-involved/newsletter`, verify the Bonterra iframe loads with the correct `src` URL.
- **Mobile responsiveness:** Verify both pages are usable on mobile viewports.

> **Note:** No unit or integration tests are needed — there are no API routes, no server-side logic, and no custom form handling in this integration.

---

### 8. Accessibility & Compliance Notes

- **Donation link:** The "Donate" button/link must have clear, descriptive text. If the visible label is just "Donate", add an `aria-label` that indicates it opens in a new tab (e.g., "Donate to UILC — opens in a new tab").
- **Noscript fallback:** Provide a `<noscript>` block with the UILC office phone number `(801) 466-5900` as an alternative way to donate.
- **Newsletter iframe:** The iframe must have a descriptive `title` attribute (e.g., "Newsletter signup form") for screen readers. Verify Tab reaches the iframe and Escape doesn't trap focus.
- **Color contrast:** Any text on the donate or newsletter pages must meet WCAG 2.1 AA 4.5:1 contrast ratio. The project's design tokens are pre-verified.
- **PCI-DSS compliance:** The UILC website never handles, transmits, or stores cardholder data. All payment processing happens on Network for Good's external page. No PII passes through the UILC website for donations.

---

### 9. Definition of Done (DoD)

- [ ] `/donate` page displays a prominent "Donate" button linking to the Network for Good donation page
- [ ] Donation link opens in a new tab with `rel="noopener noreferrer"`
- [ ] `<noscript>` fallback with phone number displayed on donate page
- [ ] `DonationWidget.tsx` component removed (no longer needed)
- [ ] Newsletter iframe loads correctly on `/get-involved/newsletter`
- [ ] At least one E2E test covering the donate page link
- [ ] At least one E2E test covering the newsletter page iframe
- [ ] Accessible: donate page and newsletter page pass axe-core scan with zero critical violations
- [ ] Code reviewed by at least one other team member
- [ ] No unused Bonterra/Brevo environment variables remain in `.env.example`

---

### 10. Resources & Further Reading

- [UILC Donation Page (Network for Good)](https://uilc.networkforgood.com/projects/264990-utah-independent-living-center) — The hosted donation page that the site links to
- [Bonterra Newsletter Embed](https://uilc.dm.networkforgood.com/forms/296952?iframe=1) — The iframe embed URL for the newsletter signup form
- [WCAG 2.1 AA Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/) — Accessibility requirements for page content
