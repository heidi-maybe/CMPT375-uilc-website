// app/equipment-loans/page.tsx
import Alert from '@/components/shared/Alert';
import Breadcrumb from '@/components/shared/Breadcrumb';
import { EquipmentList } from '@/components/help/EquipmentList';
import { ScrollToTopButton } from '@/components/help/ScrollToTopButton';
import { getAvailableEquipment } from '@/lib/airtable';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Equipment Loans | Utah Independent Living Center',
  description:
    'Browse assistive equipment available for loan from the Utah Independent Living Center.',
};

// Revalidate the rendered page every 60s so equipment status updates from
// Airtable propagate without manual redeploys.
export const revalidate = 60;

export default async function EquipmentLoansPage() {
  // Call Airtable directly from the server component — avoids an unnecessary
  // server→/api/equipment→server fetch round trip that was returning empty
  // on Vercel even though Airtable had records.
  const equipment = await getAvailableEquipment();

  return (
    <div id="top" className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Equipment Loans' },
        ]}
      />

      <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
        <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
          Equipment Loans
        </h1>
      </header>

      <p className="mt-6 max-w-3xl text-lg text-[var(--color-gray-700)] leading-relaxed">
        The UILC maintains a library of assistive equipment available for loan
        to community members. Browse available items below, then call us at{' '}
        <a href="tel:8014665565" className="underline">
          (801) 466-5565
        </a>{' '}
        to arrange a loan.
      </p>

      <div className="mt-10">
        {equipment.length === 0 ? (
          <Alert variant="info">
            No equipment is currently available. Please check back later or call
            our office for assistance.
          </Alert>
        ) : (
          <EquipmentList equipment={equipment} />
        )}
      </div>

      <ScrollToTopButton />
    </div>
  );
}