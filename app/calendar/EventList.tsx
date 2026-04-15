// app/calendar/EventList.tsx
"use client";

import { useEffect, useState } from "react";

interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  description?: string;
}

export default function EventList() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch("/api/events");
        if (!res.ok) throw new Error(`Failed to fetch events: ${res.status}`);
        const data: CalendarEvent[] = await res.json();
        setEvents(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  if (loading) return <p className="text-[var(--color-gray-600)]">Loading events...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (events.length === 0) return <p className="text-[var(--color-gray-600)]">No upcoming events right now.</p>;

  return (
    <div className="flex flex-col gap-4">
      {events.map((event) => (
        <div
          key={event.id}
          className="border border-[var(--color-gray-200)] rounded-lg p-4 bg-white"
        >
          <h3 className="text-lg font-semibold text-[var(--color-gray-900)]">
            {event.title}
          </h3>
          <p className="text-sm text-[var(--color-gray-600)] mt-1">
            {new Date(event.start).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            &middot;{" "}
            {new Date(event.start).toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            })}
            {" – "}
            {new Date(event.end).toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            })}
          </p>
          {event.location && (
            <p className="text-sm text-[var(--color-gray-600)] mt-1">
              📍 {event.location}
            </p>
          )}
          {event.description && (
            <div
              className="text-sm text-[var(--color-gray-700)] mt-2"
              dangerouslySetInnerHTML={{ __html: event.description }}
            />
          )}
        </div>
      ))}
    </div>
  );
}