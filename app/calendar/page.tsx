// app/calendar/page.tsx
import type { Metadata } from 'next';
import Breadcrumb from '@/components/shared/Breadcrumb';
import EventList from './EventList';

export const metadata: Metadata = {
  title: 'Events & Workshops | Utah Independent Living Center',
  description:
    'View upcoming workshops, training sessions, and community events from the Utah Independent Living Center.',
};

export default function EventsPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Events & Workshops' },
        ]}
      />

      <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
        <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
          Events & Workshops
        </h1>
      </header>

      <p className="mt-6 text-[var(--color-gray-700)] mb-10 max-w-3xl text-lg leading-relaxed">
        Join us for workshops, training sessions, and community events. All
        events are free and open to the public unless otherwise noted. Contact us
        at{' '}
        <a href="tel:8014665565" className="text-[var(--color-primary)] underline">
          (801) 466-5565
        </a>{' '}
        for more information or to request accommodations.
      </p>

      <EventList />
    </div>
  );
}