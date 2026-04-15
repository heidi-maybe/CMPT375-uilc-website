// lib/google-calendar.ts
// Fetches events from UILC's public Google Calendar iCal feeds.
// No API key required — these are publicly accessible .ics URLs.
// Uses a lightweight parser instead of a full iCal library to avoid
// bundler compatibility issues with Next.js.

export type CalendarSource = "slc" | "tooele";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  description?: string;
  source: CalendarSource;
}

const ICAL_FEEDS: Record<CalendarSource, string> = {
  slc: "https://calendar.google.com/calendar/ical/uilc%40uilc.org/public/basic.ics",
  tooele:
    "https://calendar.google.com/calendar/ical/c_fpbmd6q9n2rnnr0o1ujv8425to%40group.calendar.google.com/public/basic.ics",
};

let cache: { events: CalendarEvent[]; timestamp: number } | null = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// iCal dates come as YYYYMMDD (all-day) or YYYYMMDDTHHmmssZ (timed).
function parseICalDate(raw: string): Date {
  // Strip any TZID prefix like "TZID=America/Denver:"
  const cleaned = raw.includes(":") ? raw.split(":").pop()! : raw;

  if (cleaned.length === 8) {
    // All-day: YYYYMMDD
    const y = cleaned.slice(0, 4);
    const m = cleaned.slice(4, 6);
    const d = cleaned.slice(6, 8);
    return new Date(`${y}-${m}-${d}T00:00:00`);
  }

  // Timed: YYYYMMDDTHHmmss or YYYYMMDDTHHmmssZ
  const y = cleaned.slice(0, 4);
  const m = cleaned.slice(4, 6);
  const d = cleaned.slice(6, 8);
  const h = cleaned.slice(9, 11);
  const min = cleaned.slice(11, 13);
  const s = cleaned.slice(13, 15);
  const isUtc = cleaned.endsWith("Z");

  const iso = `${y}-${m}-${d}T${h}:${min}:${s}${isUtc ? "Z" : ""}`;
  return new Date(iso);
}

// Unfold iCal lines: continuation lines start with a space or tab
function unfold(text: string): string {
  return text.replace(/\r?\n[ \t]/g, "");
}

// Unescape iCal text values
function unescape(text: string): string {
  return text
    .replace(/\\n/g, "\n")
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\\\/g, "\\");
}

interface RawEvent {
  uid?: string;
  summary?: string;
  dtstart?: string;
  dtend?: string;
  location?: string;
  description?: string;
}

function parseICalFeed(icsText: string): RawEvent[] {
  const unfolded = unfold(icsText);
  const lines = unfolded.split(/\r?\n/);
  const events: RawEvent[] = [];
  let current: RawEvent | null = null;

  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      current = {};
      continue;
    }
    if (line === "END:VEVENT") {
      if (current) events.push(current);
      current = null;
      continue;
    }
    if (!current) continue;

    // Split on first colon, but property name may include params (e.g. DTSTART;VALUE=DATE:20260415)
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;

    const key = line.slice(0, colonIdx).split(";")[0].toUpperCase();
    const value = line.slice(colonIdx + 1);

    switch (key) {
      case "UID":
        current.uid = value;
        break;
      case "SUMMARY":
        current.summary = unescape(value);
        break;
      case "DTSTART":
        current.dtstart = line.slice(colonIdx + 1);
        break;
      case "DTEND":
        current.dtend = line.slice(colonIdx + 1);
        break;
      case "LOCATION":
        current.location = unescape(value);
        break;
      case "DESCRIPTION":
        current.description = unescape(value);
        break;
    }
  }

  return events;
}

async function fetchICalEvents(
  source: CalendarSource
): Promise<CalendarEvent[]> {
  const url = ICAL_FEEDS[source];
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Failed to fetch ${source} calendar: ${res.status}`);
  }

  const icsText = await res.text();
  const rawEvents = parseICalFeed(icsText);
  const now = new Date();

  const events: CalendarEvent[] = [];

  for (const raw of rawEvents) {
    if (!raw.dtstart) continue;

    const start = parseICalDate(raw.dtstart);
    const end = raw.dtend ? parseICalDate(raw.dtend) : start;

    // Only include upcoming events
    if (end < now) continue;

    events.push({
      id: `${source}-${raw.uid || Math.random().toString(36).slice(2)}`,
      title: raw.summary || "Untitled Event",
      start: start.toISOString(),
      end: end.toISOString(),
      location: raw.location || undefined,
      description: raw.description || undefined,
      source,
    });
  }

  return events;
}

export async function getUpcomingEvents(): Promise<CalendarEvent[]> {
  // Return cached data if fresh
  if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
    return cache.events;
  }

  const [slcEvents, tooeleEvents] = await Promise.allSettled([
    fetchICalEvents("slc"),
    fetchICalEvents("tooele"),
  ]);

  const events = [
    ...(slcEvents.status === "fulfilled" ? slcEvents.value : []),
    ...(tooeleEvents.status === "fulfilled" ? tooeleEvents.value : []),
  ].sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

  if (slcEvents.status === "rejected") {
    console.error("[Calendar] Failed to fetch SLC events:", slcEvents.reason);
  }
  if (tooeleEvents.status === "rejected") {
    console.error("[Calendar] Failed to fetch Tooele events:", tooeleEvents.reason);
  }

  cache = { events, timestamp: Date.now() };
  return events;
}
