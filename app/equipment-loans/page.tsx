// app/equipment-loans/page.tsx
// Public equipment listing page. Fetches data from the internal API route
// on the server side (this is a Server Component by default in Next.js App Router).

import  Section  from '@/components/shared/Section';
import  Alert  from '@/components/shared/Alert';
import { EquipmentCard } from '@/components/help/EquipmentCard';
import type { EquipmentRecord } from '@/lib/airtable';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Equipment Loan Bank | Utah Independent Living Center',
  description:
    'Browse assistive equipment available for loan from the Utah Independent Living Center.',
};

// Fetch equipment data server-side. This runs at request time (dynamic rendering)
// because the data changes when staff update loan statuses.
async function fetchEquipment(): Promise<EquipmentRecord[]> {
  try {
    // Use absolute URL in server components. NEXT_PUBLIC_BASE_URL should be set,
    // but we fall back to localhost for local development.
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/equipment`, {
      next: { revalidate: 10 }, // ISR: revalidate every 10 seconds
    });

    if (!res.ok) {
      throw new Error(`Equipment API returned ${res.status}`);
    }

    return res.json();
  } catch (error) {
    console.error('[EquipmentLoans] Failed to fetch:', error);
    return [];
  }
}

export default async function EquipmentLoansPage() {
  const equipment = await fetchEquipment();

  return (
    <Section background="white">
      <h1 className="mb-4 text-3xl font-bold">Equipment Loan Bank</h1>
      <p className="mb-8 max-w-2xl text-gray-700">
        The UILC maintains a library of assistive equipment available for loan to
        community members. Browse available items below, then call us at{' '}
        <a href="tel:8014665900" className="underline">
          (801) 466-5900
        </a>{' '}
        to arrange a loan.
      </p>

      {equipment.length === 0 ? (
        <Alert variant="info">
          No equipment is currently available. Please check back later or call our
          office for assistance.
        </Alert>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </Section>
  );
}