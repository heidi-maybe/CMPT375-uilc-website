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
**Status:** Draft
**Author:**
**Last Updated:** 2026-03-30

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

> ℹ️ **Tip:** For the read-only public calendar path, a simple API key is sufficient — no OAuth required. OAuth is only needed if you implement the staff write path. For the initial version, use API key auth and add OAuth later if the write path is needed.
>
> ℹ️ **Calendar IDs are already known** — they were pulled from the current uilc.org website. The only credential that needs to be created is the Google Calendar API key (see Phase 1, Step 1 for instructions).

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

### 6. Implementation Guide

#### Phase 1: Google Calendar Client & API Route (Day 1)

**Goal:** Create a server-side Google Calendar client and an API route that returns upcoming events.

**Step 1:** Add environment variables to `.env.local` and `.env.example`.

```bash
# .env.example — add these lines
GOOGLE_CALENDAR_API_KEY=
GOOGLE_CALENDAR_SLC_ID=uilc@uilc.org
GOOGLE_CALENDAR_TOOELE_ID=c_fpbmd6q9n2rnnr0o1ujv8425to@group.calendar.google.com
```

**Step 2:** Create the Google Calendar client module.

```typescript
// lib/google-calendar.ts
// Server-side only — fetches events from Google Calendar API.
// Uses a simple API key (no OAuth) for read-only public calendar access.

// Represents one event as displayed on the website.
// Decoupled from Google's API response shape so the rest of the app
// doesn't depend on Google's field naming.
export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  location: string;
  startDateTime: string; // ISO 8601
  endDateTime: string;   // ISO 8601
  isAllDay: boolean;
}

// Simple in-memory cache. In a serverless environment (Vercel),
// this cache lives for the duration of the function instance.
// For longer caching, consider Vercel KV or ISR (Incremental Static Regeneration).
let cachedEvents: CalendarEvent[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function isCacheValid(): boolean {
  return cachedEvents !== null && Date.now() - cacheTimestamp < CACHE_TTL_MS;
}

// Maps a Google Calendar API event to our CalendarEvent type.
function mapGoogleEvent(
  event: Record<string, unknown>
): CalendarEvent {
  const start = event.start as { dateTime?: string; date?: string } | undefined;
  const end = event.end as { dateTime?: string; date?: string } | undefined;

  // Google uses `dateTime` for timed events and `date` for all-day events
  const isAllDay = !start?.dateTime;

  return {
    id: event.id as string,
    title: (event.summary as string) || 'Untitled Event',
    description: (event.description as string) || '',
    location: (event.location as string) || '',
    startDateTime: start?.dateTime || start?.date || '',
    endDateTime: end?.dateTime || end?.date || '',
    isAllDay,
  };
}

// Fetches upcoming events from the public Google Calendar.
// Returns cached data if available and fresh; otherwise fetches from the API.
export async function getUpcomingEvents(
  maxResults: number = 20
): Promise<CalendarEvent[]> {
  // Return cached events if they're still fresh
  if (isCacheValid()) {
    return cachedEvents!;
  }

  const apiKey = process.env.GOOGLE_CALENDAR_API_KEY;
  const calendarId = process.env.GOOGLE_CALENDAR_ID;

  if (!apiKey || !calendarId) {
    throw new Error(
      'Missing GOOGLE_CALENDAR_API_KEY or GOOGLE_CALENDAR_ID. Check .env.local.'
    );
  }

  try {
    // Build the Google Calendar API URL.
    // timeMin: only future events. singleEvents=true: expand recurring events.
    // orderBy=startTime: chronological order (requires singleEvents=true).
    const url = new URL(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`
    );
    url.searchParams.set('key', apiKey);
    url.searchParams.set('timeMin', new Date().toISOString());
    url.searchParams.set('maxResults', String(maxResults));
    url.searchParams.set('singleEvents', 'true');
    url.searchParams.set('orderBy', 'startTime');

    const response = await fetch(url.toString());

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Google Calendar] API error (${response.status}):`, errorText);
      throw new Error(`Google Calendar API returned ${response.status}`);
    }

    const data = await response.json();
    const items = (data.items || []) as Record<string, unknown>[];

    // Filter out cancelled events and map to our type
    const events = items
      .filter((item) => item.status !== 'cancelled')
      .map(mapGoogleEvent);

    // Update cache
    cachedEvents = events;
    cacheTimestamp = Date.now();

    return events;
  } catch (error) {
    console.error('[Google Calendar] Failed to fetch events:', error);

    // If we have stale cached data, return it rather than nothing
    if (cachedEvents) {
      console.warn('[Google Calendar] Returning stale cached events');
      return cachedEvents;
    }

    return [];
  }
}
```

