import type { Metadata } from 'next';
import Breadcrumb from '@/components/shared/Breadcrumb';

export const metadata: Metadata = {
  title: 'Events & Workshops | Utah Independent Living Center',
  description:
    'View upcoming workshops, training sessions, and community events from the Utah Independent Living Center.',
};

export default function EventsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Events & Workshops' },
        ]}
      />

      <h1 className="text-4xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
        Events & Workshops
      </h1>
      <hr className="border-t-2 border-[var(--color-primary)] w-64 mb-4" />
      <p className="text-gray-600 mb-10 max-w-2xl">
        Join us for workshops, training sessions, and community events. All
        events are free and open to the public unless otherwise noted. Contact us
        at{' '}
        <a href="tel:8014665565" className="text-[var(--color-primary)] underline">
          (801) 466-5565
        </a>{' '}
        for more information or to request accommodations.
      </p>

      {/* SLC Office Calendar */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-[var(--color-gray-900)] mb-2">
          Salt Lake City Classes
        </h2>
        <hr className="border-t-2 border-[var(--color-secondary)] w-48 mb-6" />
        <div className="w-full overflow-x-auto">
          <iframe
            src="https://calendar.google.com/calendar/embed?src=uilc%40uilc.org&ctz=America%2FDenver"
            style={{ border: 0 }}
            width="800"
            height="600"
            frameBorder={0}
            scrolling="no"
            title="UILC Salt Lake City Classes Calendar"
          />
        </div>
      </div>

      {/* Tooele Office Calendar */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-[var(--color-gray-900)] mb-2">
          Tooele Classes
        </h2>
        <hr className="border-t-2 border-[var(--color-secondary)] w-48 mb-6" />
        <div className="w-full overflow-x-auto">
          <iframe
            src="https://calendar.google.com/calendar/embed?src=c_fpbmd6q9n2rnnr0o1ujv8425to%40group.calendar.google.com&ctz=America%2FDenver"
            style={{ border: 0 }}
            width="800"
            height="600"
            frameBorder={0}
            scrolling="no"
            title="UILC Tooele Classes Calendar"
          />
        </div>
      </div>
    </div>
  );
}