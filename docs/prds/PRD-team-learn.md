# Integration PRDs — Team Learn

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

> **Current Website Context:** The existing uilc.org displays events using **JEvents** (a Joomla calendar extension) on the homepage, with separate sections for Salt Lake and Tooele office calendars. The current site also links out to two **Google Calendars** that are already in use:
> - **Salt Lake Calendar ID:** `uilc@uilc.org`
> - **Tooele Calendar ID:** `c_fpbmd6q9n2rnnr0o1ujv8425to@group.calendar.google.com`
> - **Timezone:** `America/Denver`
>
> The new site will pull events directly from these existing Google Calendars instead of JEvents, making Google Calendar the single source of truth. No new calendars need to be created — the IDs are already known.

---

## PRD: Google Calendar — Events & Workshop Feed

**Team:** Learn
**Effort Rating:** ⭐ 1
**Status:** Complete
**Author:**
**Last Updated:** 2026-04-15

---

### Implementation Status & Decisions (2026-04-15)

> This section documents what was actually built, decisions that changed the original spec, and remaining work.

#### Decisions Made

1. **No Google API key needed.** Instead of using the Google Calendar REST API (which requires a Google Cloud project and API key), the calendar page uses **Google Calendar's native embed iframe**. The public calendar URLs work directly — no credentials, no env vars, no API quota concerns.

2. **Both calendars on one view with toggle.** The embed URL is built dynamically to include one or both calendar IDs. Users see three toggle buttons: "All Locations", "Salt Lake City", and "Tooele". Each calendar is color-coded (green = SLC, purple = Tooele) with a legend.

3. **iCal parser also available.** `lib/google-calendar.ts` contains a zero-dependency iCal feed parser that fetches from the public `.ics` URLs. This is NOT used by the calendar page (which uses the embed) but is available for future use — e.g., showing upcoming events on the homepage or in a sidebar widget.

4. **Staff event creation descoped.** The original Phase 3 (staff writing events via OAuth) was descoped. Staff manage events directly in Google Calendar — changes appear on the website automatically via the embed.

5. **RSVP/event registration uses SignUpGenius (external).** UILC uses SignUpGenius for class and event signups. The website does not handle RSVPs — events that require registration will link out to SignUpGenius. UILC's SignUpGenius account is under `uilc@uilc.org`. No Luma or Eventbrite integration is needed.

#### Completed Work

| Item | File(s) | Status |
|------|---------|--------|
| Calendar page | `app/calendar/page.tsx` | **Complete** |
| Calendar embed with location toggle | `app/calendar/EventList.tsx` | **Complete** |
| iCal feed parser (future use) | `lib/google-calendar.ts` | **Complete** |
| EventCard component (future use) | `components/learn/EventCard.tsx` | **Complete** |
| Events API route | `app/api/events/route.ts` | **Complete** (serves iCal data, not used by calendar page) |

#### Remaining Work / Tests

- [ ] Verify both calendars load correctly in the embed on desktop and mobile
- [ ] Verify location toggle filters correctly (All / SLC / Tooele)
- [ ] Verify color-coding matches the legend
- [ ] Verify clicking events in the Google Calendar embed shows event details
- [ ] Verify iframe is responsive on mobile viewports
- [ ] Consider using iCal parser to show "upcoming events" widget on homepage (stretch goal)

#### Environment Variables

**None needed.** The calendar integration uses Google's public embed URLs and public iCal feeds directly. All `GOOGLE_CALENDAR_*` env vars from the original spec have been removed from `.env.example`.

---

> **Original spec preserved below for reference.** The technical architecture, API reference, and implementation guide describe the REST API approach that was ultimately replaced by the embed approach.

---

### 1. Overview

The Learn team manages event listings for UILC's workshops, training sessions, and educational programs. Currently these events are maintained manually on the website and updated separately in Google Calendar for internal scheduling. This leads to inconsistencies — the website may show outdated information while the calendar is current, or vice versa.

This integration makes Google Calendar the single source of truth for events. The website reads upcoming events from a public Google Calendar and renders them on the Learn/Events page automatically. When staff add, update, or cancel events in Google Calendar, the website reflects those changes without any code deployment or manual page edits. An optional admin write path allows staff to create events from a simple form on the website, which adds them to Google Calendar.

---

### 2. Goals & Non-Goals

**Goals:**
- Display upcoming events from a public Google Calendar on the website's events page
- Automatically keep the website in sync with Google Calendar (no manual updates)
- Show event details: title, date/time, location, description
- Cache event data to reduce API calls and improve page load speed
- Optionally allow authenticated staff to create events via a simple website form