**Step 3:** Create the API route.

```typescript
// app/api/events/route.ts
// Public API route — returns upcoming events from Google Calendar.

import { NextResponse } from 'next/server';
import { getUpcomingEvents } from '@/lib/google-calendar';

export async function GET() {
  try {
    const events = await getUpcomingEvents();

    return NextResponse.json(events, {
      headers: {
        // Cache at the CDN level for 5 minutes
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch (error) {
    console.error('[API /events] Error:', error);
    return NextResponse.json(
      { error: 'Unable to load events. Please try again later.' },
      { status: 500 }
    );
  }
}
```

---

#### Phase 2: Events Page UI (Days 1–2)

**Goal:** Build the events listing page using existing shared components.

**Step 1:** Create an event card component.

```typescript
// components/learn/EventCard.tsx
'use client';

// Displays a single calendar event. Uses the shared Card component.
// Formats dates in a human-readable way for the UILC audience.

import { Card } from '@/components/shared/Card';
import { Badge } from '@/components/shared/Badge';
import type { CalendarEvent } from '@/lib/google-calendar';

interface EventCardProps {
  event: CalendarEvent;
}

// Formats an ISO date string into a readable format.
// Example: "Saturday, April 5, 2026 at 10:00 AM"
function formatEventDate(isoString: string, isAllDay: boolean): string {
  if (!isoString) return 'Date TBD';

  const date = new Date(isoString);

  if (isAllDay) {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

// Formats a time range like "10:00 AM – 12:00 PM"
function formatTimeRange(start: string, end: string, isAllDay: boolean): string {
  if (isAllDay) return 'All Day';

  const startTime = new Date(start).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  const endTime = new Date(end).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return `${startTime} – ${endTime}`;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Card variant="bordered" className="flex flex-col gap-3 p-5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold">{event.title}</h3>
        {event.isAllDay && <Badge variant="default">All Day</Badge>}
      </div>

      <div className="flex flex-col gap-1 text-sm text-gray-600">
        <p>
          <strong>Date:</strong>{' '}
          {formatEventDate(event.startDateTime, event.isAllDay)}
        </p>
        <p>
          <strong>Time:</strong>{' '}
          {formatTimeRange(event.startDateTime, event.endDateTime, event.isAllDay)}
        </p>
        {event.location && (
          <p>
            <strong>Location:</strong> {event.location}
          </p>
        )}
      </div>

      {event.description && (
        <p className="text-sm text-gray-700">{event.description}</p>
      )}
    </Card>
  );
}
```

**Step 2:** Create the events listing page.

```typescript
// app/calendar/page.tsx (or app/learn/events/page.tsx)
// Public events page. Fetches upcoming events from the internal API route.

import { Section } from '@/components/shared/Section';
import { Alert } from '@/components/shared/Alert';
import { EventCard } from '@/components/learn/EventCard';
import type { CalendarEvent } from '@/lib/google-calendar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Events & Workshops | Utah Independent Living Center',
  description:
    'View upcoming workshops, training sessions, and community events from the Utah Independent Living Center.',
};

async function fetchEvents(): Promise<CalendarEvent[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/events`, {
      next: { revalidate: 300 }, // ISR: revalidate every 5 minutes
    });

    if (!res.ok) {
      throw new Error(`Events API returned ${res.status}`);
    }

    return res.json();
  } catch (error) {
    console.error('[Events Page] Failed to fetch:', error);
    return [];
  }
}

