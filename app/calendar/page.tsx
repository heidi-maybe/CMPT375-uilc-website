// app/calendar/page.tsx (or app/learn/events/page.tsx)
// Public events page. Fetches upcoming events from the internal API route.

import Section from '@/components/shared/Section';
import Alert from '@/components/shared/Alert';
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