**Non-Goals:**
- Building a full calendar UI (month/week views) — use a simple list/card layout
- Managing RSVPs or event registration on the website — link to external registration if needed
- Replacing Google Calendar as the event management tool
- Syncing events from the website to multiple calendar platforms

---

### 3. User Stories

> As a **community member**, I want to see upcoming UILC workshops and events on the website so that I can plan to attend without needing to check a separate calendar app.

> As a **UILC program coordinator**, I want events I add to Google Calendar to automatically appear on the website so that I don't have to update two systems every time there's a new workshop.

> As a **developer maintaining this integration**, I want the Google Calendar API key to be managed server-side with proper caching so that the free tier quota isn't exhausted and the API key isn't leaked.

> As a **community member with a disability**, I want event information to be presented in an accessible, structured format so that I can read it with assistive technology.

---

### 4. Technical Architecture

#### System Diagram (Data Flow)

**Read Path (Public Events):**
1. Visitor navigates to the events page (e.g., `/learn/events` or `/calendar`).
2. The page component (server component) calls the internal API route `GET /api/events`.
3. The API route checks if cached event data is still fresh (cached for 5 minutes).
4. If cache is stale, the API route calls Google Calendar API `events.list` with the public calendar ID.
5. Google returns a JSON array of upcoming events.
6. The API route maps the events to a typed `CalendarEvent` shape, caches them, and returns them to the page.
7. The page renders events using Card components.

**Write Path (Staff — Optional):**
8. Staff navigates to an admin events form.
9. Staff fills out event details (title, date, time, location, description).
10. Browser sends `POST /api/events` to the API route.
11. The API route validates input and calls Google Calendar API `events.insert`.
12. Google creates the event and returns the new event ID.
13. The API route clears the cache and returns success.

#### Data Flow Table

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Loads events page | Browser → Next.js | Page request |
| 2 | Next.js Server | Checks cache | API Route | Cache key lookup |
| 3 | API Route | Fetches events (if cache miss) | API Route → Google Calendar API | `GET` with `timeMin`, `maxResults` |
| 4 | Google | Returns events | Google Calendar API → API Route | JSON event list |
| 5 | API Route | Maps & caches events | API Route → Cache | Typed `CalendarEvent[]` |
| 6 | API Route | Returns events | API Route → Browser | JSON response |
| 7 | Staff (optional) | Creates event via form | Browser → API Route | `POST` with event details |
| 8 | API Route | Creates event in Google | API Route → Google Calendar API | `events.insert` payload |

#### Client-Side vs. Server-Side Responsibilities

| Responsibility | Side | Rationale |
|----------------|------|-----------|
| Google Calendar API calls | **Server only** | API key must never reach the browser |
| Event list rendering | **Client or Server** | Can be rendered server-side (SSR) for SEO |
| Cache management | **Server** | In-memory cache on the API route |
| Event creation form | **Client** | Interactive form with client state |
| Input validation for event creation | **Server** | Never trust client-side validation alone |

#### Environment Variables

| Variable | Description |
|----------|-------------|
| `GOOGLE_CALENDAR_API_KEY` | API key for the Google Calendar API (restricted to Calendar API only) |
| `GOOGLE_CALENDAR_SLC_ID` | Salt Lake calendar ID — known value: `uilc@uilc.org` |
| `GOOGLE_CALENDAR_TOOELE_ID` | Tooele calendar ID — known value: `c_fpbmd6q9n2rnnr0o1ujv8425to@group.calendar.google.com` |

```bash
# .env.example — add these lines
GOOGLE_CALENDAR_API_KEY=
GOOGLE_CALENDAR_SLC_ID=uilc@uilc.org
GOOGLE_CALENDAR_TOOELE_ID=c_fpbmd6q9n2rnnr0o1ujv8425to@group.calendar.google.com
```

> ℹ️ **Tip:** For the read-only public calendar path, a simple API key is sufficient — no OAuth required. OAuth is only needed if you implement the staff write path. For the initial version, use API key auth and add OAuth later if the write path is needed.
>
> ℹ️ **Calendar IDs are already known** — they were pulled from the current uilc.org website. The only credential that needs to be created is the Google Calendar API key (see Coordinator Setup below).

#### Security Considerations

> ⚠️ **Security note:** Restrict the Google API key to the Calendar API only and to your deployment domain(s) in the Google Cloud Console. An unrestricted API key could be used to access other Google APIs or incur charges.

