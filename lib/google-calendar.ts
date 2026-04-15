// lib/google-calendar.ts

export interface CalendarEvent {
    id: string;
    title: string;
    start: string;
    end: string;
    location?: string;
    description?: string;
  }
  
  const API_KEY = process.env.GOOGLE_CALENDAR_API_KEY!;
  const SLC_ID = process.env.GOOGLE_CALENDAR_SLC_ID!;
  const TOOELE_ID = process.env.GOOGLE_CALENDAR_TOOELE_ID!;
  
  let cache: { events: CalendarEvent[]; timestamp: number } | null = null;
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  
  async function fetchCalendarEvents(calendarId: string): Promise<CalendarEvent[]> {
    const now = new Date().toISOString();
    const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?key=${API_KEY}&timeMin=${now}&singleEvents=true&orderBy=startTime&maxResults=50`;
  
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Google Calendar API error: ${res.status}`);
  
    const data = await res.json();
  
    return (data.items || []).map((item: any) => ({
      id: item.id,
      title: item.summary || "Untitled Event",
      start: item.start?.dateTime || item.start?.date || "",
      end: item.end?.dateTime || item.end?.date || "",
      location: item.location || undefined,
      description: item.description || undefined,
    }));
  }
  
  export async function getUpcomingEvents(): Promise<CalendarEvent[]> {
    // Return cached data if fresh
    if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
      return cache.events;
    }
  
    const [slcEvents, tooeleEvents] = await Promise.all([
      fetchCalendarEvents(SLC_ID),
      fetchCalendarEvents(TOOELE_ID),
    ]);
  
    // Combine and sort by start time
    const events = [...slcEvents, ...tooeleEvents].sort(
      (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
    );
  
    cache = { events, timestamp: Date.now() };
    return events;
  }