export default async function EventsPage() {
  const events = await fetchEvents();

  return (
    <Section background="white">
      <h1 className="mb-4 text-3xl font-bold">Upcoming Events & Workshops</h1>
      <p className="mb-8 max-w-2xl text-gray-700">
        Join us for workshops, training sessions, and community events. All
        events are free and open to the public unless otherwise noted. Contact us
        at{' '}
        <a href="tel:8014665900" className="underline">
          (801) 466-5900
        </a>{' '}
        for more information or to request accommodations.
      </p>

      {events.length === 0 ? (
        <Alert variant="info">
          No upcoming events at this time. Check back soon or follow us on social
          media for announcements.
        </Alert>
      ) : (
        <div className="flex flex-col gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </Section>
  );
}
```

> ℹ️ **Tip:** The `app/calendar/` route already exists in the codebase as a placeholder. Check its current contents before creating this file.

---

#### Phase 3: Optional — Staff Event Creation Form (Day 2–3, stretch goal)

**Goal:** Allow staff to create Google Calendar events from the website.

> ⚠️ **Note:** This phase requires OAuth 2.0 with a Google service account, which is more complex than the API key used for reading. Consider this a stretch goal — the read-only integration (Phases 1–2) is the core deliverable.

**Step 1:** Set up a Google service account.

> ℹ️ **Setup steps (non-code):**
> 1. Go to Google Cloud Console → APIs & Services → Credentials
> 2. Create a Service Account
> 3. Download the JSON key file
> 4. In Google Calendar, share the public calendar with the service account's email address (with "Make changes to events" permission)
> 5. Add the service account credentials to environment variables

**Additional Environment Variables for Write Path:**

| Variable | Description |
|----------|-------------|
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | The service account email (e.g., `uilc-calendar@project.iam.gserviceaccount.com`) |
| `GOOGLE_SERVICE_ACCOUNT_KEY` | The private key from the service account JSON (base64 encoded) |

**Step 2:** Create the event creation API route.

```typescript
// app/api/events/create/route.ts
// Staff-only endpoint for creating events in Google Calendar.
// Requires a Google service account with write access to the calendar.
// TODO: Add proper staff authentication before deploying.

import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';

interface CreateEventRequest {
  title: string;
  description: string;
  location: string;
  startDateTime: string; // ISO 8601
  endDateTime: string;   // ISO 8601
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateEventRequest = await request.json();

    // Validate required fields
    if (!body.title || !body.startDateTime || !body.endDateTime) {
      return NextResponse.json(
        { error: 'Title, start date, and end date are required.' },
        { status: 400 }
      );
    }

    // Set up service account auth
    const auth = new google.auth.JWT(
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      undefined,
      // The key is base64-encoded in the env var to handle newlines
      Buffer.from(process.env.GOOGLE_SERVICE_ACCOUNT_KEY || '', 'base64').toString('utf-8'),
      ['https://www.googleapis.com/auth/calendar.events']
    );

    const calendar = google.calendar({ version: 'v3', auth });

    const event = await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      requestBody: {
        summary: body.title.replace(/<[^>]*>/g, '').trim(),
        description: body.description?.replace(/<[^>]*>/g, '').trim() || '',
        location: body.location?.replace(/<[^>]*>/g, '').trim() || '',
        start: {
          dateTime: body.startDateTime,
          timeZone: 'America/Denver',
        },
        end: {
          dateTime: body.endDateTime,
          timeZone: 'America/Denver',
        },
      },
    });

    console.info(`[Calendar] Event created: ${event.data.id}`);

    return NextResponse.json({
      success: true,
      eventId: event.data.id,
      message: 'Event created successfully.',
    });
  } catch (error) {
    console.error('[Calendar] Failed to create event:', error);
    return NextResponse.json(
      { error: 'Failed to create event. Please try again.' },
      { status: 500 }
    );
  }
}
```

> ⚠️ **Security note (OWASP A01 — Broken Access Control):** The event creation endpoint has no authentication. Before deploying the write path, add staff authentication (e.g., NextAuth.js session check or a shared staff API key). Without this, anyone could create events on UILC's calendar.

---

### 7. Testing Requirements

> ℹ️ **Note:** This project does not currently have Jest or Playwright installed. See the Help team PRD for testing framework setup instructions.

#### Unit Tests

- **`lib/google-calendar.ts` — `mapGoogleEvent`:** Test with timed events, all-day events, events with missing fields, and cancelled events.
- **`lib/google-calendar.ts` — `getUpcomingEvents`:** Mock `fetch`. Test successful response, API error, and cache behavior (second call returns cached data).
- **`components/learn/EventCard.tsx` — date formatting:** Test `formatEventDate` and `formatTimeRange` with various date strings, time zones, and the all-day flag.

#### Integration Tests

- **`GET /api/events`:** Mock `getUpcomingEvents`. Assert the response is a JSON array. Assert 500 when the Google API is unreachable.
- **`POST /api/events/create` (if implemented):** Mock the Google Calendar API. Assert valid input returns 200. Assert missing title returns 400.

#### E2E Tests

- **Events page happy path:** Navigate to `/calendar` (or `/learn/events`), verify event cards render with title, date, and location.
- **Empty state:** When no events are returned, verify the "no upcoming events" message appears.

#### Example Test File

```typescript
// __tests__/lib/google-calendar.test.ts
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// Mock fetch globally for these tests
const mockFetch = jest.fn() as jest.MockedFunction<typeof fetch>;
global.fetch = mockFetch;

