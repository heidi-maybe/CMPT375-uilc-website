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
    startDateTime: string; 
    endDateTime: string;   
    isAllDay: boolean;
}

// Simple in-memory cache. In a serverless environment (Vercel),
// this cache lives for the duration of the function instance.
// For longer caching, consider Vercel KV or ISR (Incremental Static Regeneration).
let cachedEvents: CalendarEvent[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 5 * 60 * 1000; 

function isCacheValid(): boolean {
    return cachedEvents !== null && Date.now() - cacheTimestamp < CACHE_TTL_MS;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapGoogleEvent(event: Record<string, any>): CalendarEvent {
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
    const calendarIds: string[] = [
        process.env.GOOGLE_CALENDAR_SLC_ID || '',
        process.env.GOOGLE_CALENDAR_TOOELE_ID || ''
    ].filter(id => id !== '');

    if (!apiKey || calendarIds.length === 0) {
        throw new Error('Missing GOOGLE_CALENDAR_API_KEY or Calendar IDs.');
    }

    try {
        // 1. Fetch from all calendars in parallel
        const fetchPromises = calendarIds.map(async (id) => {
            const url = new URL(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(id)}/events`);
            url.searchParams.set('key', apiKey);
            url.searchParams.set('timeMin', new Date().toISOString());
            url.searchParams.set('maxResults', String(maxResults));
            url.searchParams.set('singleEvents', 'true');
            url.searchParams.set('orderBy', 'startTime');

            const response = await fetch(url.toString());
            if (!response.ok) throw new Error(`API error: ${response.status}`);

            const data = await response.json();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const items = (data.items || []) as Record<string, any>[];

            return items
                .filter((item) => item.status !== 'cancelled')
                .map(mapGoogleEvent);
        });

        // 2. Wait and Flatten
        const results = await Promise.all(fetchPromises);
        const combinedEvents = results.flat();

        // 3. Sort using the properties from YOUR interface
        combinedEvents.sort((a, b) => {
            return new Date(a.startDateTime).getTime() - new Date(b.startDateTime).getTime();
        });

        // 4. Final slice and cache update
        const finalEvents = combinedEvents.slice(0, maxResults);
        cachedEvents = finalEvents;
        cacheTimestamp = Date.now();

        return finalEvents;
        
    } catch (error) {
        console.error('[Google Calendar] Failed to fetch events:', error);
        if (cachedEvents) return cachedEvents;
        return [];
    }
}
