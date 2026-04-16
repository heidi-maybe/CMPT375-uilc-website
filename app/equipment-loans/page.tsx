// app/equipment-loans/page.tsx
import Section from '@/components/shared/Section';
import Alert from '@/components/shared/Alert';
import { EquipmentList } from '@/components/help/EquipmentList';
import type { EquipmentRecord } from '@/lib/airtable';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Equipment Loans | Utah Independent Living Center',
  description:
    'Browse assistive equipment available for loan from the Utah Independent Living Center.',
};

async function fetchEquipment(): Promise<EquipmentRecord[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/equipment`, {
      next: { revalidate: 60 },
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
      <h1 className="mb-4 text-3xl font-bold">Equipment Loans</h1>
      <p className="mb-8 max-w-2xl text-[var(--color-gray-700)]">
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
        <EquipmentList equipment={equipment} />
      )}
    </Section>
  );
}