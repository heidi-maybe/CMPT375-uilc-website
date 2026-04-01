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
    const calendarId = process.env.GOOGLE_CALENDAR_SLC_ID;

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