// Set required env vars
process.env.GOOGLE_CALENDAR_API_KEY = 'test-api-key';
process.env.GOOGLE_CALENDAR_ID = 'test-calendar@group.calendar.google.com';

describe('getUpcomingEvents', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset the module to clear the in-memory cache between tests
    jest.resetModules();
  });

  it('returns mapped events from the Google Calendar API', async () => {
    const { getUpcomingEvents } = await import('@/lib/google-calendar');

    mockFetch.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          items: [
            {
              id: 'evt001',
              summary: 'Workshop',
              description: 'A test workshop',
              location: 'UILC Office',
              status: 'confirmed',
              start: { dateTime: '2026-04-05T10:00:00-06:00' },
              end: { dateTime: '2026-04-05T12:00:00-06:00' },
            },
          ],
        }),
        { status: 200 }
      )
    );

    const events = await getUpcomingEvents();

    expect(events).toHaveLength(1);
    expect(events[0].title).toBe('Workshop');
    expect(events[0].location).toBe('UILC Office');
    expect(events[0].isAllDay).toBe(false);
  });

  it('returns an empty array when the API fails', async () => {
    const { getUpcomingEvents } = await import('@/lib/google-calendar');

    mockFetch.mockResolvedValueOnce(
      new Response('Internal Server Error', { status: 500 })
    );

    const events = await getUpcomingEvents();
    expect(events).toEqual([]);
  });
});
```

#### Mock Data Guidance

```typescript
// __tests__/fixtures/google-calendar.ts
// Synthetic Google Calendar API responses for testing.

export const mockGoogleCalendarResponse = {
  kind: 'calendar#events',
  summary: 'UILC Test Calendar',
  items: [
    {
      id: 'evt_test_001',
      summary: 'Assistive Technology Workshop',
      description: 'Learn about AT tools.',
      location: 'UILC Main Office, 3445 S Main St, SLC',
      status: 'confirmed',
      start: { dateTime: '2026-04-05T10:00:00-06:00', timeZone: 'America/Denver' },
      end: { dateTime: '2026-04-05T12:00:00-06:00', timeZone: 'America/Denver' },
    },
    {
      id: 'evt_test_002',
      summary: 'Annual Open House',
      description: 'Come visit!',
      location: 'UILC Main Office',
      status: 'confirmed',
      start: { date: '2026-04-12' },
      end: { date: '2026-04-12' },
    },
  ],
};

export const mockEmptyCalendarResponse = {
  kind: 'calendar#events',
  summary: 'UILC Test Calendar',
  items: [],
};
```

---

### 8. Accessibility & Compliance Notes

- **Event cards:** Each event card uses proper heading hierarchy (`<h3>` for event title under the page's `<h1>`). Date, time, and location are wrapped in `<p>` elements with bold labels for clarity.
- **Time formatting:** Dates are formatted in plain English (e.g., "Saturday, April 5, 2026 at 10:00 AM") rather than ISO format. This benefits all users, especially those using screen readers.
- **Empty state:** The "no upcoming events" message uses the Alert component with `role="alert"`, ensuring screen readers announce it.
- **Keyboard navigation:** Event cards are not interactive (no click handlers), so they don't need to be focusable. If links are added to events (e.g., "Register" links), those links must be keyboard-accessible.
- **Color and contrast:** All text uses the project's design tokens, which have been verified for WCAG 2.1 AA compliance. The Badge component's text is readable on its background.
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
- [Next.js ISR (Incremental Static Regeneration)](https://nextjs.org/docs/app/building-your-application/data-fetching/incremental-static-regeneration) — How to cache and revalidate server-rendered data in Next.js