> ⚠️ **Security note (OWASP A05 — Security Misconfiguration):** The Google Calendar must be set to "public" in Google Calendar settings for the API key to work. Verify this does not expose sensitive internal events. Consider using a dedicated public-facing calendar separate from staff's internal calendar.

---

### 5. API Reference Summary

**Google Calendar API v3**

- **Documentation:** https://developers.google.com/calendar/api/v3/reference
- **Authentication (read-only):** API key as query parameter `key=API_KEY`
- **Authentication (write):** OAuth 2.0 with a service account (if implementing the write path)
- **Rate Limits:** 1,000,000 queries/day (free); 100 queries per 100 seconds per user
- **Free Tier:** Google Calendar API is free for most usage levels

**Endpoints Used:**

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/calendars/{calendarId}/events` | List events from a calendar |
| `POST` | `/calendars/{calendarId}/events` | Insert a new event (requires OAuth, optional) |

**Sample Request — List Upcoming Events:**

```http
GET https://www.googleapis.com/calendar/v3/calendars/uilc-public%40group.calendar.google.com/events?key=AIza...&timeMin=2026-03-30T00:00:00Z&maxResults=20&singleEvents=true&orderBy=startTime
```

**Sample Response — Events List:**

```json
{
  "kind": "calendar#events",
  "summary": "UILC Public Events",
  "items": [
    {
      "id": "abc123def456",
      "summary": "Assistive Technology Workshop",
      "description": "Learn about the latest assistive technology tools and how to use them in daily life.",
      "location": "UILC Main Office, 3445 S Main St, Salt Lake City, UT 84115",
      "start": {
        "dateTime": "2026-04-05T10:00:00-06:00",
        "timeZone": "America/Denver"
      },
      "end": {
        "dateTime": "2026-04-05T12:00:00-06:00",
        "timeZone": "America/Denver"
      },
      "status": "confirmed"
    },
    {
      "id": "ghi789jkl012",
      "summary": "Peer Support Group Meeting",
      "description": "Monthly peer support group for individuals with disabilities. Open to all.",
      "location": "UILC Conference Room",
      "start": {
        "dateTime": "2026-04-10T14:00:00-06:00",
        "timeZone": "America/Denver"
      },
      "end": {
        "dateTime": "2026-04-10T15:30:00-06:00",
        "timeZone": "America/Denver"
      },
      "status": "confirmed"
    }
  ]
}
```

**Sample Request — Create Event (OAuth required):**

```http
POST https://www.googleapis.com/calendar/v3/calendars/uilc-public%40group.calendar.google.com/events
Authorization: Bearer ya29.XXXXX
Content-Type: application/json

