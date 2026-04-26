// components/help/EquipmentList.tsx
'use client';

import { useState } from 'react';
import { EquipmentCard } from '@/components/help/EquipmentCard';
import type { EquipmentRecord, EquipmentCategory, EquipmentOffice } from '@/lib/airtable';

const CATEGORIES: EquipmentCategory[] = [
  'Mobility',
  'Hearing',
  'Vision',
  'Daily Living',
  'Communication',
  'Ramps & Access',
  'Other',
];

const OFFICES: EquipmentOffice[] = ['SLC', 'Tooele'];

interface EquipmentListProps {
  equipment: EquipmentRecord[];
}

export function EquipmentList({ equipment }: EquipmentListProps) {
  const [category, setCategory] = useState<EquipmentCategory | 'All'>('All');
  const [office, setOffice] = useState<EquipmentOffice | 'All'>('All');

  const filtered = equipment.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (office !== 'All' && item.office !== office) return false;
    return true;
  });

  return (
    <div>
      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="category-filter"
            className="text-sm font-medium text-[var(--color-gray-700)]"
          >
            Category
          </label>
          <select
            id="category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value as EquipmentCategory | 'All')}
            className="rounded-[var(--radius-md)] border border-[var(--color-gray-200)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="office-filter"
            className="text-sm font-medium text-[var(--color-gray-700)]"
          >
            Office
          </label>
          <select
            id="office-filter"
            value={office}
            onChange={(e) => setOffice(e.target.value as EquipmentOffice | 'All')}
            className="rounded-[var(--radius-md)] border border-[var(--color-gray-200)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            <option value="All">All Offices</option>
            {OFFICES.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        {(category !== 'All' || office !== 'All') && (
          <button
            onClick={() => { setCategory('All'); setOffice('All'); }}
            className="mt-auto px-3 py-2 text-sm text-[var(--color-primary)] underline hover:no-underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="text-sm text-[var(--color-gray-500)]">
          No equipment matches the selected filters.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}