{
  "summary": "Independent Living Skills Workshop",
  "description": "Learn daily living skills for greater independence.",
  "location": "UILC Main Office",
  "start": {
    "dateTime": "2026-04-15T10:00:00-06:00",
    "timeZone": "America/Denver"
  },
  "end": {
    "dateTime": "2026-04-15T12:00:00-06:00",
    "timeZone": "America/Denver"
  }
}
```

---

### 6. Coordinator Setup (Lauren)

Before the team can begin development, the following needs to be in place:

1. **Create a Google Cloud project** (or use the existing one) and **enable the Google Calendar API** in the API Library.
2. **Create an API key** in APIs & Services → Credentials. Restrict it to:
   - **API restriction:** Google Calendar API only
   - **Application restriction:** HTTP referrers — add the deployment domain(s) (e.g., `uilc.org`, `*.vercel.app`, `localhost:3000` for local dev)
3. **Verify the Google Calendars are public.** In Google Calendar settings for both calendars, confirm "Make available to public" is enabled:
   - **SLC:** `uilc@uilc.org`
   - **Tooele:** `c_fpbmd6q9n2rnnr0o1ujv8425to@group.calendar.google.com`
4. **Test the calendar IDs** with a direct API call to confirm they return events:
   ```
   https://www.googleapis.com/calendar/v3/calendars/uilc%40uilc.org/events?key=YOUR_KEY&maxResults=5&singleEvents=true&orderBy=startTime&timeMin=2026-01-01T00:00:00Z
   ```
5. **Add environment variables** to the deployment environment (hosting provider env vars):
   - `GOOGLE_CALENDAR_API_KEY` — the API key created in step 2
   - `GOOGLE_CALENDAR_SLC_ID` — `uilc@uilc.org`
   - `GOOGLE_CALENDAR_TOOELE_ID` — `c_fpbmd6q9n2rnnr0o1ujv8425to@group.calendar.google.com`
6. **If implementing the write path (Phase 3):**
   - Create a Google service account in the same Cloud project
   - Share both Google Calendars with the service account email address (grant "Make changes to events" permission)
   - Add `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_SERVICE_ACCOUNT_KEY` (base64-encoded private key) to the deployment environment

---

### 7. Implementation Guide

This section outlines **what to build and in what order**. Refer to the codebase and API documentation (linked in Resources) for implementation details. Do not copy-paste scaffolds — write each module yourself so you understand the code.

#### Phase 1: Google Calendar Client & API Route (Day 1)

**Goal:** Create a server-side Google Calendar client and an API route that returns upcoming events.

1. **Add environment variables** to `.env.local` (with real values) and `.env.example` (with placeholder/known values). See the Environment Variables table above.

2. **Create `lib/google-calendar.ts`** — a server-side module that fetches events from the Google Calendar API using `fetch` (no SDK needed for read-only access).
   - Define a `CalendarEvent` interface with fields: `id`, `title`, `description`, `location`, `startDateTime` (ISO 8601), `endDateTime` (ISO 8601), `isAllDay` (boolean). This is your app's typed shape, decoupled from Google's response format.
   - Implement a mapping function that converts a raw Google Calendar API event object into your `CalendarEvent` type. Google uses `start.dateTime` for timed events and `start.date` for all-day events — handle both.
   - Implement simple in-memory caching with a 5-minute TTL. Store the cached events array and a timestamp. Return cached data if it's still fresh. If the API fails and you have stale cached data, return the stale data rather than nothing.
   - Export a `getUpcomingEvents(maxResults?: number)` function that builds the Google Calendar API URL (using the `events.list` endpoint with `timeMin`, `maxResults`, `singleEvents=true`, `orderBy=startTime`), calls it with `fetch`, maps the response, caches it, and returns `CalendarEvent[]`.
   - Filter out cancelled events (where `status === 'cancelled'`).
   - **Reference:** [Google Calendar API events.list docs](https://developers.google.com/calendar/api/v3/reference/events/list), see the Sample Request/Response in section 5 above.

3. **Create `app/api/events/route.ts`** — a `GET` route handler that calls `getUpcomingEvents()` and returns the result as JSON.
   - Set `Cache-Control` headers for CDN caching (e.g., `public, s-maxage=300, stale-while-revalidate=600`).
   - Return a 500 with a user-friendly error message if the calendar client throws.
   - **Reference:** [Next.js Route Handlers docs](https://nextjs.org/docs/app/building-your-application/routing/route-handlers).

---

#### Phase 2: Events Page UI (Days 1–2)

**Goal:** Build the events listing page using existing shared components.

1. **Create an `EventCard` component** (e.g., `components/learn/EventCard.tsx`) that displays a single calendar event.
   - Use the shared `Card` and `Badge` components from `components/shared/`. Browse that directory to see what's available and how they're used elsewhere.
   - Display: event title (as an `<h3>`), formatted date, time range, location, and description.
   - Format dates in human-readable form (e.g., "Saturday, April 5, 2026 at 10:00 AM") using `toLocaleDateString` / `toLocaleTimeString` with the `en-US` locale. All times should display in Mountain Time (`America/Denver`).
   - Handle all-day events (show "All Day" instead of a time range) and events with missing optional fields (location, description).

2. **Create the events page** at `app/calendar/page.tsx` (or `app/learn/events/page.tsx`).
   - Check if a placeholder page already exists at that route before creating a new file.
   - This should be a server component that fetches events from `GET /api/events` using `fetch` with `next: { revalidate: 300 }` for ISR.
   - Render a list of `EventCard` components.
   - Handle the empty state: when no events are returned, show the shared `Alert` component with a message like "No upcoming events at this time."
   - Set page metadata (`title`, `description`) for SEO.
   - **Reference:** Look at other page components in the `app/` directory for the established patterns.

> ℹ️ **Tip:** The `app/calendar/` route may already exist in the codebase as a placeholder. Check its current contents before creating this file.

---

#### Phase 3: Optional — Staff Event Creation Form (Days 2–3, stretch goal)

**Goal:** Allow staff to create Google Calendar events from the website.

> ⚠️ **Note:** This phase requires OAuth 2.0 with a Google service account, which is more complex than the API key used for reading. Consider this a stretch goal — the read-only integration (Phases 1–2) is the core deliverable.

1. **Set up a Google service account** (non-code setup):
   - Go to Google Cloud Console → APIs & Services → Credentials
   - Create a Service Account
   - Download the JSON key file
   - In Google Calendar, share the public calendar with the service account's email address (with "Make changes to events" permission)
   - Add the service account credentials to environment variables (see Coordinator Setup)

2. **Create a `POST /api/events` route** (or `POST /api/events/create`) that accepts event details (title, description, location, startDateTime, endDateTime), validates required fields, and calls Google Calendar API `events.insert` using the service account.
   - Use the `googleapis` npm package for service account authentication (JWT auth with the `calendar.events` scope).
   - Sanitize all text inputs (strip HTML tags).
   - **Reference:** [googleapis npm package docs](https://www.npmjs.com/package/googleapis), [Google service account setup guide](https://developers.google.com/calendar/api/quickstart/nodejs).

**Additional Environment Variables for Write Path:**

| Variable | Description |
|----------|-------------|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | The service account email (e.g., `uilc-calendar@project.iam.gserviceaccount.com`) |
| `GOOGLE_SERVICE_ACCOUNT_KEY` | The private key from the service account JSON (base64 encoded) |

> ⚠️ **Security note (OWASP A01 — Broken Access Control):** The event creation endpoint must have authentication before deploying. Add staff authentication (e.g., NextAuth.js session check or a shared staff API key). Without this, anyone could create events on UILC's calendar.

---

#### Phase 4: Testing (Day 2–3)

**Goal:** Verify the integration works correctly and handles edge cases.

1. **Unit test `lib/google-calendar.ts`:**
   - Test the mapping function with: a timed event, an all-day event, an event with missing optional fields (no description, no location), and a cancelled event (should be filtered out).
   - Test `getUpcomingEvents`: mock `fetch` to return a sample Google Calendar response, assert the returned array has the correct length and typed shape. Test API error (mock a 500 response) — should return empty array or stale cache. Test cache behavior — call twice, assert `fetch` is only called once.

2. **Unit test the `EventCard` component** (or its date-formatting helpers):
   - Test date formatting with various inputs: timed event, all-day event, missing date string.
   - Test time range formatting.

3. **Integration test `GET /api/events`:**
   - Mock `getUpcomingEvents`. Assert the response is a JSON array with a 200 status. Assert a 500 status when the calendar client throws.

4. **E2E test the events page:**
   - Navigate to `/calendar` (or wherever the page lives), verify event cards render with title, date, and location.
   - Test the empty state: when no events are returned, verify the "no upcoming events" message appears.

> ℹ️ **Note:** This project does not currently have Jest or Playwright installed. See the Help team PRD for testing framework setup instructions.

---

### 8. Accessibility & Compliance Notes

- **Event cards:** Each event card should use proper heading hierarchy (`<h3>` for event title under the page's `<h1>`). Date, time, and location should be wrapped in `<p>` elements with bold labels for clarity.
- **Time formatting:** Dates should be formatted in plain English (e.g., "Saturday, April 5, 2026 at 10:00 AM") rather than ISO format. This benefits all users, especially those using screen readers.
- **Empty state:** The "no upcoming events" message should use the Alert component with `role="alert"`, ensuring screen readers announce it.
- **Keyboard navigation:** Event cards are not interactive (no click handlers), so they don't need to be focusable. If links are added to events (e.g., "Register" links), those links must be keyboard-accessible.
- **Color and contrast:** All text should use the project's design tokens, which have been verified for WCAG 2.1 AA compliance.
- **No PII:** This integration only displays event data (titles, dates, locations, descriptions). No personal information is collected or displayed. No special data handling requirements.

---

### 9. Definition of Done (DoD)

- [ ] All environment variables documented in `.env.example`
- [ ] No API keys committed to source control (verified via `git log` + `.gitignore`)
- [ ] Unit test coverage ≥ 80% on `lib/google-calendar.ts` functions
- [ ] Integration tests pass with mocked Google Calendar API responses
- [ ] At least one E2E test covering the events page happy path
- [ ] Accessible: events page passes axe-core scan with zero critical violations
- [ ] Error states handled and user-facing messages are plain language
- [ ] Code reviewed by at least one other team member
- [ ] README updated with Google Calendar integration setup steps
- [ ] Events cached to avoid exceeding Google Calendar API quotas
- [ ] Cancelled events filtered out (not displayed on the page)
- [ ] Date/time displayed in Mountain Time (America/Denver) for UILC's service area
- [ ] Google API key restricted to Calendar API and deployment domains in Google Cloud Console

---

### 10. Resources & Further Reading

- [Google Calendar API v3 Reference](https://developers.google.com/calendar/api/v3/reference) — Complete API reference for events, calendars, and access control
- [Google Calendar API Quickstart (Node.js)](https://developers.google.com/calendar/api/quickstart/nodejs) — Official quickstart guide with authentication setup
- [Google Cloud Console — API Credentials](https://console.cloud.google.com/apis/credentials) — Where to create and restrict API keys
- [Google Calendar API — Events: list](https://developers.google.com/calendar/api/v3/reference/events/list) — Specific endpoint documentation for listing events
- [googleapis npm package](https://www.npmjs.com/package/googleapis) — Official Google API client for Node.js (needed if implementing the write path with service account auth)
- [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) — How API routes work in the App Router
- [Next.js ISR (Incremental Static Regeneration)](https://nextjs.org/docs/app/building-your-application/data-fetching/incremental-static-regeneration) — How to cache and revalidate server-rendered data in Next.js

---
---

## PRD: Email Inquiry Form — Contact Page Integration

**Team:** Learn
**Effort Rating:** ⭐⭐ 2
**Status:** Complete
**Author:**
**Last Updated:** 2026-04-15

---

### Implementation Status & Decisions (2026-04-15)

#### Completed Work

| Item | File(s) | Status |
|------|---------|--------|
| Contact form component | `components/learn/ContactForm.tsx` | **Complete** |
| Contact API route | `app/api/contact/route.ts` | **Complete** — validation, honeypot, rate limiting |
| Email utility | `lib/email.ts` | **Complete** |
| Contact page layout | `app/contact/page.tsx` | **Complete** — ContactForm + ContactInfo side by side |

#### Decisions Made

1. **Email service not yet selected.** The `lib/email.ts` utility is built and the API route works, but no email service (Resend, Brevo, SendGrid, etc.) has been configured yet. The `CONTACT_EMAIL_TO` and `CONTACT_EMAIL_FROM` env vars need real values.

2. **Honeypot + rate limiting for spam protection.** No CAPTCHA — accessibility concern. Hidden `_honeypot` field plus 1 request/minute/IP rate limiting.

#### Remaining Work / Tests

- [ ] **Select and configure an email service** — choose from Resend, Brevo, or SendGrid. Set up account, verify sender domain (`uilc.org`), get API key
- [ ] **Set env vars** — `CONTACT_EMAIL_TO` (UILC inbox), `CONTACT_EMAIL_FROM` (verified sender), email service API key
- [ ] **Test end-to-end email delivery** once service is configured
- [ ] **Verify honeypot blocks bot submissions**
- [ ] **Verify rate limiting** (submit twice within 60 seconds, second should get 429)
- [ ] **Accessibility audit** on the contact form (axe-core scan)

---

> **Original spec preserved below for reference.**

---

### 1. Overview

The UILC contact page currently provides address, phone, and office hours but does not offer a way for visitors to submit inquiries directly from the website. This integration adds an embedded email inquiry form to the `/contact` page, powered by a free transactional email service. When a visitor fills out the form and submits it, the message is delivered to UILC's designated inbox so staff can respond.

The goal is a simple, accessible contact form — not a full marketing email platform. The form collects a visitor's name, email, subject, and message, then sends it server-side via the email service's API.

> ℹ️ **Service Selection:** The team should evaluate free-tier email services and recommend one. Good options include:
> - **Resend** — 3,000 emails/month free, simple REST API, excellent developer docs
> - **Brevo (formerly Sendinblue)** — 300 emails/day free, REST API + SMTP
> - **SendGrid** — 100 emails/day free forever
> - **Mailchimp Transactional (Mandrill)** — 500 emails/day on free tier (requires Mailchimp account)
>
> Choose based on: free tier limits, API simplicity, and ease of setup. Document your choice and reasoning in your PR description.

---

### 2. Goals & Non-Goals

**Goals:**
- Add a contact/inquiry form to the existing `/contact` page
- Send form submissions as emails to UILC's designated contact inbox via an email service API
- Validate inputs on both client and server side (name, email, subject, message are all required)
- Provide clear success/error feedback to the user after submission
- Protect the form from spam using a honeypot field and/or rate limiting (no CAPTCHAs — accessibility concern)

**Non-Goals:**
- Building a newsletter signup form — that's handled by the Brevo integration (Help team)
- Storing inquiry data in a database — emails are the record
- Auto-responding to the sender — staff will reply manually from their inbox
- Building a ticketing or case management system

---

### 3. User Stories

> As a **community member**, I want to send a question or request to UILC directly from their website so that I don't have to open my own email client or make a phone call.

> As a **UILC staff member**, I want website inquiries to arrive in our regular email inbox so that I can respond using the tools I already use without learning a new system.

> As a **developer maintaining this integration**, I want the email service API key to be managed server-side and the form to include spam protection so that the endpoint cannot be abused to send unsolicited emails.

> As a **community member with a disability**, I want the contact form to be fully accessible with proper labels, error messages, and keyboard navigation so that I can submit my inquiry regardless of how I interact with websites.

---

### 4. Technical Architecture

#### System Diagram (Data Flow)

1. Visitor navigates to the `/contact` page.
2. The page renders a contact form using existing shared components (Input, Textarea, Button, Alert).
3. Visitor fills out the form: name, email, subject, message. A hidden honeypot field is included for spam detection.
4. Browser sends `POST /api/contact` with the form data.
5. The API route validates all fields server-side (required fields, email format, honeypot check).
6. If validation passes, the API route calls the email service's REST API to send the message to UILC's inbox.
7. The email service delivers the message.
8. The API route returns success/error to the browser.
9. The form displays a confirmation message or error alert.

#### Data Flow Table

| Step | Actor | Action | System | Data Passed |
|------|-------|--------|--------|-------------|
| 1 | Visitor | Loads contact page | Browser → Next.js | Page request |
| 2 | Visitor | Fills out form | Browser | Name, email, subject, message |
| 3 | Browser | Submits form | Browser → API Route | `POST` with form fields + honeypot |
| 4 | API Route | Validates input | Next.js Server | Field checks, honeypot check |
| 5 | API Route | Sends email | API Route → Email Service API | API call with to/from/subject/body |
| 6 | Email Service | Delivers message | Email Service → UILC Inbox | Email |
| 7 | API Route | Returns result | API Route → Browser | Success or error JSON |

#### Client-Side vs. Server-Side Responsibilities

| Responsibility | Side | Rationale |
|----------------|------|-----------|
| Form rendering and client validation | **Client** | Interactive form with real-time feedback |
| Email service API calls | **Server only** | API key must never reach the browser |
| Input validation and sanitization | **Server** | Never trust client-side validation alone |
| Honeypot / spam detection | **Server** | Check the hidden field value server-side |
| Rate limiting | **Server** | Prevent abuse of the email endpoint |

#### Environment Variables

| Variable | Description |
|----------|-------------|
| `EMAIL_SERVICE_API_KEY` | API key for the chosen email service |
| `CONTACT_EMAIL_TO` | UILC's designated inbox for receiving inquiries (e.g., `info@uilc.org`) |
| `CONTACT_EMAIL_FROM` | The "from" address for sent emails (e.g., `noreply@uilc.org` — must be a verified sender domain) |

#### Security Considerations

> ⚠️ **Security note:** The email API key grants the ability to send emails. Store it exclusively in `.env.local` and verify it is listed in `.gitignore`. Never import the email client in a `"use client"` file.

> ⚠️ **Security note (OWASP A07 — Injection):** Sanitize all form inputs before including them in the email body. Strip HTML tags and limit field lengths to prevent injection or abuse.

> ⚠️ **Security note:** Implement rate limiting on the `POST /api/contact` endpoint (e.g., max 5 submissions per IP per hour) to prevent the form from being used as a spam relay.

---

### 5. Implementation Guide

This section outlines **what to build and in what order**. Refer to the codebase and service documentation (linked in Resources) for implementation details.

#### Phase 1: Service Selection & Setup (Day 1)

1. **Research email services.** Compare the free-tier options listed in the Overview. Read each provider's quickstart docs. Pick one and document why in your PR.
2. **Sign up for the chosen service.** Create an account and generate an API key.
3. **Submit the API key and service details to Lauren** so she can add them to the deployment environment. Add the variable names to `.env.example` (without real values).

> 📋 **Coordinator Setup (Lauren):** Once the team selects a service, the following needs to happen:
> - Create the email service account (or have the team do it and share the API key securely)
> - Verify the sender domain (`uilc.org`) in the email service's dashboard — this is required for deliverability
> - Add the `EMAIL_SERVICE_API_KEY`, `CONTACT_EMAIL_TO`, and `CONTACT_EMAIL_FROM` values to the deployment environment (`.env.local` or hosting provider env vars)
> - Confirm which inbox should receive inquiries (e.g., `info@uilc.org`)

#### Phase 2: API Route (Day 1)

1. **Create `lib/email.ts`** — a server-side utility that wraps the email service's REST API. This module should export a `sendEmail` function that accepts `to`, `from`, `replyTo`, `subject`, and `text` parameters.
   - **Reference:** Look at how `lib/google-calendar.ts` (from the Calendar PRD) structures its API client — same pattern of a server-side module that calls an external API with env-var credentials.
   - **Reference:** Your chosen email service's Node.js quickstart will show the exact `fetch` call or SDK usage.
2. **Create `app/api/contact/route.ts`** — the `POST` handler that receives form data, validates it, and calls `sendEmail`.
   - **Reference:** Look at the `app/api/events/route.ts` pattern from the Calendar PRD for how API routes are structured in this project.
   - Include: required field validation, basic email format regex, HTML tag stripping on all text fields, field length limits.
   - Include: a honeypot check — if a field named `_honeypot` has a value, return 200 silently without sending (bots fill hidden fields).
   - Include: simple rate limiting per IP (in-memory map is fine for this scale).
3. **Set the `replyTo` field** to the visitor's email address so staff can hit "Reply" and respond directly.

#### Phase 3: Contact Form UI (Day 2)

1. **Create `components/learn/ContactForm.tsx`** — a `"use client"` form component.
   - **Reference:** Browse `components/shared/` for existing `Input`, `Textarea`, `Button`, and `Alert` components. Use these — do not build your own form elements.
   - Fields: name (text), email (email), subject (text), message (textarea), plus a hidden honeypot input.
   - Handle loading, success, and error states. Show the Alert component for feedback.
2. **Add the form to the existing `/contact` page.** Find the current contact page (`app/contact/page.tsx` or similar) and add `<ContactForm />` alongside the existing address/phone/hours content.

#### Phase 4: Testing (Day 2–3)

1. **Unit test** the API route: mock `sendEmail`, test valid submission, missing fields (→ 400), honeypot filled (→ silent 200), rate limiting.
2. **E2E test:** Navigate to `/contact`, fill out the form, submit, verify the success message appears.
   - **Reference:** See the testing setup instructions in the Help team PRD if Jest/Playwright aren't installed yet.

---

### 6. Testing Requirements

#### Unit Tests

- **`lib/email.ts`:** Mock the email service API. Test successful send and error handling.
- **`app/api/contact/route.ts`:** Test validation (missing fields → 400), honeypot detection (filled → 200 but no email), rate limiting (6th request → 429), and successful submission.

#### E2E Tests

- **Contact form happy path:** Navigate to `/contact`, fill all fields, submit, verify success alert.
- **Validation:** Submit with empty fields, verify error feedback.

---

### 7. Accessibility & Compliance Notes

- **Form labels:** Every input must have an associated `<label>` — use the shared Input/Textarea components which handle this.
- **Honeypot field:** Must be hidden with `aria-hidden="true"` and `tabIndex={-1}` so it's invisible to screen readers and keyboard users.
- **Error/success messages:** Use the Alert component (`role="alert"`) so screen readers announce them.
- **No CAPTCHA:** CAPTCHAs are accessibility barriers. Use honeypot + rate limiting instead.
- **No PII stored:** Form data is sent as email only, not persisted in any database.

---

### 8. Definition of Done (DoD)

- [ ] Email service selected and documented (with reasoning for the choice)
- [ ] All environment variables documented in `.env.example`
- [ ] No API keys committed to source control
- [ ] Contact form renders on the `/contact` page with name, email, subject, and message fields
- [ ] Form submission sends an email to UILC's designated inbox
- [ ] Staff can reply directly to the visitor's email (via `replyTo`)
- [ ] Honeypot spam protection implemented and tested
- [ ] Rate limiting on the API endpoint
- [ ] Server-side input validation and HTML sanitization
- [ ] Success and error feedback displayed to the user
- [ ] Accessible: form passes axe-core scan with zero critical violations
- [ ] Unit and integration tests pass
- [ ] Code reviewed by at least one other team member

---

### 9. Resources & Further Reading

- [Resend Documentation](https://resend.com/docs) — Simple email API with generous free tier (3,000/month)
- [Brevo SMTP & API Docs](https://developers.brevo.com/) — REST API for transactional email
- [SendGrid Email API Quickstart (Node.js)](https://docs.sendgrid.com/for-developers/sending-email/quickstart-nodejs) — Node.js quickstart for transactional email
- [Mailchimp Transactional API](https://mailchimp.com/developer/transactional/api/) — Transactional email API docs
- [Next.js Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) — How API routes work in the App Router
- [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) — Server-side validation best practices
